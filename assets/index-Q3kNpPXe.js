(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(t){return Array.isArray(t)?t.map(e):typeof t==`object`&&t?Object.fromEntries(Object.entries(t).map(([t,n])=>[t,e(n)])):t}var t=new Set([`cameraTilt`,`cameraTurn`,`cameraZoom`,`cameraPanX`,`cameraPanY`]),n=new Set([`heightMax`,`flowTurn`,`flowSplit`,`lineStitch`,`lineGap`,`lineFlatten`,`lineCloseGap`,`strokeSigma`,`strokePrune`,`strokeRow`,`strokeOverlapBend`,`strokeTurnMax`,`strokeFitCrossTol`,`glassHairLayerAbove`]);function r(e,t){return Number.isFinite(t)||t===1/0&&n.has(e)}function i(n,i){let a=e(i),o=new URLSearchParams(n.startsWith(`?`)?n.slice(1):n);for(let e of Object.keys(i)){if(t.has(String(e))||!o.has(String(e)))continue;let n=o.get(String(e));if(n===null)continue;let s=i[e];if(typeof s==`string`)a[e]=n;else if(typeof s==`number`&&n.trim()!==``){let t=Number(n);r(String(e),t)&&(a[e]=t)}}return a}function a(e,t,n,r){return r*(e-t)*Math.tan(n)}var o=[{x:1,y:0},{x:Math.SQRT1_2,y:Math.SQRT1_2},{x:0,y:1},{x:-Math.SQRT1_2,y:Math.SQRT1_2},{x:-1,y:0},{x:-Math.SQRT1_2,y:-Math.SQRT1_2},{x:0,y:-1},{x:Math.SQRT1_2,y:-Math.SQRT1_2}];function s(e){let t=Number.isFinite(e)?e:5*Math.PI/4,n=t/(Math.PI/4),r=Math.round(n);return Math.abs(n-r)<1e-9?{...o[(r%8+8)%8]}:{x:Math.cos(t),y:Math.sin(t)}}function c(e){return[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16))}function l(e,t,n){let r=c(e),i=c(t);return`#${r.map((e,t)=>Math.round(e+n*(i[t]-e))).map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function u(e){let t=e.threadColor.toLowerCase();return{background:e.background,width:e.width,ply:e.ply,shade:e.shade,plyPitch:e.plyPitch,plySlope:e.plySlope,shininess:e.shininess,plyContrast:e.plyContrast,...e.plyMode===`normal`?{plyNormal:{profile:e.plyProfile===`notch`||e.plyProfile===`scallop`?e.plyProfile:`wave`,gain:e.plyGain,notch:e.plyNotch}}:{},light:{dir:s(e.lightAzimuth),elevation:e.elevation,...e.lightSize!==0&&e.lightSize!==void 0?{size:e.lightSize}:{}},...e.section===`band`?{band:{width:e.bandWidth,front:e.bandFront,back:e.bandBack,thickness:e.bandThickness,...e.material===`glass`?{glassColor:e.glassColor}:{},...e.material===`glass`&&e.glassMode===`scatter`?{glassMode:`scatter`,glassHaze:e.glassHaze}:{}}}:{},...e.material===`silk`?{material:{name:`silk`,gloss:e.silkGloss,sharpness:e.silkSharpness,shift:e.silkShift,dim:e.silkDim,streak:e.silkStreak}}:e.material===`rubber`?{material:{name:`rubber`,gloss:e.rubberGloss,sharpness:e.rubberSharpness,rim:e.rubberRim}}:e.material===`glass`?{material:{name:`glass`,tint:e.glassTint,edge:e.glassEdge,mirror:e.glassMirror,gloss:e.glassGloss,sharpness:e.glassSharpness,eta:e.glassEta,dispersion:e.glassDispersion,secondGloss:e.glassSecondGloss,secondWidth:e.glassSecondWidth,dispersionMode:e.glassDispersionMode,secondShift:e.glassSecondShift,shadowClear:e.glassShadowClear,causticGain:e.glassCausticGain,causticSamples:e.glassCausticSamples,causticBend:e.glassCausticBend}}:e.material===`irid`?{material:{name:`irid`,thickness:e.iridThickness,range:e.iridRange,eta:e.iridEta,mix:e.iridMix,layer:e.iridLayer,film:e.iridFilm,gloss:e.iridGloss,sharpness:e.iridSharpness}}:e.material===`neon`?{material:{name:`neon`,intensity:e.neonIntensity,core:e.neonCore,coreMix:e.neonCoreMix,white:e.neonWhite},glow:{strength:e.glowStrength,radius:e.glowRadius,illum:e.glowIllum,blend:e.glowBlend,scale:e.glowScale}}:e.material===`fiber`?{material:{name:`fiber`,tint:e.fiberTint,rim:e.fiberRim,leak:e.fiberLeak,bendRadius:e.fiberBendRadius,leakWidth:e.fiberLeakWidth,shadowClear:e.fiberShadowClear,exit:e.fiberExit,exitWidth:e.fiberExitWidth}}:{},...Number.isFinite(e.fuzzAmount)&&e.fuzzAmount>0?{fuzz:{amount:e.fuzzAmount,length:e.fuzzLength,curl:e.fuzzCurl,lean:e.fuzzLean,width:e.fuzzWidth,opacity:e.fuzzOpacity,rootDark:e.fuzzRootDark,tolerance:e.fuzzTolerance,shadow:e.fuzzShadow,shadowDownscale:e.fuzzShadowDownscale,shadowTolerance:e.fuzzShadowTolerance,shadowTaps:e.fuzzShadowTaps,flowReach:e.fuzzFlowReach,holeWindow:e.fuzzHoleWindow,glassLayerAbove:e.glassHairLayerAbove}}:{},shadow:{strength:e.shadowStrength,penumbraDownscale:e.shadowPenumbraDownscale,coreDownscale:e.shadowCoreDownscale},layers:[{color:t,widthRatio:1,offsetRatio:0},{color:l(t,`#ffffff`,.3),widthRatio:.6,offsetRatio:.12},{color:l(t,`#ffffff`,.8),widthRatio:.22,offsetRatio:.22}]}}function d(e,n){let r=new URLSearchParams;for(let i of Object.keys(n)){let a=n[i];t.has(i)||typeof a!=`string`&&typeof a!=`number`||e[i]===a||r.set(i,String(e[i]))}return r.toString()}var f=Math.PI/2,p=Math.PI/2,m=new Float64Array([.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499]),h=new Float64Array([.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096]),g=12,_=2e-14,v=new Float64Array(2),y=1e8,b=.001;function x(e,t,n,r,i,a,o,s){let c=6*a*(1-a),l=3*(1-2*a),u=e*c,d=t*c+n*r*l,f=n*i*l,p=Math.hypot(u,d,f);v[0]+=o*p,s&&p>0&&(v[1]+=o*((t*c*r*l+n*l*l)/p))}var S=new Float64Array(16),C=new Float64Array(16);for(let e=0;e<m.length;e++)for(let t=-1,n=0;t<=1;t+=2,n++)S[2*e+n]=.5*(1+t*m[e]),C[2*e+n]=h[e]*.5;var w=new Float64Array(16),T=new Float64Array(16),E=1e-4;function D(e,t,n,r,i){let a=n*r;if(!(a>0))return!1;let o=.5+t/(2*(a+Math.hypot(a,t))),s=Math.hypot(e*6*o*(1-o),n*i*3*(1-2*o)),c=Math.abs(6*t*(1-2*o)-6*a),l=Math.max(b,s/(c*r));if(!(l<y))return!1;let u=Math.asinh(-o/l),d=Math.asinh((1-o)/l)-u;for(let e=0;e<m.length;e++)for(let t=-1,n=0;t<=1;t+=2,n++){let r=u+d*.5*(1+t*m[e]);w[2*e+n]=o+l*Math.sinh(r),T[2*e+n]=h[e]*.5*l*d*Math.cosh(r)}return!0}function O(e,t,n,r,i,a,o,s,c){v[0]=0,v[1]=0,c&&(c.quad+=16);for(let c=0;c<16;c++)x(e,t,n,r,i,o[c],s[c],a)}function k(e,t,n){return O(e.b.x-e.a.x,e.b.y-e.a.y,4*t/3,0,1,!1,S,C,n),v[0]}function A(e,t){return k(e,t)}function j(e,t,n,r,i){let a=4*t.H/3;if(n===0&&!(r>0))return a;let o=e.b.x-e.a.x,s=e.b.y-e.a.y,c=Math.hypot(o,s),l=(t.L0===void 0?k(e,t.H,t.work):t.L0)*(1+n),u=Math.max(a,Math.sqrt(Math.max(0,l*l-c*c))),d=D(o,s,u,r,i),f=!1;for(let e=0;e<g;e++){O(o,s,u,r,i,!0,d?w:S,d?T:C,t.work),t.work&&(t.work.newton+=1);let e=v[0]-l;if(!f&&Math.abs(e)<=E*l)f=!0,d=D(o,s,u,r,i);else if(Math.abs(e)<=_*l)break;let n=u-e/v[1];u=Number.isFinite(n)&&n>=a?n:(u+a)*.5}return u}function M(e,t){let n=e===0?0:Math.min(p,t.phiMax)*Math.min(1,e/t.eRef);return t.tau===void 0||t.tau===0?Math.min(p,n):Math.min(p,Math.max(0,n+t.tau))}function N(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=M(n,t),i=Math.sin(r),a=Math.cos(r),o=j(e,t,n,i,a),s=e.b.x-e.a.x,c=e.b.y-e.a.y,l=o*i,u=o*a,d=t.n-1,f=Array(t.n);for(let n=0;n<t.n;n++)if(n===0)f[n]={x:e.a.x,y:e.a.y,z:0};else if(n===t.n-1)f[n]={x:e.b.x,y:e.b.y,z:0};else{let t=n*2<=d?n/d:1-(d-n)/d,r=t*t,i=3*r-2*r*t,a=3*t*(1-t);f[n]={x:e.a.x+s*i,y:e.a.y+c*i+l*a,z:u*a}}return f}function P(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=M(i,t),o=Math.sin(a),s=Math.cos(a),c=j(e,t,i,o,s),l=e.b.x-e.a.x,u=e.b.y-e.a.y,d=c*o,f=c*s,p=t.n-1;for(let i=0;i<t.n;i++){let a=r+i*3;if(i===0)n[a]=e.a.x,n[a+1]=e.a.y,n[a+2]=0;else if(i===t.n-1)n[a]=e.b.x,n[a+1]=e.b.y,n[a+2]=0;else{let t=i*2<=p?i/p:1-(p-i)/p,r=t*t,o=3*r-2*r*t,s=3*t*(1-t);n[a]=e.a.x+l*o,n[a+1]=e.a.y+u*o+d*s,n[a+2]=f*s}}}var F=.45,I=.0025,L=.3,R=.1,z=1e-12,B={alpha:Math.PI/2,beta:0},V=12,H=2e-13,ee=1e-10,te=16384,U=1024,ne=te;function re(e){let t=Number.isFinite(e)&&e>0?Math.max(te,2*Math.ceil(e)):te;t!==ne&&(ne=t,ie($e,t),ie(dt,t))}function ie(e,t){for(;e.size>=t;){let t=e.keys().next().value;if(t===void 0)return;e.delete(t)}}var ae={light:{dir:{x:0,y:0},elevation:Math.PI/2},width:0},oe=[.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499],se=[.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096],W=oe.length*2,G=new Float64Array(W),K=new Float64Array(W),ce=new Float64Array(W),le=new Float64Array(W);for(let e=0,t=0;e<oe.length;e++)for(let n of[-1,1]){let r=.5*(1+n*oe[e]);G[t]=se[e]*.5,K[t]=6*r*(1-r),ce[t]=3*(1-2*r),le[t]=32*r*(1-r)*(1-2*r),t+=1}var q=new Float64Array(33),ue=new Float64Array(33),de=new Float64Array(33);for(let e=0;e<=32;e++){let t=e/32,n=t*t;q[e]=3*n-2*n*t,ue[e]=3*t*(1-t),de[e]=16*n*(1-t)*(1-t)}var fe=new Int32Array(33);for(let e=0;e<=32;e++){let t=32-e;fe[e]=t<e&&Object.is(ue[t],ue[e])&&Object.is(de[t],de[e])?t:e}var J=new Float64Array(33),pe=new Float64Array(33),Y=new Float64Array(33),me=new Float64Array(33),he=new Float64Array(W),ge=new Float64Array(W),_e=new Float64Array(W),ve=new Float64Array(W),ye=new Float64Array(W),be=new Float64Array(W),X=new Float64Array(W),xe=new Float64Array(W),Se=0,Ce=0,we=0,Te=0;function Ee(){return{clamps:Se,unconverged:Ce,bounds:we,solutions:Te}}function De(e){return e.a.x<e.b.x||e.a.x===e.b.x&&e.a.y<=e.b.y?e:{a:e.b,b:e.a}}function Oe(e){return e.a.x>e.b.x||e.a.x===e.b.x&&e.a.y>e.b.y}function ke(e){let{a:t,b:n}=De(e);return Math.sin(t.x*12.9898+t.y*78.233+n.x*37.719+n.y*19.913)}function Ae(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return 2*(n-Math.floor(n))-1}var je=e=>e*e*e*(e*(e*6-15)+10);function Me(e,t){let n=Math.floor(e),r=Math.floor(t),i=je(e-n),a=je(t-r),o=Ae(n,r),s=Ae(n+1,r),c=Ae(n,r+1),l=Ae(n+1,r+1),u=o+(s-o)*i;return u+(c+(l-c)*i-u)*a}function Ne(e,t){let n=ke(e),r=t.align;if(r===void 0||!(r>0))return n;let i=Math.min(1,r),a=t.alignScale??60,o=(e.a.x+e.b.x)/2,s=(e.a.y+e.b.y)/2,c=Me(o/a,s/a),l=1-i;return l*l*n+2*i*l*c+i*i}var Pe=e=>Number.isFinite(e)&&e>0?e:0,Fe=e=>e.eMax!==void 0&&Number.isFinite(e.eMax)&&e.eMax>2?e.eMax:2;function Ie(e,t){let n=Pe(t.e);return n===0||t.twist===void 0||t.twist===0?0:Math.min(1,n/t.eRef)*t.twist*Ne(e,t)}var Le=e=>({...e,H:Math.abs(e.H),phiMax:0,tau:void 0,gravity:void 0});function Re(e,t,n,r){P(e,Le(t),n,r);let i=Ie(e,t);if(i===0)return;let a=De(e),o=a.b.x-a.a.x,s=a.b.y-a.a.y,c=Math.hypot(o,s),l=c===0?0:-s/c,u=c===0?0:o/c,d=Math.sin(i),f=Math.cos(i);for(let e=1;e<t.n-1;e++){let t=r+e*3,i=n[t+2];n[t]+=i*d*l,n[t+1]+=i*d*u,n[t+2]=i*f}}function ze(e){let t=De(e),n=t.b.x-t.a.x,r=t.b.y-t.a.y,i=Math.hypot(n,r);return{a:{x:t.a.x,y:t.a.y},dx:n,dy:r,D:i,cx:i===0?0:n/i,cy:i===0?0:r/i,nx:i===0?0:-r/i,ny:i===0?0:n/i}}function Be(e,t,n,r,i,a){return He(e,t,Math.sin(t),Math.cos(t),n,Math.cos(r),Math.sin(r),Math.cos(i),Math.sin(i),a)}var Ve=new Float64Array(8);function He(e,t,n,r,i,a,o,s,c,l){let u=Ve;return Ue(u,0,e,t,n,r,i,a,o,s,c,l),{ux:u[1],uy:u[2],uz:u[3],gx:u[4],gy:u[5],gz:u[6],c:u[7]}}function Ue(e,t,n,r,i,a,o,s,c,l,u,d){let f=i*n.nx,p=i*n.ny,m=a,h=a*n.nx,g=a*n.ny,_=-i,v=s*n.cx+c*n.cy,y=s*h+c*g,b=l*(v*n.cx+y*h)+u*d*h,x=l*(v*n.cy+y*g)+u*d*g,S=l*y*_+u*d*_,C=Math.hypot(b,x,S);if(C>1&&(b/=C,x/=C,S/=C),r!==0&&S<0)S=0;else if(r!==0&&S>0){let e=1-Math.abs(r)/L;if(e>0){let t=(1-e)*(b*h+x*g+S*_);b-=t*h,x-=t*g,S-=t*_}else{let e=b*n.nx+x*n.ny;b-=e*n.nx,x-=e*n.ny,S=0}}let w=r===0?o:Math.min(o,.75*a/Math.abs(i));e[t+1]=f,e[t+2]=p,e[t+3]=m,e[t+4]=b,e[t+5]=x,e[t+6]=S,e[t+7]=w}function We(e,t){for(let n=0;n<W;n++){let r=t.ux*ce[n]+t.c*t.gx*le[n],i=t.uy*ce[n]+t.c*t.gy*le[n],a=t.uz*ce[n]+t.c*t.gz*le[n],o=e.dx*K[n],s=e.dy*K[n];ve[n]=o,ye[n]=s,be[n]=r,X[n]=i,xe[n]=a,he[n]=o*o+s*s,ge[n]=o*r+s*i,_e[n]=r*r+i*i+a*a}}function Ge(e,t,n=!1){let r=0,i=0;for(let t=0;t<W;t++){let a=ve[t]+e*be[t],o=ye[t]+e*X[t],s=e*xe[t],c=n?Math.sqrt(he[t]+2*e*ge[t]+e*e*_e[t]):Math.hypot(a,o,s);r+=G[t]*c,i+=G[t]*(n?ge[t]+e*_e[t]:a*be[t]+o*X[t]+s*xe[t])/c}return t&&(t.quad+=16),[r,i]}function Ke(e,t,n){return 4/3*N(e,{...Le(t),e:n,n:3})[1].z}var qe=new Float64Array(W),Je=new Float64Array(W),Ye=new Float64Array(W);function Xe(e){for(let t=0;t<W;t++){let n=e.dx*K[t],r=e.dy*K[t];qe[t]=n,Je[t]=r,Ye[t]=n*n+r*r}}function Ze(e,t,n,r){let i=n[r+1],a=n[r+2],o=n[r+3],s=n[r+7],c=s*n[r+4],l=s*n[r+5],u=s*n[r+6],d=2*t,f=t*t,p=0,m=0;for(let e=0;e<W;e++){let n=i*ce[e]+c*le[e],r=a*ce[e]+l*le[e],s=o*ce[e]+u*le[e],h=qe[e],g=Je[e],_=Ye[e],v=h*n+g*r,y=n*n+r*r+s*s,b=Math.sqrt(_+d*v+f*y);p+=G[e]*b,m+=G[e]*(v+t*y)/b}let h=t-(p-e)/m;return!Number.isFinite(h)||h<0||h>=t?t:Math.min(t,h+1e-10*Math.max(1,t))}function Qe(e,t,n,r,i,a=n,o=!1){We(e,r);let s=a>0&&a<n,c=s?a:n,l=o?2:1;for(let e=0;e<l;e++){let r=o&&e===0,l=0,u=n;c=e===0&&s?a:n;for(let e=0;e<V;e++){let[e,n]=Ge(c,i,r);i&&(i.newton+=1);let a=e-t;if(Math.abs(a)<=(r?ee:H)*t)return c;a>0?u=c:l=c;let o=c-a/n;c=Number.isFinite(o)&&o>l&&o<u?o:(l+u)/2}}return Ce+=1,c}var $e=new Map;function et(e,t,n,r){let i=De(e),a=t.gravity??B;return[i.a.x,i.a.y,i.b.x,i.b.y,t.H,t.p,t.L0,n,t.eRef,t.twist??0,a.alpha,a.beta,r,t.align??0,t.alignScale??60,t.lref??80].join(`|`)}function tt(e,t){let n=Pe(t.e),r=t.smax??.45;if(n===0||r===0)return;let i=t.work===void 0?et(e,t,n,r):void 0;if(i!==void 0){let e=$e.get(i);if(e!==void 0)return e}let a=ze(e),o=(t.L0??A(e,t.H))*(1+n),s=Ie(e,t),c=Math.min(1,n/t.eRef)*r*Math.min(1,o/(t.lref??80));if(c===0)return;let l=t.gravity??B,u=Math.min(1,Math.max(-1,Ne(e,t)/R)),d=Be(a,s,c,l.alpha,l.beta,u),f=Ke(e,t,n),p={frame:a,radius:Qe(a,o,f,d,t.work,f,!0),deflection:d};return Te+=1,i!==void 0&&(ie($e,ne),$e.set(i,p)),p}function nt(e,t,n,r,i){let{frame:a,radius:o,deflection:s}=i,c=t.n-1,l=Oe(e);for(let i=0;i<t.n;i++){let u=r+i*3;if(i===0||i===t.n-1){let t=i===0?e.a:e.b;n[u]=t.x,n[u+1]=t.y,n[u+2]=0;continue}let d=l?c-i:i,f=d*2<=c?d/c:1-(c-d)/c,p=f*f,m=3*p-2*p*f,h=3*f*(1-f),g=16*p*(1-f)*(1-f);n[u]=a.a.x+a.dx*m+o*(h*s.ux+s.c*g*s.gx),n[u+1]=a.a.y+a.dy*m+o*(h*s.uy+s.c*g*s.gy),n[u+2]=o*(h*s.uz+s.c*g*s.gz)}}function rt(e,t,n){let{frame:r,radius:i,deflection:a}=n,o=gt(e,t,Fe(t),ae),s=t.n-1,c=Oe(e),l=Array(t.n);for(let t=0;t<=s;t++){if(t===0||t===s){let n=t===0?e.a:e.b,r=n.x<o.minX?o.minX:n.x>o.maxX?o.maxX:n.x,i=n.y<o.minY?o.minY:n.y>o.maxY?o.maxY:n.y;(r!==n.x||i!==n.y)&&(Se+=1),l[t]={x:r,y:i,z:0};continue}let n=c?s-t:t,u=n*2<=s?n/s:1-(s-n)/s,d=u*u,f=3*d-2*d*u,p=3*u*(1-u),m=16*d*(1-u)*(1-u),h=r.a.x+r.dx*f+i*(p*a.ux+a.c*m*a.gx),g=r.a.y+r.dy*f+i*(p*a.uy+a.c*m*a.gy),_=i*(p*a.uz+a.c*m*a.gz),v=h<o.minX?o.minX:h>o.maxX?o.maxX:h,y=g<o.minY?o.minY:g>o.maxY?o.maxY:g,b=_<0?0:_>o.maxZ?o.maxZ:_;(v!==h||y!==g||b!==_)&&(Se+=1),l[t]={x:v,y,z:b}}return l}function it(e,t,n,r){let i=gt(e,t,Fe(t),ae);for(let e=0;e<t.n;e++){let t=r+e*3,a=Math.min(i.maxX,Math.max(i.minX,n[t])),o=Math.min(i.maxY,Math.max(i.minY,n[t+1])),s=Math.min(i.maxZ,Math.max(0,n[t+2]));(a!==n[t]||o!==n[t+1]||s!==n[t+2])&&(Se+=1),n[t]=a,n[t+1]=o,n[t+2]=s}}function at(e,t,n){let r=gt(e,t,Fe(t),ae);for(let e of n){let t=Math.min(r.maxX,Math.max(r.minX,e.x)),n=Math.min(r.maxY,Math.max(r.minY,e.y)),i=Math.min(r.maxZ,Math.max(0,e.z));(t!==e.x||n!==e.y||i!==e.z)&&(Se+=1),e.x=t,e.y=n,e.z=i}}function ot(e,t){let n=tt(e,t);if(!n){let n=N(e,Le(t)),r=Ie(e,t);if(r!==0){let t=ze(e),i=Math.sin(r),a=Math.cos(r);for(let e=1;e<n.length-1;e++){let r=n[e].z;n[e].x+=r*i*t.nx,n[e].y+=r*i*t.ny,n[e].z=r*a}}return at(e,t,n),n}return rt(e,t,n)}function st(e,t,n,r){let i=tt(e,t);i?nt(e,t,n,r,i):Re(e,t,n,r),it(e,t,n,r)}function ct(e,t,n,r){e.minX=Math.min(e.minX,t-r),e.minY=Math.min(e.minY,n-r),e.maxX=Math.max(e.maxX,t+r),e.maxY=Math.max(e.maxY,n+r)}function lt(e,t,n){let r=[-e*Math.sin(n)+t*Math.cos(n),e*Math.sin(n)+t*Math.cos(n)],i=Math.atan2(e,t);for(let a of[i-Math.PI,i,i+Math.PI])a>=-n&&a<=n&&r.push(e*Math.sin(a)+t*Math.cos(a));return[Math.min(...r),Math.max(...r)]}var ut=8,dt=new Map,ft=new Map;function pt(e,t,n){let r=ze(e);return[r.dx,r.dy,t.H,n,t.smax??.45,(t.gravity??B).alpha,t.lref??80].join(`|`)}function mt(e,t,n,r){let i=ft.get(r);if(i!==void 0)return i;let a=ze(e),o=A(e,t.H)*(1+n),s=Ke(e,{...t,L0:void 0,work:void 0},n),c=Math.min(1,n)*f,l=Math.min(1,n)*(t.smax??.45)*Math.min(1,o/(t.lref??80)),u=(t.gravity??B).alpha,d=c===0?0:2*c/30,p=Math.PI/2/6,m=new Float64Array(31*(l===0?1:14)*ut),h=0,g=Math.cos(u),_=Math.sin(u),v=Math.cos(0),y=Math.sin(0),b=new Float64Array(7),x=new Float64Array(7);for(let e=1;e<=6;e++)b[e]=Math.cos(e*p),x[e]=Math.sin(e*p);Xe(a);for(let e=0;e<=30;e++){let t=c===0?0:-c+e*d,n=Math.sin(t),r=Math.cos(t);if(Ue(m,h,a,t,n,r,0,g,_,v,y,1),m[h]=s,h+=ut,l!==0){Ue(m,h,a,t,n,r,l,g,_,v,y,1),m[h]=Ze(o,s,m,h),h+=ut;for(let e=1;e<=6;e++)for(let i=-1;i<=1;i+=2)Ue(m,h,a,t,n,r,l,g,_,b[e],x[e],i),m[h]=Ze(o,s,m,h),h+=ut}}let S={target:o,rigid:s,thetaMax:c,cMax:l,states:m};if(ft.size>=U){let e=ft.keys().next().value;e!==void 0&&ft.delete(e)}return ft.set(r,S),S}function ht(e,t,n,r){let i=1/0,a=1/0,o=-1/0,s=-1/0,c=e.length;for(let r=0;r<c;r+=ut){let c=e[r],l=e[r+7]*n,u=c*(t*e[r+1]+l*e[r+4]),d=c*(t*e[r+2]+l*e[r+5]);u<i&&(i=u),d<a&&(a=d),u>o&&(o=u),d>s&&(s=d)}J[r]=i,pe[r]=a,Y[r]=o,me[r]=s}function gt(e,t,n,r){let i=Pe(n),a=pt(e,t,i),o=`${e.a.x}|${e.a.y}|${e.b.x}|${e.b.y}|${a}|${r.light.dir.x}|${r.light.dir.y}|${r.light.elevation}|${r.width}`,s=dt.get(o);if(s)return s;let c=ze(e),{target:l,rigid:u,thetaMax:d,cMax:f,states:p}=mt(e,t,i,a),m={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0,maxZ:u*.75+z*Math.max(1,l)},h=r.width/2,g=Math.tan(r.light.elevation),_=r.light.dir.x/g,v=r.light.dir.y/g,y={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},b=_!==0||v!==0,x=p.length,S=Math.sin(d),[C,w]=lt(c.nx,-r.light.dir.x/g,d),[T,E]=lt(c.ny,-r.light.dir.y/g,d);for(let e=0;e<=32;e++){let t=q[e],n=ue[e],r=de[e],i=c.a.x+c.dx*t,a=c.a.y+c.dy*t,o=u*(n+f*r);ct(y,i-o,a-o,h),ct(y,i+o,a+o,h),ct(y,i-o-_*o,a-o-v*o,h),ct(y,i+o-_*o,a+o-v*o,h);let s=i,l=a,d=i,g=a;if(b)for(let e=0;e<x;e+=ut){let t=p[e],o=p[e+7]*r,c=i+t*(n*p[e+1]+o*p[e+4]),u=a+t*(n*p[e+2]+o*p[e+5]),f=t*(n*p[e+3]+o*p[e+6]);c<s&&(s=c),u<l&&(l=u),c>d&&(d=c),u>g&&(g=u);let m=c-_*f,h=u-v*f;m<s&&(s=m),h<l&&(l=h),m>d&&(d=m),h>g&&(g=h)}else{let t=fe[e];t===e&&ht(p,n,r,e);let o=i+J[t],c=a+pe[t],u=i+Y[t],f=a+me[t];o<s&&(s=o),c<l&&(l=c),u>d&&(d=u),f>g&&(g=f)}let D=u*n,O=i-D*S*Math.abs(c.nx),k=a-D*S*Math.abs(c.ny),A=i+D*S*Math.abs(c.nx),j=a+D*S*Math.abs(c.ny);O<s&&(s=O),k<l&&(l=k),A>d&&(d=A),j>g&&(g=j);let M=i+D*C,N=a+D*T,P=i+D*w,F=a+D*E;M<s&&(s=M),N<l&&(l=N),P>d&&(d=P),F>g&&(g=F),ct(m,s,l,h),ct(m,d,g,h)}let D=f===0?0:I*Math.max(1,l);return m.minX=Math.max(y.minX,m.minX-D),m.minY=Math.max(y.minY,m.minY-D),m.maxX=Math.min(y.maxX,m.maxX+D),m.maxY=Math.min(y.maxY,m.maxY+D),m.minX=Math.min(m.minX,e.a.x-h,e.b.x-h),m.minY=Math.min(m.minY,e.a.y-h,e.b.y-h),m.maxX=Math.max(m.maxX,e.a.x+h,e.b.x+h),m.maxY=Math.max(m.maxY,e.a.y+h,e.b.y+h),we+=1,ie(dt,ne),dt.set(o,m),m}function _t(e,t,n,r,i){let a=gt(e,t,n,i);r.minX=Math.min(r.minX,a.minX),r.minY=Math.min(r.minY,a.minY),r.maxX=Math.max(r.maxX,a.maxX),r.maxY=Math.max(r.maxY,a.maxY)}var vt=37297,yt=new WeakMap,bt=new WeakSet,xt=new WeakSet;function St(e){let t=yt.get(e);return t===void 0&&(t=e.getExtension(`KHR_parallel_shader_compile`)!==null,yt.set(e,t)),t}function Ct(e){return bt.has(e)?!1:St(e)||xt.has(e)}function wt(e){bt.add(e)}function Tt(e){return bt.has(e)}function Et(e){xt.add(e)}function Dt(e){return xt.has(e)&&!bt.has(e)&&!St(e)}var Ot=!1,kt;function At(){if(Ot)return!1;Ot=!0;let e=()=>{Ot=!1};return kt===void 0&&(kt=typeof MessageChannel==`function`?new MessageChannel:null,kt&&(kt.port1.onmessage=e)),kt?kt.port2.postMessage(0):setTimeout(e,0),!0}var jt=new WeakSet,Mt=new WeakMap,Nt=new WeakSet;function Pt(e,t){if(Dt(e)){if(jt.has(t))return!0;if(!At())return!1;if(e.getProgramParameter(t,e.LINK_STATUS)===!0)for(let n of Mt.get(t)??[])e.getShaderParameter(n,e.COMPILE_STATUS)||Nt.add(t);return jt.add(t),!0}return e.getProgramParameter(t,vt)===!0}function Ft(e,t,n,r){let i=e.createProgram();if(!i)return null;let a=[];for(let[r,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(r);if(!t)break;e.shaderSource(t,o),e.compileShader(t),a.push(t),e.attachShader(i,t)}if(a.length!==2){for(let t of a)e.deleteShader(t);return e.deleteProgram(i),null}return r(i),Mt.set(i,a),{program:i,shaders:a}}function It(e,t){return!Ct(e)||Pt(e,t.program)}function Lt(e,t){let{program:n,shaders:r}=t,i=``;if(!e.getProgramParameter(n,e.LINK_STATUS)){for(let t of r)e.getShaderParameter(t,e.COMPILE_STATUS)||(i||=`shader: ${e.getShaderInfoLog(t)??``}`);i||=`program: ${e.getProgramInfoLog(n)??``}`}else if(Nt.has(n)){for(let t of r)e.getShaderParameter(t,e.COMPILE_STATUS)||(i||=`shader: ${e.getShaderInfoLog(t)??``}`);i||=`shader: compile に失敗`}for(let t of r)e.deleteShader(t);return i?(e.deleteProgram(n),{program:null,error:i}):{program:n,error:i}}function Rt(e,t){let n,r,i=()=>r===void 0&&n!=null,a=()=>{if(r!==void 0)return r;if(!Ct(e))return r=t.sync(),r;if(n===void 0&&(n=t.start()),n===null)return r=null,r;if(!It(e,n))return;let{program:i,error:a}=Lt(e,n);return n=void 0,i?(r=t.adopt(i),r):(t.failed?.(a),r=null,r)};return{poll:a,pending:i,settle:()=>(i()&&a(),!i()),peek:()=>r,reset:()=>{n=void 0,r=void 0}}}var zt=[650,532,450],Bt=.1;function Vt(e){let t=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;return{a:[t(e.thickness,0),t(e.range,0),t(e.eta,1),t(e.mix,0)],b:[t(e.layer,0),t(e.film,0),t(e.gloss,0),t(e.sharpness,0)]}}var Ht=`uniform vec4 uIridA;
uniform vec4 uIridB;

// P343: 膜の照り返し R_λ(c)(3 波長 650 / 532 / 450 nm)。src/render/irid.ts の iridFilmReflect と同じ式。
vec3 iridFilmReflect(float c) {
  float n = max(uIridA.z, 0.001);
  float ct = sqrt(max(0.0, 1.0 - (1.0 - c * c) / (n * n)));
  float d = max(0.0, uIridA.x * (1.0 + uIridA.y * (1.0 - c)));
  float phase = 12.5663706144 * n * d * ct;
  return 0.5 - 0.5 * cos(phase / vec3(${zt.map(e=>e.toFixed(1)).join(`, `)}));
}

// P343: 玉虫の色(clamp の後、premultiply の前)。src/render/irid.ts の shade と同じ式。
vec3 iridShade(vec3 N, vec3 V, vec3 L, vec3 color, float ambient, float diffuse, float ply) {
  float lit = dot(N, L);
  float ground = ambient + diffuse * max(0.0, lit);
  float c = clamp(dot(N, V), 0.0, 1.0);
  vec3 film = iridFilmReflect(c);
  float layer = clamp(uIridB.x, 0.0, 1.0);
  float edge = 1.0 - c;
  float W = uIridB.y * (${Bt.toFixed(1)} + ${.9.toFixed(1)} * edge * edge);
  float w = clamp(layer * W, 0.0, 1.0);
  float m = clamp(uIridA.w, 0.0, 1.0) * (1.0 - layer);
  vec3 halfway = L + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-6 ? halfway / halfwayLength : V;
  float nh = max(0.0, dot(N, halfway));
  float strength = uIridB.z * pow(max(nh, 1e-6), max(uIridB.w, 0.0)) * smoothstep(-0.2, 0.2, lit);
  vec3 glossColor = iridFilmReflect(clamp(dot(halfway, V), 0.0, 1.0));
  vec3 groundPart = (1.0 - w) * ground * mix(color, film, m) * ply;
  vec3 filmPart = w * film * ply;
  return clamp(groundPart + filmPart + strength * glossColor * 2.0, 0.0, 1.0);
}
`,Ut=(e,t,n)=>Math.min(n,Math.max(t,e));function Wt(e){let t=1,n=e;for(;n<30;)t*=(n+.5)/n,n+=1;let r=1/n,i=1+r*(-1/8+r*(1/128+r*(5/1024+-21/32768*r)));return t/(Math.sqrt(n)*i)}function Gt(e){return e===0?1:Math.min(1,Math.sqrt(Math.PI)/2*Wt(e/2+1))}function Kt(e,t){let n=Math.max(Number.isFinite(e)?e:0,0),r=Ut(Number.isFinite(t)?t:0,0,1);return 1-r+r*Gt(n)}function qt(e){let t=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,n=[t(e.intensity,0),t(e.core,0),t(e.coreMix,0),t(e.white,0)];return{neon:n,mean:Kt(n[1],n[2])}}var Jt=`uniform vec4 uNeon;

// P345: 丸の断面の profile = 1 − m′ + m′·c^p′(p′ = 0 では 1)。src/render/neon.ts の roundProfile と同じ式。
float neonProfile(float c) {
  float p = max(uNeon.y, 0.0);
  float m = clamp(uNeon.z, 0.0, 1.0);
  float cp = p > 0.0 ? pow(max(c, 1e-30), p) : 1.0;
  return 1.0 - m + m * cp;
}

// P345: 放射 E = I′·色·profile·撚り、溢れを白へ寄せて clamp。src/render/neon.ts の emit と同じ式。
vec3 neonEmit(vec3 color, float profile, float ply) {
  vec3 base = max(uNeon.x, 0.0) * color * profile * ply;
  float over = max(uNeon.w, 0.0) * max(0.0, max(base.r, max(base.g, base.b)) - 1.0);
  return clamp(base + vec3(over), 0.0, 1.0);
}
`,Yt=.001,Xt=Math.sqrt(3)/2,Zt=1e-4;function Qt(e){return!Number.isFinite(e)||!(e>0)?0:Math.tan(Math.min(e,Math.PI/2))}function $t({z:e,elevation:t,size:n,dir:r,normal:i}){let a=Qt(n),o=Math.sin(t);if(!(e>0)||!Number.isFinite(e)||!(o>0)||!(a>0))return 0;let s=i.x*r.x+i.y*r.y,c=-i.x*r.y+i.y*r.x,l=e*a/o*Math.sqrt(c*c+s*s/(o*o));return Number.isFinite(l)?l:0}var en=e=>{let t=String(e);return/e/i.test(t)?e.toFixed(20).replace(/0+$/,``):t.includes(`.`)?t:`${t}.0`},tn=`
// P125: 足跡の関数(src/render/footprint.ts と同じ式・同じ定数)。
const float PENUMBRA_W_MIN = ${en(Yt)};
// P87: 画素(1×1 の箱)のうち、画面の向き (a, b)(|n.x|, |n.y|、a ≥ b)の座標が t より小さい部分の面積(台形の分布の累積)。
float pixelBelow(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  float mid = 0.5 * (a - b);
  if (t <= -lo) return 0.0;
  if (t >= lo) return 1.0;
  if (b < ${en(Zt)}) return clamp(0.5 + t / a, 0.0, 1.0);
  if (t < -mid) return (t + lo) * (t + lo) / (2.0 * a * b);
  if (t > mid) return 1.0 - (lo - t) * (lo - t) / (2.0 * a * b);
  return 0.5 + t / a;
}
// P125: pixelBelow の原始関数の t ≤ 0 の側。
float pixelBelowIntegralNeg(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  if (t <= -lo) return 0.0;
  if (b < ${en(Zt)}) {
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
`,nn=1e-4,rn=.001,an=1e4,on=1e-6,sn=1e-12,cn=.25,ln=1/64,un=.001,dn=1e-6,fn=1e-12,pn=`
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
`,mn=`
// P130: 集光の関数(src/render/caustic.ts と同じ式・同じ定数)。
const float CAUSTIC_PERP_MIN = ${en(nn)};
const float CAUSTIC_LAND_MIN = ${en(rn)};
const float CAUSTIC_FAR = ${en(an)};
const float CAUSTIC_SPREAD_MIN = ${en(on)};
const float CAUSTIC_NORMAL_MIN2 = ${en(sn)};
const float CAUSTIC_SPLIT_HALF = ${en(cn)};
const float CAUSTIC_FAST_SPLIT_HALF = ${en(ln)};
const float CAUSTIC_THIN = ${en(Zt)};
const float CAUSTIC_THIN_SMOOTH = ${en(un)};
const float CAUSTIC_ETA_MIN = ${en(dn)};
const float CAUSTIC_LIGHT_Z_MIN = ${en(fn)};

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

`,hn=`${mn}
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

`,gn=`${mn}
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
`,_n=`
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
`,vn=1e30;function yn(e){return typeof e!=`number`||!Number.isFinite(e)||!(e>0)?0:Math.min(e,vn)}function bn(e,t){let n=e.count>0?e.start[e.count]:0,r=t&&t.length>=n*3?t:new Float64Array(n*3),i=e.center,a=e.bandNormal;if(!a)return r.fill(0,0,n*3),r;for(let t=0;t<e.count;t+=1){let n=e.start[t],o=e.start[t+1]-1;for(let e=n;e<=o;e+=1){let t=e>n?e-1:e,s=e<o?e+1:e,c=Math.hypot(i[s*3]-i[t*3],i[s*3+1]-i[t*3+1],i[s*3+2]-i[t*3+2]),l=0,u=0,d=0;Number.isFinite(c)&&c>=1e-12&&(l=(a[s*3]-a[t*3])/c,u=(a[s*3+1]-a[t*3+1])/c,d=(a[s*3+2]-a[t*3+2])/c,Number.isFinite(l)&&Number.isFinite(u)&&Number.isFinite(d)||(l=0,u=0,d=0)),r[e*3]=l,r[e*3+1]=u,r[e*3+2]=d}}return r}var xn=`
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
`,Sn=.5,Cn=.5,wn=0,Tn=1,En=2,Dn=3;function On(e,t,n,r){let i=e.band,a=e.bandNormal,o=e.count>0&&i&&a?e.start[e.count]:0,s=Number.isFinite(t)?Math.max(0,t):0,c=yn(n),l=0;if(o>0)for(let t=0;t<e.count;t+=1)l+=Math.max(0,e.start[t+1]-e.start[t]-1);let u=2*l*6,d=2*l*6,f={points:o,thickness:r&&r.thickness.length>=o?r.thickness:new Float64Array(o),position:r&&r.position.length>=24*o?r.position:new Float64Array(24*o),normal:r&&r.normal.length>=24*o?r.normal:new Float64Array(24*o),tangent:r&&r.tangent.length>=24*o?r.tangent:new Float64Array(24*o),across:r&&r.across.length>=8*o?r.across:new Float64Array(8*o),index:r&&r.index.length>=u+d?r.index:new Uint32Array(u+d),faceIndexCount:u,wallIndexCount:d};if(o===0||!i||!a)return f;let p=e.center,{thickness:m,position:h,normal:g,tangent:_,across:v,index:y}=f;v.fill(0,0,8*o);let b=e=>_[(wn*o+e)*6],x=e=>_[(wn*o+e)*6+1],S=e=>_[(wn*o+e)*6+2];for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let e=n;e<=r;e+=1){let t=e>n?e-1:e,i=e<r?e+1:e,a=p[i*3]-p[t*3],s=p[i*3+1]-p[t*3+1],c=p[i*3+2]-p[t*3+2],l=Math.hypot(a,s,c);l>1e-12&&Number.isFinite(l)?(a/=l,s/=l,c/=l):(a=1,s=0,c=0);let u=(wn*o+e)*6;_[u]=a,_[u+1]=s,_[u+2]=c}}for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let e=n;e<=r;e+=1){let t=c;if(c>0){let i=e>n?e-1:e,o=e<r?e+1:e,s=Math.hypot(p[o*3]-p[i*3],p[o*3+1]-p[i*3+1],p[o*3+2]-p[i*3+2]);if(s>=1e-12&&Number.isFinite(s)){let n=((b(o)-b(i))*a[e*3]+(x(o)-x(i))*a[e*3+1]+(S(o)-S(i))*a[e*3+2])/s;Number.isFinite(n)&&n>0&&(t=Math.min(c,Sn/n))}}m[e]=t}if(c>0){for(let e=n+1;e<=r;e+=1){let t=Math.hypot(p[e*3]-p[(e-1)*3],p[e*3+1]-p[(e-1)*3+1],p[e*3+2]-p[(e-1)*3+2]),n=m[e-1]+Cn*t;n<m[e]&&(m[e]=n)}for(let e=r-1;e>=n;--e){let t=Math.hypot(p[(e+1)*3]-p[e*3],p[(e+1)*3+1]-p[e*3+1],p[(e+1)*3+2]-p[e*3+2]),n=m[e+1]+Cn*t;n<m[e]&&(m[e]=n)}}}let C=(e,t,n,r,i)=>{e[t*3]=n,e[t*3+1]=r,e[t*3+2]=i},w=(e,t,n)=>{e[t*3]=e[n*3],e[t*3+1]=e[n*3+1],e[t*3+2]=e[n*3+2]},T=(e,t,n)=>(e*o+t)*2+n;for(let e=0;e<o;e+=1){let t=p[e*3],n=p[e*3+1],r=p[e*3+2],o=i[e*3]*s,c=i[e*3+1]*s,l=i[e*3+2]*s,u=a[e*3],d=a[e*3+1],f=a[e*3+2],v=m[e],y=b(e),E=x(e),D=S(e);for(let a=0;a<2;a+=1){let s=a===0?1:-1,p=T(Tn,e,a),m=T(wn,e,a);C(h,p,t+s*o,n+s*c,Math.max(0,r+s*l)),C(h,m,t+s*o+v*u,n+s*c+v*d,Math.max(0,r+s*l+v*f)),C(g,p,u,d,f),C(g,m,u,d,f);let _=a===0?En:Dn;w(h,T(_,e,0),p),w(h,T(_,e,1),m);for(let t=0;t<2;t+=1)C(g,T(_,e,t),s*i[e*3],s*i[e*3+1],s*i[e*3+2])}for(let t=0;t<4;t+=1)for(let n=0;n<2;n+=1)C(_,T(t,e,n),y,E,D)}let E=0;for(let t of[wn,Tn,En,Dn])for(let n=0;n<e.count;n+=1)for(let r=e.start[n];r+1<e.start[n+1];r+=1){let e=T(t,r,0),n=T(t,r,1),i=T(t,r+1,0),a=T(t,r+1,1);y[E]=e,y[E+1]=n,y[E+2]=i,y[E+3]=i,y[E+4]=n,y[E+5]=a,E+=6}return f}var kn=1e6,An=e=>Number.isInteger(e)?`${e}.0`:String(e),jn=`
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
  return ${An(Xt)} * shadowLightImage(z, n, penumbra);
}

float shadowBlurPx(float z, vec2 n, vec4 penumbra, float px) {
  return px > 0.0 ? min(shadowBoxHalfWidth(z, n, penumbra) * px, ${An(kn)}) : 0.0;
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
`,Mn=`// P125: 影の被覆 = 硬い帯を画素の箱と光源の像の箱(半幅 vBlurPx)で畳んだ面積。w < PENUMBRA_W_MIN では edgeCoverage と同じ式。
float shadowCoverage() {
  vec2 grad = vec2(dFdx(vAcrossPx), dFdy(vAcrossPx));
  float gradLength = length(grad);
  vec2 axis = gradLength > 1e-6 ? abs(grad / gradLength) : vec2(1.0, 0.0);
  float wide = max(axis.x, axis.y);
  float thin = min(axis.x, axis.y);
  return penumbraCoverage(vAcrossPx, vRadiusPx, vBlurPx, wide, thin);
}`,Nn=.2,Pn=new Set([`glass`,`fiber`]);function Fn(e){let t=e.shade,n=typeof t==`number`&&Number.isFinite(t)?Math.min(1,Math.max(0,t)):Nn,r=e.shadow?.strength,i=typeof r==`number`&&Number.isFinite(r)?Math.max(0,r):1,a=Math.min(1,i*n),o=e.material&&Pn.has(e.material.name)?e.material.shadowClear:void 0;return{k:n,sigma:i,kappa:a,kappaDark:Math.min(1,Math.max(0,a*(1-(typeof o==`number`&&Number.isFinite(o)?o:0))))}}function In(e,t){let n=1-t.kappaDark;return[e[0]*n,e[1]*n,e[2]*n,1]}var Ln=.001,Rn=e=>Number.isNaN(e)?0:Math.min(1,Math.max(0,e)),zn=e=>Number.isNaN(e)||!(e>0)?0:e,Bn=e=>Number.isNaN(e)?Ln:Math.min(1,Math.max(e,Ln));function Vn(e,t){return!(e>0)||t===1/0?0:e===1/0?1:Rn(e/(e+Math.max(0,t)))}function Hn(e,t){return t===0||e===1?0:e===0?1/0:t*-Math.log(e)}function Un(e,t,n){let r=zn(n),i=Hn(e,t),a=r===0?1:Math.exp(-r),o=Vn(r,Number.isNaN(i)?0:i),s=Math.exp(-(i+r))+(o===0?0:e*o*(1-a)*a/2);return s>0?-Math.log(s):1/0}function Wn(e,t,n){let r=Bn(e),i=r>=1?0:t*-Math.log(r),a=(Number.isNaN(i)?0:i)+zn(n);return Number.isNaN(a)?0:a}function Gn(e){let t=e.map(e=>e===1/0?1/0:Number.isNaN(e)?0:e===-1/0?-Number.MAX_VALUE:e),n=t.reduce((e,t)=>t!==1/0&&Math.abs(t)>e?Math.abs(t):e,0);if(!t.some(e=>e===1/0)&&n===0)return{color:[1,1,1],tint:0};let r=n>0?n:1;return{color:t.map(e=>e===1/0?0:e===0?1:Math.exp(-e/r)),tint:r}}function Kn(e,t){let n=Math.cos(e),r=Math.sin(e),i=Math.cos(t),a=Math.sin(t);return new Float64Array([i,-a,0,n*a,n*i,-r,r*a,r*i,n])}function qn(e){return e===void 0||e.tilt===0&&e.turn===0&&(e.zoom===void 0||e.zoom===1)}function Jn(e){let t=Math.log2(e);if(!Number.isInteger(e)||e<1||!Number.isInteger(t)||t>30)throw Error(`表の texture の幅は正の整数の 2 の冪であること: ${e}`);return{mask:e-1,shift:t}}var Yn=7,Xn=Float32Array.BYTES_PER_ELEMENT,Zn=`#version 300 es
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
}`,Qn=`#version 300 es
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
}`,$n=`#version 300 es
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
}`,er=1024,{mask:tr,shift:nr}=Jn(er),rr=16384,ir=6,ar=`#version 300 es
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
  return texelFetch(table, ivec2(texel & ${tr}, texel >> ${nr}), 0);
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
}`,or=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,sr=`
const float BOX_FLOAT_MAX = 3.4e38;
out vec4 outColor;
vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${tr}, texel >> ${nr}), 0);
}
int boxFragmentTexel() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  return p.y * ${er} + p.x;
}
// Math.hypot の写し(大きな成分の 2 乗で溢れない)。成分に有限でない数があれば有限でない数か NaN を返す。
float boxLength(vec3 v) {
  float m = max(max(abs(v.x), abs(v.y)), abs(v.z));
  return m > 0.0 && m <= BOX_FLOAT_MAX ? m * length(v / m) : m;
}
bool boxFinite3(vec3 v) {
  return abs(v.x) <= BOX_FLOAT_MAX && abs(v.y) <= BOX_FLOAT_MAX && abs(v.z) <= BOX_FLOAT_MAX;
}
`,cr=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform int uTexels;
uniform float uDepth;
uniform float uRho;
${sr}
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
}`,lr=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxValues;
uniform highp sampler2D uBoxSpan;
uniform int uCount;
uniform int uStride;
uniform float uSlope;
${sr}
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
}`,ur=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxSpan;
uniform int uTexels;
uniform float uHalfWidth;
${sr}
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
}`,dr=32,fr=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxCorners;
uniform int uCount;
uniform vec4 uRow;
uniform int uFinal;
uniform float uSlotSign;
${sr}
void main() {
  ivec2 o = ivec2(gl_FragCoord.xy);
  float infinity = uintBitsToFloat(0x7f800000u);
  float z = 0.0;
  float hi = -infinity;
  float lo = infinity;
  for (int dy = 0; dy < ${dr}; dy++) {
    int row = (o.y * ${dr} + dy) * ${er} + o.x * ${dr};
    if (row >= uCount) break;
    for (int dx = 0; dx < ${dr}; dx++) {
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
}`,pr=`#version 300 es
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
  for (int dy = 0; dy < ${dr}; dy++) {
    int y = o.y * ${dr} + dy;
    if (y >= uSize.y) break;
    for (int dx = 0; dx < ${dr}; dx++) {
      int x = o.x * ${dr} + dx;
      if (x >= uSize.x) break;
      vec4 v = texelFetch(uBoxStage, ivec2(x, y), 0);
      if (v.x > z) z = v.x;
      if (v.y > hi) hi = v.y;
      if (v.z < lo) lo = v.z;
    }
  }
  outColor = vec4(z, hi, lo, uFinal == 1 ? uSlotSign : 0.0);
}`,mr=`#version 300 es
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
}`,hr=`#version 300 es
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
}`,gr=`#version 300 es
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
}`,_r=`#version 300 es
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
${Ht}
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
  vec3 shaded = iridShade(N, V, uLight, surface.rgb, uAmbient, uDiffuse, 1.0);
  float opacity = coverage * surface.a;
  outColor = vec4(shaded * opacity, opacity);
}`,vr=`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vWorld;

uniform vec4 uFront;
uniform vec4 uBack;
uniform vec4 uEye;
uniform float uNeonMean;
${Jt}
out vec4 outColor;

void main() {
  float edge = max(fwidth(vAcross), 1e-6);
  float coverage = clamp((1.0 - abs(vAcross)) / edge, 0.0, 1.0);
  if (coverage <= 0.0) discard;
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - vWorld : uEye.xyz;
  vec4 surface = dot(vNormal, toEye) < 0.0 ? uBack : uFront;
  vec3 shaded = neonEmit(surface.rgb, uNeonMean, 1.0);
  float opacity = coverage * surface.a;
  outColor = vec4(shaded * opacity, opacity);
}`,yr=`#version 300 es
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
}`,br=`#version 300 es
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
${xn}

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
}`,xr=`#version 300 es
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
}`,Sr=xr.replace(`#version 300 es
`,`#version 300 es
#define SCATTER_BOX
`),Cr=`#version 300 es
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
${tn}
// P122: 板の透過(src/render/caustic.ts の PLATE_GLSL = plateTransmittance の写し)。
${pn}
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
}`;function wr(e,t=Zn,n=Cr,r){let i=(t,n)=>{let i=e.createShader(t);if(!i)throw Error(`Unable to create WebGL band shader`);if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(i)??`WebGL band shader compilation failed`;throw e.deleteShader(i),r?.add(n),Error(t)}return i},a=i(e.VERTEX_SHADER,t),o;try{o=i(e.FRAGMENT_SHADER,n)}catch(t){throw e.deleteShader(a),t}let s=e.createProgram();if(!s)throw e.deleteShader(a),e.deleteShader(o),Error(`Unable to create WebGL band program`);if(e.attachShader(s,a),e.attachShader(s,o),e.linkProgram(s),e.deleteShader(a),e.deleteShader(o),!e.getProgramParameter(s,e.LINK_STATUS)){let t=e.getProgramInfoLog(s)??`WebGL band program link failed`;throw e.deleteProgram(s),Error(t)}return s}function Tr(e,t,n){let r=e.createShader(e.VERTEX_SHADER),i=e.createShader(e.FRAGMENT_SHADER),a=r&&i?e.createProgram():null;if(!r||!i||!a)throw r&&e.deleteShader(r),i&&e.deleteShader(i),Error(`Unable to create WebGL band program`);return e.shaderSource(r,t),e.compileShader(r),e.shaderSource(i,n),e.compileShader(i),e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),{program:a,vertex:r,fragment:i,vertexSource:t,fragmentSource:n}}function Er(e,t,n){let{program:r,vertex:i,fragment:a}=t,o=e.getProgramParameter(r,e.LINK_STATUS),s=``;if(!o){for(let[r,o]of[[i,t.vertexSource],[a,t.fragmentSource]])e.getShaderParameter(r,e.COMPILE_STATUS)||(n.add(o),s||=e.getShaderInfoLog(r)??``);s||=e.getProgramInfoLog(r)??``}if(e.deleteShader(i),e.deleteShader(a),!o)throw e.deleteProgram(r),Error(s||`WebGL band program link failed`);return r}function Dr(e,t){e.deleteShader(t.vertex),e.deleteShader(t.fragment),e.deleteProgram(t.program)}var Or=1e6,kr=/^#[0-9a-f]{6}$/i,Ar=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,jr=4,Mr=4,Nr=5,Pr=6,Fr=Math.PI/4,Ir=-Math.SQRT1_2,Lr=-Math.SQRT1_2,Rr=1.5,zr=1e6,Br=1e30,Vr=e=>Number.isInteger(e)?`${e}.0`:String(e),Hr=`#version 300 es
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
${jn}

vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${tr}, texel >> ${nr}), 0);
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
  float fringe = ppw > 0.0 ? min(${Vr(Rr)} / ppw, SHADOW_SHIFT_MAX) : 0.0;
  float blurLimit = ppw > 0.0 ? min(${Vr(zr)} / ppw, SHADOW_SHIFT_MAX) : SHADOW_SHIFT_MAX;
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
}`,Ur=[cr,lr,ur,fr,pr];function Wr(e,t=!1){let n=e.getExtension(`KHR_parallel_shader_compile`)!==null||Dt(e),r=(t,n)=>{let r=e.getUniformLocation(t,n);if(r===null)throw Error(`WebGL band uniform ${n} is unavailable`);return r},i=e=>{let t=t=>r(e,t);return{program:e,view:t(`uView`),proj:t(`uProj`),shadow:t(`uShadow`),shadowColor:t(`uShadowColor`),shadowAlpha:t(`uShadowAlpha`),cloth:t(`uCloth`),fill:t(`uFill`),front:t(`uFront`),back:t(`uBack`),light:t(`uLight`),viewDir:t(`uViewDir`),ambient:t(`uAmbient`),diffuse:t(`uDiffuse`),plate:t(`uPlate`)}},a=t?void 0:i(wr(e)),o=e.createVertexArray(),s=e.createBuffer(),c=e.createBuffer(),l=e.createBuffer(),u=null,d=new Float32Array;if(!o||!s||!c||!l)throw Error(`Unable to create WebGL band buffers`);e.bindVertexArray(o),e.bindBuffer(e.ARRAY_BUFFER,s),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,c);for(let t=0;t<4;t+=1)e.enableVertexAttribArray(t);e.bindVertexArray(null);let f=new Float32Array,p=new Float32Array,m=new Float64Array,h=new Float64Array,g=new Float32Array(16),_=new Float32Array(16),v=0,y=-1,b=-1,x,S=t=>{let n=Yn*Xn,r=t*n;e.bindBuffer(e.ARRAY_BUFFER,s),e.vertexAttribPointer(0,3,e.FLOAT,!1,n,r),e.vertexAttribPointer(1,3,e.FLOAT,!1,n,r+3*Xn),e.vertexAttribPointer(2,1,e.FLOAT,!1,n,r+6*Xn),e.bindBuffer(e.ARRAY_BUFFER,l),e.vertexAttribPointer(3,1,e.FLOAT,!1,Xn,t*Xn)},C=new Map,w=new Set,T=(e,t)=>`${e}\u0000${t}`,E=(t,n)=>{let r=T(t,n);if(!(C.has(r)||w.has(t)||w.has(n)))try{C.set(r,Tr(e,t,n))}catch{}},D=(t,n)=>{let r=T(t,n),i=C.get(r);if(i)return C.delete(r),Er(e,i,w);if(w.has(t)||w.has(n))throw Error(`WebGL band shader compilation failed`);return wr(e,t,n,w)},O=(t,n)=>{let r=T(t,n),i=C.get(r);return i?(C.delete(r),Er(e,i,w)):wr(e,t,n)},k=()=>(a??=i(O(Zn,Cr)),a),A=(t,n)=>{let r=T(t,n),i=C.get(r);i&&(C.delete(r),Dr(e,i))},j,M=!1,N=new Float32Array,P=new Float32Array,F=new Float64Array,I=()=>{if(j||M)return j;let t;try{t=O(Qn,mr)}catch{M=!0;return}let n=e.createBuffer();if(!n){e.deleteProgram(t),M=!0;return}let i=e=>r(t,e);return j={program:t,view:i(`uView`),proj:i(`uProj`),front:i(`uFront`),back:i(`uBack`),light:i(`uLight`),eye:i(`uEye`),ambient:i(`uAmbient`),diffuse:i(`uDiffuse`),silk:i(`uSilk`),streak:i(`uStreak`),tangentBuffer:n},j},L,R=!1,z=()=>{if(L||R)return L;let e;try{e=O(hr,gr)}catch{R=!0;return}let t=t=>r(e,t);return L={program:e,view:t(`uView`),proj:t(`uProj`),front:t(`uFront`),back:t(`uBack`),light:t(`uLight`),eye:t(`uEye`),ambient:t(`uAmbient`),diffuse:t(`uDiffuse`),rubber:t(`uRubber`)},L},B,V=!1,H=(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),iridA:e(`uIridA`),iridB:e(`uIridB`)}),ee=()=>{if(B||V)return B;let t;try{t=O(hr,_r)}catch{V=!0;return}try{B=H(e=>r(t,e),t)}catch{e.deleteProgram(t),V=!0;return}return B},te,U=!1,ne=(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),front:e(`uFront`),back:e(`uBack`),eye:e(`uEye`),neon:e(`uNeon`),mean:e(`uNeonMean`)}),re=()=>{if(te||U)return te;let t;try{t=O(hr,vr)}catch{U=!0;return}try{te=ne(e=>r(t,e),t)}catch{e.deleteProgram(t),U=!0;return}return te},ie=e=>e?.name===`silk`&&I()?`silk`:e?.name===`rubber`&&z()?`rubber`:e?.name===`irid`&&ee()?`irid`:e?.name===`neon`&&re()?`neon`:`standard`,ae,oe=!1,se=()=>{if(ae||oe)return ae;let t;try{t=O(Qn,yr)}catch{oe=!0;return}let n=e.createBuffer();if(!n){e.deleteProgram(t),oe=!0;return}let i=e=>r(t,e);return ae={program:t,view:i(`uView`),proj:i(`uProj`),pass:i(`uPass`),front:i(`uFront`),back:i(`uBack`),light:i(`uLight`),eye:i(`uEye`),glass:i(`uGlass`),glassB:i(`uGlassB`),glassC:i(`uGlassC`),tangentBuffer:n},ae},W,G=!1,K=!1,ce=()=>{if(W||G)return W;let t;try{t=D($n,br)}catch{G=!0;return}let n=e.createBuffer();if(!n){e.deleteProgram(t),G=!0;return}let i=e=>r(t,e);try{W={program:t,view:i(`uView`),proj:i(`uProj`),pass:i(`uPass`),front:i(`uFront`),back:i(`uBack`),light:i(`uLight`),eye:i(`uEye`),glass:i(`uGlass`),glassB:i(`uGlassB`),glassC:i(`uGlassC`),thick:i(`uThick`),boxSpan:i(`uBoxSpan`),slopeBuffer:n}}catch{e.deleteProgram(t),e.deleteBuffer(n),G=!0;return}return W},le,q=!1,ue=!1,de=()=>{if(le||q)return le;let t;try{t=O(Qn,xr)}catch{q=!0;return}let n=e=>r(t,e);try{le={program:t,view:n(`uView`),proj:n(`uProj`),pass:n(`uPass`),light:n(`uLight`),eye:n(`uEye`),scatter:n(`uScatter`),scatterColor:n(`uScatterColor`),scatterB:n(`uScatterB`)}}catch{e.deleteProgram(t),q=!0;return}return le},fe=0,J=-1,pe=new Float64Array,Y=new Float64Array,me=new Float64Array,he=new Float64Array,ge=!1,_e=(e,t,n)=>{for(let r=0;r<n;r+=1)if(!Object.is(e[r],t[r]))return!1;return!0},ve=(e,t,n)=>{let r=e.length>=n?e:new Float64Array(n);for(let e=0;e<n;e+=1)r[e]=t[e];return r},ye=e=>{let t=e.count>0?e.start[e.count]:0,n=e.band,r=e.bandNormal,i=n!==void 0&&r!==void 0;J===e.count&&ge===i&&_e(pe,e.start,e.count+1)&&_e(Y,e.center,t*3)&&(!i||_e(me,n,t*3)&&_e(he,r,t*3))||(fe+=1,J=e.count,ge=i,pe=ve(pe,e.start,e.count+1),Y=ve(Y,e.center,t*3),i&&(me=ve(me,n,t*3),he=ve(he,r,t*3)))},be=0,X,xe=-1,Se=e=>{xe!==be&&(xe=be,ye(e))},Ce=-1,we=(e,t,n)=>(Se(e),F.length<n*3&&(F=new Float64Array(n*3),Ce=-1),Ce!==fe&&(bn({count:e.count,start:e.start,center:e.center,bandNormal:t},F),Ce=fe),F),Te=!1,Ee,De=!1,Oe,ke=!1,Ae,je=!1,Me,Ne=!1,Pe,Fe=!1,Ie,Le=!1,Re=(t,n)=>{let i;try{i=D(ar,t)}catch{return}try{return n(e=>r(i,e),i)}catch{e.deleteProgram(i);return}},ze=e=>({faceBase:e(`uFaceBase`),points:e(`uBoxPoints`),values:e(`uBoxValues`),corners:e(`uBoxCorners`),range:e(`uBoxRange`)}),Be=()=>(Oe||ke||(Oe=Re(Cr,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),shadow:e(`uShadow`),shadowColor:e(`uShadowColor`),shadowAlpha:e(`uShadowAlpha`),cloth:e(`uCloth`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),viewDir:e(`uViewDir`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),box:ze(e)})),ke=!Oe),Oe),Ve=()=>(Ae||je||(Ae=Re(gr,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),rubber:e(`uRubber`),box:ze(e)})),je=!Ae),Ae),He=()=>(Pe||Fe||(Pe=Re(_r,(e,t)=>({...H(e,t),box:ze(e)})),Fe=!Pe),Pe),Ue=()=>(Ie||Le||(Ie=Re(vr,(e,t)=>({...ne(e,t),box:ze(e)})),Le=!Ie),Ie),We=()=>(Me||Ne||(Me=Re(mr,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),silk:e(`uSilk`),streak:e(`uStreak`),box:ze(e)})),Ne=!Me),Me),Ge,Ke=!1,qe=!1,Je=()=>(Ge||Ke||(Ge=Re(br,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),pass:e(`uPass`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),glass:e(`uGlass`),glassB:e(`uGlassB`),glassC:e(`uGlassC`),thick:e(`uThick`),box:ze(e)})),Ke=!Ge),Ge),Ye,Xe=!1,Ze=()=>{if(Ye||Xe)return Ye;let t;try{t=D(Hr,Cr)}catch{Xe=!0;return}let n=e=>r(t,e);try{Ye={program:t,view:n(`uView`),proj:n(`uProj`),shadow:n(`uShadow`),shadowColor:n(`uShadowColor`),shadowAlpha:n(`uShadowAlpha`),cloth:n(`uCloth`),front:n(`uFront`),back:n(`uBack`),light:n(`uLight`),viewDir:n(`uViewDir`),ambient:n(`uAmbient`),diffuse:n(`uDiffuse`),plate:n(`uPlate`),points:n(`uBoxPoints`),corners:n(`uBoxCorners`),range:n(`uBoxRange`),shadowLight:n(`uShadowLight`),shadowLens:n(`uShadowLens`)}}catch{e.deleteProgram(t),Xe=!0;return}return Ye},Qe,$e=!1,et=()=>(Qe||$e||(Qe=Re(Sr,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),pass:e(`uPass`),light:e(`uLight`),eye:e(`uEye`),scatter:e(`uScatter`),scatterColor:e(`uScatterColor`),scatterB:e(`uScatterB`),thick:e(`uThick`),box:ze(e)})),$e=!Qe),Qe),tt=(e,t,n=!1)=>{let r=[],i=(e,t)=>{r.push([e,t])};if(e===`glass`?(!Ge&&!Ke&&i(ar,br),t&&!Qe&&!$e&&i(ar,Sr)):(e===`silk`&&!Me&&!Ne&&i(ar,mr),e===`irid`&&!Pe&&!Fe&&i(ar,_r),e===`neon`&&!Ie&&!Le&&i(ar,vr),e===`standard`&&!Oe&&!ke&&i(ar,Cr),e===`silk`||e===`irid`||e===`neon`||n&&e!==`rubber`||Ae||je||i(ar,gr)),!Ee&&!De)for(let e of Ur)i(or,e);return!Ye&&!Xe&&i(Hr,Cr),r},nt=(e,t,n=!1)=>{for(let[r,i]of tt(e,t,n))E(r,i)},rt=e=>{let t=[];if(e===`silk`&&!Me&&!Ne&&t.push([ar,mr]),e===`rubber`&&!Ae&&!je&&t.push([ar,gr]),e===`irid`&&!Pe&&!Fe&&t.push([ar,_r]),e===`neon`&&!Ie&&!Le&&t.push([ar,vr]),e===`standard`&&!Oe&&!ke&&t.push([ar,Cr]),!Ee&&!De)for(let e of Ur)t.push([or,e]);return!Ye&&!Xe&&t.push([Hr,Cr]),t},it=e=>{for(let[t,n]of rt(e))E(t,n)},at=(t,n)=>{let r=C.get(T(t,n));return r!==void 0&&!Pt(e,r.program)},ot=e=>{for(let[t,n]of e)E(t,n);let t=!1;for(let[n,r]of e)at(n,r)&&(t=!0);return t},st=!1,ct,lt,ut,dt=(t,n,r)=>{if(!r||n?.name===`glass`||De||Xe||ke||je||Ne||M||R||V||Fe||U||Le||!e.getExtension(`EXT_color_buffer_float`)||r.forceAlphaShadow===!0||!t.background)return!0;let i=r.color(t.background),a=In(i,Fn(t)),o=[0,1,2].every(e=>a[e]<=i[e]),s=[0,1,2].every(e=>a[e]>=i[e]);return!(i[3]>=1&&(o||s))},ft=(e,t,n)=>{let r=t?.name,i=[],o=!a&&dt(e,t,n);if(o&&i.push([Zn,Cr]),r===`silk`&&!j&&!M&&i.push([Qn,mr]),r===`rubber`&&!L&&!R&&i.push([hr,gr]),r===`irid`&&!B&&!V&&i.push([hr,_r]),r===`neon`&&!te&&!U&&i.push([hr,vr]),r===`glass`&&!ae&&!oe&&i.push([Qn,yr]),ot(i))return!1;o&&k(),r===`silk`&&I(),r===`rubber`&&z(),r===`irid`&&ee(),r===`neon`&&re(),r===`glass`&&se();let s=!(yn(e.band?.thickness)>0),c=r===`glass`&&e.band?.glassMode===`scatter`,l=[];if(r===`glass`&&ae)s?(l.push(...rt(`glass`)),t?.dispersionMode===`plate`&&!W&&!G&&l.push([$n,br]),c&&!le&&!q&&l.push([Qn,xr])):l.push(...tt(`glass`,c));else if(r===`glass`)s&&l.push(...rt(`standard`));else{let e=r===`silk`&&j?`silk`:r===`rubber`&&L?`rubber`:r===`irid`&&B?`irid`:r===`neon`&&te?`neon`:`standard`;l.push(...s?rt(e):tt(e,!1))}return!ot(l)},pt=t=>{if(!n)return!1;let r=(t,n)=>{let r=C.get(T(t,n));return r!==void 0&&!Pt(e,r.program)};return t===`silk`&&!Me&&!Ne&&r(ar,mr)||t===`rubber`&&!Ae&&!je&&r(ar,gr)||t===`irid`&&!Pe&&!Fe&&r(ar,_r)||t===`neon`&&!Ie&&!Le&&r(ar,vr)||t===`standard`&&!Oe&&!ke&&r(ar,Cr)||!Ee&&!De&&Ur.some(e=>r(or,e))?!0:!Ye&&!Xe&&r(Hr,Cr)},mt=()=>{if(Ee||De)return Ee;if(!e.getExtension(`EXT_color_buffer_float`)){for(let e of Ur)A(or,e);De=!0;return}let t=[],n=(n,r)=>{let i=D(or,n);return t.push(i),{program:i,u:Object.fromEntries(r.map(t=>[t,e.getUniformLocation(i,t)]))}},r;try{r={valuesPass:n(cr,[`uBoxPoints`,`uTexels`,`uDepth`,`uRho`]),spanPass:n(lr,[`uBoxPoints`,`uBoxValues`,`uBoxSpan`,`uCount`,`uStride`,`uSlope`]),cornerPass:n(ur,[`uBoxPoints`,`uBoxSpan`,`uTexels`,`uHalfWidth`]),reduceFirst:n(fr,[`uBoxCorners`,`uCount`,`uRow`,`uFinal`,`uSlotSign`]),reduceNext:n(pr,[`uBoxStage`,`uSize`,`uFinal`,`uSlotSign`])}}catch{for(let n of t)e.deleteProgram(n);for(let e of Ur)A(or,e);De=!0;return}let i=e.createVertexArray(),a=e.createVertexArray(),s=e.createFramebuffer(),l=Array.from({length:10},()=>e.createTexture());if(!i||!a||!s||l.some(e=>!e)){i&&e.deleteVertexArray(i),a&&e.deleteVertexArray(a),s&&e.deleteFramebuffer(s);for(let t of l)t&&e.deleteTexture(t);for(let n of t)e.deleteProgram(n);De=!0;return}e.bindVertexArray(i),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,c),e.activeTexture(ht[0]);for(let t of l)e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindVertexArray(o);let u=l,d=e=>({texture:u[e],width:0,rows:0}),f=Number(e.getParameter(e.MAX_TEXTURE_SIZE));return Ee={vao:i,points:{textures:u.slice(0,3),rows:[0,0,0],turn:2,texels:3,data:new Float32Array},values:d(3),corners:d(4),range:d(5),spans:[d(6),d(7)],stages:[d(8),d(9)],framebuffer:s,passVao:a,...r,maxRows:Number.isFinite(f)&&f>0?Math.min(f,rr):rr},Ee},ht=[e.TEXTURE6,e.TEXTURE7,e.TEXTURE8,e.TEXTURE9],gt=(t,n,r)=>{t.turn=(t.turn+1)%3;let i=t.texels===0?1:er;e.activeTexture(ht[n]),e.bindTexture(e.TEXTURE_2D,t.textures[t.turn]),t.rows[t.turn]!==r&&(e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,i,r,0,e.RGBA,e.FLOAT,null),t.rows[t.turn]=r),e.texSubImage2D(e.TEXTURE_2D,0,0,0,i,r,e.RGBA,e.FLOAT,t.data,0)},_t=(e,t)=>Math.max(1,Math.ceil(e*t/er)),vt=(e,t)=>{let n=4*er*t;return e.data.length<n&&(e.data=new Float32Array(n)),e.data},yt=(t,n,r)=>{(t.width!==n||t.rows!==r)&&(e.activeTexture(ht[0]),e.bindTexture(e.TEXTURE_2D,t.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,r,0,e.RGBA,e.FLOAT,null),t.width=n,t.rows=r)},bt=-1,xt=NaN,St=NaN,Ct=0,wt=e=>{let t=0;for(let n=0;n<e.count;n+=1)t=Math.max(t,e.start[n+1]-e.start[n]);let n=0;for(;2**n<t;)n+=1;return n},Tt=(t,n,r,i,a,o,s,c)=>{Se(n);let l=n.band,u=n.bandNormal,d=n.center,f=1/(n.count+1),p=bt===fe&&Object.is(xt,i)&&Object.is(St,a)&&Ct===r,m=_t(1,r);if(!p){let e=vt(t.points,_t(3,r));for(let t=0;t<n.count;t+=1){let r=n.start[t],i=n.start[t+1]-1,a=1-(t+1)*f;for(let t=r;t<=i;t+=1){for(let n=0;n<3;n+=1)e[t*12+n]=d[t*3+n],e[t*12+4+n]=l[t*3+n],e[t*12+8+n]=u[t*3+n];e[t*12+3]=r,e[t*12+7]=i,e[t*12+11]=a}}gt(t.points,0,_t(3,r)),yt(t.values,er,_t(2,r)),yt(t.corners,er,_t(4,r)),yt(t.spans[0],er,m),yt(t.spans[1],er,m)}let h=[],g=Math.ceil(er/dr),_=Math.ceil(m/dr);for(h.push([g,_]);g>1||_>1;)g=Math.ceil(g/dr),_=Math.ceil(_/dr),h.push([g,_]);let v=h.length-1,y=e=>e===v?t.range:t.stages[e&1];h.forEach(([e,t],n)=>yt(y(n),e,t));let b=(t,n)=>{e.activeTexture(ht[t]),e.bindTexture(e.TEXTURE_2D,n)},x=t=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.texture,0),e.viewport(0,0,t.width,t.rows)},S=(t,n,r)=>{e.useProgram(t.program),r(t.u),x(n),e.drawArrays(e.TRIANGLES,0,3)};e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.bindVertexArray(t.passVao);let C=t.points.textures[t.points.turn];if(!p){let o=yn(a);b(0,C),S(t.valuesPass,t.values,t=>{e.uniform1i(t.uBoxPoints,ir),e.uniform1i(t.uTexels,2*r),e.uniform1f(t.uDepth,o),e.uniform1f(t.uRho,Sn)}),b(1,t.values.texture);let s=wt(n),c=1;for(let n=-1;n<s;n+=1){let i=1-c;b(2,t.spans[c].texture),S(t.spanPass,t.spans[i],t=>{e.uniform1i(t.uBoxPoints,ir),e.uniform1i(t.uBoxValues,7),e.uniform1i(t.uBoxSpan,8),e.uniform1i(t.uCount,r),e.uniform1i(t.uStride,n<0?0:2**n),e.uniform1f(t.uSlope,Cn)}),c=i}b(2,t.spans[c].texture),S(t.cornerPass,t.corners,t=>{e.uniform1i(t.uBoxPoints,ir),e.uniform1i(t.uBoxSpan,8),e.uniform1i(t.uTexels,4*r),e.uniform1f(t.uHalfWidth,i)}),bt=fe,xt=i,St=a,Ct=r}let w=o?f:-f;b(2,t.corners.texture),S(t.reduceFirst,y(0),t=>{e.uniform1i(t.uBoxCorners,8),e.uniform1i(t.uCount,r),e.uniform4f(t.uRow,s[2],s[6],s[10],s[14]),e.uniform1i(t.uFinal,+(v===0)),e.uniform1f(t.uSlotSign,w)});for(let n=1;n<=v;n+=1){let r=y(n-1);b(3,r.texture),S(t.reduceNext,y(n),t=>{e.uniform1i(t.uBoxStage,9),e.uniform2i(t.uSize,r.width,r.rows),e.uniform1i(t.uFinal,+(n===v)),e.uniform1f(t.uSlotSign,w)})}e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.enable(e.BLEND),c&&e.enable(e.DEPTH_TEST),b(0,C),b(1,t.values.texture),b(2,t.corners.texture),b(3,t.range.texture),e.activeTexture(e.TEXTURE0),Et=[C,t.values.texture,t.corners.texture,t.range.texture]},Et=[],Ot=()=>{Et.forEach((t,n)=>{e.activeTexture(ht[n]),e.bindTexture(e.TEXTURE_2D,t)}),e.activeTexture(e.TEXTURE0)},kt=()=>{for(let t=0;t<4;t+=1)e.activeTexture(ht[t]),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},At=(t,n)=>{e.uniform1i(t.points,ir),e.uniform1i(t.values,7),e.uniform1i(t.corners,8),e.uniform1i(t.range,9),e.uniform1i(t.faceBase,n)},jt=(e,t)=>{if(e.count!==y||t!==b||!x)return!1;if(x===e.start)return!0;for(let t=0;t<=e.count;t+=1)if(x[t]!==e.start[t])return!1;return!0},Mt=(t,n)=>{let r=0;for(let e=0;e<t.count;e+=1)r+=Math.max(0,t.start[e+1]-t.start[e]-1);let i=new Uint32Array(r*6),a=0;for(let e=0;e<t.count;e+=1)for(let n=t.start[e];n+1<t.start[e+1];n+=1){let e=n*2;i[a]=e,i[a+1]=e+1,i[a+2]=e+2,i[a+3]=e+2,i[a+4]=e+1,i[a+5]=e+3,a+=6}e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,c),e.bufferData(e.ELEMENT_ARRAY_BUFFER,i,e.STATIC_DRAW),v=a,y=t.count,b=n,x=Uint32Array.from(t.start.subarray(0,t.count+1))},Nt=(t,n,r,i,a,o,s)=>{let c=n.light?.size??0,l={x:a,y:o},u=e.drawingBufferWidth,d=e.drawingBufferHeight,p=r.view,g=r.proj,_=(e,t,n,r)=>{let i=0;for(let a=0;a<4;a+=1){let o=g[a*4+e];o!==0&&(i+=o*(p[a]*t+p[4+a]*n+p[12+a]*r))}return i},v=(e,t,n,r)=>{let i=_(0,e,t,1),a=_(1,e,t,1),o=Math.max(_(3,e,t,1),1e-6),s=_(0,n,r,0),c=_(1,n,r,0),l=_(3,n,r,0),f=(s*o-i*l)/(o*o)*.5*u,p=(c*o-a*l)/(o*o)*.5*d,m=Math.hypot(f,p);return Number.isFinite(m)?m:0},y=e=>.5*(m[e*4]+m[e*4+2]),b=e=>.5*(m[e*4+1]+m[e*4+3]);for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.start[e+1]-1;for(let e=n;e<=r;e+=1){let t=e>n?e-1:e,a=e<r?e+1:e,o=y(e),u=b(e),d=m[e*4],p=m[e*4+1],g=y(a)-y(t),_=b(a)-b(t),x=Math.hypot(g,_),S=0,C=1;if(x>1e-12)S=-_/x,C=g/x;else{let e=Math.hypot(d-o,p-u);e>1e-12&&(S=(d-o)/e,C=(p-u)/e)}let w=(d-o)*S+(p-u)*C,T=w<0?-1:1,E=T*S,D=T*C;w=Number.isFinite(w)?Math.abs(w):0;let O=v(o,u,E,D),k=O>0?Math.min(Rr/O,Br):0,A=O>0?Math.min(zr/O,Br):Br,j=e=>{let t=$t({z:h[e],elevation:i,size:c,dir:l,normal:{x:E,y:D}}),n=Math.min(Xt*t,A);return Number.isFinite(n)&&n>0?n:0},M=j(e*2),N=j(e*2+1),P=1/0,F=0;if(e>n&&e<r){let e=o-y(t),n=u-b(t),r=y(a)-o,i=b(a)-u;F=e*i-n*r,F!==0&&(P=Math.hypot(e,n)*Math.hypot(r,i)*x/(2*Math.abs(F)))}for(let t=0;t<2;t+=1){let n=t===0?1:-1,r=e*2+t,i=t===0?M:N,a=n*E,o=n*D,c=w+i+k;i>0&&(a*S+o*C)*F>0&&(c=Math.min(c,Math.max(w+k,P)));let l=c-w,u=s+r*Yn;f[u]=m[r*2]+a*l,f[u+1]=m[r*2+1]+o*l,f[u+3]=w,f[u+4]=M,f[u+5]=N,f[u+6]=n*c}}}},Ft=(t,n,r,i)=>{let a=t.bandNormal,o=t.start[t.count];d.length<o*6&&(d=new Float32Array(o*6));for(let e=0;e<o;e+=1)for(let t=0;t<3;t+=1){let n=a?a[e*3+t]:0,r=Number.isFinite(n)?n:0;d[e*6+t]=r,d[e*6+3+t]=r}e.uniform4f(r,Ar(n.eta,1),Ar(n.dispersion,0),i??Ar(n.tint,0),1),u??=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,d.subarray(0,o*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(Nr,3,e.FLOAT,!1,3*Xn,0),e.enableVertexAttribArray(Nr)},It=(t,n,r)=>{let i=n.proj[11];if(i!==0){let a=-r[12],o=-r[13],s=-n.proj[15]/i-r[14];e.uniform4f(t,r[0]*a+r[1]*o+r[2]*s,r[4]*a+r[5]*o+r[6]*s,r[8]*a+r[9]*o+r[10]*s,1)}else e.uniform4f(t,r[2],r[6],r[10],0)};return{silkUnavailable:()=>M,rubberUnavailable:()=>R,iridUnavailable:()=>V,neonUnavailable:()=>U,glassUnavailable:()=>oe,thickUnavailable:()=>G&&K||qe,boxWallUnavailable:()=>Te,scatterUnavailable:()=>ue,provisional:()=>X!==void 0,linkSettled:()=>X===void 0||!pt(X),warm(t,n){let r=t?.name,i=C.size;r===`glass`?ae&&nt(`glass`,n===!0,!0):r===`silk`?j?nt(`silk`,!1,!0):M&&nt(`standard`,!1,!0):r===`rubber`?L?nt(`rubber`,!1,!0):R&&nt(`standard`,!1,!0):r===`irid`?B?nt(`irid`,!1,!0):V&&nt(`standard`,!1,!0):r===`neon`?te?nt(`neon`,!1,!0):U&&nt(`standard`,!1,!0):nt(`standard`,!1,!0),C.size>i&&e.flush()},ready(n,r,i){return!t||(ct=n,lt=r,ut=i,st=!ft(n,r,i),st&&e.flush(),!st)},pending:()=>st,settle(){return st&&ct&&(st=!ft(ct,lt,ut)),!st},draw(t,n,r,i,a,c,u){let d=yn(n.band?.thickness),y=c?.name===`glass`?d:0;Te=!1,qe=!1;let b=c?.name===`glass`&&c.dispersionMode===`plate`;K=y>0||b;let x=c?.name===`glass`&&n.band?.glassMode===`scatter`;ue=!1,X=void 0;let C=t.band,w=t.bandNormal;if(!C||!w||!n.band)return;be+=1;let T=t.start[t.count],E=Math.max(0,n.band.width)/2,D=n.light?.dir.x??Ir,O=n.light?.dir.y??Lr,A=n.light?.elevation??Fr,j=Math.tan(A);e.bindVertexArray(o),e.bindBuffer(e.ARRAY_BUFFER,s);let M=T*4*Yn;f.length<M&&(f=new Float32Array(M),e.bufferData(e.ARRAY_BUFFER,f.byteLength,e.DYNAMIC_DRAW)),jt(t,T)||Mt(t,T);let L=a.view,R=n.view,B=qn(R)||R===void 0;p.length<T*4&&(p=new Float32Array(T*4)),m.length<T*4&&(m=new Float64Array(T*4)),h.length<T*2&&(h=new Float64Array(T*2));let V,H,te,U,ne=!(d>0);if(ne&&v>0){let e=c?.name===`glass`&&se()!==void 0;e||(V=ie(c)),it(V??`glass`);let t=!1;pt(V??`glass`)?X=V??`glass`:t=e?!0:V===`silk`?We()!==void 0:V===`rubber`?Ve()!==void 0:V===`irid`?He()!==void 0:V===`neon`?Ue()!==void 0:Be()!==void 0;let n=t?mt():void 0,r=n&&_t(4,T)<=n.maxRows&&Ze()?n:void 0;e?U=r:H=r}if(d>0&&v>0){let e=!1,t=c?.name===`glass`&&se()!==void 0;if(c?.name!==`glass`&&(V=ie(c)),t?nt(`glass`,x):V&&nt(V,!1),c?.name===`glass`?t&&(e=Je()!==void 0,qe=!0):(e=V===`silk`?We()!==void 0:V===`rubber`?Ve()!==void 0:V===`irid`?He()!==void 0:V===`neon`?Ue()!==void 0:Be()!==void 0&&Ve()!==void 0,Te=!0),qe||Te){let t=e?mt():void 0,n=t&&_t(4,T)<=t.maxRows&&Ze()?t:void 0;qe?(te=n,qe=!n):(H=n,Te=!n)}}let ae=H??te??U,oe=!H&&!te;if(oe){let r=0;for(let e=0;e<T;e+=1){let n=t.center[e*3+2]+E;n>r&&(r=n)}let i=1/(t.count+1),o=T*2*Yn,s=1/0,c=-1/0;for(let e=0;e<t.count;e+=1){let n=1-(e+1)*i;for(let a=t.start[e];a<t.start[e+1];a+=1){let e=t.center[a*3],l=t.center[a*3+1],u=t.center[a*3+2],d=C[a*3]*E,g=C[a*3+1]*E,_=C[a*3+2]*E;for(let t=0;t<2;t+=1){let v=t===0?1:-1,y=e+v*d,b=l+v*g,x=Math.max(0,u+v*_),S=(a*2+t)*Yn,C=o+S,E=x===0?0:x/j;f[S]=y,f[S+1]=b,f[S+2]=x;let k=a*2+t;if(B)p[k]=n+i*(.5-.45*(r>0?x/r:0));else{let e=L[2]*y+L[6]*b+L[10]*x+L[14];p[k]=e,e<s&&(s=e),e>c&&(c=e)}p[T*2+k]=n+i*.5,m[k*2]=y-D*E,m[k*2+1]=b-O*E,h[k]=x,f[S+3]=w[a*3],f[S+4]=w[a*3+1],f[S+5]=w[a*3+2],f[S+6]=v,f[C+2]=0}}}if(ae||Nt(t,n,a,A,D,O,o),!B&&T>0){let e=c-s,t=Number.isFinite(e)&&e>1e-9?.98/e:0;for(let e=0;e<T*2;e+=1)p[e]=t===0?.5:.01+(c-p[e])*t}M>0&&e.bufferSubData(e.ARRAY_BUFFER,0,f,0,M),e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,p.subarray(0,T*4),e.DYNAMIC_DRAW)}let W=c?.name===`silk`?I():void 0,G=c?.name===`rubber`?z():void 0,le=c?.name===`irid`?ee():void 0,q=c?.name===`neon`?re():void 0,fe=c?.name===`glass`?se():void 0,J=te?Ge:void 0,pe=fe&&K&&!J?ce():void 0,Y=fe&&x&&!(y>0)?de():void 0;fe&&x&&!(y>0)&&!Y&&(ue=!0);let me=fe&&x&&y>0&&J?et():void 0;fe&&x&&y>0&&!me&&(ue=!0);let he=Y??me;if((W||fe)&&oe){N.length<T*6&&(N=new Float32Array(T*6));for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.start[e+1]-1;for(let e=n;e<=r;e+=1){let i=e>n?e-1:e,a=e<r?e+1:e,o=t.center[a*3]-t.center[i*3],s=t.center[a*3+1]-t.center[i*3+1],c=t.center[a*3+2]-t.center[i*3+2],l=Math.hypot(o,s,c);l>1e-12?(o/=l,s/=l,c/=l):(o=1,s=0,c=0);for(let t=0;t<2;t+=1){let n=(e*2+t)*3;N[n]=o,N[n+1]=s,N[n+2]=c}}}}for(let e=0;e<16;e+=1)g[e]=a.view[e],_[e]=a.proj[e];let ge=r(n.background),_e=In(ge,Fn(n)),ve=[0,1,2].every(e=>_e[e]<=ge[e]),ye=[0,1,2].every(e=>_e[e]>=ge[e]),xe=u?.forceAlphaShadow!==!0&&ge[3]>=1&&(ve||ye),Se=fe?r(kr.test(n.band.glassColor??``)?n.band.glassColor:`#ffffff`):void 0,Ce=Se??r(n.band.front),Ee=Se??(n.band.back===void 0?Ce:r(n.band.back)),De=n.band.glassHaze,ke=typeof De==`number`&&Number.isFinite(De)?Math.max(0,De):1,je=Ar(c?.tint,0),Ne,Fe;if(he&&Se){let e=e=>[e(Se[0],je,ke),e(Se[1],je,ke),e(Se[2],je,ke)];Ne=Gn(e(Un)),Fe=Gn(e(Wn))}let Le=Ne?[...Ne.color,1]:Ce,Re=Ne?[...Ne.color,1]:Ee,ze=Math.cos(A),Ke,Xe=()=>{let t=k();return e.useProgram(t.program),Ke!==t&&(Ke=t,e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform4f(t.shadowColor,_e[0],_e[1],_e[2],_e[3]),e.uniform1f(t.shadowAlpha,1),e.uniform4f(t.cloth,ge[0],ge[1],ge[2],ge[3]),e.uniform4f(t.front,Le[0],Le[1],Le[2],Le[3]),e.uniform4f(t.back,Re[0],Re[1],Re[2],Re[3]),e.uniform3f(t.light,D*ze,O*ze,Math.sin(A)),e.uniform3f(t.viewDir,L[2],L[6],L[10]),e.uniform1f(t.ambient,i.ambient),e.uniform1f(t.diffuse,i.diffuse)),t};if(e.enable(e.BLEND),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.enable(e.DEPTH_TEST),e.depthMask(!0),v>0){e.disable(e.DEPTH_TEST);let r=fe!==void 0&&c?.name===`glass`&&u?.causticZero!==!0,s=ae?Ye:void 0;if(ae&&s){Tt(ae,t,T,E,d,B,L,!1),e.bindVertexArray(ae.vao);let a=s;e.useProgram(a.program),e.uniformMatrix4fv(a.view,!1,g),e.uniformMatrix4fv(a.proj,!1,_),e.uniform4f(a.shadowColor,_e[0],_e[1],_e[2],_e[3]),e.uniform1f(a.shadowAlpha,1),e.uniform4f(a.cloth,ge[0],ge[1],ge[2],ge[3]),e.uniform4f(a.front,Le[0],Le[1],Le[2],Le[3]),e.uniform4f(a.back,Re[0],Re[1],Re[2],Re[3]),e.uniform3f(a.light,D*ze,O*ze,Math.sin(A)),e.uniform3f(a.viewDir,L[2],L[6],L[10]),e.uniform1f(a.ambient,i.ambient),e.uniform1f(a.diffuse,i.diffuse),e.uniform1i(a.points,ir),e.uniform1i(a.corners,8),e.uniform1i(a.range,9),e.uniform4f(a.shadowLight,D,O,j,0),e.uniform4f(a.shadowLens,Qt(n.light?.size??0),Math.sin(A),e.drawingBufferWidth,e.drawingBufferHeight),e.uniform1i(a.shadow,xe?1:3),r&&Ft(t,c,a.plate,Ne?.tint)}else{let n=Xe();e.uniform1i(n.shadow,xe?1:3),S(T*2),r&&Ft(t,c,n.plate,Ne?.tint)}let l=(t,n)=>{let r=u?.joinShadow;r&&(r({alphaOnly:t,equation:n,cloth:ge,shadow:_e}),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),ae&&s?(e.useProgram(s.program),e.bindVertexArray(ae.vao),Ot()):(Xe(),e.bindVertexArray(o)),e.enable(e.BLEND),e.disable(e.DEPTH_TEST),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.blendEquation(n),e.colorMask(!t,!t,!t,!0))};if(xe)e.blendEquation(ve?e.MIN:e.MAX),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0),l(!1,ve?e.MIN:e.MAX),e.blendEquation(e.FUNC_ADD);else{e.colorMask(!1,!1,!1,!0),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.blendEquation(e.MAX),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0),l(!0,e.MAX),e.blendEquation(e.FUNC_ADD),e.colorMask(!0,!0,!0,!0),e.blendFuncSeparate(e.DST_ALPHA,e.ONE_MINUS_DST_ALPHA,u?.forceAlphaShadow?e.ZERO:e.ONE,u?.forceAlphaShadow?e.ONE:e.ZERO),s&&r&&e.uniform4f(s.plate,0,0,0,0);let t=Xe();e.uniform1i(t.shadow,2),e.uniform1i(t.fill,1),e.drawArrays(e.TRIANGLES,0,3),e.uniform1i(t.fill,0),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)}r&&(e.disableVertexAttribArray(Nr),s?xe&&e.uniform4f(s.plate,0,0,0,0):e.uniform4f(Xe().plate,0,0,0,0)),U&&(kt(),e.bindVertexArray(o)),u?.afterShadow?.(),e.bindVertexArray(o),e.enable(e.DEPTH_TEST),e.clear(e.DEPTH_BUFFER_BIT),e.depthFunc(e.LESS);let f=(t,n)=>{e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform4f(t.front,Ce[0],Ce[1],Ce[2],Ce[3]),e.uniform4f(t.back,Ee[0],Ee[1],Ee[2],Ee[3]),e.uniform3f(t.light,D*ze,O*ze,Math.sin(A)),It(t.eye,a,L),e.uniform1f(t.ambient,i.ambient),e.uniform1f(t.diffuse,i.diffuse),e.uniform4f(t.silk,Ar(n.gloss,0),Math.max(0,Ar(n.sharpness,0)),Ar(n.shift,0),Math.min(1,Math.max(0,Ar(n.dim,0)))),e.uniform1f(t.streak,Math.max(0,Ar(n.streak,Or)))},p=(t,n,r,o)=>{e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform4f(t.front,Ce[0],Ce[1],Ce[2],Ce[3]),e.uniform4f(t.back,Ee[0],Ee[1],Ee[2],Ee[3]),e.uniform3f(t.light,D*ze,O*ze,Math.sin(A)),It(t.eye,a,L),e.uniform1f(t.ambient,i.ambient),e.uniform1f(t.diffuse,i.diffuse),e.uniform3f(t.rubber,n,r,o)},m=(t,n)=>{e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform4f(t.front,Ce[0],Ce[1],Ce[2],Ce[3]),e.uniform4f(t.back,Ee[0],Ee[1],Ee[2],Ee[3]),e.uniform3f(t.light,D*ze,O*ze,Math.sin(A)),It(t.eye,a,L),e.uniform1f(t.ambient,i.ambient),e.uniform1f(t.diffuse,i.diffuse);let r=Vt(n);e.uniform4f(t.iridA,r.a[0],r.a[1],r.a[2],r.a[3]),e.uniform4f(t.iridB,r.b[0],r.b[1],r.b[2],r.b[3])},h=(t,n)=>{e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform4f(t.front,Ce[0],Ce[1],Ce[2],Ce[3]),e.uniform4f(t.back,Ee[0],Ee[1],Ee[2],Ee[3]),It(t.eye,a,L);let r=qt(n);e.uniform4f(t.neon,r.neon[0],r.neon[1],r.neon[2],r.neon[3]),e.uniform1f(t.mean,r.mean)},x=ne?1:4,C=(t,n)=>{ne&&(t.flatThick===void 0&&(t.flatThick=e.getUniformLocation(n,`uThick`)),e.uniform4f(t.flatThick,0,E,0,1))},k=t=>{ne&&t.flatThick&&e.uniform4f(t.flatThick,0,0,0,0)};if(H){if(e.bindVertexArray(H.vao),V===`silk`&&Me&&c)f(Me,c),At(Me.box,0),C(Me.box,Me.program),e.drawElementsInstanced(e.TRIANGLES,v,e.UNSIGNED_INT,0,x),k(Me.box);else if(V===`rubber`&&Ae&&c)p(Ae,Ar(c.gloss,0),Math.max(0,Ar(c.sharpness,0)),Ar(c.rim,0)),At(Ae.box,0),C(Ae.box,Ae.program),e.drawElementsInstanced(e.TRIANGLES,v,e.UNSIGNED_INT,0,x),k(Ae.box);else if(V===`irid`&&Pe&&c)m(Pe,c),At(Pe.box,0),C(Pe.box,Pe.program),e.drawElementsInstanced(e.TRIANGLES,v,e.UNSIGNED_INT,0,x),k(Pe.box);else if(V===`neon`&&Ie&&c)h(Ie,c),At(Ie.box,0),C(Ie.box,Ie.program),e.drawElementsInstanced(e.TRIANGLES,v,e.UNSIGNED_INT,0,x),k(Ie.box);else if(Oe&&(ne||Ae)){let t=Oe;e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform4f(t.shadowColor,_e[0],_e[1],_e[2],_e[3]),e.uniform1f(t.shadowAlpha,1),e.uniform4f(t.cloth,ge[0],ge[1],ge[2],ge[3]),e.uniform4f(t.front,Le[0],Le[1],Le[2],Le[3]),e.uniform4f(t.back,Re[0],Re[1],Re[2],Re[3]),e.uniform3f(t.light,D*ze,O*ze,Math.sin(A)),e.uniform3f(t.viewDir,L[2],L[6],L[10]),e.uniform1f(t.ambient,i.ambient),e.uniform1f(t.diffuse,i.diffuse),e.uniform1i(t.shadow,0),At(t.box,0),C(t.box,t.program),e.drawElementsInstanced(e.TRIANGLES,v,e.UNSIGNED_INT,0,ne?1:2),k(t.box),!ne&&Ae&&(p(Ae,0,1,0),At(Ae.box,2),e.drawElementsInstanced(e.TRIANGLES,v,e.UNSIGNED_INT,0,2))}kt()}else if(W&&c)f(W,c),S(0),e.bindBuffer(e.ARRAY_BUFFER,W.tangentBuffer),e.bufferData(e.ARRAY_BUFFER,N.subarray(0,T*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(Mr,3,e.FLOAT,!1,3*Xn,0),e.enableVertexAttribArray(Mr),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0),e.disableVertexAttribArray(Mr);else if(G&&c)p(G,Ar(c.gloss,0),Math.max(0,Ar(c.sharpness,0)),Ar(c.rim,0)),S(0),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0);else if(le&&c)m(le,c),S(0),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0);else if(q&&c)h(q,c),S(0),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0);else if(fe&&c){let n=J??pe??fe;e.useProgram(n.program),e.uniformMatrix4fv(n.view,!1,g),e.uniformMatrix4fv(n.proj,!1,_),e.uniform4f(n.front,Ce[0],Ce[1],Ce[2],Ce[3]),e.uniform4f(n.back,Ee[0],Ee[1],Ee[2],Ee[3]),e.uniform3f(n.light,D*ze,O*ze,Math.sin(A)),It(n.eye,a,L),e.uniform4f(n.glass,Ar(c.tint,0),Ar(c.edge,1),Ar(c.mirror,0),Ar(c.gloss,0));let r=c.dispersionMode===`shift`;e.uniform4f(n.glassB,Ar(c.sharpness,1),Ar(c.eta,1),0,r?Ar(c.secondShift,0):0),e.uniform4f(n.glassC,Ar(c.dispersion,0),Ar(c.secondGloss,0),Ar(c.secondWidth,0),+!!r);let s=J??pe;s&&e.uniform4f(s.thick,y,E,+!!b,+!!J);let l=v;if(J&&te)e.bindVertexArray(te.vao),At(J.box,0);else if(S(0),e.bindBuffer(e.ARRAY_BUFFER,fe.tangentBuffer),e.bufferData(e.ARRAY_BUFFER,N.subarray(0,T*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(Mr,3,e.FLOAT,!1,3*Xn,0),e.enableVertexAttribArray(Mr),pe){we(t,w,T),P.length<T*6&&(P=new Float32Array(T*6));for(let e=0;e<T;e+=1)for(let t=0;t<2;t+=1){let n=(e*2+t)*3;P[n]=F[e*3],P[n+1]=F[e*3+1],P[n+2]=F[e*3+2]}e.bindBuffer(e.ARRAY_BUFFER,pe.slopeBuffer),e.bufferData(e.ARRAY_BUFFER,P.subarray(0,T*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(Pr,3,e.FLOAT,!1,3*Xn,0),e.enableVertexAttribArray(Pr)}let d=()=>{J?e.drawElementsInstanced(e.TRIANGLES,l,e.UNSIGNED_INT,0,4):e.drawElements(e.TRIANGLES,l,e.UNSIGNED_INT,0)},f=u?.glassBehind,p=!!(he&&Se);if(f&&(e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.depthMask(!0),e.colorMask(!1,!1,!1,!1),e.disable(e.BLEND),p&&(e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(0,jr)),e.uniform1i(n.pass,0),d(),p&&(e.disable(e.POLYGON_OFFSET_FILL),e.polygonOffset(0,0)),e.colorMask(!0,!0,!0,!0),f(),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.useProgram(n.program),J&&te?(e.bindVertexArray(te.vao),Ot()):e.bindVertexArray(o),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.colorMask(!0,!0,!0,!0),e.depthMask(!0),e.depthFunc(e.LESS),p&&e.clear(e.DEPTH_BUFFER_BIT)),e.disable(e.DEPTH_TEST),e.uniform1i(n.pass,0),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.ONE),d(),he&&Fe){let[t,r,i]=Fe.color;e.uniform4f(n.front,t,r,i,1),e.uniform4f(n.back,t,r,i,1),e.uniform4f(n.glass,Fe.tint,Ar(c.edge,1),Ar(c.mirror,0),Ar(c.gloss,0))}if(e.uniform1i(n.pass,1),e.blendFuncSeparate(e.ONE,e.ONE,e.ZERO,e.ONE),d(),he&&Se){let t=he;e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,g),e.uniformMatrix4fv(t.proj,!1,_),e.uniform3f(t.light,D*ze,O*ze,Math.sin(A)),It(t.eye,a,L),e.uniform4f(t.scatter,ke,je,i.ambient,i.diffuse),e.uniform4f(t.scatterColor,Se[0],Se[1],Se[2],ge[3]),e.uniform4f(t.scatterB,Ar(c.eta,1),Ar(c.edge,1),0,0),me&&(e.uniform4f(me.thick,y,E,+!!b,1),At(me.box,0)),e.uniform1i(t.pass,2),e.enable(e.DEPTH_TEST),e.depthMask(!0),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(0,jr),e.colorMask(!1,!1,!1,!0),e.blendFuncSeparate(e.ZERO,e.ONE,e.ONE,e.ZERO),d(),e.disable(e.POLYGON_OFFSET_FILL),e.polygonOffset(0,0),e.disable(e.DEPTH_TEST),e.colorMask(!0,!0,!0,!0),e.uniform1i(t.pass,0),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA),d(),e.useProgram(n.program),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!1),e.blendFuncSeparate(e.ONE_MINUS_DST_ALPHA,e.ONE,e.ZERO,e.ONE),d(),e.useProgram(t.program),e.uniform1i(t.pass,3),e.blendFuncSeparate(e.ONE_MINUS_DST_ALPHA,e.ONE,e.ONE,e.ZERO),d(),ge[3]<1&&(e.disable(e.DEPTH_TEST),e.colorMask(!1,!1,!1,!0),e.uniform1i(t.pass,4),e.blendFuncSeparate(e.ZERO,e.ONE,e.ONE,e.ZERO),d(),e.colorMask(!0,!0,!0,!0)),e.disable(e.DEPTH_TEST),e.depthMask(!0),e.depthFunc(e.LESS)}J?kt():(e.disableVertexAttribArray(Mr),pe&&e.disableVertexAttribArray(Pr)),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)}else e.uniform1i(Xe().shadow,0),S(0),e.drawElements(e.TRIANGLES,v,e.UNSIGNED_INT,0)}else u?.afterShadow?.(),e.bindVertexArray(o);e.disable(e.DEPTH_TEST),e.bindVertexArray(null)}}}var Gr=12,Kr=.2;function qr(e,t,n,r){return Math.min(n,Math.max(t,typeof e==`number`&&Number.isFinite(e)?e:r))}function Jr(e,t){let{k:n}=Fn(e),r=qr(e.plyPitch,1,1/0,6),i=typeof e.width==`number`&&Number.isFinite(e.width)?Math.max(2**-52,e.width):1,a=t??{ambient:0,diffuse:0,specular:0,shininess:0,ply:0,plyPitch:0,plyContrast:0,plySlope:0};return a.ambient=1-n,a.diffuse=n,a.specular=0,a.shininess=qr(e.shininess,1,256,Gr),a.ply=qr(e.ply,0,1,0),a.plyPitch=r*i,a.plyContrast=qr(e.plyContrast,0,1,Kr),a.plySlope=qr(e.plySlope,-1,1,.35),a}var Yr=`この端末では素材の描き方を作れなかったので、標準で描いている`,Xr=1e-12;function Zr(e,t,n,r,i){let a=Math.abs(e),o=Math.abs(t),s=Math.abs(n),c=0;o<a&&(c=1),s<(c===0?a:o)&&(c=2);let l=c===0?e:c===1?t:n,u=+(c===0)-l*e,d=+(c===1)-l*t,f=+(c===2)-l*n,p=Math.hypot(u,d,f);u/=p,d/=p,f/=p,r[i]=u,r[i+1]=d,r[i+2]=f}var Qr=new Float64Array,$r=new Uint8Array;function ei(e,t,n,r,i,a,o){if(n<=0)return;let s=Math.max(0,n-1);Qr.length<s*3&&(Qr=new Float64Array(s*3),$r=new Uint8Array(s));let c=Qr,l=$r,u=-1,d=0;a[o]=0;for(let n=0;n<s;n+=1){let r=(t+n)*3,i=e[r+3]-e[r],s=e[r+4]-e[r+1],f=e[r+5]-e[r+2],p=Math.hypot(i,s,f);d+=p,a[o+n+1]=d,p>Xr?(c[n*3]=i/p,c[n*3+1]=s/p,c[n*3+2]=f/p,l[n]=1,u<0&&(u=n)):l[n]=0}let f=u;for(let e=0;e<s;e+=1)l[e]?f=e:f>=0?(c[e*3]=c[f*3],c[e*3+1]=c[f*3+1],c[e*3+2]=c[f*3+2]):(c[e*3]=1,c[e*3+1]=0,c[e*3+2]=0);for(let e=0;e<n;e+=1){let t=(o+e)*3,a,l,u;if(s===0)a=1,l=0,u=0;else if(e===0||e===n-1){let t=(e===0?0:s-1)*3;a=c[t],l=c[t+1],u=c[t+2]}else{let t=(e-1)*3,n=e*3;a=c[t]+c[n],l=c[t+1]+c[n+1],u=c[t+2]+c[n+2];let r=Math.hypot(a,l,u);r>1e-9?(a/=r,l/=r,u/=r):(a=c[n],l=c[n+1],u=c[n+2])}if(r[t]=a,r[t+1]=l,r[t+2]=u,e===0){Zr(a,l,u,i,t);continue}let d=t-3,f=i[d]*a+i[d+1]*l+i[d+2]*u,p=i[d]-f*a,m=i[d+1]-f*l,h=i[d+2]-f*u,g=Math.hypot(p,m,h);g>1e-6?(i[t]=p/g,i[t+1]=m/g,i[t+2]=h/g):Zr(a,l,u,i,t)}}function ti(e){if(!(e<0))return 2;let t=Math.sqrt(Math.max(0,1-e*e))/-e;return Math.min(2,t)}function ni(e,t,n){return!(t>0)||!(e>0)||!(n>0)?0:Math.min(t*e,.5*n)}function ri(e,t,n){if(!(n>0)||!(t>0)||!(e<n))return 0;let r=Math.max(0,e)/n;return t*(1-r*r*(3-2*r))**4}var ii=`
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
`;function ai(e,t,n){if(!(n>0)||!(t>0)||!(e<n)||!Number.isFinite(n))return 0;let r=Math.max(0,e)/n,i=t*4*(1-r*r*(3-2*r))**3*6*r*(1-r)/n;return i/Math.hypot(1,i)}function oi(e,t,n,r,i,a){let o=Math.sqrt(Math.max(0,1-r*r)),s=o*e,c=o*t,l=o*n+i*r,u=Math.hypot(s,c,l);u>1e-12?(s/=u,c/=u,l/=u):(s=e,c=t,l=n),a[0]=s,a[1]=c,a[2]=l}var si=new Float64Array(3);function ci(e,t,n,r,i){return oi(e,t,n,r,i,si),si}function li(e,t,n,r,i,a,o,s,c,l){let u=e[t]??0;for(let e=0;e<u*3;e+=1)s[e]=n[e],c[e]=r[e],l[e]=i[e];if(!(o>0)||!(a>0))return 0;let d=0;for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];if(i-t<3)continue;ui.length<i-t&&(ui=new Float64Array(i-t));let u=0;ui[0]=0;for(let e=t+1;e<i;e+=1)u+=Math.hypot(n[e*3]-n[e*3-3],n[e*3+1]-n[e*3-2],n[e*3+2]-n[e*3-1]),ui[e-t]=u;let f=ni(a,o,u);if(f>0)for(let e=t;e<i;e+=1){let r=ui[e-t],o=u-r,p=r<=o?r:o,m=r<=o?1:-1,h=ri(p,a,f);if(!(h>0))continue;d+=1,s[e*3+2]=n[e*3+2]-h;let g=e>t?e-1:e,_=e+1<i?e+1:e,v=n[_*3]-n[g*3],y=n[_*3+1]-n[g*3+1],b=n[_*3+2]-n[g*3+2],x=Math.hypot(v,y,b);if(x>0){oi(v/x,y/x,b/x,ai(p,a,f),m,si),v=si[0],y=si[1],b=si[2];for(let t of[c,l]){let n=t[e*3]*v+t[e*3+1]*y+t[e*3+2]*b,r=t[e*3]-n*v,i=t[e*3+1]-n*y,a=t[e*3+2]-n*b,o=Math.hypot(r,i,a);o>1e-9&&(t[e*3]=r/o,t[e*3+1]=i/o,t[e*3+2]=a/o)}}}}return d}var ui=new Float64Array,di=new Float64Array,fi=new Float64Array,pi=new Float64Array;function mi(e,t){let n=e.start[e.count],r=t??new Float32Array(12*n);pi.length<n&&(di=new Float64Array(n*3),fi=new Float64Array(n*3),pi=new Float64Array(n));let i=e.center;for(let t=0;t<e.count;t+=1){let n=e.start[t],a=e.start[t+1],o=a-n;ei(i,n,o,di,fi,pi,n);for(let e=n;e<a;e+=1){let s=e*12;r[s]=i[e*3],r[s+1]=i[e*3+1],r[s+2]=i[e*3+2],r[s+3]=pi[e],r[s+4]=di[e*3],r[s+5]=di[e*3+1],r[s+6]=di[e*3+2],r[s+7]=t,r[s+8]=fi[e*3],r[s+9]=fi[e*3+1],r[s+10]=fi[e*3+2];let c=0;o>=2&&e===n?c=-(1+ti(-di[e*3+2])):o>=2&&e===a-1&&(c=1+ti(di[e*3+2])),r[s+11]=c}}return r}var hi=`// P355: 漏れの光の RGB = L·(1 − e^(−a/L))·色、L = 1/max_ch(色)(src/render/fiber.ts の fiberLeakColor と同じ式)。
vec3 fiberLeakColor(vec3 color, float amount) {
  float m = max(color.r, max(color.g, color.b));
  if (!(amount > 0.0) || !(m > 0.0)) return vec3(0.0);
  float limit = 1.0 / m;
  float x = amount / limit;
  // 1 − e^(−x): 小さい x は級数(桁落ちを避ける)。x が大きい(+∞ を含む)と e^(−x) → 0。
  float g = limit * (x < 1e-3 ? x * (1.0 - 0.5 * x) : 1.0 - exp(-min(x, 80.0)));
  return g * color;
}
`;function gi(e){let t=e=>typeof e==`number`&&Number.isFinite(e)?e:0;return{fiber:[t(e.tint),t(e.rim),t(e.leak),0],leak:[t(e.bendRadius),t(e.leakWidth),t(e.exit),t(e.exitWidth)]}}var _i=`// P358: 出口の光の形(src/render/fiber.ts の fiberExitProfile と同じ式)。
float fiberExitProfile(float x, float width) {
  if (isnan(x) || !(width > 0.0)) return 0.0;
  if (x <= 0.0) return 1.0;
  float t = min(x / width, 10.0);
  return exp(-t * t);
}
`,vi=(e,t,n)=>`uniform vec4 uFiberLeak;

float fiberKernel(float x) {
  float a = 1.0 - x * x;
  return a > 0.0 ? 0.75 * a : 0.0;
}

// P352: 点 p(弧長 s)の κ̄ = Σ α_i·K((s − s_i)/w)/w。src/render/fiber.ts の fiberKappaBar と同じ式(窓は p ± 48 点)。
float fiberKappaBar(int p, float s, float r) {
  float w = uFiberLeak.y * r;
  if (!(w > 0.0) || isinf(w)) return 0.0;
  int lt = ${e} * tuckLineOf(p) + 2;
  vec4 le = texelFetch(uLines, ivec2(lt & ${t}, lt >> ${n}), 0);
  float total = le.x;
  int head = int(le.y + 0.5);
  int tail = int(le.z + 0.5);
  if (tail <= head || !(total > 0.0)) return 0.0;
  float span = tail - head >= 2 ? tuckSpan(r, uTuck, total) : 0.0;
  int lo = max(head, p - 48);
  int hi = min(tail, p + 48);
  float sum = 0.0;
  vec4 a = fetchPoint(lo * 3);
  vec3 prevDir = vec3(0.0);
  bool hasPrev = false;
  for (int q = lo + 1; q <= hi; q++) {
    vec4 b = fetchPoint(q * 3);
    vec3 e = b.xyz - a.xyz;
    float l = length(e);
    if (l > 1e-12) {
      vec3 dir = e / l;
      // 折れ: 区間の始めの点 a の弧長(潜りの区間 d ≤ span の外だけ)。
      if (hasPrev && a.w > span && total - a.w > span) {
        sum += acos(clamp(dot(prevDir, dir), -1.0, 1.0)) * fiberKernel((s - a.w) / w);
      }
      // 潜りの角(頭: a.w ≤ span < b.w、尾: a.w < L − span ≤ b.w)。
      if (a.w <= span && span < b.w) sum += acos(clamp(dir.z, -1.0, 1.0)) * fiberKernel((s - span) / w);
      if (a.w < total - span && total - span <= b.w) sum += acos(clamp(-dir.z, -1.0, 1.0)) * fiberKernel((s - total + span) / w);
      prevDir = dir;
      hasPrev = true;
      a = b;
    }
  }
  return sum / w;
}

// P352: 漏れの密度 max(0, κ̄ − 1/R_c)。src/render/fiber.ts の fiberLeakDensity と同じ守り。
float fiberLeakDensity(float kappa, float r, float bendRadius) {
  if (!(kappa > 0.0) || !(bendRadius > 0.0)) return 0.0;
  float critical = bendRadius * r;
  if (!(critical > 0.0)) return 0.0;
  return isinf(critical) ? kappa : max(0.0, kappa - 1.0 / critical);
}
`;function yi(e,t){if(e.length<1||e[0]!==0||e[e.length-1]!==t)return!1;for(let t=1;t<e.length;t+=1){let n=e[t];if(!Number.isInteger(n)||!(n>e[t-1]))return!1}return!0}function bi(e,t,n){if(n!==`section`)return e>0?[[0,e]]:[];let r=[];if(yi(t,e))for(let e=0;e+1<t.length;e+=1)r.push([t[e],t[e+1]]);else for(let t=0;t<e;t+=1)r.push([t,t+1]);return r}function xi(e){let t=Math.floor(e.needles.length/4),n=new Uint8Array(t),r=new Int8Array(t).fill(1),i=new Float64Array(t),a=new Uint8Array(t),o=[],{needles:s,lengths:c,order:l}=e,u=e=>Number.isInteger(e)&&e>=0&&e<t,d=e=>{let t=e<c.length?c[e]:0;return Number.isFinite(t)&&t>0?t:0};for(let[t,c]of bi(l.length,e.starts,e.group)){let e=-1,f=0,p=0,m=0;for(let h=t;h<c;h+=1){let t=l[h];if(!u(t))continue;let c=s[4*t],g=s[4*t+1],_=s[4*t+2],v=s[4*t+3],y=0,b=0;if(e<0)a[t]=1,o.push({line:t,x:c,y:g});else{let e=Math.hypot(c-f,g-p),t=Math.hypot(_-f,v-p);y=+(t<e),b=m+(y===1?t:e)}n[t]=y,r[t]=y===0?1:-1,i[t]=b,m=b+d(t),f=y===0?_:c,p=y===0?v:g,e=t}}return{entry:n,sign:r,s0:i,groupFirst:a,exits:o}}var Si=e=>Number.isFinite(e)&&e>0?e:1;function Ci(e,t,n,r){if(!(Number.isFinite(e)&&e>0))return 1;let i=Number.isFinite(r)?Math.max(r,1):1,a=e*Si(t)*Si(n)/(1*i),o=Math.ceil(Math.log2(a));return Number.isFinite(o)?Math.max(1,o):1}function wi(e){return e===`screen`||e===`tint`?e:`add`}var Ti=`#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Ei=`#version 300 es
precision highp float;
uniform sampler2D uSrc;
uniform vec2 uTexel;
uniform vec2 uOutSize;
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uOutSize;
  vec2 h = uTexel;
  vec4 s = texture(uSrc, uv) * 4.0;
  s += texture(uSrc, uv + vec2(-h.x, -h.y));
  s += texture(uSrc, uv + vec2(h.x, -h.y));
  s += texture(uSrc, uv + vec2(-h.x, h.y));
  s += texture(uSrc, uv + vec2(h.x, h.y));
  outColor = s / 8.0;
}`,Di=`#version 300 es
precision highp float;
uniform sampler2D uSrc;
uniform sampler2D uAdd;
uniform vec2 uTexel;
uniform vec2 uOutSize;
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uOutSize;
  vec2 h = uTexel;
  vec4 s = texture(uSrc, uv + vec2(-2.0 * h.x, 0.0));
  s += texture(uSrc, uv + vec2(-h.x, h.y)) * 2.0;
  s += texture(uSrc, uv + vec2(0.0, 2.0 * h.y));
  s += texture(uSrc, uv + vec2(h.x, h.y)) * 2.0;
  s += texture(uSrc, uv + vec2(2.0 * h.x, 0.0));
  s += texture(uSrc, uv + vec2(h.x, -h.y)) * 2.0;
  s += texture(uSrc, uv + vec2(0.0, -2.0 * h.y));
  s += texture(uSrc, uv + vec2(-h.x, -h.y)) * 2.0;
  outColor = s / 12.0 + texture(uAdd, uv);
}`,Oi=`#version 300 es
precision highp float;
uniform sampler2D uBloom;
uniform sampler2D uWide;
uniform sampler2D uMask;
uniform vec2 uSize;
uniform vec3 uCloth;
uniform float uGain;
uniform float uIllum;
uniform int uTint;
out vec4 outColor;
vec3 finite3(vec3 v) {
  return clamp(v, vec3(0.0), vec3(65504.0));
}
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  vec3 halo = finite3(texture(uBloom, uv).rgb * uGain);
  if (uTint == 1) {
    float mx = max(halo.r, max(halo.g, halo.b));
    float m = min(1.0, mx);
    vec3 l = mx > 1e-6 ? halo / mx : vec3(0.0);
    outColor = vec4(l * m, m);
    return;
  }
  float onThread = clamp(texture(uMask, uv).a, 0.0, 1.0);
  vec3 illum = finite3(uCloth * texture(uWide, uv).rgb * uIllum * (1.0 - onThread));
  vec3 s = halo + illum;
  outColor = vec4(s, max(s.r, max(s.g, s.b)));
}`,ki=3*Math.PI,Ai=.6,ji=65536;function Mi(e,t,n){if(!(Number.isFinite(e)&&e>0)||!(Number.isFinite(t)&&t>0)||!(Number.isFinite(n)&&n>0))return 0;let r=e*t/n;return Number.isFinite(r)&&r>0?r:0}function Ni(e){if(!(Number.isFinite(e)&&e>0))return{count:0,fade:0};let t=Math.ceil(e);return{count:t,fade:e-(t-1)}}function Pi(e,t){let n=0;for(let r=0;r<e.length;r+=1)t[e[r]]>0&&(n+=1);let r=new Int32Array(n*4),i=0,a=0;for(let n=0;n<e.length;n+=1){let o=e[n],s=t[o];s>0&&(r[a*4]=i,r[a*4+1]=o,r[a*4+2]=s,r[a*4+3]=0,i+=s,a+=1)}return{table:r,total:i}}function Fi(e,t){let n=e.count,r=new Int32Array(n),i=new Float32Array(n),a=new Float64Array(n),o=new Float32Array(n*4),{offsetX:s,offsetY:c,amount:l,threadWidth:u}=t;for(let t=0;t<n;t+=1){let n=e.start[t],d=e.start[t+1]-1;o[t*4]=e.center[n*3]-s,o[t*4+1]=e.center[n*3+1]-c,o[t*4+2]=e.center[d*3]-s,o[t*4+3]=e.center[d*3+1]-c;let f=Mi(l,Math.hypot(o[t*4+2]-o[t*4],o[t*4+3]-o[t*4+1]),u),p=Ni(f);a[t]=f,r[t]=p.count,i[t]=p.fade}let{table:d,total:f}=Pi(t.order,r);return{count:r,fade:i,expect:a,needles:o,table:d,total:f}}function Ii(e,t){let n=Ai*Math.max(0,e.curl)*3*Math.max(0,e.length)*t;return Number.isFinite(n)?n:0}function Li(e,t){return 2*Ii(e,t)}function Ri(e,t,n,r){let i=Ii(e,t);if(!(i>0))return 0;let a=Math.min(i*ki*ki/(8*r*r),4*i)*n;return Number.isNaN(a)?1/0:a}function zi(e,t,n){let r=Ii(e,t);if(!(r>0))return 1;let i=e.tolerance;if(Ri(e,t,n,1)<=i)return 1;if(!(i>0)||!Number.isFinite(n))return ji;let a=Math.sqrt(r*ki*ki*n/(8*i));if(!Number.isFinite(a))return ji;let o=Math.max(2,Math.min(ji,Math.ceil(a)));for(;o>1&&Ri(e,t,n,o-1)<=i;)--o;for(;o<ji&&!(Ri(e,t,n,o)<=i);)o+=1;return o}var Bi=`
const float FUZZ_LENGTH_TAIL = ${3 .toFixed(1)};
const float FUZZ_CURL_OMEGA = ${ki.toPrecision(9)};
const float FUZZ_CURL_GAIN = ${Ai.toFixed(2)};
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
`;function Vi(e){let t,n,r,i=()=>{let e=globalThis.requestAnimationFrame;return typeof e==`function`?e:void 0},a=()=>e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return{made:o=>{let s=i();if(Tt(e)||!s||!Ct(e)||Dt(e))return r=void 0,n=a(),n;if(t!==void 0)return r=void 0,n=t,n;let c={framebuffer:o,armed:!1};r=c,n=void 0,s.call(globalThis,()=>{c.armed=!0})},status:()=>n,pending:()=>r!==void 0,settle:()=>{let i=r;return i?i.armed?(r=void 0,e.bindFramebuffer(e.FRAMEBUFFER,i.framebuffer),t=a(),e.bindFramebuffer(e.FRAMEBUFFER,null),n=t,!0):!1:!0},reset:()=>{t=void 0,n=void 0,r=void 0}}}var Hi=Math.PI/180,Ui=16,Wi=8;function Gi(e,t,n){return Math.max(0,e)+2*Math.max(0,t)+2*Math.max(0,n)+Ui}function Ki(e,t,n){let r=Math.max(0,e),i=Math.max(0,t),a=Math.max(0,n);if(!(r>0))return 0;let o=i+a+Ui+Wi;return Math.min(60,2*Math.atan(r/(r+i+a+o))/Hi)}function qi(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a=0;a<e.count;a+=1){let o=e.start[a],s=e.start[a+1];if(!(s<=o))for(let a of[o,s-1]){let o=e.center[a*3],s=e.center[a*3+1];o<t&&(t=o),o>r&&(r=o),s<n&&(n=s),s>i&&(i=s)}}return{minX:t,minY:n,maxX:r,maxY:i}}function Ji(e,t){let{minX:n,minY:r,maxX:i,maxY:a}=e;if(!Number.isFinite(n+r+i+a))return 0;let o=Math.max(Math.abs(n-t.x),Math.abs(i-t.x)),s=Math.max(Math.abs(r-t.y),Math.abs(a-t.y));return Math.hypot(o,s)}function Yi(e,t){return Ji(qi(e),t)}function Xi(e){let{cssW:t,cssH:n,center:r}=e,i=Number.isFinite(e.zoom)&&e.zoom>0?e.zoom:1,a=Kn(e.tilt,e.turn),o=r.x,s=r.y,c=new Float64Array(16);for(let e=0;e<3;e+=1)c[e]=a[e*3],c[4+e]=a[e*3+1],c[8+e]=a[e*3+2],c[12+e]=-(a[e*3]*o+a[e*3+1]*s);c[15]=1;let l=Ki(e.rScene,e.zLimit,e.width),u=Number.isFinite(e.fov)?Math.max(0,e.fov):0,d=Math.min(u,l),f=Gi(e.rScene,e.zLimit,e.width),p=new Float64Array(16),m=2*o/t-1,h=1-2*s/n;if(d>0){let r=e.rScene/Math.tan(d*Hi/2),a=Math.max(Wi,r-f),o=r+f,s=(o+a)/(o-a),l=2*o*a/(o-a);return p[0]=2*i*r/t,p[5]=-2*i*r/n,p[8]=-m,p[9]=-h,p[10]=-s,p[11]=-1,p[12]=m*r,p[13]=h*r,p[14]=s*r-l,p[15]=r,{view:c,proj:p,fov:d,eye:r,near:a,far:o,depthExtent:f}}return p[0]=2*i/t,p[5]=-2*i/n,p[10]=-1/f,p[12]=m,p[13]=h,p[15]=1,{view:c,proj:p,fov:0,eye:0,near:-f,far:f,depthExtent:f}}var Zi={points:0,shadow:1,lines:2,glassWindow:3,glassAbsorb:4,glassReflect:5},Qi=Zi.glassAbsorb,$i={draw:[Zi.points,Zi.shadow,Zi.lines,Zi.glassWindow,Zi.glassAbsorb,Zi.glassReflect],hairTable:[6,7],hairPrecompute:[8,9,10,11],edgeStats:[12,13,14,15]};function ea(e,t){return e[`TEXTURE${t}`]}var ta=0,na=1,ra=2,ia=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function aa(e,t,n,r){return`#version 300 es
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
  if (uKind == ${ta}) {
    // markEdges の S・R: 端を沈めた軸の点の画面の位置と、画面の半径(r は沈める前の点の実効の半径)+ 帯の幅。
    vec3 at = fetchPoint(t * 3).xyz;
    float r = effectiveRadius(at);
    vec3 axis = axisAt(t);
    outValue = vec4(screenOf(axis), r * pixelsAt(axis) + uFringe, 0.0);
    return;
  }
  if (uKind == ${na}) {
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
}`}function oa(e,t,n){let r=e.createProgram();if(!r)return null;let i=[];for(let[a,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(a);if(!t)break;e.shaderSource(t,o),e.compileShader(t),i.push(t),e.attachShader(r,t)}if(i.length!==2){for(let t of i)e.deleteShader(t);return e.deleteProgram(r),null}return e.linkProgram(r),{program:r,shaders:i}}function sa(e,t){let{program:n,shaders:r}=t,i=e.getProgramParameter(n,e.LINK_STATUS)===!0;for(let t of r)e.deleteShader(t);return i?n:(e.deleteProgram(n),null)}function ca(e,t,n,r,i={}){let a=Math.log2(t),o=e.getExtension(`EXT_color_buffer_float`)!==null&&Number.isInteger(a),s=e.getExtension(`KHR_parallel_shader_compile`)!==null||Dt(e),c=o?oa(e,ia,aa(r,t-1,a,n)):null,l=null,u=c===null,d=()=>{if(u||!c)return;let r=sa(e,c);c=null,u=!0,l=r?ua(e,r,t,n,i):null};return{ready:()=>u?!0:c&&s&&!Pt(e,c.program)?!1:(d(),!0),pass:()=>(d(),l)}}function la(e,t,n,r){return ca(e,t,n,r).pass()}function ua(e,t,n,r,i){let a=i.checkFramebuffer!==!1,o=e.createFramebuffer(),s=e.createVertexArray(),c=e.createTexture(),l=e.createTexture(),u=e.createTexture();if(!o||!s||!c||!l||!u)return e.deleteProgram(t),null;let[d,f,p]=$i.hairPrecompute,m=[d,f,p].map(t=>ea(e,t)),h=n=>e.getUniformLocation(t,n),g={points:h(`uPoints`),lines:h(`uLines`),screen:h(`uScreen`),viewProj:h(`uViewProj`),pixelScale:h(`uPixelScale`),radius:h(`uRadius`),widen:h(`uWiden`),minRadius:h(`uMinRadius`),tuck:h(`uTuck`),fringe:h(`uFringe`),viewport:h(`uViewport`),kind:h(`uKind`),count:h(`uCount`)};for(let t of[c,l,u])e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);e.bindTexture(e.TEXTURE_2D,null);let _=0,v=0,y=0,b=new WeakSet,x=c,S=l,C=()=>{let t=Math.max(1,Math.ceil(_/n));t>y&&(y=t,e.bindTexture(e.TEXTURE_2D,u),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,t,0,e.RGBA,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),b.delete(u))};return{setBase:(t,r,i,a,o,s)=>{_=o,v=s,x=c,S=l,e.activeTexture(m[0]),e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,r,0,e.RGBA,e.FLOAT,t),e.bindTexture(e.TEXTURE_2D,l),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,a,0,e.RGBA,e.FLOAT,i);let d=Math.max(1,Math.ceil(_/n));d>y&&(y=d,e.bindTexture(e.TEXTURE_2D,u),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,d,0,e.RGBA,e.FLOAT,null),b.delete(u)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)},setBaseTextures:(e,t,n,r)=>{_=n,v=r,x=e,S=t,C()},run:(i,c)=>{e.useProgram(t),e.uniform1i(g.points,d),e.uniform1i(g.lines,f),e.uniform1i(g.screen,p),e.uniformMatrix4fv(g.viewProj,!1,i.viewProj),e.uniform1f(g.pixelScale,i.pixelScale),e.uniform1f(g.radius,i.radius),e.uniform1f(g.widen,i.widen),e.uniform1f(g.minRadius,i.minRadius),e.uniform1f(g.tuck,i.tuck),e.uniform1f(g.fringe,i.fringe),e.uniform2f(g.viewport,i.viewportW,i.viewportH),e.activeTexture(m[0]),e.bindTexture(e.TEXTURE_2D,x),e.activeTexture(m[1]),e.bindTexture(e.TEXTURE_2D,S),e.activeTexture(m[2]),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindVertexArray(s),e.bindFramebuffer(e.FRAMEBUFFER,o),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0);let l=[[ta,u,y,_,void 0],[na,c.points,c.pointRows,_*3,c.pointLayer],[ra,c.lines,c.lineRows,v*r,c.lineLayer]];for(let[t,r,i,o,s]of l){if(s===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,r,0,s),a&&!b.has(r)){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error(`edgePass: framebuffer が COMPLETE でない`);b.add(r)}e.viewport(0,0,n,i),e.uniform1i(g.kind,t),e.uniform1i(g.count,o),e.drawArrays(e.TRIANGLES,0,3),s!==void 0&&e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,null,0,0),t===ta&&(e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.activeTexture(m[2]),e.bindTexture(e.TEXTURE_2D,u),e.activeTexture(e.TEXTURE0))}e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.bindVertexArray(null);for(let t of m)e.activeTexture(t),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)}}}var da=.71,fa=new Float64Array,pa=new Float64Array,ma=new Float64Array;function ha(e,t,n,r,i,a){if(r<=0)return;let o=n[r];ma.length<o&&(fa=new Float64Array(o),pa=new Float64Array(o),ma=new Float64Array(o));let s=da+i;for(let i=0;i<r;i+=1){let r=n[i],o=n[i+1];for(let n=r;n<o;n+=1){let r=n+1<o?n+1:n,i=e[2*n],c=e[2*n+1],l=e[2*r],u=e[2*r+1],d=l-i,f=u-c,p=t[n],m=t[r];fa[n]=.5*(i+l),pa[n]=.5*(c+u),ma[n]=.5*Math.sqrt(d*d+f*f)+(p>m?p:m)+s,a[2*n]=n,a[2*n+1]=n}for(let e=r;e<o;e+=1){let t=fa[e],n=pa[e],r=ma[e],i=a[2*e+1];for(let s=e+1;s<o;s+=1){let o=fa[s]-t,c=pa[s]-n,l=r+ma[s];o*o+c*c<=l*l&&(i=s,e<a[2*s]&&(a[2*s]=e))}a[2*e+1]=i}}}function ga(e,t,n,r){for(let i=0;i<t;i+=1){let t=e[i],a=e[i+1];for(let e=t;e<a;e+=1)r[e]=n?t+a-1-e:e}}function _a(e){let t=e.material?.name;return t===`silk`||t===`rubber`||t===`glass`?t:`standard`}var va=3,ya=6,ba=e=>{let t=e.toPrecision(9);return/[.e]/.test(t)?t:`${t}.0`};function xa(e){let t=[],n=[];for(let r=1;r<=e;r+=1){let i=Math.cos(Math.PI*(r-.25)/(e+.5)),a=1;for(let t=0;t<100;t+=1){let t=1,n=0;for(let r=1;r<=e;r+=1){let e=n;n=t,t=((2*r-1)*i*n-(r-1)*e)/r}a=e*(i*t-n)/(i*i-1);let r=i;if(i=r-t/a,Math.abs(i-r)<1e-15)break}t.push(i),n.push(2/((1-i*i)*a*a))}return{x:t,w:n}}var Sa=e=>{let{x:t,w:n}=xa(e),r=n.reduce((e,t)=>e+t,0);return t.map((e,t)=>({u:ba(e),c:ba(Math.sqrt(Math.max(0,1-e*e))),gamma:ba(Math.asin(e)),weight:ba(n[t]/r)}))},Ca=`vec3 hairNormal(vec3 T, vec3 L, vec3 V) {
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
  return smoothstep(${ba(1)}, ${ba(3)}, width);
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
${Sa(va).map(e=>`    mean += ${e.weight} * max(0.0, ${e.u} * sl + ${e.c} * vl);`).join(`
`)}
  }
  return shading.x + shading.y * mix(mean, point, k);
}
`,wa=`${((e,t)=>`vec4 ${e}(vec3 S, vec3 vp, vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading) {
  vec4 sum = vec4(0.0);
${Sa(t).map(e=>`  sum += ${e.weight} * hairSheenAt(${e.u} * S + ${e.c} * vp, T, L, V, color, shading);`).join(`
`)}
  return sum;
}
`)(`hairSheenMean`,va)}${(e=>`vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading, vec2 across) {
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
`)(`hairSheenMean(S, vp, T, L, V, color, shading)`)}`,Ta=(e,t,n)=>`vec4 ${e}(HairGlassPixel p) {
  vec4 sum = vec4(0.0);
${Sa(t).map((e,t)=>`  sum += ${e.weight} * hairGlassAt(p, ${e.u}, ${e.c}, ${n?`uHairGlassTrt${t}`:`vec3(0.0)`});`).join(`
`)}
  return sum;
}
`,Ea=`${Ca}
vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading, vec2 across) {
  return vec4(0.0, 0.0, 0.0, 1.0);
}
`,Da={standard:Ea,silk:`uniform vec4 uHairSilk;
uniform float uHairSilkStreak;
${Ca}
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
${wa}`,rubber:`uniform vec3 uHairRubber;
${Ca}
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
${wa}`,glass:`uniform vec4 uHairGlass;
uniform vec4 uHairGlassB;
uniform vec4 uHairGlassC;
${Array.from({length:va},(e,t)=>`uniform vec3 uHairGlassTrt${t};`).join(`
`)}
${Ca}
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

${Ta(`hairGlassMean`,va,!0)}${Ta(`hairGlassMeanFine`,ya,!1)}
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
`};function Oa(e){return Da[e]??Ea}var ka=1e6,Aa=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function ja(e,t){let n=Math.max(e,.001),{x:r}=xa(va),i={};return r.forEach((e,r)=>{i[`uHairGlassTrt${r}`]=[-1,0,1].map(r=>{let i=Math.max(n+t*r,.001);return 2*Math.asin(e)-4*Math.asin(Math.min(1,Math.max(-1,e/i)))})}),i}function Ma(e){let t=e.material,n=_a(e);if(!t||n===`standard`)return{};if(n===`silk`)return{uHairSilk:[Aa(t.gloss,0),Math.max(0,Aa(t.sharpness,0)),Aa(t.shift,0),Math.min(1,Math.max(0,Aa(t.dim,0)))],uHairSilkStreak:[Math.max(0,Aa(t.streak,ka))]};if(n===`rubber`)return{uHairRubber:[Aa(t.gloss,0),Math.max(0,Aa(t.sharpness,0)),Aa(t.rim,0)]};let r=t.dispersionMode===`shift`;return{uHairGlass:[Aa(t.tint,0),Aa(t.edge,1),Aa(t.mirror,0),Aa(t.gloss,0)],uHairGlassB:[Aa(t.sharpness,1),Aa(t.eta,1),0,r?Aa(t.secondShift,0):0],uHairGlassC:[Aa(t.dispersion,0),Aa(t.secondGloss,0),Aa(t.secondWidth,0),+!!r],...ja(Aa(t.eta,1),Aa(t.dispersion,0))}}var Na={standard:[],silk:[`uHairSilk`,`uHairSilkStreak`],rubber:[`uHairRubber`],glass:[`uHairGlass`,`uHairGlassB`,`uHairGlassC`,...Array.from({length:va},(e,t)=>`uHairGlassTrt${t}`)]};function Pa(e){let t=new Float64Array(e.count*6).fill(NaN);for(let n=0;n<e.count;n+=1){let r=e.start[n],i=e.start[n+1];if(!(i>r))continue;let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=!0;for(let t=r;t<i;t+=1){let n=e.center[t*3],r=e.center[t*3+1],i=e.center[t*3+2];if(!(Number.isFinite(n)&&Number.isFinite(r)&&Number.isFinite(i))){d=!1;break}n<a&&(a=n),r<o&&(o=r),i<s&&(s=i),n>c&&(c=n),r>l&&(l=r),i>u&&(u=i)}d&&t.set([a,o,s,c,l,u],n*6)}return t}function Fa(e){let{items:t,slots:n}=e,r=e.boxes&&e.boxes.length===t.count*6?e.boxes:Pa(t),i=e.viewProj,a=Number.isFinite(e.pad)&&e.pad>0?e.pad:0,o=1+2*Math.max(0,e.marginPx)/Math.max(1,e.viewport[0]),s=1+2*Math.max(0,e.marginPx)/Math.max(1,e.viewport[1]),c=e.sections??null,l=new Uint8Array(t.count),u=!1;for(let e=0;e<t.count;e+=1){if(!c&&!(n[e]>0))continue;let t=e*6;if(!Number.isFinite(r[t]))continue;let d=0,f=0,p=0,m=0,h=0,g=!0;for(let e=0;e<8;e+=1){let n=e&1?r[t+3]+a:r[t]-a,c=e&2?r[t+4]+a:r[t+1]-a,l=e&4?r[t+5]+a:r[t+2]-a,u=i[0]*n+i[4]*c+i[8]*l+i[12],_=i[1]*n+i[5]*c+i[9]*l+i[13],v=i[3]*n+i[7]*c+i[11]*l+i[15];if(!(Number.isFinite(u)&&Number.isFinite(_)&&Number.isFinite(v))){g=!1;break}u<-o*v&&(d+=1),u>o*v&&(f+=1),_<-s*v&&(p+=1),_>s*v&&(m+=1),v>0||(h+=1)}!g||d<8&&f<8&&p<8&&m<8&&h<8||(l[e]=1,u=!0)}if(!u)return null;if(c){let e=c.starts;for(let n=0;n+1<e.length;n+=1){let r=Math.max(0,Math.floor(e[n])),i=Math.min(c.order.length,Math.floor(e[n+1])),a=!1;for(let e=r;e<i&&!a;e+=1){let n=c.order[e];n>=0&&n<t.count&&l[n]===0&&(a=!0)}if(a)for(let e=r;e<i;e+=1){let n=c.order[e];n>=0&&n<t.count&&(l[n]=0)}}}let d=null;for(let e=0;e<t.count;e+=1)l[e]!==0&&n[e]>0&&(d??=Int32Array.from(n),d[e]=0);return d}var Ia=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,La=(e,t)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp isampler2D;
ivec2 texAt(int i) {
  return ivec2(i & ${e}, i >> ${t});
}
`,Ra=e=>`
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
`,za=(e,t)=>`${La(e,t)}${Ra(t)}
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
}`,Ba=(e,t)=>`${La(e,t)}${Ra(t)}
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
}`,Va=(e,t,n)=>`${La(e,t)}${Ra(t)}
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
}`;function Ha(e,t,n,r,i){let a=t=>{let n=new Map;return{program:t,loc:r=>(n.has(r)||n.set(r,e.getUniformLocation(t,r)),n.get(r)??null)}},o=t=>{let n=Ft(e,Ia,t,t=>e.linkProgram(t));if(!n)return null;let r=!0;for(let t of n.shaders)e.getShaderParameter(t,e.COMPILE_STATUS)||(r=!1);r&&!e.getProgramParameter(n.program,e.LINK_STATUS)&&(r=!1),r||console.error(`hairOrderGpu: shader の compile に失敗`,e.getShaderInfoLog(n.shaders[1])??e.getProgramInfoLog(n.program));for(let t of n.shaders)e.deleteShader(t);return r?a(n.program):(e.deleteProgram(n.program),null)},s=t=>Rt(e,{start:()=>Ft(e,Ia,t,t=>e.linkProgram(t)),adopt:a,sync:()=>o(t),failed:e=>console.error(`hairOrderGpu: shader の compile に失敗`,e)}),c={init:s(za(n,r)),scan:s(Ba(n,r)),table:s(Va(n,r,i))},l=[c.init,c.scan,c.table],u=()=>{let e=l.map(e=>e.poll());if(e.some(e=>e===null))return!1;if(!e.some(e=>e===void 0))return!0},d=null,f=[null,null],p=0,m=()=>$i.hairPrecompute.map(t=>ea(e,t)),h=n=>{let r=e.createTexture();return r?(e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32I,t,n,0,e.RGBA_INTEGER,e.INT,null),r):null},g=(n,r)=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.viewport(0,0,t,r),e.drawArrays(e.TRIANGLES,0,3)},_=()=>{for(let t of m().slice(0,2))e.activeTexture(t),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)};return{ready:u,pending:()=>l.some(e=>e.pending()),settle:()=>l.map(e=>e.settle()).every(Boolean),build:(n,r,a,o,s,l,v,y)=>{if(u()!==!0||s<=0||r<=0)return!1;let b=c.init.peek(),x=c.scan.peek(),S=c.table.peek(),[C,w]=m(),T=n.blockRows*r;if(!f[0]||!f[1]||T>p){for(let t of f)t&&e.deleteTexture(t);if(e.activeTexture(C),f=[h(T),h(T)],p=T,e.bindTexture(e.TEXTURE_2D,null),!f[0]||!f[1])return!1}if(d??=e.createFramebuffer(),!d)return!1;e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,d),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0);try{e.useProgram(b.program),e.uniform1i(b.loc(`uBlockRows`),n.blockRows),e.uniform1i(b.loc(`uCount`),s),e.uniform1i(b.loc(`uLineTexels`),o),e.uniform1i(b.loc(`uOrders`),$i.hairPrecompute[0]),e.uniform1i(b.loc(`uLines`),$i.hairPrecompute[1]),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,n.texture),e.activeTexture(w),e.bindTexture(e.TEXTURE_2D,a),g(f[0],T),_();let c=0;e.useProgram(x.program),e.uniform1i(x.loc(`uBlockRows`),n.blockRows),e.uniform1i(x.loc(`uCount`),s),e.uniform1i(x.loc(`uIn`),$i.hairPrecompute[0]);for(let t=1;t<s;t*=2)e.uniform1i(x.loc(`uStep`),t),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,f[c]),g(f[1-c],T),e.bindTexture(e.TEXTURE_2D,null),c=1-c;let u=l+Math.ceil(v/(1<<i)),d=Math.max(1,Math.ceil(Math.max(1,u)/t));e.useProgram(S.program),e.uniform1i(S.loc(`uBlockRows`),n.blockRows),e.uniform1i(S.loc(`uCount`),s),e.uniform1i(S.loc(`uEntries`),l),e.uniform1i(S.loc(`uTotal`),v),e.uniform1i(S.loc(`uScan`),$i.hairPrecompute[0]);for(let t=0;t<r;t+=1){let n=y[t];if((!n.tex||d>n.rows)&&(n.tex&&e.deleteTexture(n.tex),e.activeTexture(w),n.tex=h(d),n.rows=d,e.bindTexture(e.TEXTURE_2D,null),!n.tex))return!1;e.uniform1i(S.loc(`uLevel`),t),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,f[c]),g(n.tex,n.rows)}return _(),!0}finally{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),_()}}}}function Ua(e,t){let n=e[0],r=e[1],i=e[2],a=e[3],o=e[4],s=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],m=e[12],h=e[13],g=e[14],_=e[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;if(!Number.isFinite(A)||A===0){t.fill(0),t[0]=t[5]=t[10]=t[15]=1;return}let j=1/A;t[0]=(s*k-c*O+l*D)*j,t[1]=(i*O-r*k-a*D)*j,t[2]=(h*C-g*S+_*x)*j,t[3]=(f*S-d*C-p*x)*j,t[4]=(c*E-o*k-l*T)*j,t[5]=(n*k-i*E+a*T)*j,t[6]=(g*b-m*C-_*y)*j,t[7]=(u*C-f*b+p*y)*j,t[8]=(o*O-s*E+l*w)*j,t[9]=(r*E-n*O-a*w)*j,t[10]=(m*S-h*b+_*v)*j,t[11]=(d*b-u*S-p*v)*j,t[12]=(s*T-o*D-c*w)*j,t[13]=(n*D-r*T+i*w)*j,t[14]=(h*y-m*x-g*v)*j,t[15]=(u*x-d*y+f*v)*j}var Wa=Math.SQRT1_2,Ga=`この端末では毛羽の描き方を作れなかったので、毛羽を描いていない`,Ka=`この端末は層ごとの混ぜ(OES_draw_buffers_indexed)を持たないので、ガラスの毛は量に依らず 2 回の描きで描いている`;function qa(e,t){return`${e===`rgba16f`?`毛の影の層は 16F`:`毛の影の層は RGBA8 の退き`}、${t===`precompute`?`毛の本体は前計算の路`:`毛の本体は vertex の路`}で描いている`}var Ja=$i.hairTable[0],Ya=$i.hairTable[1],Xa=1024,{mask:Za,shift:Qa}=Jn(Xa),$a=2,eo=5,to=32,no=.4,ro=4,io=(e,t)=>`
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

${ii}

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
  return texelFetch(uHairTable, ivec2(e & ${Za}, e >> ${Qa}), 0);
}

vec4 hairLine(int texel) {
  return texelFetch(uHairLines, ivec2(texel & ${Za}, texel >> ${Qa}), 0);
}

${ao}

vec4 flowLineOf(int line) {
  return texelFetch(uFlowLine, ivec2(line & ${Za}, line >> ${Qa}), 0);
}

vec4 flowMatAt(int x) {
  return texelFetch(uFlowMat, ivec2(x & ${Za}, x >> ${Qa}), 0);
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
  // 探す範囲は、毛 ${to} 本ごとの区画の索引(表の entry の後ろ、1 区画 1 texel = (区画の頭の毛の entry, 尾の毛の entry))で狭める。
  ivec4 bucket = hairEntry(uEntries + (hair >> ${eo}));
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
  vec4 needles = hairLine(${$a} * base);
  vec4 info = hairLine(${$a} * base + 1);
  float c = info.x;
  // P237: 毛の素性(種・長さ・向きの乱数・端数の薄め)は静止の基準 (base, k) のまま。根元・接線・弧の法線は今の縫い目 line の素材の割合 t の点。
  int line;
  float t;
  float w;
  hairPlace(base, fuzzHairT(needles, c, k), line, t, w);
  vec4 now = line == base ? info : hairLine(${$a} * line + 1);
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
`,ao=`
vec4 flowIn(int texel) {
  return texelFetch(uFlowIn, ivec2(texel & ${Za}, texel >> ${Qa}), 0);
}`,oo=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,so=`
uniform float uOne;
void flowAdd(inout vec2 acc, float v) {
  float y = v - acc.y;
  float t = acc.x + y;
  acc.y = (t * uOne - acc.x) - y;
  acc.x = t;
}
float flowSum(vec2 acc) {
  return acc.x - acc.y;
}`,co=`${oo}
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
${ao}
${so}

// 位置の texel v(v.z = 線)の線の e。
float flowEOf(vec4 v) {
  if (uEUniform == 1) return uE;
  int line = int(v.z + 0.5);
  return texelFetch(uFlowE, ivec2(line & ${Za}, line >> ${Qa}), 0).r;
}

// 線の歪み s(main の lineStretchOf と同じ式。割合 s = e、絶対値 s = e·U/L0、有限の正でなければ 0)。
float flowStrain(vec4 v) {
  float e = flowEOf(v);
  if (uRatio == 1 || e == 0.0) return e;
  float s = v.x > 0.0 ? e * uUnit / v.x : 0.0;
  return s > 0.0 && s < 3.0e38 ? s : 0.0;
}

void main() {
  int x = (int(gl_FragCoord.y) << ${Qa}) + int(gl_FragCoord.x);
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
}`,lo=`${oo}
uniform sampler2D uFlowIn;
uniform sampler2D uFlowGain;
uniform int uCount;
uniform int uFlowMode;
out vec4 outColor;
${ao}
${so}

vec4 flowGainAt(int x) {
  return texelFetch(uFlowGain, ivec2(x & ${Za}, x >> ${Qa}), 0);
}

void main() {
  int x = (int(gl_FragCoord.y) << ${Qa}) + int(gl_FragCoord.x);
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
}`,uo=`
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
// P365(issue #701): 目(毛の FS と同じ uniform。幅の座標 u の符号を決める)。
uniform vec4 uEye;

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
// P365(issue #701): 毛の帯の幅の座標 u(頂点で ±1、芯 0。+ は断面の S = normalize(T × v⊥) の向きへ世界でずれた側。src/render/fuzz/sheen.ts)
// と、その点の毛の画面の太さ(device px。1 px へ太らせる前の値)。
out float vAcross;
out float vWidthPx;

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
  float widthPx = uHairWidth.x / max(clip.w, 1e-6) * mix(1.0, ${no.toFixed(2)}, q);
  float drawn = max(widthPx, 1.0);
  clip.xy += vec2(-dir.y, dir.x) * float(side) * drawn / uViewport * clip.w;
  gl_Position = clip;
  if (uBandDepth.x > 0.5) gl_Position.z = (hairBandDepth(pos, line) * 2.0 - 1.0) * clip.w;
  vec4 edge = uViewProjInv * clip;
  vHeight = edge.z / edge.w;
  // P365: 縁の u = ±1。この頂点(縁の点、世界)の中心からのずれを S ∝ T × V(目への向き)に当てた符号(画面の回り・射影の向きに依らない。
  // 2 つの側の頂点はずれが逆向きなので、u は幅の上で −1 → +1 と補間される)。
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - pos : uEye.xyz;
  vAcross = dot(edge.xyz / edge.w - pos, cross(vHairTangent, toEye)) < 0.0 ? -1.0 : 1.0;
  vWidthPx = widthPx;
  vAlpha = uHairWidth.y * min(widthPx, 1.0) * fade;
  vHairFlat = hair;
  vHairSmooth = float(hair);
}
`,fo=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp isampler2D;
`,po=(e,t)=>`${fo}
${Bi}
${io(e,t)}
${uo}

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
}`,mo=`${fo}
uniform sampler2D uHairA;
uniform sampler2D uHairB;
uniform sampler2D uHairC;
uniform sampler2D uHairD;

${Bi}
${uo}

void main() {
  ivec3 hv = hairInstanceVertex();
  ivec2 at = ivec2(hv.x & ${Za}, hv.x >> ${Qa});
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
}`,ho=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,go=(e,t)=>`${fo}
uniform int uTotal;

layout(location = 0) out vec4 outA;
layout(location = 1) out vec4 outB;
layout(location = 2) out vec4 outC;
layout(location = 3) out vec4 outD;

${Bi}
${io(e,t)}

void main() {
  int hair = (int(gl_FragCoord.y) << ${Qa}) + int(gl_FragCoord.x);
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
}`,_o=`
uniform sampler2D uHairA;
uniform sampler2D uHairB;
uniform sampler2D uHairC;
uniform sampler2D uHairD;

void hairPreValues(int hair, out vec3 root, out vec3 lenDir, out vec3 curlU, out vec3 curlV, out vec3 rootN, out vec3 tangent, out float fade) {
  ivec2 at = ivec2(hair & ${Za}, hair >> ${Qa});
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
`,vo=(e,t,n=!1)=>`${fo}
${Bi}
${n?_o:io(e,t)}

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
  float r = uHairRadius.x * mix(1.0, ${no.toFixed(2)}, q);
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
}`,yo=`#version 300 es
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

${tn}

void main() {
  float across = pixelBelow(vHalf - vAcross, vBox.x, vBox.y) - pixelBelow(-vHalf - vAcross, vBox.x, vBox.y);
  float along = pixelBelow(vLength - vAlong, vBox.x, vBox.y) - pixelBelow(-vAlong, vBox.x, vBox.y);
  float c = vShadowZ >= 0.0 ? max(across, 0.0) * max(along, 0.0) * vWeight : 0.0;
  float tau = c > 0.0 ? -log(1.0 - min(c, ${.999999.toFixed(7)})) * vRatio : 0.0;
  float u = uBand.y > 0.0 && vShadowZ > uBand.x ? clamp(log(vShadowZ / uBand.x) / uBand.y, 0.0, 3.0) : 0.0;
  outColor = max(vec4(0.0), 1.0 - abs(vec4(0.0, 1.0, 2.0, 3.0) - u)) * (tau * uTauInv);
}`,bo=e=>`#version 300 es
precision highp float;
precision highp int;

uniform vec3 uLight;
uniform vec3 uColor;
// (ambient, diffuse)。
uniform vec2 uShading;
// (根元の暗さ, 継ぎ目の口 0/1)。
uniform vec2 uHairLook;
uniform vec4 uEye;
// P344(issue #669): ガラスの毛(pass, 形, 厚み, 色の濃さ tint)。pass 0 = ガラスでない(今の over の毛。link の後の値)、
// 1 = 掛け(dst × 透過)、2 = 足し(反射 + 散った光り)。形 0 = 丸・1 = 帯。厚み = 毛の太さ(毛の径 / 糸の太さ)。
// P350(issue #677): 3 = 層(MRT)へ 1 回で書く(層 0 = 掛けの項(rgb 透過・a 1 − 被覆)、層 1・2 = 足しの項)。
uniform vec4 uGlassHairPass;
// P344: ガラスの毛の光学(屈折率 η, 縁の冪, 霞 h, 0)。霞は帯の散乱の型だけ(ほかは 0)。
uniform vec4 uGlassHairOptics;

in vec3 vHairTangent;
in vec3 vRootNormal;
in vec3 vWorld;
in float vHeight;
in float vQ;
in float vAlpha;
flat in int vHairFlat;
in float vHairSmooth;
in float vAcross;
in float vWidthPx;
layout(location = 0) out vec4 outColor;
// P350: 層 1・2(足しの項。層 2 の a は被覆)。層の framebuffer へ描くときだけ読まれる(既定の framebuffer の描きでは捨てられる)。
layout(location = 1) out vec4 outAdd;
layout(location = 2) out vec4 outSat;

${Oa(e)}
void main() {
  outAdd = vec4(0.0);
  outSat = vec4(0.0);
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
  float a = clamp(vAlpha, 0.0, 1.0);
  // P365(issue #701): 幅の座標 u と毛の画面の太さ(照り・陰りを、帯の幅の上で円柱のように回る法線で読む。細い毛は断面の平均へ)。
  vec2 across = vec2(clamp(vAcross, -1.0, 1.0), vWidthPx);
  // P344(issue #669): ガラスの毛は胴と同じ透過の式(TS の写しは src/render/fuzz/glassHair.ts の glassHair)。地の色 × 陰りは塗らない。
  //   dst′ = dst·transmit + add、transmit = 1 − a(1 − Tb)、add = a·(照り + 散った光り G)。掛け(pass 1)と足し(pass 2)を別の draw にする。
  if (uGlassHairPass.x > 0.5) {
    // P350: 掛けの項(pass 1・3)と足しの項(pass 2・3)。
    bool wantMul = uGlassHairPass.x < 1.5 || uGlassHairPass.x > 2.5;
    bool wantAdd = uGlassHairPass.x > 1.5;
    // 透過の視線の角は芯の法線(V を毛の向きに直交へ射影した向き)で取る: |N_芯·V| = |V − (V·T)T|(厚みを芯で取るのと同じ読み)。
    float facing = clamp(length(V - dot(V, T) * T), 0.0, 1.0);
    float eta = max(uGlassHairOptics.x, 1e-3);
    float f0 = (eta - 1.0) * (eta - 1.0) / ((eta + 1.0) * (eta + 1.0));
    float fresnel = clamp(f0 + (1.0 - f0) * pow(max(1.0 - facing, 0.0), max(uGlassHairOptics.y, 1e-3)), 0.0, 1.0);
    vec3 C = clamp(uColor, vec3(1e-3), vec3(1.0));
    float thick = max(uGlassHairPass.z, 0.0);
    float tint = uGlassHairPass.w;
    float h = clamp(uGlassHairOptics.z, 0.0, 3.0e38);
    // P348: 透過 Tb は掛けの pass だけが読む(足しの pass では求めない)。
    vec3 Tb = vec3(1.0);
    vec3 glow = vec3(0.0);
    if (uGlassHairPass.y > 0.5) {
      // 帯の胴の式: 光路 p = 厚み / cosθt、Tb = clamp(C^(tint·p)·(1 − F))·e^{−h·p}(散乱の型の消散)。
      float cosT = sqrt(clamp(1.0 - (1.0 - facing * facing) / (eta * eta), 0.0, 1.0));
      float p = thick / max(cosT, 1e-3);
      float through = h > 0.0 ? exp(-h * p) : 1.0;
      if (wantMul) Tb = clamp(clamp(pow(C, vec3(tint * p)) * (1.0 - fresnel), 0.0, 1.0) * through, 0.0, 1.0);
      // P348(issue #674): 散った光り G は足しの pass だけが読む(掛けの pass では法線も G も求めない)。
      if (h > 0.0 && wantAdd) {
        vec3 N = hairNormal(T, L, V);
        if (dot(N, N) < 0.5) N = V;
        vec3 absorb = max(tint, 0.0) * -log(C);
        vec3 omega = 1.0 / (1.0 + absorb / h);
        float nl = dot(N, L);
        float E = uShading.x + uShading.y * (max(0.0, nl) + max(0.0, -nl) * exp(-h / max(abs(nl), 1e-3)));
        glow = clamp(C * omega * E * (1.0 - 0.5 * through) * (1.0 - fresnel), 0.0, 1.0) * (1.0 - through);
      }
    } else {
      // 丸の胴の式(芯の厚み): Tb = clamp(C^(tint·厚み)·(1 − F))。霞は読まない。
      // P365(issue #701): 厚みは幅の座標 u の弦 √(1 − u²) で読まず、芯のまま(弦で読むと太い毛の縁が薄く、毛の画素の透過の平均が
      // 上がり、P344 の「太い毛ほど濃い」(tests/e2e/p22/p344)が崩れる)。
      if (wantMul) Tb = clamp(pow(C, vec3(tint * thick)) * (1.0 - fresnel), 0.0, 1.0);
    }
    vec4 mulOut = vec4(1.0 - a * (1.0 - Tb), a * (1.0 - (Tb.r + Tb.g + Tb.b) / 3.0));
    vec4 addOut = vec4(0.0);
    if (wantAdd) {
      // P348(issue #674): 照りは足しの pass だけが読む(掛けの pass では求めない)。
      vec4 sheen = hairSheen(T, L, V, uColor, uShading, across);
      vec3 add = a * (max(sheen.rgb, vec3(0.0)) + glow);
      addOut = vec4(add, max(add.r, max(add.g, add.b)));
    }
    if (uGlassHairPass.x > 2.5) {
      // P350: 層 0 の alpha は 1 − 被覆(掛けで溜めて Π(1 − a_i))。合わせで dst.a′ = 1 − (1 − dst.a)·Π(1 − a_i)(over の積み重ねと同じ)。
      outColor = vec4(mulOut.rgb, 1.0 - mulOut.a);
      outAdd = addOut;
      outSat = vec4(addOut.rgb, 1.0);
    } else {
      outColor = uGlassHairPass.x < 1.5 ? mulOut : addOut;
    }
    return;
  }
  float rootShade = uShading.x + uShading.y * max(0.0, dot(normalize(vRootNormal), L));
  // P341(issue #659): 先の陰りは糸の標準の式を毛の法線で(hairShade。P341 の前は Kajiya–Kay の拡散 ambient + diffuse·sinL)。
  float tipShade = hairShade(T, L, V, uShading, across);
  float shade = mix(rootShade, tipShade, smoothstep(0.0, 1.0, vQ));
  shade *= 1.0 - clamp(uHairLook.x, 0.0, 1.0) * (1.0 - vQ);
  // P341: 素材の照り(rgb = 足す項、a = 地の色の倍率。標準は (0, 0, 0, 1))。
  vec4 sheen = hairSheen(T, L, V, uColor, uShading, across);
  vec3 color = clamp(uColor * shade * sheen.a + sheen.rgb, 0.0, 1.0);
  outColor = vec4(color * a, a);
}`,xo=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,So=`#version 300 es
precision highp float;
uniform highp sampler2D uLayerMul;
uniform highp sampler2D uLayerAdd;
uniform highp sampler2D uLayerSat;
out vec4 outColor;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  vec4 b = texelFetch(uLayerSat, at, 0);
  if (b.a <= 0.0) discard;
  vec4 w = texelFetch(uLayerMul, at, 0);
  vec4 a = texelFetch(uLayerAdd, at, 0);
  outColor = vec4(min(w.rgb + a.rgb, b.rgb), min(1.0 - w.a + a.a, 1.0));
}`,Co=`#version 300 es
precision highp float;
uniform highp sampler2D uLayerDepth;
uniform highp sampler2D uLayerDst;
layout(location = 0) out vec4 outMul;
layout(location = 1) out vec4 outAdd;
layout(location = 2) out vec4 outSat;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  gl_FragDepth = texelFetch(uLayerDepth, at, 0).r;
  vec4 dst = texelFetch(uLayerDst, at, 0);
  outMul = vec4(dst.rgb, 1.0 - dst.a);
  outAdd = vec4(0.0);
  outSat = vec4(dst.rgb, 0.0);
}`,wo=new WeakMap,To=e=>e.sheen?.material??`standard`,Eo=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function Do(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}var Oo=[`uLight`,`uColor`,`uShading`,`uHairLook`,`uEye`,`uGlassHairPass`,`uGlassHairOptics`],ko=[`uNodes`,`uViewProj`,`uViewProjInv`,`uViewport`,`uHairWidth`,`uBandDepth`,`uBandSlot`,`uBandEye`],Ao=[`uEntries`,`uShape`,`uThreadWidth`,`uRadius`,`uFlowOn`,`uHoleWindow`,`uTuck`,`uTuckClipW`,`uTuckRadius`,`uBandRoot`],jo=[`uCount`,`uFlowMode`,`uReach`,`uCut`,`uRatio`,`uUnit`,`uOne`,`uEUniform`,`uE`],Mo=[],No=[`uNodes`,`uViewProj`,`uShadowShift`,`uLayerMap`,`uLayerShift`,`uLayerSize`,`uHairRadius`,`uLightDir`,`uBand`,`uTauInv`],Po=$i.hairPrecompute[0],Fo=$i.hairPrecompute.length,Io=$i.hairPrecompute[0],Lo=$i.hairPrecompute[1],Ro=$i.hairPrecompute[2],zo=17,Bo=1<<30;function Vo(e,t,n,r){let i=new Map,a=new Map,o,s,c,l=[],u=!1,d={tex:null,rows:0},f={tex:null,rows:0},p=null,m=null,h=0,g=new Int32Array,_=new Float32Array,v=null,y=Vi(e),b=Vi(e),x=[],S=0,C=()=>$i.hairPrecompute.map(t=>ea(e,t)),w=()=>ea(e,Ja),T=()=>ea(e,Ya),E=(t,n,r)=>{let i={};for(let r of n)i[r]=e.getUniformLocation(t,r);e.useProgram(t);for(let[n,i]of r)e.uniform1i(e.getUniformLocation(t,n),i);return{program:t,u:i}},D=(t,n,r,i)=>{let a=Do(e,e.VERTEX_SHADER,t),o=a?Do(e,e.FRAGMENT_SHADER,n):null,s=a&&o?e.createProgram():null;return s&&a&&o&&(e.attachShader(s,a),e.attachShader(s,o),e.linkProgram(s),e.getProgramParameter(s,e.LINK_STATUS))?E(s,r,i):(a&&e.deleteShader(a),o&&e.deleteShader(o),s&&e.deleteProgram(s),null)},O=(t,n,r,i)=>{let a=Rt(e,{start:()=>Ft(e,t,n,t=>e.linkProgram(t)),adopt:e=>E(e,r,i),sync:()=>D(t,n,r,i)});return l.push(a),a},k=[[`uPoints`,0],[`uHairTable`,Ja],[`uHairLines`,Ya],[`uFlowIn`,Io],[`uFlowLine`,Lo],[`uFlowMat`,Ro]],A=(t,n)=>(!t||t.sheen||(t.sheen=new Map(Na[n].map(n=>[n,e.getUniformLocation(t.program,n)]))),t),j=e=>{let t=i.get(e);return t||(t=O(po(n,r),bo(e),[...Ao,...ko,...Oo],k),i.set(e,t)),A(t.poll(),e)},M=e=>{let t=a.get(e);return t||(t=O(mo,bo(e),[...ko,...Oo],N()),a.set(e,t)),A(t.poll(),e)},N=()=>[`uHairA`,`uHairB`,`uHairC`,`uHairD`].map((e,t)=>[e,Po+t]),P=()=>(s??=O(vo(n,r),yo,[...Ao,...No],k),s.poll()),F=()=>(c??=O(vo(n,r,!0),yo,[...No],N()),c.poll()),I=()=>(o??=O(ho,go(n,r),[...Ao,`uTotal`],k),o.poll()),L=null,R=!1,z=!1,B=null,V=!1,H=!1,ee=()=>{V||(V=!0,B=e.getExtension(`OES_draw_buffers_indexed`),B||se())},te,U,ne=Vi(e),re=$i.hairPrecompute,ie=()=>[e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1,e.COLOR_ATTACHMENT2],ae=()=>(te??=O(xo,So,Mo,[[`uLayerMul`,re[0]],[`uLayerAdd`,re[1]],[`uLayerSat`,re[2]]]),te.poll()),oe=()=>(U??=O(xo,Co,[],[[`uLayerDepth`,re[0]],[`uLayerDst`,re[1]]]),U.poll()),se=()=>{if(R=!0,L){for(let t of new Set([L.draw,L.resolve,L.screenCopy]))e.deleteFramebuffer(t);for(let t of[...L.targets,L.depthTex,L.dstTex])e.deleteTexture(t);for(let t of L.buffers)e.deleteRenderbuffer(t);L=null}},W=()=>e.getContextAttributes()?.stencil!==!1,G=()=>e.getContextAttributes()?.alpha!==!1,K=(t,n,r,i,a,o)=>{e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,i,n,r,0,a,o,null)},ce=(t,n,r)=>{e.activeTexture(ea(e,re[0]));for(let i of t.targets)K(i,n,r,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE);G()?K(t.dstTex,n,r,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE):K(t.dstTex,n,r,e.RGB8,e.RGB,e.UNSIGNED_BYTE),W()?K(t.depthTex,n,r,e.DEPTH24_STENCIL8,e.DEPTH_STENCIL,e.UNSIGNED_INT_24_8):K(t.depthTex,n,r,e.DEPTH_COMPONENT24,e.DEPTH_COMPONENT,e.UNSIGNED_INT),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0);let[i,...a]=t.buffers;e.bindRenderbuffer(e.RENDERBUFFER,i),t.samples>0?e.renderbufferStorageMultisample(e.RENDERBUFFER,t.samples,e.DEPTH_COMPONENT24,n,r):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,n,r);for(let i of a)e.bindRenderbuffer(e.RENDERBUFFER,i),e.renderbufferStorageMultisample(e.RENDERBUFFER,t.samples,e.RGBA8,n,r);e.bindRenderbuffer(e.RENDERBUFFER,null),t.width=n,t.height=r},le=()=>{e.bindFramebuffer(e.FRAMEBUFFER,null);let t=Number(e.getParameter(e.SAMPLES))||0;if(t<=0)return 0;let n=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA8,e.SAMPLES);return Math.max(0,n?Math.min(t,n[0]??0):t)},q=()=>{if(R)return null;if(ee(),!B)return se(),null;let t=ae(),n=oe();if(t===null||n===null)return se(),null;if(t===void 0||n===void 0)return null;let r=e.drawingBufferWidth,i=e.drawingBufferHeight,a;if(L)a=ne.status(),a&&(L.width!==r||L.height!==i)&&ce(L,r,i);else{let t=le(),n=e.createFramebuffer(),o=t>0?e.createFramebuffer():n,s=e.createFramebuffer(),c=Array.from({length:3},()=>e.createTexture()),l=e.createTexture(),u=e.createTexture(),d=Array.from({length:t>0?4:1},()=>e.createRenderbuffer());if(!n||!o||!s||!l||!u||c.some(e=>!e)||d.some(e=>!e))return R=!0,null;let f={draw:n,resolve:o,screenCopy:s,targets:c,depthTex:l,dstTex:u,buffers:d,samples:t,width:0,height:0};L=f,ce(f,r,i);let p=ie();if(e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,u,0),e.framebufferTexture2D(e.FRAMEBUFFER,W()?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,e.TEXTURE_2D,l,0),t>0){e.bindFramebuffer(e.FRAMEBUFFER,o);for(let[t,n]of f.targets.entries())e.framebufferTexture2D(e.FRAMEBUFFER,p[t],e.TEXTURE_2D,n,0)}e.bindFramebuffer(e.FRAMEBUFFER,n),e.drawBuffers(p);for(let n=0;n<3;n+=1)t>0?e.framebufferRenderbuffer(e.FRAMEBUFFER,p[n],e.RENDERBUFFER,f.buffers[1+n]):e.framebufferTexture2D(e.FRAMEBUFFER,p[n],e.TEXTURE_2D,f.targets[n],0);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,f.buffers[0]),a=ne.made(n),e.bindFramebuffer(e.FRAMEBUFFER,null)}return a===!1?(se(),null):a?L:null},ue=t=>{let n=oe();if(!n)return!1;let r=t.width,i=t.height;if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,t.screenCopy),!z)for(let t=0;t<16&&e.getError()!==0;t+=1);return e.blitFramebuffer(0,0,r,i,0,0,r,i,e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT,e.NEAREST),!z&&(z=!0,e.getError()!==0)?(e.bindFramebuffer(e.FRAMEBUFFER,null),!1):(e.bindFramebuffer(e.FRAMEBUFFER,t.draw),e.useProgram(n.program),e.activeTexture(ea(e,re[0])),e.bindTexture(e.TEXTURE_2D,t.depthTex),e.activeTexture(ea(e,re[1])),e.bindTexture(e.TEXTURE_2D,t.dstTex),e.activeTexture(e.TEXTURE0),e.bindVertexArray(null),e.disable(e.BLEND),e.colorMask(!0,!0,!0,!0),e.enable(e.DEPTH_TEST),e.depthFunc(e.ALWAYS),e.depthMask(!0),e.drawArrays(e.TRIANGLES,0,3),e.depthFunc(e.LESS),e.disable(e.DEPTH_TEST),de(),e.bindFramebuffer(e.FRAMEBUFFER,null),!0)},de=()=>{for(let t of re)e.activeTexture(ea(e,t)),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},fe=t=>{if(t.samples<=0)return;let n=ie();e.bindFramebuffer(e.READ_FRAMEBUFFER,t.draw),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,t.resolve);for(let r=0;r<3;r+=1)e.readBuffer(n[r]),e.drawBuffers(n.map((t,n)=>n===r?t:e.NONE)),e.blitFramebuffer(0,0,t.width,t.height,0,0,t.width,t.height,e.COLOR_BUFFER_BIT,e.NEAREST);e.bindFramebuffer(e.FRAMEBUFFER,null)},J=t=>{let n=ae();if(n){e.useProgram(n.program);for(let[n,r]of t.targets.entries())e.activeTexture(ea(e,re[n])),e.bindTexture(e.TEXTURE_2D,r);e.activeTexture(e.TEXTURE0),e.disable(e.BLEND),e.drawArrays(e.TRIANGLES,0,3),de()}},pe=t=>{if(v&&t<=S)return y.status();if(!e.getExtension(`EXT_color_buffer_float`))return!1;for(let t of x)e.deleteTexture(t);x=[],S=t,e.activeTexture(C()[0]);for(let n=0;n<Fo;n+=1){let n=e.createTexture();if(!n)break;x.push(n),e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,Xa,t,0,e.RGBA,e.FLOAT,null)}if(e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),x.length<Fo||(v??=e.createFramebuffer(),!v))return!1;e.bindFramebuffer(e.FRAMEBUFFER,v);let n=[e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1,e.COLOR_ATTACHMENT2,e.COLOR_ATTACHMENT3];for(let t=0;t<Fo;t+=1)e.framebufferTexture2D(e.FRAMEBUFFER,n[t],e.TEXTURE_2D,x[t],0);e.drawBuffers(n);let r=y.made(v);return e.bindFramebuffer(e.FRAMEBUFFER,null),r},Y=()=>{u=!0;for(let t of x)e.deleteTexture(t);x=[],S=0,v&&e.deleteFramebuffer(v),v=null},me=(t,n,r,i)=>{let a=Math.ceil(i/to),o=r+a,s=Math.max(1,Math.ceil(o/Xa));e.activeTexture(w()),g.length<Xa*s*4&&(g=new Int32Array(Xa*s*4)),!t.tex||s>t.rows?(t.tex&&e.deleteTexture(t.tex),t.tex=e.createTexture(),t.rows=s,e.bindTexture(e.TEXTURE_2D,t.tex),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32I,Xa,s,0,e.RGBA_INTEGER,e.INT,null)):e.bindTexture(e.TEXTURE_2D,t.tex),g.fill(0,0,Xa*s*4),g.set(n.subarray(0,r*4));let c=0,l=e=>{for(;c+1<r&&n[(c+1)*4]<=e;)c+=1;return c};for(let e=0;e<a;e+=1){let t=(r+e)*4;g[t]=l(e*to),g[t+1]=l(Math.min((e+1)*to,i)-1)}e.texSubImage2D(e.TEXTURE_2D,0,0,0,Xa,s,e.RGBA_INTEGER,e.INT,g.subarray(0,Xa*s*4))},he=t=>{let n=Math.max(1,Math.ceil(t/Xa));e.activeTexture(T()),!m||n>h?(m&&e.deleteTexture(m),m=e.createTexture(),h=n,e.bindTexture(e.TEXTURE_2D,m),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,Xa,n,0,e.RGBA,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,m),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Xa,n,e.RGBA,e.FLOAT,_.subarray(0,Xa*n*4))},ge=(t,n,r,i,a)=>{let o=i.threadWidth;e.uniform1i(t.uEntries??null,Math.max(1,n)),e.uniform3f(t.uShape??null,r.length,r.curl,r.lean),e.uniform1f(t.uThreadWidth??null,o),e.uniform1f(t.uRadius??null,o/2),e.uniform1i(t.uFlowOn??null,+!!a.on),e.uniform1f(t.uHoleWindow??null,a.on?a.window:0);let s=i.tuck,c=s&&typeof s.ratio==`number`&&Number.isFinite(s.ratio)&&s.ratio>0?s.ratio:0;if(e.uniform1f(t.uTuck??null,c),c>0&&s){let n=i.viewProj;e.uniform4f(t.uTuckClipW??null,n[3],n[7],n[11],n[15]),e.uniform3f(t.uTuckRadius??null,Eo(i.pixelScale,i.transform),Eo(s.widen,0),Eo(s.minRadius,0))}let l=i.band;e.uniform3f(t.uBandRoot??null,+!!l,l?Eo(l.halfWidth,0):0,l?Eo(l.thickness,0):0)},_e={on:!1,window:0},ve=!1,ye,be,X=null,xe=null,Se=null,Ce=null,we=0,Te=0,Ee=0,De=null,Oe=new Float32Array,ke=new Float32Array,Ae=null,je=new Float32Array,Me=null,Ne=null,Pe=0,Fe=null,Ie=(t,n,r,i,a)=>{e.activeTexture(ea(e,t));let o=n,s=r;return!o||a>s?(o&&e.deleteTexture(o),o=e.createTexture(),s=a,e.bindTexture(e.TEXTURE_2D,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,Xa,a,0,e.RGBA,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,o),i&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,Xa,a,e.RGBA,e.FLOAT,i.subarray(0,Xa*a*4)),e.bindTexture(e.TEXTURE_2D,null),[o,s]},Le=(e,t)=>{if(!e||t<=0||e.stretches.length!==t||e.l0.length!==t)return!1;let n=e.order.length;if(n<=0||e.starts.length<2)return!1;for(let r=0;r<n;r+=1){let n=e.order[r];if(!Number.isInteger(n)||n<0||n>=t)return!1}for(let t=0;t<e.starts.length;t+=1){let r=e.starts[t];if(!Number.isInteger(r)||r<0||r>n||t>0&&r<e.starts[t-1])return!1}return!0},Re=(t,n)=>{let r=Ae;if(r!==null&&r.n===n&&$e(r.l0,t.l0,n)&&$e(r.order,t.order,t.order.length)&&$e(r.starts,t.starts,t.starts.length))return!1;let i=t.order.length,a=Float64Array.from(t.l0),o=Int32Array.from(t.order),s=Int32Array.from(t.starts);Ae={n,l0:a,order:o,starts:s};let c=Math.max(1,Math.ceil(2*i/Xa));Oe.length<Xa*c*4&&(Oe=new Float32Array(Xa*c*4)),Oe.fill(0);let l=Math.max(1,Math.ceil(n/Xa));ke.length<Xa*l*4&&(ke=new Float32Array(Xa*l*4)),ke.fill(0);for(let e=0;e<n;e+=1)ke[e*4]=-1,ke[e*4+3]=a[e];for(let e=0;e<i;e+=1){let t=e*8;Oe[t]=a[o[e]],Oe[t+2]=o[e],Oe[t+5]=e,Oe[t+6]=e+1}for(let e=0;e+1<s.length;e+=1){let t=s[e],n=s[e+1],r=t;for(;r<n&&!(a[o[r]]>0);)r+=1;let i=n-1;for(;i>=r&&!(a[o[i]]>0);)--i;let c=0;for(let e=t;e<n;e+=1){let s=o[e],l=Math.fround(c),u=e*8;Oe[u+3]=l,Oe[u+4]=c-l,Oe[u+5]=t,Oe[u+6]=n,ke[s*4]=e,ke[s*4+1]=r,ke[s*4+2]=i+1,c+=a[s]}}return[xe,Te]=Ie(Lo,xe,Te,ke,l),[X,we]=Ie(Io,X,we,Oe,c),e.activeTexture(e.TEXTURE0),je=new Float32Array,Me=null,!0},ze=(t,n,r)=>{let i=Math.fround(t.stretches[0]),a=!0;for(let e=1;e<n;e+=1)if(!Object.is(Math.fround(t.stretches[e]),i)){a=!1;break}if(a){let e=r||Me===null||!Object.is(Me,i);return Me=i,je=new Float32Array,e}let o=r||Me!==null||je.length!==n;Me=null,je.length!==n&&(je=new Float32Array(n));for(let e=0;e<n;e+=1){let n=Math.fround(t.stretches[e]);Object.is(je[e],n)||(je[e]=n,o=!0)}if(!o)return!1;let s=Math.max(1,Math.ceil(n/Xa));e.activeTexture(ea(e,Lo)),!Ne||s>Pe?(Ne&&e.deleteTexture(Ne),Ne=e.createTexture(),Pe=s,e.bindTexture(e.TEXTURE_2D,Ne),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.R32F,Xa,s,0,e.RED,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,Ne);let c=Math.floor(n/Xa),l=n-c*Xa;return c>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,Xa,c,e.RED,e.FLOAT,je,0),l>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,c,l,1,e.RED,e.FLOAT,je,c*Xa),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),!0},Be=t=>{if(De&&Se&&Ce&&t<=Ee)return b.status();if(!e.getExtension(`EXT_color_buffer_float`)||([Se]=Ie(Ro,Se,0,null,t),[Ce]=Ie(Ro,Ce,0,null,t),e.activeTexture(e.TEXTURE0),Ee=t,De??=e.createFramebuffer(),!Se||!Ce||!De))return!1;e.bindFramebuffer(e.FRAMEBUFFER,De),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ce,0),e.drawBuffers([e.COLOR_ATTACHMENT0]);let n=b.made(De);return e.bindFramebuffer(e.FRAMEBUFFER,null),n},Ve=()=>{ye??=O(ho,co,jo,[[`uFlowIn`,Io],[`uFlowE`,Lo]]);let e=ye.poll();be??=O(ho,lo,jo,[[`uFlowIn`,Io],[`uFlowGain`,Lo]]);let t=be.poll();if(e!==void 0&&t!==void 0)return e&&t?{gain:e,mat:t}:null},He=(t,n)=>{let r=t.flow,i=t.items.count;if(ve||!Le(r,i))return _e;let a=Ve();if(a===void 0)return _e;let o=r.order.length,s=Math.max(1,Math.ceil(o/Xa)),c=a?Be(s):!1;if(c===void 0)return e.activeTexture(e.TEXTURE0),_e;if(!a||!c)return ve=!0,e.activeTexture(e.TEXTURE0),_e;let l=Re(r,i),u=ze(r,i,l),d=typeof t.flowReach==`number`?t.flowReach:NaN,f=d>0?d===1/0?2:1:0,p=f===1?Math.min(Bo,Math.floor(zo*d)):0,m=r.mode===`ratio`,h=r.unit,g={mode:f,reach:f===1?d:0,cut:p,ratio:m,unit:m?0:h},_=Fe;if(!(!u&&_!==null&&_.mode===g.mode&&Object.is(_.reach,g.reach)&&_.cut===g.cut&&_.ratio===g.ratio&&Object.is(_.unit,g.unit))){Fe=null,e.bindFramebuffer(e.FRAMEBUFFER,De),e.viewport(0,0,Xa,s),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0),e.activeTexture(ea(e,Io)),e.bindTexture(e.TEXTURE_2D,X);let t=Me!==null;e.activeTexture(ea(e,Lo)),e.bindTexture(e.TEXTURE_2D,t?null:Ne),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Se,0),e.useProgram(a.gain.program);let r=a.gain.u;e.uniform1i(r.uEUniform??null,+!!t),e.uniform1f(r.uE??null,t?Me:0),e.uniform1i(r.uCount??null,o),e.uniform1i(r.uFlowMode??null,f),e.uniform1f(r.uReach??null,f===1?d:1),e.uniform1i(r.uCut??null,p),e.uniform1i(r.uRatio??null,+!!m),e.uniform1f(r.uUnit??null,Number.isFinite(h)?h:0),e.uniform1f(r.uOne??null,1),n||e.drawArrays(e.TRIANGLES,0,3),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ce,0),e.activeTexture(ea(e,Lo)),e.bindTexture(e.TEXTURE_2D,Se),e.useProgram(a.mat.program);let i=a.mat.u;e.uniform1i(i.uCount??null,o),e.uniform1i(i.uFlowMode??null,f),e.uniform1f(i.uOne??null,1),n||e.drawArrays(e.TRIANGLES,0,3),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(ea(e,Io)),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),n||(Fe=g)}return e.activeTexture(e.TEXTURE0),{on:!0,window:typeof t.holeWindow==`number`&&Number.isFinite(t.holeWindow)&&t.holeWindow>0?t.holeWindow:0}},Ue=t=>{t.on&&(e.activeTexture(ea(e,Io)),e.bindTexture(e.TEXTURE_2D,X),e.activeTexture(ea(e,Lo)),e.bindTexture(e.TEXTURE_2D,xe),e.activeTexture(ea(e,Ro)),e.bindTexture(e.TEXTURE_2D,Ce),e.activeTexture(e.TEXTURE0))},We=t=>{if(t.on){for(let t of[Io,Lo,Ro])e.activeTexture(ea(e,t)),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)}},Ge=null,Ke=null,qe=!!e.getExtension(`EXT_color_buffer_float`),Je=null,Ye=null,Xe=null,Ze=null,Qe=new Float32Array,$e=(e,t,n)=>{if(e.length!==n||t.length<n)return!1;for(let r=0;r<n;r+=1)if(!Object.is(e[r],t[r]))return!1;return!0},et=(e,t,n)=>{if(e.length!==n||t.length<n)return!1;let r=new Uint32Array(e.buffer,e.byteOffset,n),i=new Uint32Array(t.buffer,t.byteOffset,n);for(let e=0;e<n;e+=1)if(r[e]!==i[e])return!1;return!0},tt=(e,t)=>{let{items:n,fuzz:r}=e,i=n.count;Qe.length<i*4&&(Qe=new Float32Array(i*4));for(let t=0;t<i;t+=1){let r=n.start[t],i=n.start[t+1]-1;Qe[t*4]=n.center[r*3]-e.offsetX,Qe[t*4+1]=n.center[r*3+1]-e.offsetY,Qe[t*4+2]=n.center[i*3]-e.offsetX,Qe[t*4+3]=n.center[i*3+1]-e.offsetY}let a=Je;return a!==null&&a.count===i&&Object.is(a.amount,r.amount)&&Object.is(a.threadWidth,t)&&$e(a.start,n.start,i+1)&&et(a.needles,Qe,i*4)},nt=new Float32Array(16),rt=()=>{for(let t=0;t<Fo;t+=1)e.activeTexture(C()[t]),e.bindTexture(e.TEXTURE_2D,x[t])},it=t=>{if(e.activeTexture(w()),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(T()),e.bindTexture(e.TEXTURE_2D,null),t)for(let t=0;t<Fo;t+=1)e.activeTexture(C()[t]),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},at=null,ot=null,st,ct=()=>(st===void 0&&(st=e.getExtension(`EXT_color_buffer_float`)?Ha(e,Xa,n,r,eo):null),st),lt=!1,ut=(t,n,r,i)=>{let{orders:a,index:o}=t;if(!(Number.isInteger(o)&&o>=0&&o<a.length)||a.some(e=>e.length<r))return null;let s=at;if(!(s!==null&&s.n===r&&s.orders.length===a.length&&s.orders.every((e,t)=>e===a[t])&&$e(s.slots,n,n.length))){let t=s?.tables??[];for(let n=a.length;n<t.length;n+=1)t[n].tex&&e.deleteTexture(t[n].tex);t.length=Math.min(t.length,a.length);for(let e=0;e<a.length;e+=1)t[e]??={tex:null,rows:0,entries:0,total:0};let o=`cpu`,c=ot!==null&&ot.orders===a&&ot.orders.length===a.length?ot.source:null,l=c&&i&&lt&&m&&r>0?ct():null;if(l){let e=l.ready();if(e===void 0)return`pending`;if(e){let e=0,i=0;for(let t=0;t<r;t+=1)n[t]>0&&(e+=1,i+=n[t]);if(l.build(c,a.length,m,$a,r,e,i,t)){for(let n of t)n.entries=e,n.total=i;o=`gpu`}}}if(o===`cpu`)for(let e=0;e<a.length;e+=1){let i=Pi(a[e].length===r?a[e]:Array.prototype.slice.call(a[e],0,r),n),o=i.table.length/4,s=t[e];me(s,i.table,Math.max(1,o),i.total),s.entries=o,s.total=i.total}e.activeTexture(w()),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),at={orders:a.slice(),n:r,slots:Int32Array.from(n),tables:t,built:o}}return at.tables[o]},dt=(t,n)=>{let{items:r,fuzz:i}=t,a=t.threadWidth,o=a/2+3*Math.max(0,Eo(i.length,0))*a+Li({amount:i.amount,length:Eo(i.length,0),curl:Eo(i.curl,0),lean:Eo(i.lean,0),width:Eo(i.width,0),tolerance:Eo(i.tolerance,0)},a)+Math.max(0,Eo(i.width,0))*a,s=Le(t.flow,r.count)?t.flow:null,c=e.drawingBufferWidth,l=e.drawingBufferHeight,u=t.lineBoxes&&t.lineBoxes.length===r.count*6?t.lineBoxes:Pa(r),d=Ze;if(d&&$e(d.boxes,u,u.length)&&$e(d.slots,n,n.length)&&(s?d.order!==null&&d.starts!==null&&$e(d.order,s.order,s.order.length)&&$e(d.starts,s.starts,s.starts.length):d.order===null)&&d.width===c&&d.height===l&&Object.is(d.pad,o)&&$e(d.viewProj,t.viewProj,16))return d.result;let f=Fa({sections:s?{order:s.order,starts:s.starts}:null,items:r,slots:n,viewProj:t.viewProj,pad:o,viewport:[c,l],marginPx:4,boxes:u});return Ze={boxes:Float64Array.from(u),slots:Int32Array.from(n),order:s?Float64Array.from(s.order):null,starts:s?Float64Array.from(s.starts):null,viewProj:Float32Array.from(t.viewProj),width:c,height:l,pad:o,result:f},f},ft=(n,r,i=!1)=>{Ge=null;let{items:a,fuzz:o}=n,s=n.threadWidth,c=tt(n,s)?null:Fi(a,{offsetX:n.offsetX,offsetY:n.offsetY,amount:o.amount,threadWidth:s,order:n.order}),l=c?c.count:Je.slots,h=n.orderSet?ut(n.orderSet,l,a.count,c===null):null;if(h===`pending`)return null;let g=h,y=i&&!n.exact&&g===null&&!n.orderSet?dt(n,l):null,b=y??l,x=y?f:d,S=y?Xe:Ye,C=g!==null||S!==null&&$e(S.slots,b,b.length)&&$e(S.order,n.order,n.order.length)?null:c&&!y?{table:c.table,total:c.total}:Pi(n.order,b),E=g?g.entries:C?C.table.length/4:S.entries,D=g?g.total:C?C.total:S.total,O=null,k=null;if((n.path??`precompute`)===`precompute`&&!u){let e=M(To(n)),t=e===null?null:I();if(e===void 0||t===void 0)return null;O=e,k=t,O&&k||(O=null,k=null,u=!0)}let A=Math.max(1,Math.ceil(Math.max(1,D)/Xa)),N=!O||pe(A);if(N===void 0)return null;O&&!N&&(Y(),O=null,k=null);let P=O??j(To(n));if(!P)return null;let F={amount:o.amount,length:Eo(o.length,0),curl:Eo(o.curl,0),lean:Eo(o.lean,0),width:Eo(o.width,0),tolerance:Eo(o.tolerance,0)},L=n.probe?.nodes,R=typeof L==`number`&&Number.isInteger(L)&&L>0?L:Math.min(zi(F,s,n.nearScale),ro*zi(F,s,1)),z=2*R+2,B=a.count,V=Math.max(1,$a*B);if(e.bindVertexArray(t),g)p=g.tex,e.activeTexture(w()),e.bindTexture(e.TEXTURE_2D,p);else if(C){me(x,C.table,Math.max(1,E),D);let e={order:Float64Array.from(n.order),slots:Int32Array.from(b),entries:E,total:D};y?Xe=e:Ye=e,p=x.tex}else p=x.tex,e.activeTexture(w()),e.bindTexture(e.TEXTURE_2D,p);if(c){let e=Math.max(1,Math.ceil(V/Xa));_.length<Xa*e*4&&(_=new Float32Array(Xa*e*4)),_.fill(0,0,Xa*e*4);for(let e=0;e<B;e+=1){let t=e*$a*4;_[t]=c.needles[e*4],_[t+1]=c.needles[e*4+1],_[t+2]=c.needles[e*4+2],_[t+3]=c.needles[e*4+3],_[t+4]=c.expect[e],_[t+5]=c.fade[e],_[t+6]=a.start[e],_[t+7]=a.start[e+1]-a.start[e]}he(V),lt=!0;for(let e=0;e<B;e+=1){let t=Math.fround(c.expect[e]);if((t>0&&Number.isFinite(t)?Math.ceil(t):0)!==c.count[e]){lt=!1;break}}Je={count:B,start:Float64Array.from({length:B+1},(e,t)=>a.start[t]),needles:Qe.slice(0,B*4),amount:o.amount,threadWidth:s,slots:Int32Array.from(c.count)}}else e.activeTexture(T()),e.bindTexture(e.TEXTURE_2D,m);e.activeTexture(e.TEXTURE0);let H=He(n,r);if(Ue(H),O&&k&&v){e.useProgram(k.program),ge(k.u,E,F,n,H),e.uniform1i(k.u.uTotal??null,D),e.bindFramebuffer(e.FRAMEBUFFER,v),e.viewport(0,0,Xa,A),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0);let t=!r&&D>0&&n.probe?.precompute!==!1;t&&e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),We(H),rt(),e.activeTexture(e.TEXTURE0),t&&n.onPrecompute&&n.onPrecompute({framebuffer:v,width:Xa,rows:A,total:D,order:n.order})}return Ge={frame:n,hair:P,pre:O!==null,entries:E,total:D,shape:F,nodes:R,perHair:z,flow:H},Ge},pt=(t,n,r)=>{let i=Eo(n.pixelScale,n.transform);e.uniform2f(t??null,Math.max(0,r.width)*n.threadWidth*i,Math.min(1,Math.max(0,Eo(n.fuzz.opacity,1))))},mt=n=>{e.bindVertexArray(t),e.activeTexture(w()),e.bindTexture(e.TEXTURE_2D,p),e.activeTexture(T()),e.bindTexture(e.TEXTURE_2D,m),n.pre?rt():Ue(n.flow),e.activeTexture(e.TEXTURE0)};return{draw:(t,n,r)=>{let i=t.glass!==void 0&&!n;i&&ee(),n||(H=i&&B===null);let a;if(Ge&&Ge.frame===t?(a=Ge,mt(a)):a=ft(t,n,!0),Ge=r?.keep&&a?a:null,Ke=null,!a)return;let{hair:o,pre:s,shape:c,nodes:l,perHair:u,total:d}=a,f=null;i&&B&&!R&&d>0&&u*d>(t.fuzz.glassLayerAbove??NaN)&&(f=q(),f&&!ue(f)&&(se(),f=null),mt(a)),Ke=s?`precompute`:`vertex`;let{fuzz:p}=t,m=o.u;e.useProgram(o.program),s||ge(m,a.entries,c,t,a.flow),e.uniform1i(m.uNodes??null,l),e.uniformMatrix4fv(m.uViewProj??null,!1,t.viewProj),Ua(t.viewProj,nt),e.uniformMatrix4fv(m.uViewProjInv??null,!1,nt),e.uniform2f(m.uViewport??null,e.drawingBufferWidth,e.drawingBufferHeight),pt(m.uHairWidth,t,c),e.uniform3f(m.uLight??null,t.light[0],t.light[1],t.light[2]),e.uniform3f(m.uColor??null,t.color[0],t.color[1],t.color[2]),e.uniform2f(m.uShading??null,t.ambient,t.diffuse),e.uniform2f(m.uHairLook??null,Eo(p.rootDark,0),+!!t.seam);for(let[n,r]of Object.entries(t.sheen?.uniforms??{})){let t=o.sheen?.get(n);t&&(r.length===1?e.uniform1f(t,r[0]):r.length===2?e.uniform2f(t,r[0],r[1]):r.length===3?e.uniform3f(t,r[0],r[1],r[2]):r.length===4&&e.uniform4f(t,r[0],r[1],r[2],r[3]))}e.uniform4f(m.uEye??null,t.eye[0],t.eye[1],t.eye[2],t.eye[3]);let h=t.glass,g=Math.max(0,Eo(c.width,0)),_=+(h?.form===`band`),v=h?Eo(h.tint,0):0;if(h){let t=Number.isNaN(h.haze)||!(h.haze>0)?0:Math.min(h.haze,3e38);e.uniform4f(m.uGlassHairOptics??null,Eo(h.eta,1),Eo(h.edge,1),t,0)}let y=t=>{let n=t>0?[t,_,g,v]:[0,0,0,0],r=n.join(`,`);(wo.get(o.program)??`0,0,0,0`)!==r&&(wo.set(o.program,r),e.uniform4f(m.uGlassHairPass??null,n[0],n[1],n[2],n[3]))},b=t.band?.depth;e.uniform4f(m.uBandDepth??null,b?b.top?1:2:0,b?b.zMax:0,b?b.hi:0,b?b.lo:0),e.uniform1f(m.uBandSlot??null,b?b.slot:0),e.uniform4f(m.uBandEye??null,b?b.row[0]:0,b?b.row[1]:0,b?b.row[2]:0,b?b.row[3]:0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.depthFunc(r?.behind?e.GREATER:e.LESS),e.depthMask(!1),e.colorMask(!0,!0,!0,!0),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD);let x=()=>{if(n||d<=0)return;let r=t.probe?.raster;r===`discard`&&e.enable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,1,1),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,u,d),r===`discard`&&e.disable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight)},S=null;if(f&&B&&d>0){let t=B;e.bindFramebuffer(e.FRAMEBUFFER,f.draw),y(3),t.blendFuncSeparateiOES(0,e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA),t.blendFuncSeparateiOES(1,e.ONE,e.ONE,e.ONE,e.ONE),t.blendFuncSeparateiOES(2,e.ONE,e.ONE,e.ONE,e.ONE),x(),e.bindFramebuffer(e.FRAMEBUFFER,null),S=f}S||(h?(y(1),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ONE,e.ONE_MINUS_SRC_ALPHA),x(),y(2),e.blendFuncSeparate(e.ONE,e.ONE,e.ONE,e.ONE),x()):(y(0),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA),x())),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),r?.behind&&e.depthFunc(e.LESS),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),it(s),s||We(a.flow),e.bindVertexArray(null),S&&(fe(S),J(S))},drawLayer:(t,n)=>{let r=(t.path??`precompute`)===`precompute`&&!t.exact,i=r?F():null;if(i===void 0)return!1;let a=ft(r&&i?t:{...t,path:`vertex`},!1);if(Ge=null,!a)return!1;let o=a.pre&&i?i:P();if(!o)return it(a.pre),a.pre||We(a.flow),e.bindVertexArray(null),!1;let s=o.u;e.useProgram(o.program),a.pre||ge(s,a.entries,a.shape,t,a.flow);let c=Math.max(1,Math.floor(Eo(n.segments,1)));e.uniform1i(s.uNodes??null,c),e.uniformMatrix4fv(s.uViewProj??null,!1,t.viewProj);let[l,u,d]=t.light,f=Number.isFinite(d)&&d>0;e.uniform3f(s.uShadowShift??null,f?l/d:0,f?u/d:0,+!!f),e.uniform4f(s.uLayerMap??null,n.viewport[0],n.viewport[1],n.scale,n.margin),e.uniform2f(s.uLayerShift??null,Eo(n.shift?.[0],0),Eo(n.shift?.[1],0)),e.uniform2f(s.uLayerSize??null,n.width,n.height),e.uniform2f(s.uHairRadius??null,.5*Math.max(0,a.shape.width)*t.threadWidth,Math.min(1,Math.max(0,Eo(t.fuzz.opacity,1))));let p=Math.hypot(l,u);if(e.uniform2f(s.uLightDir??null,p>0?l/p:1,p>0?u/p:0),e.uniform2f(s.uBand??null,Eo(n.z0,0),Eo(n.logRho,0)),e.uniform1f(s.uTauInv??null,n.tauScale>0?1/n.tauScale:1),e.bindFramebuffer(e.FRAMEBUFFER,n.framebuffer),e.viewport(0,0,n.width,n.height),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0),e.clearBufferfv(e.COLOR,0,[0,0,0,0]),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ONE),a.total>0){let r=t.probe?.shadowRaster;r===`discard`&&e.enable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,1,1),e.drawArraysInstanced(e.TRIANGLES,0,6*c,a.total),r===`discard`&&e.disable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,n.width,n.height)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.disable(e.BLEND),it(a.pre),a.pre||We(a.flow),e.bindVertexArray(null),!0},failed:()=>[...i.values()].some(e=>e.peek()===null),glassLayerMissing:()=>H,pending:()=>l.some(e=>e.pending())||(st?.pending()??!1)||y.pending()||b.pending()||ne.pending(),settle:()=>[...l.map(e=>e.settle()),st?.settle()??!0,y.settle(),b.settle(),ne.settle()].every(Boolean),warm:(e,t)=>{let n=t??`standard`;(e??`precompute`)===`precompute`&&!u?M(n)!==null&&I():j(n)},bodyPath:()=>Ke,layerFormat:()=>qe?`rgba16f`:`rgba8`,prepareOrderSet:(e,t,n)=>{n&&(ot={orders:e,source:n});let r=Je;if(r===null||r.count!==t||e.length===0)return!1;let i=ut({orders:e,index:0},r.slots,t,!0);return i!==null&&i!==`pending`},warmOrderSet:()=>{ct()?.ready()},orderTables:()=>{let t=at;if(t===null)return null;let n=t=>{let n=new Int32Array(Xa*t.rows*4);if(!t.tex)return n;let r=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.tex,0),e.readPixels(0,0,Xa,t.rows,e.RGBA_INTEGER,e.INT,n),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(r),n};return{built:t.built,slots:Int32Array.from(t.slots),orders:t.orders.map(e=>Int32Array.from(Array.prototype.slice.call(e,0,t.n))),tables:t.tables.map(e=>({entries:Math.max(1,e.entries),total:e.total,texels:n(e)})),bucketShift:eo}}}}var Ho=1,Uo=65536;function Wo(e){let t=Xt*e.tanBeta*e.scale,n=e.downscale*e.sinElevation;if(!(t>0)||!(n>0))return 1/0;let r=n/t;return Number.isFinite(r)&&r>0?r:1/0}function Go(e){return e.zLimit+e.radius+3*e.length*(1+1.2*e.curl)}function Ko(e){let{lo:t,hi:n}=e.bounds,[r,i,a]=[e.light[0],e.light[1],e.light[2]],o=Math.max(0,e.zTop,n[2]),s=Number.isFinite(a)&&a>0,c=s?r/a*o:0,l=s?i/a*o:0,u=e.sinElevation,d=e.tanBeta>0?u>0?Xt*o*e.tanBeta/(u*u):1/0:0,f=Math.min(t[0],t[0]-c)-d,p=Math.max(n[0],n[0]-c)+d,m=Math.min(t[1],t[1]-l)-d,h=Math.max(n[1],n[1]-l)+d;if(![f,p,m,h,c,l].every(Number.isFinite))return null;let g=e.viewProj,[_,v]=e.viewport,y=[1/0,1/0,-1/0,-1/0];for(let e of[f,p])for(let t of[m,h]){let n=g[3]*e+g[7]*t+g[15];if(!(n>0))return null;let r=((g[0]*e+g[4]*t+g[12])/n+1)*.5*_,i=((g[1]*e+g[5]*t+g[13])/n+1)*.5*v;if(!Number.isFinite(r)||!Number.isFinite(i))return null;y[0]=Math.min(y[0],r),y[1]=Math.min(y[1],i),y[2]=Math.max(y[2],r),y[3]=Math.max(y[3],i)}return[y[0],y[1],y[2],y[3]]}function qo(e,t,n,r,i,a=[0,0]){let[o,s]=[a[0],a[1]],c=e[3]*o+e[7]*s+e[15],l=Number.isFinite(i)&&i>=1?i:1;if(!(c>0)||!(n>0)||!Number.isFinite(n))return[0,0];let u=e[0]*o+e[4]*s+e[12],d=e[1]*o+e[5]*s+e[13];return[(u/c+1)/2*t[0],(d/c+1)/2*t[1]].map(e=>{let t=e/n+r+l-1;if(!Number.isFinite(t))return 0;let i=t-l*Math.floor(t/l);return i>=0&&i<l?i-(l-1):0})}function Jo(e){let t=e.sinElevation,n=t>0&&t<1?1/t:1,r=e.nearScale>0&&Number.isFinite(e.nearScale)&&e.scale>0?e.nearScale/e.scale:0,i=2*(Math.max(0,...e.halfWidths.filter(e=>Number.isFinite(e)))*n*r)/Math.max(1,e.taps),a=1,o=Math.min(e.maxTextureSize-Math.max(e.width,e.height),Math.min(e.width,e.height)/2)+2;for(;a<i&&4*a<=o&&a<1<<30;)a*=2;return a}var Yo=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,Xo=`#version 300 es
precision highp float;
uniform sampler2D uSource;
out vec4 outColor;
void main() { outColor = texelFetch(uSource, ivec2(gl_FragCoord.xy), 0); }
`,Zo=256,Qo=256;function $o(e){let t=e.viewProj,[n,r]=e.viewport,i=Math.max(1,Math.floor(e.taps)),a=new Float32Array(i),o=(e,i)=>{let a=t[3]*e+t[7]*i+t[15];return[((t[0]*e+t[4]*i+t[12])/a*.5+.5)*n,((t[1]*e+t[5]*i+t[13])/a*.5+.5)*r,a]},s=Math.max(0,e.halfWorld),[c,l]=e.anchor,[u,d]=e.axis,f=u*(2*s/i),p=d*(2*s/i),m=c-u*s,h=l-d*s,g=o(c,l),_=o(c+.5*f,l+.5*p),v=o(c-.5*f,l-.5*p),y=Math.hypot(_[0]-v[0],_[1]-v[1]);for(let t=0;t<i;t+=1){let n=o(m+f*t,h+p*t),r=o(m+f*(t+1),h+p*(t+1)),i=o(m+f*(t+.5),h+p*(t+.5));if(!(g[2]>0&&n[2]>0&&r[2]>0&&i[2]>0)){a[t]=-1;continue}let s=Math.hypot(r[0]-n[0],r[1]-n[1]),c=g[2]/i[2],l=y>1e-6?s/y:1,u=l>1e-6?c*c*c/l:1,d=Math.log2(Math.max(Math.max(s/e.scale,1),Math.max(l,u)));a[t]=Number.isFinite(d)?d:-1}return a}var es=`#version 300 es
precision highp float;
#define LOD_MASK 255
#define LOD_SHIFT ${Math.log2(Zo)}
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
`,ts=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function ns(e){let t=e.frame.fuzz,n=e.frame.threadWidth,r=e.frame.nearScale,i=ts(t.shadowDownscale,4),a=ts(e.zoom,1),o=Math.max(1,(i>=1?i:1)*(a>0?a:1)),[s,c]=e.viewport,l=Math.max(1,Math.ceil(s/o)),u=Math.max(1,Math.ceil(c/o)),d=Math.max(0,ts(t.length,0)),f=Math.max(0,ts(t.curl,0)),p=Go({zLimit:e.zLimit,radius:n/2,length:d*n,curl:f}),m=Wo({downscale:o,tanBeta:e.tanBeta,sinElevation:e.sinElevation,scale:e.bandScale}),h=e.sinElevation,g=h>0&&e.tanBeta>0?Xt*p*e.tanBeta*r/(h*h*o):h>0&&e.tanBeta===0?0:1/0,_=Math.max(1,Math.min(Math.floor((e.maxTextureSize-l)/2),Math.floor((e.maxTextureSize-u)/2),Math.ceil(Math.max(l,u)/2))),v=g>=0&&Number.isFinite(g)?Math.ceil(g)+1:1/0,y=Math.min(v,_),b=Math.min(e.maxTextureSize,l+2*y),x=Math.min(e.maxTextureSize,u+2*y),S=ts(t.shadowTolerance,1),C=zi({amount:t.amount,length:ts(t.length,0),curl:ts(t.curl,0),lean:ts(t.lean,0),width:ts(t.width,0),tolerance:Math.max(ts(t.tolerance,0),S*o)},n,r),w=.5*Math.max(0,ts(t.width,0))*n,T=r>0&&Number.isFinite(r)?o*Wa/r:0,E=3*d*n*(1+1.2*f),D=Math.floor(E/(2*(w+T))),O=D>=1?Math.min(D,Uo):1;return{scale:o,margin:y,width:b,height:x,z0:m,zTop:p,toleranceSegments:C,nofoldSegments:O,segments:Math.min(C,O)}}function rs(e){let t=!!e.getExtension(`EXT_color_buffer_float`),n=Math.max(1,Number(e.getParameter(e.MAX_TEXTURE_SIZE))||4096),r=t?1:Ho,i=null,a=[],o,s,c=[`uViewProj`,`uViewProjInv`,`uViewport`,`uGrid`,`uShift`,`uAxis`,`uHalfWorld`,`uTaps`,`uAnchor`,`uLodRow`,`uLodTable`],l={},u=new Float32Array(16),d=$i.hairTable[0],f=$i.hairTable[1],p=null,m=0,h=new Float32Array,g=t=>{e.useProgram(t),e.uniform1i(e.getUniformLocation(t,`uSource`),d);let n=e.getUniformLocation(t,`uLods`);return n&&e.uniform1i(n,f),t},_=t=>{let n=(t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},r=n(e.VERTEX_SHADER,Yo),i=r?n(e.FRAGMENT_SHADER,t):null,a=r&&i?e.createProgram():null;return a&&r&&i&&(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.getProgramParameter(a,e.LINK_STATUS))?g(a):(r&&e.deleteShader(r),i&&e.deleteShader(i),a&&e.deleteProgram(a),null)},v=t=>Rt(e,{start:()=>Ft(e,Yo,t,t=>e.linkProgram(t)),adopt:g,sync:()=>_(t)}),y=v(Xo),b=v(es),x=()=>{if(o===void 0){let e=y.poll();e!==void 0&&(o=e)}if(s===void 0){let t=b.poll();if(t!==void 0&&(s=t,t))for(let n of c)l[n]=e.getUniformLocation(t,n)}return o&&s?{copy:o,blur:s}:null},S=Vi(e),C=[Vi(e),Vi(e),Vi(e)],w=()=>S.pending()||C.some(e=>e.pending()),T=()=>y.pending()||b.pending()||w(),E=()=>{if(!T())return!0;(y.pending()||b.pending())&&x(),S.settle();for(let e of C)e.settle();return!T()},D=(n,r)=>{if(i&&i.width===n&&i.height===r){let t=S.status();return t===!0?i:(t===void 0||(e.deleteTexture(i.texture),e.deleteFramebuffer(i.framebuffer),i=null),null)}i&&=(e.deleteTexture(i.texture),e.deleteFramebuffer(i.framebuffer),null);let a=e.createTexture(),o=e.createFramebuffer();if(!a||!o)return null;e.activeTexture(ea(e,$i.hairTable[0])),e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texStorage2D(e.TEXTURE_2D,1,t?e.RGBA16F:e.RGBA8,n,r),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0);let s=S.made(o);return e.bindFramebuffer(e.FRAMEBUFFER,null),s===!1?(e.deleteTexture(a),e.deleteFramebuffer(o),null):(i={texture:a,framebuffer:o,width:n,height:r},s?i:null)},O=(n,r)=>{if(a.length===3&&a.every(e=>e.width===n&&e.height===r)){let e=C.map(e=>e.status());if(e.every(e=>e===!0))return a;if(e.some(e=>e===void 0))return null}for(let t of a)e.deleteTexture(t.texture),e.deleteFramebuffer(t.framebuffer);a=[];let i=Math.floor(Math.log2(Math.max(n,r)))+1;for(let o=0;o<3;o+=1){let s=e.createTexture(),c=e.createFramebuffer();if(!s||!c)return null;let l=o<2?i:1;e.activeTexture(ea(e,d)),e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,l>1?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texStorage2D(e.TEXTURE_2D,l,t?e.RGBA16F:e.RGBA8,n,r),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0);let u=C[o].made(c);if(e.bindFramebuffer(e.FRAMEBUFFER,null),u===!1)return e.deleteTexture(s),e.deleteFramebuffer(c),null;a.push({texture:s,framebuffer:c,width:n,height:r,levels:l})}return C.every(e=>e.status()===!0)?a:null},k=t=>{e.activeTexture(ea(e,d)),e.bindTexture(e.TEXTURE_2D,t),e.activeTexture(e.TEXTURE0)},A=t=>{e.activeTexture(ea(e,d)),e.bindTexture(e.TEXTURE_2D,t),e.generateMipmap(e.TEXTURE_2D),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)};return{draw:(i,a)=>{let o=[e.drawingBufferWidth,e.drawingBufferHeight],s=ns({...a,viewport:o,maxTextureSize:n}),c=Number.isFinite(s.z0)&&s.z0>0&&Number.isFinite(s.zTop)&&s.zTop>s.z0?Math.log(s.zTop/s.z0)/3:0,g=Number.isFinite(s.z0)&&s.z0>0&&Number.isFinite(s.zTop)&&s.zTop>s.z0,_=g?Math.exp(c):1,v=a.sinElevation,y=v>0&&a.tanBeta>0?Xt*a.tanBeta/v:0,b=[0,1,2,3].map(e=>{let t=g?s.z0*_**e:0,n=y*t;return Number.isFinite(n)&&n>=0?Math.min(n,0x56bc75e2d63100000):0x56bc75e2d63100000}),S=ts(a.frame.fuzz.shadowTaps,8),C=Math.max(1,Math.floor(S)),w=a.bounds?.lo,T=a.bounds?.hi,E=w&&T?[.5*(w[0]+T[0]),.5*(w[1]+T[1])]:[0,0],j=E.every(Number.isFinite)?[E[0],E[1]]:[0,0],M=a.frame.viewProj,N=M[3]*j[0]+M[7]*j[1]+M[15],P=N>0?ts(a.frame.pixelScale,ts(a.frame.transform,1))/N:0,F=Jo({halfWidths:b,sinElevation:v,nearScale:Number.isFinite(a.frame.nearScale)&&a.frame.nearScale>0?a.frame.nearScale:P,scale:s.scale,taps:C,width:s.width,height:s.height,maxTextureSize:n}),I=e=>Math.min(n,Math.ceil((e+F-1)/F)*F),L=D(I(s.width),I(s.height));if(!L)return null;let R=qo(a.frame.viewProj,o,s.scale,s.margin,F,j);if(!i.drawLayer(a.frame,{framebuffer:L.framebuffer,width:L.width,height:L.height,scale:s.scale,margin:s.margin,shift:R,viewport:o,segments:s.segments,z0:s.z0,logRho:c,tauScale:r}))return null;let z=x(),B=O(L.width,L.height);if(!z||!B)return null;let[V,H,ee]=B;e.disable(e.DEPTH_TEST),e.disable(e.BLEND),e.colorMask(!0,!0,!0,!0);let te=a.bounds?Ko({bounds:a.bounds,light:a.frame.light,zTop:s.zTop,tanBeta:a.tanBeta,sinElevation:a.sinElevation,viewProj:a.frame.viewProj,viewport:o}):null,U=(()=>{if(!te)return[0,0,L.width,L.height];let e=(e,t)=>Math.min(t,Math.max(0,e)),t=e(Math.floor(te[0]/s.scale+s.margin-R[0])-1,L.width),n=e(Math.floor(te[1]/s.scale+s.margin-R[1])-1,L.height),r=e(Math.ceil(te[2]/s.scale+s.margin-R[0])+1,L.width),i=e(Math.ceil(te[3]/s.scale+s.margin-R[1])+1,L.height);return[t,n,Math.max(1,r-t),Math.max(1,i-n)]})();e.disable(e.SCISSOR_TEST);for(let t of B)e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.clearBufferfv(e.COLOR,0,[0,0,0,0]);e.enable(e.SCISSOR_TEST),e.scissor(U[0],U[1],U[2],U[3]),e.useProgram(z.copy),k(L.texture),e.bindFramebuffer(e.FRAMEBUFFER,V.framebuffer),e.viewport(0,0,L.width,L.height),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(ea(e,d)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),A(V.texture),Ua(a.frame.viewProj,u);let[ne,re]=a.frame.light,ie=Math.hypot(ne,re),ae=ie>0?[ne/ie,re/ie]:[1,0],oe=[-ae[1],ae[0]],se=b.map(e=>v>0?Math.min(e/v,0x56bc75e2d63100000):0),W=Math.max(1,Math.ceil(8*C/Zo)),G=!a.exact&&W<=Math.min(Qo,n);G&&(h.length<W*Zo&&(h=new Float32Array(W*Zo)),[oe,ae].forEach((e,t)=>{let n=t===0?b:se;for(let r=0;r<4;r+=1)h.set($o({viewProj:a.frame.viewProj,viewport:o,scale:s.scale,anchor:j,axis:e,halfWorld:n[r],taps:C}),(t*4+r)*C)})),e.activeTexture(ea(e,f)),G?!p||W>m?(p&&e.deleteTexture(p),p=e.createTexture(),m=W,e.bindTexture(e.TEXTURE_2D,p),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texStorage2D(e.TEXTURE_2D,1,e.R32F,Zo,m)):e.bindTexture(e.TEXTURE_2D,p):e.bindTexture(e.TEXTURE_2D,null),G&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,Zo,W,e.RED,e.FLOAT,h,0),e.activeTexture(e.TEXTURE0);let K=(t,n,r,i,c)=>{e.useProgram(z.blur),e.uniform1i(l.uLodRow??null,c),e.uniform1i(l.uLodTable??null,+!!G),k(t),e.uniformMatrix4fv(l.uViewProj??null,!1,a.frame.viewProj),e.uniformMatrix4fv(l.uViewProjInv??null,!1,u),e.uniform2f(l.uViewport??null,o[0],o[1]),e.uniform4f(l.uGrid??null,s.scale,s.margin,L.width,L.height),e.uniform2f(l.uShift??null,R[0],R[1]),e.uniform2f(l.uAxis??null,r[0],r[1]),e.uniform4f(l.uHalfWorld??null,i[0],i[1],i[2],i[3]),e.uniform1i(l.uTaps??null,C),e.uniform2f(l.uAnchor??null,j[0],j[1]),e.bindFramebuffer(e.FRAMEBUFFER,n.framebuffer),e.viewport(0,0,n.width,n.height),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(ea(e,d)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)};if(K(V.texture,H,oe,b,0),A(H.texture),!a.exact){let t=(e,t)=>Math.min(t,Math.max(0,e)),n=t(Math.floor(s.margin-R[0])-1,L.width),r=t(Math.floor(s.margin-R[1])-1,L.height),i=t(Math.ceil(o[0]/s.scale+s.margin-R[0])+1,L.width),a=t(Math.ceil(o[1]/s.scale+s.margin-R[1])+1,L.height),c=Math.max(U[0],n),l=Math.max(U[1],r),u=Math.min(U[0]+U[2],i),d=Math.min(U[1]+U[3],a);e.scissor(c,l,Math.max(1,u-c),Math.max(1,d-l))}K(H.texture,ee,ae,se,1),e.activeTexture(ea(e,f)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,o[0],o[1]),e.scissor(0,0,o[0],o[1]),e.disable(e.SCISSOR_TEST);let ce={framebuffer:L.framebuffer,width:L.width,height:L.height,scale:s.scale,margin:s.margin,shift:[R[0],R[1]],format:t?`rgba16f`:`rgba8`,tauScale:r,segments:s.segments,toleranceSegments:s.toleranceSegments,nofoldSegments:s.nofoldSegments,nearScale:a.frame.nearScale,z0:s.z0,zTop:s.zTop,viewProj:new Float32Array(a.frame.viewProj),viewport:o,blur:{framebuffer:ee.framebuffer,width:ee.width,height:ee.height,scale:s.scale,margin:s.margin,shift:[R[0],R[1]],format:t?`rgba16f`:`rgba8`,tauScale:r},taps:C};return a.hook?.(ce),{texture:ee.texture,width:ee.width,height:ee.height,scale:s.scale,margin:s.margin,shift:R,tauScale:r,box:te}},pending:T,settle:E}}function is(e){return typeof e==`number`&&Number.isFinite(e)&&e>1?e:1}function as(e,t,n){let r=is(e),i=n?is(t):1;return i>1?[{scale:r,cut:!0,shrink:i,weight:!1},{scale:i,cut:!1,shrink:0,weight:!0}]:r>1?[{scale:r,cut:!1,shrink:0,weight:!1}]:null}var os=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,ss=`#version 300 es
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
}`,cs=$i.hairTable[0],ls=$i.hairTable[1],us=$i.hairPrecompute[0];function ds(e){let t=[],n=[],r,i={};e.canvas?.addEventListener?.(`webglcontextrestored`,()=>{t=[],n=[],r=void 0,i={},s.reset()});let a=(t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},o=t=>{for(let n of[`uShadowLowScale`,`uShadowLowUse`,`uHairUse`,`uHairMap`,`uCloth`,`uShadowColor`])i[n]=e.getUniformLocation(t,n);return e.useProgram(t),e.uniform1i(e.getUniformLocation(t,`uShadowLowA`),cs),e.uniform1i(e.getUniformLocation(t,`uShadowLowB`),ls),e.uniform1i(e.getUniformLocation(t,`uHairShadow`),us),t},s=Rt(e,{start:()=>Ft(e,os,ss,t=>e.linkProgram(t)),adopt:o,sync:()=>{let t=a(e.VERTEX_SHADER,os),n=t?a(e.FRAGMENT_SHADER,ss):null,r=t&&n?e.createProgram():null;return r&&t&&n&&(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.getProgramParameter(r,e.LINK_STATUS))?o(r):(t&&e.deleteShader(t),n&&e.deleteShader(n),r&&e.deleteProgram(r),null)}}),c=()=>{if(r!==void 0)return r;let e=s.poll();return e===void 0?null:(r=e,e)},l=(r,i,a)=>{let o=Math.max(1,Math.ceil(i/r)),s=Math.max(1,Math.ceil(a/r)),c=t.find(e=>e.scale===r);return c&&c.texture&&c.framebuffer&&c.width===o&&c.height===s?(c.complete||(c.complete=c.check.status()===!0),c.complete?c:null):(c||(t=t.filter(t=>{let r=n.includes(t);return r||(t.texture&&e.deleteTexture(t.texture),t.framebuffer&&e.deleteFramebuffer(t.framebuffer)),r}),c={scale:r,texture:null,framebuffer:null,width:0,height:0,complete:!1,check:Vi(e)},t.push(c)),c.texture&&e.deleteTexture(c.texture),c.texture=e.createTexture(),c.framebuffer??=e.createFramebuffer(),c.width=o,c.height=s,c.complete=!1,!c.texture||!c.framebuffer?null:(e.activeTexture(ea(e,cs)),e.bindTexture(e.TEXTURE_2D,c.texture),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,s,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,c.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,c.texture,0),c.complete=c.check.made(c.framebuffer)===!0,e.bindFramebuffer(e.FRAMEBUFFER,null),c.complete?c:null))};return{pending:()=>s.pending()||t.some(e=>e.check.pending()),settle:()=>[s.settle(),...t.map(e=>e.check.settle())].every(Boolean),targets(t){if(n=[],!c())return null;let r=e.drawingBufferWidth,i=e.drawingBufferHeight,a=[];for(let e of t){let t=is(e.scale);if(t<=1){a.push({...e,scale:1,framebuffer:null,width:r,height:i,kx:1,ky:1});continue}let o=l(t,r,i);if(!o)return n=[],null;n.includes(o)||n.push(o),a.push({...e,scale:t,framebuffer:o.framebuffer,width:o.width,height:o.height,kx:r/t/o.width,ky:i/t/o.height})}return a},clear(t){for(let r of n)e.bindFramebuffer(e.FRAMEBUFFER,r.framebuffer),e.viewport(0,0,r.width,r.height),e.colorMask(!0,!0,!0,!0),t||e.clearBufferfv(e.COLOR,0,[0,0,0,0]);e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight)},compose(t,r,a,o,s,l){let u=c();if(!u||n.length===0&&!s)return;let[d,f]=n;e.useProgram(u),d&&(e.activeTexture(ea(e,cs)),e.bindTexture(e.TEXTURE_2D,d.texture)),f&&(e.activeTexture(ea(e,ls)),e.bindTexture(e.TEXTURE_2D,f.texture)),s&&(e.activeTexture(ea(e,us)),e.bindTexture(e.TEXTURE_2D,s.texture)),e.activeTexture(e.TEXTURE0);let p=f??d;e.uniform4f(i.uShadowLowScale??null,d?1/(d.scale*d.width):0,d?1/(d.scale*d.height):0,p?1/(p.scale*p.width):0,p?1/(p.scale*p.height):0),e.uniform2f(i.uShadowLowUse??null,f?2:+!!d,+!!t),e.uniform4f(i.uHairUse??null,+!!s,s?.strength??0,s?.tauScale??1,s?.margin??0),e.uniform4f(i.uHairMap??null,s?1/(s.scale*s.width):0,s?1/(s.scale*s.height):0,s?(s.margin-(s.shift?.[0]??0))/s.width:0,s?(s.margin-(s.shift?.[1]??0))/s.height:0),e.uniform3f(i.uCloth??null,r[0],r[1],r[2]),e.uniform4f(i.uShadowColor??null,a[0],a[1],a[2],a[3]),e.enable(e.SCISSOR_TEST),l?e.scissor(l[0],l[1],l[2],l[3]):e.scissor(0,0,e.drawingBufferWidth,e.drawingBufferHeight),o||e.drawArrays(e.TRIANGLES,0,3),d&&(e.activeTexture(ea(e,cs)),e.bindTexture(e.TEXTURE_2D,null)),f&&(e.activeTexture(ea(e,ls)),e.bindTexture(e.TEXTURE_2D,null)),s&&(e.activeTexture(ea(e,us)),e.bindTexture(e.TEXTURE_2D,null)),e.activeTexture(e.TEXTURE0),e.scissor(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.disable(e.SCISSOR_TEST)}}}function fs(e,t,n){let r=0,i=0;for(let n=0;n<t;n+=1){let t=e[n+1]-e[n];t>=2&&(r+=t-1,i+=2)}let a=r*n*6,o=i*(n-2)*3,s=r*6,c=new Uint32Array(a+o+s),l=0;for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];for(let e=t;e+1<i;e+=1)for(let t=0;t<n;t+=1){let r=t+1===n?0:t+1,i=e*n+t,a=e*n+r,o=(e+1)*n+t,s=(e+1)*n+r;c[l++]=i,c[l++]=o,c[l++]=a,c[l++]=a,c[l++]=o,c[l++]=s}}for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];if(!(i-t<2))for(let e of[t,i-1])for(let t=1;t+1<n;t+=1)c[l++]=e*n,c[l++]=e*n+t,c[l++]=e*n+t+1}for(let n=0;n<t;n+=1){let t=e[n],r=e[n+1];for(let e=t;e+1<r;e+=1){let t=2*e;c[l++]=t,c[l++]=t+1,c[l++]=t+2,c[l++]=t+1,c[l++]=t+3,c[l++]=t+2}}return{index:c,tubeCount:a,capCount:o,shadowCount:s}}function ps(e){if(!(e>.25))return 6;if(e===1/0)return 24;let t=Math.acos(1-.5/e);return t>0?Math.min(24,Math.max(6,Math.ceil(Math.PI/t))):24}var ms=3,hs=1<<20,gs=0,_s=1,vs=2,ys=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function bs(e){return`#version 300 es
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
  float a = texelFetch(uLineE, at(base + ${ms} + k0), 0).r;
  float b = texelFetch(uLineE, at(base + ${ms} + k1), 0).r;
  return a + (b - a) * f;
}

// P316: 点 p の持ち上げの補正 L_p(e_dep) − L_p(e_自分)(線ごとの e のコマだけ。他は 0)。
float liftFix(int p, float eOwn) {
  if (uLiftK < 2 || uPerLine != 1) return 0.0;
  int base = uLiftBase + p * (uLiftK + ${ms});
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
  for (int i = 0; i < ${hs}; i += 1) {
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
  if (uKind == ${vs}) {
    line = t / LINE_TEXELS;
  } else {
    p = uKind == ${gs} ? t / 3 : t;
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
  if (uKind == ${gs}) {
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
  } else if (uKind == ${_s}) {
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
}`}function xs(e,t,n){let r=e.createProgram();if(!r)return null;let i=[];for(let[a,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(a);if(!t)break;e.shaderSource(t,o),e.compileShader(t),i.push(t),e.attachShader(r,t)}i.length===2&&e.linkProgram(r);let a=i.length===2&&e.getProgramParameter(r,e.LINK_STATUS)===!0;for(let t of i)e.deleteShader(t);return a?r:(e.deleteProgram(r),null)}function Ss(e,t,n){if(!e.getExtension(`EXT_color_buffer_float`))return null;let r=xs(e,ys,bs(n));return r?ws(e,r,t,n):null}function Cs(e,t,n){let r=e.getExtension(`EXT_color_buffer_float`)!==null;return Rt(e,{start:()=>r?Ft(e,ys,bs(n),t=>e.linkProgram(t)):null,adopt:r=>ws(e,r,t,n),sync:()=>Ss(e,t,n)})}function ws(e,t,n,r){let i=e.createFramebuffer(),a=e.createVertexArray();if(!i||!a)return e.deleteProgram(t),null;let[o,s,c,l]=$i.hairPrecompute,u=[o,s,c,l].map(t=>ea(e,t)),d=n=>e.getUniformLocation(t,n),f={table:d(`uTable`),points:d(`uPoints`),lineE:d(`uLineE`),kind:d(`uKind`),width:d(`uWidth`),count:d(`uCount`),perLine:d(`uPerLine`),layers:d(`uLayers`),knotBase:d(`uKnotBase`),e:d(`uE`),liftK:d(`uLiftK`),liftBase:d(`uLiftBase`),grid:d(`uGrid`),shadowShift:d(`uShadowShift`)},p=t=>{e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(t,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)},m=new WeakSet;return{createSet:(t,r,i,a,o,s)=>{if(r<2||r>32)throw Error(`stretchPlay: 層の数 ${r}`);if(t.length!==r*o)throw Error(`stretchPlay: 節の数 ${t.length} ≠ 層 ${r} × 線 ${o}`);let c=()=>{let t=e.createTexture();if(!t)throw Error(`stretchPlay: texture を作れない`);return t},l=c(),d=c(),f=c(),m=c();e.activeTexture(u[0]);for(let[t,a]of[[l,i.points],[d,i.shadow],[f,i.lines]])e.bindTexture(e.TEXTURE_2D_ARRAY,t),p(e.TEXTURE_2D_ARRAY),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA32F,n,a,r);e.bindTexture(e.TEXTURE_2D_ARRAY,null);let h=Math.max(1,Math.ceil(o/n)),g=Math.max(1,Math.ceil(t.length/n)),_=s&&s.grid.length>=2&&s.grid.length<=16&&s.depL.length===a&&s.depR.length===a&&s.weight.length===a&&s.lift.length===a*s.grid.length?s.grid.length:0,v=_>0?Math.ceil(a*(_+ms)/n):0,y=new Float32Array(n*(h+g+v));y.set(t,h*n);let b=(h+g)*n;if(s&&_>0)for(let e=0;e<a;e+=1){let t=b+e*(_+ms);y[t]=s.depL[e],y[t+1]=s.depR[e],y[t+2]=s.weight[e];for(let n=0;n<_;n+=1)y[t+ms+n]=s.lift[e*_+n]}e.bindTexture(e.TEXTURE_2D,m),p(e.TEXTURE_2D),e.texImage2D(e.TEXTURE_2D,0,e.R32F,n,h+g+v,0,e.RED,e.FLOAT,y),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0);let x=new Float32Array(16);return s&&_>0&&x.set(s.grid),{layers:r,pointCount:a,lineCount:o,rows:i,pointTable:l,shadowTable:d,lineTable:f,lineE:m,eRows:h,liftBase:b,liftK:_,liftGrid:x,shadowShift:s&&_>0?s.shadowShift:[0,0]}},createEmptySet:(t,r,i,a)=>{if(t<2||t>32)throw Error(`stretchPlay: 層の数 ${t}`);let o=()=>{let t=e.createTexture();if(!t)throw Error(`stretchPlay: texture を作れない`);return t},s=o(),c=o(),l=o(),d=o();e.activeTexture(u[0]);for(let[i,a]of[[s,r.points],[c,r.shadow],[l,r.lines]])e.bindTexture(e.TEXTURE_2D_ARRAY,i),p(e.TEXTURE_2D_ARRAY),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA32F,n,a,t);e.bindTexture(e.TEXTURE_2D_ARRAY,null);let f=Math.max(1,Math.ceil(a/n)),m=Math.max(1,Math.ceil(t*a/n));return e.bindTexture(e.TEXTURE_2D,d),p(e.TEXTURE_2D),e.texImage2D(e.TEXTURE_2D,0,e.R32F,n,f+m,0,e.RED,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),{layers:t,pointCount:i,lineCount:a,rows:r,pointTable:s,shadowTable:c,lineTable:l,lineE:d,eRows:f,liftBase:0,liftK:0,liftGrid:new Float32Array(16),shadowShift:[0,0]}},textures:e=>{let t=e;return{points:t.pointTable,shadow:t.shadowTable,lines:t.lineTable,lineE:t.lineE,eRows:t.eRows}},uploadRows:(t,r,i,a,o,s)=>{let c=t,l=r===`points`?c.pointTable:r===`shadow`?c.shadowTable:c.lineTable;e.activeTexture(u[0]),e.bindTexture(e.TEXTURE_2D_ARRAY,l),e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,a,i,n,o,1,e.RGBA,e.FLOAT,s,a*n*4),e.bindTexture(e.TEXTURE_2D_ARRAY,null),e.activeTexture(e.TEXTURE0)},deleteSet:t=>{let n=t;for(let t of[n.pointTable,n.shadowTable,n.lineTable,n.lineE])e.deleteTexture(t)},interpolate:(d,p,h,g)=>{let _=d,{pointTable:v,shadowTable:y,lineTable:b,lineE:x,pointCount:S,lineCount:C}=_,w=h!==void 0&&h.length===C;if(w){e.activeTexture(u[3]),e.bindTexture(e.TEXTURE_2D,x);let t=Math.floor(C/n),r=C-t*n;t>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,n,t,e.RED,e.FLOAT,h,0),r>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,t,r,1,e.RED,e.FLOAT,h,t*n)}e.activeTexture(u[0]),e.bindTexture(e.TEXTURE_2D_ARRAY,v),e.activeTexture(u[1]),e.bindTexture(e.TEXTURE_2D_ARRAY,y),e.activeTexture(u[2]),e.bindTexture(e.TEXTURE_2D_ARRAY,b),e.activeTexture(u[3]),e.bindTexture(e.TEXTURE_2D,x),e.activeTexture(e.TEXTURE0),e.useProgram(t),e.uniform1i(f.layers,_.layers),e.uniform1i(f.knotBase,_.eRows*n),e.uniform1i(f.width,n),e.uniform1i(f.points,o),e.uniform1i(f.lineE,l),e.uniform1f(f.e,p),e.uniform1i(f.perLine,+!!w),e.uniform1i(f.liftK,_.liftK),e.uniform1i(f.liftBase,_.liftBase),e.uniform1fv(f.grid,_.liftGrid),e.uniform2f(f.shadowShift,_.shadowShift[0],_.shadowShift[1]),e.bindVertexArray(a),e.bindFramebuffer(e.FRAMEBUFFER,i),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0);let T=[[gs,o,g.points,g.pointRows,S*3],[_s,s,g.shadow,g.shadowRows,S],[vs,c,g.lines,g.lineRows,C*r]];for(let[t,r,i,a,o]of T){if(e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),!m.has(i)){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error(`stretchPlay: framebuffer が COMPLETE でない`);m.add(i)}e.viewport(0,0,n,a),e.uniform1i(f.kind,t),e.uniform1i(f.table,r),e.uniform1i(f.count,o),e.drawArrays(e.TRIANGLES,0,3)}e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.bindVertexArray(null);for(let t=0;t<3;t+=1)e.activeTexture(u[t]),e.bindTexture(e.TEXTURE_2D_ARRAY,null);e.activeTexture(u[3]),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)}}}function Ts(e,t){let n=Math.min(1,Math.max(0,e));return(4*n*(1-n))**t}function Es(e,t){let{H:n,p:r,n:i}=t;return Array.from({length:i},(t,a)=>{let o=a/(i-1);return{x:e.a.x+(e.b.x-e.a.x)*o,y:e.a.y+(e.b.y-e.a.y)*o,z:a===0||a===i-1?0:n*Ts(o,r)}})}function Ds(e,t,n){return Math.min(t,n*e)}var Os=64,ks=256,As=4,js=16,Ms=Math.sin(Math.PI/18),Ns=new Float64Array(Os),Ps=new Float64Array(Os);function Fs(){let e=Os/2;for(let t=0;t<e;t++){let e=Math.cos(Math.PI*(t+.75)/64.5),n=0;for(;;){let t=1,r=e;for(let n=2;n<=Os;n++){let i=((2*n-1)*e*r-(n-1)*t)/n;t=r,r=i}n=Os*(e*r-t)/(e*e-1);let i=e-r/n;if(i===e||Math.abs(i-e)<=2e-16){e=i;break}e=i}let r=1/((1-e*e)*n*n);Ns[t]=(1-e)*.5,Ns[63-t]=(1+e)*.5,Ps[t]=r,Ps[63-t]=r}}Fs();function Is(e,t,n){let r=1,i=0,a=1/t;for(let n=0;n<Os;n++){let o=Ns[n],s=.5*o**+a,c=4*s*(1-s),l=4*t*(1-2*s)*c**(t-1),u=.5*a*o**(a-1),d=Math.hypot(1,e*l),f=2*Ps[n]*u;r+=f*(d-1),i+=f*(e*l*l/d)}return n&&(n.quad+=Os),[r,i]}var Ls=new Map;function Rs(e){let t=Ls.get(e);if(t)return t;let n=new Float64Array(ks),r=new Float64Array(ks);for(let t=0;t<ks;t++){let i=t/255;n[t]=As*i*i,r[t]=Is(n[t],e)[0]}let i={p:e,r:n,length:r};return Ls.set(e,i),i}var zs=Ns,Bs=Ps,Vs=Ms;function Hs(e){return Rs(e).length}function Us(e,t){if(t>=e.length[255])return Math.max(e.r[255],t*.5);let n=0,r=255;for(;r-n>1;){let i=n+r>>>1;e.length[i]<t?n=i:r=i}let i=(t-e.length[n])/(e.length[r]-e.length[n]);return e.r[n]+(e.r[r]-e.r[n])*i}function Ws(e,t,n,r){let i=e.b.x-e.a.x,a=e.b.y-e.a.y,o=Math.hypot(i,a);if(!(o>0))return t.H;let s=t.H/o,c=(t.L0===void 0?Is(s,r,t.work)[0]:t.L0/o)*(1+n),l=Us(Rs(r),c),u=t.L0===void 0?1:2;for(let e=0;e<Math.min(u,js);e++){let[e,n]=Is(l,r,t.work);t.work&&(t.work.newton+=1);let i=l-(e-c)/n;if(!Number.isFinite(i)||i<s)break;l=i}return l*o}function Gs(e,t,n){let r=t.eRef>0?Math.min(1,e/t.eRef):1,i=Math.min(1,Math.abs(n)/Ms),a=Math.min(p,t.phiMax)*r*i,o=t.tau===void 0?0:t.tau;return o===0?Math.min(p,a):Math.min(p,Math.max(0,a+o))}function Ks(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=t.tau===void 0?0:t.tau;if(n===0&&r===0)return Es(e,{H:t.H,p:t.p,n:t.n});let i=Number.isFinite(t.p)&&t.p>0?t.p:1,a=Ws(e,t,n,i),o=e.b.x-e.a.x,s=e.b.y-e.a.y,c=Math.hypot(o,s);if(!(c>0))return Es(e,{H:a,p:i,n:t.n});let l=o/c,u=-(s/c),d=l;d<0&&(u=-u,d=-d);let f=Gs(n,t,d),p=Math.sin(f),m=Math.cos(f),h=t.n-1,g=Array(t.n);for(let n=0;n<t.n;n++)if(n===0)g[n]={x:e.a.x,y:e.a.y,z:0};else if(n===t.n-1)g[n]={x:e.b.x,y:e.b.y,z:0};else{let t=n/h,r=a*Ts(t,i),c=r*p;g[n]={x:e.a.x+o*t+u*c,y:e.a.y+s*t+d*c,z:r*m}}return g}function qs(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=t.tau===void 0?0:t.tau,o=Number.isFinite(t.p)&&t.p>0?t.p:1,s=i===0&&a===0?t.H:Ws(e,t,i,o),c=e.b.x-e.a.x,l=e.b.y-e.a.y,u=Math.hypot(c,l),d=0,f=0,p=0,m=1;if((i>0||a!==0)&&u>0){d=-(l/u),f=c/u,f<0&&(d=-d,f=-f);let e=Gs(i,t,f);p=Math.sin(e),m=Math.cos(e)}let h=t.n-1;for(let i=0;i<t.n;i++){let a=r+i*3;if(i===0)n[a]=e.a.x,n[a+1]=e.a.y,n[a+2]=0;else if(i===t.n-1)n[a]=e.b.x,n[a+1]=e.b.y,n[a+2]=0;else{let t=i/h,r=s*Ts(t,o),u=r*p;n[a]=e.a.x+c*t+d*u,n[a+1]=e.a.y+l*t+f*u,n[a+2]=r*m}}}var Js=e=>{let t=String(e);return/[.eE]/.test(t)?t:`${t}.0`},Ys=`
const float STRETCH_MAX_F = ${Js(2)};
const float TWIST_MAX_F = ${Js(f)};
const float GX[8] = float[8](${[.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499].map(Js).join(`, `)});
const float GW[8] = float[8](${[.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096].map(Js).join(`, `)});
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

`,Xs=`${Ys}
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
    float keep = 1.0 - abs(theta) / ${Js(L)};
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
  float side = clamp(L.sigma / ${Js(R)}, -1.0, 1.0);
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
  float thetaStep = thetaMax == 0.0 ? 0.0 : 2.0 * thetaMax / ${Js(30)};
  float betaStep = 1.5707963267948966 / ${Js(6)};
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
        float t = float(ti) / ${Js(32)};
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
    float t = float(ti) / ${Js(32)};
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
  float pad = cMax == 0.0 ? 0.0 : ${Js(I)} * max(1.0, target);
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
`,Zs=`
const float PHI_LIMIT_F = ${Js(p)};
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
`,Qs=`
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
`,$s=`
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
`,ec=64,tc=`
#define AN ${zs.length}
#define AT 256
const float AX[AN] = float[AN](${Array.from(zs).map(Js).join(`, `)});
const float AW[AN] = float[AN](${Array.from(Bs).map(Js).join(`, `)});
uniform vec4 uArchTable[${ec}];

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
  return ${Js(4)} * t * t;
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
  float verticalFraction = min(1.0, abs(ny) / ${Js(Vs)});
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
`,nc=ec;function rc(e){return e===`wire`?Xs:`${Ys}${Zs}${e===`bezier`?Qs:e===`catenary`?$s:tc}`}var ic=.1,ac=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function oc(e,t){return`#version 300 es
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
`}var sc=(e,t)=>`${e}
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
}`,cc=`
uniform highp sampler2D uBoxes;
uniform highp sampler2D uBoxZ;
vec4 boxOf(int line) {
  return texelFetch(uBoxes, texAt(line), 0);
}
float maxZOf(int line) {
  return texelFetch(uBoxZ, texAt(line), 0).x;
}
`,lc=`
#define KMAX 32
float knotMid(float a, float b) {
  return a <= 0.0 ? b / 4.0 : (a + b) / 2.0;
}
`,uc=e=>`${e}
${lc}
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
}`,dc=(e,t)=>`${e}
${t}
${cc}
${lc}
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
}`,fc=e=>`${e}
${lc}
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
    if (er[i] > ${ic.toFixed(1)}) candidates += 1;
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
    if (er[t] > ${ic.toFixed(1)} && m == candidates) {
      chosen = true;
    } else if (er[t] > ${ic.toFixed(1)}) {
      int rank = 0;
      for (int i = 0; i < KMAX; i += 1) {
        if (er[i] > ${ic.toFixed(1)} && (er[i] > er[t] || (er[i] == er[t] && i < t))) rank += 1;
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
}`,pc=e=>`${e}
${lc}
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
}`,mc=(e,t)=>`${e}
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
}`,hc=(e,t)=>`${e}
${t}
${cc}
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
}`,gc=(e,t)=>`${e}
${t}
${cc}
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
}`,_c=e=>`${e}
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
}`,vc=(e,t)=>`${e}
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
}`,yc=e=>`${e}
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
}`,bc=(e,t)=>`${e}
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
}`,xc=(e,t)=>`${e}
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
}`,Sc=e=>`${e}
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
}`,Cc=e=>`${e}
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
}`,wc=e=>`${e}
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
}`,Tc=(e,t)=>`${e}
uniform highp sampler2D uPerm;
uniform int uRow0;
out vec4 outValue;
void main() {
  int i = ((int(gl_FragCoord.y) - uRow0) << ${t}) + int(gl_FragCoord.x);
  outValue = i >= 0 && i < uCount ? texelFetch(uPerm, texAt(i), 0) : vec4(0.0);
}`,Ec=(e,t)=>`${e}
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
}`,Dc=e=>`${e}
uniform highp sampler2D uSrc;
out vec4 outValue;
void main() {
  int i = texelIndex();
  outValue = i < uCount ? texelFetch(uSrc, texAt(i), 0) : vec4(0.0);
}`,Oc=[`bound`,`knotErr`,`solve`,`shape`,`probe`];function kc(e,t){let n=e.createProgram();if(!n)return null;let r=[];for(let[i,a]of[[e.VERTEX_SHADER,ac],[e.FRAGMENT_SHADER,t]]){let t=e.createShader(i);if(!t)break;e.shaderSource(t,a),e.compileShader(t),r.push(t),e.attachShader(n,t)}if(r.length!==2){for(let t of r)e.deleteShader(t);return e.deleteProgram(n),null}return e.linkProgram(n),{program:n,shaders:r}}function Ac(e,t){let{program:n,shaders:r}=t,i=e.getProgramParameter(n,e.LINK_STATUS)===!0;if(!i){let t=e.getShaderInfoLog(r[1])??e.getProgramInfoLog(n);console.error(`stretchGpu: shader の compile に失敗`,t)}for(let t of r)e.deleteShader(t);if(!i)return e.deleteProgram(n),null;let a=new Map;return{program:n,loc:t=>(a.has(t)||a.set(t,e.getUniformLocation(n,t)),a.get(t)??null)}}function jc(e,t,n){if(!e.getExtension(`EXT_color_buffer_float`)||e.getParameter(e.MAX_DRAW_BUFFERS)<8||e.getParameter(e.MAX_COLOR_ATTACHMENTS)<8)return null;let r=Math.log2(t);if(!Number.isInteger(r))return null;let i=oc(t-1,r),a=e=>{let t=rc(e);return{bound:sc(i,t),knotErr:dc(i,t),solve:mc(i,t),shape:hc(i,t),probe:gc(i,t)}},o={knotInit:uc(i),knotSplit:fc(i),knotFinal:pc(i),pack:_c(i),baseLines:vc(i,n),shadow:yc(i),zpack:bc(i,r),tops:xc(i,r),reduce:Sc(i),keys:Cc(i),sort:wc(i),copy:Tc(i,r),knotWrite:Ec(i,r),copyInput:Dc(i)},s=e.getExtension(`KHR_parallel_shader_compile`)!==null||Dt(e),c=new Map,l=!1,u=()=>{if(!l){l=!0;for(let t of Object.keys(o))c.set(t,kc(e,o[t]))}},d=new Map,f=new Set,p=t=>{if(u(),f.has(t))return;f.add(t);let n=a(t);for(let r of Oc)c.set(`${r}:${t}`,kc(e,n[r]))},m=t=>{let n=c.get(t);c.delete(t),d.set(t,n?Ac(e,n):null)},h=(e,t)=>!e.includes(`:`)||e.endsWith(`:${t}`),g=t=>{p(t);let n=!1;for(let[r,i]of[...c])h(r,t)&&(i&&s&&!Pt(e,i.program)?n=!0:m(r));return!n},_=`wire`,v=e=>{u();let t=Oc.includes(e)?`${e}:${_}`:e;t!==e&&p(_),c.has(t)&&m(t);let n=d.get(t);if(!n)throw Error(`stretchGpu: program ${t} を作れない`);return n},y=e.createFramebuffer(),b=e.createVertexArray();if(!y||!b)return null;let x=[...$i.edgeStats,...$i.hairPrecompute],S=x.map(t=>ea(e,t)),C=e=>Math.max(1,Math.ceil(e/t)),w=()=>{let t=e.createTexture();if(!t)throw Error(`stretchGpu: texture を作れない`);return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t},T=(n,r)=>{if(n&&n.rows>=r)return n;let i=n?.texture??w();return e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,t,r,0,e.RGBA,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),{texture:i,rows:r}},E,D,O=0,k={},A=0,j,M=null,N,P=(t,n)=>{n.forEach(([n,r],i)=>{e.activeTexture(S[i]),e.bindTexture(e.TEXTURE_2D,r),e.uniform1i(t.loc(n),x[i])}),e.activeTexture(e.TEXTURE0)},F=t=>{for(let n=0;n<t;n+=1)e.activeTexture(S[n]),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},I=new WeakMap,L=(t,n)=>{if(e.uniform1f(t.loc(`uPhiMax`),n.phiMax),e.uniform1f(t.loc(`uP`),n.p),n.model===`arch`&&n.archTable&&I.get(t)!==n.archTable){if(n.archTable.length!==nc*4)throw Error(`stretchGpu: アーチの長さの表の大きさが違う`);e.uniform4fv(t.loc(`uArchTable`),n.archTable),I.set(t,n.archTable)}e.uniform1f(t.loc(`uERef`),n.eRef),e.uniform1f(t.loc(`uTwist`),n.twist),e.uniform1f(t.loc(`uAlpha`),n.alpha),e.uniform1f(t.loc(`uBeta`),n.beta),e.uniform1f(t.loc(`uSmax`),n.smax),e.uniform1f(t.loc(`uLref`),n.lref),e.uniform1f(t.loc(`uUnit`),n.unit),e.uniform1i(t.loc(`uRatio`),+!!n.ratio)},R=(n,r,i=0,a)=>{e.bindFramebuffer(e.FRAMEBUFFER,y),n.forEach((t,n)=>{`layer`in t?e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,t.texture,0,t.layer):e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.TEXTURE_2D,t,0)}),e.drawBuffers(n.map((t,n)=>e.COLOR_ATTACHMENT0+n)),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0);let o=C(r);if(e.viewport(0,i,t,o),a){let n=Math.floor(a[0]/t),r=Math.ceil(a[1]/t);e.enable(e.SCISSOR_TEST),e.scissor(0,i+n,t,Math.max(1,r-n))}else e.disable(e.SCISSOR_TEST);e.bindVertexArray(b),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.disable(e.SCISSOR_TEST),n.forEach((t,n)=>{`layer`in t?e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,null,0,0):e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.TEXTURE_2D,null,0)}),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight)},z=e=>{let t=k[e];if(!t)throw Error(`stretchGpu: ${e} が無い`);return t.texture},B=(n,r,i)=>{let a=new Float32Array(t*i*4);return e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.readBuffer(e.COLOR_ATTACHMENT0),e.readPixels(0,r,t,i,e.RGBA,e.FLOAT,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),a},V=new Map,H=new Map,ee=()=>{for(let{buffer:t}of V.values())e.deleteBuffer(t);V.clear(),H.clear()},te=(n,r,i,a)=>{let o=V.get(n);o&&e.deleteBuffer(o.buffer),V.delete(n),H.delete(n);let s=e.createBuffer();if(!s)throw Error(`stretchGpu: buffer を作れない`);let c=t*a*4;e.bindBuffer(e.PIXEL_PACK_BUFFER,s),e.bufferData(e.PIXEL_PACK_BUFFER,c*4,e.STREAM_READ),e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.readBuffer(e.COLOR_ATTACHMENT0),e.readPixels(0,i,t,a,e.RGBA,e.FLOAT,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),V.set(n,{buffer:s,floats:c})},U=t=>{let n=H.get(t);if(n)return H.delete(t),n;let r=V.get(t);if(!r)throw Error(`stretchGpu: ${t} の写しを投げていない`);if(M)throw Error(`stretchGpu: ${t} の写しの終わりを見ていない`);let i=new Float32Array(r.floats);return e.bindBuffer(e.PIXEL_PACK_BUFFER,r.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,i),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.deleteBuffer(r.buffer),V.delete(t),i},ne=()=>{let e=V.keys().next();return!e.done&&(H.set(e.value,U(e.value)),!0)},re=(n,r,i)=>{let a=C(i*2);E=T(E,a),e.bindTexture(e.TEXTURE_2D,E.texture);let o=Math.floor(i*2/t),s=i*2-o*t;o>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,t,o,e.RGBA,e.FLOAT,r,0),s>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,o,s,1,e.RGBA,e.FLOAT,r,o*t*4),e.bindTexture(e.TEXTURE_2D,null),D=n,O=i},ie=()=>C(A),ae=0,oe=e=>{if(!Number.isInteger(e.points)||e.points<2)throw Error(`stretchGpu: 糸 1 本の点の数 ${e.points} は 2 以上の整数でない`);return e.points},se=()=>A*ae,W=(t,r)=>{if(!E||O!==t)throw Error(`stretchGpu: 線ごとの入力が無い`);A=t,j=r,ae=oe(r),_=r.model;let i=ie();k.in=T(k.in,C(t*2));for(let e of[`box`,`boxZ`,`sol0`,`sol1`,`sol2`,`keys`,`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`])k[e]=T(k[e],i);for(let e of[`kvA`,`kvB`,`kerr`])k[e]=T(k[e],C(t*32));k.center=T(k.center,C(se())),k.packed=T(k.packed,C(se()*3)),k.lines=T(k.lines,C(t*n));let a=v(`copyInput`);G(a),e.uniform1i(a.loc(`uCount`),t*2),P(a,[[`uSrc`,E.texture]]),R([z(`in`)],t*2),F(1)},G=t=>{e.useProgram(t.program),e.uniform1i(t.loc(`uNP`),ae)},K=e=>{let t=v(e);return G(t),j&&L(t,j),t},ce=(t,n)=>{let r=K(`bound`);e.uniform1i(r.loc(`uCount`),A),P(r,[[`uIn`,z(`in`)]]),R([z(`box`),z(`boxZ`)],A,0,[t,n]),F(1)},le=(t,n,r,i)=>{let a=A*32,o=[n*32,r*32],s=v(`knotInit`);G(s),e.uniform1i(s.loc(`uCount`),a),e.uniform1i(s.loc(`uSplit`),+!!i);let c=new Float32Array(16);c.set(Array.from(t).slice(0,16)),e.uniform1fv(s.loc(`uGrid`),c),e.uniform1i(s.loc(`uK`),Math.min(16,t.length));let l=`kvA`,u=`kvB`;if(R([z(l)],a,0,o),i)for(let t=0;t<32;t+=1){let t=K(`knotErr`);e.uniform1i(t.loc(`uCount`),a),P(t,[[`uIn`,z(`in`)],[`uBoxes`,z(`box`)],[`uBoxZ`,z(`boxZ`)],[`uKv`,z(l)]]),R([z(`kerr`)],a,0,o),F(4);let n=v(`knotSplit`);G(n),e.uniform1i(n.loc(`uCount`),a),P(n,[[`uKv`,z(l)],[`uErr`,z(`kerr`)]]),R([z(u)],a,0,o),F(2),[l,u]=[u,l]}let d=v(`knotFinal`);G(d),e.uniform1i(d.loc(`uCount`),A),P(d,[[`uKv`,z(l)]]),R([`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`].map(z),A,0,[n,r]),F(1)},q=(t,n)=>{let r=K(`solve`);e.uniform1i(r.loc(`uCount`),A),e.uniform1f(r.loc(`uE`),t),e.uniform1i(r.loc(`uKnot`),n),P(r,[[`uIn`,z(`in`)],[`uKnots`,z(`k${Math.max(0,n)>>2}`)]]),R([z(`sol0`),z(`sol1`),z(`sol2`)],A),F(2)},ue=()=>{let t=K(`shape`);e.uniform1i(t.loc(`uCount`),se()),P(t,[[`uIn`,z(`in`)],[`uBoxes`,z(`box`)],[`uBoxZ`,z(`boxZ`)],[`uSol0`,z(`sol0`)],[`uSol1`,z(`sol1`)],[`uSol2`,z(`sol2`)]]),R([z(`center`)],se()),F(6)},de=n=>{let r=v(`reduce`);k.boxes=T(k.boxes,1);for(let i of[0,1]){let a=z(`center`),o=se(),s=0;for(;;){let c=Math.ceil(o/16);if(G(r),e.uniform1i(r.loc(`uSrcCount`),o),e.uniform1i(r.loc(`uMax`),i),P(r,[[`uSrc`,a]]),c>1){let t=`red${i}${s}`;k[t]=T(k[t],C(c)),e.uniform1i(r.loc(`uCount`),c),e.uniform1i(r.loc(`uOutBase`),0),R([z(t)],c),F(1),a=z(t),o=c,s=1-s;continue}let l=2*n+i;e.uniform1i(r.loc(`uCount`),1),e.uniform1i(r.loc(`uOutBase`),l),e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,z(`boxes`),0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.colorMask(!0,!0,!0,!0),e.viewport(0,0,t,1),e.enable(e.SCISSOR_TEST),e.scissor(l,0,1,1),e.bindVertexArray(b),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.disable(e.SCISSOR_TEST),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),F(1);break}}},fe=()=>{let e=1;for(;e<A;)e*=2;return e},J=()=>C(A),pe=(n,r,i)=>{let a=v(`keys`);G(a),e.uniform1i(a.loc(`uCount`),A),e.uniform3f(a.loc(`uViewRow`),i[2],i[6],i[10]),P(a,[[`uCenter`,z(`center`)]]),R([z(`keys`)],A),F(1);let o=fe();k.permA=T(k.permA,C(o)),k.permB=T(k.permB,C(o));let s=v(`sort`);G(s),e.uniform1i(s.loc(`uCount`),o),e.uniform1i(s.loc(`uLines`),A),e.uniform1i(s.loc(`uInit`),1),R([z(`permA`)],o),e.uniform1i(s.loc(`uInit`),0);let c=`permA`,l=`permB`;for(let t=2;t<=o;t*=2)for(let n=t/2;n>=1;n/=2)G(s),e.uniform1i(s.loc(`uStage`),t),e.uniform1i(s.loc(`uStep`),n),P(s,[[`uPerm`,z(c)],[`uKeys`,z(`keys`)],[`uIn`,z(`in`)]]),R([z(l)],o),F(3),[c,l]=[l,c];let u=J();k.orders=T(k.orders,u*r);let d=v(`copy`);G(d),e.uniform1i(d.loc(`uCount`),A),e.uniform1i(d.loc(`uRow0`),n*u),P(d,[[`uPerm`,z(c)]]),e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,z(`orders`),0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SCISSOR_TEST),e.viewport(0,n*u,t,u),e.bindVertexArray(b),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),F(1)},Y=()=>C(Math.ceil(se()/4));return{setInputs:re,inputsOwner:()=>D,programsReady:g,warm:p,begin:W,bound:ce,knots:le,solve:q,shape:ue,reduceBox:de,sort:pe,pack:(t,r,i,a,o)=>{let s=v(`pack`);G(s),e.uniform1i(s.loc(`uCount`),se()*3),P(s,[[`uCenter`,z(`center`)]]),R([z(`packed`)],se()*3),F(1);let c=v(`baseLines`);G(c),e.uniform1i(c.loc(`uCount`),A*n),e.uniform1f(c.loc(`uTuck`),t),P(c,[[`uPacked`,z(`packed`)]]),R([z(`lines`)],A*n),F(1);let l=v(`shadow`);G(l),e.uniform1i(l.loc(`uCount`),se()),e.uniform2f(l.loc(`uLightDir`),r.x,r.y),e.uniform1f(l.loc(`uTanElevation`),r.tanElevation),P(l,[[`uCenter`,z(`center`)]]),R([{texture:i.texture,layer:i.layer}],se()),F(1);let u=Y(),d=ie();k.z=T(k.z,u*o),k.tops=T(k.tops,d*o);let f=v(`zpack`);G(f),e.uniform1i(f.loc(`uCount`),Math.ceil(se()/4)),e.uniform1i(f.loc(`uPoints`),se()),e.uniform1i(f.loc(`uRow0`),a*u),P(f,[[`uCenter`,z(`center`)]]),R([z(`z`)],Math.ceil(se()/4),a*u),F(1);let p=v(`tops`);G(p),e.uniform1i(p.loc(`uCount`),A),e.uniform1i(p.loc(`uRow0`),a*d),P(p,[[`uCenter`,z(`center`)]]),R([z(`tops`)],A,a*d),F(1)},basePoints:()=>z(`packed`),baseLines:()=>z(`lines`),writeKnots:(t,n,r)=>{let i=v(`knotWrite`);G(i);let a=A*r;e.uniform1i(i.loc(`uCount`),a),e.uniform1i(i.loc(`uRow0`),n),e.uniform1i(i.loc(`uLayers`),r),P(i,[`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`].map((e,t)=>[`uKnot${t}`,z(e)])),R([t],a,n),F(8)},fence:()=>{M&&e.deleteSync(M),M=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()},fenceDone:()=>{if(!M)return!0;let t=e.getSyncParameter(M,e.SYNC_STATUS)===e.SIGNALED;return t&&(e.deleteSync(M),M=null),t},pullNext:ne,stageBoxes:()=>te(`boxes`,z(`boxes`),0,1),stageKnots:()=>{let e=ie();for(let t=0;t<8;t+=1)te(`k${t}`,z(`k${t}`),0,e)},stageOrders:e=>te(`orders`,z(`orders`),0,J()*e),stageZ:e=>{te(`z`,z(`z`),0,Y()*e),te(`tops`,z(`tops`),0,ie()*e)},readBoxes:e=>{let t=U(`boxes`),n=new Float32Array(6*e);for(let r=0;r<e;r+=1)for(let e=0;e<3;e+=1)n[6*r+e]=t[2*r*4+e],n[6*r+3+e]=t[(2*r+1)*4+e];return n},readKnots:()=>{let e=new Float32Array(A*32);for(let t=0;t<8;t+=1){let n=U(`k${t}`);for(let r=0;r<A;r+=1)for(let i=0;i<4;i+=1)e[r*32+4*t+i]=n[r*4+i]}return e},readOrders:e=>{let n=J(),r=U(`orders`),i=[];for(let a=0;a<e;a+=1){let e=new Int32Array(A),o=a*n*t;for(let t=0;t<A;t+=1)e[t]=Math.round(r[(o+t)*4]);i.push(e)}return i},readZ:e=>{let n=Y(),r=ie(),i=se(),a=U(`z`),o=new Float32Array(i*e);for(let r=0;r<e;r+=1)o.set(a.subarray(r*n*t*4,r*n*t*4+i),r*i);let s=U(`tops`),c=new Float32Array(A*e);for(let n=0;n<e;n+=1){let e=n*r*t;for(let t=0;t<A;t+=1)c[n*A+t]=s[(e+t)*4]}return{z:o,tops:c}},takeOrders:()=>{let e=z(`orders`);return k.orders=void 0,e},orderRows:J,probe:(n,r,i,a)=>{if(!E||O!==a)throw Error(`stretchGpu: 線ごとの入力が無い`);let o={count:A,wire:j,points:ae,model:_,in:k.in,box:k.box,boxZ:k.boxZ};A=a,j=i,ae=oe(i),_=i.model,k.in=T(k.probeIn,C(a*2)),k.box=T(k.probeBox,ie()),k.boxZ=T(k.probeBoxZ,ie());try{let i=v(`copyInput`);G(i),e.uniform1i(i.loc(`uCount`),a*2),P(i,[[`uSrc`,E.texture]]),R([z(`in`)],a*2),F(1),ce(0,a);let o=n.length;N=T(N,C(o));let s=new Float32Array(t*C(o)*4);n.forEach((e,t)=>{s[t*4]=e,s[t*4+1]=r[t]}),e.bindTexture(e.TEXTURE_2D,N.texture),e.texSubImage2D(e.TEXTURE_2D,0,0,0,t,C(o),e.RGBA,e.FLOAT,s),e.bindTexture(e.TEXTURE_2D,null);let c=o*ae;k.probeOut=T(k.probeOut,C(c));let l=K(`probe`);e.uniform1i(l.loc(`uCount`),c),P(l,[[`uIn`,z(`in`)],[`uBoxes`,z(`box`)],[`uBoxZ`,z(`boxZ`)],[`uProbe`,N.texture]]),R([z(`probeOut`)],c),F(4);let u=B(z(`probeOut`),0,C(c)),d=new Float32Array(c*3);for(let e=0;e<c;e+=1)for(let t=0;t<3;t+=1)d[e*3+t]=u[e*4+t];return d}finally{k.probeIn=k.in,k.probeBox=k.box,k.probeBoxZ=k.boxZ,k.in=o.in,k.box=o.box,k.boxZ=o.boxZ,A=o.count,j=o.wire,ae=o.points,_=o.model}},end:()=>{for(let t of Object.keys(k)){if(t===`orders`)continue;let n=k[t];n&&e.deleteTexture(n.texture),k[t]=void 0}M&&=(e.deleteSync(M),null),ee()}}}var Mc=.7,Nc=.75,Pc=1.5,Fc=.1,Ic=Math.SQRT1_2;function Lc(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:0}var Rc=5,zc=1e6,Bc=4294967295,Vc=1024,{mask:Hc,shift:Uc}=Jn(Vc),Wc=4,Gc=1.5,Kc=e=>Number.isInteger(e)?`${e}.0`:String(e),qc=`
bool needleGateOfLine(int line, int k, vec3 c, float reach, out vec4 plane) {
  plane = vec4(0.0);
  if (!(reach > 0.0)) return false;
  int lt = ${Rc} * line + 2;
  vec4 info = texelFetch(uLines, ivec2(lt & ${Hc}, lt >> ${Uc}), 0);
  if (!(info.w > 0.5) || !(info.x > 0.0)) return false;
  int pt = lt + 1 + k;
  plane = texelFetch(uLines, ivec2(pt & ${Hc}, pt >> ${Uc}), 0);
  if (!(dot(plane.zw, plane.zw) > 0.5)) return false;
  vec2 rel = c.xy - plane.xy;
  float h = -dot(rel, plane.zw);
  return h < reach && h > -2.0 * reach && abs(rel.x * plane.w - rel.y * plane.z) < 2.0 * reach;
}

// 点の実効の半径 r からの門の届き(管・帯・ガラスで同じ)。
float needleReach(float r) {
  return r * ${Kc(1.0001)};
}

// 世界の点が面の外(端の外の向き)へ出た量(> 0 なら針の点の外)。
float beyondFace(vec4 plane, vec3 world) {
  return dot(world.xy - plane.xy, plane.zw);
}
`,Jc=0,Yc=1,Xc=2,Zc=3,Qc=4,$c=5,el=7,tl=`
vec4 fetchPoint(int texel) {
  return texelFetch(uPoints, ivec2(texel & ${Hc}, texel >> ${Uc}), 0);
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
  int lt = ${Rc} * tuckLineOf(q) + 2;
  vec4 lineEnds = texelFetch(uLines, ivec2(lt & ${Hc}, lt >> ${Uc}), 0);
  float total = lineEnds.z - lineEnds.y >= 1.5 ? lineEnds.x : 0.0;
  float back = total - arc;
  return arc <= back ? vec3(arc, 1.0, total) : vec3(back, -1.0, total);
}

// P212・P239: 潜りの区間の長さ tuckSpan と量 tuckDrop(1 か所の GLSL。毛の値の GLSL と共有)。
${ii}
// P212: 潜りの区間の接線の傾きの sin(|drop′| = r·p(1 − s)^(p−1)·6t(1 − t) / span)。frames.ts の tuckSine と同じ式。
float tuckSine(float d, float r, float len) {
  if (!(len > 0.0) || !(r > 0.0) || !(d < len)) return 0.0;
  float t = max(d, 0.0) / len;
  float slope = r * ${Kc(4)} * pow(1.0 - t * t * (3.0 - 2.0 * t), ${Kc(3)}) * 6.0 * t * (1.0 - t) / len;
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
      int lt = ${Rc} * tuckLineOf(q) + 2;
      if (texelFetch(uLines, ivec2(lt & ${Hc}, lt >> ${Uc}), 0).x > 0.0) mq = mq < 0.0 ? -1.0 : 1.0;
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
`,nl=`#version 300 es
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

${tl}
// P289: strip の頂点の番号(点 = v / 2、側 = v % 2)。uRemapP > 0 なら頂点の番号 id は三角形の列の番号。
int stripVertex(int id) {
  if (uRemapP <= 0) return id;
  int tri = id / 3;
  int c = id - tri * 3;
  int per = 2 * uRemapP - 2;
  int j = tri / per;
  int local = tri - j * per + c;
  int line = int(texelFetch(uOrderTex, ivec2(j & ${Hc}, (j >> ${Uc}) + uOrderRow0), 0).r + 0.5);
  return 2 * (line * uRemapP + (local >> 1)) + (local & 1);
}

// P125・P234: 影の帯の式(光源の像の半幅・半影の箱の半幅・帯の半幅と曲がりの内側の抑え)。src/render/shadowBand.ts の
// SHADOW_BAND_GLSL をそのまま埋める(毛の影の VS と 1 か所の式)。
${jn}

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
${qc}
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
  if (uMode == ${Yc}) {
    int k = gl_VertexID;
    vec2 corner = vec2((k == 0 || k == 2) ? -1.0 : 1.0, k < 2 ? -1.0 : 1.0);
    gl_Position = clipOf(vec3(uPlane.xy + corner * uPlane.z, 0.0));
    return;
  }
  if (uMode == ${Xc} || uMode == ${el}) {
    int sv = stripVertex(gl_VertexID);
    int p = sv >> 1;
    float side = (sv & 1) == 0 ? 1.0 : -1.0;
    vec4 s = texelFetch(uShadowPoints, ivec2(p & ${Hc}, p >> ${Uc}), 0);
    float r = effectiveRadius(vec3(s.xy, 0.0));
    float shadowZ = fetchPoint(p * 3).z;
    // P125・P130: 帯の前後の点(線の端では自分。CPU の packShadow の法線と、集光の縁の均しと同じ選び)。
    float shadowMark = fetchPoint(p * 3 + 2).w;
    int shadowPrev = shadowMark < 0.0 ? p : p - 1;
    int shadowNext = shadowMark > 0.0 ? p : p + 1;
    vec2 shadowA = texelFetch(uShadowPoints, ivec2(shadowPrev & ${Hc}, shadowPrev >> ${Uc}), 0).xy;
    vec2 shadowC = texelFetch(uShadowPoints, ivec2(shadowNext & ${Hc}, shadowNext >> ${Uc}), 0).xy;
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
  if (uMode == ${$c}) {
    // P87: 画面いっぱいの三角形(影の被覆の最大で、影の色を 1 度だけ混ぜる)。
    int k = gl_VertexID;
    gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
    return;
  }
  bool ribbon = uMode == ${Qc};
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
      // P220(issue #429): 線の端の点の帯の 2 頂点を、軸の外向きに画面で ${Kc(Pc)} px 延ばす(断片が生まれるのは画素の中心が
      // strip の内の画素だけなので、端の面が画素の中を通る画素にも断片を作る。延ばした分は FS の端の面の被覆が 0 にする)。
      // 交点の判定・端の面(vSegment・vEndFace)は延ばす前のまま。延ばす向きは軸の画面の写しの長さで割り、画面で一定の幅にする。
      vec2 alongScreen = screenOf(world + t / px) - screenOf(world);
      float alongPx = length(alongScreen);
      world += outward * (${Kc(Pc)} / max(alongPx, ${Kc(Fc)})) * (t / px);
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
  vNormal = uMode == ${Zc} ? outward * t : n;
  vWorld = world;
  vHeight = world.z;
}`,rl=`  float plyWave = 0.5 + 0.5 * sin(6.28318530718 * (vArc / max(uPly.y, 1e-6) + uPly.w * acrossN));
  float ply = 1.0 - uPly.x * uPly.z * plyWave;
  outColor = vec4(shadeThread(N, T, V, ply) * alpha, alpha);`,il={wave:0,notch:1,scallop:2},al=`// P110: 溝の凹凸: (溝の深さ plyGain, 溝の形 0 なだらか・1 切れ込み・2 丸い膨らみ, 切れ込みの幅, 未使用)。
uniform vec4 uPlyNormal;
// P208: 継ぎ目からの位置 t ≤ x(1 周 = 1)のうち、周の中の区間 [start, start + width) に入る長さ(x について単調・連続)。
// 区間 [a, b] に入る長さは plyRun(b, …) − plyRun(a, …)。
float plyRun(float x, float start, float width) {
  return floor(x) * width + clamp(fract(x) - start, 0.0, width);
}
`,ol=`0.001`,sl=`  float plyStep = 6.28318530718 * (fwidth(vArc) / max(uPly.y, 1e-6) + abs(uPly.w) * fwidth(vAcrossPx) / max(vRadiusPx, 1e-6));
`,cl=`2.0`,ll=`  float plyPhase = 6.28318530718 * (vArc / max(uPly.y, 1e-6) + uPly.w * acrossN);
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
    float plyHalfU = 0.5 * max(plyStep, ${ol}) / 6.28318530718;
    float plyU0 = fract(plyPhase / 6.28318530718 - 0.25);
    float plyA = plyU0 - plyHalfU;
    float plyB = plyU0 + plyHalfU;
    float plyUp = clamp((plyRun(plyB, 0.0, plyWidth) - plyRun(plyA, 0.0, plyWidth)) / (2.0 * plyHalfU), 0.0, 1.0);
    float plyDown = clamp((plyRun(plyB, 1.0 - plyWidth, plyWidth) - plyRun(plyA, 1.0 - plyWidth, plyWidth)) / (2.0 * plyHalfU), 0.0, 1.0 - plyUp);
    float plyFlat = 1.0 - plyUp - plyDown;
    float plyTilt = clamp(plyAmp * plyRise, -${cl}, ${cl});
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
  float plyTilt = clamp(plyAmp * plySlopeH, -${cl}, ${cl});
  N = normalize(N - plyTilt * grooveDir);
  outColor = vec4(shadeThread(N, T, V, 1.0) * alpha, alpha);`,ul=`uniform int uGlowEmit;
`,dl=`  if (uGlowEmit == 1) alpha = vHeight >= 0.0 ? 1.0 : 0.0;
`,fl=(e,t=!1,n=!1,r=!1)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${t?`#define RIBBON_DEPTH 1`:``}
uniform int uMode;
${r?ul:``}uniform vec3 uLight;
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
${n?al:``}uniform vec4 uEye;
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
${tn}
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

${Mn}

void main() {
#ifdef RIBBON_DEPTH
  gl_FragDepth = gl_FragCoord.z;
#endif
${n?sl:``}  if (uMode == ${Yc}) {
    outColor = vec4(0.0);
    return;
  }
  // P106: 被覆(edgeCoverage)は、使う所(影の帯・縁の帯)でだけ求める(管・蓋は使わない)。uMode は uniform なので、
  // 分岐の中の dFdx も画素の組でそろう。
  if (uMode == ${Xc}) {
    float coverage = shadowCoverage();
    if (uShadowPiece.z > 0.5) coverage *= min(1.0, vBlurPx);
    // 影の暗さ × 被覆を alpha だけに出す(MAX で、画素ごとに被覆の最大を残す)。
    // P104: discard しない(被覆 0 は MAX で効かない。管・蓋と同じ program の深さの検査を後回しにしない)。
    outColor = vec4(0.0, 0.0, 0.0, uShadowColor.a * max(coverage, 0.0));
    return;
  }
  if (uMode == ${el}) {
    float coverage = shadowCoverage();
    // 布の色の上で、影の色を「濃さ × 被覆」の割合で混ぜた色。被覆が大きいほど影の色へ単調に寄るので、重なる帯を MIN(影が布より
    // 暗いとき)か MAX(明るいとき)で合わせると、画素ごとに被覆の最大の 1 度だけの混ぜになる(重なっても 2 度は暗くならない)。
    outColor = vec4(mix(uCloth, uShadowColor.rgb, uShadowColor.a * max(coverage, 0.0)), 1.0);
    return;
  }
  if (uMode == ${$c}) {
    outColor = vec4(uShadowColor.rgb, uFillAlpha);
    return;
  }
  bool ribbon = uMode == ${Qc};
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
    vec4 head = texelFetch(uLines, ivec2((${Rc} * line) & ${Hc}, (${Rc} * line) >> ${Uc}), 0);
    vec4 tail = texelFetch(uLines, ivec2((${Rc} * line + 1) & ${Hc}, (${Rc} * line + 1) >> ${Uc}), 0);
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
${r?dl:``}#endif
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
        (endBitsF & 1) != 0 ? -dot(axisNear - vSegment0, vSegmentTangent0) : ${Kc(-1e6)},
        (endBitsF & 2) != 0 ? dot(axisNear - vSegment1, vSegmentTangent1) : ${Kc(-1e6)},
        (endBitsF & 4) != 0 ? dot(axisNear.xy - vEndFace0.xy, vEndFace0.zw) : ${Kc(-1e6)},
        (endBitsF & 8) != 0 ? dot(axisNear.xy - vEndFace1.xy, vEndFace1.zw) : ${Kc(-1e6)}) / max(endLength, vec4(1e-9));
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
          (endBitsF & 1) != 0 ? -dot(surface - vSegment0, vSegmentTangent0) : ${Kc(-1e6)},
          (endBitsF & 2) != 0 ? dot(surface - vSegment1, vSegmentTangent1) : ${Kc(-1e6)},
          (endBitsF & 4) != 0 ? dot(surface.xy - vEndFace0.xy, vEndFace0.zw) : ${Kc(-1e6)},
          (endBitsF & 8) != 0 ? dot(surface.xy - vEndFace1.xy, vEndFace1.zw) : ${Kc(-1e6)}) / max(endLength, vec4(1e-9));
        if (any(greaterThanEqual(endPx, vec4(${Kc(Ic)})))) discard;
        if (any(greaterThan(endPx, vec4(${Kc(-Ic)})))) {
          vec2 acrossDir = length(acrossGrad) > 1e-6 ? normalize(acrossGrad) : vec2(1.0, 0.0);
          vec2 axisDir0 = axisGradLength0 > 1e-12 ? vAxisGrad0 / axisGradLength0 : vec2(1.0, 0.0);
          vec2 axisDir1 = axisGradLength1 > 1e-12 ? vAxisGrad1 / axisGradLength1 : vec2(1.0, 0.0);
          vec4 dirSign = sign(vEndScale);
          float nearFace = ${Kc(-Ic)};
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
${n?ll:rl}
}`,pl=`vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  float diffuse = max(0.0, dot(N, uLight));
  float brightness = uShading.x + uShading.y * diffuse;
  return uColor * brightness * ply;
}`,ml=`uniform vec4 uSilk;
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
}`,hl=`uniform vec3 uRubber;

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
}`,gl=fl(pl),_l=`#version 300 es
precision highp float;
out vec4 outColor;
void main() {
  outColor = vec4(0.0);
}`,vl=fl(ml),yl=fl(pl,!0),bl=fl(ml,!0),xl=fl(hl),Sl=fl(hl,!0),Cl=`${Ht}
vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  return iridShade(N, V, uLight, uColor, uShading.x, uShading.y, ply);
}`,wl=fl(Cl),Tl=fl(Cl,!0),El=`${Jt}
vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  return neonEmit(uColor, neonProfile(clamp(dot(N, V), 0.0, 1.0)), ply);
}`,Dl=fl(El,!1,!1,!0),Ol=fl(El,!0),kl=`flat out int vTuckGate;
`,Al=`vec3 tangentAt(int q) {
`,jl=`  vTuckGate = 0;
  if (uMode == `,Ml=`  tuckFrame(p, r, center, t, u, mark);
`,Nl=`  vWorld = world;
  vHeight = world.z;
}`,Pl=(()=>{for(let e of[kl,Al,jl,Ml,Nl])if(nl.split(e).length!==2)throw Error(`fiber vertex shader: anchor not unique: ${e}`);return nl.replace(kl,`${kl}// P352: 光ファイバーの点ごとの曲がりの漏れ(半径あたり)。\nout float vLeak;\n// P358: 出口(グループの最初の線の入りの端の針の点)の (x, y, 自分の半径 r, 出口を持つ線なら 1・ほか 0) と、布の下の消し。\nflat out vec4 vExitAt;\nout float vExitFade;\n// P358: 光の路の表(線ごとに (グループの最初の線の印, 向きの符号, 入りの端の S, 入りの端 0 頭・1 尾))。\nuniform sampler2D uFiberPath;\n`).replace(Al,`${vi(Rc,Hc,Uc)}\n${Al}`).replace(jl,`  vLeak = 0.0;\n  vExitAt = vec4(0.0);\n  vExitFade = 0.0;\n${jl}`).replace(Ml,`${Ml}  float fiberZ = center.z;\n`).replace(Nl,`  vWorld = world;
  vHeight = world.z;
  // P352: 点 p の弧長(沈めの前)で κ̄、閾、布の下の消し(潜りで下ろした中心の高さ。沈めの前)。
  vLeak = fiberLeakDensity(fiberKappaBar(p, c.w, r), r, uFiberLeak.x) * r * smoothstep(-r, 0.0, fiberZ);
  // P358: グループの最初の線(光の路の表の x)だけ、入りの端(w = 0 頭・1 尾)の針の点(その端の点の沈める前の xy。伸び縮みで
  // 動かない)と自分の半径を渡す。FS が針の点からの xy の距離の核で出口の光を置く(糸は針の点からほぼ真上へ立つので、弧長の核では
  // 上から見て針の点の 1 画素へ潰れる)。
  int fiberLine = tuckLineOf(p);
  vec4 fiberRoute = texelFetch(uFiberPath, ivec2(fiberLine & ${Hc}, fiberLine >> ${Uc}), 0);\n  if (fiberRoute.x > 0.5 && r > 0.0) {\n    int fiberLt = ${Rc} * fiberLine + 2;\n    vec4 fiberLe = texelFetch(uLines, ivec2(fiberLt & ${Hc}, fiberLt >> ${Uc}), 0);\n    int fiberEnd = fiberRoute.w > 0.5 ? int(fiberLe.z + 0.5) : int(fiberLe.y + 0.5);\n    vExitAt = vec4(fetchPoint(fiberEnd * 3).xy, r, 1.0);\n    vExitFade = smoothstep(-r, 0.0, fiberZ);\n  }\n}`)})(),Fl=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform int uMode;
uniform vec3 uLight;
uniform vec3 uColor;
uniform vec4 uShading;
uniform vec4 uEye;
uniform vec4 uFiber;
// P358: z = 出口の光の強さ(光の路が無い frame では 0)、w = 出口の光の核の幅(糸の半径の倍数)。
uniform vec4 uFiberLeak;

in vec3 vNormal;
in vec3 vWorld;
centroid in float vHeight;
in float vLeak;
flat in vec4 vExitAt;
in float vExitFade;
out vec4 outColor;

${hi}
${_i}
void main() {
  if (uMode == ${Yc}) {
    outColor = vec4(0.0);
    return;
  }
  // 布の面(世界の z = 0)より下は描かない(掛けの回で布を暗くしない)。
  if (vHeight < 0.0) discard;
  vec3 N = normalize(vNormal);
  vec3 V = normalize(uEye.w > 0.5 ? uEye.xyz - vWorld : uEye.xyz);
  if (dot(N, V) < 0.0) N = -N;
  float nv = clamp(dot(N, V), 0.0, 1.0);
  float F = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
  vec3 body = mix(vec3(1.0), uColor, clamp(uFiber.x, 0.0, 1.0));
  if (uFiber.w < 0.5) {
    outColor = vec4(body * (1.0 - 0.5 * F), 1.0);
    return;
  }
  float nl = dot(N, uLight);
  float ground = uShading.x + uShading.y * max(nl, 0.0);
  vec3 H = normalize(uLight + V);
  float gloss = pow(max(dot(N, H), 0.0), max(uShading.w, 1.0)) * smoothstep(-0.2, 0.2, nl);
  // P358: 放射 = 曲がりの漏れ + 出口の光(量を足してから同じ頭打ちで色にする。光の色 = 糸の色)。
  float emit = max(uFiber.z, 0.0) * max(vLeak, 0.0);
  if (vExitAt.w > 0.5) {
    emit += max(uFiberLeak.z, 0.0) * fiberExitProfile(length(vWorld.xy - vExitAt.xy) / vExitAt.z, uFiberLeak.w) * clamp(vExitFade, 0.0, 1.0);
  }
  vec3 add = max(uFiber.y, 0.0) * (F * ground * body + vec3(gloss)) + fiberLeakColor(uColor, emit);
  outColor = vec4(add, 0.0);
}
`,Il=3,Ll=.25,Rl=1.42,zl=`#version 300 es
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
  return texelFetch(uWin, ivec2(i & ${Hc}, i >> ${Uc}), 0);
}

void main() {
  int slot = gl_VertexID / 6;
  int c = gl_VertexID - 6 * slot;
  int k = int(winAt(${Il} * slot + 1).z + 0.5);
  vec4 a0 = winAt(${Il} * k);
  vec4 a1 = (int(a0.w + 0.5) & 1) == 1 ? a0 : winAt(${Il} * k + ${Il});
  float h = max(a0.z, a1.z) + ${Rl.toFixed(2)};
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
}`,Bl=`#version 300 es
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
  return texelFetch(uWin, ivec2(i & ${Hc}, i >> ${Uc}), 0);
}

vec4 pointAt(int i) {
  return texelFetch(uPoints, ivec2(i & ${Hc}, i >> ${Uc}), 0);
}

bool lastPoint(vec4 texel0) {
  return (int(texel0.w + 0.5) & 1) == 1;
}

${qc}
// P212・P229(issue #413・#446): 交点 entry が、交点の区間 (i, j)(点・端の球なら i = j)の線の端の針の点の面の外にあるか。
// 門と面は管の VS・縁の帯と同じ needleGateOfLine: 中心は潜りと端の沈めの後の軸の点(窓の texel 2 の xyz。管の VS の center・
// axisAt と同じ点)、届きは needleReach(実効の半径。帯と同じく区間の後の点 j の r)。i か j の中心が門の内の端の面で切る。
bool beyondNeedle(int i, int j, vec3 entry) {
  int line = int(pointAt(3 * i + 1).w + 0.5) >> 1;
  vec4 ci = winAt(${Il} * i + 2);
  vec4 cj = winAt(${Il} * j + 2);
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
  vec4 k0 = winAt(${Il} * k);
  int code = int(k0.w + 0.5);
  vec4 k1 = (code & 1) == 1 ? k0 : winAt(${Il} * k + ${Il});
  // 自分の区間で d > r(t) + 0.71 なら捨てる(布の下・被覆 0 も discard に統一)。
  if (reachGap(k0, k1, q) > 0.0) discard;
  vec4 range = winAt(${Il} * k + 1);
  int lo = int(range.x + 0.5);
  int hi = int(range.y + 0.5);
  // P139(issue #255): 画素の持ち主は、この線の区間のうち画素が r(t) + 0.71 の内に入る区間の番号の最小。持ち主でない
  // fragment は、安い距離の判定だけで捨てる(重い窓の loop を、区間の長方形の重なりの数だけ回さない)。値は D2 により
  // どの区間の fragment でも同じなので、持ち主が描いても先着が描いても画素は変わらない。画素に入る 2 つの区間は互いの窓に
  // 入る(中点の距離 ≤ 半長 + r + 0.71 の和)ので、持ち主の候補は窓の [lo, k) を見れば足りる。深さの NOTEQUAL は残す。
  // 近い区間ほど画素に入りやすいので、k − 1 から lo へ向けて見る(「k より小さい番号で入るものがあるか」は向きに依らない)。
  for (int j = k - 1; j >= lo; j--) {
    vec4 a = winAt(${Il} * j);
    vec4 b = lastPoint(a) ? a : winAt(${Il} * j + ${Il});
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
  vec4 aNext = winAt(${Il} * lo);
  vec4 paNext = winAt(${Il} * lo + 2);
  for (int j = lo; j <= hi; j++) {
    vec4 a = aNext;
    vec4 pa = paNext;
    bool jLast = lastPoint(a);
    vec4 b = jLast ? a : winAt(${Il} * j + ${Il});
    vec4 pb = jLast ? pa : winAt(${Il} * j + ${Il} + 2);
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
  vec4 m0 = winAt(${Il} * m);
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
    vec4 ae = winAt(${Il} * hitPoint + 2);
    rw = ae.w;
    entry = origin + hitAlong * ray;
    axisPoint = ae.xyz;
    T = pointAt(3 * hitPoint + 1).xyz;
    arc = pointAt(3 * hitPoint).w;
    bool isLast = lastPoint(winAt(${Il} * hitPoint));
    bool isFirst = hitPoint == 0 || lastPoint(winAt(${Il} * hitPoint - ${Il}));
    if (isFirst && isLast) {
      capWhole = true;
    } else if (isFirst || isLast) {
      vec3 inner = winAt(${Il} * (isLast ? hitPoint - 1 : hitPoint + 1) + 2).xyz;
      capOut = dot(T, ae.xyz - inner) < 0.0 ? -T : T;
    }
  } else if (hitSegment >= 0) {
    vec4 a0 = winAt(${Il} * hitSegment + 2);
    vec4 a1 = winAt(${Il} * hitSegment + ${Il} + 2);
    rw = mix(a0.w, a1.w, hitT);
    entry = origin + hitAlong * ray;
    axisPoint = mix(a0.xyz, a1.xyz, hitT);
    T = mix(pointAt(3 * hitSegment + 1).xyz, pointAt(3 * hitSegment + 4).xyz, hitT);
    arc = mix(pointAt(3 * hitSegment).w, pointAt(3 * hitSegment + 3).w, hitT);
  } else if (endPoint >= 0) {
    // 端: 点を中心にした半径 r の球と視線の交点(目に近い方)。T・弧長・r はその点のもの。
    vec4 ae = winAt(${Il} * endPoint + 2);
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
    vec4 a0 = winAt(${Il} * m + 2);
    vec4 a1 = winAt(${Il} * m + ${Il} + 2);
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
  int needleJ = hitPoint >= 0 || endPoint >= 0 && hitSegment < 0 || lastPoint(winAt(${Il} * needleI)) ? needleI : needleI + 1;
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
    float plyTilt = clamp(uPly.x * uPly.z * uPlyNormal.x * plySlopeH, -${cl}, ${cl});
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
}`,Vl=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,Hl=`#version 300 es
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
}`,Ul=`precision highp sampler2D;
`,Wl=`    vBlurPx = blurPx;
    return;
  }`,Gl=(()=>{if(nl.split(Ul).length!==2||nl.split(Wl).length!==2)throw Error(`mesh: the caustic vertex shader anchors are missing`);return nl.replace(Ul,`${Ul}invariant gl_Position;
// P130: 縁の均しのつまみ c。
uniform float uCausticBend;
out vec3 vCausticCenter;
out vec3 vCausticTangent;
out vec2 vCausticNormal;
out float vCausticRadius;
out float vCausticBend;
${_n}`).replace(Wl,`    vBlurPx = blurPx;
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
  }`)})(),Kl=0,ql=1,Jl=`// P133: channel ごとの η_c。
vec3 causticEtaRGB() {
  return vec3(uCausticOptics.x) + uCausticDispersion * vec3(-1.0, 0.0, 1.0);
}
vec3 causticExposureRGB(float bend, float wide, float thin) {
  return causticExposureFast(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, bend, causticEtaRGB(), uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}
vec3 causticUntouchedRGB(float wide, float thin) {
  return causticUntouchedFast(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, causticEtaRGB(), uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}`,Yl=`// P131: 帯の画素の光の倍率 E を η で 1 度数える(P130 の路)。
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
}`,Xl=e=>`#version 300 es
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

${tn}
${e?hn:gn}
${e?Yl:Jl}
void main() {
  vec2 grad = vec2(dFdx(vAcrossPx), dFdy(vAcrossPx));
  float gradLength = length(grad);
  vec2 axis = gradLength > 1e-6 ? abs(grad / gradLength) : vec2(1.0, 0.0);
  float wide = max(axis.x, axis.y);
  float thin = min(axis.x, axis.y);
  if (uCausticPhase == ${ql}) {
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
}`,Zl=new Float32Array([1,1,1,1]),Ql=new Float32Array([-1,-1,-1,-1]),$l=new Map;function eu(e){return{material:_a(e),uniforms:Ma(e)}}function tu(e,t){let n=e.material;if(n?.name!==`glass`)return;let r=0;if(t===`band`&&e.band?.glassMode===`scatter`){let t=e.band.glassHaze;r=typeof t==`number`&&Number.isFinite(t)?Math.max(0,t):1}return{form:t,tint:Z(n.tint,0),eta:Z(n.eta,1),edge:Z(n.edge,1),haze:r}}var nu=/^#[0-9a-f]{6}$/i;function ru(e){let t=$l.get(e);if(t)return t;let n,r=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(r)n=[Number.parseInt(r[1],16)/255,Number.parseInt(r[2],16)/255,Number.parseInt(r[3],16)/255,1];else{let t=/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*(\d*\.?\d+)\s*)?\)$/i.exec(e);if(t)n=[Number(t[1])/255,Number(t[2])/255,Number(t[3])/255,t[4]===void 0?1:Number(t[4])];else if(typeof document<`u`){let t=document.createElement(`canvas`).getContext(`2d`);if(t){t.fillStyle=`#000000`,t.fillStyle=e;let r=String(t.fillStyle);r!==e&&(n=ru(r))}}}let i=n??[0,0,0,1];return $l.set(e,i),i}function iu(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Unable to create a WebGL shader`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`mesh shader: ${t??``}`)}return r}function au(e,t,n,r=nl){let i=e.createProgram();if(!i)throw Error(`Unable to create a WebGL program`);let a=[];try{if(a.push(iu(e,e.VERTEX_SHADER,r)),e.attachShader(i,a[0]),a.push(iu(e,e.FRAGMENT_SHADER,t)),e.attachShader(i,a[1]),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error(`mesh program: ${e.getProgramInfoLog(i)??``}`);n?.push(...a)}catch(t){for(let t of a)e.deleteShader(t);throw e.deleteProgram(i),t}return i}function ou(e,t){let n=[],r=[];try{for(let i of t)n.push(au(e,i,r));return n}catch{for(let t of r)e.deleteShader(t);for(let t of n)e.deleteProgram(t);return null}}function su(e,t,n=nl){return Ft(e,n,t,t=>e.linkProgram(t))}function cu(e,t,n,r){let i,a,o=``,s=()=>i===void 0&&a!==void 0,c=()=>{if(i!==void 0)return i;if(!Ct(e))return i=r(),i;a??=t.map(([t,n])=>Rt(e,{start:()=>su(e,t,n),adopt:e=>e,sync:()=>null,failed:e=>{o||=e}}));let s=a.map(e=>e.poll());if(!s.some(e=>e===void 0)){if(s.some(e=>e===null)){for(let t of s)t&&e.deleteProgram(t);return i=null,i}return i=n(s),i}};return{poll:c,pending:s,settle:()=>(s()&&c(),!s()),error:()=>o}}var lu={points:`uPoints`,shadowPoints:`uShadowPoints`,lines:`uLines`,texWidth:`uTexWidth`,sides:`uSides`,mode:`uMode`,viewProj:`uViewProj`,pixelScale:`uPixelScale`,radius:`uRadius`,widen:`uWiden`,minRadius:`uMinRadius`,plane:`uPlane`,light:`uLight`,color:`uColor`,shading:`uShading`,shadowColor:`uShadowColor`,fillAlpha:`uFillAlpha`,ply:`uPly`,eye:`uEye`,fringe:`uFringe`,viewport:`uViewport`,ribbonPass:`uRibbonPass`,cloth:`uCloth`,silk:`uSilk`,streak:`uStreak`,penumbra:`uPenumbra`,tuck:`uTuck`,shadowSplit:`uShadowSplit`,shadowPiece:`uShadowPiece`,orderTex:`uOrderTex`,orderRow0:`uOrderRow0`,remapP:`uRemapP`};function uu(e,t){let n={};for(let r of Object.keys(lu))n[r]=e.getUniformLocation(t,lu[r]);return{program:t,u:n}}function Z(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function du(e){let t=new Uint32Array(e.length+1);for(let n=0;n<e.length;n+=1)t[n+1]=t[n]+e[n].center.length;let n=t[e.length],r=new Float64Array(n*3),i=new Float64Array(n*2),a=new Float64Array(n*2),o=new Float64Array(n);return e.forEach((e,n)=>{e.center.forEach((s,c)=>{let l=t[n]+c;r[l*3]=s.x,r[l*3+1]=s.y,r[l*3+2]=s.z,i[l*2]=e.shadow[c].x,i[l*2+1]=e.shadow[c].y,a[l*2]=e.normal[c].x,a[l*2+1]=e.normal[c].y,o[l]=e.lightSide[c]})}),{count:e.length,start:t,center:r,shadow:i,normal:a,lightSide:o}}function fu(e,t,n,r,i,a){let o=e.fov>0?e.eye/e.near:1;return ps(Math.max(n/2*t*o*r+i,a))}var pu=new Float64Array;function mu(e,t,n){let r=e.center;pu.length<e.count&&(pu=new Float64Array(e.count));for(let i=0;i<e.count;i+=1){let a=e.start[i],o=e.start[i+1],s=0;for(let e=a;e<o;e+=1)s+=t[2]*r[e*3]+t[6]*r[e*3+1]+t[10]*r[e*3+2];pu[i]=o>a?s/(o-a):0,n[i]=i}let i=(t,n)=>{let i=e.start[t],a=e.start[t+1]-1;return n<3?r[i*3+n]:n<6?r[a*3+n-3]:a-i};n.subarray(0,e.count).sort((e,t)=>{let n=pu[e]-pu[t];if(n!==0)return n;for(let n=0;n<7;n+=1){let r=i(e,n)-i(t,n);if(r!==0)return r}return 0})}var hu=new Float64Array,gu=new Float64Array,_u=new Float64Array,vu=new Uint8Array,yu=new Uint8Array,bu=new Float64Array(16);function xu(e,t,n,r,i,a,o,s,c){let l=n-e,u=r-t,d=i-n,f=a-r,p=Math.sqrt(l*l+u*u),m=Math.sqrt(d*d+f*f);if(s||c)return(s?m:p)<.5;if(p<.5||m<.5)return!0;let h=Math.abs(l*f-u*d)/(p*m);return(l*d+u*f)/(p*m)<0||o*h>.5*Math.min(p,m)}function Su(e,t,n,r,i,a){let o=e.start[e.count]??0;gu.length<o&&(hu=new Float64Array(o*2),gu=new Float64Array(o),_u=new Float64Array(o),vu=new Uint8Array(o),yu=new Uint8Array(o));let s=r.view,c=r.proj,l=bu;for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=c[r*4+t]*s[e*4+r];l[e*4+t]=n}let u=l[0],d=l[1],f=l[3],p=l[4],m=l[5],h=l[7],g=l[8],_=l[9],v=l[11],y=l[12],b=l[13],x=l[15],S=i.pixelScale,C=i.radius,w=i.widen,T=i.minRadius,E=i.fringe,D=.5*i.viewportW,O=.5*i.viewportH,k=hu,A=gu,j=i.tuck!==void 0&&i.tuck>0?i.tuck:0;for(let n=0,r=0;n<o;n+=1,r+=12){let i=t[r],o=t[r+1],s=t[r+2],c=f*i+h*o+v*s+x,l=S/(c>1e-6?c:1e-6),M=l>0?Math.max(C*l+w,T)/l:C,N=t[r+11],P=t[r+4],F=t[r+5],I=t[r+6];if(j>0){let n=t[r+7],i=t[r+3],a=e.start[n+1],o=a-e.start[n]>=3?t[(a-1)*12+3]:0,c=o-i,l=i<=c?i:c,u=i<=c?1:-1,d=ni(M,j,o),f=ri(l,M,d);if(f>0){s-=f;let e=ci(P,F,I,ai(l,M,d),u);P=e[0],F=e[1],I=e[2],N!==0&&(N=N<0?-1:1)}else N!==0&&t[(a-1)*12+3]>0&&(N=N<0?-1:1)}if(N!==0){let e=(N<0?1-Math.abs(N):Math.abs(N)-1)*M;i+=e*P,o+=e*F,s+=e*I}a&&(a[n*4]=i,a[n*4+1]=o,a[n*4+2]=s,a[n*4+3]=M);let L=f*i+h*o+v*s+x,R=L>1e-6?L:1e-6;k[n*2]=((u*i+p*o+g*s+y)/R+1)*D,k[n*2+1]=((d*i+m*o+_*s+b)/R+1)*O,A[n]=S/R*M+E}let M=_u,N=vu,P=yu;for(let r=0;r<e.count;r+=1){let i=e.start[r],a=e.start[r+1],o=a-i>=2;for(let e=i;e<a;e+=1){let t=e===i,n=e===a-1,r=t?e:e-1,s=n?e:e+1;N[e]=o&&xu(k[r*2],k[r*2+1],k[e*2],k[e*2+1],k[s*2],k[s*2+1],A[e],t,n)?1:0,M[e]=t?0:M[e-1]+Math.hypot(k[e*2]-k[r*2],k[e*2+1]-k[r*2+1])}let s=-1/0;for(let e=i;e<a;e+=1)N[e]&&(s=Math.max(s,M[e]+A[e])),P[e]=+(M[e]<=s);let c=1/0;for(let e=a-1;e>=i;--e){let n=e===a-1?e:e+1;N[n]&&(c=Math.min(c,M[n]-A[n]));let i=P[e]===1||M[n]>=c;t[e*12+7]=2*r+ +!!i}let l=r*4*Rc;if(o){n[l]=k[i*2],n[l+1]=k[i*2+1],n[l+2]=k[(i+1)*2],n[l+3]=k[(i+1)*2+1],n[l+4]=k[(a-1)*2],n[l+5]=k[(a-1)*2+1],n[l+6]=k[(a-2)*2],n[l+7]=k[(a-2)*2+1],n[l+8]=t[(a-1)*12+3],n[l+9]=i,n[l+10]=a-1,n[l+11]=+(j>0);for(let e=0;e<2;e+=1){let r=e===0?i:a-1,o=e===0?i+1:a-2,s=t[r*12],c=t[r*12+1],u=s-t[o*12],d=c-t[o*12+1],f=Math.hypot(u,d),p=l+12+4*e;j>0&&f>0?(n[p]=s,n[p+1]=c,n[p+2]=u/f,n[p+3]=d/f):n.fill(0,p,p+4)}}else n.fill(0,l,l+20)}}function Cu(e,t){let n=typeof t==`number`&&Number.isFinite(t)&&t>0?t/2:0;if(n===0)return new Float32Array;let r=Math.max(8,Math.min(64,Math.ceil(Math.PI/Math.acos(Math.max(-1,1-.05/n))))),i=[],a=[];for(let e=0;e<=r;e+=1)a.push(Math.cos(2*Math.PI*e/r),Math.sin(2*Math.PI*e/r));for(let t of e){let e=t.points,o=Math.floor(e.length/2);for(let t=0;t<o;t+=1){let o=e[2*t],s=e[2*t+1];if(Number.isFinite(o)&&Number.isFinite(s))for(let e=0;e<r;e+=1)i.push(o,s,o+n*a[2*e],s+n*a[2*e+1],o+n*a[2*e+2],s+n*a[2*e+3])}let s=t.closed&&o>2?o:o-1;for(let t=0;t<s;t+=1){let r=(t+1)%o,a=e[2*t],s=e[2*t+1],c=e[2*r],l=e[2*r+1],u=Math.hypot(c-a,l-s);if(!(u>0)||!Number.isFinite(u))continue;let d=-(l-s)/u*n,f=(c-a)/u*n;i.push(a+d,s+f,c+d,l+f,c-d,l-f,a+d,s+f,c-d,l-f,a-d,s-f)}}return Float32Array.from(i)}var wu=[`KHR_parallel_shader_compile`,`EXT_color_buffer_float`,`EXT_color_buffer_half_float`,`EXT_depth_clamp`];function Tu(e,t){let n=e.getContext(`webgl2`,{antialias:!0,depth:!0,stencil:!0,preserveDrawingBuffer:!0});if(!n)throw Error(`WebGL2 context is unavailable`);let r=ea(n,Zi.points),i=ea(n,Zi.shadow),a=ea(n,Zi.lines),o=ea(n,Zi.glassWindow),s=ea(n,Zi.glassAbsorb),c=ea(n,Zi.glassReflect),l=ea(n,Qi),u=t.nonBlockingPrograms===!0;if(u?Et(n):wt(n),u)for(let e of wu)n.getExtension(e);let d=[],f=e=>{let t=!1;return d.push({pending:()=>t&&e.pending(),settle:()=>!t||e.settle()}),{want:()=>{t=!0}}},p=!u,m=null,h,g=!1,_,v=!1,y=!u,b=()=>p||y,x=(e,t,r)=>{let i=cu(n,e,t,r),a=f(i);return{...i,poll:()=>(a.want(),i.poll()),warm:()=>i.poll()}},S=x([[gl],[yl],[_l]],e=>e.map(e=>uu(n,e)),()=>[uu(n,au(n,gl)),uu(n,au(n,yl)),uu(n,au(n,_l))]),C,w,T,E=!1,D=()=>{if(E)return!0;let e=S.poll();if(e===void 0)return!1;if(e===null)throw Error(`mesh ${S.error()}`);return[C,w,T]=e,E=!0,!0};u||D();let O,k=`#version 300 es
precision highp float;
uniform vec4 uColor;
out vec4 outColor;
void main() {
  outColor = vec4(uColor.rgb * uColor.a, uColor.a);
}`,A=`#version 300 es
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
}`,j=x([[k,A]],e=>e[0],()=>au(n,k,void 0,A)),M=()=>{if(O)return O;let e=j.poll();if(e===void 0)return;if(e===null)throw Error(`mesh ${j.error()}`);let t=n.createVertexArray(),r=n.createBuffer();if(!t||!r)throw Error(`Unable to create print buffers`);return n.bindVertexArray(t),n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.bindVertexArray(null),O={program:e,vao:t,buffer:r,viewProj:n.getUniformLocation(e,`uViewProj`),offset:n.getUniformLocation(e,`uOffset`),clampZ:n.getUniformLocation(e,`uClampZ`),depthClamp:(()=>{let e=n.getExtension(`EXT_depth_clamp`);return typeof e?.DEPTH_CLAMP_EXT==`number`?e.DEPTH_CLAMP_EXT:void 0})(),cover:n.getUniformLocation(e,`uCover`),color:n.getUniformLocation(e,`uColor`)},O};n.STATIC_DRAW,n.ARRAY_BUFFER,n.FLOAT,n.FRAMEBUFFER,n.DEPTH_TEST,n.CULL_FACE,n.SAMPLE_ALPHA_TO_COVERAGE,n.TRIANGLE_FAN,n.TRIANGLES,n.STENCIL_TEST,n.ALWAYS,n.NOTEQUAL,n.EQUAL,n.KEEP,n.REPLACE,n.INVERT,n.STENCIL_BUFFER_BIT,n.BLEND,n.FUNC_ADD,n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE_MINUS_DST_ALPHA,n.DST_ALPHA,n.ZERO;let N,P=[],F,I,L={first:0,count:0},R=new Float32Array(16),z=(e,t)=>{for(let n=0;n<4;n+=1)for(let r=0;r<4;r+=1){let i=0;for(let t=0;t<4;t+=1)i+=e.proj[t*4+r]*e.view[n*4+t];t[n*4+r]=i}return t},B=(e,t,r,i=!1)=>{let a=e.print;if(!a)return;let o=M();if(!o)return;if(yt(`print`),N!==a.contours||F!==a.lines||!Object.is(I,a.width)){N=a.contours,F=a.lines,I=a.width;let e=0;P=[];for(let t of a.contours){let n=Math.floor(t.points.length/2);n<3||(P.push({first:e/2,count:n}),e+=n*2)}let t=a.lines?Cu(a.lines,a.width):new Float32Array;L={first:e/2,count:t.length/2};let r=new Float32Array(e+t.length),i=0;for(let e of a.contours){let t=Math.floor(e.points.length/2);if(!(t<3))for(let n=0;n<t*2;n+=1)r[i++]=e.points[n]}r.set(t,i),n.bindBuffer(n.ARRAY_BUFFER,o.buffer),n.bufferData(n.ARRAY_BUFFER,r,n.STATIC_DRAW)}let s=Number.isFinite(a.opacity)?Math.min(1,Math.max(0,a.opacity)):0,c=ru(a.color);n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.disable(n.DEPTH_TEST),n.depthMask(!1),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.useProgram(o.program),n.bindVertexArray(o.vao),n.uniformMatrix4fv(o.viewProj,!1,t),n.uniform2f(o.offset,Z(a.offsetX,0),Z(a.offsetY,0)),n.enable(n.STENCIL_TEST),n.stencilMask(1),n.stencilFunc(n.ALWAYS,0,1),n.stencilOp(n.KEEP,n.KEEP,n.INVERT),n.colorMask(!1,!1,!1,!1),n.uniform1i(o.cover,0),n.uniform1i(o.clampZ,+(o.depthClamp===void 0)),o.depthClamp!==void 0&&n.enable(o.depthClamp);for(let e of P)vt||n.drawArrays(n.TRIANGLE_FAN,e.first,e.count);if(L.count>0&&(n.stencilFunc(n.ALWAYS,1,1),n.stencilOp(n.KEEP,n.KEEP,n.REPLACE),vt||n.drawArrays(n.TRIANGLES,L.first,L.count)),o.depthClamp!==void 0&&n.disable(o.depthClamp),n.colorMask(!0,!0,!0,!0),n.stencilMask(0),n.stencilFunc(n.NOTEQUAL,0,1),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.uniform1i(o.cover,1),n.uniform4f(o.color,c[0],c[1],c[2],s),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),i)s>=1?(n.blendFuncSeparate(n.ONE,n.ZERO,n.ZERO,n.ONE),vt||n.drawArrays(n.TRIANGLES,0,3),r?.(s,o)):r?.(s,o)||(n.uniform4f(o.color,c[0],c[1],c[2],s),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),vt||n.drawArrays(n.TRIANGLES,0,3));else{n.blendFuncSeparate(n.ONE_MINUS_DST_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),vt||n.drawArrays(n.TRIANGLES,0,3);let t=1-Fn(e).kappaDark;n.uniform4f(o.color,c[0]*t,c[1]*t,c[2]*t,s),n.blendFuncSeparate(n.DST_ALPHA,n.ONE,n.ZERO,n.ONE),vt||n.drawArrays(n.TRIANGLES,0,3)}n.stencilMask(255),n.disable(n.STENCIL_TEST),n.disable(n.BLEND),n.colorMask(!1,!1,!1,!0),n.uniform4f(o.color,0,0,0,ru(e.background)[3]),vt||n.drawArrays(n.TRIANGLES,0,3),n.colorMask(!0,!0,!0,!0),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.depthMask(!0),n.enable(n.DEPTH_TEST),n.bindVertexArray(Mt),bt(`print`)},V,H,ee=!1,te=!1,U=!1,ne,re,ie=!1,ae=!1,oe=x([[xl],[Sl]],e=>e,()=>ou(n,[xl,Sl])),se=()=>{if(ne||ie)return ne;let e=oe.poll();if(e!==void 0){if(!e)ie=!0;else return ne={...uu(n,e[0]),rubber:n.getUniformLocation(e[0],`uRubber`)},re={...uu(n,e[1]),rubber:n.getUniformLocation(e[1],`uRubber`)},ne}},W,G,K=!1,ce=!1,le=e=>[n.getUniformLocation(e,`uIridA`),n.getUniformLocation(e,`uIridB`)],q=x([[wl],[Tl]],e=>e,()=>ou(n,[wl,Tl])),ue=()=>{if(W||K)return W;let e=q.poll();if(e!==void 0){if(!e)K=!0;else return W={...uu(n,e[0]),irid:le(e[0])},G={...uu(n,e[1]),irid:le(e[1])},W}},de,fe,J=!1,pe=!1,Y=x([[Dl],[Ol]],e=>e,()=>ou(n,[Dl,Ol])),me=()=>{if(de||J)return de;let e=Y.poll();if(e!==void 0){if(!e)J=!0;else return de={...uu(n,e[0]),neon:n.getUniformLocation(e[0],`uNeon`),glowEmit:n.getUniformLocation(e[0],`uGlowEmit`)},fe={...uu(n,e[1]),neon:n.getUniformLocation(e[1],`uNeon`)},de}},he,ge=!1,_e=!1,ve=x([[Fl,Pl]],e=>e,()=>{try{return[au(n,Fl,void 0,Pl)]}catch{return null}}),ye=()=>{if(he||ge)return he;let e=ve.poll();if(e!==void 0){if(!e)ge=!0;else return he={...uu(n,e[0]),fiber:[n.getUniformLocation(e[0],`uFiber`),n.getUniformLocation(e[0],`uFiberLeak`),n.getUniformLocation(e[0],`uFiberPath`)]},he}},be=new Map,X=new Map,xe=e=>{let t=X.get(e);if(!t){let r=e===`silk`?ml:e===`rubber`?hl:e===`irid`?Cl:e===`neon`?El:pl,i=[fl(r,!1,!0,e===`neon`),fl(r,!0,!0)];t=x(i.map(e=>[e]),e=>e,()=>ou(n,i)),X.set(e,t)}return t},Se=e=>{let t=be.get(e);if(t!==void 0)return t;let r=xe(e).poll();if(r===void 0)return null;let i=r?r.map((t,r)=>({...uu(n,t),rubber:e===`rubber`?n.getUniformLocation(t,`uRubber`):void 0,irid:e===`irid`?le(t):void 0,neon:e===`neon`?n.getUniformLocation(t,`uNeon`):void 0,glowEmit:e===`neon`&&r===0?n.getUniformLocation(t,`uGlowEmit`):void 0,plyNormal:n.getUniformLocation(t,`uPlyNormal`)})):null;return be.set(e,i),i},Ce=x([[vl],[bl]],e=>e,()=>ou(n,[vl,bl])),we=()=>{if(V||ee)return V;let e=Ce.poll();if(e!==void 0){if(!e)ee=!0;else return V=uu(n,e[0]),H=uu(n,e[1]),V}},Te,Ee=!1,De=Vi(n),Oe=f(De),ke=[Ei,Di,Oi],Ae=x(ke.map(e=>[e,Ti]),e=>e,()=>{let e=[],t=[];try{for(let r of ke)t.push(au(n,r,e,Ti));return t}catch{for(let t of e)n.deleteShader(t);for(let e of t)n.deleteProgram(e);return null}}),je=e=>{let t=e.glow;if(!t||e.band||e.material?.name!==`neon`)return!1;let n=Math.max(0,Z(t.strength,0)),r=Math.max(0,Z(t.illum,0));return n>0||r>0&&wi(t.blend)!==`tint`},Me=()=>{if(Te||Ee)return Te;let e=Ae.poll();if(e===void 0)return;if(e===null){Ee=!0;return}let[t,r,i]=e,a=(e,t)=>n.getUniformLocation(e,t);return Te={down:t,up:r,compose:i,vao:n.createVertexArray(),float:n.getExtension(`EXT_color_buffer_float`)!==null,d:{src:a(t,`uSrc`),texel:a(t,`uTexel`),outSize:a(t,`uOutSize`)},u:{src:a(r,`uSrc`),add:a(r,`uAdd`),texel:a(r,`uTexel`),outSize:a(r,`uOutSize`)},c:{bloom:a(i,`uBloom`),wide:a(i,`uWide`),mask:a(i,`uMask`),size:a(i,`uSize`),cloth:a(i,`uCloth`),gain:a(i,`uGain`),illum:a(i,`uIllum`),tint:a(i,`uTint`)},downs:[],ups:[]},n.useProgram(t),n.uniform1i(Te.d.src,Zi.glassWindow),n.useProgram(r),n.uniform1i(Te.u.src,Zi.glassWindow),n.uniform1i(Te.u.add,Zi.glassAbsorb),n.useProgram(i),n.uniform1i(Te.c.bloom,Zi.glassWindow),n.uniform1i(Te.c.wide,Zi.glassAbsorb),n.uniform1i(Te.c.mask,Zi.glassReflect),Te},Ne=(e,t,r)=>{let i=n.createTexture();n.activeTexture(o),n.bindTexture(n.TEXTURE_2D,i),n.texStorage2D(n.TEXTURE_2D,1,e.float?n.RGBA16F:n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0);let a=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),{texture:i,framebuffer:a,width:t,height:r}},Pe=e=>{n.deleteTexture(e.texture),n.deleteFramebuffer(e.framebuffer)},Fe=(e,t,r,i)=>{let a=e.emit;if(a&&a.width===t&&a.height===r&&e.downs.length===i)return De.status();a&&(Pe(a),n.deleteRenderbuffer(a.depth)),e.downs.forEach(Pe),e.ups.forEach(Pe);let o=Ne(e,t,r),s=n.createRenderbuffer();n.bindRenderbuffer(n.RENDERBUFFER,s),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,t,r),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,s),n.bindRenderbuffer(n.RENDERBUFFER,null);let c=o.framebuffer?De.made(o.framebuffer):!1;e.emit={...o,depth:s},e.downs=[],e.ups=[];let l=t,u=r;for(let t=0;t<i;t+=1)l=Math.max(1,l>>1),u=Math.max(1,u>>1),e.downs.push(Ne(e,l,u)),t<i-1&&e.ups.push(Ne(e,l,u));return n.bindFramebuffer(n.FRAMEBUFFER,null),c},Ie=e=>{let t=Me();return!t||(e&&Oe.want(),De.pending()?!1:De.status()!==void 0||Fe(t,1,1,1)!==void 0)},Le=t.glassReverse===!0,Re=!1,ze=!1,Be,Ve=Vi(n),He=f(Ve),Ue=()=>{ze=!0},We=(e,t,r)=>{if(e.width===t&&e.height===r)return Ve.status();e.absorb&&n.deleteTexture(e.absorb),e.reflect&&n.deleteTexture(e.reflect),e.depth&&n.deleteRenderbuffer(e.depth),n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),n.activeTexture(s);let i=[n.createTexture(),n.createTexture()],a=[n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1];i.forEach((e,i)=>{n.bindTexture(n.TEXTURE_2D,e),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA16F,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.framebufferTexture2D(n.FRAMEBUFFER,a[i],n.TEXTURE_2D,e,0)}),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0);let o=n.createRenderbuffer();n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,t,r),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,o),n.bindRenderbuffer(n.RENDERBUFFER,null);let c=Ve.made(e.framebuffer);return n.bindFramebuffer(n.FRAMEBUFFER,null),e.absorb=i[0],e.reflect=i[1],e.depth=o,e.width=t,e.height=r,c},Ge=x([[Bl,zl],[Hl,Vl]],e=>({programs:e,shaders:[]}),()=>{let e=[],t=[];try{t.push(au(n,Bl,e,zl)),t.push(au(n,Hl,e,Vl))}catch{for(let t of e)n.deleteShader(t);for(let e of t)n.deleteProgram(e);return null}return{programs:t,shaders:e}}),Ke=(e=n.drawingBufferWidth,t=n.drawingBufferHeight)=>{if(ze)return;if(!Be){let e=Ge.poll();if(e===void 0)return;if(!e)return Ue();let{programs:t,shaders:r}=e,i=n.getExtension(`EXT_color_buffer_float`),a=n.getExtension(`EXT_color_buffer_half_float`),o=i||a?n.createFramebuffer():null;if(!o){for(let e of r)n.deleteShader(e);for(let e of t)n.deleteProgram(e);return Ue()}let[s,c]=t,l=e=>n.getUniformLocation(s,e);Be={line:s,compose:c,framebuffer:o,absorb:null,reflect:null,depth:null,width:-1,height:-1,u:{texWidth:l(`uTexWidth`),viewport:l(`uViewport`),invViewProj:l(`uInvViewProj`),eye:l(`uEye`),light:l(`uLight`),color:l(`uColor`),ply:l(`uPly`),plyNormal:l(`uPlyNormal`),glass:l(`uGlass`),glassB:l(`uGlassB`),glassC:l(`uGlassC`)},which:n.getUniformLocation(c,`uWhich`)},n.useProgram(s),n.uniform1i(l(`uWin`),Zi.glassWindow),n.uniform1i(l(`uPoints`),Zi.points),n.uniform1i(l(`uLines`),Zi.lines),n.useProgram(c),n.uniform1i(n.getUniformLocation(c,`uAbsorb`),Zi.glassAbsorb),n.uniform1i(n.getUniformLocation(c,`uReflect`),Zi.glassReflect),n.useProgram(null)}let r=We(Be,e,t);if(r===void 0)return;if(r)return Be;let i=Be;return i.absorb&&n.deleteTexture(i.absorb),i.reflect&&n.deleteTexture(i.reflect),i.depth&&n.deleteRenderbuffer(i.depth),n.deleteFramebuffer(i.framebuffer),n.deleteProgram(i.line),n.deleteProgram(i.compose),Be=void 0,Ue()},qe=[null,null,null],Je=[0,0,0],Ye=2,Xe=new Float32Array,Ze=new Float64Array,Qe=new Float64Array,$e=new Int32Array,et=new Int32Array,tt=new Float32Array(16),nt=new Float64Array(16),rt=t.causticZero===!0,it=t.causticExact===!0,at=t.passProbe,ot=t.hairSeam===!0,st=t.hairPath,ct=t.hairProbe,lt=t.shadowLowRes!==!1,ut=t.workExact===!0,dt=new Float64Array,ft,pt,mt,ht=t.hairShadowLayer,gt=t.hairPrecompute,_t=!1,vt=!1,yt=e=>{at&&(vt=at.begin(e)===!1&&e!==`prepare`)},bt=e=>{at&&(vt=!1,at.end(e))},xt,St,Tt=(e,t)=>{if(!e||xt)return t();xt=e,St=e.enter(`draw`);try{return t()}finally{St?.(),St=void 0,xt=void 0}},Dt=(e,t)=>{let n=xt;if(!n)return t();St?.(),St=void 0;try{return n.measure(e,t)}finally{St=n.enter(`draw`)}},Ot=[{gpu:void 0,failed:!1},{gpu:void 0,failed:!1}],kt=(e=!1)=>{let t=At();if(!t.set){let e=Xl(it);t.set=x([[e,Gl]],e=>e[0],()=>{try{return au(n,e,void 0,Gl)}catch{return null}})}return e?t.set.warm():t.set.poll()},At=()=>Ot[+!!it],jt=()=>{let e=At();if(e.gpu||e.failed)return e.gpu;let t=kt();if(t===void 0)return;if(t===null){e.failed=!0;return}let r=e=>n.getUniformLocation(t,e),i={...uu(n,t),c:{phase:r(`uCausticPhase`),light:r(`uCausticLight`),optics:r(`uCausticOptics`),color:r(`uCausticColor`),samples:r(`uCausticSamples`),kappa:r(`uCausticKappa`),cloth:r(`uCausticCloth`),bend:r(`uCausticBend`),dispersion:r(`uCausticDispersion`),opacity:r(`uCausticOpacity`)}};return n.useProgram(t),n.uniform1i(r(`uCausticDark`),Zi.glassAbsorb),n.uniform1i(r(`uCausticBright`),Zi.glassReflect),n.useProgram(null),e.gpu=i,i},Mt=n.createVertexArray(),Nt=n.createBuffer(),Pt=n.createTexture(),Ft=n.createTexture(),It=n.createTexture();if(!Mt||!Nt||!Pt||!Ft||!It)throw Error(`Unable to create WebGL mesh buffers`);n.bindVertexArray(Mt),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Nt),n.bindVertexArray(null);for(let e of[Pt,Ft,It])n.bindTexture(n.TEXTURE_2D,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);n.bindTexture(n.TEXTURE_2D,null);let Lt,Rt=new Float32Array,zt=0,Bt=new Float32Array,Ht=0,Ut=new Float32Array,Wt=0,Gt,Kt=0,Jt=0,Yt=0,Xt=0,Zt=0,$t=new Int32Array,en=new Int32Array,tn=0,nn=new Uint32Array,rn=0,an=null,on=-1,sn=(e,t,n,r)=>{let i=r;for(let a=0;a<e.count;a+=1){let o=t[a],s=e.start[o],c=e.start[o+1];if(!(c-s<2)){i>r&&(n[i++]=Bc);for(let e=2*s;e<2*c;e+=1)n[i++]=e}}},cn=(e,t)=>{mu(e,t,en);let r=!1;for(let t=0;t<e.count;t+=1)if(en[t]!==$t[t]){r=!0;break}r&&($t.set(en.subarray(0,e.count)),sn(e,$t,nn,0),n.bindVertexArray(Mt),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Nt),n.bufferSubData(n.ELEMENT_ARRAY_BUFFER,tn*Uint32Array.BYTES_PER_ELEMENT,nn),n.bindVertexArray(null),rn+=1)},ln,un,dn,fn={ambient:0,diffuse:0,specular:0,shininess:0,ply:0,plyPitch:0,plyContrast:0,plySlope:0},pn=new Float32Array(16),mn=t=>{let r=t.scale??1,i=Math.max(1,Math.round(t.cssW*r*t.dpr)),a=Math.max(1,Math.round(t.cssH*r*t.dpr)),o=t.cssW*r,s=t.cssH*r,c=t.dpr*r;Lt&&Lt.bitmapW===i&&Lt.bitmapH===a&&Lt.cssW===o&&Lt.cssH===s&&Lt.transform===c&&e.width===i&&e.height===a||(e.width=i,e.height=a,e.style.width=`${o}px`,e.style.height=`${s}px`,n.scissor(0,0,i,a),Lt={bitmapW:i,bitmapH:a,cssW:o,cssH:s,transform:c})},hn=e=>{e.glassReverse!==void 0&&(Le=e.glassReverse===!0),e.causticZero!==void 0&&(rt=e.causticZero===!0),e.causticExact!==void 0&&(it=e.causticExact===!0),e.passProbe!==void 0&&(at=e.passProbe),e.hairSeam!==void 0&&(ot=e.hairSeam===!0),e.hairPath!==void 0&&(st=e.hairPath),e.hairProbe!==void 0&&(ct=e.hairProbe),e.hairShadowLayer!==void 0&&(ht=e.hairShadowLayer),e.hairPrecompute!==void 0&&(gt=e.hairPrecompute),e.shadowLowRes!==void 0&&(lt=e.shadowLowRes!==!1),e.workExact!==void 0&&(ut=e.workExact===!0),mn(e)},gn=(e,t,n,r)=>{let i=n.count;if(!e||t!==r||e.length!==i+1)return!1;for(let t=0;t<=i;t+=1)if(e[t]!==n.start[t])return!1;return!0},_n=(e,t)=>{if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0},vn=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],bn,xn=()=>{if(!bn){let e=n.createBuffer();if(!e)throw Error(`Unable to create WebGL mesh buffers`);bn={buffer:e,start:void 0,sides:0,tubeCount:0,capCount:0,shadowCount:0,ribbonCount:0,lineOrder:new Int32Array,nextOrder:new Int32Array,stripBase:0,stripIndex:new Uint32Array}}let e=bn,t={buffer:e.buffer,start:e.start,sides:e.sides,tubeCount:e.tubeCount,capCount:e.capCount,shadowCount:e.shadowCount,ribbonCount:e.ribbonCount,lineOrder:e.lineOrder,nextOrder:e.nextOrder,stripBase:e.stripBase,stripIndex:e.stripIndex};bn={buffer:Nt,start:Gt,sides:Kt,tubeCount:Jt,capCount:Yt,shadowCount:Xt,ribbonCount:Zt,lineOrder:$t,nextOrder:en,stripBase:tn,stripIndex:nn},Nt=t.buffer,Gt=t.start,Kt=t.sides,Jt=t.tubeCount,Yt=t.capCount,Xt=t.shadowCount,Zt=t.ribbonCount,$t=t.lineOrder,en=t.nextOrder,tn=t.stripBase,nn=t.stripIndex,rn+=1,un=void 0,n.bindVertexArray(Mt),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Nt),n.bindVertexArray(null)},Sn,Cn=0,wn=(e,t,n)=>{for(let e=0;e<16;e+=1)vn[e]=n[e];gn(Gt,Kt,e,t)||(bn&&gn(bn.start,bn.sides,e,t)?xn():(Sn&&Gt&&Kt===Cn&&_n(Gt,Sn)&&xn(),En(e,t,n)))},Tn=(e,t,n)=>{let r=Sn!==void 0&&Gt!==void 0&&Kt===Cn&&_n(Gt,Sn);Sn=e.start.slice(0,e.count+1),Cn=t,gn(Gt,Kt,e,t)||bn&&gn(bn.start,bn.sides,e,t)||(r?En(e,t,n):(xn(),En(e,t,n),xn()))},En=(e,t,r)=>{let i=e.count;un=void 0;let a=fs(e.start,i,t);Jt=a.tubeCount,Yt=a.capCount,Xt=a.shadowCount,Zt=0;for(let t=0;t<i;t+=1){let n=e.start[t+1]-e.start[t];n>=2&&(Zt+=+(Zt>0)+2*n)}let o=new Uint32Array(a.index.length+Zt);o.set(a.index);for(let e=0;e<a.tubeCount;e+=3){let n=Math.floor(o[e]/t),r=Math.floor(o[e+1]/t),i=Math.floor(o[e+2]/t),a=Math.min(n,r,i);if(i===a)continue;let[s,c,l]=[o[e],o[e+1],o[e+2]];n===a?(o[e]=c,o[e+1]=l,o[e+2]=s):(o[e]=l,o[e+1]=s,o[e+2]=c)}$t.length<i&&($t=new Int32Array(i),en=new Int32Array(i)),mu(e,r,$t),tn=a.index.length,sn(e,$t,o,tn),nn=new Uint32Array(Zt),nn.set(o.subarray(tn)),rn+=1,n.bindVertexArray(Mt),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Nt),n.bufferData(n.ELEMENT_ARRAY_BUFFER,o,n.STATIC_DRAW),n.bindVertexArray(null),Gt=e.start.slice(0,i+1),Kt=t},Dn=(e,t)=>{let n=e.shadow;for(let r=0;r<e.count;r+=1){let i=e.start[r],a=e.start[r+1];for(let e=i;e<a;e+=1){let r=e>i?e-1:e,o=e+1<a?e+1:e,s=n[o*2]-n[r*2],c=n[o*2+1]-n[r*2+1],l=Math.hypot(s,c),u=e*Wc;t[u]=n[e*2],t[u+1]=n[e*2+1],t[u+2]=l>0?-c/l:0,t[u+3]=l>0?s/l:0}}},kn=(e,t,r,i)=>{n.bindTexture(n.TEXTURE_2D,e),i&&n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,Vc,r,0,n.RGBA,n.FLOAT,null),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Vc,r,n.RGBA,n.FLOAT,t)},An=null,jn=0,Mn,Nn=(e,t)=>{let n=t.count;if(e.length!==4*n)return!1;for(let r=0;r<n;r+=1){let n=t.start[r],i=t.start[r+1]-1;if(i<n){if(e[4*r]!==0||e[4*r+1]!==0||e[4*r+2]!==0||e[4*r+3]!==0)return!1}else if(!Object.is(e[4*r],t.center[3*n])||!Object.is(e[4*r+1],t.center[3*n+1])||!Object.is(e[4*r+2],t.center[3*i])||!Object.is(e[4*r+3],t.center[3*i+1]))return!1}return!0},Pn=(e,t)=>{let r=e.count;if(An??=n.createTexture(),n.activeTexture(l),n.bindTexture(n.TEXTURE_2D,An),jn===0&&An&&(n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)),t===void 0||t.l0.length!==r||r===0||!An)return n.activeTexture(n.TEXTURE0),!1;let i=typeof t.group==`string`?t.group:`all`,a=Mn;if(!(a!==void 0&&a.order===t.order&&a.starts===t.starts&&a.l0===t.l0&&a.group===i&&Nn(a.needles,e))){let a=new Float64Array(4*r),o=new Float64Array(r),s=t.mode===`ratio`;for(let n=0;n<r;n+=1){let r=e.start[n],i=e.start[n+1]-1;i>=r&&(a[4*n]=e.center[3*r],a[4*n+1]=e.center[3*r+1],a[4*n+2]=e.center[3*i],a[4*n+3]=e.center[3*i+1]);let c=t.l0[n],l=n<t.stretches.length?t.stretches[n]:0;o[n]=s?c*(1+l):c+l*t.unit}let c=xi({needles:a,lengths:o,order:t.order,starts:t.starts,group:i}),l=Math.max(1,Math.ceil(r/Vc)),u=new Float32Array(Vc*l*4);for(let e=0;e<r;e+=1)u[4*e]=c.groupFirst[e],u[4*e+1]=c.sign[e],u[4*e+2]=c.s0[e],u[4*e+3]=c.entry[e];l!==jn&&(n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,Vc,l,0,n.RGBA,n.FLOAT,null),jn=l),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Vc,l,n.RGBA,n.FLOAT,u),Mn={order:t.order,starts:t.starts,l0:t.l0,group:i,needles:a}}return n.activeTexture(n.TEXTURE0),!0},Ln=(e,t=!1)=>{let r=ru(e.background);n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.disable(n.SCISSOR_TEST),n.clearColor(r[0],r[1],r[2],t?0:r[3]),n.clearDepth(1),vt||n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT|(e.print?n.STENCIL_BUFFER_BIT:0))},Rn=(e,t,n,r,i,a)=>{let o=Z((t.mesh??{}).cameraFov,45),s=t.view,c=Z(s?.tilt,0),l=Z(s?.turn,0),u=Z(s?.zoom,1)>0?Z(s?.zoom,1):1,d=s?.center??{x:n/2,y:r/2},f=Math.max(0,Z(t.width,1)),p=0;if(i!==void 0)p=i;else for(let t=2;t<e.center.length;t+=3)e.center[t]>p&&(p=e.center[t]);return{camera:Xi({tilt:c,turn:l,zoom:u,center:d,cssW:n,cssH:r,fov:o,rScene:a?Ji(a,d):Yi(e,d),zLimit:p,width:f}),zoom:u,center:d,width:f,zLimit:p}},zn=new Float64Array,Bn=new Float64Array,Vn=new Float64Array,Hn=(e,t)=>{let n=Lc(t.mesh?.tuckRatio),r=e.band,i=e.bandNormal,a=Math.max(0,Z(t.band?.width,0))/2;if(!(n>0)||!(a>0)||!r||!i)return e;let o=(e.start[e.count]??0)*3;zn.length<o&&(zn=new Float64Array(o),Bn=new Float64Array(o),Vn=new Float64Array(o));let s=zn.subarray(0,o),c=Bn.subarray(0,o),l=Vn.subarray(0,o);return li(e.start,e.count,e.center,r,i,a,n,s,c,l)===0?e:{...e,center:s,band:c,bandNormal:l}},Un=null,Wn=0,Gn=new Float32Array,Kn=new Int32Array,Jn=new Float32Array(16),Yn=(e,t)=>{let n=t.fuzz?.amount;return typeof n==`number`&&Number.isFinite(n)&&n>0&&!!t.band&&!!e.band&&e.count>0&&(e.start[e.count]??0)>0},Xn=null,Zn=(e,t,{camera:i,zoom:a,center:o,width:s,transform:c})=>{let l=t.fuzz,u=t.band,d=e.start[e.count]??0,f=Math.max(1,Math.ceil(d*3/Vc)),p=f>Wn||!Un;p&&(Wn=Math.max(f,Wn),Gn=new Float32Array(Vc*Wn*4)),mi(e,Gn);let m=e.band,h=e.bandNormal;for(let e=0;e<d;e+=1){let t=e*12,n=m[e*3],r=m[e*3+1],i=m[e*3+2],a=Gn[t+4],o=Gn[t+5],s=Gn[t+6],c=h&&(o*i-s*r)*h[e*3]+(s*n-a*i)*h[e*3+1]+(a*r-o*n)*h[e*3+2]<0?-1:1;Gn[t+8]=c*n,Gn[t+9]=c*r,Gn[t+10]=c*i}n.activeTexture(r),Un||(Un=n.createTexture(),n.bindTexture(n.TEXTURE_2D,Un),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)),Un&&kn(Un,Gn,Wn,p),n.activeTexture(n.TEXTURE0),Kn.length<e.count&&(Kn=new Int32Array(e.count)),mu(e,i.view,Kn),z(i,Jn);let g=a*(i.fov>0?i.eye:1)*c,_=Er(e,l,s,Jn,g),v=Jr(t,fn),y=t.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},b=t.light?.elevation??Math.PI/4,x=i.view;return{frame:{items:e,order:Kn.subarray(0,e.count),fuzz:l,threadWidth:s,offsetX:Z(e.offsetX,0),offsetY:Z(e.offsetY,0),viewProj:Jn,nearScale:_.scale,pixelScale:g,transform:c,eye:i.fov>0?[o.x+x[2]*i.eye,o.y+x[6]*i.eye,x[10]*i.eye,1]:[x[2],x[6],x[10],0],light:[y.x*Math.cos(b),y.y*Math.cos(b),Math.sin(b)],color:t.material?.name===`glass`?ru(nu.test(u.glassColor??``)?u.glassColor:`#ffffff`):ru(u.front),ambient:v.ambient,diffuse:v.diffuse,...tu(t,`band`)?{glass:tu(t,`band`)}:{},sheen:eu(t),seam:ot,path:st??`precompute`,probe:ct,flow:e.flow,flowReach:typeof l.flowReach==`number`?l.flowReach:NaN,holeWindow:(typeof l.holeWindow==`number`?l.holeWindow:NaN)*s,onPrecompute:gt,exact:ut,lineBoxes:nr(e.count,t),band:{halfWidth:Math.max(0,Z(u.width,0))/2,thickness:yn(u.thickness),depth:tr(e,t,i.view)}},bounds:_.bounds}},Qn=(e,t,i)=>{let a=Xn;if(Xn=null,!t.fuzz||!t.band||!e.band||!Yn(e,t))return;_t=!0,yt(`hair`);let o;a?(o=a.frame,n.activeTexture(r),n.bindTexture(n.TEXTURE_2D,Un),n.activeTexture(n.TEXTURE0)):o=Zn(e,t,i).frame,pt??=Vo(n,Mt,Hc,Uc),pt.draw(o,vt),n.enable(n.BLEND),n.activeTexture(r),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),bt(`hair`)},$n=(e,t,i)=>{_t=!0,yt(`hair`);let a=Xn??Zn(e,t,i);Xn=a,n.activeTexture(r),n.bindTexture(n.TEXTURE_2D,Un),n.activeTexture(n.TEXTURE0),pt??=Vo(n,Mt,Hc,Uc),pt.draw(a.frame,vt,{behind:!0,keep:!0}),n.activeTexture(r),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),bt(`hair`)},er,tr=(e,t,n)=>{let r=e.band,i=e.bandNormal,a=Math.max(0,Z(t.band?.width,0))/2,o=yn(t.band?.thickness),s=e.start[e.count]??0,c=o>0&&i?(er=On(e,a,o,er)).thickness:void 0,l=0,u=-1/0,d=1/0;for(let t=0;t<s;t+=1){let o=c?c[t]:0;for(let s=0;s<4&&!(s>=2&&!c);s+=1){let c=s&1?-1:1,f=e.center[t*3]+c*r[t*3]*a+(s>=2?o*i[t*3]:0),p=e.center[t*3+1]+c*r[t*3+1]*a+(s>=2?o*i[t*3+1]:0),m=Math.max(0,e.center[t*3+2]+c*r[t*3+2]*a+(s>=2?o*i[t*3+2]:0));m>l&&(l=m);let h=n[2]*f+n[6]*p+n[10]*m+n[14];h>u&&(u=h),h<d&&(d=h)}}return{top:qn(t.view)||t.view===void 0,slot:1/(e.count+1),zMax:l,hi:u,lo:d,row:[n[2],n[6],n[10],n[14]]}},nr=(e,t)=>{let n=dt.subarray(0,e*6),r=Math.hypot(Math.max(0,Z(t.band?.width,0))/2,yn(t.band?.thickness))-Math.max(0,Z(t.width,0))/2;if(r>0&&Number.isFinite(r))for(let t=0;t<e*6;t+=1)n[t]+=t%6<3?-r:r;return n},rr=(e,t)=>{let n=t.fuzz?.shadow;return Yn(e,t)&&typeof n==`number`&&Number.isFinite(n)&&n>0&&Fn(t).kappaDark>0},ir=(e,t,i,a,o)=>{_t=!0;let s=Zn(t,i,a);Xn=s,pt??=Vo(n,Mt,Hc,Uc),mt??=rs(n),ft??=ds(n);let c=ft.targets([]),l=i.light?.elevation??Math.PI/4,u=vt?null:mt.draw(pt,{frame:s.frame,zLimit:o,tanBeta:Qt(Z(i.light?.size,0)),sinElevation:Z(Math.sin(l),0),bandScale:a.zoom*a.transform,zoom:a.zoom,bounds:s.bounds,hook:ht,exact:ut});if(n.activeTexture(r),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),!u||!c)return;n.enable(n.BLEND),n.blendEquation(e.equation),n.colorMask(!e.alphaOnly,!e.alphaOnly,!e.alphaOnly,!0);let d=ar(e.cloth,e.shadow,Fn(i),e.alphaOnly,i.fuzz.shadow);ft.compose(e.alphaOnly,e.cloth,d.color,vt,{...u,strength:d.strength},or(u,[]))},ar=(e,t,n,r,i)=>{if(r)return{color:t,strength:i};let a=1-n.kappaDark;return{color:[e[0]*a,e[1]*a,e[2]*a,1],strength:i}},or=(e,t)=>{let r=e?.box;if(!r)return null;let i=2.5*Math.max(e.scale,...t.map(e=>e.scale))+1,a=n.drawingBufferWidth,o=n.drawingBufferHeight,s=Math.min(a,Math.max(0,Math.floor(r[0]-i))),c=Math.min(o,Math.max(0,Math.floor(r[1]-i))),l=Math.min(a,Math.max(0,Math.ceil(r[2]+i))),u=Math.min(o,Math.max(0,Math.ceil(r[3]+i)));return[s,c,Math.max(1,l-s),Math.max(1,u-c)]},sr=(e,t)=>{if(Xn=null,dn??=Wr(n,u&&Ct(n)),!dn.ready(t,t.material,{color:ru,forceAlphaShadow:t.print!==void 0})){Yn(e,t)&&(_t=!0,pt??=Vo(n,Mt,Hc,Uc),pt.warm(st??`precompute`,_a(t)));return}Ln(t,t.print!==void 0);let r=Lt?.transform??1,i=n.drawingBufferWidth/r,a=n.drawingBufferHeight/r,{camera:o,zoom:s,center:c,width:l,zLimit:d}=Rn(e,t,i,a),f={camera:o,zoom:s,center:c,width:l,transform:r},p=Hn(e,t);dn.draw(p,t,ru,Jr(t,fn),o,t.material,{causticZero:rt,forceAlphaShadow:t.print!==void 0,afterShadow:t.print?()=>B(t,z(o,R)):void 0,...rr(p,t)?{joinShadow:e=>ir(e,p,t,f,d)}:{},...p.band&&Yn(p,t)&&tu(t,`band`)?{glassBehind:()=>$n(p,t,f)}:{}}),g=!0,Qn(p,t,f),hr(t),dn.provisional()&&(cr=e,lr=t,dr())},cr,lr,ur=!1,dr=()=>{if(ur)return;let e=globalThis.requestAnimationFrame;typeof e==`function`&&(ur=!0,e.call(globalThis,fr))},fr=()=>{ur=!1;let e=cr,t=lr;!e||!t||!dn?.provisional()||n.isContextLost?.()?(cr=void 0,lr=void 0):dn.linkSettled()?(cr=void 0,lr=void 0,Pr(e,t)):dr()},pr=``,mr=!1,hr=e=>{let t=e.material,n=t?.name===`glass`&&e.band?.glassMode===`scatter`,r=`${t?.name??`standard`}|${n}`;if(r===pr||mr)return;let i=globalThis.requestIdleCallback;typeof i==`function`&&(pr=r,mr=!0,i.call(globalThis,()=>{mr=!1,dn?.warm(t,n)},{timeout:100}))},gr=(e,t,r,i,a,l,u)=>{yt(`glass-target`);let d=t.start[t.count],f=n.drawingBufferWidth,p=n.drawingBufferHeight;Qe.length<d&&(Qe=new Float64Array(d),$e=new Int32Array(d*2),et=new Int32Array(d));let m=hu,h=gu;for(let e=0;e<d;e+=1)Qe[e]=h[e]-Gc;ha(m,Qe,t.start,t.count,Ll,$e),ga(t.start,t.count,Le,et);let g=Math.max(1,Math.ceil(d*Il/Vc));Xe.length<Vc*g*4&&(Xe=new Float32Array(Vc*g*4));let _=Xe,v=1/0,y=1/0,b=-1/0,x=-1/0;for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.start[e+1];for(let t=n;t<r;t+=1){let n=t===r-1,i=n?t:t+1,a=t*Il*4;_[a]=m[t*2],_[a+1]=m[t*2+1],_[a+2]=Qe[t],_[a+3]=2*e+ +!!n,_[a+4]=$e[t*2],_[a+5]=$e[t*2+1],_[a+6]=et[t],_[a+7]=0,_[a+8]=Ze[t*4],_[a+9]=Ze[t*4+1],_[a+10]=Ze[t*4+2],_[a+11]=Ze[t*4+3];let o=(Math.max(Qe[t],Qe[i])+Rl)*Math.SQRT2;for(let e of[t,i]){let t=m[e*2],n=m[e*2+1];t-o<v&&(v=t-o),t+o>b&&(b=t+o),n-o<y&&(y=n-o),n+o>x&&(x=n+o)}}}let S=Math.max(0,Math.floor(v)),C=Math.max(0,Math.floor(y)),w=Math.min(f,Math.ceil(b)),T=Math.min(p,Math.ceil(x));Ye=(Ye+1)%3,n.activeTexture(o);let E=qe[Ye];if(E?n.bindTexture(n.TEXTURE_2D,E):(E=n.createTexture(),qe[Ye]=E,n.bindTexture(n.TEXTURE_2D,E),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)),g>Je[Ye]&&(n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,Vc,g,0,n.RGBA,n.FLOAT,null),Je[Ye]=g),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Vc,g,n.RGBA,n.FLOAT,_),n.activeTexture(n.TEXTURE0),w>S&&T>C){let s=w-S,c=T-C;n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.viewport(0,0,f,p),n.enable(n.SCISSOR_TEST),n.scissor(S,C,s,c),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.clearColor(0,0,0,0),n.clearDepth(1),vt||n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.useProgram(e.line);for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=i.proj[r*4+t]*i.view[e*4+r];nt[e*4+t]=n}Ua(nt,tt);let m=i.view,h=r.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},g=r.light?.elevation??Math.PI/4,_=r.material,v=r.plyNormal;n.uniform1i(e.u.texWidth,Vc),n.uniform2f(e.u.viewport,f,p),n.uniformMatrix4fv(e.u.invViewProj,!1,tt),i.fov>0?n.uniform4f(e.u.eye,u.x+m[2]*i.eye,u.y+m[6]*i.eye,m[10]*i.eye,1):n.uniform4f(e.u.eye,m[2],m[6],m[10],0),n.uniform3f(e.u.light,h.x*Math.cos(g),h.y*Math.cos(g),Math.sin(g)),n.uniform3f(e.u.color,a[0],a[1],a[2]),n.uniform4f(e.u.ply,l.ply,l.plyPitch,l.plyContrast,l.plySlope),n.uniform4f(e.u.plyNormal,v?Z(v.gain,0):0,v?il[v.profile]??il.wave:0,v?Z(v.notch,0):0,+!!v),n.uniform4f(e.u.glass,Z(_?.tint,0),Z(_?.edge,1),Z(_?.mirror,0),Z(_?.gloss,0));let y=_?.dispersionMode===`shift`;n.uniform4f(e.u.glassB,Z(_?.sharpness,1),Z(_?.eta,1),t.count,y?Z(_?.secondShift,0):0),n.uniform4f(e.u.glassC,Z(_?.dispersion,0),Z(_?.secondGloss,0),Z(_?.secondWidth,0),+!!y),n.activeTexture(o),n.bindTexture(n.TEXTURE_2D,E),n.activeTexture(n.TEXTURE0),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),n.enable(n.DEPTH_TEST),n.depthFunc(n.NOTEQUAL),n.depthMask(!0),vt||n.drawArrays(n.TRIANGLES,0,6*d)}bt(`glass-target`),yt(`glass-compose`),w>S&&T>C&&(n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.DEPTH_TEST),n.useProgram(e.compose),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,e.absorb),n.activeTexture(c),n.bindTexture(n.TEXTURE_2D,e.reflect),n.uniform1i(e.which,0),n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.ONE),vt||n.drawArrays(n.TRIANGLES,0,3),n.uniform1i(e.which,1),n.blendFuncSeparate(n.ONE,n.ONE,n.ZERO,n.ONE),vt||n.drawArrays(n.TRIANGLES,0,3)),n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.SCISSOR_TEST),n.viewport(0,0,f,p);for(let e of[c,s,o])n.activeTexture(e),n.bindTexture(n.TEXTURE_2D,null);n.activeTexture(n.TEXTURE0),n.colorMask(!0,!0,!0,!0),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.depthMask(!0),n.depthFunc(n.LESS),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.bindVertexArray(null),bt(`glass-compose`)},_r=(e,t,r,i,a,o,l,u,d,f)=>{yt(`caustic-min`);let p=r.material,m=d(e);n.uniform1i(m.mode,Xc),n.uniform3f(e.c.light,l.x*Math.cos(u),l.y*Math.cos(u),Math.sin(u)),n.uniform4f(e.c.optics,Z(p?.eta,1),Z(p?.tint,0),Z(p?.causticGain,1),+!!rt),n.uniform3f(e.c.color,o[0],o[1],o[2]);let h=Z(p?.causticSamples,8);n.uniform1i(e.c.samples,Math.min(2147483647,Math.max(1,Math.round(h)))),n.uniform2f(e.c.kappa,i.kappa,i.kappaDark),n.uniform4f(e.c.cloth,a[0],a[1],a[2],a[3]),n.uniform1f(e.c.opacity,1),n.uniform1f(e.c.bend,Z(p?.causticBend,1)),n.uniform1f(e.c.dispersion,Z(p?.dispersion,0)),n.bindFramebuffer(n.FRAMEBUFFER,t.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),vt||(n.clearBufferfv(n.COLOR,0,Zl),n.clearBufferfv(n.COLOR,1,Ql)),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(c),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),n.disable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendEquation(n.MIN),n.uniform1i(e.c.phase,Kl),vt||n.drawElements(n.TRIANGLE_STRIP,Zt,n.UNSIGNED_INT,f),n.blendEquation(n.FUNC_ADD),bt(`caustic-min`),yt(`caustic-compose`),n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.BLEND),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,t.absorb),n.activeTexture(c),n.bindTexture(n.TEXTURE_2D,t.reflect),n.uniform1i(e.c.phase,ql),vt||n.drawElements(n.TRIANGLE_STRIP,Zt,n.UNSIGNED_INT,f),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),n.enable(n.BLEND),n.enable(n.DEPTH_TEST),bt(`caustic-compose`)},vr=e=>{if(!u)return!0;let t=e=>e!==void 0,n=D(),r=e.material?.name,i=r===`silk`?`silk`:r===`rubber`?`rubber`:r===`irid`?`irid`:r===`neon`?`neon`:`standard`,a=e.plyNormal?xe(i).poll():null;if(a===void 0?n=!1:a===null&&(r===`silk`&&!t(Ce.poll())&&(n=!1),r===`rubber`&&!t(oe.poll())&&(n=!1),r===`irid`&&!t(q.poll())&&(n=!1),r===`neon`&&!t(Y.poll())&&(n=!1)),r===`fiber`&&!t(ve.poll())&&(n=!1),je(e)&&(t(Ae.poll())&&Ie(!0)||(n=!1)),r===`glass`){let r=Ge.poll();r===void 0?n=!1:r&&(He.want(),Ke()===void 0&&!ze&&(n=!1),Fn(e).kappa>0&&!t(kt())&&(n=!1))}return e.print&&!t(j.poll())&&(n=!1),n},yr,br=!1,xr=()=>d.some(e=>e.pending())||(pt?.pending()??!1)||(mt?.pending()??!1)||(ft?.pending()??!1)||(dn?.pending()??!1),Sr=()=>[...d.map(e=>e.settle()),pt?.settle()??!0,mt?.settle()??!0,ft?.settle()??!0,dn?.settle()??!0].every(Boolean),Cr=()=>{if(!u||br||!xr())return;let e=globalThis.requestAnimationFrame;typeof e==`function`&&(br=!0,e.call(globalThis,wr))},wr=()=>{br=!1,n.isContextLost?.()||(t.inputPending?.()===!0?Cr():Sr()?(yr?.(),t.onProgramsRedrawn?.()):Cr())},Tr=()=>new Promise(e=>{if(!u){e();return}let r=globalThis.MessageChannel,i=typeof r==`function`?new r:void 0,a=()=>{i?i.port2.postMessage(0):setTimeout(s,0)},o=()=>{i?.port1.close(),e()},s=()=>{try{if(n.isContextLost?.()){o();return}if(xr()){Sr()&&(yr?.(),t.onProgramsRedrawn?.()),a();return}if(cr&&lr&&dn?.provisional()){dn.linkSettled()&&fr(),a();return}o()}catch(t){i?.port1.close(),console.error(t),e()}};i&&(i.port1.onmessage=s),s()}),Er=(e,t,n,r,i,a)=>{let o=null,s=1,c={amount:t.amount,length:Z(t.length,0),curl:Z(t.curl,0),lean:Z(t.lean,0),width:Z(t.width,0),tolerance:Z(t.tolerance,0)},l=n/2+3*Math.max(0,c.length)*n+Li(c,n),u=a?Array.from(a.lo):[1/0,1/0,1/0],d=a?Array.from(a.hi):[-1/0,-1/0,-1/0];a||(dt.length<e.count*6&&(dt=new Float64Array(e.count*6)),dt.fill(NaN,0,e.count*6));for(let t=0;!a&&t<e.count;t+=1){let n=e.start[t],r=e.start[t+1],i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0,f=r>n;for(let t=n;t<r;t+=1){let n=e.center[t*3],r=e.center[t*3+1],p=e.center[t*3+2];Number.isFinite(n)?(u[0]=Math.min(u[0],n),d[0]=Math.max(d[0],n),n<i&&(i=n),n>s&&(s=n)):f=!1,Number.isFinite(r)?(u[1]=Math.min(u[1],r),d[1]=Math.max(d[1],r),r<a&&(a=r),r>c&&(c=r)):f=!1,Number.isFinite(p)?(u[2]=Math.min(u[2],p),d[2]=Math.max(d[2],p),p<o&&(o=p),p>l&&(l=p)):f=!1}if(f){let e=t*6;dt[e]=i,dt[e+1]=a,dt[e+2]=o,dt[e+3]=s,dt[e+4]=c,dt[e+5]=l}}[...u,...d,l].every(Number.isFinite)&&(o={lo:u.map(e=>e-l),hi:d.map(e=>e+l)}),s=0;for(let e of[u[0]-l,d[0]+l])for(let t of[u[1]-l,d[1]+l])for(let n of[u[2]-l,d[2]+l]){let a=i/(r[3]*e+r[7]*t+r[11]*n+r[15]);!(a>=0)||!Number.isFinite(a)?s=1/0:s!==1/0&&(s=Math.max(s,a))}return{scale:s,bounds:o}},Dr=(e,t,n)=>{g=!1,Nr(e,t,n),g&&m===null&&(m=performance.now()),g&&!p&&(p=!0,jr(),Ar(t))},Or=(e,t,r,i=!1)=>{if(!n.isContextLost?.()){n.bindFramebuffer(n.FRAMEBUFFER,t.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.viewport(0,0,1,1);for(let e of[o,s,c])n.activeTexture(e),n.bindTexture(n.TEXTURE_2D,null);if(n.activeTexture(n.TEXTURE0),n.useProgram(e),i)for(let t of[`uPoints`,`uShadowPoints`,`uLines`,`uOrderTex`,`uCausticDark`,`uCausticBright`])n.uniform1i(n.getUniformLocation(e,t),Zi.glassAbsorb);n.bindVertexArray(r),n.drawArrays(n.TRIANGLES,0,3),n.bindVertexArray(null),n.useProgram(null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight)}},kr,Ar=e=>{if(!u||e.band||n.getExtension(`KHR_parallel_shader_compile`)===null||n.isContextLost?.())return;let r=globalThis.requestAnimationFrame;if(typeof r!=`function`)return;let i=e.material?.name,a=e=>e===`silk`?`silk`:e===`rubber`?`rubber`:e===`irid`?`irid`:e===`neon`?`neon`:`standard`,o=[],s=e=>e!==void 0,c=e=>{o.push(e)},l={silk:Ce,rubber:oe,irid:q,neon:Y},d=new Set;for(let n of[`standard`,`silk`,`rubber`,`irid`,`neon`,`fiber`,`glass`]){if(n===(i??`standard`))continue;let r=a(n);if(e.plyNormal){if(!d.has(r)&&r!==a(i)){d.add(r);let e=xe(r);c(()=>s(e.warm()))}}else{let e=l[n];e&&c(()=>s(e.warm()))}if(n===`fiber`&&c(()=>s(ve.warm())),n===`neon`&&c(()=>{let e=Ae.warm();return e===void 0||De.pending()&&!De.settle()?!1:e===null||Ie(!1)}),n===`glass`){let e=!1,n;c(()=>{let t=Ge.warm();if(t===void 0)return!1;if(t===null||ze)return e=!0,!0;if(Ve.pending()&&!Ve.settle())return!1;let r=Ke(1,1);return r===void 0&&!ze?!1:(e=!0,n=r,!0)}),c(()=>e?!n||ze?!0:t.inputSign?.()!==!0&&(Or(n.line,n,null),n=void 0,!0):!1),c(()=>{let n=kt(!0);return n===void 0?!1:n===null?!0:e?!Be||ze||At().gpu?!0:t.inputSign?.()!==!0&&(Or(n,Be,Mt,!0),!0):!1})}}if(o.length===0)return;kr=o;let f=0,p=()=>{if(kr!==o||n.isContextLost?.())return;if(t.inputPending?.()===!0||t.drawRequested?.()===!0||xr()){r.call(globalThis,p);return}let e=!1;for(let t=0;t<o.length;t+=1){if(t>=f){if(e||f>0)break;f=t+1,e=!0}o[t]()&&(o.splice(t,1),--f,--t)}o.length>0?r.call(globalThis,p):kr=void 0};r.call(globalThis,p)},jr=()=>{let e=h;h=void 0,e&&(ft??=ds(n),ft.targets(e),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight)),Mr()},Mr=()=>{let e=_;_=void 0;let t=v;if(v=!1,!(e===void 0&&!t||!Ct(n)||n.isContextLost?.())){if(e!==void 0){let t=Vr();t&&(t.warm(e),Br??=ca(n,Vc,Rc,tl,zr))}Lr()}},Nr=(e,t,u)=>{if(_t=!1,cr=void 0,lr=void 0,t.band&&e.band&&e.bandNormal){te=t.material?.name===`silk`,ae=t.material?.name===`rubber`,ce=t.material?.name===`irid`,pe=t.material?.name===`neon`,_e=!1,Re=t.material?.name===`glass`,U=!0,sr(e,t);return}if(y||(y=!0,Mr()),!vr(t))return;g=!0;let d=t.material;te=d?.name===`silk`,ae=d?.name===`rubber`,ce=d?.name===`irid`,pe=d?.name===`neon`,_e=d?.name===`fiber`,Re=d?.name===`glass`,U=!1;let f=e.start[e.count]??0;if(e.count===0||f===0){if(yt(`clear`),Ln(t,t.print!==void 0),bt(`clear`),t.print){let r=Lt?.transform??1,{camera:i}=Rn(e,t,n.drawingBufferWidth/r,n.drawingBufferHeight/r);B(t,z(i,R))}return}let m=Re?Ke():void 0,_=Fn(t),v=_.kappaDark>0,b=m&&_.kappa>0?jt():void 0,x=ru(t.background),S=In(x,_),E=[0,1,2].every(e=>S[e]<=x[e]),D=[0,1,2].every(e=>S[e]>=x[e]),O=t.print===void 0&&x[3]>=1&&(E||D);yt(`clear`),Ln(t,t.print!==void 0||!b&&v&&!O),bt(`clear`),yt(`prepare`);let k=Lt?.transform??1,A=n.drawingBufferWidth/k,j=n.drawingBufferHeight/k,M=t.mesh??{},N=Z(M.threadWiden,0),P=Z(M.threadMinRadius,Mc),F=Lc(M.tuckRatio),{camera:I,zoom:L,center:V,width:ee,zLimit:ne}=Rn(e,t,A,j,u?.zLimit,u?.box),ie=L*(I.fov>0?I.eye:1)*k,oe=u?.sides??fu(I,L,ee,k,N,P),W=!1,K=!1,le=!1;u?u.prepare(I.view,{camera:I,sides:oe,pixelScale:ie,width:ee,widen:N,minRadius:P,tuck:F}):Dt(`items`,()=>{let t=Math.max(1,Math.ceil(f*3/Vc));W=t>zt,W&&(zt=t,Rt=new Float32Array(Vc*t*4)),mi(e,Rt);let r=Math.max(1,Math.ceil(f/Vc));K=r>Ht,K&&(Ht=r,Bt=new Float32Array(Vc*r*Wc)),Dn(e,Bt);let i=Math.max(1,Math.ceil(Rc*e.count/Vc));le=i>Wt,le&&(Wt=i,Ut=new Float32Array(Vc*i*4)),m&&Ze.length<f*4&&(Ze=new Float64Array(f*4)),Su(e,Rt,Ut,I,{pixelScale:ie,radius:ee/2,widen:N,minRadius:P,fringe:Gc,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight,tuck:F},m?Ze:void 0),wn(e,oe,I.view),cn(e,I.view)});let q=()=>{if(an??=n.createBuffer(),!an)throw Error(`Unable to create reverse strip buffer`);if(n.bindVertexArray(Mt),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,an),on!==rn){let e=new Uint32Array(Zt);for(let t=0;t<Zt;t+=1)e[t]=nn[Zt-1-t];n.bufferData(n.ELEMENT_ARRAY_BUFFER,e,n.STATIC_DRAW),on=rn}},de=t.plyNormal,J=_e?ye():void 0,Y=de&&!J?Se(te?`silk`:ae?`rubber`:ce?`irid`:pe?`neon`:`standard`):null,he=Y?void 0:te?we():void 0,ge=Y||he?void 0:ae?se():void 0,ve=Y||he||ge?void 0:ce?ue():void 0,be=Y||he||ge||ve?void 0:pe?me():void 0,X=Y?.[0]??he??ge??ve??be??C,xe=Y?.[1]??(he?H:ge?re:ve?G:be?fe:void 0)??w,Ce=Y!==null&&te,Te=Y!==null&&ae,Ee=Y!==null&&ce,De=Y!==null&&pe;n.bindVertexArray(Mt),u?(n.activeTexture(r),n.bindTexture(n.TEXTURE_2D,Pt),n.activeTexture(i),n.bindTexture(n.TEXTURE_2D,Ft),n.activeTexture(a),n.bindTexture(n.TEXTURE_2D,It)):(Dt(`upload`,()=>{n.activeTexture(r),kn(Pt,Rt,zt,W),n.activeTexture(i),kn(Ft,Bt,Ht,K),n.activeTexture(a),kn(It,Ut,Wt,le)}),ln=void 0),n.activeTexture(n.TEXTURE0),z(I,pn);let Oe=2*I.depthExtent,ke=Jr(t,fn),Ae=t.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},Ne=t.light?.elevation??Math.PI/4,Pe=ru(t.layers[0]?.color??`#ffffff`),Ie=I.view,Le=Qt(Z(t.light?.size,0)),ze=Z(Math.sin(Ne),0),Be=({program:e,u:t,rubber:r,plyNormal:i,irid:a,neon:o,fiber:s})=>{if(n.useProgram(e),n.uniform1i(t.points,Zi.points),n.uniform1i(t.shadowPoints,Zi.shadow),n.uniform1i(t.lines,Zi.lines),n.uniform1i(t.texWidth,Vc),n.uniform1i(t.sides,oe),n.uniformMatrix4fv(t.viewProj,!1,pn),n.uniform1f(t.pixelScale,ie),n.uniform1f(t.radius,ee/2),n.uniform1f(t.widen,N),n.uniform1f(t.minRadius,P),n.uniform3f(t.plane,V.x,V.y,Oe),n.uniform4f(t.shading,ke.ambient,ke.diffuse,ke.specular,ke.shininess),n.uniform3f(t.light,Ae.x*Math.cos(Ne),Ae.y*Math.cos(Ne),Math.sin(Ne)),n.uniform3f(t.color,Pe[0],Pe[1],Pe[2]),n.uniform4f(t.ply,ke.ply,ke.plyPitch,ke.plyContrast,ke.plySlope),I.fov>0?n.uniform4f(t.eye,V.x+Ie[2]*I.eye,V.y+Ie[6]*I.eye,Ie[10]*I.eye,1):n.uniform4f(t.eye,Ie[2],Ie[6],Ie[10],0),de&&i&&n.uniform4f(i,Z(de.gain,0),il[de.profile]??il.wave,Z(de.notch,0),0),(he||Ce)&&d&&(n.uniform4f(t.silk,Z(d.gloss,0),Math.max(0,Z(d.sharpness,0)),Z(d.shift,0),Math.min(1,Math.max(0,Z(d.dim,0)))),n.uniform1f(t.streak,Math.max(0,Z(d.streak,zc)))),(ge||Te)&&d&&r&&n.uniform3f(r,Z(d.gloss,0),Math.max(0,Z(d.sharpness,0)),Z(d.rim,0)),(ve||Ee)&&d&&a){let e=Vt(d);n.uniform4f(a[0],e.a[0],e.a[1],e.a[2],e.a[3]),n.uniform4f(a[1],e.b[0],e.b[1],e.b[2],e.b[3])}if((be||De)&&d&&o){let e=qt(d).neon;n.uniform4f(o,e[0],e[1],e[2],e[3])}if(J&&d&&s){let e=gi(d);n.uniform4f(s[0],e.fiber[0],e.fiber[1],e.fiber[2],0),n.uniform4f(s[1],e.leak[0],e.leak[1],e.leak[2],e.leak[3]),n.uniform1i(s[2],Qi)}return n.uniform4f(t.shadowColor,S[0],S[1],S[2],S[3]),n.uniform1f(t.fringe,Gc),n.uniform4f(t.penumbra,Le,ze,Ae.x,Ae.y),n.uniform1f(t.tuck,F),n.uniform3f(t.cloth,x[0],x[1],x[2]),n.uniform2f(t.viewport,n.drawingBufferWidth,n.drawingBufferHeight),n.uniform1i(t.orderTex,Zi.glassWindow),n.uniform1i(t.remapP,u?.remap?u.remap.points:0),n.uniform1i(t.orderRow0,u?.remap?u.remap.row0:0),t};u?.remap&&(n.activeTexture(o),n.bindTexture(n.TEXTURE_2D,u.remap.texture),n.activeTexture(n.TEXTURE0));let Ve=Be(xe),He=Be(X);n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);let Ue=Uint32Array.BYTES_PER_ELEMENT,We=(Jt+Yt+Xt)*Ue,Ge=u?.remap?e.count*(2*u.remap.points-2)*3:0,qe=()=>{u?.remap?n.drawArrays(n.TRIANGLES,0,Ge):n.drawElements(n.TRIANGLE_STRIP,Zt,n.UNSIGNED_INT,We)},Je=t.fuzz,Ye=Je!==void 0&&Number.isFinite(Je.amount)&&Je.amount>0&&!t.band&&!_e,Xe=Je&&Ye?Er(e,Je,ee,pn,ie,u?.centerBox):null,Qe=Xe?Xe.scale:1,$e=Xe?Xe.bounds:null,et=Je&&Ye?{items:e,order:$t.subarray(0,e.count),fuzz:Je,threadWidth:ee,offsetX:Z(e.offsetX,0),offsetY:Z(e.offsetY,0),viewProj:pn,nearScale:Qe,pixelScale:ie,transform:k,eye:I.fov>0?[V.x+Ie[2]*I.eye,V.y+Ie[6]*I.eye,Ie[10]*I.eye,1]:[Ie[2],Ie[6],Ie[10],0],light:[Ae.x*Math.cos(Ne),Ae.y*Math.cos(Ne),Math.sin(Ne)],color:Pe,ambient:ke.ambient,diffuse:ke.diffuse,...m&&tu(t,`round`)?{glass:tu(t,`round`)}:{},sheen:eu(t),seam:ot,path:st??`precompute`,probe:ct,flow:u?.flow??e.flow,flowReach:typeof Je.flowReach==`number`?Je.flowReach:NaN,holeWindow:(typeof Je.holeWindow==`number`?Je.holeWindow:NaN)*ee,onPrecompute:gt,tuck:{ratio:F,widen:N,minRadius:P},...u?.orderSet?{orderSet:u.orderSet}:{},exact:ut,...u?.centerBox?{}:{lineBoxes:dt.subarray(0,e.count*6)}}:null,tt=et&&_.kappaDark>0&&typeof Je?.shadow==`number`&&Number.isFinite(Je.shadow)&&Je.shadow>0?Je.shadow:0;if(bt(`prepare`),b&&m){if(_r(b,m,t,_,x,Pe,Ae,Ne,Be,We),et&&tt>0&&!vt){_t=!0,pt??=Vo(n,Mt,Hc,Uc),mt??=rs(n),ft??=ds(n),yt(`shadow`);let e=ft.targets([]),t=mt.draw(pt,{frame:et,zLimit:ne,tanBeta:Le,sinElevation:ze,bandScale:L*k,zoom:L,bounds:$e,hook:ht,exact:ut});if(t&&e){n.enable(n.BLEND),n.blendEquation(D&&!E?n.MAX:n.MIN),n.colorMask(!0,!0,!0,!0);let e=ar(x,S,_,!1,tt);ft.compose(!1,x,e.color,vt,{...t,strength:e.strength},or(t,[]))}n.useProgram(b.program),n.bindVertexArray(Mt),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.blendEquation(n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.colorMask(!0,!0,!0,!0),n.enable(n.BLEND),n.enable(n.DEPTH_TEST),bt(`shadow`)}}else if(v){let e=lt&&!m?as(t.shadow?.coreDownscale,t.shadow?.penumbraDownscale,Le>0&&ze>0):null,r=!!et&&tt>0&&!vt,i=!!(e||r);i&&!p&&(h=e??[]);let a=i&&p;a&&(ft??=ds(n));let o=!!ft&&a,s=o?ft.targets(e??[]):null,c=s&&s.length>0?s:null;o&&n.useProgram(X.program);let l=!O,u=O&&E?n.MIN:n.MAX;yt(`shadow`),n.disable(n.DEPTH_TEST),l&&n.colorMask(!1,!1,!1,!0),n.blendEquation(u);let d=O?el:Xc;if(!c)n.uniform1i(He.mode,d),vt||qe();else{let e=e=>{n.uniform4f(He.shadowSplit,e.scale,e.kx,e.ky,0),n.uniform4f(He.shadowPiece,+!!e.cut,e.shrink,+!!e.weight,0),n.uniform1f(He.fringe,Gc*e.scale),vt||qe()};n.uniform1i(He.mode,d);for(let t of c)t.framebuffer===null&&e(t);ft.clear(vt),n.uniform1i(He.mode,Xc),n.blendEquation(n.MAX);for(let t of c)t.framebuffer!==null&&(n.bindFramebuffer(n.FRAMEBUFFER,t.framebuffer),n.viewport(0,0,t.width,t.height),n.colorMask(!0,!0,!0,!0),e(t));n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.uniform4f(He.shadowSplit,0,0,0,0),n.uniform4f(He.shadowPiece,0,0,0,0),n.uniform1f(He.fringe,Gc)}let f=null;if(r&&et&&!vt&&(_t=!0,pt??=Vo(n,Mt,Hc,Uc),mt??=rs(n),f=mt.draw(pt,{frame:et,zLimit:ne,tanBeta:Le,sinElevation:ze,bandScale:L*k,zoom:L,bounds:$e,hook:ht,exact:ut}),n.useProgram(X.program),n.bindVertexArray(Mt),n.enable(n.BLEND),n.blendEquation(u),n.colorMask(!l,!l,!l,!0)),(c||f)&&ft){n.enable(n.BLEND),n.blendEquation(u),n.colorMask(!l,!l,!l,!0);let e=or(f,c??[]),t=ar(x,S,_,l,tt);ft.compose(l,x,f?t.color:S,vt,f?{...f,strength:t.strength}:void 0,e),n.useProgram(X.program),n.bindVertexArray(Mt)}n.blendEquation(n.FUNC_ADD),l&&(n.colorMask(!0,!0,!0,!0),n.blendFuncSeparate(n.DST_ALPHA,n.ONE_MINUS_DST_ALPHA,t.print?n.ZERO:n.ONE,t.print?n.ONE:n.ZERO),n.uniform1f(He.fillAlpha,x[3]),n.uniform1i(He.mode,$c),vt||n.drawArrays(n.TRIANGLES,0,3),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE)),n.enable(n.DEPTH_TEST),bt(`shadow`)}let nt=b&&m&&t.print?(e,r)=>{let i=ru(t.print.color);return n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.disable(n.DEPTH_TEST),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,m.absorb),n.activeTexture(c),n.bindTexture(n.TEXTURE_2D,m.reflect),n.activeTexture(n.TEXTURE0),n.useProgram(b.program),n.bindVertexArray(Mt),n.uniform1i(b.c.phase,ql),n.uniform4f(b.c.cloth,i[0],i[1],i[2],i[3]),n.uniform1f(b.c.opacity,e),n.enable(n.STENCIL_TEST),e<1?(n.stencilMask(2),n.stencilFunc(n.EQUAL,3,1),n.stencilOp(n.KEEP,n.KEEP,n.REPLACE),n.colorMask(!1,!1,!1,!1),n.disable(n.BLEND),vt||qe(),n.colorMask(!0,!0,!0,!0),n.useProgram(r.program),n.bindVertexArray(r.vao),n.stencilMask(0),n.stencilFunc(n.EQUAL,1,3),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.uniform1i(r.cover,1),n.uniform4f(r.color,i[0],i[1],i[2],e),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),vt||n.drawArrays(n.TRIANGLES,0,3),n.useProgram(b.program),n.bindVertexArray(Mt),n.stencilMask(2),n.stencilFunc(n.NOTEQUAL,0,2),n.stencilOp(n.KEEP,n.KEEP,n.ZERO),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),q(),vt||n.drawElements(n.TRIANGLE_STRIP,Zt,n.UNSIGNED_INT,0),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Nt)):(n.stencilMask(0),n.stencilFunc(n.NOTEQUAL,0,1),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ZERO,n.ZERO,n.ONE),vt||qe()),n.stencilMask(0),n.stencilFunc(n.NOTEQUAL,0,1),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.bindVertexArray(r.vao),n.useProgram(r.program),!0}:void 0;B(t,pn,nt,nt!==void 0);let rt=e=>{n.bindVertexArray(Mt),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),n.depthMask(!0),n.colorMask(!1,!1,!1,!1),vt||n.clear(n.DEPTH_BUFFER_BIT),e&&(n.useProgram(T.program),n.uniform1i(T.u.mode,Yc),n.uniformMatrix4fv(T.u.viewProj,!1,pn),n.uniform3f(T.u.plane,V.x,V.y,Oe),vt||n.drawArrays(n.TRIANGLE_STRIP,0,4)),n.useProgram(X.program),n.enable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.CULL_FACE),n.cullFace(n.BACK),n.uniform1i(He.mode,Jc),vt||n.drawElements(n.TRIANGLES,Jt,n.UNSIGNED_INT,0),n.disable(n.CULL_FACE),Yt>0&&(n.uniform1i(He.mode,Zc),vt||n.drawElements(n.TRIANGLES,Yt,n.UNSIGNED_INT,Jt*Ue)),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.colorMask(!0,!0,!0,!0),n.disable(n.DEPTH_TEST),n.bindVertexArray(null)};if(m){et&&(_t=!0,yt(`hair`),pt??=Vo(n,Mt,Hc,Uc),rt(!1),pt.draw(et,vt,{behind:!0,keep:!0}),n.bindVertexArray(Mt),bt(`hair`)),gr(m,e,t,I,Pe,ke,V),et&&(_t=!0,yt(`hair`),rt(!0),pt??=Vo(n,Mt,Hc,Uc),pt.draw(et,vt),bt(`hair`));return}let it=(e,t)=>{n.depthFunc(e),n.colorMask(t,t,t,t),n.depthMask(!t),vt||qe()};if(yt(`cloth`),n.useProgram(T.program),n.uniform1i(T.u.mode,Yc),n.uniformMatrix4fv(T.u.viewProj,!1,pn),n.uniform3f(T.u.plane,V.x,V.y,Oe),n.depthMask(!0),n.depthFunc(n.LESS),vt||n.clear(n.DEPTH_BUFFER_BIT),n.colorMask(!1,!1,!1,!1),vt||n.drawArrays(n.TRIANGLE_STRIP,0,4),n.colorMask(!0,!0,!0,!0),bt(`cloth`),yt(`tube`),J){let t=Pn(e,u?.flow??e.flow),r=Be(J),i=gi(d??{});t||n.uniform4f(J.fiber?.[1]??null,i.leak[0],i.leak[1],0,i.leak[3]),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),n.depthMask(!1),n.enable(n.BLEND);for(let e of[!1,!0])e?n.blendFuncSeparate(n.ONE,n.ONE,n.ZERO,n.ONE):n.blendFuncSeparate(n.DST_COLOR,n.ZERO,n.ZERO,n.ONE),n.uniform4f(J.fiber?.[0]??null,i.fiber[0],i.fiber[1],i.fiber[2],+!!e),n.enable(n.CULL_FACE),n.cullFace(n.BACK),n.uniform1i(r.mode,Jc),vt||n.drawElements(n.TRIANGLES,Jt,n.UNSIGNED_INT,0),n.disable(n.CULL_FACE),Yt>0&&(n.uniform1i(r.mode,Zc),vt||n.drawElements(n.TRIANGLES,Yt,n.UNSIGNED_INT,Jt*Ue));n.depthMask(!0),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.bindVertexArray(null),n.activeTexture(l),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),bt(`tube`);return}n.useProgram(X.program),n.enable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.CULL_FACE),n.cullFace(n.BACK),n.uniform1i(He.mode,Jc),vt||n.drawElements(n.TRIANGLES,Jt,n.UNSIGNED_INT,0),n.disable(n.CULL_FACE),Yt>0&&(n.uniform1i(He.mode,Zc),vt||n.drawElements(n.TRIANGLES,Yt,n.UNSIGNED_INT,Jt*Ue)),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),bt(`tube`),yt(`ribbon`),n.useProgram(xe.program),n.uniform1i(Ve.mode,Qc),n.uniform1i(Ve.ribbonPass,0),n.depthFunc(n.LESS),n.depthMask(!0),n.colorMask(!0,!0,!0,!0),vt||qe(),n.uniform1i(Ve.ribbonPass,3),it(n.LESS,!0),n.depthMask(!0),n.depthFunc(n.LESS),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.bindVertexArray(null),bt(`ribbon`),et&&(_t=!0,yt(`hair`),pt??=Vo(n,Mt,Hc,Uc),pt.draw(et,vt),bt(`hair`));let at=t.glow,xt=X.glowEmit;if(at&&!t.band&&pe&&(be||De)&&xt){let e=Math.max(0,Z(at.strength,0)),r=Math.max(0,Z(at.illum,0)),i=wi(at.blend),a=je(t)?Me():void 0;if(a){if(yt(`glow`),!vt){let t=n.drawingBufferWidth,l=n.drawingBufferHeight,u=Number.isFinite(at.scale)?Math.max(1,at.scale):1,d=Math.max(1,Math.round(t/u)),f=Math.max(1,Math.round(l/u)),p=Math.min(Ci(at.radius,k,L,u),Math.max(1,Math.floor(Math.log2(Math.max(d,f))))),m=Fe(a,d,f,p)?a.emit:void 0;if(m){let u=d/t;n.bindFramebuffer(n.FRAMEBUFFER,m.framebuffer),n.viewport(0,0,d,f),n.disable(n.SCISSOR_TEST),n.disable(n.BLEND),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.bindVertexArray(Mt),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),n.useProgram(T.program),n.colorMask(!1,!1,!1,!1),n.drawArrays(n.TRIANGLE_STRIP,0,4),n.colorMask(!0,!0,!0,!0),n.useProgram(X.program),n.uniform2f(He.viewport,d,f),n.uniform1f(He.pixelScale,ie*u),n.uniform1f(He.widen,N*u),n.uniform1f(He.minRadius,P*u),n.uniform1i(xt,1),n.enable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.CULL_FACE),n.cullFace(n.BACK),n.uniform1i(He.mode,Jc),n.drawElements(n.TRIANGLES,Jt,n.UNSIGNED_INT,0),n.disable(n.CULL_FACE),Yt>0&&(n.uniform1i(He.mode,Zc),n.drawElements(n.TRIANGLES,Yt,n.UNSIGNED_INT,Jt*Ue)),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.disable(n.DEPTH_TEST),n.uniform2f(He.viewport,t,l),n.uniform1f(He.pixelScale,ie),n.uniform1f(He.widen,N),n.uniform1f(He.minRadius,P),n.uniform1i(xt,0),n.bindVertexArray(a.vao),n.useProgram(a.down),n.activeTexture(o);let p=m;for(let e of a.downs)n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),n.viewport(0,0,e.width,e.height),n.bindTexture(n.TEXTURE_2D,p.texture),n.uniform2f(a.d.texel,1/p.width,1/p.height),n.uniform2f(a.d.outSize,e.width,e.height),n.drawArrays(n.TRIANGLES,0,3),p=e;let h=a.downs.length;h>=2&&n.useProgram(a.up);for(let e=h-2;e>=0;--e){let t=e===h-2?a.downs[h-1]:a.ups[e+1],r=a.ups[e];n.bindFramebuffer(n.FRAMEBUFFER,r.framebuffer),n.viewport(0,0,r.width,r.height),n.activeTexture(o),n.bindTexture(n.TEXTURE_2D,t.texture),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,a.downs[e].texture),n.uniform2f(a.u.texel,1/t.width,1/t.height),n.uniform2f(a.u.outSize,r.width,r.height),n.drawArrays(n.TRIANGLES,0,3)}let g=h>=2?a.ups[0]:a.downs[0],_=Math.min(h-1,Math.max(0,h-3)),v=_<h-1?a.ups[_]:a.downs[_];n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,t,l),n.useProgram(a.compose),n.activeTexture(o),n.bindTexture(n.TEXTURE_2D,g.texture),n.activeTexture(s),n.bindTexture(n.TEXTURE_2D,v.texture),n.activeTexture(c),n.bindTexture(n.TEXTURE_2D,m.texture),n.uniform2f(a.c.size,t,l),n.uniform3f(a.c.cloth,x[0],x[1],x[2]),n.uniform1f(a.c.gain,e/h),n.uniform1f(a.c.illum,r/(h-_)),n.uniform1i(a.c.tint,+(i===`tint`)),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),i===`tint`?n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA):i===`screen`?n.blendFuncSeparate(n.ONE_MINUS_DST_COLOR,n.ONE,n.ONE,n.ONE):n.blendFuncSeparate(n.ONE,n.ONE,n.ONE,n.ONE),n.drawArrays(n.TRIANGLES,0,3),n.disable(n.BLEND);for(let e of[c,s,o])n.activeTexture(e),n.bindTexture(n.TEXTURE_2D,null);n.activeTexture(n.TEXTURE0),n.bindVertexArray(null)}}bt(`glow`)}}},Pr=(e,t,n)=>{yr=()=>Pr(e,t),Tt(n,()=>Dr(e,t)),Cr()},Fr,Ir,Lr=()=>{if(Fr!==void 0)return Fr;if(!b())return v=!0,`wait`;Ir??=Cs(n,Vc,Rc);let e=Ir.poll();return e===void 0?`wait`:(Fr=e,e)},Rr,zr={checkFramebuffer:!1},Br,Vr=()=>{if(Rr===void 0)try{Rr=jc(n,Vc,Rc),Rr&&!Br&&b()&&(Br=ca(n,Vc,Rc,tl,zr))}catch(e){console.error(e),Rr=null}return Rr},Hr,Ur,Gr=(e,t,r)=>{let i=(e,t)=>{n.bindTexture(n.TEXTURE_2D,e),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,Vc,t,0,n.RGBA,n.FLOAT,null),n.bindTexture(n.TEXTURE_2D,null)};e>zt&&(zt=e,Rt=new Float32Array(Vc*e*4),i(Pt,e)),t>Ht&&(Ht=t,Bt=new Float32Array(Vc*t*Wc),i(Ft,t)),r>Wt&&(Wt=r,Ut=new Float32Array(Vc*r*4),i(It,r))},Kr=(e,t,r)=>{let i=t.mesh??{},a=t.view;return[e,n.drawingBufferWidth,n.drawingBufferHeight,r,a?.tilt,a?.turn,a?.zoom,a?.center?.x,a?.center?.y,i.cameraFov,i.threadWiden,i.threadMinRadius,i.tuckRatio,t.width]},qr=function*(e,t,r,i,a){let o=e.levels,s=o.length,c=o[0],l=c.start[c.count]??0,u=c.count,d=n.drawingBufferWidth/i,f=n.drawingBufferHeight/i,p=t.mesh??{},m=Z(p.threadWiden,0),h=Z(p.threadMinRadius,Mc),g=Lc(p.tuckRatio),_=[];for(let e of o)_.push(Rn(e,t,d,f)),yield;let v=Float64Array.from(_,e=>e.zLimit),y=0;for(let e=1;e<s;e+=1)v[e]>v[y]&&(y=e);let b=fu(_[y].camera,_[y].zoom,_[y].width,i,m,h),x=0;for(let e=0;e<u;e+=1){let t=c.start[e+1]-c.start[e];t>=2&&(x+=+(x>0)+2*t)}let S=Math.max(1,Math.ceil(l*3/Vc)),C=Math.max(1,Math.ceil(l/Vc)),w=Math.max(1,Math.ceil(Rc*u/Vc)),T=Vc*S*4,E=Vc*C*Wc,D=Vc*w*4,O=new Uint32Array(x*s),k=[],A=new Float64Array(6*s);for(let e=0;e<s;e+=1){let t=o[e];A.fill(1/0,6*e,6*e+3),A.fill(-1/0,6*e+3,6*e+6);for(let n=0;n<l;n+=1)for(let r=0;r<3;r+=1){let i=t.center[n*3+r];Number.isFinite(i)&&(i<A[6*e+r]&&(A[6*e+r]=i),i>A[6*e+3+r]&&(A[6*e+3+r]=i))}let n=new Int32Array(t.count);mu(t,_[e].camera.view,n),k.push(n),sn(t,n,O,e*x),yield}let j=e.layers?.items??o,M=j.length,N=e.layers?.knots;if(!N){N=new Float32Array(M*u);for(let t=0;t<u;t+=1)for(let n=0;n<M;n+=1)N[t*M+n]=e.stretches[n]}let P=new Int32Array(u);for(let e=0;e<u;e+=1){let t=1;for(;t<M&&N[e*M+t]>N[e*M+t-1];)t+=1;P[e]=t}let F=u>0?c.start[1]-c.start[0]:0,I=F>0;for(let e=0;I&&e<u;e+=1)c.start[e]!==e*F&&(I=!1);I&&c.start[u]!==u*F&&(I=!1);let L=a.createSet(N,M,{points:S,shadow:C,lines:w},l,u,e.stackLift),R=!1;try{let t=new Float32Array(T),o=new Float32Array(E),c=new Float32Array(D);for(let e=0;e<M;e+=1){yield;let r=j[e],{camera:l,zoom:d,width:f}=_[Math.min(e,s-1)],p={pixelScale:d*(l.fov>0?l.eye:1)*i,radius:f/2,widen:m,minRadius:h,fringe:Gc,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight,tuck:g};if(t.fill(0),o.fill(0),c.fill(0),!I)mi(r,t),Dn(r,o),Su(r,t,c,l,p);else{let n=[];for(let t=0;t<u;t+=1)P[t]>e&&n.push(t);for(let e=0;e<n.length;e+=128){let i=n.slice(e,e+128),a=i.length,s={count:a,start:Uint32Array.from({length:a+1},(e,t)=>t*F),center:new Float64Array(a*F*3),shadow:new Float64Array(a*F*2),normal:new Float64Array(a*F*2),lightSide:new Float64Array(a*F)};i.forEach((e,t)=>{let n=e*F;s.center.set(r.center.subarray(n*3,(n+F)*3),t*F*3),s.shadow.set(r.shadow.subarray(n*2,(n+F)*2),t*F*2),s.normal.set(r.normal.subarray(n*2,(n+F)*2),t*F*2),s.lightSide.set(r.lightSide.subarray(n,n+F),t*F)});let u=new Float32Array(a*F*12),d=new Float32Array(a*F*Wc),f=new Float32Array(a*Rc*4);mi(s,u),Dn(s,d),Su(s,u,f,l,p),i.forEach((e,n)=>{let r=(e-n)*F;t.set(u.subarray(n*F*12,(n+1)*F*12),e*F*12);for(let r=0;r<F;r+=1)t[(e*F+r)*12+7]+=2*(e-n);o.set(d.subarray(n*F*Wc,(n+1)*F*Wc),e*F*Wc);let i=e*Rc*4;c.set(f.subarray(n*Rc*4,(n+1)*Rc*4),i),c[i+9]+=r,c[i+10]+=r}),yield}}for(let[n,r,i]of[[`points`,S,t],[`shadow`,C,o],[`lines`,w,c]])for(let t=0;t<r;t+=16)a.uploadRows(L,n,e,t,Math.min(16,r-t),i),yield}yield;let l=n.createBuffer();if(!l)throw Error(`Unable to create stretch strip buffer`);let d=n.getParameter(n.VERTEX_ARRAY_BINDING);n.bindVertexArray(null);let f=n.getParameter(n.ELEMENT_ARRAY_BUFFER_BINDING);return n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,l),n.bufferData(n.ELEMENT_ARRAY_BUFFER,O,n.STATIC_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,f),n.bindVertexArray(d),R=!0,{key:r,levels:e.stretches,zLimits:v,sides:b,orders:k,boxes:A,strips:O,ribbon:x,stripBuffer:l,set:L,pointRows:S,shadowRows:C,lineRows:w,orderLevel:-1,generation:-1}}finally{R||a.deleteSet(L)}},Xr=Vc,Zr=function*(e,t,r,i,a,o,s){let c=e.gpu,l=c.count,u=c.wire.points,d=l*u,f=e.stretches,p=f.length,m=e.levels[0],h=n.drawingBufferWidth/i,g=n.drawingBufferHeight/i,_=t.mesh??{},v=Z(_.threadWiden,0),y=Z(_.threadMinRadius,Mc),x=Lc(_.tuckRatio),S=qi(m),C=function*(){let e=globalThis.requestAnimationFrame;if(typeof e!=`function`)return;let t=!1;for(e.call(globalThis,()=>{t=!0});!t;)yield`wait`},w=function*(){for(o.fence();!o.fenceDone();)yield`wait`;for(yield*C();o.pullNext();)yield`wait`};if(o.inputsOwner()!==c.inputs)throw Error(`stretchGpu: 線ごとの入力がこの表のものでない`);for(;!b();)yield`wait`;Br||=ca(n,Vc,Rc,tl,zr);let T=Br;for(;;){let e=o.programsReady(c.wire.model),t=T.ready();if(e&&t)break;yield`wait`}o.begin(l,c.wire);let E,D=!1;try{for(let e=0;e<l;e+=Xr)o.bound(e,Math.min(l,e+Xr));yield;for(let e=0;e<l;e+=Xr)o.knots(f,e,Math.min(l,e+Xr),c.knots),yield;let e=Rn(m,t,h,g,0,S).camera.view;for(let t=0;t<p;t+=1)o.solve(f[t],-1),o.shape(),o.reduceBox(t),o.sort(t,p,e),yield;o.stageBoxes(),o.stageKnots(),yield*w();let s=Float64Array.from(o.readBoxes(p)),_=[];for(let e=0;e<p;e+=1){let n=s[6*e+5];_.push(Rn(m,t,h,g,Number.isFinite(n)&&n>0?n:0,S))}let b=Float64Array.from(_,e=>e.zLimit),C=0;for(let e=1;e<p;e+=1)b[e]>b[C]&&(C=e);let O=fu(_[C].camera,_[C].zoom,_[C].width,i,v,y),k=o.readKnots(),A=p;for(let e=0;e<l;e+=1){let t=1;for(;t<32&&k[e*32+t]>k[e*32+t-1];)t+=1;t>A&&(A=t)}A=Math.min(A,32);let j=new Float32Array(l*A);for(let e=0;e<l;e+=1)for(let t=0;t<A;t+=1)j[e*A+t]=k[e*32+Math.min(t,31)];let M=Math.max(1,Math.ceil(d*3/Vc)),N=Math.max(1,Math.ceil(d/Vc)),P=Math.max(1,Math.ceil(Rc*l/Vc));E=a.createEmptySet(A,{points:M,shadow:N,lines:P},d,l);let F=a.textures(E),I=T.pass();if(!I)throw Error(`stretchGpu: 縁の印の pass を作れない`);let L=new Float32Array(16);for(let e=0;e<A;e+=1){let{camera:t,zoom:r,width:a}=_[Math.min(e,p-1)];o.solve(0,e),o.shape(),o.pack(x,c.light,{texture:F.shadow,layer:e,rows:N},e,A),I.setBaseTextures(o.basePoints(),o.baseLines(),d,l),I.run({viewProj:z(t,L),pixelScale:r*(t.fov>0?t.eye:1)*i,radius:a/2,widen:v,minRadius:y,tuck:x,fringe:Gc,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight},{points:F.points,pointRows:M,lines:F.lines,lineRows:P,pointLayer:e,lineLayer:e}),yield}o.writeKnots(F.lineE,F.eRows,A),o.stageOrders(p),o.stageZ(A),yield*w();let R=o.readOrders(p),{z:B,tops:V}=o.readZ(A),H=o.orderRows(),ee=o.takeOrders();return o.end(),D=!0,{key:r,levels:f,zLimits:b,sides:O,orders:R,boxes:s,strips:new Uint32Array,ribbon:0,stripBuffer:null,set:E,pointRows:M,shadowRows:N,lineRows:P,orderLevel:-1,generation:-1,gpu:{orders:ee,orderRows:H,knots:j,layers:A,count:l,points:u,z:B,tops:V}}}finally{D||(E&&a.deleteSet(E),o.end())}},Qr=e=>{let t=Hr;t&&t!==e&&(Fr?.deleteSet(t.set),t.stripBuffer&&n.deleteBuffer(t.stripBuffer),t.gpu&&n.deleteTexture(t.gpu.orders)),Gr(e.pointRows,e.shadowRows,e.lineRows),Hr=e},$r=()=>{let e=Ur;Ur=void 0,e&&e.steps.return(void 0)},ei=e=>!e.band&&e.material?.name!==`glass`,ti=(e,t)=>{if(!ei(t))return;let n=e.levels,r=n.length;if(r<2||r>16||e.stretches.length!==r)return;if(e.gpu){let r=Vr(),i=n[0];if(!r||e.gpu.count!==i.count||i.count===0||i.start[i.count]!==i.count*e.gpu.wire.points)return;let a=Lr();if(a===`wait`)return`wait`;if(!a)return;let o=Lt?.transform??1;return{pass:a,key:Kr(e,t,o),transform:o,gpu:r}}let i=e.layers;if(i&&(i.items.length<2||i.items.length>32||i.knots.length!==i.items.length*n[0].count||i.items.some(e=>e.count!==n[0].count))||!i&&r>32)return;let a=n[0];if(a.count===0||(a.start[a.count]??0)===0)return;let o=Lr();if(o===`wait`)return`wait`;if(!o)return;let s=Lt?.transform??1;return{pass:o,key:Kr(e,t,s),transform:s}},ni=(e,t)=>e.length===t.length&&e.every((e,n)=>Object.is(e,t[n])),ri=(e,t,r,i=!1)=>{if(n.isContextLost?.())return`refused`;let a=ti(e,t);if(!a)return`refused`;if(a===`wait`)return`pending`;let{pass:o,key:s,transform:c,gpu:l}=a;if(Hr&&ni(Hr.key,s))return ii(Hr,e,t),`ready`;if(Ur&&!ni(Ur.key,s)&&$r(),!Ur){if(l&&l.inputsOwner()!==e.gpu?.inputs)return`refused`;l&&pt&&t.fuzz!==void 0&&t.fuzz.amount>0&&pt.warmOrderSet();let n={block:i};Ur={key:s,mode:n,steps:l?Zr(e,t,s,c,o,l,n):qr(e,t,s,c,o)}}let u=Ur;for(u.mode.block=i;r();){let n;try{n=u.steps.next()}catch(e){throw Ur=void 0,e}if(n.done)return Ur=void 0,Qr(n.value),ii(n.value,e,t),Tn(e.levels[0],n.value.sides,vn),`ready`;if(n.value===`wait`)return`pending`}return`pending`},ii=(e,t,n)=>{let r=n.fuzz;if(!pt||r===void 0||!(Number.isFinite(r.amount)&&r.amount>0))return;let i=e.gpu;pt.prepareOrderSet(e.orders,t.levels[0].count,i?{texture:i.orders,blockRows:i.orderRows}:void 0)},ai=(e,t)=>{let n=ti(e,t);return n!==void 0&&n!==`wait`&&Hr!==void 0&&ni(Hr.key,n.key)},oi=(e,t)=>{let n=e.length,r=Math.min(e[n-1],Math.max(e[0],Number.isFinite(t)?t:e[0])),i=0;for(let t=1;t<n-1;t+=1)r>=e[t]&&(i=t);let a=e[i+1]-e[i];return{k0:i,f:a>0?Math.min(1,Math.max(0,(r-e[i])/a)):0}},si=(e,t,n)=>{if(!vr(n))return!1;yr=()=>si(e,t,n);try{return ci(e,t,n)}finally{Cr()}},ci=(e,t,r)=>{let i=ti(e,r);if(!i||i===`wait`||!Hr||!ni(Hr.key,i.key))return!1;let a=i.pass,o=e.levels[0],s=Hr,c=t.e;if(t.lines){c=-1/0;for(let e=0;e<t.lines.length;e+=1)t.lines[e]>c&&(c=t.lines[e])}let l=oi(s.levels,c),u=s.zLimits[l.k0]+(s.zLimits[l.k0+1]-s.zLimits[l.k0])*l.f;typeof t.zLimit==`number`&&Number.isFinite(t.zLimit)&&(u=t.zLimit);let d,f=r.fuzz;if(f!==void 0&&Number.isFinite(f.amount)&&f.amount>0){let e=t.e;if(t.lines){e=1/0;for(let n=0;n<t.lines.length;n+=1)t.lines[n]<e&&(e=t.lines[n])}let n=oi(s.levels,e),r=oi(s.levels,c),i=n.k0,a=r.f>0?r.k0+1:r.k0,o=[1/0,1/0,1/0],l=[-1/0,-1/0,-1/0];for(let e=i;e<=a;e+=1)for(let t=0;t<3;t+=1)o[t]=Math.min(o[t],s.boxes[6*e+t]),l[t]=Math.max(l[t],s.boxes[6*e+3+t]);typeof t.zLimit==`number`&&Number.isFinite(t.zLimit)&&(l[2]=t.zLimit),d={lo:o,hi:l}}let p=oi(s.levels,t.e),m=p.f<.5?p.k0:p.k0+1,h=s.gpu;return Dr(o,r,{zLimit:u,sides:s.sides,...d?{centerBox:d,orderSet:{orders:s.orders,index:m}}:{},...t.flow?{flow:t.flow}:{},...h?{remap:{texture:h.orders,row0:m*h.orderRows,points:h.points}}:{},prepare:e=>{if(wn(o,s.sides,e),!h&&s.stripBuffer&&s.ribbon===Zt&&(s.orderLevel!==m||s.generation!==rn)){n.bindVertexArray(Mt),n.bindBuffer(n.COPY_READ_BUFFER,s.stripBuffer);let e=Uint32Array.BYTES_PER_ELEMENT;n.copyBufferSubData(n.COPY_READ_BUFFER,n.ELEMENT_ARRAY_BUFFER,m*Zt*e,tn*e,Zt*e),n.bindBuffer(n.COPY_READ_BUFFER,null),n.bindVertexArray(null),$t.set(s.orders[m]),nn.set(s.strips.subarray(m*Zt,(m+1)*Zt)),rn+=1,s.orderLevel=m,s.generation=rn}ln=void 0,a.interpolate(s.set,t.e,t.lines,{points:Pt,pointRows:s.pointRows,shadow:Ft,shadowRows:s.shadowRows,lines:It,lineRows:s.lineRows})}}),!0},ui=(e,t,r)=>{if(n.isContextLost?.())return!1;let i=Vr();if(!i)return!1;if(t.length<r*2*4)throw Error(`stretchInputs: 入力が短い`);return i.setInputs(e,t,r),!0},di=(e,t,n)=>{let r=Hr,i=r?.gpu;if(!r||!i||r.key[0]!==e)return;let a=i.layers,o=i.count,s=i.points,c=i.knots,l=Math.min(4,o),u=new Int32Array(l).fill(-1),d=new Float64Array(l).fill(-1/0),f=new Int32Array(l),p=new Float64Array(l);for(let e=0;e<o;e+=1){let r=t!==void 0&&t.length===o?t[e]:n,s=e*a,m=Math.min(c[s+a-1],Math.max(c[s],Number.isFinite(r)?r:c[s])),h=0;for(let e=1;e<a-1;e+=1)m>=c[s+e]&&c[s+e+1]>c[s+e]&&(h=e);let g=c[s+h],_=c[s+h+1],v=g<=0,y=v?Math.sqrt(Math.max(m,0)):m-g,b=v?Math.sqrt(Math.max(_,0)):_-g,x=b>0?Math.min(1,Math.max(0,y/b)):0,S=i.tops[h*o+e],C=S+(i.tops[(h+1)*o+e]-S)*x;if(!(C>d[l-1]))continue;let w=l-1;for(;w>0&&C>d[w-1];)d[w]=d[w-1],u[w]=u[w-1],f[w]=f[w-1],p[w]=p[w-1],--w;d[w]=C,u[w]=e,f[w]=h,p[w]=x}let m=0;for(let e=0;e<l;e+=1){let t=u[e];if(t<0)continue;let n=f[e]*o*s+t*s,r=n+o*s,a=p[e];for(let e=0;e<s;e+=1){let t=i.z[n+e]+(i.z[r+e]-i.z[n+e])*a;t>m&&(m=t)}}return m},fi=(e,t,n)=>{let r=Vr();if(r&&r.inputsOwner()===e.inputs)return r.probe(t,n,e.wire,e.count)},pi,hi,_i=new Float32Array(16),vi=(e,t,r,i,a)=>{let o=e.start[e.count]??0,s=Lt?.transform??1,c=n.drawingBufferWidth/s,l=n.drawingBufferHeight/s,u=t.mesh??{},d=Z(u.threadWiden,0),f=Z(u.threadMinRadius,Mc),{camera:p,zoom:m,width:h,zLimit:g}=Rn(e,t,c,l),_=Math.max(1,Math.ceil(o*3/Vc)),v=Math.max(1,Math.ceil(o/Vc)),y=Math.max(1,Math.ceil(Rc*e.count/Vc)),b=new Float32Array(Vc*_*4),x=new Float32Array(Vc*y*4),S=new Float32Array(Vc*v*Wc);return Dt(`items`,()=>{mi(e,b),Dn(e,S),Su(e,b,x,p,{pixelScale:m*(p.fov>0?p.eye:1)*s,radius:h/2,widen:d,minRadius:f,fringe:Gc,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight,tuck:i});for(let e=0,t=7;e<o;e+=1,t+=12)b[t]=2*Math.floor(b[t]/2)}),Dt(`upload`,()=>{a.setBase(b,_,x,y,o,e.count),Gr(_,v,y)}),{key:r,items:e,tuck:i,zLimit:g,box:qi(e),shadow:S,pointRows:_,shadowRows:v,lineRows:y,orderView:void 0,orderGeneration:-1}},yi=(e,t,n,r)=>{if(!vr(t))return!1;let i=Tt(r,()=>Si(e,t,n));return i&&(yr=()=>yi(e,t,n)),Cr(),i},bi,Si=(e,t,r)=>{if(t.band||t.material?.name===`glass`)return!1;let a=t.fuzz;if(a!==void 0&&Number.isFinite(a.amount)&&a.amount>0||e.count===0||(e.start[e.count]??0)===0)return!1;if(pi===void 0){if(u){if(bi??=ca(n,Vc,Rc,tl),!bi.ready())return!1;pi=bi.pass()}else pi=la(n,Vc,Rc,tl)}let o=pi;if(!o)return!1;let s=Lc(t.mesh?.tuckRatio),c=hi;c&&c.key===r&&c.items===e&&Object.is(c.tuck,s)||(c=vi(e,t,r,s,o),hi=c);let l=c;return Dr(e,t,{zLimit:l.zLimit,box:l.box,prepare:(t,r)=>{Dt(`items`,()=>{(un!==l||Kt!==r.sides)&&(wn(e,r.sides,t),un=l);let n=l.orderView;n&&l.orderGeneration===rn&&Object.is(n[0],t[2])&&Object.is(n[1],t[6])&&Object.is(n[2],t[10])||(cn(e,t),l.orderView=[t[2],t[6],t[10]],l.orderGeneration=rn)}),ln!==l&&(Dt(`upload`,()=>{n.activeTexture(i),n.bindTexture(n.TEXTURE_2D,Ft),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Vc,l.shadowRows,n.RGBA,n.FLOAT,l.shadow),n.activeTexture(n.TEXTURE0)}),ln=l),o.run({viewProj:z(r.camera,_i),pixelScale:r.pixelScale,radius:r.width/2,widen:r.widen,minRadius:r.minRadius,tuck:r.tuck,fringe:Gc,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight},{points:Pt,pointRows:l.pointRows,lines:It,lineRows:l.lineRows})}}),!0};return mn(t),{draw(e,t){Pr(du(e),t)},drawTyped:Pr,drawStretch:si,prepareStretch:ri,whenProgramsSettled:Tr,warmPending:()=>kr!==void 0,firstImageAt:()=>m,setPassProbe:e=>{at=e,vt=!1},stretchReady:ai,stretchInputs:ui,stretchGpuUsable:e=>{let t=Vr();return t&&e&&b()?(t.warm(e),Ct(n)&&!n.isContextLost?.()&&Lr()):t&&e&&(_=e),t!==null},stretchTop:di,stretchShapeProbe:fi,hairOrderTables:()=>pt?.orderTables()??null,stretchKnots:()=>{let e=Hr,t=e?.gpu;return e&&t?{grid:e.levels,layers:t.layers,count:t.count,knots:t.knots}:void 0},stretchStyleUsable:ei,drawCamera:yi,resize:hn,materialNote:()=>te&&(U?dn?.silkUnavailable()??!1:ee)||ae&&(U?dn?.rubberUnavailable()??!1:ie)||ce&&(U?dn?.iridUnavailable()??!1:K)||pe&&(U?dn?.neonUnavailable()??!1:J)||_e&&!U&&ge||Re&&(U?dn?.glassUnavailable()??!1:ze||At().failed)||Re&&U&&(dn?.thickUnavailable()??!1)||Re&&U&&(dn?.scatterUnavailable()??!1)||U&&(dn?.boxWallUnavailable()??!1)?Yr:null,hairNote:()=>_t&&(pt?.failed()??!1)?Ga:null,glassHairLayerNote:()=>_t&&(pt?.glassLayerMissing()??!1)?Ka:null,hairPathNote:()=>{let e=_t&&pt?pt.bodyPath():null;return pt&&e?qa(pt.layerFormat(),e):null}}}var Eu=Object.freeze({strokeFoldBend:75,strokeTurnMax:120,strokeFoldWindow:3,strokeFoldMinBox:10,strokeFitGlobalIter:6,strokeFitGlobalReach:3,strokeFitSearch:5,strokeFitSearchCost:.3,strokeFitStrokeIter:4,strokeFitStrokeReach:2,strokeFitAngle:37,strokeFitSnapIter:6,strokeFitSnapReach:1,strokeFitSmooth:1,strokeFitTip:.5,strokeFitJoinReach:2,strokeFitJoinBand:1.5,strokeFitCrossTol:2}),Du=64,Ou=1.25,ku=Ou,Au=e=>Number.isFinite(e)?Math.max(0,Math.floor(e)):e===1/0?Du:0,ju=e=>{if(!e.length)return 0;let t=Float64Array.from(e).sort(),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2},Mu=(e,t)=>{if(!e.length)return 0;let n=Float64Array.from(e).sort();return n[Math.min(n.length-1,Math.floor(t*n.length))]},Nu=(e,t)=>{let n=10**t;return Math.round(e*n)/n};function Pu(e,t){try{return zu(Uu(e,t,null))}catch(e){return{ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}}function Fu(e,t,n,r,i){let a=ju(e);return{offMed:Nu(a,3),offP90:Nu(Math.max(a,Mu(e,.9)),3),cover:Nu(t/Math.max(1,n),3),skelUnexplained:Nu(r/Math.max(1,i),3)}}function*Iu(e,t,n){try{return yield*Uu(e,t,n)}catch(e){return{ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}}var Lu=[`begin`,`icpSums`,`search`,`snap`,`quality`,`intersect`,`dup`];function Ru(e,t){let n={};for(let r of Lu){let i=e[r];typeof i==`function`&&(n[r]=(...n)=>t(i.apply(e,n)))}return n}function zu(e){let t=e.next();if(!t.done)throw Error(`同期の当てはめが GPU の読みを求めた`);return t.value}function Bu(e,t){if(!(e[0]>=6))return null;let n=[[e[3],e[4],e[1]],[e[4],e[5],e[2]],[e[1],e[2],e[0]]],r=ed(n,[e[8],e[9],e[6]]),i=ed(n,[e[10],e[11],e[7]]);if(!r||!i)return null;let a=[r[0],r[1],r[2]+t[0]-r[0]*t[0]-r[1]*t[1],i[0],i[1],i[2]+t[1]-i[0]*t[0]-i[1]*t[1]];return a.every(Number.isFinite)?a:null}function Vu(e,t){let n=e[0];if(!(n>0))return null;let r=e[1]/n,i=e[2]/n,a=e[6]/n,o=e[7]/n,s=e[3]+e[5]-n*(r*r+i*i),c=e[8]+e[11]-n*(r*a+i*o),l=e[10]-e[9]-n*(r*o-i*a);if(!(s>=1e-9))return null;let u=c/s,d=l/s,f=a-(u*r-d*i),p=o-(d*r+u*i),m={a:u,b:d,tx:f+t[0]-u*t[0]+d*t[1],ty:p+t[1]-d*t[0]-u*t[1]};return Number.isFinite(m.a+m.b+m.tx+m.ty)?m:null}var Hu=e=>{let t=0,n=0,r=0;for(let i of e)for(let e of i)t+=e[0],n+=e[1],r+=1;return r>0&&Number.isFinite(t+n)?[t/r,n/r]:[0,0]};function*Uu(e,t,n){let r=Math.max(0,Math.floor(e.width)||0),i=Math.max(0,Math.floor(e.height)||0),a=r*i,o=Math.max(0,Math.floor(e.origin?.x??0)||0),s=Math.max(0,Math.floor(e.origin?.y??0)||0),c=Math.max(o+r,Math.floor(e.whole?.width??0)||0),l=Math.max(s+i,Math.floor(e.whole?.height??0)||0),u=e.mask,d=e.r,f=e.skeleton,p=e.char;if(a===0)return{ok:!1,reason:`empty raster`};if(!p||!Array.isArray(p.s)||p.s.length===0)return{ok:!1,reason:`no strokes in data`};let m=(e,t)=>{let n=e-o,a=t-s;return n>=0&&a>=0&&n<r&&a<i?a*r+n:-1},h=e=>{let t=e%c;return m(t,(e-t)/c)},g=e=>u[e]!==0&&d[e]>0,_=(e,t)=>{let n=Math.floor(e),r=Math.floor(t);if(!(n>=0&&r>=0&&n<c&&r<l))return!1;let i=m(n,r);return i>=0&&g(i)},v=(e,t)=>{if(!(e>=0&&t>=0&&e<c&&t<l))return 0;let n=m(e,t);return n>=0&&u[n]!==0?d[n]:0},y=(e,t)=>{let n=e-.5,r=t-.5,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a;return(1-s)*((1-o)*v(i,a)+o*v(i+1,a))+s*((1-o)*v(i,a+1)+o*v(i+1,a+1))},b=Math.cos(t.strokeFitAngle*Math.PI/180),x=[];for(let e=0;e<a;e+=1){if(!f[e]||!g(e))continue;let t=e%r,n=t+o,i=(e-t)/r+s,a=0,u=0,p=0;for(let e=-3;e<=3;e+=1)for(let t=-3;t<=3;t+=1){let r=n+t,o=i+e;if(r<0||o<0||r>=c||o>=l)continue;let s=m(r,o);s<0||!f[s]||(a+=t*t,u+=e*e,p+=t*e)}let h=.5*Math.atan2(2*p,a-u);x.push({x:n+.5,y:i+.5,ox:Math.cos(h),oy:Math.sin(h),r:d[e]})}let S=Math.ceil(c/8)+1,C=new Map;x.forEach((e,t)=>{let n=Math.floor(e.y/8)*S+Math.floor(e.x/8),r=C.get(n);r||C.set(n,r=[]),r.push(t)});let w=c+l;if(n?.begin){let e=new Float32Array(a);for(let t=0;t<a;t+=1)e[t]=g(t)?d[t]:0;let t=new Float32Array(4*x.length);x.forEach((e,n)=>{t[4*n]=e.x,t[4*n+1]=e.y,t[4*n+2]=e.ox,t[4*n+3]=e.oy}),o===0&&s===0&&c===r&&l===i?yield*n.begin(r,i,e,t):yield*n.begin(r,i,e,t,{ox:o,oy:s,width:c,height:l})}let T=(e,t,n,r)=>{if(!(n>0))return-1;let i=Math.min(n,w),a=-1,o=i*i,s=Math.ceil(i/8),c=Math.floor(e/8),l=Math.floor(t/8);for(let n=l-s;n<=l+s;n+=1)for(let i=c-s;i<=c+s;i+=1){if(i<-1||i>S)continue;let s=C.get(n*S+i);if(s)for(let n of s){let i=x[n],s=(i.x-e)**2+(i.y-t)**2;s>=o||r&&Math.abs(r[0]*i.ox+r[1]*i.oy)<b||(o=s,a=n)}}return a},E={x0:e.box.x0+o,y0:e.box.y0+s,x1:e.box.x1+o,y1:e.box.y1+s},D=Math.max(0,Math.floor(E.x0)),O=Math.min(c-1,Math.ceil(E.x1)),k=Math.max(0,Math.floor(E.y0)),A=Math.min(l-1,Math.ceil(E.y1)),j=c,M=l,N=-1,P=-1;for(let e=k;e<=A;e+=1)for(let t=D;t<=O;t+=1){let n=m(t,e);n<0||!u[n]||(t<j&&(j=t),t>N&&(N=t),e<M&&(M=e),e>P&&(P=e))}if(N<0)return{ok:!1,reason:`no glyph pixels in the box`};let F=(e,t)=>e>=j&&e<=N+1&&t>=M&&t<=P+1,I=ju(x.filter(e=>F(e.x,e.y)).map(e=>e.r))||2,L=[];for(let e of p.s){let t=e.c;if(!Array.isArray(t)||t.length<8||!t.every(e=>Number.isFinite(e)))return{ok:!1,reason:`bad stroke data`};L.push(Yu(Ju(t),1))}let R=1/0,z=1/0,B=-1/0,V=-1/0;for(let e of L)for(let[t,n]of e)R=Math.min(R,t),B=Math.max(B,t),z=Math.min(z,n),V=Math.max(V,n);let H=j+I,ee=N+1-I,te=M+I,U=P+1-I,ne=(ee-H)/Math.max(1e-6,B-R),re=(U-te)/Math.max(1e-6,V-z);B-R<.25*(V-z)&&(ne=re),V-z<.25*(B-R)&&(re=ne);let ie=Math.sqrt(Math.abs(ne*re))||1,ae=e=>e/ie,oe=t.strokeFoldWindow,se=Number.isFinite(oe)?Math.max(0,oe):oe===1/0?1/0:0,W=t.strokeFoldMinBox,G=e=>{let n=Xu(e),r=n[n.length-1];if(!(r>0))return[];let i=t=>{let i=Math.max(0,Math.min(r,t)),a=Qu(n,i),o=Math.min(e.length-1,a+1),s=n[o]>n[a]?(i-n[a])/(n[o]-n[a]):0;return[e[a][0]+(e[o][0]-e[a][0])*s,e[a][1]+(e[o][1]-e[a][1])*s]},a=(e,t)=>{let n=i(e-t-.5),r=i(e-t),a=i(e+t),o=i(e+t+.5),s=r[0]-n[0],c=r[1]-n[1],l=o[0]-a[0],u=o[1]-a[1],d=Math.hypot(s,c)*Math.hypot(l,u);return d>1e-9?Math.acos(Math.max(-1,Math.min(1,(s*l+c*u)/d)))*180/Math.PI:0},o=[];if(Number.isFinite(se)){let e=[];for(let t=se;t<=r-se;t+=.25)e.push([t,a(t,se)]);for(let n=0;n<e.length;n+=1){let[r,i]=e[n];if(!(i>=t.strokeFoldBend))continue;let a=!0;for(let t=0;t<e.length;t+=1)if(!(Math.abs(e[t][0]-r)>se)&&(e[t][1]>i||e[t][1]===i&&t<n)){a=!1;break}a&&(!o.length||r-o[o.length-1].a>2*se)&&o.push({a:r,deg:i})}}let s=t.strokeTurnMax;if(!Number.isNaN(s)&&s!==1/0){let e=Number.isFinite(se)?se:0,t=0,n=null,a=0,c=[];for(let l=0;l+1<=r;l+=1){let r=i(l),u=i(l+1),d=Math.atan2(u[1]-r[1],u[0]-r[0]);if(n!==null&&!o.some(t=>Math.abs(t.a-l)<2*e)){let e=Math.abs(d-n);e>Math.PI&&(e=2*Math.PI-e),t+=e*180/Math.PI}o.some(e=>Math.abs(e.a-l)<1)&&(t=0),n=d,t>s&&l-a>2*e&&(c.push({a:l,deg:t}),t=0,a=l)}o.push(...c),o.sort((e,t)=>e.a-t.a)}let c=[],l=0;for(let e of o)e.a-l>=W&&r-e.a>=W&&(c.push({f:e.a/r,deg:e.deg}),l=e.a);return c},K=L.map((e,t)=>({data:t,pts:Yu(e.map(([e,t])=>[H+(e-R)*ne,te+(t-z)*re]),1),cusps:G(e),cuspPts:[]})),ce=Au(t.strokeFitGlobalIter);for(let e=0;e<ce;e+=1){if(n?.icpSums){let e=K.map(e=>e.pts),r=Hu(e),i=yield*n.icpSums(e,null,t.strokeFitGlobalReach*I,NaN,e.map(()=>r)),a=new Float64Array(12);for(let t=0;t<e.length;t+=1)for(let e=0;e<12;e+=1)a[e]+=i[12*t+e];let o=Bu(a,r);if(!o)break;let s=0;for(let e of K)e.pts=e.pts.map(([e,t])=>{let n=o[0]*e+o[1]*t+o[2],r=o[3]*e+o[4]*t+o[5];return s=Math.max(s,Math.hypot(n-e,r-t)),[n,r]});if(s<1e-4)break;continue}let e=[],r=[];for(let n of K)for(let i of n.pts){let n=T(i[0],i[1],t.strokeFitGlobalReach*I);n>=0&&(e.push(i),r.push([x[n].x,x[n].y]))}let i=$u(e,r);if(!i)break;let a=0;for(let e of K)e.pts=e.pts.map(([e,t])=>{let n=i[0]*e+i[1]*t+i[2],r=i[3]*e+i[4]*t+i[5];return a=Math.max(a,Math.hypot(n-e,r-t)),[n,r]});if(a<1e-4)break}{let e=Math.round(t.strokeFitSearch*I),r=Number.isFinite(e)?Math.min(Math.max(0,e),Math.max(c,l)):e===1/0?Math.max(c,l):0;if(r>0){let e=I,i=Math.max(1,Math.round(I/4)),a=t.strokeFitSearchCost;if(n?.search){let t=Math.floor(2*r/i)+1,o=1+t*t,s=K.map(e=>e.pts.map((t,n)=>{let r=Zu(e.pts,n,3);return[-r[1],r[0]]})),c=yield*n.search(K.map(e=>e.pts),s,r,i,e,I);K.forEach((e,t)=>{let n=e.pts.length,s=t*o,l=[0,0],u=c[s],d=1;for(let e=-r;e<=r;e+=i)for(let t=-r;t<=r;t+=i,d+=1){let i=Math.hypot(t,e),o=i===0?c[s+d]:c[s+d]-a*n*.5*i/Math.max(1,r);o>u&&(u=o,l=[t,e])}(l[0]||l[1])&&(e.pts=e.pts.map(([e,t])=>[e+l[0],t+l[1]]))})}for(let t of n?.search?[]:K){let n=t.pts.length,o=t.pts.map((e,n)=>{let r=Zu(t.pts,n,3);return[-r[1],r[0]]}),s=(i,s)=>{let c=0;for(let r=0;r<n;r+=2){let n=t.pts[r][0]+i,a=t.pts[r][1]+s;if(!_(n,a))continue;let l=y(n,a)-.5*(y(n+e*o[r][0],a+e*o[r][1])+y(n-e*o[r][0],a-e*o[r][1]));c+=1+Math.max(0,l)/I}let l=Math.hypot(i,s);return l===0?c:c-a*n*.5*l/Math.max(1,r)},c=[0,0],l=s(0,0);for(let e=-r;e<=r;e+=i)for(let t=-r;t<=r;t+=i){let n=s(t,e);n>l&&(l=n,c=[t,e])}(c[0]||c[1])&&(t.pts=t.pts.map(([e,t])=>[e+c[0],t+c[1]]))}}}let le=Au(t.strokeFitStrokeIter);if(n?.icpSums){let e=K.slice();for(let r=0;r<le&&e.length;r+=1){let r=e.map(e=>e.pts),i=r.map(e=>e.map((t,n)=>Zu(e,n,3))),a=r.map(e=>Hu([e])),o=yield*n.icpSums(r,i,t.strokeFitStrokeReach*I,b,a),s=[];e.forEach((e,t)=>{let n=o.subarray(12*t,12*t+12);if(n[0]<Math.max(5,.3*e.pts.length))return;let r=Vu(n,a[t]);if(!r)return;let i=0;e.pts=e.pts.map(([e,t])=>{let n=r.a*e-r.b*t+r.tx,a=r.b*e+r.a*t+r.ty;return i=Math.max(i,Math.hypot(n-e,a-t)),[n,a]}),i<1e-4||s.push(e)}),e=s}}for(let e of n?.icpSums?[]:K)for(let n=0;n<le;n+=1){let n=[],r=[],i=e.pts.length;for(let a=0;a<i;a+=1){let i=Zu(e.pts,a,3),o=T(e.pts[a][0],e.pts[a][1],t.strokeFitStrokeReach*I,i);o>=0&&(n.push(e.pts[a]),r.push([x[o].x,x[o].y]))}if(n.length<Math.max(5,.3*i))break;let a=td(n,r);if(!a)break;let o=0;if(e.pts=e.pts.map(([e,t])=>{let n=a.a*e-a.b*t+a.tx,r=a.b*e+a.a*t+a.ty;return o=Math.max(o,Math.hypot(n-e,r-t)),[n,r]}),o<1e-4)break}{let e=Au(t.strokeFitSnapIter),r=t.strokeFitSmooth;for(let i=0;i<e;i+=1){let e=0;if(n?.snap){let i=K.map(e=>e.pts),a=i.map(e=>Number.isFinite(r)?Math.max(1,r*I):r===1/0?Math.max(1,e.length):1),o=yield*n.snap(i,i.map(e=>e.map((t,n)=>Zu(e,n,2))),t.strokeFitSnapReach*I,b,a);if(e=o.moved,K.forEach((e,t)=>{e.pts=Yu(o.rows[t],1)}),e<.001)break}else{for(let n of K){let i=n.pts.length,a=Array(i);for(let e=0;e<i;e+=1){let r=Zu(n.pts,e,2),[i,o]=n.pts[e],s=T(i,o,t.strokeFitSnapReach*I,r);a[e]=s>=0?[x[s].x-i,x[s].y-o]:[0,0]}let o=Number.isFinite(r)?Math.max(1,r*I):r===1/0?Math.max(1,i):1,s=Math.min(i,Math.ceil(3*o)),c=[];for(let t=0;t<i;t+=1){let r=0,l=0,u=0;for(let e=Math.max(0,t-s);e<=Math.min(i-1,t+s);e+=1){let n=Math.exp(-((t-e)**2)/(2*o*o));r+=n*a[e][0],l+=n*a[e][1],u+=n}let d=u>0?r/u:0,f=u>0?l/u:0;e=Math.max(e,Math.hypot(d,f)),c.push([n.pts[t][0]+d,n.pts[t][1]+f])}n.pts=Yu(c,1)}if(e<.001)break}}}for(let e of K){let t=Xu(e.pts),n=t[t.length-1];e.cuspPts=e.cusps.map(r=>{let i=Qu(t,r.f*n);return{x:e.pts[i][0],y:e.pts[i][1],deg:r.deg}})}let q=K.map(()=>[0,0]);{let e=t.strokeFitJoinBand,n=c+l;for(let r of K)for(let i of[0,1]){let a=i===0?r.pts.slice().reverse():r.pts.slice();for(;a.length>2&&!_(a[a.length-1][0],a[a.length-1][1]);)a.pop();let o=Zu(a,a.length-1,3),s=K.filter(e=>e!==r),c=0;if(_(a[a.length-1][0],a[a.length-1][1])&&(o[0]!==0||o[1]!==0))for(let r=0;r<n;r+=1){let[n,r]=a[a.length-1],i=n+o[0],l=r+o[1];if(!_(i,l)||y(i,l)<t.strokeFitTip*I)break;let u=e*Math.max(y(i,l),1),d=!1;if(u>0)for(let e of s){for(let t=0;t<e.pts.length;t+=2){let n=e.pts[t];if((n[0]-i)**2+(n[1]-l)**2<u*u){d=!0;break}}if(d)break}if(d)break;a.push([i,l]),c+=1}q[r.data][i]=Nu(ae(c),2),r.pts=i===0?a.reverse():a}}let ue=[];for(let e of K){let t=e.pts.map(e=>_(e[0],e[1])),n=[],r=-1;for(let e=0;e<=t.length;e+=1)e<t.length&&t[e]?r<0&&(r=e):r>=0&&(n.push([r,e]),r=-1);if(!n.length)continue;let i=([t,n])=>{let r=0;for(let i=t+1;i<n;i+=1)r+=Math.hypot(e.pts[i][0]-e.pts[i-1][0],e.pts[i][1]-e.pts[i-1][1]);return ae(r)},a=n.filter(e=>e[1]-e[0]>=2&&i(e)>=W);if(!a.length){let e=0;for(let t=1;t<n.length;t+=1)n[t][1]-n[t][0]>n[e][1]-n[e][0]&&(e=t);a=[n[e]]}let o=e.cuspPts.map(t=>{let n=-1,r=1/0;return e.pts.forEach((e,i)=>{let a=(e[0]-t.x)**2+(e[1]-t.y)**2;a<r&&(r=a,n=i)}),n});a.forEach(([t,n],r)=>{ue.push({data:e.data,run:r,pts:e.pts.slice(t,n),cuspPts:e.cuspPts.filter((e,r)=>o[r]>t&&o[r]<n-1)})})}if(!ue.length)return{ok:!1,reason:`no centreline inside the glyph`};let de=n?.quality?yield*n.quality(ue.map(e=>e.pts),ue.map(e=>e.pts.map(e=>Math.max(1,y(e[0],e[1])))),I,u,[j,M,N,P]):qe(ue.map(e=>e.pts)),fe=[],J=[],pe=[];{let e=new Map;for(let t of ue){let n=t.pts,r=n.length,i=t.cuspPts.map(e=>{let t=0,r=1/0;return n.forEach((n,i)=>{let a=(n[0]-e.x)**2+(n[1]-e.y)**2;a<r&&(r=a,t=i)}),{i:t,deg:e.deg}}).sort((e,t)=>e.i-t.i),a=[];for(let e of i){let t=a.length?a[a.length-1].i:0;e.i-t>=2&&r-1-e.i>=2&&a.push(e)}let o=0,s=e.get(t.data)??0;for(let e of[...a,{i:r-1,deg:NaN}]){let i=e.i;J.push({data:t.data,run:t.run,sub:s,pts:n.slice(o,i+1)}),i<r-1&&pe.push({a:J.length-1,b:J.length,x:n[i][0],y:n[i][1],deg:e.deg}),o=i,s+=1}e.set(t.data,s);for(let e of a)fe.push({stroke:t.data,deg:Nu(Math.abs(e.deg),1)})}}let Y=J.map(e=>Xu(e.pts)),me=e=>Y[e][Y[e].length-1],he=t.strokeFitJoinReach,ge=.5*he,_e=t.strokeFitJoinBand,ve=(e,t,n)=>t<n||t>me(e)-n,ye=(e,t)=>J[e].data===J[t].data&&J[e].run===J[t].run&&Math.abs(J[e].sub-J[t].sub)===1,be=(e,t)=>J[e].data===J[t].data&&J[e].run!==J[t].run,X=[];for(let e of pe)X.push({kind:`C`,i:e.a,j:e.b,x:e.x,y:e.y,fold:e.deg,ends:[[e.a,1/0],[e.b,0]]});let xe=1.5*he*I,Se=[];for(let e=0;e<J.length;e+=1)for(let t=e;t<J.length;t+=1)e!==t&&be(e,t)||Se.push([e,t]);let Ce=yield*Wu(n,J.map(e=>e.pts),Y,Se,xe);for(let t=0;t<Se.length;t+=1){let[n,r]=Se[t];{let i=ye(n,r),a=Ce[t];for(let t of a){if(i){let e=J[Math.min(n,r)].pts,i=e[e.length-1];if(Math.hypot(t.x-i[0],t.y-i[1])<2*I)continue}if(X.some(e=>e.i===n&&e.j===r&&Math.hypot(e.x-t.x,e.y-t.y)<2*I))continue;if(n===r){X.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:n,au:Math.min(t.ai,t.aj),over:r,ao:Math.max(t.ai,t.aj),self:!0});continue}let a=Math.max(y(t.x,t.y),1),o=ge*a,s=_e*a,c=Ku(J[n].pts,Y[n],t.ai,J[r].pts,Y[r],s),l=Ku(J[r].pts,Y[r],t.aj,J[n].pts,Y[n],s),u=ve(n,t.ai,o)||c!==null,d=ve(r,t.aj,o)||l!==null;!u&&!d?e.strokeOver===!0?X.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:r,au:t.aj,over:n,ao:t.ai,self:!1}):X.push({kind:`X`,i:n,j:r,x:t.x,y:t.y,under:n,au:t.ai,over:r,ao:t.aj,self:!1}):u&&!d?X.push({kind:`T`,i:n,j:r,x:t.x,y:t.y,end:n,ae:t.ai,side:c,pass:r,ap:t.aj,extend:!1}):!u&&d?X.push({kind:`T`,i:n,j:r,x:t.x,y:t.y,end:r,ae:t.aj,side:l,pass:n,ap:t.ai,extend:!1}):X.push({kind:`C`,i:n,j:r,x:t.x,y:t.y,ends:[[n,t.ai],[r,t.aj]],fold:null})}}}{let e=e=>e.side===null?e.ae<me(e.end)/2?0:1:e.side,t=new Map;for(let n of X){if(n.kind!==`T`)continue;let r=e(n),i=`${n.end},${r}`,a=t.get(i);(!a||(r===1?n.ae<a.ae:n.ae>a.ae))&&t.set(i,n)}for(let n=X.length-1;n>=0;--n){let r=X[n];r.kind===`T`&&t.get(`${r.end},${e(r)}`)!==r&&X.splice(n,1)}}for(let e=0;e<J.length;e+=1)for(let t of[0,1]){let n=J[e].pts,r=t===0?n[0]:n[n.length-1],i=Math.max(y(r[0],r[1]),1),a=he*i+2;if(X.some(t=>t.kind===`T`&&t.end===e&&Math.hypot(t.x-r[0],t.y-r[1])<a||t.kind===`C`&&t.ends.some(([t])=>t===e)&&Math.hypot(t.x-r[0],t.y-r[1])<a))continue;let o=null;for(let t=0;t<J.length;t+=1){if(t===e||ye(e,t)||be(e,t))continue;let n=id(J[t].pts,Y[t],r[0],r[1]);n.d<he*i&&(!o||n.d<o.d)&&(o={...n,b:t})}if(!o)continue;let s=!0,c=Math.max(1,Math.ceil(o.d*2));for(let e=0;e<=c;e+=1)if(!_(r[0]+(o.x-r[0])*e/c,r[1]+(o.y-r[1])*e/c)){s=!1;break}if(!s)continue;let l=ge*Math.max(y(o.x,o.y),1),u=t===0?0:me(e);ve(o.b,o.a,l)?X.push({kind:`C`,i:e,j:o.b,x:(r[0]+o.x)/2,y:(r[1]+o.y)/2,ends:[[e,u],[o.b,o.a]],fold:null}):(X.push({kind:`T`,i:e,j:o.b,x:o.x,y:o.y,end:e,ae:u,side:null,pass:o.b,ap:o.a,extend:!0}),J[e].pts=Yu(t===0?[[o.x,o.y],...n]:[...n,[o.x,o.y]],1),Y[e]=Xu(J[e].pts))}let we=(e,t,n,r,i)=>{let a=me(e),o=J[e].pts,s=i===0||i!==1&&t<a/2,c=id(o,Y[e],n,r).a,l=Qu(Y[e],c);if(s){if(l+1>=o.length)return;J[e].pts=[[n,r],...o.slice(l+1)]}else{if(l<1)return;J[e].pts=[...o.slice(0,l+1),[n,r]]}J[e].pts=Yu(J[e].pts,1),Y[e]=Xu(J[e].pts)};for(let e of X)if(e.kind===`T`&&!e.extend)we(e.end,e.ae,e.x,e.y,e.side);else if(e.kind===`C`&&e.fold===null)for(let[t,n]of e.ends)we(t,n,e.x,e.y,null);for(let e=X.length-1;e>=0;--e){let t=X[e];(t.kind===`X`?[t.under,t.over]:t.kind===`T`?[t.end,t.pass]:t.ends.map(([e])=>e)).some(e=>J[e].pts.length<2||id(J[e].pts,Y[e],t.x,t.y).d>2*I)&&X.splice(e,1)}for(let e of X)if(e.kind===`X`){if(e.self){let t=ad(J[e.under].pts,Y[e.under],e.x,e.y,xe);t&&(e.au=t[0],e.ao=t[1])}else e.au=id(J[e.under].pts,Y[e.under],e.x,e.y).a,e.ao=id(J[e.over].pts,Y[e.over],e.x,e.y).a}else e.kind===`T`&&(e.ap=id(J[e.pass].pts,Y[e.pass],e.x,e.y).a,e.ae=id(J[e.end].pts,Y[e.end],e.x,e.y).a<me(e.end)/2?0:me(e.end));let Te=0;if(n?.dup)Te=yield*n.dup(J.map(e=>e.pts),J.map(e=>e.data),X.map(e=>[e.x,e.y]),I);else{let e=(e,t)=>X.some(n=>Math.hypot(n.x-e,n.y-t)<2*I),t=(.5*I)**2;for(let n=0;n<J.length;n+=1)for(let r of J[n].pts){if(e(r[0],r[1]))continue;let i=!1;for(let e=0;e<J.length&&!i;e+=1)if(J[e].data!==J[n].data){for(let n of J[e].pts)if((n[0]-r[0])**2+(n[1]-r[1])**2<t){i=!0;break}}i&&(Te+=1)}}let Ee=J.map(()=>[]);for(let e of X)e.kind===`X`&&Ee[e.under].push({a:e.au});let De=[],Oe=[];J.forEach((e,t)=>{if(Oe[t]=[],e.pts.length<1)return;let n=od(e.pts,Y[t],c,l),r=new Set;for(let e of Ee[t]){let t=-1,i=1/0;n.forEach((n,a)=>{let o=Math.abs(n.a-e.a);o<i&&(i=o,t=a),o<.75&&r.add(a)}),t>=0&&r.add(t)}let i=[],a=[];n.forEach((e,t)=>{let n=r.has(t),o=e.p>=0?h(e.p):-1,s=o>=0&&g(o);n||!s?(a.length&&i.push({pts:a,endCut:n?`cross`:`out`}),a=[]):a.push(e)}),a.length&&i.push({pts:a,endCut:`end`});let o=[],s=[],u=()=>{if(!s.length)return;let e=s[0];for(let t of s)t.length>e.length&&(e=t);o.push(e),s=[]};for(let e of i)s.push(e.pts),e.endCut!==`out`&&u();u();for(let n of o){let r=cd(sd(n));if(r.length<2)continue;let i=De.length;De.push({data:e.data,pix:r}),Oe[t].push({idx:i,a0:r[0].a,a1:r[r.length-1].a})}});let ke=(e,t)=>{let n=Oe[e];if(!n||!n.length)return-1;if(t===1/0)return n[n.length-1].idx;let r=n[0],i=1/0;for(let e of n){let n=t<e.a0?e.a0-t:t>e.a1?t-e.a1:0;n<i&&(i=n,r=e)}return r.idx},Ae=(e,t)=>{let n=(Oe[e]||[]).filter(e=>e.a1<=t+1e-6);return n.length?n[n.length-1].idx:-1},je=(e,t)=>{let n=(Oe[e]||[]).filter(e=>e.a0>=t-1e-6);return n.length?n[0].idx:-1},Me=(e,t,n)=>{let r=De[e].pix,i=r.length;return(r[0].x+.5-t)**2+(r[0].y+.5-n)**2<(r[i-1].x+.5-t)**2+(r[i-1].y+.5-n)**2?0:1},Ne=new Set,Pe=[],Fe=De.map(()=>[`tip`,`tip`]),Ie=new Map,Le=[...X.filter(e=>e.kind===`C`&&e.fold!==null),...X.filter(e=>e.kind===`X`),...X.filter(e=>e.kind===`T`||e.kind===`C`&&e.fold===null)],Re=e=>{let t=e.map(([e,t])=>e*2+t);if(new Set(t).size!==t.length||t.some(e=>Ne.has(e)))return!1;for(let e of t)Ne.add(e);return!0};for(let e of Le)if(e.kind===`X`){let t=ke(e.over,e.ao),n=Ae(e.under,e.au),r=je(e.under,e.au);if(t<0||n<0||r<0||n===r)continue;let i=[[n,Me(n,e.x,e.y)],[r,Me(r,e.x,e.y)]];if(!Re(i))continue;for(let[e,t]of i)Fe[e][t]=`cross`;Pe.push({x:e.x-.5,y:e.y-.5,kind:`X`,over:[t],ending:[n,r],under:i,underSelf:n===t||r===t||e.self,underMany:!1});let a=[J[e.under].data,J[e.over].data].sort((e,t)=>e-t).join(`,`);Ie.set(a,(Ie.get(a)??0)+1)}else if(e.kind===`T`){let t=ke(e.pass,e.ap),n=ke(e.end,e.ae);if(t<0||n<0||t===n)continue;let r=Me(n,e.x,e.y);if(!Re([[n,r]]))continue;Fe[n][r]=`joint`,Pe.push({x:e.x-.5,y:e.y-.5,kind:`T`,over:[t],ending:[n],under:[],underSelf:!1,underMany:!1})}else{let t=e.ends.map(([e,t])=>ke(e,t)).filter(e=>e>=0);if(t.length<2||t[0]===t[1])continue;let n=[[t[0],Me(t[0],e.x,e.y)],[t[1],Me(t[1],e.x,e.y)]];if(!Re(n))continue;for(let[e,t]of n)Fe[e][t]=`joint`;Pe.push({x:e.x-.5,y:e.y-.5,kind:`T`,over:[],ending:[t[0],t[1]],under:[],underSelf:!1,underMany:!1})}let ze={strokes:De.map((e,t)=>{let n=e.pix.length,r=new Int32Array(n),i=new Int32Array(n),a=new Float32Array(n);return e.pix.forEach((e,t)=>{r[t]=e.x,i[t]=e.y,a[t]=d[h(e.p)]}),{x:r,y:i,r:a,ends:[Fe[t][0],Fe[t][1]]}}),junctions:Pe},Be=qu(e,c,l,ze,o,s);if(Be)return{ok:!1,reason:Be};let Ve=ae(I),He=yield*Gu(n,L,ge*Ve,_e*Ve,1.5*he*Ve,2*Ve),Ue=0,We=0;for(let e of new Set([...Ie.keys(),...He.keys()])){let t=(Ie.get(e)??0)-(He.get(e)??0);t>0?Ue+=t:We-=t}let Ge=Number.isNaN(t.strokeFitCrossTol)?Eu.strokeFitCrossTol:t.strokeFitCrossTol;if(Ue>=Ge)return{ok:!1,reason:`X pairs differ from the data: +${Ue} / -${We} (strokeFitCrossTol ${Ge})`};let Ke={offMed:de.offMed,offP90:de.offP90,cover:de.cover,skelUnexplained:de.skelUnexplained,dup:Nu(Te/I,2),crossDiffPlus:Ue,crossDiffMinus:We,folds:fe,tipExtend:q};return{ok:!0,graph:o===0&&s===0?ze:{strokes:ze.strokes.map(e=>({x:Int32Array.from(e.x,e=>e-o),y:Int32Array.from(e.y,e=>e-s),r:e.r,ends:e.ends})),junctions:ze.junctions.map(e=>({...e,x:e.x-o,y:e.y-s}))},quality:Ke};function qe(e){let t=[];for(let n of e)for(let e of n){let n=T(e[0],e[1],6*I);t.push(n>=0?Math.hypot(x[n].x-e[0],x[n].y-e[1])/I:6)}let n=[];for(let t of e)for(let e of t)n.push([e[0],e[1],Math.max(1,y(e[0],e[1]))]);let r=new Map;n.forEach((e,t)=>{let n=Math.floor(e[1]/8)*S+Math.floor(e[0]/8),i=r.get(n);i||r.set(n,i=[]),i.push(t)});let i=1;for(let e of n)e[2]>i&&(i=e[2]);let a=(e,t,i,a)=>{let o=Math.ceil(a/8),s=Math.floor(e/8),c=Math.floor(t/8);for(let a=c-o;a<=c+o;a+=1)for(let c=s-o;c<=s+o;c+=1){if(c<-1||c>S)continue;let o=r.get(a*S+c);if(o)for(let r of o){let a=n[r],o=i(a);if((a[0]-e)**2+(a[1]-t)**2<=o*o)return!0}}return!1},o=0,s=0;for(let e=M;e<=P;e+=1)for(let t=j;t<=N;t+=1){let n=m(t,e);n<0||!u[n]||(o+=1,a(t+.5,e+.5,e=>e[2]*ku+1,i*ku+1)&&(s+=1))}let c=0,l=0;for(let e of x)F(e.x,e.y)&&(c+=1,a(e.x,e.y,()=>I,I)||(l+=1));return Fu(t,s,o,l,c)}}function*Wu(e,t,n,r,i){if(e?.intersect){let a=yield*e.intersect(t,n,r,i);if(!Array.isArray(a)||a.length!==r.length)throw Error(`intersect の返りの長さ ${Array.isArray(a)?a.length:typeof a} ≠ 対の数 ${r.length}`);return a}return r.map(([e,r])=>nd(t[e],n[e],t[r],n[r],e===r,i))}function*Gu(e,t,n,r,i,a){let o=new Map,s=t.map(e=>Xu(e)),c=[];for(let e=0;e<t.length;e+=1)for(let n=e;n<t.length;n+=1)c.push([e,n]);let l=yield*Wu(e,t,s,c,i),u=0;for(let e=0;e<t.length;e+=1)for(let i=e;i<t.length;i+=1){let c=l[u];u+=1;let d=[];for(let l of c){if(d.some(e=>Math.hypot(e.x-l.x,e.y-l.y)<a))continue;d.push(l);let c;if(e===i)c=!0;else{let a=s[e][s[e].length-1],o=s[i][s[i].length-1],u=l.ai<n||l.ai>a-n||Ku(t[e],s[e],l.ai,t[i],s[i],r)!==null,d=l.aj<n||l.aj>o-n||Ku(t[i],s[i],l.aj,t[e],s[e],r)!==null;c=!u&&!d}if(!c)continue;let u=`${e},${i}`;o.set(u,(o.get(u)??0)+1)}}return o}function Ku(e,t,n,r,i,a){if(!(a>0))return null;let o=t=>id(r,i,e[t][0],e[t][1]).d<=a,s=!0,c=!0;for(let r=0;r<e.length&&(t[r]<n?s&&!o(r)&&(s=!1):c&&!o(r)&&(c=!1),s||c);r+=1);return c?1:s?0:null}function qu(e,t,n,r,i=0,a=0){let{mask:o,r:s}=e,c=Math.max(0,Math.floor(e.width)||0),l=Math.max(0,Math.floor(e.height)||0),u=(e,t)=>{let n=e-i,r=t-a;return n>=0&&r>=0&&n<c&&r<l?r*c+n:-1},d=r.strokes.length;if(d===0)return`no strokes`;let f=0,p=0;for(let e=0;e<d;e+=1){let i=r.strokes[e],a=i.x.length;if(a<2)return`stroke ${e}: ${a} points`;let c=new Set,l=new Set;for(let r=0;r<a;r+=1){let a=i.x[r],d=i.y[r];if(a<0||d<0||a>=t||d>=n)return`stroke ${e}: point outside the raster`;let f=d*t+a,p=u(a,d);if(p<0||!(s[p]>0)||o[p]===0)return`stroke ${e}: point outside the glyph`;if(c.has(f))return`stroke ${e}: pixel visited twice`;if(c.add(f),r>0){let t=a-i.x[r-1],n=d-i.y[r-1];if(Math.max(Math.abs(t),Math.abs(n))!==1)return`stroke ${e}: not 8-connected`;if(Math.abs(t)===1&&Math.abs(n)===1){let o=Math.min(a,i.x[r-1]),s=Math.min(d,i.y[r-1]),c=t===n?0:1;if(l.add(`${o},${s},${c}`),l.has(`${o},${s},${1-c}`))return`stroke ${e}: diagonal steps cross`}}}for(let e of i.ends)e===`cross`&&(f+=1),e===`joint`&&(p+=1)}let m=0,h=0;for(let e=0;e<r.junctions.length;e+=1){let i=r.junctions[e];if(!Number.isFinite(i.x)||!Number.isFinite(i.y)||i.x<0||i.y<0||i.x>t-1||i.y>n-1)return`junction ${e}: outside`;for(let t of[...i.over,...i.ending])if(!Number.isInteger(t)||t<0||t>=d)return`junction ${e}: stroke index out of range`;if(i.kind===`X`){if(m+=i.ending.length,i.over.length!==1)return`junction ${e}: X without one over`}else if(h+=i.ending.length,i.over.length>1)return`junction ${e}: T with many over`;let a=0;for(let e=-3;e<=3;e+=1)for(let r=-3;r<=3;r+=1){let o=Math.round(i.y)+e,c=Math.round(i.x)+r;if(c>=0&&o>=0&&c<t&&o<n){let e=u(c,o);e>=0&&s[e]>a&&(a=s[e])}}let o=2*a+2;for(let t of i.over){let n=r.strokes[t],a=!1;for(let e=1;e<n.x.length-1&&!a;e+=1)Math.hypot(n.x[e]-i.x,n.y[e]-i.y)<=o&&(a=!0);if(!a)return`junction ${e}: over stroke does not pass`}for(let t of i.ending){let n=r.strokes[t],a=n.x.length;if(Math.hypot(n.x[0]-i.x,n.y[0]-i.y)>o&&Math.hypot(n.x[a-1]-i.x,n.y[a-1]-i.y)>o)return`junction ${e}: ending stroke end is far`}}if(f!==m||p!==h)return`end marks do not match junctions`;let g=c*l,_=new Int32Array(g).fill(-1),v=[],y=0;for(let e=0;e<g;e+=1){if(!o[e]||_[e]>=0)continue;let r=[e];for(_[e]=y;r.length;){let e=r.pop(),s=e%c,l=s+i,d=(e-s)/c+a;for(let e=-1;e<=1;e+=1)for(let i=-1;i<=1;i+=1){let a=l+i,s=d+e;if(a<0||s<0||a>=t||s>=n)continue;let c=u(a,s);c>=0&&o[c]&&_[c]<0&&(_[c]=y,r.push(c))}}v.push(!1),y+=1}for(let e of r.strokes)for(let t=0;t<e.x.length;t+=1)v[_[u(e.x[t],e.y[t])]]=!0;let b=v.filter(e=>!e).length;return b>0?`unseeded glyph components: ${b}`:null}function Ju(e){let t=[[e[0]/10,e[1]/10]];for(let n=2;n+6<=e.length;n+=6){let r=e[n-2]/10,i=e[n-1]/10,a=e[n]/10,o=e[n+1]/10,s=e[n+2]/10,c=e[n+3]/10,l=e[n+4]/10,u=e[n+5]/10;for(let e=1;e<=48;e+=1){let n=e/48,d=1-n;t.push([d*d*d*r+3*d*d*n*a+3*d*n*n*s+n*n*n*l,d*d*d*i+3*d*d*n*o+3*d*n*n*c+n*n*n*u])}}return t}function Yu(e,t){if(e.length<2)return e.map(e=>[e[0],e[1]]);let n=[[e[0][0],e[0][1]]],r=0;for(let i=1;i<e.length;i+=1){let[a,o]=e[i-1],[s,c]=e[i],l=Math.hypot(s-a,c-o);if(!(l>0))continue;let u=t-r;for(;u<=l;)n.push([a+(s-a)*u/l,o+(c-o)*u/l]),u+=t;r=l-(u-t)}let i=e[e.length-1],a=n[n.length-1];return Math.hypot(i[0]-a[0],i[1]-a[1])>.25*t&&n.push([i[0],i[1]]),n}function Xu(e){let t=new Float64Array(Math.max(1,e.length));for(let n=1;n<e.length;n+=1)t[n]=t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]);return t}function Zu(e,t,n){let r=e.length;if(r<2)return[0,0];let i=Math.max(0,t-n),a=Math.min(r-1,t+n),o=e[a][0]-e[i][0],s=e[a][1]-e[i][1],c=Math.hypot(o,s);return c>0?[o/c,s/c]:[0,0]}function Qu(e,t){let n=0,r=e.length-1;if(!(t>=e[0]))return 0;for(;n<r;){let i=n+r+1>>1;e[i]<=t?n=i:r=i-1}return n}function $u(e,t){if(e.length<6)return null;let n=[[0,0,0],[0,0,0],[0,0,0]],r=[0,0,0],i=[0,0,0];for(let a=0;a<e.length;a+=1){let o=[e[a][0],e[a][1],1];for(let e=0;e<3;e+=1){for(let t=0;t<3;t+=1)n[e][t]+=o[e]*o[t];r[e]+=o[e]*t[a][0],i[e]+=o[e]*t[a][1]}}let a=ed(n,r),o=ed(n,i);if(!a||!o)return null;let s=[a[0],a[1],a[2],o[0],o[1],o[2]];return s.every(Number.isFinite)?s:null}function ed(e,t){let n=e.map((e,n)=>[...e,t[n]]);for(let e=0;e<3;e+=1){let t=e;for(let r=e+1;r<3;r+=1)Math.abs(n[r][e])>Math.abs(n[t][e])&&(t=r);if(!(Math.abs(n[t][e])>=1e-9))return null;[n[e],n[t]]=[n[t],n[e]];for(let t=0;t<3;t+=1){if(t===e)continue;let r=n[t][e]/n[e][e];for(let i=e;i<4;i+=1)n[t][i]-=r*n[e][i]}}return[n[0][3]/n[0][0],n[1][3]/n[1][1],n[2][3]/n[2][2]]}function td(e,t){let n=e.length;if(n===0)return null;let r=0,i=0,a=0,o=0;for(let s=0;s<n;s+=1)r+=e[s][0],i+=e[s][1],a+=t[s][0],o+=t[s][1];r/=n,i/=n,a/=n,o/=n;let s=0,c=0,l=0;for(let u=0;u<n;u+=1){let n=e[u][0]-r,d=e[u][1]-i,f=t[u][0]-a,p=t[u][1]-o;s+=n*f+d*p,c+=n*p-d*f,l+=n*n+d*d}if(!(l>=1e-9))return null;let u=s/l,d=c/l,f={a:u,b:d,tx:a-(u*r-d*i),ty:o-(d*r+u*i)};return Number.isFinite(f.a+f.b+f.tx+f.ty)?f:null}function nd(e,t,n,r,i,a){let o=[];for(let s=0;s+1<e.length;s+=1)for(let c=i?s+2:0;c+1<n.length;c+=1){let l=rd(e,t,n,r,s,c,i,a);l&&o.push(l)}return o}function rd(e,t,n,r,i,a,o,s){if(o&&!(Math.abs(r[a]-t[i])>=s))return null;let[c,l]=e[i],[u,d]=e[i+1],[f,p]=n[a],[m,h]=n[a+1],g=(u-c)*(h-p)-(d-l)*(m-f);if(Math.abs(g)<1e-12)return null;let _=((f-c)*(h-p)-(p-l)*(m-f))/g,v=((f-c)*(d-l)-(p-l)*(u-c))/g;return _<0||_>=1||v<0||v>=1?null:{x:c+_*(u-c),y:l+_*(d-l),ai:t[i]+_*(t[i+1]-t[i]),aj:r[a]+v*(r[a+1]-r[a])}}function id(e,t,n,r){if(e.length===1)return{d:Math.hypot(n-e[0][0],r-e[0][1]),x:e[0][0],y:e[0][1],a:0};let i={d:1/0,x:0,y:0,a:0};for(let a=0;a+1<e.length;a+=1){let[o,s]=e[a],[c,l]=e[a+1],u=c-o,d=l-s,f=u*u+d*d,p=f>0?((n-o)*u+(r-s)*d)/f:0;p=Math.max(0,Math.min(1,p));let m=o+p*u,h=s+p*d,g=Math.hypot(n-m,r-h);g<i.d&&(i={d:g,x:m,y:h,a:t[a]+p*(t[a+1]-t[a])})}return i}function ad(e,t,n,r,i){let a=nd(e,t,e,t,!0,i),o=null,s=1/0;for(let e of a){let t=Math.hypot(e.x-n,e.y-r);t<s&&(s=t,o=[Math.min(e.ai,e.aj),Math.max(e.ai,e.aj)])}return o}function od(e,t,n,r){let i=[],a=(e,t,a)=>{let o=e>=0&&t>=0&&e<n&&t<r?t*n+e:-1,s=i[i.length-1];s&&s.x===e&&s.y===t||i.push({x:e,y:t,p:o,a})},o=Math.floor(e[0][0]),s=Math.floor(e[0][1]);a(o,s,0);for(let n=1;n<e.length;n+=1){let r=Math.floor(e[n][0]),i=Math.floor(e[n][1]),c=t[n-1]+(t[n]-t[n-1])*.5,l=0;for(;(o!==r||s!==i)&&l<65536;)o+=Math.sign(r-o),s+=Math.sign(i-s),a(o,s,c),l+=1}return i}function sd(e){let t=[],n=new Map;for(let r of e){let e=n.get(r.p);if(e!==void 0){for(let r=e+1;r<t.length;r+=1)n.delete(t[r].p);t.length=e+1}else n.set(r.p,t.length),t.push(r)}return t}function cd(e){let t=e;for(let n=0;n<e.length+2;n+=1){let e=new Map,n=null;for(let r=0;r+1<t.length;r+=1){let i=t[r+1].x-t[r].x,a=t[r+1].y-t[r].y;if(Math.abs(i)!==1||Math.abs(a)!==1)continue;let o=i===a?0:1,s=`${Math.min(t[r].x,t[r+1].x)},${Math.min(t[r].y,t[r+1].y)}`,c=e.get(`${s},${1-o}`);if(c!==void 0){n=[c,r];break}e.set(`${s},${o}`,r)}if(!n)break;t=t.slice(0,n[0]+1).concat(t.slice(n[1]+1))}return t}var ld=65536,ud=[1,0,0,1,0,0],dd=new Set([`defs`,`clipPath`,`mask`,`marker`,`pattern`,`symbol`,`text`,`style`,`title`]),fd=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/;function pd(e,t){return[e[0]*t[0]+e[2]*t[1],e[1]*t[0]+e[3]*t[1],e[0]*t[2]+e[2]*t[3],e[1]*t[2]+e[3]*t[3],e[0]*t[4]+e[2]*t[5]+e[4],e[1]*t[4]+e[3]*t[5]+e[5]]}function md(e,t,n){return[e[0]*t+e[2]*n+e[4],e[1]*t+e[3]*n+e[5]]}var hd={"":1,px:1,in:96,cm:96/2.54,mm:96/25.4,pt:96/72,pc:16},gd=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*([A-Za-z%]*)$/;function _d(e){let t=e.trim().match(gd);if(!t)return;let n=hd[t[2].toLowerCase()];if(n===void 0)return;let r=Number(t[1])*n;return Number.isFinite(r)?r:void 0}function vd(e){if(!e)return[];let t=[],n=0;for(;n<e.length;){for(;n<e.length&&/[\s,]/.test(e[n]);)n+=1;if(n>=e.length)break;let r=e.slice(n).match(fd);if(!r)break;let i=Number(r[0]);if(!Number.isFinite(i))break;t.push(i),n+=r[0].length}return t}function yd(e){if(!e||!e.trim())return ud;let t=0,n=ud;for(;t<e.length;){for(;t<e.length&&/[\s,]/.test(e[t]);)t+=1;if(t>=e.length)return n;let r=e.slice(t).match(/^[A-Za-z]+/);if(!r)return ud;for(t+=r[0].length;t<e.length&&/\s/.test(e[t]);)t+=1;if(e[t]!==`(`)return ud;let i=e.indexOf(`)`,t+1);if(i<0)return ud;let a=e.slice(t+1,i),o=vd(a);if(a.replace(/[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/g,``).replace(/[\s,]/g,``))return ud;let s=null,c=o[0],l=c*Math.PI/180;switch(r[0]){case`matrix`:o.length===6&&(s=o);break;case`translate`:(o.length===1||o.length===2)&&(s=[1,0,0,1,c,o[1]??0]);break;case`scale`:(o.length===1||o.length===2)&&(s=[c,0,0,o[1]??c,0,0]);break;case`rotate`:if(o.length===1||o.length===3){let e=[Math.cos(l),Math.sin(l),-Math.sin(l),Math.cos(l),0,0];s=o.length===1?e:pd([1,0,0,1,o[1],o[2]],pd(e,[1,0,0,1,-o[1],-o[2]]))}break;case`skewX`:o.length===1&&(s=[1,0,Math.tan(l),1,0,0]);break;case`skewY`:o.length===1&&(s=[1,Math.tan(l),0,1,0,0])}if(!s||s.some(e=>!Number.isFinite(e)))return ud;n=pd(n,s),t=i+1}return n}function bd(e,t){let n=[];for(let r=0;r<e.pts.length;r+=2)n.push(...md(t,e.pts[r],e.pts[r+1]));return{closed:e.closed,ops:e.ops,pts:n}}var xd=class{s;i=0;constructor(e){this.s=e}sep(){for(;this.i<this.s.length&&/[\s,]/.test(this.s[this.i]);)this.i+=1}command(){return this.sep(),/[A-Za-z]/.test(this.s[this.i]??``)?this.s[this.i++]:null}peekCommand(){return this.sep(),/[A-Za-z]/.test(this.s[this.i]??``)}number(){this.sep();let e=this.s.slice(this.i).match(fd);if(!e)return null;let t=Number(e[0]);return Number.isFinite(t)?(this.i+=e[0].length,t):null}flag(){this.sep();let e=this.s[this.i];return e!==`0`&&e!==`1`?null:(this.i+=1,Number(e))}done(){return this.sep(),this.i>=this.s.length}};function Sd(e,t,n,r,i,a,o,s,c){let l=Math.abs(n),u=Math.abs(r);if(!(l>0)||!(u>0)||e===s&&t===c)return[];let d=i*Math.PI/180,f=Math.cos(d),p=Math.sin(d),m=(e-s)/2,h=(t-c)/2,g=f*m+p*h,_=-p*m+f*h,v=g*g/(l*l)+_*_/(u*u);if(v>1){let e=Math.sqrt(v);l*=e,u*=e}let y=Math.max(0,l*l*u*u-l*l*_*_-u*u*g*g),b=l*l*_*_+u*u*g*g,x=b===0?0:(a===o?-1:1)*Math.sqrt(y/b),S=x*(l*_/u),C=x*(-(u*g)/l),w=f*S-p*C+(e+s)/2,T=p*S+f*C+(t+c)/2,E=(e,t,n,r)=>Math.atan2(e*r-t*n,e*n+t*r),D=(g-S)/l,O=(_-C)/u,k=(-g-S)/l,A=(-_-C)/u,j=Math.atan2(O,D),M=E(D,O,k,A);!o&&M>0&&(M-=2*Math.PI),o&&M<0&&(M+=2*Math.PI);let N=Math.max(1,Math.ceil(Math.abs(M)/(Math.PI/2)));M/=N;let P=e=>[w+l*f*Math.cos(e)-u*p*Math.sin(e),T+l*p*Math.cos(e)+u*f*Math.sin(e)],F=e=>[-l*f*Math.sin(e)-u*p*Math.cos(e),-l*p*Math.sin(e)+u*f*Math.cos(e)],I=[];for(let e=0;e<N;e+=1){let e=j+M,t=P(j),n=P(e),r=F(j),i=F(e),a=4/3*Math.tan(M/4);I.push([t[0]+a*r[0],t[1]+a*r[1],n[0]-a*i[0],n[1]-a*i[1],n[0],n[1]]),j=e}return I[I.length-1][4]=s,I[I.length-1][5]=c,I}function Cd(e){if(!e||!e.trim())return[];let t=new xd(e),n=t.command();if(n!==`M`&&n!==`m`)return[];let r=[],i=0,a=0,o=0,s=0,c=null,l=n,u=``,d=[0,0],f=[0,0],p=(e=!1)=>{c&&c.ops.length>0&&(c.closed=e,r.push(c)),c=null},m=()=>c??={closed:!1,ops:``,pts:[i,a]},h=(e,t)=>{let n=m();(e!==i||t!==a)&&(n.ops+=`L`,n.pts.push(e,t)),i=e,a=t},g=(e,t,n,r,o,s)=>{let c=m();(e!==i||t!==a||n!==i||r!==a||o!==i||s!==a)&&(c.ops+=`C`,c.pts.push(e,t,n,r,o,s)),i=o,a=s},_=!0;outer:for(;l;){let e=l.toLowerCase(),n=l===e;if(!`mzlhvcsqta`.includes(e))break;if(e===`z`){if(p(!0),i=o,a=s,u=`z`,t.done())break;let e=t.command();if(e)l=e;else break;continue}let r=!1;for(;;){let m=i,v=a,y=()=>t.number(),b;if(e===`a`)b=[y(),y(),y(),t.flag(),t.flag(),y(),y()];else{let t=e===`h`||e===`v`?1:e===`c`?6:e===`s`||e===`q`?4:2;b=Array.from({length:t},y)}if(b.some(e=>e===null))break outer;let x=b;if(e===`m`){let e=x[0]+(n?i:0),t=x[1]+(n?a:0);r?h(e,t):(_||p(!1),i=e,a=t,o=i,s=a,c=null,_=!1,l=n?`l`:`L`)}else if(e===`l`)h(x[0]+(n?i:0),x[1]+(n?a:0));else if(e===`h`)h(x[0]+(n?i:0),a);else if(e===`v`)h(i,x[0]+(n?a:0));else if(e===`c`){let e=[x[0]+(n?i:0),x[1]+(n?a:0)],t=[x[2]+(n?i:0),x[3]+(n?a:0)],r=[x[4]+(n?i:0),x[5]+(n?a:0)];g(e[0],e[1],t[0],t[1],r[0],r[1]),d=t}else if(e===`s`){let e=u===`c`||u===`s`?[2*i-d[0],2*a-d[1]]:[i,a],t=[x[0]+(n?i:0),x[1]+(n?a:0)],r=[x[2]+(n?i:0),x[3]+(n?a:0)];g(e[0],e[1],t[0],t[1],r[0],r[1]),d=t}else if(e===`q`||e===`t`){let t=e===`q`?[x[0]+(n?i:0),x[1]+(n?a:0)]:u===`q`||u===`t`?[2*i-f[0],2*a-f[1]]:[i,a],r=e===`q`?2:0,o=[x[r]+(n?i:0),x[r+1]+(n?a:0)];g(i+2/3*(t[0]-i),a+2/3*(t[1]-a),o[0]+2/3*(t[0]-o[0]),o[1]+2/3*(t[1]-o[1]),o[0],o[1]),f=t}else if(e===`a`){let e=[x[5]+(n?i:0),x[6]+(n?a:0)];if(e[0]!==i||e[1]!==a){if(x[0]===0||x[1]===0)h(e[0],e[1]);else{let t=Sd(i,a,x[0],x[1],x[2],x[3],x[4],e[0],e[1]);for(let e of t)g(e[0],e[1],e[2],e[3],e[4],e[5])}}}if(u=e===`m`?`m`:e,i===m&&a===v&&e===`m`&&(u=`m`),r=!0,t.done()){l=``;break}if(t.peekCommand()){l=t.command()??``;break}}}return p(!1),r}function wd(e,t){if(e.length<4)return[];let n=e.slice(0,e.length-e.length%2),r=``,i=n.slice(0,2),a=n[0],o=n[1];for(let e=2;e<n.length;e+=2)(n[e]!==a||n[e+1]!==o)&&(r+=`L`,i.push(n[e],n[e+1])),a=n[e],o=n[e+1];return r?[{closed:t,ops:r,pts:i}]:[]}var Td=class{notes=new Set;length(e,t,n=0){let r=e?.[t];if(r===void 0||r.trim()===``)return n;let i=_d(r);return i===void 0?(this.notes.add(Ad[0]),n):i}};function Ed(e,t){let n=e.attrs,r=(e,r=0)=>t.length(n,e,r);switch(e.tag){case`path`:return Cd(n.d);case`line`:return wd([r(`x1`),r(`y1`),r(`x2`),r(`y2`)],!1);case`polyline`:return wd(vd(n.points),!1);case`polygon`:return wd(vd(n.points),!0);case`rect`:{let e=r(`x`),t=r(`y`),i=r(`width`),a=r(`height`);if(!(i>0)||!(a>0))return[];let o=n.rx===void 0?r(`ry`):r(`rx`),s=n.ry===void 0?o:r(`ry`);return!(o>0)||!(s>0)?wd([e,t,e+i,t,e+i,t+a,e,t+a],!0):(o=Math.min(o,i/2),s=Math.min(s,a/2),Cd(`M${e+o} ${t} H${e+i-o} A${o} ${s} 0 0 1 ${e+i} ${t+s} V${t+a-s} A${o} ${s} 0 0 1 ${e+i-o} ${t+a} H${e+o} A${o} ${s} 0 0 1 ${e} ${t+a-s} V${t+s} A${o} ${s} 0 0 1 ${e+o} ${t} Z`))}case`circle`:{let e=r(`r`);return e>0?Cd(`M${r(`cx`)+e} ${r(`cy`)} A${e} ${e} 0 0 1 ${r(`cx`)} ${r(`cy`)+e} A${e} ${e} 0 0 1 ${r(`cx`)-e} ${r(`cy`)} A${e} ${e} 0 0 1 ${r(`cx`)} ${r(`cy`)-e} A${e} ${e} 0 0 1 ${r(`cx`)+e} ${r(`cy`)} Z`):[]}case`ellipse`:{let e=r(`rx`),t=r(`ry`),n=r(`cx`),i=r(`cy`);return e>0&&t>0?Cd(`M${n+e} ${i} A${e} ${t} 0 0 1 ${n} ${i+t} A${e} ${t} 0 0 1 ${n-e} ${i} A${e} ${t} 0 0 1 ${n} ${i-t} A${e} ${t} 0 0 1 ${n+e} ${i} Z`):[]}default:return[]}}function Dd(e,t,n,r,i){let a=vd(i);if(a.length<4||!(a[2]>0)||!(a[3]>0)||!(n>0)||!(r>0))return[1,0,0,1,e,t];let o=Math.min(n/a[2],r/a[3]);return[o,0,0,o,e+(n-a[2]*o)/2-a[0]*o,t+(r-a[3]*o)/2-a[1]*o]}function Od(e,t){let n=t.length(e.attrs,`x`),r=t.length(e.attrs,`y`),i=vd(e.attrs.viewBox);return i.length<4||!(i[2]>0)||!(i[3]>0)?[1,0,0,1,n,r]:Dd(n,r,t.length(e.attrs,`width`),t.length(e.attrs,`height`),e.attrs.viewBox)}var kd=16384,Ad=Object.freeze([`読めない単位の長さ(em・ex・% など)は 0 として読んだ`,`CSS(style 属性)の transform・display は読まない`,`use の展開が多いので ${kd} 回で打ち切った`,`text(文字の要素)は縫わない`]),jd=/(?:^|;)\s*(?:transform|display)\s*:/i;function Md(e){let t=new Td;try{let n=new Map,r=e=>{e.attrs?.id&&n.set(e.attrs.id,e);for(let t of e.children??[])r(t)};r(e);let i=[],a=new Set,o=0,s=(r,c,l=!1)=>{if(r&&!a.has(r)){a.add(r);try{r.attrs?.style!==void 0&&jd.test(r.attrs.style)&&t.notes.add(Ad[1]);let a=pd(c,yd(r.attrs?.transform));if(r.tag===`use`){let e=r.attrs.href??r.attrs[`xlink:href`];if(e?.startsWith(`#`)){let i=n.get(e.slice(1));if(i){if(o>=kd){t.notes.add(Ad[2]);return}o+=1;let e=t.length(r.attrs,`x`),n=t.length(r.attrs,`y`),c=i.tag===`symbol`?Dd(e,n,t.length(r.attrs,`width`),t.length(r.attrs,`height`),i.attrs?.viewBox):[1,0,0,1,e,n];s(i,pd(a,c),!0)}}return}if(r.tag===`text`){t.notes.add(Ad[3]);return}if(dd.has(r.tag)&&!(l&&r.tag===`symbol`))return;r!==e&&r.tag===`svg`&&(a=pd(a,Od(r,t)));for(let e of Ed(r,t))i.push(bd(e,a));for(let e of r.children??[])s(e,a,l)}finally{a.delete(r)}}};s(e,ud);let c=vd(e.attrs?.viewBox),l=0,u=0,d=0,f=0;if(c.length>=4&&c[2]>0&&c[3]>0)[l,u,d,f]=c;else{let n=t.length(e.attrs,`width`),r=t.length(e.attrs,`height`);if(n>0&&r>0)d=n,f=r;else if(i.length>0){let e=1/0,t=1/0,n=-1/0,r=-1/0;for(let a of i)for(let i=0;i<a.pts.length;i+=2)e=Math.min(e,a.pts[i]),t=Math.min(t,a.pts[i+1]),n=Math.max(n,a.pts[i]),r=Math.max(r,a.pts[i+1]);l=e,u=t,d=n-e,f=r-t}}let p=Math.max(d,f),m=p>0&&Number.isFinite(p)?ld/p:1,h=e=>{let t=Math.round(e);return Number.isFinite(t)?Math.max(-(2**53-1),Math.min(2**53-1,t)):t<0?-(2**53-1):2**53-1},g=i.map(e=>({closed:e.closed,ops:e.ops,pts:e.pts.map((e,t)=>h((e-(t%2==0?l:u))*m))}));return{q:{width:p>0?Math.round(d*m):0,height:p>0?Math.round(f*m):0,lines:g},notes:[...t.notes]}}catch{return{q:{width:0,height:0,lines:[]},notes:[...t.notes]}}}function Nd(e){return Md(e).q}function Pd(e){return Md(e).notes}function Fd(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s;if(c===0)return Math.hypot(e-n,t-r);let l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(e-(n+l*o),t-(r+l*s))}var Id=65536;function Ld(e,t,n){let r=n===1/0?1/0:Number.isFinite(n)&&n>0?n:.1,i=Number.isFinite(t)?t:0,a=0,o=!1,s=e.lines.reduce((e,t)=>e+1+t.ops.length,0),c=[];for(let t of e.lines){if(a>=65536){o=!0;break}--s;let e=Array.from(t.pts,e=>e*i),n=[],l=(e,t)=>{(n.length<2||n[n.length-2]!==e||n[n.length-1]!==t)&&(n.push(e,t),a+=1)},u=e[0],d=e[1];l(u,d);let f=2;for(let n of t.ops){if(a>=65536){o=!0;break}if(--s,n===`L`){u=e[f],d=e[f+1],f+=2,l(u,d);continue}let t=[u,d,e[f],e[f+1],e[f+2],e[f+3],e[f+4],e[f+5]];if(f+=6,u=t[6],d=t[7],r===1/0){l(u,d);continue}let i=Math.max(1,Id-a-s),c=0,p=[t];for(;p.length>0;){let e=p.pop(),t=Math.max(Fd(e[2],e[3],e[0],e[1],e[6],e[7]),Fd(e[4],e[5],e[0],e[1],e[6],e[7]))<=r*.75;if(t||c+p.length+2>i){t||(o=!0),c+=1,l(e[6],e[7]);continue}let n=(e[0]+e[2])/2,a=(e[1]+e[3])/2,s=(e[2]+e[4])/2,u=(e[3]+e[5])/2,d=(e[4]+e[6])/2,f=(e[5]+e[7])/2,m=(n+s)/2,h=(a+u)/2,g=(s+d)/2,_=(u+f)/2,v=(m+g)/2,y=(h+_)/2;p.push([v,y,g,_,d,f,e[6],e[7]],[e[0],e[1],n,a,m,h,v,y])}}c.push({points:Float64Array.from(n),closed:t.closed})}return{lines:c,note:o?`SVG の線の点の数が上限 ${Id} を越えたので、先の曲線を細かく分けない`:null}}var Rd=1.1868238913561442,zd=1.2566370614359172,Q={text:`1234567890`,font:`bold 200px sans-serif`,printShow:`off`,threadShow:`on`,printColor:`#000000`,printOpacity:.3,printWidth:2,angle:Math.PI/4,stitchLayout:`flat`,lineSource:`text`,lineSvgSize:200,lineFlatten:.1,lineCloseGap:0,lineStitch:8,lineGap:0,lineMinLength:0,linePlace:`corner`,lineCornerAngle:45,lineCornerWindow:4,flowSigma:12,flowCoherence:.05,flowStop:.5,flowTurn:Math.PI/3,flowSplit:.25,strokePrune:3,strokeMerge:1,strokeJoin:75,strokeReach:1.5,strokeOver:`off`,strokeRow:20,strokeSigma:1/0,strokeOverlap:`exclusive`,strokeOverlapBend:40,strokeOverlapBack:1,strokeOverlapPress:1,strokeOverTrim:`on`,strokePhase:`on`,strokePhaseAngle:20,strokeEdgeInset:.5,strokePhaseSpread:.25,strokePhaseStretch:.15,strokeTipFill:`on`,strokeTipGap:.6,strokeTipStop:.25,strokeTCut:`off`,strokeTBack:2.5,strokeCornerMinSep:15,strokeRunLen:2,strokeSource:`outline`,...Eu,pitch:8,width:2,shadowRatio:1,lightAzimuth:zd,elevation:Rd,p:.4,k:.07,heightMode:`gap`,heightMax:1/0,stretch:1.042,stretchMode:`ratio`,stretchUnit:36,stretchTiming:`speed`,stretchSpeed:1350,stretchSmoothAccel:.5,stretchSmoothDecay:.15,stretchSmoothSnap:.5,stretchSectionLag:300,stretchGroup:`all`,stretchDuration:700,stretchOrder:`sequence`,stretchLineDuration:30,stitchStyle:`machine`,stretchPull:.9,stretchPullDelay:35,twist:0,gravityAlpha:4.363323129985823,gravityBeta:1.5707963267948966,align:0,wireSmax:.4,wireLref:300,alignScale:60,ply:.55,phiMax:Math.PI/3,phiRef:1,model:`wire`,step:.5,mergeGap:1,minLen:2,threadColor:`#ffffff`,background:`#6fcee2`,shadowStrength:1,lightSize:10*Math.PI/180,shadowPenumbraDownscale:4,shadowCoreDownscale:1,shade:Nn,plyPitch:6,plySlope:.5,shininess:1,plyContrast:.15,plyMode:`shade`,plyProfile:`wave`,plyGain:10,plyNotch:.15,section:`round`,bandWidth:6,bandFront:`#ffffff`,bandBack:`#ffffff`,bandThickness:0,material:`standard`,silkGloss:.8,silkSharpness:12,silkShift:.15,silkStreak:.5,silkDim:0,rubberGloss:.3,rubberSharpness:4,rubberRim:.2,iridThickness:650,iridRange:0,iridEta:1.45,iridMix:.85,iridLayer:1,iridFilm:2,iridGloss:1,iridSharpness:24,neonIntensity:1.6,neonWhite:.6,neonCoreMix:.6,neonCore:1,glowStrength:1.2,glowBlend:`add`,glowIllum:.8,glowRadius:48,glowScale:2,fiberTint:.25,fiberRim:.35,fiberLeak:5,fiberBendRadius:3,fiberLeakWidth:2,fiberShadowClear:.5,fiberExit:1,fiberExitWidth:1.5,glassColor:`#ffffff`,glassTint:.5,glassMode:`absorb`,glassHaze:1,glassEdge:5,glassMirror:0,glassGloss:.5,glassSharpness:30,glassEta:1.5,glassDispersion:0,glassSecondGloss:.5,glassSecondWidth:.3,glassDispersionMode:`trt`,glassSecondShift:.35,glassShadowClear:.5,glassCausticGain:1,glassCausticSamples:8,glassCausticBend:1,fuzzAmount:0,fuzzLength:.35,fuzzCurl:.5,fuzzLean:.7,fuzzWidth:.12,fuzzOpacity:.9,fuzzRootDark:0,fuzzTolerance:.25,fuzzShadow:1,fuzzShadowDownscale:4,fuzzShadowTolerance:1,fuzzShadowTaps:8,fuzzFlowReach:1,fuzzHoleWindow:.5,glassHairLayerAbove:25e5,cameraTilt:.5846852994181003,cameraTurn:0,cameraZoom:1,cameraDragTilt:.25*Math.PI/180,cameraDragTurn:-(.4*Math.PI)/180,cameraWheelZoom:.002,cameraPanX:0,cameraPanY:0,cameraFov:45,threadWiden:0,threadMinRadius:Mc,tuckRatio:Nc,threadPoints:33,light:{dir:s(zd),elevation:Rd}},{width:Bd,...Vd}=u(Q),Hd=3e3;function Ud(e,{from:t,to:n,duration:r}){if(e<0)return t;if(r<=0||e>=r)return n;if(t===n)return t;let i=e/r,a=i*i*(3-2*i);return t+(n-t)*a}function Wd(e){let t=null,n=()=>{let t=e.duration?.();return typeof t==`number`&&Number.isFinite(t)&&t>0?t:Hd},r=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},i=n=>{let r=t;if(!r)return;r.startedAt===null&&(r.startedAt=n);let a=n-r.startedAt,o=a>=r.duration,s=Ud(a,{from:r.from,to:r.to,duration:r.duration});e.draw(s,o),o?(t=null,e.finish(r.to)):r.frame=requestAnimationFrame(i)};return{play(r){if(t?.to===r)return;let a=e.value();if(!t&&a===r)return;let o=t;o?.frame!==null&&o?.frame!==void 0&&cancelAnimationFrame(o.frame),t={from:a,to:r,duration:n(),startedAt:null,frame:null},e.playing(!0),e.reducedMotion()?(e.draw(r,!0),t=null,e.finish(r)):t.frame=requestAnimationFrame(i)},stop:r}}var Gd=4,Kd=2**-53;function qd(e,t,n,r,i,a){let o=e.length;if(o===0)return;let s=(n,r)=>{let i=t[n];return i>0?Math.min(1,Math.max(0,(r-e[n])/i)):+(r>=e[n])},c=new Float64Array(o);for(let t=1;t<o;t+=1)c[t]=Math.min(e[t],c[t-1]+i);let l=1;for(;l<o;)l*=2;let u=null,d=(t,n)=>{if(t<0)return-1;if(!u){u=new Float64Array(2*l).fill(1/0);for(let t=0;t<o;t+=1)u[l+t]=e[t]-t*i;for(let e=l-1;e>=1;--e)u[e]=Math.min(u[2*e],u[2*e+1])}let r=l+t;if(u[r]<=n)return t;for(;;){if(r===1)return-1;if(r%2==1&&u[r-1]<=n){--r;break}r=Math.floor(r/2)}for(;r<l;)r=u[2*r+1]<=n?2*r+1:2*r;return r-l},f=[];for(let t=0;t<o&&!(n<c[t]);t+=1){let o=n-t*i;f.length=0;let l=t,u;for(;;){let e=n-(t-l)*i;if(e<0||e<c[l]){u=0;break}let r=s(l,e);if(l===0){u=r;break}if(r>=1){u=1;break}if(r>0){f.push(l),--l;continue}let a=n-(t-l+1)*i;if(a<0||a<c[l-1]){u=0;break}let p=d(l-1,o);for(;p>=0&&s(p,n-(t-p)*i)<=0;)p=d(p-1,o);if(p<0){u=0;break}f.push(-(l-p)),l=p}let p=u;for(let e=f.length-1;e>=0;--e){let a=f[e];if(a>=0)p=Math.min(1,1-(1-r*p)*(1-s(a,n-(t-a)*i)));else if(-a<=Gd)for(let e=0;e<-a;e+=1)p=Math.min(1,1-(1-r*p));else p=Math.min(1,p*r**+-a),p<Kd&&(p=0)}if(p>0)a(t,p);else if(n<=e[t])break}}function Jd(e,t,n,r,i,a=0,o=0){let s=Float64Array.from(t),c=Number.isFinite(r)&&r>0;if(c&&a>0&&o>0)return Xd(s,e,t,n,r,i,a,o);if(c&&a>0)return Yd(s,e,t,n,r,i,a);let l=c?Math.floor(Math.max(0,i)/r):1/0,u=0;for(let a=0;a<e.length;a+=1){let o=e[a],c=t[o];if(c===n)s[o]=n;else{if(u<l)s[o]=n;else if(u===l)s[o]=Ud(i-u*r,{from:c,to:n,duration:r});else break;u+=1}}return s}function Yd(e,t,n,r,i,a,o){let s=Math.max(0,a),c=Math.floor(s/i),l=0,u=0;for(let a=0;a<t.length;a+=1){let d=t[a],f=n[d];if(f===r){e[d]=r;continue}let p=Math.min(1,Math.max(0,(s-u*i)/i)),m=u===0?p:Math.min(1,1-(1-o*l)*(1-p));if(m<=0&&u>c)break;m>=1?e[d]=r:m>0&&(e[d]=f+(r-f)*(m*m*(3-2*m))),l=m,u+=1}return e}function Xd(e,t,n,r,i,a,o,s){let c=[];for(let i=0;i<t.length;i+=1){let a=t[i];n[a]===r?e[a]=r:c.push(a)}let l=c.length,u=new Float64Array(l);for(let e=0;e<l;e+=1)u[e]=e*i;return qd(u,new Float64Array(l).fill(i),Math.max(0,a),o,s,(t,i)=>{let a=c[t],o=n[a];e[a]=i>=1?r:o+(r-o)*(i*i*(3-2*i))}),e}function Zd(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function Qd(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=n=>{let i=t;if(!i)return;i.startedAt===null&&(i.startedAt=n);let a=n-i.startedAt;if(a>=i.total){let n=new Float64Array(i.from.length).fill(i.to);i.current=n,t=null,e.draw(n,i.to,!0),e.finish(i.to);return}let o=Jd(i.order,i.from,i.to,i.lineMs,a,i.pull,i.delay);i.current=o,e.draw(o,Zd(o),!1),i.frame=requestAnimationFrame(r)};return{play(n){if(t?.to===n)return;let i=Array.from(e.order()),a=i.length,o=t?Float64Array.from(t.current):new Float64Array(a).fill(e.value());if(!t&&o.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let s=n<Zd(o)?i:i.reverse(),c=0;for(let e=0;e<o.length;e+=1)o[e]!==n&&(c+=1);let l=e.lineDuration(),u=e.pull?.()??0,d=e.pullDelay?.()??0,f=Number.isFinite(l)&&l>0?c*l:0,p=t!==null;if(t={order:s,from:o,to:n,lineMs:l,pull:u,delay:d,total:f,startedAt:null,frame:null,current:o},p||e.playing(!0),e.reducedMotion()){let r=new Float64Array(a).fill(n);t=null,e.draw(r,n,!0),e.finish(n)}else t.frame=requestAnimationFrame(r)},stop:n}}var $d=class e extends EventTarget{static fps=60;snap;_accel=0;_decay=0;_brake=0;scalar;n;pos;tgt;vel;dir;perp;active=!1;_phase=`idle`;d0=0;constructor(e,t,n,r={}){super();let i=r.value??0;this.scalar=typeof i==`number`;let a=this.scalar?1:Array.isArray(i)?i.length:0;if(!(a>=1))throw RangeError(`SmoothInOut: value must be a number or a non-empty number[]`);if(this.n=a,this.pos=new Float64Array(a),this.tgt=new Float64Array(a),this.vel=new Float64Array(a),this.dir=new Float64Array(a),this.perp=new Float64Array(a),this.read(i,this.pos,`value`),this.tgt.set(this.pos),this.accel=e,this.decay=t,!(n>=0)||!Number.isFinite(n))throw RangeError(`SmoothInOut: snap must be >= 0 (got ${n})`);this.snap=n,this.brake=r.brake??2}get axes(){return this.n}get accel(){return this._accel}set accel(e){if(!(e>0)||!Number.isFinite(e))throw RangeError(`SmoothInOut: accel must be > 0 (got ${e})`);this._accel=e}get decay(){return this._decay}set decay(e){if(!(e>0&&e<1))throw RangeError(`SmoothInOut: decay must be in (0, 1) (got ${e})`);this._decay=e}get brake(){return this._brake}set brake(e){if(!(e>0)||!Number.isFinite(e))throw RangeError(`SmoothInOut: brake must be > 0 (got ${e})`);this._brake=e}get value(){return this.out(this.pos,1)}get target(){return this.out(this.tgt,1)}get velocity(){return this.out(this.vel,1/e.fps)}get speed(){let t=0;for(let e=0;e<this.n;e++)t+=this.vel[e]*this.vel[e];return Math.sqrt(t)/e.fps}get idle(){return!this.active}get phase(){return this._phase}get progress(){return!this.active||!(this.d0>0)?1:Math.min(1,Math.max(0,1-this.dist()/this.d0))}get eta(){if(!this.active)return 0;if(!(this.snap>0))return 1/0;let t=e.fps,n=this._accel*t*t,r=-Math.log(1-this._decay)*t,i=this._brake*n,a=0;for(let e=0;e<this.n;e++)a+=(this.tgt[e]-this.pos[e])**2;a=Math.sqrt(a);let o=0;if(a>0)for(let e=0;e<this.n;e++)o+=this.vel[e]*(this.tgt[e]-this.pos[e])/a;let s=0;if(o<0){let e=-o/i;s+=e,a+=-o*e/2,o=0}if(a<=this.snap)return s*1e3;let c=0,l=o-r*a;if(l<0){let e=.5*r*n,t=n+r*o;c=-2*l/(t+Math.sqrt(t*t-4*e*l))}let u=a-o*c-.5*n*c*c;return u<=this.snap?(s+c)*1e3:(s+c+Math.log(u/this.snap)/r)*1e3}to(e){return this.read(e,this.tgt,`target`),this.active=!0,this.d0=this.dist(),this}jump(e){return this.read(e,this.pos,`value`),this.tgt.set(this.pos),this.vel.fill(0),this.active=!1,this._phase=`idle`,this}stop(){return this.active&&(this.jump(this.value),this.dispatchEvent(new Event(`stop`))),this}step(t){if(!this.active)return this.value;let n=t/1e3;if(!(n>0))return this.value;let r=e.fps,i=this._accel*r*r,a=-Math.log(1-this._decay)*r,o=this._brake*i,s=this.n,c=this.pos,l=this.tgt,u=this.vel,d=this.dir,f=this.perp,p=0;for(let e=0;e<s;e++){let t=l[e]-c[e];d[e]=t,p+=t*t}p=Math.sqrt(p);let m=0;if(p>0){for(let e=0;e<s;e++)d[e]/=p;for(let e=0;e<s;e++)m+=u[e]*d[e]}else d.fill(0);let h=0;for(let e=0;e<s;e++)f[e]=u[e]-m*d[e],h+=f[e]*f[e];h=Math.sqrt(h);let g=0,_=0;if(h>0){let e=h/o;e>=n?(_=(h-.5*o*n)*n,g=h-o*n):_=.5*h*e}let v=n,y=0,b=`brake`;if(m<0){let e=-m/o;e>=n?(y=m*n+.5*o*n*n,m+=o*n,v=0):(y=.5*m*e,m=0,v-=e),p-=y}if(v>0&&p>0){let e=0,t=m-a*p;if(t<0){let n=.5*a*i,r=i+a*m;e=-2*t/(r+Math.sqrt(r*r-4*n*t))}let n,r;e>=v?(n=p-m*v-.5*i*v*v,r=m+i*v,n<0&&(n=0),b=`in`):(n=Math.max(0,p-m*e-.5*i*e*e)*Math.exp(-a*(v-e)),r=a*n,b=`out`),y+=p-n,m=r}let x=h>0?_/h:0,S=h>0?g/h:0;for(let e=0;e<s;e++)c[e]+=y*d[e]+x*f[e],u[e]=m*d[e]+S*f[e];this._phase=b;let C=0;for(let e=0;e<s;e++){let t=l[e]-c[e];C+=t*t}return Math.sqrt(C)<=this.snap&&g===0&&m>=0&&(c.set(l),u.fill(0),this.active=!1,this._phase=`idle`,this.dispatchEvent(new Event(`done`))),this.value}dist(){let e=0;for(let t=0;t<this.n;t++)e+=(this.tgt[t]-this.pos[t])**2;return Math.sqrt(e)}out(e,t){return this.scalar?e[0]*t:Array.from(e,e=>e*t)}read(e,t,n){if(this.scalar){if(typeof e!=`number`||!Number.isFinite(e))throw TypeError(`SmoothInOut: ${n} must be a finite number`);t[0]=e}else{if(!Array.isArray(e)||e.length!==this.n)throw RangeError(`SmoothInOut: ${n} must be a number[] of length ${this.n}`);for(let r=0;r<this.n;r++){let i=e[r];if(typeof i!=`number`||!Number.isFinite(i))throw TypeError(`SmoothInOut: ${n}[${r}] must be a finite number`);t[r]=i}}}};function ef(e,t,n,r){let i=new Float64Array(e.length);for(let a=0;a<e.length;a+=1)i[a]=e[a]===t?0:1e3*Math.abs(t-e[a])*n[a]/r;return i}function tf(e,t){let n=0,r=0;for(let t=0;t<e.length;t+=1)n=Math.max(n,e[t]),r+=e[t];return t?n:r}var nf=e=>Math.min(1,Math.max(0,e)),rf=(e,t,n)=>n>=1?t:n<=0?e:e+(t-e)*n;function af(e,t,n,r,i,a,o=0,s=0){let c=Float64Array.from(t);if(i>=tf(r,a))return c.fill(n);let l=Math.max(0,i);if(a){for(let e=0;e<t.length;e+=1){let i=t[e];if(i===n)continue;let a=r[e];c[e]=rf(i,n,a>0?nf(l/a):1)}return c}let u=o>0;if(u&&s>0)return of(c,e,t,n,r,l,o,s);let d=0,f=0,p=0;for(let i=0;i<e.length;i+=1){let a=e[i],s=t[a];if(s===n)continue;let m=r[a],h=m>0?nf((l-d)/m):+(l>=d),g=p===0||!u?h:Math.min(1,1-(1-o*f)*(1-h));if(g<=0)break;c[a]=rf(s,n,g),f=g,d+=m,p+=1}return c}function of(e,t,n,r,i,a,o,s){let c=[];for(let e=0;e<t.length;e+=1)n[t[e]]!==r&&c.push(t[e]);let l=c.length,u=new Float64Array(l),d=new Float64Array(l),f=0;for(let e=0;e<l;e+=1)u[e]=f,d[e]=i[c[e]],f+=d[e];return qd(u,d,a,o,s,(t,i)=>{let a=c[t];e[a]=rf(n[a],r,i)}),e}function sf(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function cf(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let a=t;if(!a)return;a.startedAt===null&&(a.startedAt=n);let o=n-a.startedAt;if(o>=a.total){r(a.from.length,a.to);return}let s=af(a.order,a.from,a.to,a.durations,o,a.together,a.pull,a.delay);a.current=s,e.draw(s,sf(s),!1),a.frame=requestAnimationFrame(i)};return{play(n){if(t?.to===n)return;let a=Array.from(e.order()),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=n<sf(c)?a:a.reverse(),u=e.together(),d=u?0:e.pull?.()??0,f=u?0:e.pullDelay?.()??0,p=ef(c,n,o,e.speed()),m=tf(p,u),h=t!==null;t={order:l,from:c,to:n,durations:p,together:u,pull:d,delay:f,total:m,startedAt:null,frame:null,current:c},h||e.playing(!0),e.reducedMotion()||!(Number.isFinite(m)&&m>0)?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}var lf=e=>Number.isFinite(e)&&e>0?e:Q.stretchSmoothAccel,uf=e=>e>0&&e<1?e:Q.stretchSmoothDecay,df=e=>Number.isFinite(e)&&e>0?e:Q.stretchSmoothSnap;function ff(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function pf(e,t,n,r,i){let a=Float64Array.from(t),o=0;for(let s=0;s<e.length;s+=1){let c=e[s];if(i<=o)break;let l=r[c];a[c]=i>=o+l?n:t[c]+(n-t[c])*(i-o)/l,o+=l}return a}var mf=1024,hf=1e-13,gf=0;function _f(e,t,n,r){let i=0;for(let a=0;a<e.length;a+=1){let o=e[a];i+=Math.abs(t[o]-n)*r[o]}return i}function vf(e,t,n,r,i,a,o,s){let c=mf,l=tf(r,!1),u=e=>e/c*l,d=a=>(gf+=1,_f(e,af(e,t,n,r,a,!1,o,s),n,i)),f=new Float64Array(1025).fill(NaN);f[0]=a,f[c]=0;let p=e=>{let t=f[e];return Number.isNaN(t)&&(t=d(u(e)),f[e]=t),t},m=hf*a,h=0;return{stretches(i){for(;h>0&&p(h)<=i;)--h;let a=h+1;if(!(p(a)<=i)&&a<c){let e=!Number.isNaN(f[h+1]),t=c;for(let n=1;;n=e?n*2:1){let e=Math.min(a+n,c);if(p(e)<=i||e===c){t=e;break}a=e}for(;t-a>1;){let e=a+Math.floor((t-a)/2);p(e)<=i?t=e:a=e}h=t-1}else a>=c&&(h=1023);let l=u(h),g=u(h+1),_=p(h)-i,v=p(h+1)-i,y;if(!(_>0))y=l;else if(!(v<0))y=g;else{let e=0,t=_,n=v,r=l,a=_,o=p(h+1)===0?l:g,s=p(h+1)===0?_:v,c=p(h+1)===0;for(let u=0;u<12;u+=1){let u=s===a?NaN:o-s*(o-r)/(s-a);if(u>l&&u<g||(u=c?l+(g-l)/2:(l*v-g*_)/(v-_)),u>l&&u<g||(u=l+(g-l)/2),u<=l||u>=g)break;let f=d(u),p=f-i;if(f!==0&&(r=o,a=s,o=u,s=p),p<0?(g=u,v=p,n=p,c=f===0,e===-1&&(_/=2),e=-1):(l=u,_=p,t=p,e===1&&(v/=2),e=1),Math.abs(p)<=m)break}if(Math.min(t,-n)<=m)y=t<-n?l:g;else{for(;;){let e=l+(g-l)/2;if(e<=l||e>=g)break;d(e)-i>0?l=e:g=e}y=g}}return af(e,t,n,r,y,!1,o,s)}}}function yf(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let s=t;if(!s)return;if(s.together){o(s,s.together,n);return}if(s.warp){a(s,s.warp,n);return}if(s.last!==null&&(s.driver.step(n-s.last),s.driver.idle)){r(s.from.length,s.to);return}s.last=n;let c=pf(s.seq,s.from,s.to,s.ex,s.L0-s.driver.value);s.current=c,e.draw(c,ff(c),!1),s.frame=requestAnimationFrame(i)},a=(t,n,a)=>{n.startedAt===null&&(n.startedAt=a);let o=a-n.startedAt,s;if(o>0){let e=n.probe;if(e.jump(t.L0),e.to(0),e.step(o),e.idle){r(t.from.length,t.to);return}s=n.solver.stretches(e.value)}else s=Float64Array.from(t.from);t.current=s,e.draw(s,ff(s),!1),t.frame=requestAnimationFrame(i)},o=(t,n,a)=>{n.startedAt===null&&(n.startedAt=a);let o=a-n.startedAt,s=Float64Array.from(t.from);if(o>0){let e=n.probe;if(e.jump(t.L0),e.to(0),e.step(o),e.idle){r(t.from.length,t.to);return}let i=1-e.value/t.L0;if(i>=1)s.fill(t.to);else if(i>0)for(let e=0;e<s.length;e+=1)s[e]=t.from[e]+(t.to-t.from[e])*i}t.current=s,e.draw(s,ff(s),!1),t.frame=requestAnimationFrame(i)};return{play(n){if(t?.to===n)return;let a=Array.from(e.order()),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=(n<ff(c)?a:a.reverse()).filter(e=>e>=0&&e<s&&c[e]!==n),u=new Float64Array(s),d=0;for(let e of l)u[e]=Math.abs(c[e]-n)*o[e],d+=u[e];let f=lf(e.accel()),p=uf(e.decay()),m=df(e.snap());if(e.together?.()===!0){let a=0;for(let e=0;e<s;e+=1)a+=Math.abs(c[e]-n)*o[e];let l=t!==null;if(t={seq:[],from:c,to:n,ex:new Float64Array(s),L0:a,driver:new $d(f,p,m,{value:0}),last:null,frame:null,current:c,warp:null,together:{probe:new $d(f,p,m,{value:0}),startedAt:null}},l||e.playing(!0),e.reducedMotion()||!(Number.isFinite(a)&&a>0)){r(s,n);return}t.frame=requestAnimationFrame(i);return}let h=new $d(f,p,m,{value:Number.isFinite(d)?d:0});h.to(0);let g=e.pull?.()??0,_=e.pullDelay?.()??0,v=(e.speed?.()??Q.stretchSpeed)*_/1e3,y=null;if(g>0&&v!==1/0){let e=Float64Array.from(c);for(let t of l)u[t]>0||(e[t]=n);y={solver:vf(l,e,n,u,Float64Array.from(o),d,g,v>0?v:0),probe:new $d(f,p,m,{value:Number.isFinite(d)?d:0}),startedAt:null}}let b=t!==null;t={seq:l,from:c,to:n,ex:u,L0:d,driver:h,last:null,frame:null,current:c,warp:y,together:null},b||e.playing(!0),e.reducedMotion()||!(Number.isFinite(d)&&d>0)?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}var bf=e=>Number.isFinite(e)&&e>0?e:Q.stretchSmoothAccel,xf=e=>e>0&&e<1?e:Q.stretchSmoothDecay,Sf=e=>Number.isFinite(e)&&e>0?e:Q.stretchSmoothSnap,Cf=e=>Number.isFinite(e)?e>0?e:0:Q.stretchSectionLag,wf=e=>typeof e==`number`&&Number.isFinite(e)&&e>0?e:Hd;function Tf(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function Ef(e,t){if(e.length<1||e[0]!==0||e[e.length-1]!==t)return!1;for(let t=1;t<e.length;t+=1){let n=e[t];if(!Number.isInteger(n)||!(n>e[t-1]))return!1}return!0}function Df(e,t,n){for(let r=0;r<e.length;r+=1)n[e[r]]=t[r]}function Of(e,t,n){for(let r of e)n[r]=t}function kf(e,t,n,r,i,a,o){let s=e.length;if(o.timing===`speed`){let s=ef(n,i,r,o.speed),c=tf(s,o.together),l=Number.isFinite(c)&&c>0,u=o.together?0:o.pull,d=o.together?0:o.pullDelay;return{lines:e,start:a,frame(r,a){return!l||r>=c?(Of(e,i,a),!0):(Df(e,af(t,n,i,s,r,o.together,u,d),a),!1)}}}if(o.timing===`duration`&&!o.together){let r=o.lineDuration,c=0;for(let e=0;e<s;e+=1)n[e]!==i&&(c+=1);let l=Number.isFinite(r)&&r>0?c*r:0;return{lines:e,start:a,frame(a,s){return a>=l?(Of(e,i,s),!0):(Df(e,Jd(t,n,i,r,a,o.pull,o.pullDelay),s),!1)}}}if(o.timing===`duration`){let t=wf(o.duration);return{lines:e,start:a,frame(r,a){if(r>=t)return Of(e,i,a),!0;for(let o=0;o<s;o+=1)a[e[o]]=Ud(r,{from:n[o],to:i,duration:t});return!1}}}if(o.together){let t=0;for(let e=0;e<s;e+=1)t+=Math.abs(n[e]-i)*r[e];let c=new $d(o.accel,o.decay,o.snap,{value:0});return{lines:e,start:a,frame(r,a){if(!(r>0))return Df(e,n,a),!1;if(c.jump(t),c.to(0),c.step(r),c.idle)return Of(e,i,a),!0;let o=1-c.value/t;for(let t=0;t<s;t+=1){let r=e[t],s=n[t];a[r]=o>=1?i:o>0?s+(i-s)*o:s}return!1}}}let c=t.filter(e=>n[e]!==i),l=new Float64Array(s),u=0;for(let e of c)l[e]=Math.abs(n[e]-i)*r[e],u+=l[e];let d=o.speed*o.pullDelay/1e3;if(o.pull>0&&d!==1/0){let t=Float64Array.from(n);for(let e of c)l[e]>0||(t[e]=i);let s=null,f=new $d(o.accel,o.decay,o.snap,{value:Number.isFinite(u)?u:0});return{lines:e,start:a,frame(a,p){return a>0?(f.jump(u),f.to(0),f.step(a),f.idle?(Of(e,i,p),!0):(s??=vf(c,t,i,l,r,u,o.pull,d>0?d:0),Df(e,s.stretches(f.value),p),!1)):(Df(e,n,p),!1)}}}let f=new $d(o.accel,o.decay,o.snap,{value:Number.isFinite(u)?u:0});f.to(0);let p=0,m=!1;return{lines:e,start:a,frame(t,r){return m?(Of(e,i,r),!0):t>p&&(f.step(t-p),p=t,f.idle)?(m=!0,Of(e,i,r),!0):(Df(e,pf(c,n,i,l,u-f.value),r),!1)}}}function Af(e,t,n,r,i,a){let o=t.length,s=Array.from(e.order),c=Ef(e.starts,s.length)?Array.from(e.starts):Array.from({length:s.length+1},(e,t)=>t),l=n<Tf(t),u=[];for(let e=0;e+1<c.length;e+=1)u.push(s.slice(c[e],c[e+1]).filter(e=>Number.isInteger(e)&&e>=0&&e<o));l||u.reverse();let d=[],f=[];for(let e of u){let o=[...e].sort((e,t)=>e-t),s=new Float64Array(o.length),c=new Float64Array(o.length),u=new Map,p=0;for(let e=0;e<o.length;e+=1){let i=o[e];u.set(i,e),s[e]=t[i],c[e]=r[i],p+=Math.abs(t[i]-n)*r[i]}if(!(Number.isFinite(p)&&p>0)){f.push(...e);continue}let m=(l?e:[...e].reverse()).map(e=>u.get(e));d.push(kf(o,m,s,c,n,d.length*i,a))}return{runners:d,still:f}}function jf(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let a=t;if(!a)return;a.startedAt===null&&(a.startedAt=n);let o=n-a.startedAt,s=Float64Array.from(a.from);o>0&&Of(a.plan.still,a.to,s);let c=!0;for(let e of a.plan.runners){let t=o-e.start;t<0?c=!1:e.frame(t,s)||(c=!1)}c?r(a.from.length,a.to):(a.current=s,e.draw(s,Tf(s),!1),a.frame=requestAnimationFrame(i))};return{play(n){if(t?.to===n)return;let a=e.sections(),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=e.timing(),u={timing:l===`duration`||l===`smooth`?l:`speed`,together:e.together(),speed:e.speed(),duration:e.duration(),lineDuration:e.lineDuration(),pull:e.pull(),pullDelay:e.pullDelay(),accel:bf(e.accel()),decay:xf(e.decay()),snap:Sf(e.snap())},d=Af(a,c,n,o,Cf(e.lag()),u),f=t!==null;t={plan:d,from:c,to:n,startedAt:null,frame:null,current:c},f||e.playing(!0),e.reducedMotion()||d.runners.length===0?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}function Mf(e,t){let n=Number.isFinite(t)&&t>0?t:1;return Number.isInteger(n)?Math.round(e):Math.round(e*n)/n}function Nf(e){let{zeroCenter:t,viewportWidth:n,viewportHeight:r,panX:i,panY:a,devicePixelRatio:o}=e,s=t!==void 0&&Number.isFinite(t.x)&&Number.isFinite(t.y),c=s?t.x:n/2,l=s?t.y:r/2,u=Mf(n/2+i-c,o),d=Mf(r/2+a-l,o);return{offsetX:u,offsetY:d,center:{x:u+c,y:d+l}}}function Pf(e){let t=new Uint32Array(e.length+1);for(let n=0;n<e.length;n+=1)t[n+1]=t[n]+e[n].center.length;let n=t[e.length],r=new Float64Array(n*3),i=new Float64Array(n*2),a=new Float64Array(n*2),o=new Float64Array(n);for(let n=0;n<e.length;n+=1){let s=e[n];for(let e=0;e<s.center.length;e+=1){let c=t[n]+e;r[c*3]=s.center[e].x,r[c*3+1]=s.center[e].y,r[c*3+2]=s.center[e].z,i[c*2]=s.shadow[e].x,i[c*2+1]=s.shadow[e].y,a[c*2]=s.normal[e].x,a[c*2+1]=s.normal[e].y,o[c]=s.lightSide[e]}}return{count:e.length,start:t,center:r,shadow:i,normal:a,lightSide:o}}var Ff=Math.PI/4,If=.8,Lf=-Math.SQRT1_2,Rf=-Math.SQRT1_2;function zf(e){if(/^#[0-9a-f]{6}$/i.test(e))return[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16))}function Bf(e,t){e.fillStyle=`#000000`,e.fillStyle=t.background;let n=String(e.fillStyle),r=zf(n),i=/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(n),a=r??(i?[Number(i[1]),Number(i[2]),Number(i[3])]:[0,0,0]);return`rgb(${In([a[0]/255,a[1]/255,a[2]/255,1],Fn(t)).slice(0,3).map(e=>Math.round(e*255)).join(`, `)})`}var Vf=256,Hf=1.25;function Uf(e,t){if(t&&t.front===e)return t;let n=zf(e)??[255,255,255],r=[];for(let e=0;e<Vf;e+=1){let t=e/255*Hf,i=Math.min(255,Math.round(n[0]*t)),a=Math.min(255,Math.round(n[1]*t)),o=Math.min(255,Math.round(n[2]*t));r.push(`rgb(${i},${a},${o})`)}return{front:e,fills:r}}function Wf(e,t,n,r,i){return e[r*3]+i*n*t[r*3]}function Gf(e,t,n,r,i){return e[r*3+1]+i*n*t[r*3+1]}function Kf(e,t,n,r,i,a){return Math.max(0,e[i*3+2]+a*n*t[i*3+2])/r}function qf(e,t,n,r,i,a,o){return Wf(e,t,n,a,o)-r*Kf(e,t,n,i,a,o)}function Jf(e,t,n,r,i,a,o){return Gf(e,t,n,a,o)-r*Kf(e,t,n,i,a,o)}function Yf(e,t,n,r,i){let a=t.band,o=t.bandNormal;if(!a||!o||!n.band)return;let s=t.center,c=Math.max(0,n.band.width)/2,l=n.light?.dir.x??Lf,u=n.light?.dir.y??Rf,d=n.light?.elevation??Ff,f=Math.tan(d),p=Math.cos(d),m=l*p,h=u*p,g=Math.sin(d),_=.9-.7*If,v=.9*If;e.globalAlpha=1,e.fillStyle=Bf(e,n);for(let n=0;n<t.count;n+=1){let r=t.start[n],i=t.start[n+1];if(!(i-r<2)){e.beginPath();for(let t=r;t+1<i;t+=1)e.moveTo(qf(s,a,c,l,f,t,1),Jf(s,a,c,u,f,t,1)),e.lineTo(qf(s,a,c,l,f,t,-1),Jf(s,a,c,u,f,t,-1)),e.lineTo(qf(s,a,c,l,f,t+1,-1),Jf(s,a,c,u,f,t+1,-1)),e.lineTo(qf(s,a,c,l,f,t+1,1),Jf(s,a,c,u,f,t+1,1)),e.closePath();e.fill(`nonzero`)}}e.globalAlpha=1,e.lineWidth=.5;for(let n=0;n<t.count;n+=1){let l=t.start[n],u=t.start[n+1];for(let t=l;t+1<u;t+=1){let n=o[t*3]+o[(t+1)*3],l=o[t*3+1]+o[(t+1)*3+1],u=o[t*3+2]+o[(t+1)*3+2],d=Math.hypot(n,l,u)||1,f=u,p=f>=0?1/d:-1/d,y=_+v*Math.max(0,(n*m+l*h+u*g)*p),b=Math.min(255,Math.max(0,Math.round(y/Hf*255))),x=(f>=0?r:i).fills[b];e.fillStyle=x,e.strokeStyle=x,e.beginPath(),e.moveTo(Wf(s,a,c,t,1),Gf(s,a,c,t,1)),e.lineTo(Wf(s,a,c,t,-1),Gf(s,a,c,t,-1)),e.lineTo(Wf(s,a,c,t+1,-1),Gf(s,a,c,t+1,-1)),e.lineTo(Wf(s,a,c,t+1,1),Gf(s,a,c,t+1,1)),e.closePath(),e.fill(),e.stroke()}}}function Xf(e,t){let n=e.getContext(`2d`);if(!n)throw Error(`Canvas 2D context is unavailable`);let r,i,a,o=t=>{let r=t.scale??1,i=Math.round(t.cssW*r*t.dpr),o=Math.round(t.cssH*r*t.dpr),s=t.cssW*r,c=t.cssH*r,l=t.dpr*r,u=n.getTransform();if(a&&a.bitmapW===i&&a.bitmapH===o&&a.cssW===s&&a.cssH===c&&a.transform===l&&e.width===i&&e.height===o&&e.style.width===a.styleW&&e.style.height===a.styleH&&u.a===a.matrix[0]&&u.b===a.matrix[1]&&u.c===a.matrix[2]&&u.d===a.matrix[3]&&u.e===a.matrix[4]&&u.f===a.matrix[5])return;e.width=i,e.height=o,e.style.width=`${s}px`,e.style.height=`${c}px`,n.setTransform(l,0,0,l,0,0);let d=n.getTransform();a={bitmapW:i,bitmapH:o,cssW:s,cssH:c,styleW:e.style.width,styleH:e.style.height,transform:l,matrix:[d.a,d.b,d.c,d.d,d.e,d.f]}},s=(e,t,n)=>{n?n.measure(`draw`,()=>c(e,t)):c(e,t)},c=(t,a)=>{if(n.save(),n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.fillStyle=a.background,n.fillRect(0,0,e.width,e.height),n.restore(),n.lineCap=`round`,n.lineJoin=`round`,n.shadowBlur=0,a.band&&t.band&&t.bandNormal){r=Uf(a.band.front,r);let e=a.band.back??a.band.front;i=e===a.band.front?r:Uf(e,i),Yf(n,t,a,r,i)}else{n.globalAlpha=1,n.strokeStyle=Bf(n,a),n.lineWidth=a.width;for(let e=0;e<t.count;e+=1){let r=t.start[e],i=t.start[e+1];if(!(i-r<2)){n.beginPath(),n.moveTo(t.shadow[r*2],t.shadow[r*2+1]);for(let e=r+1;e<i;e+=1)n.lineTo(t.shadow[e*2],t.shadow[e*2+1]);n.stroke()}}n.globalAlpha=1;for(let e=0;e<t.count;e+=1){let r=t.start[e],i=t.start[e+1];if(!(i-r<2))for(let e of a.layers){n.strokeStyle=e.color,n.lineWidth=a.width*e.widthRatio;let o=e.offsetRatio*a.width;n.beginPath();for(let e=r;e<i;e+=1){let i=o*t.lightSide[e],a=t.center[e*3]+i*t.normal[e*2],s=t.center[e*3+1]+i*t.normal[e*2+1];e===r?n.moveTo(a,s):n.lineTo(a,s)}n.stroke()}}}};return o(t),{draw(e,t){s(Pf(e),t)},drawTyped:s,resize:o}}var Zf=1e-6;function Qf(e,t){let n=e*t;return n>0?n:0}function $f(e,t,n){if(!(e>0))return 0;let r=Math.max(t,n),i=Math.ceil(3*e);return Number.isFinite(i)?Math.min(i,r):r}function ep(e,t){return e===0||t===1/0?1:Math.exp(-(e*e)/(2*t*t))}function tp(e){let t=Number.isFinite(e)?e:0;return{x:Math.cos(t),y:-Math.sin(t)}}function np(e){let t=Number.isFinite(e)?e:e>0?34e37:0,n=new Float32Array([t]);if(n[0]<t){let e=new Uint32Array(n.buffer);n[0]>0?e[0]+=1:n[0]<0?--e[0]:e[0]=1}return n[0]}function rp(e){let t=e.x.length,n=new Float64Array(t);for(let r=1;r<t;r+=1)n[r]=n[r-1]+Math.hypot(e.x[r]-e.x[r-1],e.y[r]-e.y[r-1]);return n}function ip(e){return Number.isNaN(e)||e<0?0:e}function ap(e,t,n){let r=e.x.length,i=new Float64Array(r),a=new Int32Array(r);for(let o=0;o<r;o+=1){let s=e.r[o],c=t[o]-n*s,l=t[o]+n*s,u=0,d=r;for(;u<d;){let e=u+d>>1;t[e]<=c?u=e+1:d=e}let f=u-1;for(u=0,d=r;u<d;){let e=u+d>>1;t[e]>=l?d=e:u=e+1}let p=u<r&&t[u]>=l?u:-1;i[o]=f>=0&&p>=0?Math.min(s,Math.max(e.r[f],e.r[p])):s,a[o]=Math.round(i[o]*i[o])}return{rc:i,rc2:a}}function op(e,t){let n=e.x.length,r=new Float64Array(n),i=new Float64Array(n);if(n>=2)for(let t=0;t<n;t+=1)t===0?(r[t]=e.x[1]-e.x[0],i[t]=e.y[1]-e.y[0]):t===n-1?(r[t]=e.x[n-1]-e.x[n-2],i[t]=e.y[n-1]-e.y[n-2]):(r[t]=(e.x[t+1]-e.x[t-1])/2,i[t]=(e.y[t+1]-e.y[t-1])/2);let a=new Float64Array(n),o=new Float64Array(n);for(let s=0;s<n;s+=1){let c=e.r[s],l=0,u=0;for(let e=0;e<n;e+=1){let n=t[e]-t[s];if(Math.abs(n)>3*c)continue;let a=Math.exp(-(n*n)/(2*c*c));l+=a*r[e],u+=a*i[e]}let d=Math.hypot(l,u);d>0||(l=r[s],u=i[s],d=Math.hypot(l,u)),a[s]=d>0?l/d:1,o[s]=d>0?u/d:0}return{tx:a,ty:o}}function sp(e,t){let n=Math.floor((e-1)/2),r=0;for(;r<e&&t(r);)r+=1;let i=0;for(;i<e&&t(e-1-i);)i+=1;return{lo:Math.min(r,n),hi:e-Math.min(i,e-1-n),trimHit:r>n||i>e-1-n}}function cp(e,t){let n=ip(t),r=e.map(e=>{let t=rp(e);return{...op(e,t),...ap(e,t,n)}});return e.map((t,n)=>{let i=t.x.length,a=i=>{let a=t.x[i],o=t.y[i];for(let t=0;t<e.length;t+=1){if(t===n)continue;let i=e[t],s=r[t].rc2;for(let e=0;e<i.x.length;e+=1){let t=a-i.x[e],n=o-i.y[e];if(t*t+n*n<s[e])return!0}}return!1};return{...r[n],...sp(i,a)}})}function lp(e,t){return e<t||e<=1e-6}var up=64;function dp(e,t,n,r,i=up){let a=[];for(let o=0;o<=i;o+=1){let s=o/i,c=s*s,l=c*s,u=2*l-3*c+1,d=l-2*c+s,f=-2*l+3*c,p=l-c;a.push([u*e[0]+d*t[0]+f*n[0]+p*r[0],u*e[1]+d*t[1]+f*n[1]+p*r[1]])}return a}function fp(e){let{a:t,b:n}=e,r=Math.hypot(n.x-t.x,n.y-t.y),i=[t.tx*r,t.ty*r],a=[n.tx*r,n.ty*r];return{left:dp([t.x-t.ty*t.w,t.y+t.tx*t.w],i,[n.x-n.ty*n.w,n.y+n.tx*n.w],a),right:dp([t.x+t.ty*t.w,t.y-t.tx*t.w],i,[n.x+n.ty*n.w,n.y-n.tx*n.w],a)}}var pp=e=>e.left.concat(e.right.slice().reverse());function mp(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}function hp(e,t,n){let r=1/0;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[a],[c,l]=e[i],u=c-o,d=l-s,f=u*u+d*d,p=f>0?((t-o)*u+(n-s)*d)/f:0;p=Math.max(0,Math.min(1,p)),r=Math.min(r,Math.hypot(t-o-p*u,n-s-p*d))}return r}function gp(e,t){let n=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);for(let r=0;r+1<e.length;r+=1)for(let i=0;i+1<t.length;i+=1){let a=n(t[i],t[i+1],e[r]),o=n(t[i],t[i+1],e[r+1]),s=n(e[r],e[r+1],t[i]),c=n(e[r],e[r+1],t[i+1]);if((a>0&&o<0||a<0&&o>0)&&(s>0&&c<0||s<0&&c>0))return!0}return!1}function _p(e){if(!Number.isFinite(e))return 0;let t=e;for(;t>=Math.PI/2;)t-=Math.PI;for(;t<-Math.PI/2;)t+=Math.PI;return t}var vp=e=>Math.acos(Math.max(-1,Math.min(1,e)))*180/Math.PI;function yp(e,t){let n=Int32Array.from({length:e},(e,t)=>t),r=e=>{for(;n[e]!==e;)e=n[e];return e};for(let[e,i]of t){let t=r(e),a=r(i);t!==a&&(t<a?n[a]=t:n[t]=a)}return Int32Array.from({length:e},(e,t)=>r(t))}function bp(e,t,n,r){let i=1/0,a=1/0,o=-1/0,s=-1/0;for(let t of e)for(let[e,n]of t)e<i&&(i=e),e>o&&(o=e),n<a&&(a=n),n>s&&(s=n);return{x0:Math.max(0,Math.floor(i-t)),y0:Math.max(0,Math.floor(a-t)),x1:Math.min(n-1,Math.ceil(o+t)),y1:Math.min(r-1,Math.ceil(s+t))}}function xp(e,t){let{mask:n,graph:r,points:i}=e,a=Math.max(0,n.width|0),o=Math.max(0,n.height|0),s=a*o,c=n.data,l=r.strokes,u=l.length,d=t.strokeOverlap===`stack`,f=t.strokeOverlapBack,p=t.strokeOverlapBend,m=e=>{let[t,n]=e,r=l[t],a=i[t];if(!r||!a||r.x.length===0)return null;let o=r.x.length,s=rp(r),c=n===0?a.lo:a.hi-1;if(c<0||c>o-1)return null;let u=n===0?1:-1,d=f*r.r[c],p=c;for(;p>=0&&p<=o-1&&Math.abs(s[p]-s[c])<d;)p+=u;if(p<0||p>o-1)return null;let m=n===0?-1:1;return{x:r.x[p],y:r.y[p],tx:m*a.tx[p],ty:m*a.ty[p],w:r.r[p]}},h=[];r.junctions.forEach((e,t)=>{if(e.kind!==`X`)return;let n=e.under.map(([e,t])=>[e,t]),r={junction:t,over:e.over[0],under:n,fallback:null,bend:null,lower:null,upper:null,trim:`off`,repOver:e.over[0],repUnder:-1};if(h.push(r),e.underMany?r.fallback=`many`:n.length===2?e.underSelf&&(r.fallback=`self`):r.fallback=`no-pair`,r.fallback!==null)return;let i=m(n[0]),a=m(n[1]);if(!i||!a){r.fallback=`section`;return}if(r.lower={a:i,b:{x:a.x,y:a.y,tx:-a.tx,ty:-a.ty,w:a.w}},r.bend=vp(-(i.tx*a.tx+i.ty*a.ty)),r.bend>=p){r.fallback=`bend`;return}let o=fp(r.lower);gp(o.left,o.right)&&(r.fallback=`band`)});let g=Int32Array.from({length:u},(e,t)=>t);if(d){let e=h.map((e,t)=>t).filter(e=>h[e].fallback===null),t=e=>[h[e].under[0][0],h[e].under[1][0]],n=yp(u,e.map(t)),r=new Set(e.filter(e=>n[h[e].over]===n[h[e].under[0][0]])),i=e.filter(e=>!r.has(e)),a=yp(u,i.map(t)),o=new Set;for(let e of r){let t=h[e];(a[t.over]===a[t.under[0][0]]||a[t.over]===a[t.under[1][0]])&&o.add(a[t.over])}let s=new Set(i.filter(e=>o.has(a[h[e].under[0][0]])));g=yp(u,i.filter(e=>!s.has(e)).map(t));for(let e of r)h[e].fallback=`transitive`;for(let e of s)h[e].fallback=`component`}for(let e of h)e.repOver=g[e.over],e.repUnder=e.under.length===2?g[e.under[0][0]]:-1;let _=(e,t,n)=>{let r=l[e],a=i[e],o=r.x.length,s=0,c=1/0;for(let e=0;e<o;e+=1){let i=(r.x[e]-t)**2+(r.y[e]-n)**2;i<c&&(c=i,s=e)}return Math.sign(-(t-r.x[s])*a.ty[s]+(n-r.y[s])*a.tx[s])},v=[];for(let e of h){if(!t.strokeOverTrim){e.trim=`off`;continue}if(e.fallback!==null||!e.lower){e.trim=`skip`;continue}let n=pp(fp(e.lower)),s=l[e.over],c=i[e.over],u=s.x.length,d=rp(s),m=r.junctions[e.junction],h=0,g=1/0;for(let e=0;e<u;e+=1){let t=(s.x[e]-m.x)**2+(s.y[e]-m.y)**2;t<g&&(g=t,h=e)}let _=e=>{let t=h;for(;mp(n,s.x[t],s.y[t]);){if(t+e<0||t+e>u-1)return-1;t+=e}let r=d[t],i=f*s.r[t];for(;t+e>=0&&t+e<=u-1&&Math.abs(d[t]-r)<i;)t+=e;return t},y=_(-1),b=_(1);if(y<0||b<0||y>=b){e.trim=`section`;continue}let x=e=>({x:s.x[e],y:s.y[e],tx:c.tx[e],ty:c.ty[e],w:s.r[e]});if(e.upper={a:x(y),b:x(b)},vp(e.upper.a.tx*e.upper.b.tx+e.upper.a.ty*e.upper.b.ty)>=p){e.trim=`bend`;continue}let S=pp(fp(e.upper)),C=e.upper,w=1.5*Math.max(C.a.w,C.b.w,e.lower.a.w,e.lower.b.w),T=bp([n,S],w,a,o);e.trim=`applied`,v.push({c:e,top:e.over,lowerPoly:n,upperPoly:S,box:T,inWin:(e,t)=>(e-C.a.x)*C.a.tx+(t-C.a.y)*C.a.ty>=0&&(e-C.b.x)*C.b.tx+(t-C.b.y)*C.b.ty<=0,overlapped:!1})}if(v.length>1){let e=new Int32Array(s).fill(-1);v.forEach((t,n)=>{for(let r=t.box.y0;r<=t.box.y1;r+=1)for(let i=t.box.x0;i<=t.box.x1;i+=1){let o=r*a+i;c[o]&&t.inWin(i,r)&&(e[o]>=0&&e[o]!==n?(t.overlapped=!0,v[e[o]].overlapped=!0):e[o]=n)}})}let y=[];return d&&h.forEach((e,t)=>{if(e.fallback!==null||!e.lower)return;let n=fp(e.lower),r=pp(n);y.push({ci:t,c:e,edges:n,poly:r,box:bp([r],1,a,o)})}),{W:a,H:o,crosses:h,rep:g,plans:v,bands:y,sideOf:_}}function Sp(e,t){let n=t[e.under[0][0]]??t[e.under[1][0]]??[1,0],r=t[e.under[1][0]]??n,i=Math.atan2(n[1],n[0]);return{angA:i,delta:_p(Math.atan2(r[1],r[0])-i)}}function Cp(e,t,n,r,i,a,o,s){return{gl:e,x:t,y:n,w:r,h:i,format:a,type:o,out:s}}var wp=e=>typeof e==`object`&&!!e&&`gl`in e&&`out`in e;function Tp(e){return{gl:e,error:!0}}var Ep=e=>typeof e==`object`&&!!e&&`gl`in e&&`error`in e,Dp=class extends Error{constructor(){super(`場の計算を取り消した`),this.name=`CancelledError`}};function Op(e){return e instanceof Dp||e instanceof Error&&e.name===`CancelledError`}function kp(e){if(e?.aborted)throw new Dp}function Ap(e){let t=e.next();for(;!t.done;){let n=t.value;if(Ep(n))t=e.next(n.gl.getError());else{if(!wp(n))throw Error(`場の計算の読みの求めでない`);try{n.gl.readPixels(n.x,n.y,n.w,n.h,n.format,n.type,n.out)}catch(n){t=e.throw(n);continue}t=e.next()}}return t.value}function jp(){let e=globalThis.MessageChannel;return typeof e==`function`?new Promise(t=>{let n=new e;n.port1.onmessage=()=>{n.port1.close(),t()},n.port2.postMessage(0)}):new Promise(e=>setTimeout(e,0))}var Mp=new WeakMap;function Np(e,t){let n=Mp.get(e);if(n&&n.bytes>=t)return n.buffer;n&&e.deleteBuffer(n.buffer);let r=e.createBuffer();if(!r)throw Error(`読み戻しの buffer が作れない`);return e.bindBuffer(e.PIXEL_PACK_BUFFER,r),e.bufferData(e.PIXEL_PACK_BUFFER,t,e.STREAM_READ),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),Mp.set(e,{buffer:r,bytes:t}),r}var Pp=16;function Fp(e){let t=e.getParameter(e.ACTIVE_TEXTURE),n=[];for(let t=0;t<Pp;t+=1)e.activeTexture(e.TEXTURE0+t),n.push(e.getParameter(e.TEXTURE_BINDING_2D));return e.activeTexture(t),{fb:e.getParameter(e.FRAMEBUFFER_BINDING),vao:e.getParameter(e.VERTEX_ARRAY_BINDING),program:e.getParameter(e.CURRENT_PROGRAM),viewport:e.getParameter(e.VIEWPORT),active:t,units:n}}function Ip(e,t){e.bindFramebuffer(e.FRAMEBUFFER,t.fb),e.bindVertexArray(t.vao),e.useProgram(t.program),e.viewport(t.viewport[0],t.viewport[1],t.viewport[2],t.viewport[3]);for(let n=0;n<Pp;n+=1)e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,t.units[n]);e.activeTexture(t.active)}async function Lp(e,t){for(;;)if(await jp(),e.isContextLost()||e.getSyncParameter(t,e.SYNC_STATUS)===e.SIGNALED)return}async function Rp(e){let{gl:t,out:n}=e;if(t.isContextLost())return;let r=Np(t,n.byteLength);t.bindBuffer(t.PIXEL_PACK_BUFFER,r),t.readPixels(e.x,e.y,e.w,e.h,e.format,e.type,0),t.bindBuffer(t.PIXEL_PACK_BUFFER,null);let i=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!i)throw Error(`読み戻しの fence が作れない`);t.flush();let a=Fp(t);try{await Lp(t,i)}finally{t.isContextLost()||(t.deleteSync(i),Ip(t,a))}t.isContextLost()||(t.bindBuffer(t.PIXEL_PACK_BUFFER,r),t.getBufferSubData(t.PIXEL_PACK_BUFFER,0,n,0,n.length),t.bindBuffer(t.PIXEL_PACK_BUFFER,null))}function zp(e){throw e.return(void 0),new Dp}async function Bp(e,t){t?.aborted&&zp(e);let n=e.next();for(;!n.done;){let r=n.value;if(Ep(r))n=e.next(r.gl.NO_ERROR);else{if(!wp(r))throw Error(`場の計算の読みの求めでない`);try{await Rp(r)}catch(t){n=e.throw(t);continue}t?.aborted&&zp(e),n=e.next()}}return n.value}async function Vp(e){let t=e.length,n=Array(t),r=new Map,i=(e,t,n)=>{let i=r.get(t);if(i&&i.gl===e&&i.bytes>=n)return i.buffer;i&&!i.gl.isContextLost()&&i.gl.deleteBuffer(i.buffer),r.delete(t);let a=e.createBuffer();if(!a)throw Error(`読み戻しの buffer が作れない`);let o=Math.max(4,n);return e.bindBuffer(e.PIXEL_PACK_BUFFER,a),e.bufferData(e.PIXEL_PACK_BUFFER,o,e.STREAM_READ),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),r.set(t,{gl:e,buffer:a,bytes:o}),a},a=t=>{try{e[t].job.return(void 0)}catch{}n[t]={ok:!1,error:new Dp}},o=(t,r)=>{let a=e[t].job;try{let e=r();for(;;){if(e.done)return n[t]={ok:!0,value:e.value},null;let r=e.value;if(Ep(r)){e=a.next(r.gl.NO_ERROR);continue}if(!wp(r))throw Error(`場の計算の読みの求めでない`);let{gl:o}=r;if(o.isContextLost())return{i:t,req:r,buffer:null,saved:null};let s;try{s=i(o,t,r.out.byteLength),o.bindBuffer(o.PIXEL_PACK_BUFFER,s),o.readPixels(r.x,r.y,r.w,r.h,r.format,r.type,0),o.bindBuffer(o.PIXEL_PACK_BUFFER,null)}catch(t){e=a.throw(t);continue}return{i:t,req:r,buffer:s,saved:Fp(o)}}}catch(e){return n[t]={ok:!1,error:e},null}},s=async()=>{let n=[];for(let r=0;r<t;r+=1){if(r>0&&await jp(),e[r].signal?.aborted){a(r);continue}let t=o(r,()=>e[r].job.next());t&&n.push(t)}for(;n.length>0;){for(let e of new Set(n.map(e=>e.req.gl))){if(e.isContextLost())continue;let t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(t){e.flush();try{await Lp(e,t)}finally{e.isContextLost()||e.deleteSync(t)}}else{let t=Error(`読み戻しの fence が作れない`);for(let r of n)r.req.gl===e&&(r.error=t)}}let t=[];for(let[r,i]of n.entries()){r>0&&await jp();let{gl:n,out:s}=i.req,c=e[i.i].job,l;if(i.error!==void 0){let e=i.error;l=()=>c.throw(e)}else{if(!n.isContextLost()&&i.buffer&&(n.bindBuffer(n.PIXEL_PACK_BUFFER,i.buffer),n.getBufferSubData(n.PIXEL_PACK_BUFFER,0,s,0,s.length),n.bindBuffer(n.PIXEL_PACK_BUFFER,null)),e[i.i].signal?.aborted){a(i.i);continue}l=()=>c.next()}i.saved&&!n.isContextLost()&&Ip(n,i.saved);let u=o(i.i,l);u&&t.push(u)}n=t}};try{await s()}finally{for(let{gl:e,buffer:t}of r.values())e.isContextLost()||e.deleteBuffer(t)}return n.map(e=>e??{ok:!1,error:Error(`場の計算が終わらなかった`)})}var Hp=Promise.resolve();function Up(e,t){let n=()=>t?.aborted?Promise.reject(new Dp):e(),r=Hp.then(n,n);return Hp=r.catch(()=>void 0),r}var Wp=new WeakMap;function Gp(e,t){e&&Wp.set(e,t)}var Kp=new WeakMap;function qp(e,t,n=``){let r=Wp.get(t);if(r===void 0)return e.checkFramebufferStatus(e.FRAMEBUFFER);let i=`${r}|${n}`,a=Kp.get(e);if(a?.has(i))return e.FRAMEBUFFER_COMPLETE;let o=e.checkFramebufferStatus(e.FRAMEBUFFER);return o===e.FRAMEBUFFER_COMPLETE&&(a||Kp.set(e,a=new Set),a.add(i)),o}var Jp=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
`,Yp=`
const ivec2 NB[8] = ivec2[8](ivec2(-1, -1), ivec2(0, -1), ivec2(1, -1), ivec2(-1, 0), ivec2(1, 0), ivec2(-1, 1), ivec2(0, 1), ivec2(1, 1));
bool inImg(ivec2 q) { return q.x >= 0 && q.y >= 0 && q.x < uSize.x && q.y < uSize.y; }
ivec2 pxAt(int i) { return ivec2(i % uSize.x, i / uSize.x); }
`,Xp=`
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
`,Zp=`${Jp}
uniform highp isampler2D uPtI;
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
${Xp}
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
}`,Qp=`${Jp}
uniform isampler2D uProp;
out int o;
void main() { o = texelFetch(uProp, ivec2(gl_FragCoord.xy), 0).y; }`,$p=`
uniform isampler2D uPlan;
uniform int uWave;
`,em=`${Jp}
uniform isampler2D uS;
uniform isampler2D uTp;
${$p}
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
}`,tm=`${Jp}
uniform isampler2D uT;
uniform ivec2 uSize;
${Yp}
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
}`,nm=`${Jp}
uniform isampler2D uT;
out int o;
void main() {
  ivec4 v = texelFetch(uT, ivec2(gl_FragCoord.xy), 0);
  o = v.z != 0 ? v.y : v.x;
}`,rm=`${Jp}
uniform isampler2D uS;
uniform isampler2D uFlag;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int s = texelFetch(uS, c, 0).r;
  o = s >= 0 && texelFetch(uFlag, ivec2(s, 0), 0).r != 0 ? c.y * uSize.x + c.x : -1;
}`,im=`${Jp}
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
}`,am=`float depthOf(int v) { return float(v) * (1.0 / 16777216.0); }`,om=`${Jp}
uniform isampler2D uC;
${am}
out int o;
void main() {
  int v = texelFetch(uC, ivec2(gl_FragCoord.xy), 0).r;
  o = v;
  gl_FragDepth = v >= 0 ? depthOf(v) : 1.0;
}`,sm=`${Jp}
uniform isampler2D uS;
uniform isampler2D uC;
uniform ivec2 uSize;
uniform ivec4 uRoi;
${Yp}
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
}`,cm=`${Jp}
${am}
flat in int vVal;
out int o;
void main() {
  o = vVal;
  gl_FragDepth = depthOf(vVal);
}`,lm=`${Jp}
uniform isampler2D uC;
uniform ivec2 uSize;
${Yp}
out int o;
void main() {
  int v = texelFetch(uC, ivec2(gl_FragCoord.xy), 0).r;
  for (int i = 0; i < 1024 && v >= 0; i++) {
    int w = texelFetch(uC, pxAt(v), 0).r;
    if (w == v) break;
    v = w;
  }
  o = v;
}`,um=`${Jp}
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
}`,dm=`${Jp}
out int o;
void main() { o = 1; }`,fm=`${Jp}
uniform isampler2D uS;
uniform isampler2D uC;
uniform isampler2D uReach;
uniform isampler2D uTp;
uniform ivec2 uSize;
${$p}
${Yp}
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
}`,pm=`${Jp}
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
}`,mm=`${Jp}
uniform isampler2D uS;
uniform isampler2D uTp;
uniform isampler2D uProp;
${$p}
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int s = texelFetch(uS, c, 0).r;
  int tp = texelFetch(uTp, c, 0).r;
  if (tp >= 0 && texelFetch(uPlan, ivec2(1, tp >> 5), 0).y != 0) s = texelFetch(uProp, c, 0).y;
  o = s;
}`,hm=`${Jp}
uniform isampler2D uS;
uniform isampler2D uRep;
out int o;
void main() {
  int s = texelFetch(uS, ivec2(gl_FragCoord.xy), 0).r;
  o = s >= 0 ? texelFetch(uRep, ivec2(s, 0), 0).r : -1;
}`,gm=`
uniform isampler2D uBand;
uniform int uNBand;
`,_m=`${Jp}
uniform isampler2D uL;
uniform isampler2D uH;
uniform int uWave;
${Xp}
${gm}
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
}`,vm=`${Jp}
uniform isampler2D uT;
uniform isampler2D uL;
uniform ivec2 uSize;
${gm}
${Yp}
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
}`,ym=`${Jp}
uniform isampler2D uT;
uniform isampler2D uH;
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  ivec4 v = texelFetch(uT, c, 0);
  o = v.y != 0 ? v.x : texelFetch(uH, c, 0).r;
}`,bm=`${Jp}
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
}`,xm=`${Jp}
uniform isampler2D uH;
uniform highp sampler2D uU;
${gm}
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
}`,Sm=`${Jp}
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
}`,Cm=[[`pred`,null,Zp],[`init`,null,Qp],[`trimA`,null,em],[`move`,null,tm],[`moved`,null,nm],[`ccInit`,null,rm],[`bbox`,null,im],[`ccCopy`,null,om],[`ccHook`,sm,cm],[`ccJump`,null,lm],[`reach`,um,dm],[`island`,null,fm],[`count`,null,pm],[`restore`,null,mm],[`relabel`,null,hm],[`claim`,null,_m],[`ok`,null,vm],[`take`,null,ym],[`u`,null,bm],[`urange`,null,xm],[`final`,null,Sm]];function wm(e){let t=Cm,n={};for(let[r,i,a]of t){let t=e(i,a);if(!t)return null;n[r]=t}return n}function Tm(e,t){let n=[];return e.forEach((r,i)=>{let a=0;for(let o=0;o<i;o+=1)t(e[o],r)&&(a=Math.max(a,n[o]+1));n.push(a)}),n}var Em=e=>[e.c.over,e.c.under[0][0],e.c.under[1][0]];function*Dm(e,t){let{gl:n,passes:r,W:i,H:a,K:o,maxTex:s}=e;if(i*a>1<<24)return`隠れた層の段には mask が大きすぎる(${i}×${a})`;let{texture:c,bind:l}=e,u=n.createRenderbuffer();if(!u)return`renderbuffer が作れない`;e.onRelease(()=>n.deleteRenderbuffer(u)),n.bindRenderbuffer(n.RENDERBUFFER,u),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT32F,i,a),n.bindRenderbuffer(n.RENDERBUFFER,null);let d=new Map,f=()=>n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),p=(t,r,o)=>{if(r!==i||o!==a)return f(),e.target(t,r,o);let s=d.get(t);if(s)n.bindFramebuffer(n.FRAMEBUFFER,s);else{let r=n.createFramebuffer();if(!r)return`framebuffer が作れない`;s=r,e.onRelease(()=>n.deleteFramebuffer(r)),d.set(t,s),n.bindFramebuffer(n.FRAMEBUFFER,s),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,u);let i=qp(n,t,`depth32f`);if(i!==n.FRAMEBUFFER_COMPLETE)return`framebuffer が COMPLETE でない(0x${i.toString(16)})`}return n.viewport(0,0,i,a),null},m=function*(t,n){return f(),yield*e.changed(t,n)},h=()=>n.drawArrays(n.TRIANGLES,0,3),g=()=>c(n.R32I,i,a,n.RED_INTEGER,n.INT,null),_=()=>c(n.RGBA32I,i,a,n.RGBA_INTEGER,n.INT,null),v=(e,t,r)=>c(n.RGBA32I,e,t,n.RGBA_INTEGER,n.INT,r),y=e=>n.uniform2i(e.loc(`uSize`),i,a),b=t.plans;for(let e of b)e.overlapped&&(e.c.trim=`split`);let x=b.map((e,t)=>({pl:e,pi:t})).filter(({pl:e})=>!e.overlapped),S=t.bands,C=x.length?x[0].pl.lowerPoly.length:S.length?S[0].poly.length:1,w=2*x.length+S.length,T=Math.max(1,w*C),E=Math.min(1024,s),D=Math.ceil(T/E),O=Math.max(1,b.length),k=Math.max(1,S.length);if(D>s||O>s||k>s)return`隠れた層の段の帯が多すぎる`;let A=new Float32Array(4*E*D),j=0,M=e=>{if(e.length!==C)throw Error(`帯の多角形の頂点の数が揃わない`);let t=j;for(let[t,n]of e)A[4*j]=t,A[4*j+1]=n,j+=1;return t},N=Math.max(1,x.length),P=new Int32Array(12*N),F=new Float32Array(8*N);x.forEach(({pl:t,pi:n},r)=>{let i=M(t.upperPoly),a=M(t.lowerPoly),o=t.c.upper;P.set([t.box.x0,t.box.y0,t.box.x1,t.box.y1],12*r),P.set([i,a,e.starts[t.top],e.counts[t.top]],12*r+4),P.set([n,0,0,0],12*r+8),F.set([o.a.x,o.a.y,o.a.tx,o.a.ty],8*r),F.set([o.b.x,o.b.y,o.b.tx,o.b.ty],8*r+4)});let I=S.map(e=>M(e.poly)),L=c(n.RGBA32F,E,D,n.RGBA,n.FLOAT,A),R=g(),z=p(R,i,a);if(z)return z;{let t=r.pred,i=v(3,N,P),a=c(n.RGBA32F,2,N,n.RGBA,n.FLOAT,F);n.useProgram(t.program),l(t,0,`uPtI`,e.ptITex),l(t,1,`uPoly`,L),l(t,2,`uMask`,e.maskTex),l(t,3,`uTan`,e.tanTex),l(t,4,`uPlanI`,i),l(t,5,`uPlanF`,a),n.uniform1i(t.loc(`uPW`),e.PW),n.uniform1i(t.loc(`uPolyW`),E),n.uniform1i(t.loc(`uPolyN`),C),n.uniform1i(t.loc(`uNPlan`),x.length),h()}let B=[g(),g(),g()],V=B[0],H=(...e)=>B.find(t=>!e.includes(t));if(z=p(V,i,a),z)return z;n.useProgram(r.init.program),l(r.init,0,`uProp`,e.propTex),h();let ee=[_(),_()],te=[g(),g(),g(),g()],U={x0:0,y0:0,x1:i-1,y1:a-1},ne=e=>{let t={x0:i-1,y0:a-1,x1:0,y1:0};for(let n of e)t.x0=Math.min(t.x0,n.x0),t.y0=Math.min(t.y0,n.y0),t.x1=Math.max(t.x1,n.x1),t.y1=Math.max(t.y1,n.y1);return t.x0<=t.x1&&t.y0<=t.y1?t:U},re=function*(e,t,r,o,s){let c=e[0],l=e[1];for(let n of e){let e=t(n);if(e)return e}let u=Math.max(1,o);for(;;){for(let e=0;e<u;e+=1){let e=p(l,i,a);if(e)return e;n.viewport(s.x0,s.y0,s.x1-s.x0+1,s.y1-s.y0+1),r(c);let t=c;c=l,l=t}let e=yield*m(c,l);if(typeof e==`string`)return e;if(e===0)return c;u*=2}},ie=new Int32Array(Math.max(1,o)),ae=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,ie),oe=function*(e,t,s){ie.fill(0);for(let e of t)ie[e]=1;n.bindTexture(n.TEXTURE_2D,ae),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Math.max(1,o),1,n.RED_INTEGER,n.INT,ie);let c=te[0],u=null,d=null;for(let t of te){if(d=p(t,i,a),d)return d;n.useProgram(r.ccInit.program),l(r.ccInit,0,`uS`,e),l(r.ccInit,1,`uFlag`,ae),y(r.ccInit),h()}let f=()=>n.viewport(s.x0,s.y0,s.x1-s.x0+1,s.y1-s.y0+1),g=(e,t)=>p(t,i,a)||(f(),n.useProgram(r.ccJump.program),l(r.ccJump,0,`uC`,e),y(r.ccJump),h(),null);for(;;){for(let t=0;t<6;t+=1){let[t,o]=te.filter(e=>e!==c&&e!==u);if(d=p(t,i,a),!d){f(),n.enable(n.DEPTH_TEST),n.depthMask(!0),n.depthFunc(n.ALWAYS),n.useProgram(r.ccCopy.program),l(r.ccCopy,0,`uC`,c),h(),n.depthFunc(n.LESS);let t=r.ccHook;n.useProgram(t.program),l(t,0,`uS`,e),l(t,1,`uC`,c),y(t),n.uniform4i(t.loc(`uRoi`),s.x0,s.y0,s.x1,s.y1),n.drawArrays(n.POINTS,0,(s.x1-s.x0+1)*(s.y1-s.y0+1)),n.disable(n.DEPTH_TEST)}if(d||(d=g(t,o),d))return d;u=c,c=o}let t=yield*m(u,c);if(typeof t==`string`)return t;if(t===0)return c}},se=function*(t,i,a){let o=a.length,s=c(n.R32I,o,1,n.RED_INTEGER,n.INT,Int32Array.from(a)),u=c(n.RGBA32F,e.nTiles,o,n.RGBA,n.FLOAT,null),d=c(n.RGBA32F,1,o,n.RGBA,n.FLOAT,null),f=p(u,e.nTiles,o);if(f||(n.useProgram(r.count.program),l(r.count,0,`uS`,t),l(r.count,1,`uC`,i),l(r.count,2,`uRows`,s),y(r.count),n.uniform1i(r.count.loc(`uTile`),e.tile),n.uniform1i(r.count.loc(`uTilesX`),e.tilesX),h(),f=p(d,1,o),f))return f;n.useProgram(e.sumAll.program),l(e.sumAll,0,`uSrc`,u),n.uniform1i(e.sumAll.loc(`uTiles`),e.nTiles),h();let m=new Float32Array(4*o);return yield Cp(n,0,0,1,o,n.RGBA,n.FLOAT,m),n.isContextLost()?e.lostReason:Float32Array.from({length:o},(e,t)=>m[4*t])};if(x.length){let s=new Int32Array(8*O),u=Tm(x,(e,t)=>Em(e.pl).some(e=>Em(t.pl).includes(e)));for(let e=0;e<b.length;e+=1)s.set([0,0,0,0,-1,0,0,0],8*e);x.forEach(({pl:e,pi:n},r)=>{let i=e.c,a=t.sideOf(e.top,i.lower.a.x,i.lower.a.y);s.set([e.top,i.under[0][0],i.under[1][0],a,u[r],0,0,0],8*n)});let d=v(2,O,s),f=()=>{n.bindTexture(n.TEXTURE_2D,d),n.texSubImage2D(n.TEXTURE_2D,0,0,0,2,O,n.RGBA_INTEGER,n.INT,s)},m=()=>{f();let t=H(V),o=p(t,i,a);if(o)return o;let s=r.restore;return n.useProgram(s.program),l(s,0,`uS`,V),l(s,1,`uTp`,R),l(s,2,`uProp`,e.propTex),l(s,3,`uPlan`,d),h(),V=t,null},_=[...new Set(x.flatMap(({pl:e})=>Em(e)))].filter(e=>e>=0&&e<o),S=new Map;{let t=_.length,i=c(n.R32I,t,1,n.RED_INTEGER,n.INT,Int32Array.from(_)),a=p(c(n.RGBA32I,1,t,n.RGBA_INTEGER,n.INT,null),1,t);if(a)return a;let o=r.bbox;n.useProgram(o.program),l(o,0,`uTiles`,e.tileTex),l(o,1,`uRows`,i),y(o),n.uniform1i(o.loc(`uTile`),e.tile),n.uniform1i(o.loc(`uTilesX`),e.tilesX),n.uniform1i(o.loc(`uNTiles`),e.nTiles),h();let s=new Int32Array(4*t);if(yield Cp(n,0,0,1,t,n.RGBA_INTEGER,n.INT,s),n.isContextLost())return e.lostReason;_.forEach((e,t)=>{let n=x.filter(({pl:t})=>Em(t).includes(e)).map(({pl:e})=>e.box);s[4*t+2]>=0&&n.push({x0:s[4*t],y0:s[4*t+1],x1:s[4*t+2],y1:s[4*t+3]}),S.set(e,ne(n))})}let C=e=>ne(e.map(e=>S.get(e))),w=new Map;{let e=yield*oe(V,_,C(_));if(typeof e==`string`)return e;let t=yield*se(V,e,_);if(typeof t==`string`)return t;_.forEach((e,n)=>w.set(e,t[n]))}let T=new Int32Array(Math.max(1,o)),E=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,T),D=g(),k=Math.max(...u)+1;for(let t=0;t<k;t+=1){let c=x.filter((e,n)=>u[n]===t),f=e=>{l(e,7,`uPlan`,d),n.uniform1i(e.loc(`uWave`),t)},g=1;for(let{pl:e}of c)g=Math.max(g,e.box.x1-e.box.x0+e.box.y1-e.box.y0+2);let _=V,v=yield*re(ee,e=>{let t=p(e,i,a);if(t)return t;let o=r.trimA;return n.useProgram(o.program),l(o,0,`uS`,_),l(o,1,`uTp`,R),f(o),h(),null},e=>{n.useProgram(r.move.program),l(r.move,0,`uT`,e),y(r.move),h()},Math.min(g,24),ne(c.map(({pl:e})=>e.box)));if(typeof v==`string`)return v;let b=H(V);if(z=p(b,i,a),z)return z;n.useProgram(r.moved.program),l(r.moved,0,`uT`,v),h();let S=[...new Set(c.map(({pl:e})=>e.top))].filter(e=>e>=0&&e<o),O=yield*oe(b,S,C(S));if(typeof O==`string`)return O;T.fill(0);for(let{pl:e}of c)e.top>=0&&e.top<o&&(T[e.top]=1);if(n.bindTexture(n.TEXTURE_2D,E),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Math.max(1,o),1,n.RED_INTEGER,n.INT,T),z=p(D,i,a),z)return z;n.clearBufferiv(n.COLOR,0,new Int32Array([0,0,0,0]));{let t=r.reach;n.useProgram(t.program),l(t,0,`uPtI`,e.ptITex),l(t,1,`uS`,b),l(t,2,`uC`,O),l(t,3,`uRole`,E),n.uniform1i(t.loc(`uPW`),e.PW),y(t),n.drawArrays(n.POINTS,0,e.P)}let k=H(V,b);if(z=p(k,i,a),z)return z;{let e=r.island;n.useProgram(e.program),l(e,0,`uS`,b),l(e,1,`uC`,O),l(e,2,`uReach`,D),l(e,3,`uTp`,R),y(e),f(e),h()}let A=[...new Set(c.flatMap(({pl:e})=>Em(e)))].filter(e=>e>=0&&e<o),j=yield*oe(k,A,C(A));if(typeof j==`string`)return j;let M=yield*se(k,j,A);if(typeof M==`string`)return M;let N=new Map(A.map((e,t)=>[e,M[t]]));V=k;let P=!1;for(let{pl:e,pi:t}of c){let n=Em(e).filter(e=>e>=0&&e<o);if(n.some(e=>N.get(e)>w.get(e)))e.c.trim=`split`,s[8*t+5]=1,P=!0;else for(let e of n)w.set(e,N.get(e))}if(P){let e=m();if(e)return e}}let A=new Set(b.filter(e=>e.c.trim===`split`).map(e=>e.c.over)),j=!1;for(let{pl:e,pi:t}of x)e.c.trim===`applied`&&A.has(e.c.over)&&(e.c.trim=`split`,s[8*t+5]=1,j=!0);if(j){let e=m();if(e)return e}}let W=g();{let e=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,o?Int32Array.from(t.rep):new Int32Array(1));if(z=p(W,i,a),z)return z;n.useProgram(r.relabel.program),l(r.relabel,0,`uS`,V),l(r.relabel,1,`uRep`,e),h()}let G=[g(),g()],K=G[0];if(z=p(K,i,a),z)return z;n.clearBufferiv(n.COLOR,0,new Int32Array([-1,-1,-1,-1]));let ce=c(n.RGBA32F,i,a,n.RGBA,n.FLOAT,null),le=c(n.RGBA32F,1,k,n.RGBA,n.FLOAT,null);if(S.length){let e=Tm(S,(e,t)=>e.c.repOver===t.c.repOver&&e.box.x0<=t.box.x1&&t.box.x0<=e.box.x1&&e.box.y0<=t.box.y1&&t.box.y0<=e.box.y1),t=new Int32Array(8*k);S.forEach((n,r)=>{t.set([n.box.x0,n.box.y0,n.box.x1,n.box.y1],8*r),t.set([I[r],n.c.repOver,n.c.repUnder,e[r]],8*r+4)});let o=v(2,k,t),u=Math.max(...e)+1;for(let t=0;t<u;t+=1){let s=1;S.forEach((n,r)=>{e[r]===t&&(s=Math.max(s,n.box.x1-n.box.x0+n.box.y1-n.box.y0+2))});let c=K,u=yield*re(ee,e=>{let s=p(e,i,a);if(s)return s;let u=r.claim;return n.useProgram(u.program),l(u,0,`uL`,W),l(u,1,`uH`,c),l(u,2,`uPoly`,L),l(u,3,`uBand`,o),n.uniform1i(u.loc(`uPolyW`),E),n.uniform1i(u.loc(`uPolyN`),C),n.uniform1i(u.loc(`uNBand`),S.length),n.uniform1i(u.loc(`uWave`),t),h(),null},e=>{let t=r.ok;n.useProgram(t.program),l(t,0,`uT`,e),l(t,1,`uL`,W),l(t,2,`uBand`,o),y(t),h()},Math.min(s,24),ne(S.filter((n,r)=>e[r]===t).map(e=>e.box)));if(typeof u==`string`)return u;let d=K===G[0]?G[1]:G[0];if(z=p(d,i,a),z)return z;n.useProgram(r.take.program),l(r.take,0,`uT`,u),l(r.take,1,`uH`,K),h(),K=d}let d=S[0].edges.left.length,f=Math.min(1024,s),m=Math.ceil(Math.max(1,S.length*d)/f);if(m>s)return`隠れた層の段の帯が多すぎる`;let g=new Float32Array(4*f*m);S.forEach((e,t)=>{if(e.edges.left.length!==d)throw Error(`帯の中心線の点の数が揃わない`);for(let n=0;n<d;n+=1){let r=t*d+n;g[4*r]=(e.edges.left[n][0]+e.edges.right[n][0])/2,g[4*r+1]=(e.edges.left[n][1]+e.edges.right[n][1])/2}});let _=c(n.RGBA32F,f,m,n.RGBA,n.FLOAT,g);if(z=p(ce,i,a),z||(n.useProgram(r.u.program),l(r.u,0,`uH`,K),l(r.u,1,`uCl`,_),n.uniform1i(r.u.loc(`uClW`),f),n.uniform1i(r.u.loc(`uClN`),d),h(),z=p(le,1,S.length),z))return z;n.useProgram(r.urange.program),l(r.urange,0,`uH`,K),l(r.urange,1,`uU`,ce),l(r.urange,2,`uBand`,o),h()}let q=ee[0];if(z=p(q,i,a),z)return z;{let t=r.final;n.useProgram(t.program),l(t,0,`uS`,V),l(t,1,`uL`,W),l(t,2,`uH`,K),l(t,3,`uProp`,e.propTex),l(t,4,`uU`,ce),l(t,5,`uRange`,le),h()}return f(),{tex:q,bands:S}}var Om=4096;function km(e,t,n,r){let i=Math.max(n-e,r-t)+1,a=16;for(;a>1&&i*a>16384;)a/=2;return a}function Am(e){return e.map(e=>Int32Array.from(e.r,e=>Math.round(e*e)))}var jm=(e,t)=>{let n=e.x.length;return Math.hypot(e.x[0]-t.x,e.y[0]-t.y)<=Math.hypot(e.x[n-1]-t.x,e.y[n-1]-t.y)?0:1};function Mm(e,t){let{mask:n,strokes:r,junctions:i,points:a}=e,o=n.width,s=n.height,c=Number.isFinite(t.strokeTBack)&&t.strokeTBack>0?t.strokeTBack:t.strokeTBack===1/0?1/0:0,l=t.strokeCornerMinSep,u=t.strokeOverlapBend,d=[],f=[],p={verts:new Int32Array,ends:[],k0:-1,k1:-1,jx:0,jy:0,nx:0,ny:0};return i.forEach((e,t)=>{if(e.kind!==`T`)return;let n={junction:t,kind:e.over.length>0?`T`:`corner`,fallback:null},i=d.length;if(d.push(n),n.kind===`T`){if(e.over.length>1){n.fallback=`over-many`;return}let t=e.over[0],l=r[t],d=a[t],m=[...new Set(e.ending)].filter(e=>e!==t&&e>=0&&e<r.length);if(!l||!d||m.length===0){n.fallback=`section`;return}let h=l.x.length,g=rp(l),_=0,v=1/0;for(let t=0;t<h;t+=1){let n=(l.x[t]-e.x)**2+(l.y[t]-e.y)**2;n<v&&(v=n,_=t)}let y=e=>e>=d.lo&&e<d.hi;if(!y(_)){n.fallback=`section`;return}let b=[];for(let t of m){let i=r[t],o=a[t];if(o.hi<=o.lo){n.fallback=`swallow`;return}let s=jm(i,e)===0?o.lo:o.hi-1;b.push({x:i.x[s],y:i.y[s],tx:o.tx[s],ty:o.ty[s],w:i.r[s]})}let x=e=>b.some(t=>Math.abs(-(l.x[e]-t.x)*t.ty+(l.y[e]-t.y)*t.tx)<t.w),S=e=>{let t=_;for(;x(t);){if(!y(t+e))return-1;t+=e}let n=g[t],r=c*l.r[t];for(;Math.abs(g[t]-n)<r;){if(!y(t+e))return-1;t+=e}return t},C=S(-1),w=S(1);if(C<0||w<0||C>=w){n.fallback=`section`;return}let T=e=>({x:l.x[e],y:l.y[e],tx:d.tx[e],ty:d.ty[e],w:l.r[e]}),E=T(C),D=T(w);if(vp(E.tx*D.tx+E.ty*D.ty)>=u){n.fallback=`bend`;return}let O=pp(fp({a:E,b:D}));for(let e of m){let t=r[e],i=!1;for(let e=0;e<t.x.length&&!i;e+=1)!mp(O,t.x[e],t.y[e])&&hp(O,t.x[e],t.y[e])>=1&&(i=!0);if(!i){n.fallback=`swallow`;return}}let k=bp([O],1,o,s);if(k.x0>k.x1||k.y0>k.y1){n.fallback=`section`;return}let A=km(k.x0,k.y0,k.x1,k.y1),j=new Int32Array(2*O.length);O.forEach(([e,t],n)=>{j[2*n]=Math.round((e-k.x0)*A),j[2*n+1]=Math.round((t-k.y0)*A)}),f.push({...p,ci:i,kind:`T`,...k,q:A,verts:j,ends:m});return}let m=e.ending;if(m.length!==2){n.fallback=`ending-many`;return}let[h,g]=m;if(h===g||!r[h]||!r[g]){n.fallback=`sep`;return}let _=[];for(let t of m){let i=r[t],o=a[t];if(o.hi<=o.lo){n.fallback=`sep`;return}let s=jm(i,e),c=s===0?o.lo:o.hi-1,l=s===0?1:-1,u=l*o.tx[c],d=l*o.ty[c],f=Math.hypot(u,d);if(!(f>0)){n.fallback=`sep`;return}_.push([u/f,d/f])}if(!(vp(_[0][0]*_[1][0]+_[0][1]*_[1][1])/2>=l)){n.fallback=`sep`;return}let v=_[0][0]+_[1][0],y=_[0][1]+_[1][1],b=Math.hypot(v,y);b>1e-9||(v=-_[0][1],y=_[0][0],b=1);let x=-y/b,S=v/b,C=_[0][0]*x+_[0][1]*S>=0?1:-1,w=0;for(let e of m)for(let t of r[e].r)t>w&&(w=t);let T=2*w,E={x0:Math.max(0,Math.floor(e.x-T)),y0:Math.max(0,Math.floor(e.y-T)),x1:Math.min(o-1,Math.ceil(e.x+T)),y1:Math.min(s-1,Math.ceil(e.y+T))};if(E.x0>E.x1||E.y0>E.y1){n.fallback=`sep`;return}let D=km(E.x0,E.y0,E.x1,E.y1);f.push({...p,ci:i,kind:`corner`,...E,q:D,k0:h,k1:g,jx:Math.round((e.x-E.x0)*D),jy:Math.round((e.y-E.y0)*D),nx:Math.round(x*C*Om),ny:Math.round(S*C*Om)})}),{cuts:d,raster:f}}function Nm(e,t,n){let r=[],i=[],a=new Map;for(let t of e.crosses){if(t.fallback!==null||!(t.repUnder>=0)||t.repOver===t.repUnder)continue;let e=`${t.repOver},${t.repUnder}`;a.has(e)||(a.set(e,r.length),r.push(t.repOver),i.push(t.repUnder))}let o=e.width*e.height,s=new Int32Array(o).fill(-1);if(r.length>0)for(let t=0;t<o;t+=1){let n=t<e.hidden.length?e.hidden[t]:-1;if(n<0)continue;let r=a.get(`${e.label[t]},${n}`);r!==void 0&&(s[t]=r)}return{strokeOf:Int32Array.from(n),over:Int32Array.from(r),under:Int32Array.from(i),width:e.width,height:e.height,scale:t,pair:s}}function Pm(e){return Number.isFinite(e)&&e>=0?e:1}function Fm(e){let{center:t,start:n,count:r}=e,i=e.candidates,a=r>0?n[r]:0,o=2*e.radius,s=new Int32Array(a),c=new Int32Array(a).fill(-1),l=new Int32Array(a),u=new Int32Array(a),d=new Int32Array(a).fill(-1),f=[];for(let e=0;e<r;e+=1){let r=e<i.strokeOf.length?i.strokeOf[e]:-1;for(let a=n[e];a<n[e+1];a+=1){if(s[a]=e,r<0)continue;let n=Math.floor(t[a*3]*i.scale),o=Math.floor(t[a*3+1]*i.scale);if(!(n>=0&&o>=0&&n<i.width&&o<i.height))continue;let p=i.pair[o*i.width+n];p>=0&&p<i.over.length&&i.under[p]===r&&i.over[p]!==r&&(c[a]=p,l[a]=n,u[a]=o,d[a]=i.over[p],f.push(a))}}let p=o*o,m=o>1?o:1,h=new Map;for(let e of f){let n=`${Math.floor(t[e*3]/m)},${Math.floor(t[e*3+1]/m)}`,r=h.get(n);r||h.set(n,r=[]),r.push(e)}let g=new Int32Array(a+1),_=[],v=Array.from({length:r},()=>[]),y=new Int32Array(r).fill(-1),b=new Set;for(let e=0;e<a;e+=1)d[e]>=0&&b.add(d[e]);let x=Number.isFinite(p)&&p>=0;for(let e=0;e<r;e+=1){let r=e<i.strokeOf.length?i.strokeOf[e]:-1,a=n[e],o=n[e+1]-1;for(let n=a;n<=o;n+=1){if(g[n]=_.length,r<0||!x||!b.has(r)||n===a||n===o)continue;let i=t[n*3],c=t[n*3+1];if(!Number.isFinite(i)||!Number.isFinite(c))continue;let l=Math.floor(i/m),u=Math.floor(c/m);for(let n=u-1;n<=u+1;n+=1)for(let a=l-1;a<=l+1;a+=1){let o=h.get(`${a},${n}`);if(o)for(let n of o){if(d[n]!==r)continue;let a=s[n];if(a===e)continue;let o=i-t[n*3],l=c-t[n*3+1];o*o+l*l>p||(_.push(n),y[a]!==e&&(y[a]=e,v[e].push(a)))}}}}g[a]=_.length;let S=new Int32Array(r),C=Im(r,v),w=0;for(let e=0;e<r;e+=1)C[e]&&(w+=1);let T=new Int32Array(r),E=Array.from({length:r},()=>[]);for(let e=0;e<r;e+=1)if(!C[e])for(let t of v[e])C[t]||(T[e]+=1,E[t].push(e));let D=[];for(let e=0;e<r;e+=1)!C[e]&&T[e]===0&&D.push(e);let O=0;for(let e=0;e<D.length;e+=1){let t=D[e];for(let e of E[t])S[t]+1>S[e]&&(S[e]=S[t]+1),--T[e],T[e]===0&&D.push(e);S[t]>O&&(O=S[t])}for(let e=0;e<r;e+=1)C[e]&&(S[e]=-1);let k=new Int32Array(a+1),A=[];for(let e=0;e<a;e+=1)if(k[e]=A.length,!C[s[e]])for(let t=g[e];t<g[e+1];t+=1){let e=_[t];C[s[e]]||A.push(e)}return k[a]=A.length,{P:a,q:Pm(e.press),twoR:o,stitchOf:s,candPair:c,candPx:l,candPy:u,nbrStart:k,nbr:Int32Array.from(A),layer:S,undetermined:w,maxLayer:O}}function Im(e,t){let n=new Int32Array(e).fill(-1),r=new Int32Array(e),i=new Uint8Array(e),a=new Uint8Array(e),o=[],s=0;for(let c=0;c<e;c+=1){if(n[c]>=0)continue;let e=[[c,0]];for(n[c]=r[c]=s++,o.push(c),i[c]=1;e.length>0;){let c=e[e.length-1],l=c[0];if(c[1]<t[l].length){let a=t[l][c[1]];c[1]+=1,n[a]<0?(n[a]=r[a]=s++,o.push(a),i[a]=1,e.push([a,0])):i[a]&&n[a]<r[l]&&(r[l]=n[a])}else{if(e.pop(),e.length>0){let t=e[e.length-1][0];r[l]<r[t]&&(r[t]=r[l])}if(r[l]===n[l]){let e=[],t;do t=o.pop(),i[t]=0,e.push(t);while(t!==l);if(e.length>1)for(let t of e)a[t]=1}}}}return a}function Lm(e,t){let n=Math.ceil(e*t)+1;return Number.isFinite(n)&&n>0?Math.min(n,4096):1}var Rm=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
`,zm=`
uniform highp sampler2D uPts;
uniform highp sampler2D uInfo;
vec4 infoOf(int row) { return texelFetch(uInfo, ivec2(row, 0), 0); }
vec4 ptOf(int i, int row) { return texelFetch(uPts, ivec2(i, row), 0); }
`,Bm=`${Rm}${zm}${`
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
}`,Vm=`${Rm}${zm}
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
}`,Hm=`${Rm}${zm}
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
}`,Um=`${Rm}${zm}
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
}`,Wm=`
uniform int uTW;
uniform int uBase;
uniform int uTotal;
int linearIndex() {
  ivec2 q = ivec2(gl_FragCoord.xy);
  return uBase + q.y * uTW + q.x;
}
vec4 linAt(highp sampler2D t, int w, int k) { return texelFetch(t, ivec2(k % w, k / w), 0); }
`,Gm=`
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
`,Km=`${Rm}${Wm}${Gm}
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
}`,qm=`${Rm}${Wm}${Gm}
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
}`,Jm=[Bm,Vm,Hm,Um,`${Rm}${Wm}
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
}`,Km,qm];function Ym(e,t){let n=Jm.map(e=>t(e)),r=e.createFramebuffer();if(n.some(e=>e===null)||!r){for(let t of n)t&&e.deleteProgram(t.program);return r&&e.deleteFramebuffer(r),null}let[i,a,o,s,c,l,u]=n;return{near:i,sum:a,search:o,smooth:s,seg:c,cover:l,dup:u,framebuffer:r}}var Xm=64,Zm=1024,Qm=1024,$m=1<<28,eh=-1e6,th=e=>Number.isFinite(e)?e:eh,nh=15,rh=1024,ih=2**-24,ah=(e,t,n)=>{let r=Math.max(0,e-1),i=Math.max(0,t-1);return n?r>=2?(r-2)*(r-1)/2:0:r*i};function oh(e,t,n){let r={quality:{queries:0,cpu:0},dup:{queries:0,cpu:0},intersect:{segPairs:0,cpu:0}},i=e.getParameter(e.MAX_TEXTURE_SIZE),a=[],o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=null,h=null,g=null,_=1,v=1,y=1,b=new Float32Array,x=(t,n,r,a,o,s,c)=>{if(n<=0||r<=0||n>i||r>i)throw Error(`当てはめの texture が MAX_TEXTURE_SIZE(${i})を越える(${n}×${r})`);let l=e.createTexture();if(!l)throw Error(`当てはめの texture が作れない`);return c.push(l),e.activeTexture(e.TEXTURE0+nh),e.bindTexture(e.TEXTURE_2D,l),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t,n,r,0,a,o,s),Gp(l,t),l},S=(t,n,r,i)=>x(e.RGBA32F,t,n,e.RGBA,e.FLOAT,r,i),C=()=>{if(e.isContextLost())throw Error(`当てはめの WebGL の context を失った`)},w=(n,r,i)=>{e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0);let a=qp(e,n);if(a!==e.FRAMEBUFFER_COMPLETE)throw Error(`当てはめの framebuffer が COMPLETE でない(0x${a.toString(16)})`);e.viewport(0,0,r,i)},T=(t,n,r,i)=>{e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,i),e.uniform1i(t.loc(r),n)},E=()=>{e.bindVertexArray(n),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.drawArrays(e.TRIANGLES,0,3)},D=function*(t,n){let r=new Float32Array(t*n*4);yield Cp(e,0,0,t,n,e.RGBA,e.FLOAT,r),C();let i=yield Tp(e);if(i!==e.NO_ERROR)throw Error(`当てはめの WebGL の誤り(0x${i.toString(16)})`);return r},O=(e,t,n,r)=>{let i=1;for(let t of e)i=Math.max(i,t.length);let a=Math.max(1,e.length),o=new Float32Array(4*i*a);e.forEach((e,n)=>{let r=t?t[n]:null;for(let t=0;t<e.length;t+=1){let a=4*(n*i+t);o[a]=th(e[t][0]),o[a+1]=th(e[t][1]),r&&(o[a+2]=Number.isFinite(r[t][0])?r[t][0]:0,o[a+3]=Number.isFinite(r[t][1])?r[t][1]:0)}});let s=new Float32Array(4*a);return e.forEach((e,t)=>s.set(n(t),4*t)),{pts:S(i,a,o,r),inf:S(a,1,s,r),pw:i}},k=(t,n,r,i)=>{let a=Math.min(n,u+d);T(t,2,`uSk`,h),T(t,3,`uCell`,g),e.uniform1i(t.loc(`uSkW`),_),e.uniform2i(t.loc(`uGrid`),v,y),e.uniform2i(t.loc(`uCellO`),f,p),e.uniform1f(t.loc(`uMaxD`),a),e.uniform1i(t.loc(`uR`),Math.ceil(a/8)),e.uniform1i(t.loc(`uUseTan`),+!!r),e.uniform1f(t.loc(`uTanCos`),r?i:0)},A=(n,r,i,a,o,s,c,l)=>{let u=S(i,a,null,l);return w(u,i,a),e.useProgram(t.near.program),T(t.near,0,`uPts`,n),T(t.near,1,`uInfo`,r),k(t.near,o,s,c),E(),u},j=function*(t,n,r,i){let a=new Float32Array(4*n);if(n<=0)return a;let o=Math.min(Qm,Math.ceil(n/Zm)),s=S(Zm,o,null,r),c=Zm*o;for(let r=0;r<n;r+=c){w(s,Zm,o),e.useProgram(t.program),i(),e.uniform1i(t.loc(`uTW`),Zm),e.uniform1i(t.loc(`uTotal`),n),e.uniform1i(t.loc(`uBase`),r),E();let l=yield*D(Zm,o),u=Math.min(c,n-r);a.set(l.subarray(0,4*u),4*r)}return a},M=(e,t,n)=>{let r=Math.max(1,Math.min(rh,t)),i=Math.max(1,Math.ceil(t/r)),a=new Float32Array(4*r*i);return a.set(e.subarray(0,4*t)),S(r,i,a,n)},N=e=>Math.max(1,Math.min(rh,e)),P=(t,n,r,a,o,s,c)=>{let l=0,u=0;for(let e=0;e<r;e+=1)l=Math.max(l,n[4*e]),u=Math.max(u,n[4*e+1]);let d=Math.max(1,a),f=Math.min(i,2048);for(;Math.floor(l/d)+1>f||Math.floor(u/d)+1>f;)d*=2;let p=Math.floor(l/d)+1,m=Math.floor(u/d)+1,h=new Int32Array(r),g=new Int32Array(p*m);for(let e=0;e<r;e+=1){let t=Math.min(p-1,Math.max(0,Math.floor(n[4*e]/d))),r=Math.min(m-1,Math.max(0,Math.floor(n[4*e+1]/d)));h[e]=r*p+t,g[h[e]]+=1}let _=new Int32Array(2*p*m),v=0;for(let e=0;e<g.length;e+=1)_[2*e]=v,_[2*e+1]=g[e],v+=g[e];let y=new Int32Array(p*m),b=new Float32Array(4*Math.max(1,r));for(let e=0;e<r;e+=1){let t=h[e];b.set(n.subarray(4*e,4*e+4),4*(_[2*t]+y[t])),y[t]+=1}T(t,o,`uGP`,M(b,Math.max(1,r),c)),T(t,s,`uGC`,x(e.RG32I,p,m,e.RG_INTEGER,e.INT,_,c)),e.uniform1i(t.loc(`uGPW`),N(Math.max(1,r))),e.uniform2i(t.loc(`uGN`),p,m),e.uniform1f(t.loc(`uGCell`),d)},F=function*(t){let n=[];try{return yield*t(n)}finally{if(!e.isContextLost())for(let t of n)e.deleteTexture(t)}},I={*begin(t,n,r,i,w){C(),o=t,s=n,c=w?w.ox:0,l=w?w.oy:0,u=w?w.width:t,d=w?w.height:n,f=Math.floor(c/8),p=Math.floor(l/8),e.pixelStorei(e.UNPACK_ALIGNMENT,1),b=i.slice(),m=x(e.R32F,o,s,e.RED,e.FLOAT,r,a),v=Math.ceil(o/8)+1,y=Math.ceil(s/8)+1;let T=i.length>>2,E=e=>{let t=Math.floor(i[4*e]/8)-f,n=Math.floor(i[4*e+1]/8)-p;return t>=0&&n>=0&&t<v&&n<y?n*v+t:-1},D=new Int32Array(v*y),O=new Int32Array(T);for(let e=0;e<T;e+=1)O[e]=E(e),O[e]>=0&&(D[O[e]]+=1);let k=new Int32Array(2*v*y),A=0;for(let e=0;e<D.length;e+=1)k[2*e]=A,k[2*e+1]=D[e],A+=D[e];_=Math.max(1,Math.min(1024,A));let j=Math.max(1,Math.ceil(A/_)),M=new Float32Array(4*_*j),N=new Int32Array(v*y);for(let e=0;e<T;e+=1){let t=O[e];if(t<0)continue;let n=k[2*t]+N[t];N[t]+=1,M.set(i.subarray(4*e,4*e+4),4*n)}h=S(_,j,M,a),g=x(e.RG32I,v,y,e.RG_INTEGER,e.INT,k,a)},*icpSums(n,r,i,a,o){let s=new Float64Array(12*n.length);return!n.length||!(i>0)?s:yield*F(function*(c){let l=r!==null&&!Number.isNaN(a),{pts:u,inf:d,pw:f}=O(n,r,e=>[n[e].length,o[e][0],o[e][1],0],c),p=A(u,d,f,n.length,i,l,a,c),m=Math.ceil(f/Xm),h=3*m,g=S(h,n.length,null,c);w(g,h,n.length),e.useProgram(t.sum.program),T(t.sum,0,`uPts`,u),T(t.sum,1,`uInfo`,d),T(t.sum,2,`uNear`,p),e.uniform1i(t.sum.loc(`uChunk`),Xm),E();let _=yield*D(h,n.length);for(let e=0;e<n.length;e+=1)for(let t=0;t<m;t+=1)for(let n=0;n<3;n+=1){let r=4*(e*h+t*3+n);for(let t=0;t<4;t+=1)s[12*e+4*n+t]+=_[r+t]}return s})},*search(n,r,i,a,u,d){let f=Math.floor(2*i/a)+1,p=1+f*f,h=n.length*p,g=new Float64Array(h);if(!n.length)return g;if(!(h<=$m))throw Error(`探索の候補が多すぎる(${n.length} 画 × ${p})`);return yield*F(function*(_){let{pts:v,inf:y}=O(n,r,e=>[n[e].length,0,0,0],_),b=Math.min(Qm,Math.ceil(h/Zm)),x=S(Zm,b,null,_),C=Zm*b;for(let n=0;n<h;n+=C){w(x,Zm,b),e.useProgram(t.search.program),T(t.search,0,`uPts`,v),T(t.search,1,`uInfo`,y),T(t.search,2,`uG`,m),e.uniform2i(t.search.loc(`uSize`),o,s),e.uniform2i(t.search.loc(`uOrigin`),c,l),e.uniform1i(t.search.loc(`uTW`),Zm),e.uniform1i(t.search.loc(`uTotal`),h),e.uniform1i(t.search.loc(`uNC`),p),e.uniform1i(t.search.loc(`uSide`),f),e.uniform1i(t.search.loc(`uRad`),i),e.uniform1i(t.search.loc(`uStep`),a),e.uniform1f(t.search.loc(`uH`),u),e.uniform1f(t.search.loc(`uRmed`),d),e.uniform1i(t.search.loc(`uBase`),n),E();let r=yield*D(Zm,b),_=Math.min(C,h-n);for(let e=0;e<_;e+=1)g[n+e]=r[4*e]}return g})},*snap(n,r,i,a,o){return!n.length||!(i>0)?{rows:n.map(e=>e.map(e=>[e[0],e[1]])),moved:0}:yield*F(function*(s){let c=!Number.isNaN(a),{pts:l,inf:u,pw:d}=O(n,r,e=>[n[e].length,0,0,o[e]],s),f=A(l,u,d,n.length,i,c,a,s),p=S(d,n.length,null,s);w(p,d,n.length),e.useProgram(t.smooth.program),T(t.smooth,0,`uPts`,l),T(t.smooth,1,`uInfo`,u),T(t.smooth,2,`uNear`,f),E();let m=yield*D(d,n.length),h=0;return{rows:n.map((e,t)=>e.map((e,n)=>{let r=4*(t*d+n);return m[r+2]>h&&(h=m[r+2]),[m[r],m[r+1]]})),moved:h}})},*quality(n,i,a,u,d){return C(),yield*F(function*(f){let p=[],m=6*a,h=n.length,g=null,_=1;if(h&&m>0){let e=O(n,null,e=>[n[e].length,0,0,0],f);_=e.pw,A(e.pts,e.inf,e.pw,h,m,!1,0,f),g=yield*D(e.pw,h)}n.forEach((e,t)=>{e.forEach((e,n)=>{let r=4*(t*_+n);p.push(g&&g[r+2]>.5?Math.hypot(g[r]-e[0],g[r+1]-e[1])/a:6)})});let v=[],y=[],x=[];n.forEach((e,t)=>{e.forEach((e,n)=>{Number.isFinite(e[0])&&Number.isFinite(e[1])&&(v.push(e[0]),y.push(e[1]),x.push(i[t][n]*Ou+1))})});let S=v.length,[C,w,E,k]=d,F=(e,t)=>e>=C&&e<=E+1&&t>=w&&t<=k+1,I=[],L=[],R=0;for(let e=w;e<=k;e+=1)for(let t=C;t<=E;t+=1){let n=t-c,r=e-l;n<0||r<0||n>=o||r>=s||!u[r*o+n]||(R+=1,I.push(t+.5),L.push(e+.5))}let z=I.length,B=0;for(let e=0;e<b.length>>2;e+=1){let t=b[4*e],n=b[4*e+1];F(t,n)&&(B+=1,I.push(t),L.push(n))}let V=I.length;r.quality.queries+=V;let H=0,ee=0;if(S===0)ee=B;else if(V>0){let n=1/0,i=1/0,o=1;for(let e=0;e<S;e+=1)n=Math.min(n,v[e]),i=Math.min(i,y[e]),x[e]>o&&(o=x[e]);let s=1,c=new Float32Array(4*S);for(let e=0;e<S;e+=1)c[4*e]=v[e]-n,c[4*e+1]=y[e]-i,c[4*e+2]=Number.isFinite(x[e])?x[e]*x[e]:-1,s=Math.max(s,c[4*e],c[4*e+1]);let l=new Float32Array(4*V);for(let e=0;e<V;e+=1)l[4*e]=I[e]-n,l[4*e+1]=L[e]-i,l[4*e+2]=e<z?0:1,s=Math.max(s,Math.abs(l[4*e]),Math.abs(l[4*e+1]));let u=Math.max(o,a),d=8*(4*s*ih*(u+1)+4*ih*(u*u+1))+1e-9,p=yield*j(t.cover,V,f,()=>{P(t.cover,c,S,Math.max(8,o/2),1,2,f),T(t.cover,0,`uQ`,M(l,V,f)),e.uniform1i(t.cover.loc(`uQW`),N(V)),e.uniform1f(t.cover.loc(`uR0`),o+1),e.uniform1f(t.cover.loc(`uR1`),a+1),e.uniform1f(t.cover.loc(`uW1`),a*a),e.uniform1f(t.cover.loc(`uStop`),-d)}),m=(e,t,n)=>{for(let r=0;r<S;r+=1){let i=n?a:x[r];if((v[r]-e)**2+(y[r]-t)**2<=i*i)return!0}return!1};for(let e=0;e<V;e+=1){let t=p[4*e],n=e>=z,i;t<-d?i=!0:t>d?i=!1:(r.quality.cpu+=1,i=m(I[e],L[e],n)),n?i||(ee+=1):i&&(H+=1)}}return Fu(p,H,R,ee,B)})},*intersect(n,a,o,s){let c=o.map(()=>[]);if(!o.length)return c;C();for(let[e,t]of o)r.intersect.segPairs+=ah(n[e].length,n[t].length,e===t);let l=n.map((e,t)=>{let n=a[t];if(e.length>i||!n||n.length<e.length)return!1;for(let t=0;t<e.length;t+=1)if(!Number.isFinite(e[t][0])||!Number.isFinite(e[t][1])||!Number.isFinite(n[t]))return!1;return!0}),u=!(s<1/0),d=[];if(o.forEach(([e,t],i)=>{let o=e===t;o&&u||(!l[e]||!l[t]?(r.intersect.cpu+=ah(n[e].length,n[t].length,o),c[i]=nd(n[e],a[e],n[t],a[t],o,s)):n[e].length>=2&&n[t].length>=2&&d.push(i))}),!d.length)return c;if(n.length>i)throw Error(`交わりの折れ線が多すぎる(${n.length})`);return yield*F(function*(i){let u=1/0,f=1/0,p=2,m=0;n.forEach((e,t)=>{if(l[t]){p=Math.max(p,e.length);for(let n=0;n<e.length;n+=1)u=Math.min(u,e[n][0]),f=Math.min(f,e[n][1]),m=Math.max(m,Math.abs(a[t][n]))}}),Number.isFinite(u)||(u=0),Number.isFinite(f)||(f=0);let h=n.length,g=new Float32Array(4*p*h),_=new Float32Array(4*h*2),v=1;n.forEach((e,t)=>{if(!l[t])return;let n=1/0,r=1/0,i=-1/0,o=-1/0;for(let s=0;s<e.length;s+=1){let c=4*(t*p+s);g[c]=e[s][0]-u,g[c+1]=e[s][1]-f,g[c+2]=a[t][s],n=Math.min(n,g[c]),r=Math.min(r,g[c+1]),i=Math.max(i,g[c]),o=Math.max(o,g[c+1])}v=Math.max(v,i,o),_.set([n,r,i,o],4*t),_[4*(h+t)]=e.length});let y=16*v*ih+1e-6;for(let e=0;e<h;e+=1)_[4*e]-=y,_[4*e+1]-=y,_[4*e+2]+=y,_[4*e+3]+=y;let b=d.length,C=N(b),w=Math.max(1,Math.ceil(b/C)),E=new Int32Array(4*C*w),D=[],O=0;if(d.forEach((e,t)=>{let[r,i]=o[e];E[4*t]=r,E[4*t+1]=i,E[4*t+2]=O,D.push(O),O+=n[r].length-1}),!(O<2**31))throw Error(`交わりの線分が多すぎる(${O})`);let k=s===-1/0?-1e30:s-((m+Math.abs(s))*2**-18+1e-6),A=yield*j(t.seg,O,i,()=>{T(t.seg,0,`uPl`,S(p,h,g,i)),T(t.seg,1,`uPI`,S(h,2,_,i)),T(t.seg,2,`uPr`,x(e.RGBA32I,C,w,e.RGBA_INTEGER,e.INT,E,i)),e.uniform1i(t.seg.loc(`uPrW`),C),e.uniform1i(t.seg.loc(`uPrN`),b),e.uniform1f(t.seg.loc(`uGapLo`),k),e.uniform1f(t.seg.loc(`uEps`),4*v*ih+1e-12),e.uniform1f(t.seg.loc(`uM`),y)});return d.forEach((e,t)=>{let[i,l]=o[e],u=i===l,d=n[i],f=n[l],p=[];for(let e=0;e+1<d.length;e+=1){let n=D[t]+e;if(!(A[4*n]>0))continue;let o=Math.max(u?e+2:0,A[4*n+1]),c=Math.min(f.length-2,A[4*n+2]);for(let t=o;t<=c;t+=1){r.intersect.cpu+=1;let n=rd(d,a[i],f,a[l],e,t,u,s);n&&p.push(n)}}c[e]=p}),c})},*dup(n,i,a,o){C();let s=[],c=[],l=[];n.forEach((e,t)=>{for(let n of e)Number.isFinite(n[0])&&Number.isFinite(n[1])&&(s.push(n[0]),c.push(n[1]),l.push(i[t]))});let u=s.length;return r.dup.queries+=u,u?yield*F(function*(d){let f=1/0,p=1/0;for(let e=0;e<u;e+=1)f=Math.min(f,s[e]),p=Math.min(p,c[e]);let m=1,h=new Float32Array(4*u);for(let e=0;e<u;e+=1)h[4*e]=s[e]-f,h[4*e+1]=c[e]-p,h[4*e+2]=l[e],m=Math.max(m,h[4*e],h[4*e+1]);let g=a.filter(e=>Number.isFinite(e[0])&&Number.isFinite(e[1])),_=new Float32Array(4*Math.max(1,g.length));g.forEach((e,t)=>{_[4*t]=e[0]-f,_[4*t+1]=e[1]-p,m=Math.max(m,Math.abs(_[4*t]),Math.abs(_[4*t+1]))});let v=.5*o,y=v**2,b=2*o,x=b*b,S=8*(4*m*ih*(b+1)+4*ih*(x+1))+1e-9,C=yield*j(t.dup,u,d,()=>{P(t.dup,h,u,8,1,2,d),T(t.dup,0,`uQ`,M(h,u,d)),T(t.dup,3,`uJ`,M(_,Math.max(1,g.length),d)),e.uniform1i(t.dup.loc(`uQW`),N(u)),e.uniform1f(t.dup.loc(`uR`),Number.isFinite(v)?Math.max(0,v)+1:0),e.uniform1i(t.dup.loc(`uJW`),N(Math.max(1,g.length))),e.uniform1i(t.dup.loc(`uJN`),g.length)}),w=(e,t)=>a.some(n=>Math.hypot(n[0]-e,n[1]-t)<2*o),E=(e,t,r)=>{for(let a=0;a<n.length;a+=1)if(i[a]!==r){for(let r of n[a])if((r[0]-e)**2+(r[1]-t)**2<y)return!0}return!1},D=0;for(let e=0;e<u;e+=1){let t=C[4*e+1],n=!1,i;t<x-S?i=!0:t>x+S?i=!1:(n=!0,i=w(s[e],c[e]));let a=!1;if(!i){let t=C[4*e];t<y-S?a=!0:t>y+S?a=!1:(n=!0,a=E(s[e],c[e],l[e]))}n&&(r.dup.cpu+=1),a&&(D+=1)}return D}):0}};return{kernels:Ru(I,Ap),steps:I,dispose:()=>{if(!e.isContextLost()){e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindVertexArray(null);for(let t of a)e.deleteTexture(t)}a.length=0},work:()=>({quality:{...r.quality},dup:{...r.dup},intersect:{...r.intersect}})}}function sh(e,t,n,r,i){let a=new Uint8Array(n.length),o=[];if(!(r>0))return{runs:o,remove:a};let s=e.width,c=e.height,l=e.scale,u=r*l,d=(t,n)=>t>=0&&n>=0&&t<s&&n<c&&e.data[n*s+t]===1,f=uh(s,c),p=(e,t,n)=>{let r=i[t*s+e];return r>=0?r:Number.isFinite(n)?2*n-1:1/0},m=(e,t,n,r)=>{let i=Math.floor(r),a=r*r;for(let r=-i;r<=i;r+=1){let o=n+r;if(!(o<0||o>=c))for(let n=-i;n<=i;n+=1){let i=t+n;i<0||i>=s||n*n+r*r>a||(e[o*s+i]=1)}}},h=new Uint8Array(s*c),g=(e,t)=>d(Math.floor(e*l),Math.floor(t*l)),_=(e,t,n,r)=>{let i=Math.hypot(n-e,r-t)*l,a=Math.max(1,Math.ceil(i/.25));for(let i=1;i<a;i+=1){let o=i/a;if(!g(e+(n-e)*o,t+(r-t)*o))return!1}return!0};if(t.forEach((e,t)=>{let n=e.x.length,r=t=>((e.x[t]|0)+.5)/l,i=t=>((e.y[t]|0)+.5)/l,a=new Uint8Array(n);for(let t=0;t<n;t+=1){let n=e.x[t]|0,r=e.y[t]|0;a[t]=d(n,r)&&p(n,r,e.r[t])<u?1:0}let s=(e,t)=>{let n=r(e),a=i(e),o=r(t),s=i(t),c=o-n,u=s-a,d=Math.hypot(c,u);if(!(d>0))return!1;let f=.5/l;for(let o=e+1;o<t;o+=1)if(Math.abs((r(o)-n)*u-(i(o)-a)*c)/d>f)return!1;return _(n,a,o,s)},c=t=>{if(n<2)return null;let r=t===0?0:n-1,i=t===0?Math.min(n-1,3):Math.max(0,n-1-3),a=(e.x[r]|0)+.5,o=(e.y[r]|0)+.5,s=a-((e.x[i]|0)+.5),c=o-((e.y[i]|0)+.5),m=Math.hypot(s,c);if(!(m>0)||!d(e.x[r]|0,e.y[r]|0))return null;let h=s/m,g=c/m,_=0;for(;_<f;){let e=(_+1)*lh,t=Math.floor(a+h*e),n=Math.floor(o+g*e);if(!d(t,n))break;if(!(p(t,n,NaN)<u))return null;_+=1}let v=_*lh;if(v<.5)return null;let y={x:a/l,y:o/l},b={x:(a+h*v)/l,y:(o+g*v)/l};return t===0?{a:b,b:y}:{a:y,b}},g=[c(0),c(1)],v=[!1,!1],y=0;for(;y<n;){if(!a[y]){y+=1;continue}let c=y;for(;c+1<n&&a[c+1];)c+=1;for(let t=y;t<=c;t+=1){let n=e.r[t];m(h,e.x[t]|0,e.y[t]|0,(Number.isFinite(n)?n:0)+1)}let l=[];y===0&&g[0]&&(l.push(g[0]),v[0]=!0);let u=y;for(;u<c;){let e=u+1;for(;e+1<=c&&s(u,e+1);)e+=1;(r(u)!==r(e)||i(u)!==i(e))&&l.push({a:{x:r(u),y:i(u)},b:{x:r(e),y:i(e)}}),u=e}c===n-1&&g[1]&&(l.push(g[1]),v[1]=!0),l.length>0&&o.push({stroke:t,stitches:l}),y=c+1}for(let e of[0,1]){let n=g[e];n&&!v[e]&&o.push({stroke:t,stitches:[n]})}}),o.length>0)for(let e=0;e<n.length;e+=1){let{a:t,b:i}=n[e];if(!(Math.hypot(i.x-t.x,i.y-t.y)<r))continue;let o=Math.floor((t.x+i.x)/2*l),u=Math.floor((t.y+i.y)/2*l);o<0||u<0||o>=s||u>=c||h[u*s+o]&&(a[e]=1)}return{runs:o,remove:a}}function ch(e,t){if(t.runs.length===0&&!t.remove.some(e=>e===1))return e;let n=e.stitches.length,r=new Int32Array(n).fill(-1),i=[],a=[];for(let o=0;o<n;o+=1)t.remove[o]||(r[o]=i.length,i.push(e.stitches[o]),e.strokeOf&&a.push(e.strokeOf[o]));let o=[],s=[0];for(let t=0;t+1<e.starts.length;t+=1){for(let n=e.starts[t];n<e.starts[t+1];n+=1){let t=r[e.order[n]];t>=0&&o.push(t)}o.length>s[s.length-1]&&s.push(o.length)}for(let n of t.runs){for(let t of n.stitches)o.push(i.length),i.push({a:{...t.a},b:{...t.b}}),e.strokeOf&&a.push(n.stroke);s.push(o.length)}return{stitches:i,order:Int32Array.from(o),starts:Int32Array.from(s),...e.strokeOf?{strokeOf:Int32Array.from(a)}:{}}}var lh=.25,uh=(e,t)=>Math.ceil((e+t)/lh)+1,dh=256/lh;function fh(e,t){let n=e.width*e.height,r=new Int32Array(2*n);for(let i=0;i<n;i+=1){if(e.data[i]===0)continue;let n=Number.isFinite(t[2*i])?t[2*i]:0,a=Number.isFinite(t[2*i+1])?t[2*i+1]:0,o=Math.hypot(n,a);o>0&&Number.isFinite(o)&&(r[2*i]=Math.round(n/o*256),r[2*i+1]=Math.round(a/o*256))}return r}function ph(e,t){let n=e.width,r=e.height,i=fh(e,t),a=new Float32Array(n*r).fill(-1),o=uh(n,r),s=e=>e<0?-1:Math.floor(e/dh),c=(t,i)=>t>=0&&i>=0&&t<n&&i<r&&e.data[i*n+t]!==0;for(let t=0;t<r;t+=1)for(let r=0;r<n;r+=1){let l=t*n+r,u=i[2*l],d=i[2*l+1];if(e.data[l]===0||u===0&&d===0)continue;let f=dh*r+dh/2,p=dh*t+dh/2,m=0;for(let e of[1,-1]){let t=0;for(;t<o&&c(s(f+e*u*(t+1)),s(p+e*d*(t+1)));)t+=1;m+=t*lh+lh/2}a[l]=m}return a}var mh=16384,hh=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,gh=[`#version 300 es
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
}`],$=null;function _h(){return typeof document<`u`?document.createElement(`canvas`):typeof OffscreenCanvas<`u`?new OffscreenCanvas(1,1):null}var vh=(e,t)=>`${e}\u0000${t}`;function yh(e,t,n){let r=vh(t,n),i=e.gl,a=Dt(i)?bh(e,t,n):Ft(i,t,n,e=>i.linkProgram(e)),o=e.started.get(r);return o?o.push(a):e.started.set(r,[a]),a}function bh(e,t,n){let r=e.gl,i=e.stepVs.get(t);if(!i){let n=r.createShader(r.VERTEX_SHADER);if(!n)return null;r.shaderSource(n,t),r.compileShader(n),e.stepVs.set(t,n),i=n}let a=r.createShader(r.FRAGMENT_SHADER);if(!a)return null;r.shaderSource(a,n),r.compileShader(a);let o=r.createProgram();return o?(r.attachShader(o,i),r.attachShader(o,a),r.linkProgram(o),{program:o,shaders:[a]}):(r.deleteShader(a),null)}function xh(e,t,n){let r=e.gl,i=vh(t,n),a=e.started.get(i),o;if(a&&a.length>0){let t=a.shift();if(a.length===0&&e.started.delete(i),!t)return null;o=Lt(r,t).program}else a&&e.started.delete(i),o=e.sharedVs?wh(e,e.sharedVs,t,n):Sh(r,Ft(r,t,n,e=>r.linkProgram(e)));if(!o)return null;let s=new Map;return{program:o,loc:e=>(s.has(e)||s.set(e,r.getUniformLocation(o,e)),s.get(e)??null)}}function Sh(e,t){return t?Lt(e,t).program:null}function Ch(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function wh(e,t,n,r){let i=e.gl,a=t.get(n);if(a===void 0&&(a=Ch(i,i.VERTEX_SHADER,n),t.set(n,a)),!a)return null;let o=Ch(i,i.FRAGMENT_SHADER,r);if(!o)return null;let s=i.createProgram();return s?(i.attachShader(s,a),i.attachShader(s,o),i.linkProgram(s),i.deleteShader(o),i.getProgramParameter(s,i.LINK_STATUS)?s:(i.deleteProgram(s),null)):(i.deleteShader(o),null)}function Th(e,t){if(e.sharedVs)return t();let n=new Map;e.sharedVs=n;try{return t()}finally{e.sharedVs=null;for(let t of n.values())t&&e.gl.deleteShader(t)}}function Eh(e){e.getExtension(`WEBGL_lose_context`)?.loseContext()}function Dh(){let e=_h();if(!e)return`canvas が作れない`;let t=e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1});if(!t)return`WebGL2 の context が作れない`;if(!t.getExtension(`EXT_color_buffer_float`))return Eh(t),`EXT_color_buffer_float が無い`;let n=t.createFramebuffer(),r=t.createVertexArray();if(!n||!r)return Eh(t),`向きの場の shader が作れない`;let i={gl:t,lost:!1,flow:null,framebuffer:n,vao:r,skel:null,stroke:null,stack:null,fit:null,across:null,started:new Map,startedGroups:new Map,sharedVs:null,stepVs:new Map};return e.addEventListener(`webglcontextlost`,()=>{i.lost=!0,$===i&&($=null)}),i}function Oh(e){let t=gh.map(t=>xh(e,hh,t));if(t.some(e=>e===null)){for(let n of t)n&&e.gl.deleteProgram(n.program);return null}let[n,r,i,a,o]=t;return{seed:n,jfa:r,angle:i,blurH:a,blurV:o}}function kh(e,t,n,r,i,a,o){let s=e.createTexture();return s?(e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t,n,r,0,i,a,o),Gp(s,t),s):null}function Ah(e,t){let n=e=>e.map(e=>[hh,e]);switch(t){case`flow`:return e.flow?[]:n(gh);case`skeleton`:return e.skel?[]:n(Wh);case`stroke`:return e.stroke?[]:[...n(xg),[eg,tg]];case`hidden`:return e.stroke&&e.stroke.hidden!==void 0?[]:Cm.map(([,e,t])=>[e??hh,t]);case`stack`:return e.stack?[]:n(Ag);case`fit`:return e.fit?[]:n(Jm);case`across`:return e.across?[]:n([Bg])}}function jh(){return new Promise(e=>{let t=globalThis.requestAnimationFrame,n=typeof document>`u`||document.visibilityState!==`hidden`;typeof t==`function`&&n?t.call(globalThis,()=>e()):setTimeout(e,16)})}async function Mh(e){let t;try{if($&&($.lost||$.gl.isContextLost())&&($=null),!$){let e=Dh();if(typeof e==`string`)return;$=e}if(t=$,Et(t.gl),!Ct(t.gl))return}catch{return}let n=[];try{let r=!1;for(let i of e){let e=t.startedGroups.get(i);if(!e){e=[];for(let[n,a]of Ah(t,i)){let i=yh(t,n,a);i&&e.push(i),r=!0}t.startedGroups.set(i,e)}n.push(...e)}if(n.length===0)return;r&&t.gl.flush()}catch{return}for(;;){if(t.lost||t.gl.isContextLost())return;let e=new Set;for(let n of t.started.values())for(let t of n)e.add(t);if(n.every(n=>!e.has(n)||It(t.gl,n)))return;await jh()}}function Nh(e,t,n){return Up(()=>Bp(Ph(e,t),n),n)}function*Ph(e,t){let{width:n,height:r}=e;if(n<=0||r<=0)return{ok:!0,field:{width:n,height:r,scale:e.scale,dir:new Float32Array,coherence:new Float32Array}};if(n>mh||r>mh)return{ok:!1,reason:`mask が大きすぎる(${n}×${r})`};try{if($&&($.lost||$.gl.isContextLost())&&($=null),!$){let e=Dh();if(typeof e==`string`)return{ok:!1,reason:e};$=e}let n=$;if(!n.flow&&(n.flow=Th(n,()=>Oh(n)),!n.flow))return{ok:!1,reason:`向きの場の shader が作れない`};let r=yield*Fh(n,n.flow,e,t);return n.gl.isContextLost()?(n.lost=!0,$===n&&($=null),{ok:!1,reason:`向きの場の WebGL の context を失った`}):r}catch(e){return{ok:!1,reason:`向きの場の計算に失敗した: ${String(e)}`}}}function*Fh(e,t,n,r){let{gl:i}=e,{width:a,height:o}=n,s=i.getParameter(i.MAX_TEXTURE_SIZE);if(a>s||o>s)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${s})を越える`};let c=Qf(r.sigma,n.scale),l=$f(c,a,o),u=new Float32Array(l+1);for(let e=0;e<=l;e+=1)u[e]=ep(e,c);let d=[],f=e=>{if(!e)throw Error(`texture が作れない`);return d.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let s=f(kh(i,i.R8,a,o,i.RED,i.UNSIGNED_BYTE,Ih(n))),c=f(kh(i,i.R32F,l+1,1,i.RED,i.FLOAT,u)),d=f(kh(i,i.RG16I,a,o,i.RG_INTEGER,i.SHORT,null)),p=f(kh(i,i.RG16I,a,o,i.RG_INTEGER,i.SHORT,null)),m=f(kh(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null)),h=f(kh(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null)),g=f(kh(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,e.framebuffer),i.bindVertexArray(e.vao),i.viewport(0,0,a,o),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST);let _=e=>{i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e,0);let t=qp(i,e);return t===i.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${t.toString(16)})`},v=(e,t,n,r)=>{i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,r),i.uniform1i(e.loc(n),t)},y=()=>i.drawArrays(i.TRIANGLES,0,3),b=_(d);if(b)return{ok:!1,reason:b};i.useProgram(t.seed.program),v(t.seed,0,`uMask`,s),y();let x=d,S=p,C=1;for(;C*2<Math.max(a,o);)C*=2;let w=[];for(let e=C;e>=1;e=Math.floor(e/2))w.push(e);w.push(1),i.useProgram(t.jfa.program),i.uniform2i(t.jfa.loc(`uSize`),a,o);for(let e of w){if(b=_(S),b)return{ok:!1,reason:b};v(t.jfa,0,`uSeed`,x),i.uniform1i(t.jfa.loc(`uStep`),e),y();let n=x;x=S,S=n}if(b=_(m),b||(i.useProgram(t.angle.program),v(t.angle,0,`uMask`,s),v(t.angle,1,`uSeed`,x),i.uniform2i(t.angle.loc(`uSize`),a,o),y(),b=_(h),b)||(i.useProgram(t.blurH.program),v(t.blurH,0,`uSrc`,m),v(t.blurH,1,`uWeights`,c),i.uniform1i(t.blurH.loc(`uRadius`),l),i.uniform2i(t.blurH.loc(`uSize`),a,o),y(),b=_(g),b))return{ok:!1,reason:b};let T=tp(r.angle);i.useProgram(t.blurV.program),v(t.blurV,0,`uSrc`,h),v(t.blurV,1,`uWeights`,c),v(t.blurV,2,`uMask`,s),i.uniform1i(t.blurV.loc(`uRadius`),l),i.uniform2i(t.blurV.loc(`uSize`),a,o),i.uniform1f(t.blurV.loc(`uEpsilon`),np(r.epsilon)),i.uniform1f(t.blurV.loc(`uZero`),Zf),i.uniform2f(t.blurV.loc(`uFallback`),T.x,T.y),y();let E=new Float32Array(a*o*4);if(yield Cp(i,0,0,a,o,i.RGBA,i.FLOAT,E),i.isContextLost())return{ok:!1,reason:`向きの場の WebGL の context を失った`};let D=yield Tp(i);if(D!==i.NO_ERROR)return{ok:!1,reason:`向きの場の WebGL の誤り(0x${D.toString(16)})`};let O=a*o,k=new Float32Array(2*O),A=new Float32Array(O);for(let e=0;e<O;e+=1){let t=E[4*e],n=E[4*e+1],r=E[4*e+2];if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(r))return{ok:!1,reason:`向きの場に有限でない値がある`};k[2*e]=t,k[2*e+1]=n,A[e]=r}return{ok:!0,field:{width:a,height:o,scale:n.scale,dir:k,coherence:A}}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of d)i.deleteTexture(e)}}}function Ih(e){let t=new Uint8Array(e.width*e.height),{data:n}=e;for(let e=0;e<t.length;e+=1)t[e]=n[e]===0?0:255;return t}var Lh=8,Rh=`#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform usampler2D uMask;
uniform ivec2 uSize;
out ivec2 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  o = texelFetch(uMask, p, 0).r != 0u ? ivec2(-1, uSize.y) : ivec2(p.y, p.y);
}`,zh=`#version 300 es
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
}`,Bh=`#version 300 es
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
}`,Vh=`#version 300 es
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
}`,Hh=`#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform usampler2D uA;
uniform usampler2D uB;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * ${Lh};
  int m = 0;
  for (int j = 0; j < ${Lh}; j++) {
    for (int i = 0; i < ${Lh}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y && texelFetch(uA, q, 0).r != texelFetch(uB, q, 0).r) m = 1;
    }
  }
  o = m;
}`,Uh=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uSrc;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * ${Lh};
  int m = 0;
  for (int j = 0; j < ${Lh}; j++) {
    for (int i = 0; i < ${Lh}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y) m = max(m, texelFetch(uSrc, q, 0).r);
    }
  }
  o = m;
}`,Wh=[Rh,zh,Bh,Vh,Hh,Uh,`#version 300 es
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
}`];function Gh(e){let t=e.gl,n=Wh.map(t=>xh(e,hh,t));if(n.some(e=>e===null)){for(let e of n)e&&t.deleteProgram(e.program);return null}let[r,i,a,o,s,c,l]=n;return{colInit:r,colScan:i,row:a,zs:o,diff:s,reduce:c,pack:l}}function Kh(e,t){return Up(()=>Bp(qh(e),t),t)}function*qh(e){let{width:t,height:n}=e;if(t<=0||n<=0)return{ok:!0,field:{width:Math.max(0,t),height:Math.max(0,n),skeleton:new Uint8Array,d2:new Int32Array}};if(t>mh||n>mh)return{ok:!1,reason:`mask が大きすぎる(${t}×${n})`};try{if($&&($.lost||$.gl.isContextLost())&&($=null),!$){let e=Dh();if(typeof e==`string`)return{ok:!1,reason:e};$=e}let t=$;if(!t.skel&&(t.skel=Th(t,()=>Gh(t)),!t.skel))return{ok:!1,reason:`骨格の shader が作れない`};let n=yield*Jh(t,t.skel,e);return t.gl.isContextLost()?(t.lost=!0,$===t&&($=null),{ok:!1,reason:`骨格の WebGL の context を失った`}):n}catch(e){return{ok:!1,reason:`骨格の計算に失敗した: ${String(e)}`}}}function*Jh(e,t,n){let{gl:r}=e,{width:i,height:a}=n,o=r.getParameter(r.MAX_TEXTURE_SIZE);if(i>o||a>o)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${o})を越える`};let s=[],c=e=>{if(!e)throw Error(`texture が作れない`);return s.push(e),e},l=`骨格の WebGL の context を失った`;r.pixelStorei(r.UNPACK_ALIGNMENT,1);try{let o=new Uint8Array(i*a);for(let e=0;e<o.length;e+=1)o[e]=n.data[e]===0?0:1;let s=c(kh(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,o)),u=c(kh(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,null)),d=c(kh(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,null)),f=c(kh(r,r.RG32I,i,a,r.RG_INTEGER,r.INT,null)),p=c(kh(r,r.RG32I,i,a,r.RG_INTEGER,r.INT,null)),m=c(kh(r,r.R32I,i,a,r.RED_INTEGER,r.INT,null));r.bindFramebuffer(r.FRAMEBUFFER,e.framebuffer),r.bindVertexArray(e.vao),r.disable(r.BLEND),r.disable(r.DEPTH_TEST),r.disable(r.SCISSOR_TEST);let h=(e,t,n)=>{r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let i=qp(r,e);return r.viewport(0,0,t,n),i===r.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${i.toString(16)})`},g=(e,t,n,i)=>{r.activeTexture(r.TEXTURE0+t),r.bindTexture(r.TEXTURE_2D,i),r.uniform1i(e.loc(n),t)},_=()=>r.drawArrays(r.TRIANGLES,0,3),v=function*(e){let n=Math.ceil(i/Lh),o=Math.ceil(a/Lh),s=c(kh(r,r.R32I,n,o,r.RED_INTEGER,r.INT,null)),u=e(s,n,o);if(u)return u;for(;n>1||o>1;){let e=Math.ceil(n/Lh),i=Math.ceil(o/Lh),a=c(kh(r,r.R32I,e,i,r.RED_INTEGER,r.INT,null)),l=h(a,e,i);if(l)return l;r.useProgram(t.reduce.program),g(t.reduce,0,`uSrc`,s),r.uniform2i(t.reduce.loc(`uSize`),n,o),_(),s=a,n=e,o=i}let d=h(s,1,1);if(d)return d;let f=new Int32Array(4);return yield Cp(r,0,0,1,1,r.RGBA_INTEGER,r.INT,f),r.isContextLost()?l:f[0]},y=h(f,i,a);if(y)return{ok:!1,reason:y};r.useProgram(t.colInit.program),g(t.colInit,0,`uMask`,s),r.uniform2i(t.colInit.loc(`uSize`),i,a),_();let b=f,x=p;r.useProgram(t.colScan.program),r.uniform2i(t.colScan.loc(`uSize`),i,a);for(let e=1;e<a;e*=2){if(y=h(x,i,a),y)return{ok:!1,reason:y};g(t.colScan,0,`uSrc`,b),r.uniform1i(t.colScan.loc(`uStep`),e),_();let n=b;b=x,x=n}if(y=h(m,i,a),y)return{ok:!1,reason:y};r.useProgram(t.row.program),g(t.row,0,`uCol`,b),r.uniform2i(t.row.loc(`uSize`),i,a),_();let S=yield*v((e,n,o)=>h(e,n,o)||(r.useProgram(t.reduce.program),g(t.reduce,0,`uSrc`,m),r.uniform2i(t.reduce.loc(`uSize`),i,a),_(),null));if(typeof S==`string`)return{ok:!1,reason:S};let C=s,w=d,T=()=>{for(let e=0;e<2;e+=1){let n=h(e===0?u:w,i,a);if(n)return n;r.useProgram(t.zs.program),g(t.zs,0,`uSrc`,e===0?C:u),r.uniform1i(t.zs.loc(`uStep`),e),r.uniform2i(t.zs.loc(`uSize`),i,a),_()}return null},E=Math.ceil(Math.sqrt(S))+1,D=0,O=!0;for(;;){for(let e=0;e<E;e+=1){if(!O){let e=C;C=w,w=e}if(O=!1,y=T(),y)return{ok:!1,reason:y}}D+=E;let e=C,n=w,o=yield*v((o,s,c)=>h(o,s,c)||(r.useProgram(t.diff.program),g(t.diff,0,`uA`,e),g(t.diff,1,`uB`,n),r.uniform2i(t.diff.loc(`uSize`),i,a),_(),null));if(typeof o==`string`)return{ok:!1,reason:o};if(o===0)break;E=D}if(y=h(c(kh(r,r.RGBA32I,i,a,r.RGBA_INTEGER,r.INT,null)),i,a),y)return{ok:!1,reason:y};r.useProgram(t.pack.program),g(t.pack,0,`uD2`,m),g(t.pack,1,`uSkel`,w),_();let k=i*a,A=new Int32Array(4*k);if(yield Cp(r,0,0,i,a,r.RGBA_INTEGER,r.INT,A),r.isContextLost())return{ok:!1,reason:l};let j=yield Tp(r);if(j!==r.NO_ERROR)return{ok:!1,reason:`骨格の WebGL の誤り(0x${j.toString(16)})`};let M=new Uint8Array(k),N=new Int32Array(k);for(let e=0;e<k;e+=1)N[e]=A[4*e],M[e]=A[4*e+1];return{ok:!0,field:{width:i,height:a,skeleton:M,d2:N}}}finally{if(!r.isContextLost()){r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindVertexArray(null);for(let e of s)r.deleteTexture(e)}}}var Yh=1024,Xh=`
uniform highp isampler2D uPtI;
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
`,Zh=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Xh}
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
}`,Qh=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Xh}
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
}`,$h=`
uniform highp isampler2D uForbid;
uniform int uCut;
bool forbidden(ivec2 p, int k) {
  if (uCut == 0) return false;
  ivec4 f = texelFetch(uForbid, p, 0);
  return f.x == k || f.y == k || f.z == k || f.w == k;
}
`,eg=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Xh}
${$h}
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
}`,tg=`#version 300 es
precision highp float;
precision highp int;
flat in ivec4 vSeed;
out ivec4 o;
void main() {
  o = vSeed;
}`,ng=`
${Xh}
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
`,rg=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${ng}
out int o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  o = 0;
  if (texelFetch(uMask, p, 0).r <= 0.5) return;
  gS = ivec4(-1);
  gOver = false;
  for (int c = 0; c < uCutN; c++) cutApply(c, p);
  o = gOver ? 1 : 0;
}`,ig=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${ng}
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
}`,ag=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${ng}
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
}`,og=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${$h}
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
}`,sg=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uA;
uniform isampler2D uB;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * ${Lh};
  int m = 0;
  for (int j = 0; j < ${Lh}; j++) {
    for (int i = 0; i < ${Lh}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y && texelFetch(uA, q, 0) != texelFetch(uB, q, 0)) m = 1;
    }
  }
  o = m;
}`,cg=`#version 300 es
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
}`,lg=`#version 300 es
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
}`,ug=`#version 300 es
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
}`,dg=`#version 300 es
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
}`;function fg(e){let t=new Float32Array([e]);if(t[0]>e){let e=new Uint32Array(t.buffer);t[0]>0?--e[0]:t[0]<0?e[0]+=1:t[0]=-14e-46}return t[0]}var pg=`#version 300 es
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
}`,mg=`#version 300 es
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
}`,hg=`#version 300 es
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
}`;function gg(e){return{strokeOverlap:e.strokeOverlap===`stack`?`stack`:`exclusive`,strokeOverTrim:e.strokeOverTrim===!0,strokeOverlapBend:typeof e.strokeOverlapBend==`number`?e.strokeOverlapBend:NaN,strokeOverlapBack:typeof e.strokeOverlapBack==`number`?e.strokeOverlapBack:NaN}}var _g=e=>e.strokeTCut===!0;function vg(e){return{strokeTBack:e.strokeTBack===void 0?2.5:e.strokeTBack,strokeCornerMinSep:e.strokeCornerMinSep===void 0?15:e.strokeCornerMinSep,strokeOverlapBend:typeof e.strokeOverlapBend==`number`?e.strokeOverlapBend:NaN}}var yg=e=>e.strokeOverlap===`stack`||e.strokeOverTrim===!0;function bg(e,t,n,r,i){let a=e.label.length,o=new Float32Array(r.buffer,r.byteOffset,r.length),s=new Int32Array(i).fill(-1);for(let t=0;t<a;t+=1){let n=e.label[t];n>=0&&n<i&&s[n]<0&&(s[n]=t)}let c=Array.from({length:i},(t,n)=>s[n]>=0?[e.dir[2*s[n]],e.dir[2*s[n]+1]]:null),l=n.bands.map(e=>Sp(e.c,c)),u=n.bands.map(e=>e.c.repUnder),d=new Int32Array(a),f=new Int32Array(a),p=new Int32Array(a).fill(-1),m=new Float32Array(2*a),h=Float32Array.from(e.dir),g=Float32Array.from(e.coherence);for(let t=0;t<a;t+=1){let n=r[4*t],i=(n&65535)-1,a=(n>>>16)-1;if(d[t]=i,f[t]=r[4*t+2],a>=0){let{angA:e,delta:n}=l[a],r=e+n*o[4*t+3];p[t]=u[a],m[2*t]=Math.cos(r),m[2*t+1]=Math.sin(r)}i<0||i===e.label[t]||s[i]<0||(h[2*t]=e.dir[2*s[i]],h[2*t+1]=e.dir[2*s[i]+1],g[t]=e.coherence[s[i]])}return{width:e.width,height:e.height,scale:e.scale,label:f,dir:h,coherence:g,strokeCoherence:e.strokeCoherence,strokeDir:e.strokeDir,strokeOf:d,hidden:p,hiddenDir:m,crosses:t.crosses.map(e=>({junction:e.junction,fallback:e.fallback,trim:e.trim,repOver:e.repOver,repUnder:e.repUnder}))}}var xg=[Zh,Qh,og,sg,Uh,cg,lg,ug,dg,pg,mg,hg,rg,ig,ag];function Sg(e){let t=e.gl,n=xg.map(t=>xh(e,hh,t)),r=xh(e,eg,tg),i=t.createFramebuffer();if(n.some(e=>e===null)||!r||!i){for(let e of n)e&&t.deleteProgram(e.program);return r&&t.deleteProgram(r.program),i&&t.deleteFramebuffer(i),null}let[a,o,s,c,l,u,d,f,p,m,h,g,_,v,y]=n;return{inside:a,tangent:o,seed:r,prop:s,diff:c,reduce:l,sumTile:u,sumAll:d,dirK:f,momTile:p,vec:m,blurH:h,blurV:g,cutOver:_,cutFlag:v,cutForbid:y,framebuffer:i}}function Cg(e,t,n){let r=Math.max(0,e.width|0),i=Math.max(0,e.height|0),a=r*i,o=tp(n),s=new Float32Array(2*a);for(let e=0;e<a;e+=1)s[2*e]=o.x,s[2*e+1]=o.y;let c=new Float32Array(2*t);for(let e=0;e<t;e+=1)c[2*e]=o.x,c[2*e+1]=o.y;return{width:r,height:i,scale:e.scale,label:new Int32Array(a).fill(-1),dir:s,coherence:new Float32Array(a),strokeCoherence:new Float32Array(t),strokeDir:c}}function wg(e){let t=typeof e.strokePhaseAngle==`number`&&Number.isFinite(e.strokePhaseAngle)?e.strokePhaseAngle:20;return Math.cos(t*Math.PI/180)}function Tg(e,t,n,r,i){return Up(()=>Bp(Eg(e,t,n,r),i),i)}function*Eg(e,t,n,r){let{width:i,height:a}=e,o=t.length,s=0;for(let e of t)s+=e.x.length;if(i<=0||a<=0||s===0){let t=Cg(e,o,n.angle);if(t.strokeMoments=new Float32Array(7*o),yg(n)){let e=t.label.length;t.strokeOf=new Int32Array(e).fill(-1),t.hidden=new Int32Array(e).fill(-1),t.hiddenDir=new Float32Array(2*e),t.crosses=[]}return _g(n)&&(t.cuts=(r??[]).flatMap((e,t)=>e.kind===`T`?[{junction:t,kind:e.over.length>0?`T`:`corner`,fallback:`section`}]:[])),{ok:!0,field:t}}if(i>mh||a>mh)return{ok:!1,reason:`mask が大きすぎる(${i}×${a})`};try{if($&&($.lost||$.gl.isContextLost())&&($=null),!$){let e=Dh();if(typeof e==`string`)return{ok:!1,reason:e};$=e}let i=$;if(!i.stroke&&(i.stroke=Th(i,()=>Sg(i)),!i.stroke))return{ok:!1,reason:`画の場の shader が作れない`};let a=null;if(yg(n)&&(i.stroke.hidden===void 0&&(i.stroke.hidden=Th(i,()=>wm((e,t)=>xh(i,e??hh,t)))),a=i.stroke.hidden,!a))return{ok:!1,reason:`隠れた層の段の shader が作れない`};let o=yield*Dg(i,i.stroke,e,t,s,n,a,r??[]);return i.gl.isContextLost()?(i.lost=!0,$===i&&($=null),{ok:!1,reason:`画の場の WebGL の context を失った`}):o}catch(e){return{ok:!1,reason:`画の場の計算に失敗した: ${String(e)}`}}}function*Dg(e,t,n,r,i,a,o,s){let{gl:c}=e,{width:l,height:u}=n,d=r.length,f=c.getParameter(c.MAX_TEXTURE_SIZE);if(l>f||u>f)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${f})を越える`};let p=Math.min(Yh,f),m=Math.ceil(i/p);if(m>f||d>f)return{ok:!1,reason:`画の点が多すぎる(${d} 画・${i} 点)`};let h=32,g=Math.min(f,4096);for(;Math.ceil(l/h)*Math.ceil(u/h)>g;)h*=2;let _=Math.ceil(l/h),v=_*Math.ceil(u/h),y=ip(a.strokeReach),b=new Float32Array(p*m*4),x=new Int32Array(p*m*4),S=new Int32Array(p*m*4),C=new Int32Array(p*m*2),w=new Int32Array(d),T=0,E=0;for(let e=0;e<d;e+=1){let t=r[e],n=t.x.length,i=rp(t),{rc2:a}=ap(t,i,y),o=E;w[e]=o;for(let r=0;r<n;r+=1,E+=1){let s=t.r[r];s>T&&(T=s),b[4*E]=t.x[r],b[4*E+1]=t.y[r],b[4*E+2]=s,b[4*E+3]=i[r],x[4*E]=t.x[r],x[4*E+1]=t.y[r],x[4*E+2]=a[r],x[4*E+3]=e,S[4*E]=r,S[4*E+1]=o,S[4*E+2]=n;let c=3*s,l=r;for(;l>0&&Math.abs(i[l-1]-i[r])<=c;)--l;let u=r;for(;u<n-1&&Math.abs(i[u+1]-i[r])<=c;)u+=1;C[2*E]=l,C[2*E+1]=u}}let D=[],O=e=>{if(!e)throw Error(`texture が作れない`);return D.push(e),e},k=null,A=[],j=`画の場の WebGL の context を失った`;c.pixelStorei(c.UNPACK_ALIGNMENT,1);try{let g=O(kh(c,c.R8,l,u,c.RED,c.UNSIGNED_BYTE,Ih(n))),y=O(kh(c,c.RGBA32F,p,m,c.RGBA,c.FLOAT,b)),E=O(kh(c,c.RGBA32I,p,m,c.RGBA_INTEGER,c.INT,x)),D=O(kh(c,c.RGBA32I,p,m,c.RGBA_INTEGER,c.INT,S)),M=O(kh(c,c.RG32I,p,m,c.RG_INTEGER,c.INT,C)),N=O(kh(c,c.R32I,p,m,c.RED_INTEGER,c.INT,null)),P=O(kh(c,c.RGBA32F,p,m,c.RGBA,c.FLOAT,null)),F=O(kh(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),I=O(kh(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),L=O(kh(c,c.RGBA32F,v,d,c.RGBA,c.FLOAT,null)),R=O(kh(c,c.RGBA32F,1,d,c.RGBA,c.FLOAT,null)),z=new Float32Array(2*d);for(let e=0;e<d;e+=1){let t=r[e],i=t.x.length-1>>1;z[2*e]=(t.x[i]+.5)/n.scale,z[2*e+1]=(t.y[i]+.5)/n.scale}let B=O(kh(c,c.RG32F,1,d,c.RG,c.FLOAT,z));c.bindFramebuffer(c.FRAMEBUFFER,t.framebuffer),c.bindVertexArray(e.vao),c.disable(c.BLEND),c.disable(c.DEPTH_TEST),c.disable(c.SCISSOR_TEST);let V=(e,t,n,r=``)=>{c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,e,0);let i=qp(c,e,r);return c.viewport(0,0,t,n),i===c.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${i.toString(16)})`},H=(e,t,n,r)=>{c.activeTexture(c.TEXTURE0+t),c.bindTexture(c.TEXTURE_2D,r),c.uniform1i(e.loc(n),t)},ee=()=>c.drawArrays(c.TRIANGLES,0,3),te=(e,n,i)=>{let a=e.raster,o=new Int32Array(4*n*4),s=(e,t)=>4*(t*n+e),h=0;for(let e of a)h+=e.kind===`T`?e.verts.length/2+e.ends.length:0;let _=Math.min(Yh,f),v=Math.max(1,Math.ceil(h/_));if(v>f)return`切りの表が大きすぎる`;let y=new Int32Array(4*_*v),b=0;a.forEach((e,t)=>{if(o.set([e.kind===`T`?0:1,e.x0,e.y0,e.x1],s(t,0)),e.kind===`T`){let n=e.verts.length/2;o.set([e.y1,e.q,b,n],s(t,1));for(let t=0;t<n;t+=1,b+=1)y[4*b]=e.verts[2*t],y[4*b+1]=e.verts[2*t+1];o.set([b,e.ends.length,0,0],s(t,2));for(let t of e.ends)y[4*b++]=t}else o.set([e.y1,e.q,e.k0,e.k1],s(t,1)),o.set([e.jx,e.jy,e.nx,e.ny],s(t,2)),o.set([w[e.k0],r[e.k0].x.length,w[e.k1],r[e.k1].x.length],s(t,3))});let x=new Int32Array(p*m);Am(r).forEach((e,t)=>x.set(e,w[t]));let S=O(kh(c,c.RGBA32I,n,4,c.RGBA_INTEGER,c.INT,o)),C=O(kh(c,c.RGBA32I,_,v,c.RGBA_INTEGER,c.INT,y)),T=O(kh(c,c.R32I,p,m,c.RED_INTEGER,c.INT,x)),D=O(kh(c,c.R32I,l,u,c.RED_INTEGER,c.INT,null)),k=O(kh(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),A=e=>{c.useProgram(e.program),H(e,0,`uPtI`,E),H(e,1,`uCutH`,S),H(e,2,`uCutL`,C),H(e,3,`uPtR2`,T),H(e,4,`uMask`,g),c.uniform1i(e.loc(`uPW`),p),c.uniform1i(e.loc(`uCutN`),n),c.uniform1i(e.loc(`uLW`),_)},j=V(D,l,u);return j||(A(t.cutOver),ee(),j=V(i,4,d+n),j)||(c.viewport(0,d,1,n),A(t.cutFlag),H(t.cutFlag,5,`uOver`,D),c.uniform1i(t.cutFlag.loc(`uFlagRow`),d),ee(),j=V(k,l,u),j)?j:(A(t.cutForbid),H(t.cutForbid,5,`uFlags`,i),c.uniform1i(t.cutForbid.loc(`uFlagRow`),d),ee(),k)},U=V(N,p,m);if(U||(c.useProgram(t.inside.program),H(t.inside,0,`uPtI`,E),H(t.inside,1,`uPtJ`,D),c.uniform1i(t.inside.loc(`uPW`),p),c.uniform1i(t.inside.loc(`uP`),i),ee(),U=V(P,p,m),U))return{ok:!1,reason:U};c.useProgram(t.tangent.program),H(t.tangent,0,`uPtI`,E),H(t.tangent,1,`uPtF`,y),H(t.tangent,2,`uPtJ`,D),H(t.tangent,3,`uInside`,N),H(t.tangent,4,`uPtW`,M),c.uniform1i(t.tangent.loc(`uPW`),p),c.uniform1i(t.tangent.loc(`uP`),i),ee();let ne=null;if(o||_g(a)){let e=new Float32Array(4*p*m);if(yield Cp(c,0,0,p,m,c.RGBA,c.FLOAT,e),c.isContextLost())return{ok:!1,reason:j};ne=r.map((t,n)=>{let r=t.x.length,i=new Float64Array(r),a=new Float64Array(r),o=-1,s=0;for(let t=0;t<r;t+=1){let r=4*(w[n]+t);i[t]=e[r],a[t]=e[r+1],e[r+2]>.5&&(o<0&&(o=t),s=t+1)}return{tx:i,ty:a,lo:Math.max(0,o),hi:s}})}let re=null,ie=null;_g(a)&&ne&&(re=Mm({mask:n,strokes:r,junctions:s,points:ne},vg(a)));let ae=re?re.raster.length:0;if(d+ae>f)return{ok:!1,reason:`画と切りの節が多すぎる(${d} 画・${ae} 節)`};let oe=O(kh(c,c.RGBA32F,4,d+ae,c.RGBA,c.FLOAT,null));if(re&&ae>0){let e=te(re,ae,oe);if(typeof e==`string`)return{ok:!1,reason:e};ie=e}let se=(e,t)=>{H(e,t,`uForbid`,ie??E),c.uniform1i(e.loc(`uCut`),+!!ie)};if(k=c.createRenderbuffer(),!k)throw Error(`renderbuffer が作れない`);if(c.bindRenderbuffer(c.RENDERBUFFER,k),c.renderbufferStorage(c.RENDERBUFFER,c.DEPTH_COMPONENT32F,l,u),c.bindRenderbuffer(c.RENDERBUFFER,null),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,k),U=V(F,l,u,`depth32f`),U)return c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,null),{ok:!1,reason:U};c.clearBufferiv(c.COLOR,0,new Int32Array([-1,-1,-1,-1])),c.depthMask(!0),c.clearBufferfv(c.DEPTH,0,new Float32Array([1])),c.enable(c.DEPTH_TEST),c.depthFunc(c.LESS),c.useProgram(t.seed.program),H(t.seed,0,`uPtI`,E),H(t.seed,1,`uTan`,P),H(t.seed,2,`uMask`,g),c.uniform1i(t.seed.loc(`uPW`),p),c.uniform2i(t.seed.loc(`uSize`),l,u),c.uniform1f(t.seed.loc(`uK`),d),se(t.seed,3),c.drawArrays(c.POINTS,0,i),c.disable(c.DEPTH_TEST),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,null);let W=function*(e){let n=Math.ceil(l/Lh),r=Math.ceil(u/Lh),i=O(kh(c,c.R32I,n,r,c.RED_INTEGER,c.INT,null)),a=e(i,n,r);if(a)return a;for(;n>1||r>1;){let e=Math.ceil(n/Lh),a=Math.ceil(r/Lh),o=O(kh(c,c.R32I,e,a,c.RED_INTEGER,c.INT,null)),s=V(o,e,a);if(s)return s;c.useProgram(t.reduce.program),H(t.reduce,0,`uSrc`,i),c.uniform2i(t.reduce.loc(`uSize`),n,r),ee(),i=o,n=e,r=a}let o=V(i,1,1);if(o)return o;let s=new Int32Array(4);return yield Cp(c,0,0,1,1,c.RGBA_INTEGER,c.INT,s),c.isContextLost()?j:s[0]},G=F,K=I,ce=()=>V(K,l,u)||(c.useProgram(t.prop.program),H(t.prop,0,`uSrc`,G),H(t.prop,1,`uMask`,g),c.uniform2i(t.prop.loc(`uSize`),l,u),se(t.prop,2),ee(),null),le=Math.ceil(T*1.5)+2,q=0,ue=!0;for(;;){for(let e=0;e<le;e+=1){if(!ue){let e=G;G=K,K=e}if(ue=!1,U=ce(),U)return{ok:!1,reason:U}}q+=le;let e=G,n=K,r=yield*W((r,i,a)=>V(r,i,a)||(c.useProgram(t.diff.program),H(t.diff,0,`uA`,e),H(t.diff,1,`uB`,n),c.uniform2i(t.diff.loc(`uSize`),l,u),ee(),null));if(typeof r==`string`)return{ok:!1,reason:r};if(r===0)break;le=q}let de=K;if(U=V(L,v,d),U||(c.useProgram(t.sumTile.program),H(t.sumTile,0,`uProp`,de),H(t.sumTile,1,`uTan`,P),c.uniform2i(t.sumTile.loc(`uSize`),l,u),c.uniform1i(t.sumTile.loc(`uTile`),h),c.uniform1i(t.sumTile.loc(`uTilesX`),_),c.uniform1i(t.sumTile.loc(`uPW`),p),ee(),U=V(R,1,d),U)||(c.useProgram(t.sumAll.program),H(t.sumAll,0,`uSrc`,L),c.uniform1i(t.sumAll.loc(`uTiles`),v),ee(),U=V(oe,2,d),U))return{ok:!1,reason:U};c.useProgram(t.dirK.program),H(t.dirK,0,`uSum`,R),c.uniform1f(t.dirK.loc(`uFc`),np(a.flowCoherence)),c.uniform1f(t.dirK.loc(`uZero`),fg(Zf)),ee();let fe=null,J=null,pe=de;if(o&&ne){fe=xp({mask:n,graph:{strokes:r,junctions:s},points:ne},gg(a));let e=yield*Dm({gl:c,passes:o,sumAll:t.sumAll,W:l,H:u,K:d,P:i,PW:p,maxTex:f,tile:h,tilesX:_,nTiles:v,starts:w,counts:Int32Array.from(r,e=>e.x.length),maskTex:g,propTex:de,tanTex:P,ptITex:E,tileTex:L,texture:(e,t,n,r,i,a)=>O(kh(c,e,t,n,r,i,a)),target:V,bind:H,changed:(e,n)=>W((r,i,a)=>V(r,i,a)||(c.useProgram(t.diff.program),H(t.diff,0,`uA`,e),H(t.diff,1,`uB`,n),c.uniform2i(t.diff.loc(`uSize`),l,u),ee(),null)),lostReason:j,framebuffer:t.framebuffer,onRelease:e=>A.push(e)},fe);if(typeof e==`string`)return{ok:!1,reason:e};J=e,pe=e.tex}let Y=tp(a.angle),me=wg(a);for(let[e,r]of[[-1,2],[1,3]]){if(U=V(L,v,d),U||(c.useProgram(t.momTile.program),H(t.momTile,0,`uLab`,pe),H(t.momTile,1,`uMask`,g),H(t.momTile,2,`uDirK`,oe),H(t.momTile,3,`uMid`,B),c.uniform1i(t.momTile.loc(`uLabCh`),J?2:1),c.uniform1i(t.momTile.loc(`uK`),d),c.uniform2i(t.momTile.loc(`uSize`),l,u),c.uniform1i(t.momTile.loc(`uTile`),h),c.uniform1i(t.momTile.loc(`uTilesX`),_),c.uniform1f(t.momTile.loc(`uScale`),n.scale),c.uniform1f(t.momTile.loc(`uCosT`),me),c.uniform1f(t.momTile.loc(`uSide`),e),c.uniform2f(t.momTile.loc(`uFb`),Y.x,Y.y),ee(),U=V(oe,4,d),U))return{ok:!1,reason:U};c.viewport(r,0,1,d),c.useProgram(t.sumAll.program),H(t.sumAll,0,`uSrc`,L),c.uniform1i(t.sumAll.loc(`uTiles`),v),ee()}let he=new Float32Array(16*(d+ae));if(yield Cp(c,0,0,4,d+ae,c.RGBA,c.FLOAT,he),c.isContextLost())return{ok:!1,reason:j};if(U=V(pe,l,u),U)return{ok:!1,reason:U};let ge=l*u,_e=new Int32Array(4*ge);if(yield Cp(c,0,0,l,u,c.RGBA_INTEGER,c.INT,_e),c.isContextLost())return{ok:!1,reason:j};let ve=yield Tp(c);if(ve!==c.NO_ERROR)return{ok:!1,reason:`画の場の WebGL の誤り(0x${ve.toString(16)})`};let ye=tp(a.angle),be=new Float32Array(d),X=new Float32Array(2*d);for(let e=0;e<d;e+=1){let t=16*e;if(!Number.isFinite(he[t])||!Number.isFinite(he[t+1])||!Number.isFinite(he[t+2]))return{ok:!1,reason:`画の場に有限でない値がある`};let n=he[t+4];if(!Number.isFinite(n)||!Number.isFinite(he[t+5])||!Number.isFinite(he[t+6]))return{ok:!1,reason:`画の場に有限でない値がある`};be[e]=n,he[t+7]>.5?(X[2*e]=ye.x,X[2*e+1]=ye.y):(X[2*e]=he[t+5],X[2*e+1]=he[t+6])}let xe=new Int32Array(ge),Se=new Float32Array(2*ge),Ce=new Float32Array(ge);for(let e=0;e<ge;e+=1){let t=_e[4*e+1];t>=0&&t<d?(xe[e]=t,Se[2*e]=X[2*t],Se[2*e+1]=X[2*t+1],Ce[e]=be[t]):(xe[e]=-1,Se[2*e]=ye.x,Se[2*e+1]=ye.y)}if(a.strokeSigma!==1/0){let r=yield*Og(c,t,e.vao,l,u,d,xe,de,P,p,Qf(a.strokeSigma,n.scale),O);if(typeof r==`string`)return{ok:!1,reason:r};for(let e=0;e<ge;e+=1){if(xe[e]<0)continue;let t=r[4*e],n=r[4*e+1],i=r[4*e+2];if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(i))return{ok:!1,reason:`画の場に有限でない値がある`};let o=Math.hypot(t,n),s=Math.fround(i>0&&Number.isFinite(o/i)?Math.min(1,o/i):0);if(Ce[e]=s,lp(s,a.flowCoherence))Se[2*e]=ye.x,Se[2*e+1]=ye.y;else{let r=Math.atan2(n,t)/2;Se[2*e]=Math.cos(r),Se[2*e+1]=Math.sin(r)}}}let we=new Float32Array(7*d);for(let e=0;e<d;e+=1){let t=16*e,n=X[2*e],r=X[2*e+1],i=Math.hypot(n,r),a=i>0?-r/i:0,o=i>0?n/i:0,s=z[2*e]*a+z[2*e+1]*o,c=Math.fround(s),l=s-c;we[7*e]=c;for(let[n,r]of[[1,t+8],[4,t+12]]){let t=he[r],i=he[r+1],a=he[r+2];if(!Number.isFinite(t)||!Number.isFinite(i)||!Number.isFinite(a))return{ok:!1,reason:`画の場に有限でない値がある`};we[7*e+n]=t,we[7*e+n+1]=i+t*l,we[7*e+n+2]=a+2*l*i+t*l*l}}let Te={width:l,height:u,scale:n.scale,label:xe,dir:Se,coherence:Ce,strokeCoherence:be,strokeDir:X},Ee={...fe&&J?bg(Te,fe,J,_e,d):Te,strokeMoments:we};if(re){let e=re.cuts.map(e=>({...e}));re.raster.forEach((t,n)=>{he[16*(d+n)]>.5&&(e[t.ci].fallback=`crowded`)}),Ee.cuts=e}if(re&&ne&&a.strokeTCutProbe===!0){let e=new Int32Array(4*ge).fill(-1);if(ie){if(U=V(ie,l,u),U)return{ok:!1,reason:U};if(yield Cp(c,0,0,l,u,c.RGBA_INTEGER,c.INT,e),c.isContextLost())return{ok:!1,reason:j}}Ee.cutForbid=e,Ee.cutPoints=ne.map(e=>({tx:Array.from(e.tx),ty:Array.from(e.ty),lo:e.lo,hi:e.hi}))}return{ok:!0,field:Ee}}finally{if(!c.isContextLost()){c.disable(c.DEPTH_TEST),c.bindFramebuffer(c.FRAMEBUFFER,null),c.bindVertexArray(null);for(let e of D)c.deleteTexture(e);k&&c.deleteRenderbuffer(k);for(let e of A)e()}}}function*Og(e,t,n,r,i,a,o,s,c,l,u,d){let f=$f(u,r,i),p=new Float32Array(f+1);for(let e=0;e<=f;e+=1)p[e]=ep(e,u);let m=new Int32Array(a).fill(r),h=new Int32Array(a).fill(i),g=new Int32Array(a).fill(-1),_=new Int32Array(a).fill(-1);for(let e=0;e<r*i;e+=1){let t=o[e];if(t<0)continue;let n=e%r,i=(e-n)/r;n<m[t]&&(m[t]=n),n>g[t]&&(g[t]=n),i<h[t]&&(h[t]=i),i>_[t]&&(_[t]=i)}let v=d(kh(e,e.R32F,f+1,1,e.RED,e.FLOAT,p)),y=d(kh(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null)),b=d(kh(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null)),x=d(kh(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null));e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.bindVertexArray(n);let S=t=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let n=qp(e,t);return n===e.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${n.toString(16)})`},C=(t,n,r,i)=>{e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,i),e.uniform1i(t.loc(r),n)},w=()=>e.drawArrays(e.TRIANGLES,0,3),T=S(y);if(T||(e.viewport(0,0,r,i),e.useProgram(t.vec.program),C(t.vec,0,`uProp`,s),C(t.vec,1,`uTan`,c),e.uniform1i(t.vec.loc(`uPW`),l),w(),T=S(x),T))return T;e.clearBufferfv(e.COLOR,0,new Float32Array([0,0,0,0]));for(let n=0;n<a;n+=1){let a=m[n],o=g[n],s=h[n],c=_[n];if(o<0)continue;let l=Math.max(0,a-f),u=Math.min(r-1,o+f);if(T=S(b),T||(e.viewport(l,s,u-l+1,c-s+1),e.useProgram(t.blurH.program),C(t.blurH,0,`uVec`,y),C(t.blurH,1,`uWeights`,v),e.uniform1i(t.blurH.loc(`uRadius`),f),e.uniform2i(t.blurH.loc(`uSize`),r,i),e.uniform1f(t.blurH.loc(`uK`),n),w(),T=S(x),T))return T;e.viewport(a,s,o-a+1,c-s+1),e.useProgram(t.blurV.program),C(t.blurV,0,`uVec`,y),C(t.blurV,1,`uH`,b),C(t.blurV,2,`uWeights`,v),e.uniform1i(t.blurV.loc(`uRadius`),f),e.uniform2i(t.blurV.loc(`uRows`),s,c),e.uniform1f(t.blurV.loc(`uK`),n),w()}e.viewport(0,0,r,i);let E=new Float32Array(4*r*i);if(yield Cp(e,0,0,r,i,e.RGBA,e.FLOAT,E),e.isContextLost())return`画の場の WebGL の context を失った`;let D=yield Tp(e);return D===e.NO_ERROR?E:`画の場の WebGL の誤り(0x${D.toString(16)})`}var kg=`
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
`,Ag=[`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${kg}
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
${kg}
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
${kg}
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
}`];function jg(e){let t=e.gl,n=Ag.map(t=>xh(e,hh,t)),r=t.createFramebuffer();if(n.some(e=>e===null)||!r){for(let e of n)e&&t.deleteProgram(e.program);return r&&t.deleteFramebuffer(r),null}let[i,a,o]=n;return{squash:i,sample:a,hull:o,framebuffer:r}}function Mg(e){return Ap(Pg(e))}function Ng(e,t){let n={...e,center:Float64Array.from(e.center),start:Uint32Array.from(e.start)};return Up(()=>Bp(Pg(n),t),t)}function*Pg(e){try{let t=e.count>0?e.start[e.count]:0;if(t===0)return{ok:!0,s:new Float32Array,lift:new Float32Array,layer:new Int32Array(Math.max(0,e.count)),undetermined:0};let{width:n,height:r}=e.candidates;if(!(n>0&&r>0)||n>mh||r>mh)return{ok:!1,reason:`候補の場の大きさが扱えない(${n}×${r})`};if($&&($.lost||$.gl.isContextLost())&&($=null),!$){let e=Dh();if(typeof e==`string`)return{ok:!1,reason:e};$=e}let i=$;if(!i.stack&&(i.stack=Th(i,()=>jg(i)),!i.stack))return{ok:!1,reason:`積みの shader が作れない`};let a=yield*Fg(i,i.stack,e,t);return i.gl.isContextLost()?(i.lost=!0,$===i&&($=null),{ok:!1,reason:`積みの WebGL の context を失った`}):a}catch(e){return{ok:!1,reason:`積みの計算に失敗した: ${String(e)}`}}}function*Fg(e,t,n,r){let{gl:i}=e,a=n.candidates,{width:o,height:s}=a,c=i.getParameter(i.MAX_TEXTURE_SIZE);if(o>c||s>c)return{ok:!1,reason:`候補の場が MAX_TEXTURE_SIZE(${c})を越える`};let l=Fm(n),u=Math.min(Yh,c),d=Math.ceil(r/u),f=l.nbr.length,p=Math.max(1,Math.ceil(f/u));if(d>c||p>c)return{ok:!1,reason:`積みの点が多すぎる(${r} 点・近い点 ${f})`};let m=new Float32Array(u*d*4),h=new Int32Array(u*d*4),g=new Int32Array(u*d*4);for(let e=0;e<n.count;e+=1){let t=n.start[e],r=n.start[e+1]-t,i=l.layer[e];for(let e=t;e<t+r;e+=1){let a=n.center[e*3+2],o=Number.isFinite(a);m[4*e]=n.center[e*3],m[4*e+1]=n.center[e*3+1],m[4*e+2]=o?a:0,m[4*e+3]=+!!o,h[4*e]=l.candPair[e],h[4*e+1]=l.candPx[e],h[4*e+2]=l.candPy[e],h[4*e+3]=i,g[4*e]=t,g[4*e+1]=r,g[4*e+2]=l.nbrStart[e],g[4*e+3]=l.nbrStart[e+1]-l.nbrStart[e]}}let _=new Int32Array(u*p);_.set(l.nbr);let v=[],y=e=>{if(!e)throw Error(`texture が作れない`);return v.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let c=y(kh(i,i.R32I,o,s,i.RED_INTEGER,i.INT,a.pair)),f=y(kh(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,m)),v=y(kh(i,i.RGBA32I,u,d,i.RGBA_INTEGER,i.INT,h)),b=y(kh(i,i.RGBA32I,u,d,i.RGBA_INTEGER,i.INT,g)),x=y(kh(i,i.R32I,u,p,i.RED_INTEGER,i.INT,_)),S=y(kh(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null)),C=y(kh(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null)),w=y(kh(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,t.framebuffer),i.bindVertexArray(e.vao),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST);let T=e=>{i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e,0);let t=qp(i,e);return i.viewport(0,0,u,d),t===i.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${t.toString(16)})`},E=(e,t,n,r)=>{i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,r),i.uniform1i(e.loc(n),t)},D=()=>i.drawArrays(i.TRIANGLES,0,3),O=T(S);if(O)return{ok:!1,reason:O};if(i.useProgram(t.squash.program),E(t.squash,0,`uPtF`,f),E(t.squash,1,`uPtI`,v),E(t.squash,2,`uPair`,c),i.uniform1i(t.squash.loc(`uPW`),u),i.uniform1i(t.squash.loc(`uP`),r),i.uniform2i(t.squash.loc(`uSize`),o,s),i.uniform1f(t.squash.loc(`uScale`),a.scale),i.uniform1f(t.squash.loc(`uTwoR`),Number.isFinite(l.twoR)?l.twoR:0),i.uniform1f(t.squash.loc(`uQ`),l.q),i.uniform1i(t.squash.loc(`uWin`),Lm(l.twoR,a.scale)),D(),Number.isFinite(n.clearance))for(let e=1;e<=l.maxLayer;e+=1){if(O=T(w),O||(i.useProgram(t.sample.program),E(t.sample,0,`uPtF`,f),E(t.sample,1,`uPtI`,v),E(t.sample,2,`uPtJ`,b),E(t.sample,3,`uNbr`,x),E(t.sample,4,`uSL`,S),i.uniform1i(t.sample.loc(`uPW`),u),i.uniform1i(t.sample.loc(`uP`),r),i.uniform1i(t.sample.loc(`uLayer`),e),i.uniform1f(t.sample.loc(`uClear`),n.clearance),D(),O=T(C),O))return{ok:!1,reason:O};i.useProgram(t.hull.program),E(t.hull,0,`uPtI`,v),E(t.hull,1,`uPtJ`,b),E(t.hull,2,`uSL`,S),E(t.hull,3,`uSample`,w),i.uniform1i(t.hull.loc(`uPW`),u),i.uniform1i(t.hull.loc(`uP`),r),i.uniform1i(t.hull.loc(`uLayer`),e),D();let a=S;S=C,C=a}if(O=T(S),O)return{ok:!1,reason:O};let k=new Float32Array(u*d*4);if(yield Cp(i,0,0,u,d,i.RGBA,i.FLOAT,k),i.isContextLost())return{ok:!1,reason:`積みの WebGL の context を失った`};let A=yield Tp(i);if(A!==i.NO_ERROR)return{ok:!1,reason:`積みの WebGL の誤り(0x${A.toString(16)})`};let j=new Float32Array(r),M=new Float32Array(r);for(let e=0;e<r;e+=1){let t=k[4*e],n=k[4*e+1];j[e]=Number.isFinite(t)?t:1,M[e]=Number.isFinite(n)&&n>0?n:0}for(let e=0;e<n.count;e+=1)n.start[e+1]<=n.start[e]||(M[n.start[e]]=0,M[n.start[e+1]-1]=0);return{ok:!0,s:j,lift:M,layer:l.layer,undetermined:l.undetermined}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of v)i.deleteTexture(e)}}}var Ig=null;async function Lg(e){let t=[];try{for(let n of e){if(n.signal?.aborted){n.reject(new Dp);continue}let e=Math.max(0,Math.floor(n.input.width)||0),r=Math.max(0,Math.floor(n.input.height)||0);if(e>mh||r>mh){n.resolve({ok:!1,reason:`raster が大きすぎる(${e}×${r})`});continue}let i=zg();i.ok?t.push({e:n,made:i}):n.resolve({ok:!1,reason:i.reason})}let n=await Vp(t.map(({e,made:t})=>({job:Iu(e.input,e.opts,t.steps),signal:e.signal})));t.forEach(({e,made:t},r)=>{let i=n[r];i.ok?t.lost()?e.resolve({ok:!1,reason:`当てはめの WebGL の context を失った`}):e.resolve(i.value):e.reject(i.error)})}catch(e){for(let{e:n}of t)n.reject(e)}finally{for(let{made:e}of t)e.dispose()}}function Rg(e,t,n){return new Promise((r,i)=>{let a=Ig;if(!a){let e=[];a=e,Ig=e,Up(async()=>{Ig===e&&(Ig=null),await Lg(e)}).catch(t=>{Ig===e&&(Ig=null);for(let n of e)n.reject(t)})}a.push({input:e,opts:t,signal:n,resolve:r,reject:i})})}function zg(){let e;try{if($&&($.lost||$.gl.isContextLost())&&($=null),!$){let e=Dh();if(typeof e==`string`)return{ok:!1,reason:e};$=e}if(e=$,!e.fit){let t=e;if(e.fit=Th(t,()=>Ym(t.gl,e=>xh(t,hh,e))),!e.fit)return{ok:!1,reason:`当てはめの shader が作れない`}}}catch(e){return{ok:!1,reason:`当てはめの WebGL の用意に失敗した: ${String(e)}`}}let t=e,n=t.fit;if(!n)return{ok:!1,reason:`当てはめの shader が無い`};let r;try{r=oh(t.gl,n,t.vao)}catch(e){return{ok:!1,reason:`当てはめの kernels が作れない: ${String(e)}`}}return{ok:!0,kernels:r.kernels,steps:r.steps,dispose:r.dispose,lost:()=>t.gl.isContextLost()?(t.lost=!0,$===t&&($=null),!0):!1,work:r.work}}var Bg=`#version 300 es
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
  ivec2 i = v / ${dh};
  return i.x < uSize.x && i.y < uSize.y && texelFetch(uMask, i, 0).r != 0u;
}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 k = texelFetch(uDirQ, p, 0).xy;
  if (texelFetch(uMask, p, 0).r == 0u || (k.x == 0 && k.y == 0)) { o = vec4(-1.0, 0.0, 0.0, 1.0); return; }
  ivec2 c = p * ${dh} + ${dh/2};
  float sum = 0.0;
  for (int side = 0; side < 2; side++) {
    int sg = side == 0 ? 1 : -1;
    int n = 0;
    for (int m = 0; m < uMaxSteps; m++) {
      if (!inCell(c + sg * k * (n + 1))) break;
      n++;
    }
    sum += float(n) * ${lh.toFixed(2)} + ${(lh/2).toFixed(3)};
  }
  o = vec4(sum, 0.0, 0.0, 1.0);
}`;function Vg(e,t,n){return Up(()=>Bp(Hg(e,t),n),n)}function*Hg(e,t){let{width:n,height:r}=e;if(n<=0||r<=0)return{ok:!0,across:new Float32Array};if(n>mh||r>mh)return{ok:!1,reason:`mask が大きすぎる(${n}×${r})`};if(t.length<2*n*r)return{ok:!1,reason:`向きの場の大きさが mask と合わない`};try{if($&&($.lost||$.gl.isContextLost())&&($=null),!$){let e=Dh();if(typeof e==`string`)return{ok:!1,reason:e};$=e}let n=$;if(!n.across&&(n.across=xh(n,hh,Bg),!n.across))return{ok:!1,reason:`横切る長さの shader が作れない`};let r=yield*Ug(n,n.across,e,t);return n.gl.isContextLost()?(n.lost=!0,$===n&&($=null),{ok:!1,reason:`横切る長さの WebGL の context を失った`}):r}catch(e){return{ok:!1,reason:`横切る長さの計算に失敗した: ${String(e)}`}}}function*Ug(e,t,n,r){let{gl:i}=e,{width:a,height:o}=n,s=i.getParameter(i.MAX_TEXTURE_SIZE);if(a>s||o>s)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${s})を越える`};let c=[],l=e=>{if(!e)throw Error(`texture が作れない`);return c.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let s=a*o,c=new Uint8Array(s);for(let e=0;e<s;e+=1)c[e]=n.data[e]===0?0:1;let u=fh(n,r),d=l(kh(i,i.R8UI,a,o,i.RED_INTEGER,i.UNSIGNED_BYTE,c)),f=l(kh(i,i.RG32I,a,o,i.RG_INTEGER,i.INT,u)),p=l(kh(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,e.framebuffer),i.bindVertexArray(e.vao),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,p,0);let m=qp(i,p);if(m!==i.FRAMEBUFFER_COMPLETE)return{ok:!1,reason:`framebuffer が COMPLETE でない(0x${m.toString(16)})`};i.viewport(0,0,a,o),i.useProgram(t.program),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,d),i.uniform1i(t.loc(`uMask`),0),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,f),i.uniform1i(t.loc(`uDirQ`),1),i.uniform2i(t.loc(`uSize`),a,o),i.uniform1i(t.loc(`uMaxSteps`),uh(a,o)),i.drawArrays(i.TRIANGLES,0,3);let h=new Float32Array(4*s);if(yield Cp(i,0,0,a,o,i.RGBA,i.FLOAT,h),i.isContextLost())return{ok:!1,reason:`横切る長さの WebGL の context を失った`};let g=yield Tp(i);if(g!==i.NO_ERROR)return{ok:!1,reason:`横切る長さの WebGL の誤り(0x${g.toString(16)})`};let _=new Float32Array(s);for(let e=0;e<s;e+=1)_[e]=h[4*e];return{ok:!0,across:_}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of c)i.deleteTexture(e)}}}var Wg=/^[0-9a-f]{5}$/,Gg=/modif/i,Kg=e=>({ok:!1,reason:e}),qg=e=>typeof e==`object`&&!!e&&!Array.isArray(e),Jg=e=>{if(!qg(e))return Kg(`not an object`);if(e.v!==1)return Kg(`v is not 1`);if(typeof e.cp!=`string`||!Wg.test(e.cp))return Kg(`cp is not 5 lowercase hex digits`);if(e.form!==`base`&&e.form!==`Insatsu`)return Kg(`bad form`);if(!Array.isArray(e.s)||e.s.length===0)return Kg(`s is not a non-empty array`);if(e.n!==e.s.length)return Kg(`n does not match s.length`);if(typeof e.license!=`string`)return Kg(`license is not a string`);if(!e.license.includes(`https://creativecommons.org/licenses/by-sa/3.0/`))return Kg(`license lacks the CC BY-SA 3.0 URI`);if(!e.license.includes(`KanjiVG, © Ulrich Apel, http://kanjivg.tagaini.net`))return Kg(`license lacks the KanjiVG attribution`);if(!Gg.test(e.license))return Kg(`license lacks the notice of modification`);let t=[];for(let n=0;n<e.s.length;n++){let r=e.s[n];if(!qg(r))return Kg(`s[${n}] is not an object`);if(typeof r.t!=`string`)return Kg(`s[${n}].t is not a string`);let i=r.c;if(!Array.isArray(i))return Kg(`s[${n}].c is not an array`);if(i.length<8||(i.length-2)%6!=0)return Kg(`s[${n}].c length ${i.length} is not 2+6k (k>=1)`);if(!i.every(e=>typeof e==`number`&&Number.isInteger(e)))return Kg(`s[${n}].c has a non-integer`);t.push({t:r.t,c:[...i]})}return{ok:!0,char:{v:1,cp:e.cp,form:e.form,n:t.length,s:t,license:e.license}}},Yg=e=>{let t=[];for(let[n,r]of e)for(let e=n;e<=r;e++)t.push(e);return t},Xg=`r20260714`,Zg=e=>e>=65024&&e<=65039||e>=917760&&e<=917999,Qg;function $g(e){Qg??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let t=[];for(let{segment:n}of Qg.segment(e)){let e=[...n].map(e=>e.codePointAt(0)).filter(e=>!Zg(e));e.length!==0&&t.push(e.length===1?e[0]:null)}return t}var e_=e=>e.toString(16).padStart(5,`0`),t_=(e,t)=>{try{return Promise.resolve(e(t))}catch(e){return Promise.reject(e)}};async function n_(e,t){try{let n=await t_(e,`${t}index.json`);if(!n.ok)return null;let r=await n.json();if(typeof r!=`object`||!r)return null;let i=r.ranges;if(!Array.isArray(i))return null;for(let e of i)if(!Array.isArray(e)||e.length!==2||!e.every(e=>Number.isSafeInteger(e)))return null;return new Set(Yg(i))}catch{return null}}async function r_(e,t,n){try{let r=await t_(e,`${t}${e_(n)}.json`);if(!r.ok)return`load-failed`;let i=Jg(await r.json());return i.ok&&i.char.cp===e_(n)?i.char:`load-failed`}catch{return`load-failed`}}function i_(e,t=`./kanjivg/`){let n,r=new Map;return async i=>{let a=new Map;try{let o=[...new Set(i)],s=n??=n_(e,t),c=await s;c===null&&n===s&&(n=void 0),await Promise.all(o.map(async n=>{if(c===null){a.set(n,`load-failed`);return}if(!c.has(n)){a.set(n,`no-data`);return}let i=r.get(n);if(!i){let a=r_(e,t,n);i=a,r.set(n,a),a.then(e=>{e===`load-failed`&&r.get(n)===a&&r.delete(n)})}a.set(n,await i)}))}catch{}for(let e of i)a.has(e)||a.set(e,`load-failed`);return a}}var a_=127;function o_(e){return{inside:()=>!1,bounds:{x:0,y:0,w:0,h:0},mask:{width:0,height:0,scale:e,data:new Uint8Array},alphaGrid:{width:0,height:0,scale:e,alpha:new Uint8Array}}}function s_(e,t){let n=e.canvas.width,r=e.canvas.height;if(n===0||r===0)return o_(t);let i=e.getImageData(0,0,n,r).data,a=new Uint8Array(n*r),o=new Uint8Array(n*r),s=n,c=r,l=-1,u=-1;for(let e=0;e<r;e+=1)for(let t=0;t<n;t+=1){let r=e*n+t;o[r]=i[r*4+3],o[r]<=a_||(a[r]=1,s=Math.min(s,t),c=Math.min(c,e),l=Math.max(l,t),u=Math.max(u,e))}let d=(e,a)=>{let o=Math.floor(e*t),s=Math.floor(a*t);return o<0||o>=n||s<0||s>=r?!1:i[(s*n+o)*4+3]>a_},f={width:n,height:r,scale:t,data:a},p={width:n,height:r,scale:t,alpha:o};return l<s||u<c?{inside:d,bounds:{x:0,y:0,w:0,h:0},mask:f,alphaGrid:p}:{inside:d,mask:f,alphaGrid:p,bounds:{x:s/t,y:c/t,w:(l-s+1)/t,h:(u-c+1)/t}}}function c_(){let e=document.createElement(`canvas`),t=document.documentElement?.lang;return t&&(e.lang=t),e}var l_;async function u_(e,t,n,r,i){l_??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let a=e.canvas.width,o=e.canvas.height,s=[],c=``;for(let{segment:l}of l_.segment(t)){await jp();let t=new Uint8Array(a*o),u=e.measureText(c).width;e.save(),e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,a,o),e.restore(),e.fillText(l,n+u,r);let d=e.getImageData(0,0,a,o).data;for(let e=0;e<t.length;e+=1)d[e*4+3]>a_&&(t[e]=1);s.push({text:l,mask:{width:a,height:o,scale:i,data:t}}),c+=l}return s}async function d_(e,t,n,r){await document.fonts.load(t);let i=c_(),a=i.getContext(`2d`,{willReadFrequently:!0});if(!a)throw Error(`2D canvas context is unavailable`);a.font=t,a.textAlign=`left`,a.textBaseline=`alphabetic`;let o=a.measureText(e),s=o.actualBoundingBoxLeft,c=o.actualBoundingBoxAscent,l=s+o.actualBoundingBoxRight,u=c+o.actualBoundingBoxDescent;if(l===0||u===0){let t=o_(n);return r?.glyphs===!0&&(l_??=new Intl.Segmenter(void 0,{granularity:`grapheme`}),t.glyphs=[...l_.segment(e)].map(({segment:e})=>({text:e,mask:{width:0,height:0,scale:n,data:new Uint8Array}}))),t}i.width=Math.ceil(l*n),i.height=Math.ceil(u*n),a.font=t,a.textAlign=`left`,a.textBaseline=`alphabetic`,a.scale(n,n),a.fillText(e,s,c);let d=s_(a,n);return r?.glyphs===!0&&(d.glyphs=await u_(a,e,s,c,n)),d}function f_(e,t,n,r=`machine`){let i=e.length,a=()=>({order:Int32Array.from({length:i},(e,t)=>t),starts:Int32Array.from({length:i+1},(e,t)=>t)});if(i<=1||!Number.isFinite(t)||!Number.isFinite(n)||!(n>0))return a();let o=Math.sin(t),s=Math.cos(t),c=Math.cos(t),l=-Math.sin(t),u=new Float64Array(i),d=1/0;for(let t=0;t<i;t+=1){let{a:n}=e[t];u[t]=o*n.x+s*n.y,u[t]<d&&(d=u[t])}if(!Number.isFinite(d))return a();let f=new Float64Array(i),p=new Float64Array(i),m=new Map,h=new Int32Array(i);for(let t=0;t<i;t+=1){let{a:r,b:i}=e[t],a=c*r.x+l*r.y,o=c*i.x+l*i.y;f[t]=Math.min(a,o),p[t]=Math.max(a,o);let s=Math.round((u[t]-d)/n);h[t]=s;let g=m.get(s);g?g.push(t):m.set(s,[t])}let g=Int32Array.from({length:i},(e,t)=>t),_=e=>{for(;g[e]!==e;)g[e]=g[g[e]],e=g[e];return e},v=Array.from({length:i},()=>[]),y=Array.from({length:i},()=>[]);for(let[e,t]of m){let n=m.get(e+1);if(n){for(let e of t)for(let t of n)if(f[e]<p[t]&&f[t]<p[e]){v[e].push(t),y[t].push(e);let n=_(e),r=_(t);n!==r&&(g[n]=r)}}}let b=new Map,x=[];for(let t=0;t<i;t+=1){let n=_(t),r=b.get(n);r||(r={members:[],x0:1/0,x1:-1/0,y0:1/0},b.set(n,r),x.push(r));let{a:i,b:a}=e[t];r.members.push(t),r.x0=Math.min(r.x0,i.x,a.x),r.x1=Math.max(r.x1,i.x,a.x),r.y0=Math.min(r.y0,i.y,a.y)}let S=x.length,C=Int32Array.from({length:S},(e,t)=>t),w=e=>{for(;C[e]!==e;)C[e]=C[C[e]],e=C[e];return e};for(let e=0;e<S;e+=1)for(let t=e+1;t<S;t+=1){let n=x[e],r=x[t],[i,a]=n.x1-n.x0<=r.x1-r.x0?[n,r]:[r,n],o=(i.x0+i.x1)/2;if(o>=a.x0&&o<=a.x1){let n=w(e),r=w(t);n!==r&&(C[n]=r)}}let T=new Map;for(let e=0;e<S;e+=1){let t=w(e);T.set(t,Math.min(T.get(t)??1/0,x[e].x0))}let E=x.map((e,t)=>({c:e,p:t,g:w(t)}));E.sort((e,t)=>{if(e.g!==t.g){let n=T.get(e.g)-T.get(t.g);return n===0?e.g-t.g:n}return e.c.y0-t.c.y0||e.c.x0-t.c.x0||e.p-t.p});let D=m_(i,v,y),O=new Int32Array(i),k=[0],A=0;for(let{c:e}of E)for(let t of h_(e.members,D,h,v,y))A=p_(t,r,O,A),k.push(A);return{order:O,starts:Int32Array.from(k)}}function p_(e,t,n,r){let i=e.length;if(t===`hand`){let t=Math.floor((i-1)/2);for(let i=t;i>=0;--i)n[r++]=e[i];for(let a=t+1;a<i;a+=1)n[r++]=e[a]}else for(let t of e)n[r++]=t;return r}function m_(e,t,n){let r=new Int32Array(e).fill(-1),i=[],a=e=>n[e].length===1&&t[n[e][0]].length===1;for(let o=0;o<e;o+=1){if(r[o]>=0)continue;let e=o;for(;a(e);)e=n[e][0];let s=i.length,c=[],l=e;for(;r[l]=s,c.push(l),t[l].length===1;){let e=t[l][0];if(n[e].length!==1)break;l=e}i.push(c)}return{of:r,lines:i}}function h_(e,t,n,r,i){let a=[],o=new Set,s=[...new Set(e.map(e=>t.of[e]))],c=(e,n)=>i[e].some(e=>t.of[e]===n)||r[e].some(e=>t.of[e]===n),l=(e,n)=>{let r=t.lines[e];a.push(n===r[0]?r:[...r].reverse()),o.add(e)},u=e=>{let n=t.lines[e];return n.length===1?[n[0]]:[n[0],n[n.length-1]]},d=(e,t)=>{let r=e[0];for(let i of e){let e=Math.abs(n[i]-n[t]),a=Math.abs(n[r]-n[t]);(e<a||e===a&&i<r)&&(r=i)}return r},f=t.of[e[0]];for(l(f,e[0]);o.size<s.length;){let e=a[a.length-1],p=e[e.length-1],m=-1,h=-1;for(let e of t.lines[f])for(let n of[...i[e],...r[e]]){let e=t.of[n];if(e===f||o.has(e))continue;let r=d(u(e).filter(e=>c(e,f)),p);(m<0||r<h)&&(m=e,h=r)}if(m<0)for(let e of s){if(o.has(e))continue;let t=d(u(e),p);if(m<0){m=e,h=t;continue}let r=Math.abs(n[t]-n[p]),i=Math.abs(n[h]-n[p]);(r<i||r===i&&t<h)&&(m=e,h=t)}l(m,h),f=m}return a}var g_=1.5,__=1-1e-9,v_=.5,y_=.05,b_=.02,x_=.1,S_=(e,t,n,r,i,a)=>(n-e)*(a-t)-(r-t)*(i-e);function C_(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?((e-n)*o+(t-r)*s)/c:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(n+l*o),t-(r+l*s))}function w_(e,t){let n=(e,t)=>e.x===t.x&&e.y===t.y;if(n(e.a,t.a)||n(e.a,t.b)||n(e.b,t.a)||n(e.b,t.b))return!1;let r=S_(t.a.x,t.a.y,t.b.x,t.b.y,e.a.x,e.a.y),i=S_(t.a.x,t.a.y,t.b.x,t.b.y,e.b.x,e.b.y),a=S_(e.a.x,e.a.y,e.b.x,e.b.y,t.a.x,t.a.y),o=S_(e.a.x,e.a.y,e.b.x,e.b.y,t.b.x,t.b.y);if((r>0&&i<0||r<0&&i>0)&&(a>0&&o<0||a<0&&o>0))return!0;let s=1e-9,c=(e,t,n,r)=>Math.abs(r)<=s&&Math.min(t.x,n.x)-s<=e.x&&e.x<=Math.max(t.x,n.x)+s&&Math.min(t.y,n.y)-s<=e.y&&e.y<=Math.max(t.y,n.y)+s;return c(e.a,t.a,t.b,r)||c(e.b,t.a,t.b,i)||c(t.a,e.a,e.b,a)||c(t.b,e.a,e.b,o)}function T_(e,t){return w_(e,t)?0:Math.min(C_(e.a.x,e.a.y,t.a.x,t.a.y,t.b.x,t.b.y),C_(e.b.x,e.b.y,t.a.x,t.a.y,t.b.x,t.b.y),C_(t.a.x,t.a.y,e.a.x,e.a.y,e.b.x,e.b.y),C_(t.b.x,t.b.y,e.a.x,e.a.y,e.b.x,e.b.y))}var E_=class{cell;gw;gh;cells;mark=[];stamp=0;constructor(e,t,n){this.cell=e,this.gw=t,this.gh=n,this.cells=Array.from({length:t*n},()=>[])}ix(e){let t=Math.floor(e/this.cell);return t<0?0:t>=this.gw?this.gw-1:t}iy(e){let t=Math.floor(e/this.cell);return t<0?0:t>=this.gh?this.gh-1:t}add(e,t,n,r,i){let a=this.ix(t),o=this.ix(r),s=this.iy(n),c=this.iy(i);for(let t=s;t<=c;t+=1)for(let n=a;n<=o;n+=1)this.cells[t*this.gw+n].push(e)}some(e,t,n,r,i){this.stamp+=1;let a=this.ix(e),o=this.ix(n),s=this.iy(t),c=this.iy(r);for(let e=s;e<=c;e+=1)for(let t=a;t<=o;t+=1)for(let n of this.cells[e*this.gw+t])if(this.mark[n]!==this.stamp&&(this.mark[n]=this.stamp,i(n)))return!0;return!1}};function D_(e,t){let n=e.length,r=new Uint8Array(n);r[0]=1,r[n-1]=1;let i=[[0,n-1]];for(;i.length>0;){let[n,a]=i.pop(),o=-1,s=-1;for(let t=n+1;t<a;t+=1){let r=C_(e[t].x,e[t].y,e[n].x,e[n].y,e[a].x,e[a].y);r>s&&(s=r,o=t)}o>=0&&s>t&&(r[o]=1,i.push([o,a],[n,o]))}let a=[];for(let e=0;e<n;e+=1)r[e]&&a.push(e);return a}var O_=()=>({stitches:[],order:new Int32Array,starts:Int32Array.of(0)});function k_(e,t,n){let{width:r,height:i,scale:a,data:o}=e,s=n.pitch;if(!(s>0)||!Number.isFinite(s)||!(r>0)||!(i>0)||!(a>0)||!Number.isFinite(a))return O_();let c=n.strokes;return c===void 0?F_(e,t,n,e=>o[e]===1,{x0:0,y0:0,x1:r-1,y1:i-1},null,!1,null):M_((n.only?[n.only]:A_(e,n)).map(r=>j_(e,t,n,c,r)),n.strokePhase!==void 0)}function A_(e,t){let{width:n,height:r,data:i}=e,a=t.strokes;if(a===void 0)return[];let o=t.hidden,s=new Map,c=(e,t,n)=>{let r=s.get(e);r===void 0?s.set(e,{x0:t,y0:n,x1:t,y1:n}):(t<r.x0&&(r.x0=t),t>r.x1&&(r.x1=t),r.y1=n)};for(let e=0;e<r;e+=1)for(let t=0;t<n;t+=1){let r=e*n+t;if(i[r]!==1)continue;let s=a[r];if(s>=0&&c(s,t,e),o!==void 0){let n=o[r];n>=0&&n!==s&&c(n,t,e)}}return[...s.keys()].sort((e,t)=>e-t).map(e=>({stroke:e,box:s.get(e)}))}function j_(e,t,n,r,i){let{data:a}=e,o=n.hidden,s=n.hiddenDir,c=n.strokePhase,l=i.stroke,u=i.box,d=o===void 0?e=>a[e]===1&&r[e]===l:e=>a[e]===1&&(r[e]===l||o[e]===l),f=o!==void 0&&s!==void 0?e=>a[e]===1&&o[e]===l:null,p=c&&n.strokeDir?P_(e,t,n,c,n.strokeDir,r,o,l,u):null,m=F_(e,t,n,d,u,f===null?null:{dir:s,at:f},!0,p),h={...m,strokeOf:new Int32Array(m.stitches.length).fill(l)};return c&&(h.stitchKind=m.stitchKind??new Uint8Array(m.stitches.length),h.lattices=p?[p.lattice]:[]),h}function M_(e,t){if(e.length===0)return{...O_(),strokeOf:new Int32Array,...t?{stitchKind:new Uint8Array,lattices:[]}:{}};let n=[],r=[],i=[0],a=[],o=[],s=[];for(let c of e){let e=n.length;for(let e=0;e<c.stitches.length;e+=1)n.push(c.stitches[e]),a.push(c.strokeOf?c.strokeOf[e]:-1);if(t){for(let e=0;e<c.stitches.length;e+=1)o.push(c.stitchKind?c.stitchKind[e]:0);c.lattices&&s.push(...c.lattices)}for(let t=0;t<c.order.length;t+=1)r.push(c.order[t]+e);for(let t=1;t<c.starts.length;t+=1)i.push(c.starts[t]+e)}let c={stitches:n,order:Int32Array.from(r),starts:Int32Array.from(i),strokeOf:Int32Array.from(a)};return t&&(c.stitchKind=Uint8Array.from(o),c.lattices=s),c}var N_=e=>Number.isFinite(e)?e:NaN;function P_(e,t,n,r,i,a,o,s,c){let{width:l,scale:u,data:d}=e;if(2*s+1>=i.length)return null;let f=i[2*s],p=i[2*s+1],m=Math.hypot(f,p);if(!(m>0)||!Number.isFinite(m))return null;let h={x:f/m,y:p/m},g={x:-h.y,y:h.x},_=-1,v=NaN,y=NaN;for(let e=c.y0;e<=c.y1;e+=1)for(let n=c.x0;n<=c.x1;n+=1){let r=e*l+n;if(d[r]!==1)continue;if(o!==void 0&&o[r]===s)return null;if(a[r]!==s)continue;if(n>=t.width||e>=t.height)return null;let i=2*(e*t.width+n),c=t.dir[i],u=t.dir[i+1];if(_<0){_=r,v=c,y=u;let e=Math.hypot(c,u);if(!(e>0)||!Number.isFinite(e)||Math.abs(c/e*g.x+u/e*g.y)>1e-6)return null}else if(!Object.is(c,v)||!Object.is(u,y))return null}if(_<0)return null;let b=n.pitch,x=r.edgeInset,S=r.spread,C=r.moments,w=7*s,T=e=>{if(w+6>=C.length)return null;let t=N_(C[w]),n=w+(e>0?4:1),r=N_(C[n]),i=N_(C[n+1]),a=N_(C[n+2]);if(!(r>0))return null;let o=i/r;if(!(Math.sqrt(Math.max(0,a/r-o*o))<=S*b))return null;let s=t+o-e*.5/u+e*x*b;return Number.isFinite(s)?{N:r,c:s}:null},E=T(1),D=T(-1),O=NaN,k=b;if(E&&D){let e=D.c-E.c;if(e>0){let t=e/Math.ceil(e/b);t>0&&Number.isFinite(t)&&1-t/b<=r.stretch&&(O=E.c,k=t)}}if(!Number.isFinite(O)&&(E||D)&&(O=(E&&D?E.N>=D.N?E:D:E??D).c),!Number.isFinite(O)){let e=_%l,t=(_-e)/l;O=(e+.5)/u*g.x+(t+.5)/u*g.y}return{lattice:{stroke:s,nx:g.x,ny:g.y,c0:O,pitch:k},d:h,phase:r}}function F_(e,t,n,r,i,a,o,s){let{width:c,height:l,scale:u}=e,d=n.pitch,f=s?s.lattice.pitch:d,p=n.style??`machine`,m=n.step>0&&Number.isFinite(n.step)?n.step:.5,h=n.tol>0?n.tol:0,g=n.stop*d>0?n.stop*d:0,_=n.turn,v=n.split>=0?n.split*d:n.split<0?0:1/0,y=Number.isFinite(n.angle)?{x:Math.cos(n.angle),y:-Math.sin(n.angle)}:{x:1,y:0},b=(e,t)=>{let n=Math.floor(e*u),i=Math.floor(t*u);return n>=0&&n<c&&i>=0&&i<l&&r(i*c+n)},x=s?s.d:null,S=(e,n,i)=>{if(x!==null)return x;let s=Math.floor(e*u),d=Math.floor(n*u);if(o&&!(s>=0&&s<c&&d>=0&&d<l&&s<t.width&&d<t.height&&r(d*c+s)))return i;if(s>=0&&s<t.width&&d>=0&&d<t.height){let e=2*(d*t.width+s),n=a!==null&&s<c&&d<l&&a.at(d*c+s)?a.dir:t.dir,r=n[e],i=n[e+1],o=Math.hypot(r,i);if(o>0&&Number.isFinite(o))return{x:r/o,y:i/o}}return y},C=(e,t)=>e.x*t.x+e.y*t.y<0?{x:-e.x,y:-e.y}:e,w=c/u,T=l/u,E=f,D=Math.max(1,Math.min(4096,Math.ceil(w/E)+1)),O=Math.max(1,Math.min(4096,Math.ceil(T/E)+1)),k=new E_(Math.max(E,w/D,T/O),D,O),A=[],j=[],M=[],N=+!!s,P=e=>{let t=A.length;return A.push(e),j.push(-1),M.push(N),k.add(t,Math.min(e.a.x,e.b.x),Math.min(e.a.y,e.b.y),Math.max(e.a.x,e.b.x),Math.max(e.a.y,e.b.y)),t},F=(e,t,n)=>k.some(e-n,t-n,e+n,t+n,r=>{let{a:i,b:a}=A[r];return C_(e,t,i.x,i.y,a.x,a.y)<n}),I=(e,t)=>{let n=Math.hypot(t.x-e.x,t.y-e.y);if(!(n>0))return!1;let r=Math.ceil(n/m);for(let n=1;n<r;n+=1){let i=n/r;if(!b(e.x+(t.x-e.x)*i,e.y+(t.y-e.y)*i))return!1}let i={a:e,b:t},a=1e-9;return!k.some(Math.min(e.x,t.x)-a,Math.min(e.y,t.y)-a,Math.max(e.x,t.x)+a,Math.max(e.y,t.y)+a,e=>w_(i,A[e]))},L=Math.ceil(4*(w+T)/m)+16,R=Math.PI/2*g+2*m,z=new E_(k.cell,D,O),B=[],V=[],H=[],ee=(e,t)=>{let n=V.length;V.push(e),H.push(t);let r=Math.min(D-1,Math.max(0,Math.floor(e.x/z.cell))),i=Math.min(O-1,Math.max(0,Math.floor(e.y/z.cell)));z.cells[i*D+r].push(n),B.push(i*D+r)},te=()=>{for(let e of B)z.cells[e].length=0;B.length=0,V.length=0,H.length=0},U=(e,t)=>z.some(e.x-g,e.y-g,e.x+g,e.y+g,n=>{if(Math.abs(H[n]-t)<=R)return!1;let r=V[n];return Math.hypot(r.x-e.x,r.y-e.y)<g}),ne=(e,t,n)=>{let r={x:n*t.x,y:n*t.y},i=[],a=e,o=r;for(let e=0;e<L;e+=1){let t=C(S(a.x,a.y,o),o),s=a.x+.5*m*t.x,c=a.y+.5*m*t.y,l=C(S(s,c,t),t),u=Math.max(-1,Math.min(1,l.x*r.x+l.y*r.y));if(Math.acos(u)>_)break;let d={x:a.x+m*l.x,y:a.y+m*l.y};if(!b(d.x,d.y)){let e=0,t=1;for(let n=0;n<64&&(t-e)*m>h;n+=1){let n=(e+t)/2;b(a.x+m*l.x*n,a.y+m*l.y*n)?e=n:t=n}e>0&&i.push({x:a.x+m*l.x*e,y:a.y+m*l.y*e});break}let f=n*(e+1)*m;if(g>0&&(F(d.x,d.y,g)||U(d,f)))break;i.push(d),ee(d,f),a=d,o=l}return i},re=[],ie=(e,t)=>{let n=A[e],r=g_*f;return k.some(Math.min(n.a.x,n.b.x)-r,Math.min(n.a.y,n.b.y)-r,Math.max(n.a.x,n.b.x)+r,Math.max(n.a.y,n.b.y)+r,i=>i!==e&&j[i]===t&&T_(n,A[i])<=r)},ae=(e,t)=>{let n=re.length-1,r=e;t||n<0?n=-1:ie(e[0],n)||(ie(e[e.length-1],n)?r=[...e].reverse():n=-1),n<0&&(re.push([]),n=re.length-1);for(let e of r)j[e]=n,re[n].push(e)},oe=(e,t)=>{let r=S(e.x,e.y,y);ee(e,0);let i=ne(e,r,1),a=ne(e,r,-1);te();let o=[...a.reverse(),e,...i];if(o.length<2)return[];let s=o.length,c,l=I(o[0],o[s-1]);if(l)c=[[0,s-1]];else if(Number.isFinite(v)){let e=D_(o,v);c=e.slice(1).map((t,n)=>[e[n],t])}else c=[];let u=[],d=[],f=t,p=()=>{d.length!==0&&(ae(d,f),f=!1,d=[])};for(let[e,t]of c){let r=o[e],i=o[t];if(Math.hypot(i.x-r.x,i.y-r.y)<n.minLen||!(l||I(r,i))){p();continue}let a=P({a:r,b:i});u.push(a),d.push(a)}return p(),u};function*se(e,t,n){let r=(e.length-1)/2,i=[...e.keys()].sort((e,t)=>Math.abs(e-r)-Math.abs(t-r)||e-t);for(let r of i){let{a:i,b:a}=A[e[r]],o=Math.hypot(a.x-i.x,a.y-i.y),s=-(a.y-i.y)/o,c=(a.x-i.x)/o,l=n?s*n.x+c*n.y<0?-1:1:t;s*=l,c*=l;let u=Math.max(m,o/64),d=Math.floor(o/2/u);for(let e=0;e<=2*d;e+=1){let t=.5+(e%2==1?1:-1)*Math.ceil(e/2)*u/o,n={x:i.x+(a.x-i.x)*t,y:i.y+(a.y-i.y)*t};yield{c:K({x:n.x+f*s,y:n.y+f*c}),base:n}}}}let W=e=>b(e.x,e.y)&&!F(e.x,e.y,f*__),G=s?s.lattice:null,K=e=>{if(G===null)return e;let t=e.x*G.nx+e.y*G.ny,n=G.c0+Math.round((t-G.c0)/G.pitch)*G.pitch-t;return{x:e.x+n*G.nx,y:e.y+n*G.ny}},ce=(e,t,n)=>{let r=e,i=null,a=0,o=n;for(;;){let e=[],n=null;for(let{c:a,base:s}of se(r,t,i))if(W(a)&&(e=oe(a,o),e.length>0)){n={x:a.x-s.x,y:a.y-s.y};break}if(e.length===0)return a;o=!1,a+=e.length,r=e,i=n}};function le(t){let n=t.lattice,a=n.nx,o=n.ny,s=1/0,f=-1/0;for(let e=0;e<A.length;e+=1){if(M[e]!==1)continue;let{a:t,b:n}=A[e],r=t.x*a+t.y*o,i=n.x*a+n.y*o;s=Math.min(s,r,i),f=Math.max(f,r,i)}if(!(f>=s))return;let p=t.phase.tipGap*d,m=t.phase.edgeInset*d,_=t.phase.tipStop*d;if(!(p>=0)||!Number.isFinite(m))return;let v=.5*d,y=Math.min(3*d,w+T),x=(t,n)=>{let r=Math.floor(t*u),i=Math.floor(n*u);return!(r>=0&&r<c&&i>=0&&i<l&&e.data[i*c+r]===1)},S=g;N=3;for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n=(t+.5)/u,i=(e+.5)/u,l=n*a+i*o,d=l>f+v?1:l<s-v?-1:0;if(d===0||F(n,i,p))continue;let C=NaN;for(let e=y_;e<=y;e+=y_){let t=n+d*e*a,r=i+d*e*o;if(!b(t,r)){x(t,r)&&(C=e);break}}if(!Number.isFinite(C))continue;let w=C-y_,T=C;for(let e=0;e<64&&T-w>Math.max(h,1e-9);e+=1){let e=(w+T)/2;b(n+d*e*a,i+d*e*o)?w=e:T=e}let E=!1;for(let e=y_;e<=y;e+=y_){let t=n-d*e*a,r=i-d*e*o;if(!b(t,r))break;if(F(t,r,b_)){E=!0;break}}if(!E)continue;let D=d>0?f:s,O=l+d*T;g=_>0?_:0;for(let e=0;;e+=1){let t=O-d*(m+e*x_);if(!(d*(t-D)>=v))break;let r={x:n+(t-l)*a,y:i+(t-l)*o};if(b(r.x,r.y)&&oe(r,!0).length>0)break}g=S}}let q=s?v_:__;for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n=K({x:(t+.5)/u,y:(e+.5)/u});if(s&&!b(n.x,n.y)||F(n.x,n.y,f*q))continue;let i=oe(n,!0);i.length!==0&&ce(i,-1,ce(i,1,!1)>0)}if(s){N=2;for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n={x:(t+.5)/u,y:(e+.5)/u};F(n.x,n.y,d*__)||oe(n,!0)}s.phase.tipFill&&le(s)}let ue=new Int32Array(A.length),de=[0],fe=0;for(let e of re)fe=p_(e,p,ue,fe),de.push(fe);let J={stitches:A,order:ue,starts:Int32Array.from(de)};return s&&(J.stitchKind=Uint8Array.from(M)),J}function I_(e,t,n,r,i,a,o){let s={x:e*n.x,y:e*n.y},c=-1/0,l=1/0;for(let[e,n,u,d]of[[s.x,t.x,r,a],[s.y,t.y,i,o]]){if(Math.abs(n)<1e-15){if(e<u||e>d)return;continue}let t=(u-e)/n,r=(d-e)/n;c=Math.max(c,Math.min(t,r)),l=Math.min(l,Math.max(t,r))}return l>c?{lo:c,hi:l}:void 0}function L_(e,t){let{bounds:n}=e;if(!(n.w>0)||!(n.h>0))return[];let r=t.angle,i=t.pitch,a=t.phase,o=t.step>0?t.step:.5,s=Math.max(0,t.tol),c={x:Math.cos(r),y:-Math.sin(r)},l={x:Math.sin(r),y:Math.cos(r)},u=n.x,d=n.y,f=u+n.w,p=d+n.h;if(!(i>0)||!Number.isFinite(i))return[];let m=[l.x*u+l.y*d,l.x*f+l.y*d,l.x*u+l.y*p,l.x*f+l.y*p],h=Math.min(...m),g=Math.max(...m),_=Math.ceil((h-a)/i),v=Math.floor((g-a)/i),y=[],b=(e,t)=>({x:e*l.x+t*c.x,y:e*l.y+t*c.y});for(let n=_;n<=v;n++){let r=a+n*i,m=I_(r,c,l,u,d,f,p);if(!m)continue;let h=m.hi-m.lo,g=Math.max(1,Math.ceil(h/o)),_=h/g,v=[],x=m.lo,S=b(r,x),C=e.inside(S.x,S.y),w=C?m.lo:void 0;for(let t=1;t<=g;t++){let n=t===g?m.hi:m.lo+t*_,i=b(r,n),a=e.inside(i.x,i.y);if(a!==C){let t=x,i=n,o=C,c=s>0?2*s:2**-52*Math.max(1,Math.abs(t),Math.abs(i));for(;i-t>c;){let n=(t+i)/2;if(n===t||n===i)break;let a=b(r,n);e.inside(a.x,a.y)===o?t=n:i=n}let l=(t+i)/2;a?w=l:w!==void 0&&(l>w&&v.push({lo:w,hi:l}),w=void 0)}x=n,C=a}w!==void 0&&m.hi>w&&v.push({lo:w,hi:m.hi});let T=[];for(let e of v){let n=T[T.length-1];n&&e.lo-n.hi<t.mergeGap?n.hi=e.hi:T.push({...e})}for(let e of T)e.hi-e.lo<t.minLen||y.push({a:b(r,e.lo),b:b(r,e.hi)})}return y}var R_=32768;function z_(e){return Math.floor(e.points.length/2)}function B_(e,t){let n=[];for(let t=0;t+1<e.length;t+=2){let r=e[t],i=e[t+1],a=n.length;a>=2&&n[a-2]===r&&n[a-1]===i||n.push(r,i)}if(t&&n.length>=4){let e=n.length;n[e-2]===n[0]&&n[e-1]===n[1]&&(n.length-=2)}if(!t||n.length===0)return n;let r=0,i=n.length/2;for(let e=0;e<i;e++){let t=(e+1)%i;r+=n[2*e]*n[2*t+1]-n[2*t]*n[2*e+1]}if(r<0){let e=[];for(let t=i-1;t>=0;t--)e.push(n[2*t],n[2*t+1]);n.splice(0,n.length,...e)}let a=0;for(let e=1;e<i;e++){let t=n[2*e+1],r=n[2*a+1];(t<r||t===r&&n[2*e]<n[2*a])&&(a=e)}if(a===0)return n;let o=[];for(let e=0;e<i;e++){let t=(a+e)%i;o.push(n[2*t],n[2*t+1])}return o}function V_(e){let t=1/0,n=1/0;for(let r=0;r+1<e.length;r+=2)t=Math.min(t,e[r]),n=Math.min(n,e[r+1]);return[t,n,e.length>=2?e[1]:1/0,e.length>=2?e[0]:1/0]}function H_(e,t){for(let n=0;n<e.key.length;n++){let r=e.key[n]-t.key[n];if(r!==0&&!Number.isNaN(r))return r}return e.inputIndex-t.inputIndex}function U_(e,t){let n=e.map((e,t)=>{let n=B_(e.points,e.closed);return{line:{points:n,closed:e.closed},inputIndex:t,hole:e.hole===!0,parent:e.parent,key:V_(n)}});if(t===`document`)return n.map(e=>e.line);let r=n.filter(e=>!e.hole).sort(H_),i=[],a=new Set;for(let e of r){i.push(e.line);let t=n.filter(t=>t.hole&&t.parent===e.inputIndex).sort(H_);for(let e of t)a.add(e.inputIndex),i.push(e.line)}let o=n.filter(e=>e.hole&&!a.has(e.inputIndex)).sort(H_);for(let e of o)i.push(e.line);return i}function W_(e){let t=[],n=[];for(let r=0;r+1<e.points.length;r+=2)t.push(e.points[r]),n.push(e.points[r+1]);e.closed&&t.length>0&&(t.push(t[0]),n.push(n[0]));let r=[0];for(let e=1;e<t.length;e++)r.push(r[e-1]+Math.hypot(t[e]-t[e-1],n[e]-n[e-1]));return{xs:t,ys:n,cumulative:r,length:r[r.length-1]??0}}function G_(e,t,n){if(t<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=e.length){let t=e.xs.length-1;return{x:e.xs[t],y:e.ys[t]}}let r=n.segment;for(;r<e.cumulative.length-1&&e.cumulative[r]<t;)r++;n.segment=r;let i=e.cumulative[r]-e.cumulative[r-1],a=i>0?(t-e.cumulative[r-1])/i:0;return{x:e.xs[r-1]+a*(e.xs[r]-e.xs[r-1]),y:e.ys[r-1]+a*(e.ys[r]-e.ys[r-1])}}function K_(e,t,n=e.length){let r=0,i=n;for(;r<i;){let n=r+Math.floor((i-r)/2);e[n]<t?r=n+1:i=n}return r}function q_(e,t,n=e.length){let r=0,i=n;for(;r<i;){let n=r+Math.floor((i-r)/2);e[n]<=t?r=n+1:i=n}return r}function J_(e,t){if(t<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=e.length){let t=e.xs.length-1;return{x:e.xs[t],y:e.ys[t]}}let n=Math.max(1,K_(e.cumulative,t)),r=e.cumulative[n]-e.cumulative[n-1],i=r>0?(t-e.cumulative[n-1])/r:0;return{x:e.xs[n-1]+i*(e.xs[n]-e.xs[n-1]),y:e.ys[n-1]+i*(e.ys[n]-e.ys[n-1])}}function Y_(e,t,n,r){let i=z_(e),a={x:t.xs[n],y:t.ys[n]},o,s;if(r===0){let r=e.closed?(n-1+i)%i:n-1,a=e.closed?(n+1)%i:n+1;o={x:t.xs[r],y:t.ys[r]},s={x:t.xs[a],y:t.ys[a]}}else if(e.closed){let e=e=>(e%t.length+t.length)%t.length,i=t.cumulative[n];o=J_(t,e(i-r)),s=J_(t,e(i+r))}else{let e=t.cumulative[n];o=J_(t,Math.max(0,e-r)),s=J_(t,Math.min(t.length,e+r))}let c=a.x-o.x,l=a.y-o.y,u=s.x-a.x,d=s.y-a.y;return c===0&&l===0||u===0&&d===0?0:Math.atan2(Math.abs(c*d-l*u),c*u+l*d)*180/Math.PI}function X_(e,t,n){if(Number.isNaN(t)||t>=180)return[];let r=W_(e),i=z_(e),a=Number.isNaN(n)||n<0?0:n,o=+!e.closed,s=e.closed?i:Math.max(1,i-1),c=[];for(let n=o;n<s;n++){let i=Y_(e,r,n,a);i>t&&c.push({vertex:n,angle:i})}c.sort((e,t)=>t.angle-e.angle||e.vertex-t.vertex);let l=new Int32Array(i+1),u=e=>{for(let t=e+1;t<l.length;t+=t&-t)l[t]++},d=e=>{let t=0;for(let n=e;n>0;n-=n&-n)t+=l[n];return t},f=(e,t)=>e<t&&d(t)>d(e),p=r.cumulative,m=[];for(let t of c){let n=p[t.vertex],o=f(q_(p,n-a,i),K_(p,n+a,i));if(!o&&e.closed){let e=r.length-a,t=K_(p,n-e,i),s=q_(p,n+e,i);o=f(0,t)||f(s,i)}o||(m.push(t.vertex),u(t.vertex))}return m.sort((e,t)=>e-t)}function Z_(e,t,n,r,i,a){if(a.left<=0){a.capped=!0;return}--a.left;let o=G_(t,r,n),s=G_(t,i,n);(s.x!==o.x||s.y!==o.y)&&[o.x,o.y,s.x,s.y].every(Number.isFinite)&&e.push({a:o,b:s})}function Q_(e,t,n,r){let i=z_(e),a=[t.xs[n]],o=[t.ys[n]],s=n;do s=e.closed?(s+1)%i:s+1,a.push(t.xs[s]),o.push(t.ys[s]);while(s!==r);let c=[0];for(let e=1;e<a.length;e++)c.push(c[e-1]+Math.hypot(a[e]-a[e-1],o[e]-o[e-1]));return{xs:a,ys:o,cumulative:c,length:c[c.length-1]??0}}function $_(e){let t=e.length;for(let n=0;n<e.xs.length;n+=1)t=Math.max(t,Math.abs(e.xs[n]),Math.abs(e.ys[n]));return Number.isFinite(t)?t*2**-40:0}function ev(e,t,n,r,i,a){if(!(n>0))return;let o={segment:1},s=t.length,c=n<1/0?$_(t):0;n<c&&s>0&&(a.widened=!0);let l=Math.max(n,c);if(l!==1/0||r!==1/0){if(l===1/0){if(!i)Z_(e,t,o,0,s,a);else if(r===0)for(let n=0;n<3&&!a.capped;n++)Z_(e,t,o,n*s/3,n===2?s:(n+1)*s/3,a)}else if(r===1/0)i||Z_(e,t,o,0,s,a);else if(i){let n=Math.max(r===0?3:1,Math.round(s/(l+r)));for(let i=0;i<n&&!a.capped;i++){let c=i*s/n;Z_(e,t,o,c,r===0?i===n-1?s:(i+1)*s/n:c+l*s/(n*(l+r)),a)}}else{let n=Math.max(1,Math.round((s+r)/(l+r)));if(r===0)for(let r=0;r<n&&!a.capped;r++)Z_(e,t,o,r*s/n,r===n-1?s:(r+1)*s/n,a);else{let i=s/(n*l+(n-1)*r);for(let c=0;c<n&&!a.capped;c++){let u=c===0?0:c*(l+r)*i;Z_(e,t,o,u,c===n-1?s:u+l*i,a)}}}}}function tv(e,t,n,r,i){let a=[],o=[0],s=Number.isNaN(n)||n<0?0:n,c=Number.isNaN(r)||r<0?0:r,l={left:R_,capped:!1,widened:!1};for(let n of e){if(l.capped)break;let e=W_(n),r=e.length,u=a.length;if(i!==void 0&&r>0&&r>=c&&t>0){let r=X_(n,i.threshold,i.window);if(n.closed&&r.length===0)ev(a,e,t,s,!0,l);else if(n.closed&&r.length===1){let i=r[0];ev(a,Q_(n,e,i,i),t,s,!0,l)}else{let i=n.closed?[...r,r[0]]:[0,...r,z_(n)-1];for(let r=0;r+1<i.length;r++)ev(a,Q_(n,e,i[r],i[r+1]),t,s,!1,l)}}else r>0&&r>=c&&t>0&&ev(a,e,t,s,n.closed,l);a.length>u&&o.push(a.length)}let u={stitches:a,order:Array.from({length:a.length},(e,t)=>t),starts:o};return l.capped&&(u.capped=!0),l.widened&&(u.widened=!0),u}var nv=127.5;function rv(e){try{return iv(e)}catch{return[]}}function iv(e){let t=e.width,n=e.height,r=e.scale,i=e.alpha;if(!Number.isSafeInteger(t)||!Number.isSafeInteger(n)||t<=0||n<=0||!Number.isFinite(r)||r<=0||!(i instanceof Uint8Array)||i.length!==t*n)return[];let a=(e,r)=>e<0||r<0||e>=t||r>=n?0:i[r*t+e],o=t+1,s=o*(n+2),c=t+2,l=s+c*(n+1),u=new Int32Array(l),d=new Float64Array(l),f=new Float64Array(l);u.fill(-1);let p=(e,t)=>(t+1)*o+e+1,m=(e,t)=>s+(t+1)*c+e+1,h=(e,t,n,i,a)=>{let o=(nv-i)/(a-i);d[e]=(t+o+.5)/r,f[e]=(n+.5)/r},g=(e,t,n,i,a)=>{let o=(nv-i)/(a-i);d[e]=(t+.5)/r,f[e]=(n+o+.5)/r};for(let e=-1;e<n;e+=1)for(let n=-1;n<t;n+=1){let t=a(n,e),r=a(n+1,e),i=a(n+1,e+1),o=a(n,e+1),s=(t>=128?8:0)|(r>=128?4:0)|(i>=128?2:0)|o>=128;if(s===0||s===15)continue;let c=p(n,e),l=m(n+1,e),d=p(n,e+1),f=m(n,e);t>=128!=r>=128&&h(c,n,e,t,r),r>=128!=i>=128&&g(l,n+1,e,r,i),o>=128!=i>=128&&h(d,n,e+1,o,i),t>=128!=o>=128&&g(f,n,e,t,o);let _=(e,t)=>{u[e]=t};switch(s){case 1:_(f,d);break;case 2:_(d,l);break;case 3:_(f,l);break;case 4:_(l,c);break;case 5:t+r+i+o>=510?(_(f,c),_(l,d)):(_(f,d),_(l,c));break;case 6:_(d,c);break;case 7:_(f,c);break;case 8:_(c,f);break;case 9:_(c,d);break;case 10:t+r+i+o>=510?(_(c,l),_(d,f)):(_(c,f),_(d,l));break;case 11:_(c,l);break;case 12:_(l,f);break;case 13:_(l,d);break;case 14:_(d,f)}}let _=new Uint8Array(l),v=[];for(let e=0;e<l;e+=1){if(u[e]<0||_[e]!==0)continue;let t=[],n=e;for(;n>=0&&_[n]===0;)_[n]=1,t.push(n),n=u[n];if(n!==e||t.length<3)continue;let r=new Float64Array(t.length*2),i=0;for(let e=0;e<t.length;e+=1){let n=t[e],a=t[(e+1)%t.length];r[e*2]=d[n],r[e*2+1]=f[n],i+=d[n]*f[a]-d[a]*f[n]}let a=i/2;a!==0&&Number.isFinite(a)&&v.push({points:r,closed:!0,hole:a<0,parent:-1,area:a})}for(let e=0;e<v.length;e+=1){let t=v[e];if(!t.hole)continue;let n=t.points[0],r=t.points[1],i=-1;for(let e=0;e<v.length;e+=1){let t=v[e];!t.hole&&av(t.points,n,r)&&(i<0||Math.abs(t.area)<Math.abs(v[i].area))&&(i=e)}t.parent=i}return v.map(({points:e,closed:t,hole:n,parent:r})=>({points:e,closed:t,hole:n,parent:r}))}function av(e,t,n){let r=!1,i=e.length/2;for(let a=0,o=i-1;a<i;o=a,a+=1){let i=e[a*2],s=e[a*2+1],c=e[o*2],l=e[o*2+1];s>n!=l>n&&t<(c-i)*(n-s)/(l-s)+i&&(r=!r)}return r}var ov=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];function sv(e,t){let n=Math.max(0,Math.floor(e.width)||0),r=Math.max(0,Math.floor(e.height)||0),i=n*r,a=e.r,o=e.skeleton;if(i===0)return{strokes:[],junctions:[]};let s=new Uint8Array(i),c=[];for(let e=0;e<i;e+=1)o[e]!==0&&a[e]>0&&(s[e]=1,c.push(e));if(c.length===0)return{strokes:[],junctions:[]};let l=(e,t)=>e>=0&&t>=0&&e<n&&t<r&&s[t*n+e]===1,u=new Map;for(let e of c){let t=e%n,r=(e-t)/n,i=[];for(let[e,a]of ov)l(t+a,r+e)&&(e===0||a===0||!l(t,r+e)&&!l(t+a,r))&&i.push((r+e)*n+t+a);u.set(e,i)}let d=e=>u.get(e).length,f=new Map,p=[];for(let e of c){if(d(e)===2||f.has(e))continue;let t=p.length,n=[],r=[e];for(f.set(e,t);r.length;){let e=r.pop();if(n.push(e),d(e)>=3)for(let n of u.get(e))d(n)>=3&&!f.has(n)&&(f.set(n,t),r.push(n))}p.push(n)}let m=[],h=new Uint8Array(i),g=new Set;for(let e=0;e<p.length;e+=1)for(let t of p[e])for(let n of u.get(t)){if(f.get(n)===e||g.has(`${t},${n}`))continue;let r=[t,n],i=t,a=n,o=!0;for(;!f.has(a);){let e=u.get(a).filter(e=>e!==i);if(e.length===0){o=!1;break}i=a,a=e[0],r.push(a)}if(g.add(`${t},${n}`),g.add(`${r[r.length-1]},${r[r.length-2]}`),o){for(let e of r)h[e]=1;m.push({a:e,b:f.get(a),path:r})}}let _=e=>{let t=0;for(let r=0;r+1<e.length;r+=1){let i=e[r]%n,a=e[r+1]%n,o=(e[r]-i)/n,s=(e[r+1]-a)/n;t+=Math.hypot(a-i,s-o)}return t},v=p.map(e=>{let t=0;for(let n of e)a[n]>t&&(t=a[n]);return t}),y=m.map(e=>_(e.path)),b=m.map(()=>!0),x=Array(p.length).fill(0);for(let e of m)x[e.a]+=1,x[e.b]+=1;let S=t.strokePrune;for(;;){let e=-1,t=1/0;for(let n=0;n<m.length;n+=1){let r=m[n];if(!b[n]||r.a===r.b)continue;let i=y[n];for(let[a,o]of[[r.a,r.b],[r.b,r.a]])x[a]===1&&x[o]>=3&&i<S*v[o]&&(e<0||i<t)&&(e=n,t=i)}if(e<0)break;b[e]=!1,--x[m[e].a],--x[m[e].b]}let C=p.map((e,t)=>t),w=e=>{for(;C[e]!==e;)C[e]=C[C[e]],e=C[e];return e},T=t.strokeMerge;for(let e=0;e<m.length;e+=1){let t=m[e];!b[e]||t.a===t.b||x[t.a]<3||x[t.b]<3||y[e]<T*(v[t.a]+v[t.b])&&(b[e]=!1,--x[t.a],--x[t.b],C[w(t.a)]=w(t.b))}let E=[];for(let e=0;e<m.length;e+=1)b[e]&&E.push({a:w(m[e].a),b:w(m[e].b),path:m[e].path});let D=new Map,O=new Map;for(let e=0;e<p.length;e+=1){let t=w(e);D.set(t,Math.max(D.get(t)??0,v[e]));let n=O.get(t)??[];for(let t of p[e])n.push(t);O.set(t,n)}let k=new Map;E.forEach((e,t)=>{k.has(e.a)||k.set(e.a,[]),k.get(e.a).push([t,0]),k.has(e.b)||k.set(e.b,[]),k.get(e.b).push([t,1])});let A=t.strokeReach,j=t.strokeJoin,M=(e,t)=>{let r=e[0]%n,i=(e[0]-r)/n,a=0,o=1;for(;o<e.length;o+=1){let r=e[o-1]%n,i=e[o]%n;if(a+=Math.hypot(i-r,(e[o]-i)/n-(e[o-1]-r)/n),a>=A*t)break}o>=e.length&&(o=e.length-1);let s=e[o]%n,c=s-r,l=(e[o]-s)/n-i,u=Math.hypot(c,l);return u>0?[c/u,l/u]:[0,0]},N=(e,t)=>t===0?E[e].path:E[e].path.slice().reverse(),P=(e,t)=>e*2+t,F=new Map,I=new Set,L=new Map;for(let[e,n]of k){if(n.length<2)continue;let r=D.get(e)??0,i=n.map(([e,t])=>M(N(e,t),r)),a=[];for(let e=0;e<n.length;e+=1)for(let t=e+1;t<n.length;t+=1){if(n[e][0]===n[t][0])continue;let r=i[e][0]*i[t][0]+i[e][1]*i[t][1],o=Math.acos(Math.max(-1,Math.min(1,-r)))*180/Math.PI;a.push([o,e,t])}a.sort((e,t)=>e[0]-t[0]||e[1]-t[1]||e[2]-t[2]);let o=new Set,s=[];for(let e of a){let[t,n,r]=e;t<j&&!o.has(n)&&!o.has(r)&&(o.add(n),o.add(r),s.push(e))}if(s.length>=2){I.add(e);let r=t.strokeOver?s[s.length-1]:s[0];if(s.length===2){let[,t,i]=s[0]===r?s[1]:s[0];L.set(e,{arms:[P(n[t][0],n[t][1]),P(n[i][0],n[i][1])],many:!1})}else L.set(e,{arms:null,many:!0});s=[r]}for(let[,e,t]of s)F.set(P(n[e][0],n[e][1]),n[t]),F.set(P(n[t][0],n[t][1]),n[e])}let R=(e,t)=>t===0?E[e].a:E[e].b,z=(e,t)=>{let n=R(e,t);return(k.get(n)?.length??0)<2?`tip`:I.has(n)?`cross`:`joint`},B=[],V=new Uint8Array(E.length),H=(e,t)=>{if(e.length===0){for(let n of t)e.push(n);return}let r=e[e.length-1],i=0;if(t[0]===r)i=1;else if(!cv(r,t[0],n))for(let n of ee(r,t[0]))e.push(n);for(let n=i;n<t.length;n+=1)e.push(t[n])},ee=(e,t)=>{let r=e%n,i=(e-r)/n,o=t%n,c=(t-o)/n,l=Math.max(Math.abs(o-r),Math.abs(c-i)),u=[],d=!0;for(let e=1;e<l;e+=1){let t=Math.round(r+(o-r)*e/l),s=Math.round(i+(c-i)*e/l)*n+t;a[s]>0||(d=!1),u.push(s)}return d?u:te(e,t,e=>a[e]>0)??te(e,t,e=>s[e]===1)??u},te=(e,t,i)=>{let a=new Map;a.set(e,-1);let o=[e];for(let e=0;e<o.length;e+=1){let s=o[e];if(s===t)break;let c=s%n,l=(s-c)/n;for(let[e,t]of ov){let u=c+t,d=l+e;if(u<0||d<0||u>=n||d>=r)continue;let f=d*n+u;!a.has(f)&&i(f)&&(a.set(f,s),o.push(f))}}if(!a.has(t))return null;let s=[];for(let n=a.get(t);n!==e&&n!==-1;n=a.get(n))s.push(n);return s.reverse()};for(let e=0;e<E.length;e+=1){if(V[e])continue;let t=e,n=0,r=!1;for(let i=0;i<=E.length;i+=1){let i=F.get(P(t,n));if(!i)break;if(i[0]===e){r=!0;break}t=i[0],n=1-i[1]}r&&(t=e,n=0);let i=[],a=[],o=[],s=[],c=r?`closed`:z(t,n);!r&&c!==`tip`&&(a.push([R(t,n),0]),s.push([P(t,n),0]));let l=`closed`;for(;;){V[t]=1,H(i,N(t,n));let e=1-n,r=F.get(P(t,e));if(!r){l=z(t,e),l!==`tip`&&(a.push([R(t,e),1]),s.push([P(t,e),1]));break}if(o.push(R(t,e)),V[r[0]]){H(i,[i[0]]);break}t=r[0],n=r[1]}B.push({seq:i,ends:[c,r?`closed`:l],endAt:a,passes:o,endKey:s})}let U=new Uint8Array(i);for(let e of c){if(h[e]||f.has(e)||U[e])continue;let t=[e];U[e]=1;let n=e,r=u.get(e)[0];for(;r!==void 0&&r!==e&&!U[r];){U[r]=1,t.push(r);let e=u.get(r).filter(e=>e!==n);n=r,r=e[0]}B.push({seq:t,ends:[`closed`,`closed`],endAt:[],passes:[],endKey:[]})}let ne=[];for(let e of B){let t=lv(e.seq,n),r=e.ends;if(t.length<2)continue;r[0]===`closed`&&!cv(t[0],t[t.length-1],n)&&(r=[`tip`,`tip`]);let i=e.endAt,a=e.endKey;if(r[0]!==`closed`){let e=t[0],o=t[t.length-1],s=e%n,c=o%n;c+(o-c)/n<s+(e-s)/n&&(t=t.slice().reverse(),r=[r[1],r[0]],i=i.map(([e,t])=>[e,1-t]),a=a.map(([e,t])=>[e,1-t]))}ne.push({seq:t,ends:r,endAt:i,passes:e.passes,endKey:a})}let re=t.strokeRow,ie=e=>{let t=1/0,r=1/0;for(let i of e){let e=i%n,a=(i-e)/n;a<t&&(t=a),e<r&&(r=e)}return[re>0?Math.floor(t/re):t,r]},ae=ne.map(e=>ie(e.seq)),oe=[],se=new Map,W=e=>{let t=se.get(e);return t||(t={cls:e,over:[],ending:[]},se.set(e,t)),t};ne.forEach((e,t)=>{for(let[n]of e.endAt)W(n).ending.push(t)}),ne.forEach((e,t)=>{for(let n of e.passes){let e=se.get(n);e&&!e.over.includes(t)&&e.over.push(t)}});for(let e of[...se.keys()].sort((e,t)=>e-t)){let t=se.get(e);t.ending.length>0&&oe.push(t)}let G=e=>I.has(e.cls)&&e.over.length===1?`X`:`T`,K=ne.length,ce=uv(K,ae,oe.filter(e=>G(e)===`X`)),le=Array(K);ce.forEach((e,t)=>{le[e]=t});let q=ce.map(e=>{let t=ne[e],r=t.seq.length,i=new Int32Array(r),o=new Int32Array(r),s=new Float32Array(r);for(let e=0;e<r;e+=1){let r=t.seq[e];i[e]=r%n,o[e]=(r-i[e])/n,s[e]=a[r]}return{x:i,y:o,r:s,ends:[t.ends[0],t.ends[1]]}}),ue=new Map;return ne.forEach((e,t)=>{for(let[n,r]of e.endKey)ue.set(n,[t,r])}),{strokes:q,junctions:oe.map(e=>{let t=O.get(e.cls)??[],r=0,i=0;for(let e of t){let t=e%n;r+=t,i+=(e-t)/n}let a=G(e),o=(a===`T`&&e.over.length>1?e.over.slice(0,1):e.over).map(e=>le[e]),s=[],c=!1,l=!1,u=a===`X`?L.get(e.cls):void 0;if(u){l=u.many;let e=u.arms?ue.get(u.arms[0]):void 0,t=u.arms?ue.get(u.arms[1]):void 0;e&&t&&(s=[[le[e[0]],e[1]],[le[t[0]],t[1]]],c=s[0][0]===o[0]||s[1][0]===o[0]||s[0][0]===s[1][0])}return{x:t.length?r/t.length:0,y:t.length?i/t.length:0,kind:a,over:o,ending:e.ending.map(e=>le[e]),under:s,underSelf:c,underMany:l}})}}function cv(e,t,n){let r=e%n,i=t%n;return Math.max(Math.abs(r-i),Math.abs((e-r)/n-(t-i)/n))===1}function lv(e,t){let n=e.slice();for(;;){if(n.length<2)return n;let e=n[n.length-1];if(n.indexOf(e)<n.length-1)n.pop();else break}for(;;){if(n.length<2)return n;if(n.lastIndexOf(n[0])>0)n.shift();else break}for(let t=0;t<e.length+2;t+=1){let e=new Map,t=null;for(let r=0;r<n.length;r+=1){let i=e.get(n[r]);if(i!==void 0){t=[i,r];break}e.set(n[r],r)}if(!t)break;n=n.slice(0,t[0]+1).concat(n.slice(t[1]+1))}for(let r=0;r<e.length+2;r+=1){let e=new Map,r=null;for(let i=0;i+1<n.length;i+=1){let a=n[i]%t,o=(n[i]-a)/t,s=n[i+1]%t,c=(n[i+1]-s)/t,l=s-a,u=c-o;if(Math.abs(l)!==1||Math.abs(u)!==1)continue;let d=l===u?0:1,f=`${Math.min(a,s)},${Math.min(o,c)}`,p=e.get(`${f},${1-d}`);if(p!==void 0){r=[p,i];break}e.set(`${f},${d}`,i)}if(!r)break;n=n.slice(0,r[0]+1).concat(n.slice(r[1]+1))}return n}function uv(e,t,n){let r=r=>{let i=Array.from({length:e},()=>[]),a=Array(e).fill(0);for(let e of n){let t=e.over[0];for(let n of new Set(e.ending))n!==t&&(i[n].push(t),a[t]+=1)}let o=(e,n)=>t[e][0]===t[n][0]?t[e][1]===t[n][1]?r[e]<r[n]:t[e][1]<t[n][1]:t[e][0]<t[n][0],s=[];for(let t=0;t<e;t+=1)a[t]===0&&s.push(t);let c=[];for(;s.length;){let e=0;for(let t=1;t<s.length;t+=1)o(s[t],s[e])&&(e=t);let t=s.splice(e,1)[0];c.push(t);for(let e of i[t])--a[e],a[e]===0&&s.push(e)}return c.length===e?c:null},i=Array.from({length:e},(e,t)=>t).sort((e,n)=>t[e][0]-t[n][0]||t[e][1]-t[n][1]||e-n),a=Array(e);i.forEach((e,t)=>{a[e]=t});let o=r(a);if(!o)return i;for(let t=0;t<8;t+=1){let t=Array(e);o.forEach((e,n)=>{t[e]=n});let n=r(t);if(!n)return i;if(n.every((e,t)=>e===o[t]))break;a=t,o=n}return o}var dv=2;function fv(e){if(e.line)return[];let t=e.stroke;if(t){let e=[`skeleton`,`stroke`];return(t.overlap===`stack`||t.trim)&&e.push(`hidden`),t.runLen>0&&e.push(`across`),t.source===`kanjivg`&&e.push(`fit`),t.overlap===`stack`&&e.push(`stack`),e}return e.flow?[`flow`]:[]}var pv=Object.keys(Eu),mv=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.sigma,t.sigma)&&Object.is(e.epsilon,t.epsilon)&&Object.is(e.stop,t.stop)&&Object.is(e.turn,t.turn)&&Object.is(e.split,t.split),hv=e=>typeof e==`number`&&Number.isFinite(e)&&e>0?e:200,gv=e=>typeof e==`number`&&e>0?e:0,_v=(e,t)=>{if(e===t)return!0;if(e===null||t===null||!Object.is(e.width,t.width)||!Object.is(e.height,t.height)||e.lines.length!==t.lines.length)return!1;for(let n=0;n<e.lines.length;n+=1){let r=e.lines[n],i=t.lines[n];if(r!==i){if(r.closed!==i.closed||r.ops!==i.ops||r.pts.length!==i.pts.length)return!1;for(let e=0;e<r.pts.length;e+=1)if(!Object.is(r.pts[e],i.pts[e]))return!1}}return!0},vv=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.size,t.size)&&Object.is(e.flatten,t.flatten)&&Object.is(e.closeGap,t.closeGap)&&_v(e.q,t.q),yv=(e,t)=>e===void 0||t===void 0?e===t:e.source===t.source&&vv(e.svg,t.svg)&&Object.is(e.stitch,t.stitch)&&Object.is(e.gap,t.gap)&&Object.is(e.minLength,t.minLength)&&e.place===t.place&&(e.place===`even`||Object.is(e.cornerAngle,t.cornerAngle)&&Object.is(e.cornerWindow,t.cornerWindow)),bv=(e,t)=>e===void 0||t===void 0?e===t:pv.every(n=>Object.is(e[n],t[n]));function xv(e){let t={...Eu};for(let n of pv){let r=e[n];typeof r==`number`&&!Number.isNaN(r)&&(t[n]=r)}return t}var Sv=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.prune,t.prune)&&Object.is(e.merge,t.merge)&&Object.is(e.join,t.join)&&Object.is(e.reach,t.reach)&&e.over===t.over&&Object.is(e.row,t.row)&&Object.is(e.sigma,t.sigma)&&Object.is(e.epsilon,t.epsilon)&&Object.is(e.stop,t.stop)&&Object.is(e.turn,t.turn)&&Object.is(e.split,t.split)&&e.overlap===t.overlap&&e.trim===t.trim&&Object.is(e.bend,t.bend)&&Object.is(e.back,t.back)&&e.phase===t.phase&&Object.is(e.phaseAngle,t.phaseAngle)&&Object.is(e.edgeInset,t.edgeInset)&&Object.is(e.spread,t.spread)&&Object.is(e.stretch,t.stretch)&&e.tipFill===t.tipFill&&Object.is(e.tipGap,t.tipGap)&&Object.is(e.tipStop,t.tipStop)&&e.tCut===t.tCut&&Object.is(e.tBack,t.tBack)&&Object.is(e.cornerMinSep,t.cornerMinSep)&&Object.is(e.runLen,t.runLen)&&e.source===t.source&&e.dataVersion===t.dataVersion&&bv(e.fit,t.fit),Cv=(e,t)=>e.text===t.text&&e.font===t.font&&yv(e.line,t.line)&&e.options.angle===t.options.angle&&e.options.pitch===t.options.pitch&&e.options.phase===t.options.phase&&e.options.step===t.options.step&&e.options.tol===t.options.tol&&e.options.mergeGap===t.options.mergeGap&&e.options.minLen===t.options.minLen&&mv(e.flow,t.flow)&&Sv(e.stroke,t.stroke),wv=e=>({text:e.text,font:e.font,options:{angle:e.stitchLayout===`line`?0:e.angle,pitch:e.stitchLayout===`line`?0:e.pitch,phase:0,step:e.stitchLayout===`line`?0:Math.min(e.step,1/dv),tol:.05,mergeGap:e.stitchLayout===`line`?0:e.mergeGap,minLen:e.stitchLayout===`line`?0:e.minLen},...e.stitchLayout===`line`?{line:{...e.lineSource===`svg`?{source:`svg`,svg:{q:e.lineSvg??null,size:hv(e.lineSvgSize),flatten:e.lineFlatten??NaN,closeGap:gv(e.lineCloseGap)}}:{source:`text`},stitch:e.lineStitch,gap:e.lineGap,minLength:e.lineMinLength,...e.linePlace===`corner`?{place:`corner`,cornerAngle:e.lineCornerAngle,cornerWindow:e.lineCornerWindow}:{place:`even`}}}:{},...e.stitchLayout===`flow`?{flow:{sigma:e.flowSigma,epsilon:e.flowCoherence,stop:e.flowStop,turn:e.flowTurn,split:e.flowSplit}}:{},...e.stitchLayout===`stroke`?{stroke:{prune:e.strokePrune,merge:e.strokeMerge,join:e.strokeJoin,reach:e.strokeReach,over:e.strokeOver===`on`,row:e.strokeRow,sigma:e.strokeSigma,epsilon:e.flowCoherence,stop:e.flowStop,turn:e.flowTurn,split:e.flowSplit,overlap:e.strokeOverlap===`stack`?`stack`:`exclusive`,trim:e.strokeOverTrim!==`off`,bend:e.strokeOverlapBend,back:e.strokeOverlapBack,phase:e.strokePhase!==`off`,phaseAngle:e.strokePhaseAngle,edgeInset:e.strokeEdgeInset,spread:e.strokePhaseSpread,stretch:e.strokePhaseStretch,tipFill:e.strokeTipFill!==`off`,tipGap:e.strokeTipGap,tipStop:e.strokeTipStop,tCut:e.strokeTCut===`on`,tBack:e.strokeTBack,cornerMinSep:e.strokeCornerMinSep,runLen:e.strokeRunLen,...e.strokeSource===`kanjivg`?{source:`kanjivg`,dataVersion:e.strokeDataVersion,fit:xv(e)}:{source:`outline`}}}:{}}),Tv=e=>e.stitchStyle===`hand`?`hand`:`machine`,Ev=e=>e.map(({a:e,b:t})=>({a:{...e},b:{...t}}));function Dv(e,t){return L_(e,t).filter(({a:e,b:t})=>Math.hypot(t.x-e.x,t.y-e.y)>0)}function Ov(e,t,n,r,i,a,o,s,c){return k_(n,r,Av(e,t,i,a,o,s,c))}async function kv(e,t,n,r,i,a,o,s,c,l){let u=Av(e,t,i,a,o,s,c),d=u.pitch>0&&Number.isFinite(u.pitch)&&n.width>0&&n.height>0&&n.scale>0&&Number.isFinite(n.scale);if(!a||!d)return k_(n,r,u);let f=A_(n,u),p=[];for(let e of f)await jp(),kp(l),p.push(k_(n,r,{...u,only:e}));return M_(p,u.strokePhase!==void 0)}function Av(e,t,n,r,i,a,o){return{angle:e.options.angle,pitch:e.options.pitch,step:e.options.step,tol:e.options.tol,minLen:e.options.minLen,stop:t.stop,turn:t.turn,split:t.split,style:n,...r?{strokes:r}:{},...r&&i?{hidden:i.hidden,hiddenDir:i.hiddenDir}:{},...r&&a?{strokeDir:a}:{},...r&&a&&o?{strokePhase:o}:{}}}function jv(e,t){if(e.phase&&e.overlap!==`stack`&&e.sigma===1/0&&t.strokeMoments&&t.strokeDir)return{moments:t.strokeMoments,edgeInset:e.edgeInset,spread:e.spread,stretch:e.stretch,tipFill:e.tipFill,tipGap:e.tipGap,tipStop:e.tipStop}}async function Mv(e,t,n,r,i){if(!r)return{ok:!1,reason:`向きの場を計算できない`};let a=e.mask;if(!a)return{ok:!1,reason:`字の mask が無い`};try{let e=await r(a,{sigma:n.sigma,epsilon:n.epsilon,angle:t.options.angle},i);return e.ok?{ok:!0,mask:a,field:e.field}:{ok:!1,reason:e.reason}}catch(e){if(Op(e))throw e;return{ok:!1,reason:`向きの場の計算に失敗した: ${String(e)}`}}}var Nv=e=>`向きの場を作れないので平行で敷いた(${e||`理由は不明`})`,Pv=e=>({strokePrune:e.prune,strokeMerge:e.merge,strokeJoin:e.join,strokeReach:e.reach,strokeOver:e.over,strokeRow:e.row*dv}),Fv=(e,t)=>({strokeReach:t.reach,strokeSigma:t.sigma,flowCoherence:t.epsilon,angle:e.options.angle,strokeOverlap:t.overlap,strokeOverTrim:t.trim,strokeOverlapBend:t.bend,strokeOverlapBack:t.back,strokePhaseAngle:t.phaseAngle,strokeTCut:t.tCut,strokeTBack:t.tBack,strokeCornerMinSep:t.cornerMinSep});async function Iv(e,t,n,r,i){if(!r)return{ok:!1,reason:`画の場を計算できない`};let a=e.mask;if(!a)return{ok:!1,reason:`字の mask が無い`};try{let e=await r.skeleton(a,i);if(kp(i),!e.ok)return{ok:!1,reason:e.reason};let{width:o,height:s,skeleton:c,d2:l}=e.field,u=new Float32Array(l.length);for(let e=0;e<u.length;e+=1)u[e]=Math.sqrt(l[e]);let d=sv({width:o,height:s,skeleton:c,r:u},Pv(n));if(d.strokes.length===0)return{ok:!1,reason:`画が 0 本`};let f=await r.field(a,d.strokes,Fv(t,n),d.junctions,i);return kp(i),f.ok?{ok:!0,mask:a,field:f.field,strokes:f.field.label,graph:d.strokes}:{ok:!1,reason:f.reason}}catch(e){if(Op(e))throw e;return{ok:!1,reason:`画の場の計算に失敗した: ${String(e)}`}}}var Lv=e=>`画に分けられないので平行で敷いた(${e||`理由は不明`})`,Rv=/^\s+$/u,zv;function Bv(e){zv??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let t=[];for(let{segment:n}of zv.segment(e)){let e=$g(n);if(e.length===0)t.push({cp:null,blank:!0});else{let n=e[0];t.push({cp:n,blank:n!==null&&Rv.test(String.fromCodePoint(n))})}}return t}async function Vv(e,t){let n=[...new Set(e.filter(e=>!e.blank&&e.cp!==null).map(e=>e.cp))],r;if(t&&n.length>0)try{r=await t(n)}catch{r=void 0}return e.map(e=>{if(e.blank)return null;if(e.cp===null)return{reason:`noData`};let t=r?.get(e.cp);return t===`no-data`?{reason:`noData`}:t===void 0||t===`load-failed`?{reason:`loadFailed`}:{char:t}})}var Hv=e=>{let t={};for(let n of e)n!==void 0&&(t[n]=(t[n]??0)+1);return t};function Uv(e,t,n){let r=new Uint8Array(t*n),i=new Map,a=[];for(let o=0;o<t*n;o+=1){let s=e[o];if(!(s<0||r[o]))for(i.set(s,(i.get(s)??0)+1),r[o]=1,a.push(o);a.length;){let i=a.pop(),o=i%t,c=(i-o)/t;for(let i=-1;i<=1;i+=1){let l=c+i;if(!(l<0||l>=n))for(let n=-1;n<=1;n+=1){let i=o+n;if(i<0||i>=t)continue;let c=l*t+i;e[c]===s&&!r[c]&&(r[c]=1,a.push(c))}}}}return i}var Wv=(e,t)=>cp(e,t).reduce((t,n,r)=>t+e[r].x.length-(n.hi-n.lo),0),Gv=(e,t)=>({...e,over:e.over.map(e=>e+t),ending:e.ending.map(e=>e+t),under:e.under.map(([e,n])=>[e+t,n])}),Kv=16,qv=(e,t,n)=>t===0&&n===0?e:{strokes:e.strokes.map(e=>({x:Int32Array.from(e.x,e=>e+t),y:Int32Array.from(e.y,e=>e+n),r:e.r,ends:e.ends})),junctions:e.junctions.map(e=>({...e,x:e.x+t,y:e.y+n}))},Jv=(e,t)=>t(),Yv=e=>e?(t,n)=>e.measure(t,n):Jv,Xv=e=>(t,n)=>e?e.measureAsync(t,n):n();function Zv(e,t){return t.place===`corner`?tv(e,t.stitch,t.gap,t.minLength,{threshold:t.cornerAngle,window:t.cornerWindow}):tv(e,t.stitch,t.gap,t.minLength)}var Qv=`縫い目の数が上限 ${R_} を越えたので、先の線を縫わない`,$v=`縫い目の長さが座標の細かさより短いので、表せる最短の長さで縫う`;function ey(e){return[...e.widened?[$v]:[],...e.capped?[Qv]:[]]}function ty(e,t,n=Jv){let r=t.q;if(!r)return{ok:!1,note:`SVG が無いので、字の輪郭で縫う`};let i=r.height>0?t.size/r.height:t.size/r.width;if(r.lines.length===0||!Number.isFinite(i)||!(i>0))return{ok:!1,note:`SVG に縫える線が無いので、字の輪郭で縫う`};if(!Number.isFinite(r.width*i)||!Number.isFinite(r.height*i))return{ok:!1,note:`SVG の線が大きすぎて表せないので、字の輪郭で縫う`};let a=n(`source`,()=>{let e=Ld(r,i,t.flatten);return e.lines.every(e=>e.points.every(Number.isFinite))?{flattened:e,lines:U_(e.lines.map(e=>{let n=e.points.length/2;return e.closed||!(t.closeGap>0)||n<3?e:Math.hypot(e.points[2*n-2]-e.points[0],e.points[2*n-1]-e.points[1])<=t.closeGap?{points:e.points,closed:!0}:e}),`document`)}:null});if(a===null)return{ok:!1,note:`SVG の線が大きすぎて表せないので、字の輪郭で縫う`};let{flattened:o,lines:s}=a,c=n(`place`,()=>Zv(s,e));if(c.stitches.length===0)return{ok:!1,note:`SVG の線から縫い目ができないので、字の輪郭で縫う`};let l=[...o.note===null?[]:[o.note],...ey(c)];return{ok:!0,built:{stitches:c.stitches,bounds:{x:0,y:0,w:r.width*i,h:r.height*i},line:{order:Int32Array.from(c.order),starts:Int32Array.from(c.starts)},printLines:s,...l.length>0?{lineSvgNote:l.join(`。`)}:{}}}}async function ny(e,t,n){let r=t.flow??t.stroke;if(e.line||!e.flow||!r||e.flow.sections[n])return;let i=e.flow,{hidden:a,hiddenDir:o,strokeDir:s,strokePhase:c}=i,l=await kv(t,r,i.mask,i.field,n,i.strokes,a&&o?{hidden:a,hiddenDir:o}:void 0,s,c);if(i.sections[n])return;let{order:u,starts:d}=i.run?ch(l,i.run):l;i.sections[n]={order:u,starts:d}}function ry(e,t,n,r){let i={build:t,stitches:Ev(e.stitches),bounds:{...e.bounds}};e.fallback!==void 0&&(i.fallback=e.fallback),e.lineSourceFallback!==void 0&&(i.lineSourceFallback=e.lineSourceFallback),e.lineSvgNote!==void 0&&(i.lineSvgNote=e.lineSvgNote),e.lineStitchNote!==void 0&&(i.lineStitchNote=e.lineStitchNote),e.printLines&&(i.printLines=e.printLines),e.line&&(i.flow={order:Int32Array.from(e.line.order),starts:Int32Array.from(e.line.starts)});let a=n.flow??n.stroke;if(!e.line&&e.flow&&a){let t=e.flow.sections[r];if(!t){let{hidden:i,hiddenDir:o,strokeDir:s,strokePhase:c}=e.flow,l=Ov(n,a,e.flow.mask,e.flow.field,r,e.flow.strokes,i&&o?{hidden:i,hiddenDir:o}:void 0,s,c),{order:u,starts:d}=e.flow.run?ch(l,e.flow.run):l;t={order:u,starts:d},e.flow.sections[r]=t}i.flow={order:Int32Array.from(t.order),starts:Int32Array.from(t.starts)}}if(e.stack){let t=e.stack;i.stack={strokeOf:Int32Array.from(t.strokeOf),over:Int32Array.from(t.over),under:Int32Array.from(t.under),width:t.width,height:t.height,scale:t.scale,pair:Int32Array.from(t.pair)}}return e.crossFallbacks&&(i.crossFallbacks={...e.crossFallbacks}),e.dataFallbacks&&(i.dataFallbacks={...e.dataFallbacks}),e.dataGlyphs&&(i.dataGlyphs=e.dataGlyphs.map(e=>({...e,strokes:[e.strokes[0],e.strokes[1]]}))),e.dataObs&&(i.dataObs={...e.dataObs}),i}async function iy(e,t,n,r){if(n?.across)try{let i=await n.across(e,t,r);if(kp(r),i.ok&&i.across.length===e.width*e.height)return i.across}catch(e){if(Op(e))throw e}return ph(e,t)}async function ay(e,t,n,r,i,a,o,s,c){let l=a.label,u=a.hidden&&a.hiddenDir?{hidden:a.hidden,hiddenDir:a.hiddenDir}:void 0,d=jv(t,a),f=await kv(e,t,i,a,n,l,u,a.strokeDir,d,c),p=sh(i,o,f.stitches,t.runLen,t.runLen>0?await iy(i,a.dir,s,c):[]),m=p.runs.length>0||p.remove.some(e=>e===1),h=m?ch(f,p):f,g={stitches:h.stitches,bounds:r,flow:{mask:i,field:a,strokes:l,sections:{[n]:{order:h.order,starts:h.starts}},...u??{},...a.strokeDir?{strokeDir:a.strokeDir}:{},...d?{strokePhase:d}:{},...m?{run:p}:{}}};if(t.overlap===`stack`&&a.hidden&&a.crosses){g.stack=Nm({width:a.width,height:a.height,label:a.label,hidden:a.hidden,crosses:a.crosses},i.scale,h.strokeOf??new Int32Array(h.stitches.length).fill(-1));let e={};for(let t of a.crosses)t.fallback!==null&&(e[t.fallback]=(e[t.fallback]??0)+1);g.crossFallbacks=e}return g}async function oy(e,t,n,r,i,a,o){let s={...e.bounds},c=Bv(t.text),l=await Vv(c,a),u=e.mask,d=e.glyphs;if(!(u&&d&&d.length===c.length&&d.every(e=>e.mask.width===u.width&&e.mask.height===u.height&&e.mask.data.length===u.data.length))||!i||!u){let a=Hv(l.map(e=>e===null?void 0:`char`in e?`fitFailed`:e.reason)),c=await Iv(e,t,n,i,o);return c.ok?{...await ay(t,n,r,s,c.mask,c.field,c.graph,i,o),dataFallbacks:a}:{stitches:Dv(e,t.options),bounds:s,fallback:Lv(c.reason),dataFallbacks:a}}let f=u.width,p=u.height,m=f*p,h=i.fit??Pu,g={...n.fit??Eu},_=new Uint8Array(m);for(let e of d){await jp(),kp(o);let t=e.mask.data;for(let e=0;e<m;e+=1)t[e]&&(_[e]=1)}let v=0;for(let e=0;e<m;e+=1)_[e]!==+!!u.data[e]&&(v+=1);let y=[],b=(n,r={})=>({stitches:Dv(e,t.options),bounds:s,fallback:Lv(n),...r}),x=(e,t)=>{let n=0,r=y.map(e=>{let t=e.graph.strokes.length,r={cp:e.cp,source:e.source,strokes:[n,n+t]};return e.reason!==void 0&&(r.reason=e.reason),e.detail!==void 0&&(r.detail=e.detail),n+=t,r});return{dataFallbacks:Hv(y.map(e=>e.reason)),dataGlyphs:r,dataObs:{maskMismatch:v,crossTrim:t,finalSplit:e}}};try{let e=await i.skeleton(u,o);if(kp(o),!e.ok)return b(e.reason,{dataFallbacks:Hv(l.map(e=>e===null?void 0:`char`in e?`fitFailed`:e.reason))});let{skeleton:a,d2:_}=e.field,v=new Float32Array(_.length);for(let e=0;e<v.length;e+=1)v[e]=Math.sqrt(_[e]);let S=Pv(n),C=e=>{let t=new Uint8Array(m);for(let n=0;n<m;n+=1)a[n]&&e[n]&&(t[n]=1);return t},w=e=>sv({width:f,height:p,skeleton:C(e),r:v},S),T=[];for(let e=0;e<c.length;e+=1){let t=c[e],r=l[e];if(r===null)continue;await jp(),kp(o);let i=d[e].mask.data;if(!(`char`in r)){T.push({kind:`plan`,plan:{at:e,cp:t.cp,source:`outline`,reason:r.reason,graph:w(i)}});continue}let s=f,u=p,m=-1,_=-1;for(let e=0;e<p;e+=1){let t=e*f,n=!1;for(let e=0;e<f;e+=1)i[t+e]&&(n=!0,e<s&&(s=e),e>m&&(m=e));n&&(e<u&&(u=e),_=e)}let y=0,b=0,x=f,S=p;m>=0&&(y=Math.max(0,Math.floor((s-Kv)/8)*8),b=Math.max(0,Math.floor((u-Kv)/8)*8),x=Math.min(f,m+1+Kv)-y,S=Math.min(p,_+1+Kv)-b);let C=m<0?{x0:0,y0:0,x1:0,y1:0}:{x0:s-y,y0:u-b,x1:m+1-y,y1:_+1-b},E=new Uint8Array(x*S),D=new Uint8Array(x*S),O=new Float32Array(x*S);for(let e=0;e<S;e+=1){let t=(e+b)*f+y,n=e*x;E.set(i.subarray(t,t+x),n),O.set(v.subarray(t,t+x),n);for(let e=0;e<x;e+=1)a[t+e]&&i[t+e]&&(D[n+e]=1)}let k={width:x,height:S,mask:E,skeleton:D,r:O,char:r.char,box:C,origin:{x:y,y:b},whole:{width:f,height:p}};n.over&&(k.strokeOver=!0);let A;try{A=Promise.resolve(h(k,g,o)).then(e=>({ok:!0,res:e}),e=>({ok:!1,error:e}))}catch(e){A=Promise.resolve({ok:!1,error:e})}T.push({kind:`fit`,at:e,cp:t.cp,gm:i,ox:y,oy:b,got:A})}y=[];let E=null;for(let e of T){if(e.kind===`plan`){y.push(e.plan);continue}let t=await e.got;if(E)continue;let n;if(t.ok)n=t.res;else if(Op(t.error)){E=t.error;continue}else{let e=t.error;n={ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}n.ok?y.push({at:e.at,cp:e.cp,source:`kanjivg`,graph:qv(n.graph,e.ox,e.oy)}):(await jp(),kp(o),y.push({at:e.at,cp:e.cp,source:`outline`,reason:`fitFailed`,detail:n.reason,graph:w(e.gm)}))}if(E)throw E;kp(o);let D=Fv(t,n);for(;;){let e=[],a=[],c=[];for(let t of y){let n=e.length;e.push(...t.graph.strokes);for(let e of t.graph.junctions)a.push(Gv(e,n));c.push([n,e.length])}if(e.length===0)return b(`画が 0 本`,x(0,0));let l=await i.field(u,e,D,a,o);if(kp(o),!l.ok)return b(l.reason,x(0,0));let f=l.field,p=Uv(f.strokeOf??f.label,f.width,f.height),m=0,h=[];if(y.forEach((e,t)=>{if(e.source!==`kanjivg`)return;let n=0;for(let e=c[t][0];e<c[t][1];e+=1)(p.get(e)??0)>=2&&(n+=1);n>0&&(m+=n,h.push(t))}),h.length>0){for(let e of h){await jp(),kp(o);let t=y[e];y[e]={at:t.at,cp:t.cp,source:`outline`,reason:`fieldSplit`,graph:w(d[t.at].mask.data)}}continue}let g=0;for(let[t,r]of c)g+=Wv(e.slice(t,r),n.reach);let _=Wv(e,n.reach)-g;return{...await ay(t,n,r,s,u,f,e,i,o),...x(m,_)}}}catch(e){if(Op(e))throw e;return b(`画の場の計算に失敗した: ${String(e)}`,x(0,0))}}function sy(e,t,n,r,i){let a=0,o=0,s,c,l=[],u=[],d=(t,n)=>{let r=u.findIndex(e=>e.text===t&&e.font===n);if(r>=0){let[e]=u.splice(r,1);return u.push(e),e.promise}o+=1;let i,a=Promise.resolve().then(()=>e(t,n,dv)).then(e=>({contours:rv(e.alphaGrid),bounds:{...e.bounds}})).catch(e=>{let t=u.indexOf(i);throw t>=0&&u.splice(t,1),e});return i={text:t,font:n,promise:a},u.push(i),u.length>4&&u.shift(),a};return{get builds(){return a},get outlineBuilds(){return o},outline:d,async get(o,u){let f=wv(o),p=Tv(o);s=f;let m=Yv(u),h=Xv(u);for(let e of l)Cv(e.key,f)||e.controller.abort();if(c&&Cv(c.key,f)){let e=c;return h(`place`,async()=>(await ny(e.built,e.key,p),ry(e.built,e.build,e.key,p)))}let g=l.find(e=>Cv(e.key,f)&&!e.controller.signal.aborted);if(g){let e=await g.promise;return h(`place`,async()=>(await ny(e,g.key,p),ry(e,g.build,g.key,p)))}a+=1;let _=a,v=new AbortController,y=v.signal,b=(async()=>{let a=f.line;if(a){let e;if(a.svg){let t=ty(a,a.svg,m);if(t.ok)return t.built;e=t.note}let{contours:t,bounds:n}=await h(`source`,()=>d(f.text,f.font)),r=m(`source`,()=>U_(t,`outline`)),i=m(`place`,()=>Zv(r,a));return{stitches:i.stitches,bounds:{...n},line:{order:Int32Array.from(i.order),starts:Int32Array.from(i.starts)},...e===void 0?{}:{lineSourceFallback:e},...ey(i).length>0?{lineStitchNote:ey(i).join(`。`)}:{}}}let o=fv(f);i&&o.length>0&&await i(o),kp(o.length>0?y:void 0);let s=f.stroke;if(s&&s.source===`kanjivg`){let t=await h(`source`,()=>e(f.text,f.font,dv,{glyphs:!0}));return h(`place`,()=>oy(t,f,s,p,n,r,y))}let c=await h(`source`,()=>e(f.text,f.font,dv));if(s)return h(`place`,async()=>{let e={...c.bounds},t=await Iv(c,f,s,n,y);return t.ok?ay(f,s,p,e,t.mask,t.field,t.graph,n,y):{stitches:Dv(c,f.options),bounds:e,fallback:Lv(t.reason)}});let l=f.flow;return l?h(`place`,async()=>{let e={...c.bounds},n=await Mv(c,f,l,t,y);if(!n.ok)return{stitches:Dv(c,f.options),bounds:e,fallback:Nv(n.reason)};let r=Ov(f,l,n.mask,n.field,p);return{stitches:r.stitches,bounds:e,flow:{mask:n.mask,field:n.field,sections:{[p]:{order:r.order,starts:r.starts}}}}}):m(`place`,()=>({stitches:Dv(c,f.options),bounds:{...c.bounds}}))})(),x={key:f,promise:b,controller:v,build:_};l.push(x);try{let e=await b;return s&&Cv(s,f)&&(c={key:f,built:e,build:_}),h(`place`,async()=>(await ny(e,f,p),ry(e,_,f,p)))}finally{let e=l.indexOf(x);e>=0&&l.splice(e,1)}}}}var cy=new Float64Array([.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499]),ly=new Float64Array([.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096]),uy=12,dy=2e-14;function fy(e,t,n,r){let i=0,a=0,o=1/n;for(let r=0;r<cy.length;r++){let s=cy[r],c=ly[r]*.5;for(let r=-1;r<=1;r+=2){let l=.5*(1+r*s),u=l**+o,d=.5*u,f=.5*o*u/l,p=4*d*(1-d),m=t*n*p**(n-1)*4*(1-2*d)*f,h=e*f,g=Math.hypot(h,m);i+=c*g,a+=c*(e*f*f/g)}}return r&&(r.quad+=16),[2*i,2*a]}function py(e,t,n){if(n===0)return e;let[r,i]=fy(e,t.H,t.p,t.work),a=t.L0===void 0?r:t.L0,o=a*(1+n),s=Math.max(e+n*a/i,o-2*t.H);for(let n=0;n<uy;n++){let[n,r]=fy(s,t.H,t.p,t.work);t.work&&(t.work.newton+=1);let i=n-o;if(Math.abs(i)<=dy*o)break;let a=s-i/r;s=Number.isFinite(a)&&a>=e?a:(s+e)*.5}return s}function my(e,t){let n=e-1;if(n<=1e-15)return Math.sqrt(Math.max(0,6*n));let r;if(e<1.5)r=Math.sqrt(6*n)*(1-3*n/20);else{let t=Math.log(2*e);r=t+Math.log(t)}for(let n=0;n<uy;n++){let n=Math.sinh(r),i=n/r-e;if(Math.abs(i)<=dy*e)break;let a=(r*Math.cosh(r)-n)/(r*r),o=r-i/a;r=Number.isFinite(o)&&o>0?o:r*.5,t&&(t.newton+=1)}return r}function hy(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=e.b.x-e.a.x,i=e.b.y-e.a.y,a=Math.hypot(r,i),o=py(a,t,n),s=t.n-1,c=Array(t.n),l=Math.abs(r),u=n===0||l===0?0:Math.sqrt(Math.max(0,o*o-i*i)),d=n===0||l===0?0:my(u/l,t.work);if(n===0||l!==0&&!(d>0)){for(let n=0;n<t.n;n++)if(n===0)c[n]={x:e.a.x,y:e.a.y,z:0};else if(n===s)c[n]={x:e.b.x,y:e.b.y,z:0};else{let a=n*2<=s?n/s:1-(s-n)/s;c[n]={x:e.a.x+r*a,y:e.a.y+i*a,z:t.H*Ts(a,t.p)}}return _y(e,c,t.tau)}if(l===0){let n=(o+i)/(2*o),r=e.a.y+(o+i)*.5;for(let i=0;i<t.n;i++)if(i===0)c[i]={x:e.a.x,y:e.a.y,z:0};else if(i===s)c[i]={x:e.b.x,y:e.b.y,z:0};else{let a=i*2<=s?i/s:1-(s-i)/s,l=a<=n?e.a.y+o*a:r-o*(a-n);c[i]={x:e.a.x,y:l,z:t.H*Ts(a,t.p)}}return _y(e,c,t.tau)}let f=Math.asinh(i/u)+d,p=Math.sinh(f),m=2*d*o/l,h=l/(2*d),g=Math.cosh(f);for(let n=0;n<t.n;n++)if(n===0)c[n]={x:e.a.x,y:e.a.y,z:0};else if(n===s)c[n]={x:e.b.x,y:e.b.y,z:0};else{let o=n*2<=s?n/s:1-(s-n)/s,l,u,_;if(d>6||Math.abs(i)>.49*a){u=o;let e=p-m*u;l=(f-Math.asinh(e))/(2*d),_=Math.hypot(1,e)}else{l=o;let e=f-2*d*l,t=Math.exp(e),n=1/t,r=(t-n)*.5;_=(t+n)*.5,u=(p-r)/m}c[n]={x:e.a.x+r*l,y:e.a.y+h*(g-_),z:t.H*Ts(u,t.p)}}return _y(e,c,t.tau)}function gy(e,t,n,r,i,a,o){if(n===void 0||n>=0||n===0)return;let s=e.b.x-e.a.x,c=e.b.y-e.a.y,l=Math.hypot(s,c);if(!(l>0))return;let u=s/l,d=c/l,f=-d,p=u;p<0&&(f=-f,p=-p);let m=Math.PI/2;for(let n=1;n<t-1;n++){let t=(r(n)-e.a.x)*f+(i(n)-e.a.y)*p;t>0&&(m=Math.min(m,Math.atan2(a(n),t)))}let h=Math.min(-n,m);if(!(h>0))return;let g=Math.sin(h),_=Math.cos(h);for(let n=1;n<t-1;n++){let t=r(n),s=i(n),c=a(n),l=t-e.a.x,m=s-e.a.y,h=l*u+m*d,v=l*f+m*p,y=v*_+c*g,b=c*_-v*g;o(n,e.a.x+h*u+y*f,e.a.y+h*d+y*p,Math.max(0,b))}}function _y(e,t,n){return gy(e,t.length,n,e=>t[e].x,e=>t[e].y,e=>t[e].z,(e,n,r,i)=>{t[e]={x:n,y:r,z:i}}),t}function vy(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=e.b.x-e.a.x,o=e.b.y-e.a.y,s=Math.hypot(a,o),c=py(s,t,i),l=t.n-1,u=(e,t,i,a)=>{let o=r+e*3;n[o]=t,n[o+1]=i,n[o+2]=a},d=()=>{gy(e,t.n,t.tau,e=>n[r+e*3],e=>n[r+e*3+1],e=>n[r+e*3+2],u)},f=Math.abs(a),p=i===0||f===0?0:Math.sqrt(Math.max(0,c*c-o*o)),m=i===0||f===0?0:my(p/f,t.work);if(i===0||f!==0&&!(m>0)){for(let n=0;n<t.n;n++)if(n===0)u(n,e.a.x,e.a.y,0);else if(n===l)u(n,e.b.x,e.b.y,0);else{let r=n*2<=l?n/l:1-(l-n)/l;u(n,e.a.x+a*r,e.a.y+o*r,t.H*Ts(r,t.p))}d();return}if(f===0){let n=(c+o)/(2*c),r=e.a.y+(c+o)*.5;for(let i=0;i<t.n;i++)if(i===0)u(i,e.a.x,e.a.y,0);else if(i===l)u(i,e.b.x,e.b.y,0);else{let a=i*2<=l?i/l:1-(l-i)/l,o=a<=n?e.a.y+c*a:r-c*(a-n);u(i,e.a.x,o,t.H*Ts(a,t.p))}d();return}let h=Math.asinh(o/p)+m,g=Math.sinh(h),_=2*m*c/f,v=f/(2*m),y=Math.cosh(h);for(let n=0;n<t.n;n++)if(n===0)u(n,e.a.x,e.a.y,0);else if(n===l)u(n,e.b.x,e.b.y,0);else{let r=n*2<=l?n/l:1-(l-n)/l,i,c,d;if(m>6||Math.abs(o)>.49*s){c=r;let e=g-_*c;i=(h-Math.asinh(e))/(2*m),d=Math.hypot(1,e)}else{i=r;let e=h-2*m*i,t=Math.exp(e),n=1/t,a=(t-n)*.5;d=(t+n)*.5,c=(g-a)/_}u(n,e.a.x+a*i,e.a.y+v*(y-d),t.H*Ts(c,t.p))}d()}var yy={shape:N,shapeInto:P},by=new Map([[`bezier`,yy],[`catenary`,{shape:hy,shapeInto:vy}],[`arch`,{shape:Ks,shapeInto:qs}],[`wire`,{shape:ot,shapeInto:st,boundInto:_t,reserve:re}]]);function xy(e){return by.get(e)??yy}function Sy(e){let t=Math.round(e.a.x*10),n=Math.round(e.a.y*10),r=Math.round(e.b.x*10),i=Math.round(e.b.y*10),a=Math.sin(t*12.9898+n*78.233+r*37.719+i*19.913)*43758.5453123;return 2*(a-Math.floor(a))-1}var Cy=1e-12;function wy(e,t,n,r,i,a){let o=r.b.x-r.a.x,s=r.b.y-r.a.y,c=Math.hypot(o,s),l=c>0?-s/c:0,u=c>0?o/c:1,d=l,f=u,p=0;for(let r=0;r<n;r+=1){let a=t+(r===0?0:r-1),o=t+(r===n-1?r:r+1),s=e[o*3]-e[a*3],c=e[o*3+1]-e[a*3+1],m=Math.hypot(s,c),h=d,g=f;m>Cy*Math.max(1,Math.abs(e[o*3+2]-e[a*3+2]))&&(h=-c/m,g=s/m,r>0&&h*d+g*f<0&&(h=-h,g=-g)),d=h,f=g,p+=h*l+g*u;let _=(t+r)*3;i[_]=h,i[_+1]=g,i[_+2]=0}let m=p<0?-1:1;for(let r=0;r<n;r+=1){let o=t+(r===0?0:r-1),s=t+(r===n-1?r:r+1),c=e[s*3]-e[o*3],l=e[s*3+1]-e[o*3+1],u=e[s*3+2]-e[o*3+2],d=(t+r)*3,f=m*i[d],p=m*i[d+1];i[d]=f,i[d+1]=p;let h=-u*p,g=u*f,_=c*p-l*f,v=Math.hypot(h,g,_);v>0?(h/=v,g/=v,_/=v):(h=0,g=0,_=1),a[d]=h,a[d+1]=g,a[d+2]=_}}var Ty=[`source`,`place`,`items`,`upload`,`draw`],Ey=e=>Ty.includes(e),Dy=()=>performance.now();function Oy(e=Dy){let t=NaN,n=null,r=[],i=t=>{if(!Ey(t))throw Error(`段の名が無い: ${String(t)}`);if(n!==null)throw Error(`段 ${n} の中で段 ${t} を始めた(区間は重ならない)`);n=t;let i=e(),a=!1;return()=>{a||(a=!0,r.push({stage:t,start:i,end:e()}),n=null)}};return{begin(){t=e(),r.length=0,n=null},measure:(e,t)=>{let n=i(e);try{return t()}finally{n()}},measureAsync:(e,t)=>{let n=i(e),r;try{r=t()}catch(e){return n(),Promise.reject(e)}return Promise.resolve(r).finally(n)},enter:i,finish(n){let i=e(),a=Number.isFinite(t)?t:i,o=Object.fromEntries(Ty.map(e=>[e,0]));for(let e of r)o[e.stage]+=e.end-e.start;return{start:a,end:i,total:i-a,stages:o,spans:r.map(e=>({...e})),stitches:n}}}}function ky(e){let t=e.threadPoints;return typeof t==`number`&&Number.isInteger(t)&&t>=2?t:33}var Ay=.02,jy=sy(d_,Nh,{skeleton:Kh,field:Tg,fit:Rg,across:Vg},i_(e=>fetch(e)),Mh),My=null,Ny=0,Py=null;function Fy(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function Iy(e,t){return e.width===t.width&&e.height===t.height&&Object.is(e.scale,t.scale)&&Fy(e.strokeOf,t.strokeOf)&&Fy(e.over,t.over)&&Fy(e.under,t.under)&&Fy(e.pair,t.pair)}function Ly(e,t){return e===null||t===null?e===t:Object.is(e[1],t[1])&&(e[0]===t[0]||Iy(e[0],t[0]))}var Ry={"no-pair":`下の対が無い`,many:`下の対が多い`,self:`同じ画の交わり`,section:`断面が取れない`,bend:`折れが上限以上`,band:`帯が取れない`,transitive:`併せが自身と交わる`,component:`併せの成分が割れる`};function zy(e){if(!e)return null;let t=0,n=[];for(let r of Object.keys(Ry)){let i=e[r]??0;i>0&&(t+=i,n.push(`${Ry[r]} ${i}`))}return t>0?`重ねられず、重ねないで縫った交わりが ${t} 個(${n.join(`・`)})`:null}var By={noData:`データが無い`,loadFailed:`データを読めない`,fitFailed:`当てはめられない`,fieldSplit:`場で画が割れる`};function Vy(e,t){let n=[...e===void 0?[]:[e],...t];return n.length>0?n.join(`。`):null}function Hy(e){if(!e)return null;let t=0,n=[];for(let r of Object.keys(By)){let i=e[r]??0;i>0&&(t+=i,n.push(`${By[r]} ${i}`))}return t>0?`書き順のデータを使えず、字の輪郭で分けた字が ${t} 個(${n.join(`・`)})`:null}function Uy(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1){let r=e[n],i=t[n];if(!Object.is(r.a.x,i.a.x)||!Object.is(r.a.y,i.a.y)||!Object.is(r.b.x,i.b.x)||!Object.is(r.b.y,i.b.y))return!1}return!0}function Wy(e,t){if(e===void 0||t===void 0)return e===t;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(!Object.is(e[n],t[n]))return!1;return!0}function Gy(e){return Q}function Ky(e,t){let n=e.view?{...t,view:e.view}:t;if(!e.mesh)return n;let{cameraFov:r,threadWiden:i,threadMinRadius:a,tuckRatio:o}=e.resolved;return{...n,...e.printLines?{print:{contours:qy,lines:e.printLines,width:e.resolved.printWidth,color:e.resolved.printColor,opacity:e.resolved.printOpacity,offsetX:e.offsetX,offsetY:e.offsetY}}:e.printContours?{print:{contours:e.printContours,color:e.resolved.printColor,opacity:e.resolved.printOpacity,offsetX:e.offsetX,offsetY:e.offsetY}}:{},mesh:{cameraFov:r,threadWiden:i,threadMinRadius:a,tuckRatio:o}}}var qy=Object.freeze([]),Jy=null;function Yy(e){Jy=e}function Xy(e,t){return t===`off`?{count:0,start:new Uint32Array(1),center:new Float64Array,shadow:new Float64Array,normal:new Float64Array,lightSide:new Float64Array,...e.band===void 0?{}:{band:new Float64Array,bandNormal:new Float64Array}}:e}var Zy=new WeakMap,Qy;function $y(){return Qy??=new Promise(e=>{let t=globalThis.requestAnimationFrame;typeof t==`function`?t.call(globalThis,()=>e()):e()}),Qy}function eb(){return new Promise(e=>{if(typeof MessageChannel==`function`){let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),e()},t.port2.postMessage(null)}else typeof setTimeout==`function`?setTimeout(e,0):e()})}function tb(e,t){let n=t/2,r={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0};for(let t of e)for(let e of[...t.center,...t.shadow])r.minX=Math.min(r.minX,e.x-n),r.minY=Math.min(r.minY,e.y-n),r.maxX=Math.max(r.maxX,e.x+n),r.maxY=Math.max(r.maxY,e.y+n);if(Number.isFinite(r.minX+r.minY+r.maxX+r.maxY))return{x:(r.minX+r.maxX)/2,y:(r.minY+r.maxY)/2}}function nb(e){let t=e.getContext(`webgl2`);if(t){let e=t.getParameter(t.READ_FRAMEBUFFER_BINDING);t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.bindFramebuffer(t.READ_FRAMEBUFFER,e)}else e.getContext(`2d`)?.getImageData(0,0,1,1)}var rb;function ib(e){rb=e,window.__textweaving&&(window.__textweaving.setCamera=e)}var ab=(e,t,n)=>({x:e.x+t,y:e.y+n});function ob(e){return Number.isFinite(e)&&e>0?Math.min(e,2):1}function sb(e,t){return typeof e!=`number`||Number.isNaN(e)?0:Math.min(t,Math.max(0,e))}function cb(e){return typeof e!=`number`||!Number.isFinite(e)||e<=0?1:Math.min(e,2)}function lb(e,t){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:t}function ub(e,t,n){return typeof e!=`number`||!Number.isFinite(e)?n:Math.min(t,Math.max(0,e))}function db(e){return{smax:ub(e.wireSmax,1,F),lref:lb(e.wireLref,80),alignScale:lb(e.alignScale,60)}}var fb=/^#[0-9a-f]{6}$/i;function pb(e){return lb(e.bandWidth,Q.bandWidth)}function mb(e){return e.section===`band`}function hb(e){return mb(e)?0:e.width}function gb(e){return mb(e)?pb(e):e.width}function _b(e){return e.stretchMode!==`absolute`}function vb(e){return typeof e.stretchUnit==`number`&&Number.isFinite(e.stretchUnit)?e.stretchUnit:Q.stretchUnit}function yb(e,t,n,r){if(_b(r)||e===0)return e;let i=A(t,n),a=e*vb(r)/i;return Number.isFinite(a)&&a>0?a:0}function bb(e,t,n){return Math.max(2,yb(2,e,t,n))}function xb(e){return Math.max(0,a(e.pitch,hb(e),e.elevation,e.shadowRatio))}function Sb(e,t,n){if(t.stitchLayout!==`line`&&t.heightMode!==`free`)return Ds(e,n,t.k);let r=t.k*e;if(!Number.isFinite(r)||!(r>0))return 0;let i=t.heightMax;return typeof i!=`number`||Number.isNaN(i)?r:Math.max(0,Math.min(r,i))}function Cb(e,t){let n=new Float64Array(e.length);if(!_b(t)){let e=vb(t);return n.fill(e>0?e:0)}let r=xb(t);for(let i=0;i<e.length;i+=1){let a=e[i],o=Math.hypot(a.b.x-a.a.x,a.b.y-a.a.y);n[i]=A(a,Sb(o,t,r))}return n}function wb(e){return e.stretchTiming===`section`?{...e,stretchTiming:`smooth`,stretchGroup:`section`,stretchOrder:`together`}:e}function Tb(e){let t=xy(e.model)===xy(`bezier`)?`bezier`:e.model,n=Number.isFinite(e.gravityAlpha)?e.gravityAlpha:Q.gravityAlpha,r=Number.isFinite(e.gravityBeta)?e.gravityBeta:Q.gravityBeta,i=2*Math.PI,a=db(e);return{...e,linePlace:e.linePlace===`corner`?`corner`:`even`,printShow:e.printShow===`on`?`on`:`off`,threadShow:e.threadShow===`off`?`off`:`on`,printColor:fb.test(e.printColor)?e.printColor:Q.printColor,printOpacity:Number.isFinite(e.printOpacity)?e.printOpacity:Q.printOpacity,printWidth:Number.isFinite(e.printWidth)?e.printWidth:Q.printWidth,stretch:sb(e.stretch,2),stretchMode:_b(e)?`ratio`:`absolute`,stretchUnit:vb(e),twist:sb(e.twist,f),cameraTilt:sb(e.cameraTilt,f),cameraTurn:Number.isFinite(e.cameraTurn)?e.cameraTurn:Q.cameraTurn,cameraZoom:lb(e.cameraZoom,Q.cameraZoom),cameraDragTilt:Number.isFinite(e.cameraDragTilt)?e.cameraDragTilt:Q.cameraDragTilt,cameraDragTurn:Number.isFinite(e.cameraDragTurn)?e.cameraDragTurn:Q.cameraDragTurn,cameraWheelZoom:Number.isFinite(e.cameraWheelZoom)?e.cameraWheelZoom:Q.cameraWheelZoom,cameraPanX:Number.isFinite(e.cameraPanX)?e.cameraPanX:Q.cameraPanX,cameraPanY:Number.isFinite(e.cameraPanY)?e.cameraPanY:Q.cameraPanY,cameraFov:Number.isFinite(e.cameraFov)?e.cameraFov:Q.cameraFov,threadWiden:Number.isFinite(e.threadWiden)?e.threadWiden:Q.threadWiden,threadMinRadius:Number.isFinite(e.threadMinRadius)?e.threadMinRadius:Q.threadMinRadius,tuckRatio:Number.isFinite(e.tuckRatio)?e.tuckRatio:Q.tuckRatio,gravityAlpha:(n%i+i)%i,gravityBeta:Math.min(Math.PI/2,Math.max(0,r)),align:sb(e.align,1),phiMax:sb(e.phiMax,p),phiRef:cb(e.phiRef),model:t,lightAzimuth:Number.isFinite(e.lightAzimuth)?e.lightAzimuth:Q.lightAzimuth,stretchDuration:lb(e.stretchDuration,Q.stretchDuration),stretchTiming:e.stretchTiming===`duration`||e.stretchTiming===`smooth`?e.stretchTiming:`speed`,stretchGroup:e.stretchGroup===`section`?`section`:`all`,stretchSpeed:lb(e.stretchSpeed,Q.stretchSpeed),stretchSmoothAccel:Number.isFinite(e.stretchSmoothAccel)?e.stretchSmoothAccel:Q.stretchSmoothAccel,stretchSmoothDecay:Number.isFinite(e.stretchSmoothDecay)?e.stretchSmoothDecay:Q.stretchSmoothDecay,stretchSmoothSnap:Number.isFinite(e.stretchSmoothSnap)?e.stretchSmoothSnap:Q.stretchSmoothSnap,stretchSectionLag:Number.isFinite(e.stretchSectionLag)?e.stretchSectionLag:Q.stretchSectionLag,stretchOrder:e.stretchOrder===`together`?`together`:`sequence`,stretchLineDuration:lb(e.stretchLineDuration,Q.stretchLineDuration),stitchStyle:e.stitchStyle===`hand`?`hand`:`machine`,stretchPull:Number.isFinite(e.stretchPull)?e.stretchPull:Q.stretchPull,stretchPullDelay:Number.isFinite(e.stretchPullDelay)?e.stretchPullDelay:Q.stretchPullDelay,wireSmax:a.smax,wireLref:a.lref,alignScale:a.alignScale,section:mb(e)?`band`:`round`,bandWidth:pb(e),bandFront:fb.test(e.bandFront)?e.bandFront:Q.bandFront,bandBack:fb.test(e.bandBack)?e.bandBack:Q.bandBack,bandThickness:Number.isFinite(e.bandThickness)?e.bandThickness:Q.bandThickness,material:e.material===`silk`||e.material===`rubber`||e.material===`glass`||e.material===`irid`||e.material===`neon`||e.material===`fiber`?e.material:`standard`,silkGloss:Number.isFinite(e.silkGloss)?e.silkGloss:Q.silkGloss,silkSharpness:Number.isFinite(e.silkSharpness)?e.silkSharpness:Q.silkSharpness,silkShift:Number.isFinite(e.silkShift)?e.silkShift:Q.silkShift,silkStreak:Number.isFinite(e.silkStreak)?Math.max(0,e.silkStreak):Q.silkStreak,silkDim:Number.isFinite(e.silkDim)?Math.min(1,Math.max(0,e.silkDim)):Q.silkDim,rubberGloss:Number.isFinite(e.rubberGloss)?e.rubberGloss:Q.rubberGloss,rubberSharpness:Number.isFinite(e.rubberSharpness)?e.rubberSharpness:Q.rubberSharpness,rubberRim:Number.isFinite(e.rubberRim)?e.rubberRim:Q.rubberRim,iridThickness:Number.isFinite(e.iridThickness)?e.iridThickness:Q.iridThickness,iridRange:Number.isFinite(e.iridRange)?e.iridRange:Q.iridRange,iridEta:Number.isFinite(e.iridEta)?e.iridEta:Q.iridEta,iridMix:Number.isFinite(e.iridMix)?e.iridMix:Q.iridMix,iridLayer:Number.isFinite(e.iridLayer)?e.iridLayer:Q.iridLayer,iridFilm:Number.isFinite(e.iridFilm)?e.iridFilm:Q.iridFilm,iridGloss:Number.isFinite(e.iridGloss)?e.iridGloss:Q.iridGloss,iridSharpness:Number.isFinite(e.iridSharpness)?e.iridSharpness:Q.iridSharpness,neonIntensity:Number.isFinite(e.neonIntensity)?e.neonIntensity:Q.neonIntensity,neonWhite:Number.isFinite(e.neonWhite)?e.neonWhite:Q.neonWhite,neonCoreMix:Number.isFinite(e.neonCoreMix)?e.neonCoreMix:Q.neonCoreMix,neonCore:Number.isFinite(e.neonCore)?e.neonCore:Q.neonCore,glowStrength:Number.isFinite(e.glowStrength)?e.glowStrength:Q.glowStrength,glowBlend:e.glowBlend===`screen`||e.glowBlend===`tint`?e.glowBlend:`add`,glowIllum:Number.isFinite(e.glowIllum)?e.glowIllum:Q.glowIllum,glowRadius:Number.isFinite(e.glowRadius)?e.glowRadius:Q.glowRadius,glowScale:Number.isFinite(e.glowScale)?e.glowScale:Q.glowScale,fiberTint:Number.isFinite(e.fiberTint)?e.fiberTint:Q.fiberTint,fiberRim:Number.isFinite(e.fiberRim)?e.fiberRim:Q.fiberRim,fiberLeak:Number.isFinite(e.fiberLeak)?e.fiberLeak:Q.fiberLeak,fiberBendRadius:Number.isFinite(e.fiberBendRadius)?e.fiberBendRadius:Q.fiberBendRadius,fiberLeakWidth:Number.isFinite(e.fiberLeakWidth)?e.fiberLeakWidth:Q.fiberLeakWidth,fiberShadowClear:Number.isFinite(e.fiberShadowClear)?e.fiberShadowClear:Q.fiberShadowClear,fiberExit:Number.isFinite(e.fiberExit)?e.fiberExit:Q.fiberExit,fiberExitWidth:Number.isFinite(e.fiberExitWidth)?e.fiberExitWidth:Q.fiberExitWidth,glassColor:fb.test(e.glassColor)?e.glassColor:Q.glassColor,glassTint:Number.isFinite(e.glassTint)?e.glassTint:Q.glassTint,glassMode:e.glassMode===`scatter`?`scatter`:`absorb`,glassHaze:Number.isFinite(e.glassHaze)?Math.max(0,e.glassHaze):Q.glassHaze,glassEdge:Number.isFinite(e.glassEdge)?e.glassEdge:Q.glassEdge,glassMirror:Number.isFinite(e.glassMirror)?e.glassMirror:Q.glassMirror,glassGloss:Number.isFinite(e.glassGloss)?e.glassGloss:Q.glassGloss,glassSharpness:Number.isFinite(e.glassSharpness)?e.glassSharpness:Q.glassSharpness,glassEta:Number.isFinite(e.glassEta)?e.glassEta:Q.glassEta,glassDispersion:Number.isFinite(e.glassDispersion)?e.glassDispersion:Q.glassDispersion,glassSecondGloss:Number.isFinite(e.glassSecondGloss)?e.glassSecondGloss:Q.glassSecondGloss,glassSecondWidth:Number.isFinite(e.glassSecondWidth)?e.glassSecondWidth:Q.glassSecondWidth,glassDispersionMode:e.glassDispersionMode===`shift`?`shift`:e.glassDispersionMode===`plate`?`plate`:`trt`,glassSecondShift:Number.isFinite(e.glassSecondShift)?e.glassSecondShift:Q.glassSecondShift,glassShadowClear:Number.isFinite(e.glassShadowClear)?e.glassShadowClear:Q.glassShadowClear,glassCausticGain:Number.isFinite(e.glassCausticGain)?e.glassCausticGain:Q.glassCausticGain,glassCausticSamples:Number.isFinite(e.glassCausticSamples)?Math.max(1,Math.round(e.glassCausticSamples)):Q.glassCausticSamples,glassCausticBend:Number.isFinite(e.glassCausticBend)?e.glassCausticBend:Q.glassCausticBend,fuzzAmount:Number.isFinite(e.fuzzAmount)?e.fuzzAmount:Q.fuzzAmount,fuzzLength:Number.isFinite(e.fuzzLength)?e.fuzzLength:Q.fuzzLength,fuzzCurl:Number.isFinite(e.fuzzCurl)?e.fuzzCurl:Q.fuzzCurl,fuzzLean:Number.isFinite(e.fuzzLean)?e.fuzzLean:Q.fuzzLean,fuzzWidth:Number.isFinite(e.fuzzWidth)?e.fuzzWidth:Q.fuzzWidth,fuzzOpacity:Number.isFinite(e.fuzzOpacity)?e.fuzzOpacity:Q.fuzzOpacity,fuzzRootDark:Number.isFinite(e.fuzzRootDark)?e.fuzzRootDark:Q.fuzzRootDark,fuzzTolerance:Number.isFinite(e.fuzzTolerance)?e.fuzzTolerance:Q.fuzzTolerance,shadowPenumbraDownscale:Number.isFinite(e.shadowPenumbraDownscale)?e.shadowPenumbraDownscale:Q.shadowPenumbraDownscale,shadowCoreDownscale:Number.isFinite(e.shadowCoreDownscale)?e.shadowCoreDownscale:Q.shadowCoreDownscale,fuzzShadow:Number.isFinite(e.fuzzShadow)?e.fuzzShadow:Q.fuzzShadow,fuzzShadowDownscale:Number.isFinite(e.fuzzShadowDownscale)?e.fuzzShadowDownscale:Q.fuzzShadowDownscale,fuzzShadowTolerance:Number.isFinite(e.fuzzShadowTolerance)?e.fuzzShadowTolerance:Q.fuzzShadowTolerance,fuzzShadowTaps:Number.isFinite(e.fuzzShadowTaps)?e.fuzzShadowTaps:Q.fuzzShadowTaps,fuzzFlowReach:Number.isFinite(e.fuzzFlowReach)?e.fuzzFlowReach:Q.fuzzFlowReach,fuzzHoleWindow:Number.isFinite(e.fuzzHoleWindow)?e.fuzzHoleWindow:Q.fuzzHoleWindow,glassHairLayerAbove:typeof e.glassHairLayerAbove==`number`&&(Number.isFinite(e.glassHairLayerAbove)||e.glassHairLayerAbove===1/0)?e.glassHairLayerAbove:Q.glassHairLayerAbove,plyMode:e.plyMode===`normal`?`normal`:`shade`,plyProfile:e.plyProfile===`notch`||e.plyProfile===`scallop`?e.plyProfile:`wave`,plyGain:Number.isFinite(e.plyGain)?e.plyGain:Q.plyGain,plyNotch:Number.isFinite(e.plyNotch)?e.plyNotch:Q.plyNotch,light:{dir:s(e.lightAzimuth),elevation:e.elevation}}}function Eb(e,t,n,r,i,a,o,s=0,c=1/0){let l={dir:n.light.dir,elevation:n.elevation},u=xb(n),d=sb(n.phiMax,p),m=sb(n.twist,f),h=sb(n.align,1),g=db(n),_=2*Math.PI,v={alpha:(n.gravityAlpha%_+_)%_,beta:Math.min(Math.PI/2,Math.max(0,n.gravityBeta))};s===0&&r.reserve?.(t.length);let y=0;for(let f=s;f<t.length;f+=1){let s=t[f],p=sb(i===void 0?n.stretch:i[f],2);if(o){let e=f*4;if(o.valid[f]===1&&Object.is(o.e[f],p)&&Object.is(o.ends[e],s.a.x)&&Object.is(o.ends[e+1],s.a.y)&&Object.is(o.ends[e+2],s.b.x)&&Object.is(o.ends[e+3],s.b.y))continue}if(y>=c)return f;if(y+=1,o){let e=f*4;o.valid[f]=1,o.e[f]=p,o.ends[e]=s.a.x,o.ends[e+1]=s.a.y,o.ends[e+2]=s.b.x,o.ends[e+3]=s.b.y}let _=Math.hypot(s.b.x-s.a.x,s.b.y-s.a.y),b=e.start[f],x=e.start[f+1]-b,S=Sb(_,n,u),C=yb(p,s,S,n),w=_b(n)?void 0:bb(s,S,n);r.shapeInto(s,{e:C,H:S,p:n.p,n:x,phiMax:d,eRef:cb(n.phiRef),tau:a===void 0?m*Sy(s):a,twist:m,gravity:v,align:h,...g,...w===void 0?{}:{eMax:w}},e.center,b*3);let T=Math.tan(l.elevation);for(let t=0;t<x;t+=1){let n=b+t,r=b+(t===0?0:t-1),i=b+(t===x-1?t:t+1),a=e.center[i*3]-e.center[r*3],o=e.center[i*3+1]-e.center[r*3+1],s=Math.hypot(a,o),c=-o/s,u=a/s;e.normal[n*2]=c,e.normal[n*2+1]=u,kb(e,n,l.dir,T),e.lightSide[n]=l.dir.x*c+l.dir.y*u}e.band&&e.bandNormal&&wy(e.center,b,x,s,e.band,e.bandNormal)}return t.length}var Db=32;async function Ob(e,t,n,r,i,a,o,s=()=>!0){let c=0;for(;;){if(c=Eb(e,t,n,r,i,a,o,c,Db),c>=t.length)return!0;if(await eb(),!s())return!1}}function kb(e,t,n,r){let i=e.center[t*3],a=e.center[t*3+1],o=e.center[t*3+2];if(o===0)e.shadow[t*2]=i,e.shadow[t*2+1]=a;else{let s=o/r;e.shadow[t*2]=i-n.x*s,e.shadow[t*2+1]=a-n.y*s}}function Ab(e,t,n){let r=mb(t),i=(r?pb(t):t.width)/2,a=r?Math.max(0,Number.isFinite(t.bandThickness)?t.bandThickness:0)+Ay:2*i;return{center:e.center,start:e.start,count:e.count,candidates:n.candidates,press:n.press,radius:i,clearance:a}}function jb(e,t,n,r,i,a){let o=a(Ab(e,r,i));if(!o.ok)return;let s=e.start[e.count];if(o.s.length<s||o.lift.length<s)return;let{s:c,lift:l}=o,u=Math.tan(r.elevation),d=r.light.dir;for(let n=0;n<s;n+=1){let r=c[n],i=l[n];if(r===1&&i===0)continue;let a=e.center[n*3+2]*r+i;t.center[n*3+2]=a,kb(t,n,d,u)}if(t.band&&t.bandNormal)for(let e=0;e<t.count;e+=1){let r=t.start[e];wy(t.center,r,t.start[e+1]-r,n[e],t.band,t.bandNormal)}}function Mb(e,t,n){let r=e.start[e.count];for(let i=0;i<r;i+=1)e.center[i*3]+=t,e.center[i*3+1]+=n,e.shadow[i*2]+=t,e.shadow[i*2+1]+=n;e.offsetX=t,e.offsetY=n}function Nb(e){return[ky(e),e.model,e.section,e.bandWidth,e.light.dir.x,e.light.dir.y,e.lightAzimuth,e.elevation,e.pitch,hb(e),e.shadowRatio,e.k,e.stitchLayout,e.heightMode,e.heightMax,e.p,e.phiMax,e.phiRef,e.twist,e.align,e.wireSmax,e.wireLref,e.alignScale,e.gravityAlpha,e.gravityBeta,e.stretchMode,e.stretchUnit]}function Pb(e,t){if(!e||e.length!==t.length)return!1;for(let n=0;n<t.length;n+=1)if(!Object.is(e[n],t[n]))return!1;return!0}var Fb=6,Ib=[],Lb=[];function Rb(e,t){if(e.candidates!==t.candidates||!Object.is(e.press,t.press)||!Object.is(e.radius,t.radius)||!Object.is(e.clearance,t.clearance)||e.count!==t.count)return!1;let n=e.count>0?e.start[e.count]:0;if((t.count>0?t.start[t.count]:0)!==n)return!1;for(let n=0;n<=e.count;n+=1)if(e.start[n]!==t.start[n])return!1;for(let r=0;r<n*3;r+=1)if(!Object.is(e.center[r],t.center[r]))return!1;return!0}function zb(e,t){if(!t.ok)return;let n=Ib.findIndex(t=>Rb(t.job,e));n>=0&&Ib.splice(n,1),Ib.push({job:e,result:t}),Ib.length>Fb&&Ib.shift()}function Bb(e){for(let t=Ib.length-1;t>=0;--t)if(Rb(Ib[t].job,e))return Ib[t].result}function Vb(e){let t=e.count>0?e.start[e.count]:0;for(let n=Ib.length-1;n>=0;--n){let{job:r,result:i}=Ib[n];if(r.candidates===e.candidates&&r.count===e.count&&!((r.count>0?r.start[r.count]:0)!==t||i.s.length<t||i.lift.length<t))return i}}function Hb(e=Mg,t=e===Mg?e=>Ng(e):async t=>e(t)){let n={},r={},i=0,a=(e,t)=>{let n=e*t;return i+=5,{count:e,start:new Uint32Array(e+1),center:new Float64Array(n*3),shadow:new Float64Array(n*2),normal:new Float64Array(n*2),lightSide:new Float64Array(n)}},o=(e,t)=>{t?e.band&&e.bandNormal&&e.band.length===e.center.length||(e.band=new Float64Array(e.center.length),e.bandNormal=new Float64Array(e.center.length),i+=2):(e.band=void 0,e.bandNormal=void 0)},s=(e,t,n)=>e!==void 0&&e.count===t&&e.lightSide.length===t*n,c=(e,t,n,r,c=!0)=>{c&&!s(e.out,t,n)&&(e.out=a(t,n)),s(e.base,t,n)&&e.memo||(e.base=a(t,n),e.memo={e:new Float64Array(t),ends:new Float64Array(t*4),valid:new Uint8Array(t)},e.key=void 0);let{base:l,memo:u}=e;r?l.band&&l.bandNormal&&l.band.length===l.center.length||(l.band=new Float64Array(l.center.length),l.bandNormal=new Float64Array(l.center.length),i+=2,u.valid.fill(0)):(l.band=void 0,l.bandNormal=void 0),c&&o(e.out,r)},l=(e,t,n)=>{let r=ky(n);c(e,t.length,r,mb(n));let i=e.base,a=e.out,o=e.memo,s=Nb(n);Pb(e.key,s)||o.valid.fill(0),e.key=s;for(let e=0;e<=t.length;e+=1)i.start[e]=e*r;return{base:i,out:a,memo:o}},u=(e,t,n,r,i,a)=>(t.start.set(e.start),t.center.set(e.center),t.shadow.set(e.shadow),t.normal.set(e.normal),t.lightSide.set(e.lightSide),t.band&&t.bandNormal&&e.band&&e.bandNormal&&(t.band.set(e.band),t.bandNormal.set(e.bandNormal)),i&&i.overlap===`stack`&&jb(e,t,n,r,i,a),t),d=(e,t,r,i,a)=>{let o=l(n,e,t);return Eb(o.base,e,t,xy(t.model),r,void 0,o.memo),u(o.base,o.out,e,t,i,a)},f=(e,t,i)=>{let a=n.base,o=n.memo;if(!s(a,e,t)||!o||a.band!==void 0!==i)return;c(r,e,t,i,!1);let l=r.base,u=r.memo;l.start.set(a.start),l.center.set(a.center),l.shadow.set(a.shadow),l.normal.set(a.normal),l.lightSide.set(a.lightSide),i&&a.band&&a.bandNormal&&l.band&&l.bandNormal&&(l.band.set(a.band),l.bandNormal.set(a.bandNormal)),u.e.set(o.e),u.ends.set(o.ends),u.valid.set(o.valid),r.key=n.key},p=async(e,t,n)=>{f(e.length,ky(t),mb(t));let i=l(r,e,t);return await Ob(i.base,e,t,xy(t.model),n,void 0,i.memo),i},m=(e,t,i)=>{let l=n;n=r,r=l,c(r,e,t,i,!1),s(r.out,e,t)||(r.out=a(e,t),o(r.out,i))},h=Promise.resolve(),g=0,_=async(n,r,i,a)=>{let o=await p(n,r,i),s=e;if(a&&a.overlap===`stack`){let e;if(u(o.base,o.out,n,r,a,t=>(e=t,{ok:!1,reason:`積みは後で求める`})),e){let n=e,r=Float64Array.from(n.center),i=await t(n);zb({...n,center:r,start:Uint32Array.from(n.start)},i),s=()=>i}}let c=u(o.base,o.out,n,r,a,s);return m(n.length,ky(r),mb(r)),c};return{build(t,n,r,i){return d(t,n,r,i,e)},buildAsync(e,t,n,r){let i=g>0;g+=1;let a=h.then(async()=>(i&&await eb(),_(e,t,n,r)));return h=a.then(()=>{--g},()=>{--g}),a},buildCached(n,r,i,a,o){return!a||a.overlap!==`stack`?d(n,r,i,a,e):d(n,r,i,a,e=>{let n=Bb(e);if(n)return n;let r={...e,center:Float64Array.from(e.center),start:Uint32Array.from(e.start)};return Lb.some(e=>Rb(e,r))||(Lb.push(r),Promise.resolve().then(()=>t(r)).then(e=>{zb(r,e),o?.()}).catch(e=>console.error(e)).finally(()=>{let e=Lb.indexOf(r);e>=0&&Lb.splice(e,1)})),Vb(e)??{ok:!1,reason:`積みの持ち上げはまだ求まっていない`}})},get allocations(){return i}}}function Ub(e){return e.map(e=>({center:e.center.map(e=>({x:e.x,y:e.y,z:e.z})),shadow:e.shadow.map(e=>({x:e.x,y:e.y})),normal:e.normal.map(e=>({x:e.x,y:e.y})),lightSide:e.lightSide.slice()}))}function Wb(e){let t=[];for(let n=0;n<e.count;n+=1){let r=[],i=[],a=[],o=[];for(let t=e.start[n];t<e.start[n+1];t+=1)r.push({x:e.center[t*3],y:e.center[t*3+1],z:e.center[t*3+2]}),i.push({x:e.shadow[t*2],y:e.shadow[t*2+1]}),a.push({x:e.normal[t*2],y:e.normal[t*2+1]}),o.push(e.lightSide[t]);t.push({center:r,shadow:i,normal:a,lightSide:o})}return t}function Gb(e,t){let n=e*t,r={count:e,start:new Uint32Array(e+1),center:new Float64Array(n*3),shadow:new Float64Array(n*2),normal:new Float64Array(n*2),lightSide:new Float64Array(n)};for(let n=0;n<=e;n+=1)r.start[n]=n*t;return r}async function Kb(e,t,n,r,i){let a=Gb(e.length,ky(t));return await Ob(a,e,t,n,r,i),Wb(a)}var qb=0,Jb,Yb=new WeakMap;function Xb(e,t){let n=Yb.get(t);return n&&n.seq!==e?n.promise:void 0}function Zb(e,t,n){qb+=1;let r=qb,i=t??(typeof document<`u`?document.querySelector(`canvas`):null),a=Qb(r,e,t,n);return Jb={seq:r,promise:a},i&&Yb.set(i,{seq:r,promise:a}),a}async function Qb(e,t,n,r){if(typeof document>`u`||typeof window>`u`)throw Error(`drawTextWeaving requires a browser DOM`);let i=n??document.querySelector(`canvas`);if(!i)throw Error(`The page needs a canvas element`);let a=!Zy.has(i);a&&await $y();let o=Oy();o.begin();let s=Tb(t),{light:c,...l}=s,d;try{d=await jy.get({...s,strokeDataVersion:Xg,lineSvg:Jy?.q??null},o)}catch(t){let n=Jb;if(Op(t)&&n&&n.seq!==e)return n.promise;throw t}let f=Xb(e,i);if(f)return f;let{build:p,stitches:m,bounds:h,flow:g,fallback:_,stack:v,crossFallbacks:y,dataFallbacks:b,lineSourceFallback:x,lineSvgNote:S,lineStitchNote:C,printLines:w}=d;a&&await eb();let T=s.printShow===`on`?w:void 0,E=s.printShow===`on`&&!w?await o.measureAsync(`source`,()=>jy.outline(s.text,s.font)):void 0,D=E?Xb(e,i):void 0;if(D)return D;let O=s.stitchLayout===`line`&&s.lineSource===`svg`,k=v;k&&(Py&&Iy(Py,k)?k=Py:Py=k);let A=k&&s.strokeOverlap===`stack`?{overlap:`stack`,press:s.strokeOverlapPress,candidates:k}:void 0,j=A?[A.candidates,A.press]:null,M=g;if(!M){My?.builds!==p&&(My={builds:p,orders:{}});let e=s.stitchStyle===`hand`?`hand`:`machine`;M=My.orders[e],M||(M=o.measure(`items`,()=>f_(m,s.angle,s.pitch,e)),My.orders[e]=M,Ny+=1)}let N=M.order,P=Zy.get(i),F=P?.itemsStage??Hb(),I=r!==void 0&&r.length===m.length?Float64Array.from(r,e=>sb(e,2)):void 0,L=Nb(s),R=gb(s),z=[...L,R],B=P?.zeroCache,V;if(B&&Uy(B.stitches,m)&&Pb(B.key,z))V=B;else{V=await o.measureAsync(`items`,async()=>{let e=await Kb(m,s,xy(s.model),m.map(()=>0),0);return{stitches:m,key:z,center:tb(e,R)}});let t=Xb(e,i);if(t)return t;P=Zy.get(i)}a&&await eb();let H=ob(window.devicePixelRatio),ee=window.innerWidth,te=window.innerHeight,U={cssW:ee,cssH:te,dpr:H,scale:1},ne=s.cameraTilt,re=s.cameraTurn,ie=s.cameraZoom,ae=V.center,{offsetX:oe,offsetY:se,center:W}=Nf({zeroCenter:ae,viewportWidth:ee,viewportHeight:te,panX:s.cameraPanX,panY:s.cameraPanY,devicePixelRatio:window.devicePixelRatio}),G=P?.itemsCache,K;if(G&&Uy(G.stitches,m)&&Pb(G.key,L)&&Object.is(G.stretch,s.stretch)&&Wy(G.stretches,I)&&Object.is(G.offsetX,oe)&&Object.is(G.offsetY,se)&&Ly(G.stackKey,j))K=G;else{let t=await o.measureAsync(`items`,async()=>{let e=await F.buildAsync(m,s,I,A);return Mb(e,oe,se),e}),n=Xb(e,i);if(n){let e=Zy.get(i);return e&&e.itemsStage===F&&e.itemsCache&&e.itemsCache.typed!==t&&(e.itemsCache=void 0),n}P=Zy.get(i),K={stitches:m,key:L,stretch:s.stretch,stretches:I,offsetX:oe,offsetY:se,stackKey:j,typed:t,items:o.measure(`items`,()=>Wb(t))}}let ce=K.typed,le=K.items,q=P;!q&&a&&(await eb(),q=Zy.get(i));let ue=!1;if(!q){ue=!0;let e,t=!0,n=!1;try{let t=i;e=Tu(i,{...U,nonBlockingPrograms:!0,onProgramsRedrawn:()=>t.dispatchEvent(new Event(ax)),inputPending:nS,drawRequested:()=>$x,inputSign:tS}),n=!0}catch{e=Xf(i,U),t=!1}q={renderer:e,webgl:t,viewportWidth:ee,viewportHeight:te,dpr:H,rendererBuilds:1,stretchFrameSeq:0,itemsStage:F,localStitches:m,resolved:s,typedItems:ce,offsetX:0,offsetY:0,printContours:E?.contours,printLines:T,...n?{mesh:!0}:{}},Zy.set(i,q)}ue&&await eb();let de=q.webgl?ne:0,fe=q.webgl?re:0,J=q.webgl?ie:1,pe=de!==0||fe!==0||J!==1,Y=q.mesh!==void 0;q.renderer.resize(U),P&&(q.viewportWidth=ee,q.viewportHeight=te,q.dpr=H);let me=pe||Y?{tilt:de,turn:fe,zoom:J,center:W}:void 0,he={x:h.x+oe,y:h.y+se,w:h.w,h:h.h},ge=q.stitchesCache,_e=ge&&ge.local===K.stitches&&Object.is(ge.offsetX,oe)&&Object.is(ge.offsetY,se)?ge.stitches:o.measure(`items`,()=>m.map(({a:e,b:t})=>({a:ab(e,oe,se),b:ab(t,oe,se)})));q.stitchesCache={local:K.stitches,offsetX:oe,offsetY:se,stitches:_e},i.style.position=`fixed`,i.style.left=`0px`,i.style.top=`0px`,i.style.transform=`none`;let ve={bounds:he,offsetX:oe,offsetY:se,params:l,stitches:_e,items:le,display:{scale:1,dpr:H,cssW:ee,cssH:te},view:{tilt:de,turn:fe,zoom:J,center:W},stitchBuilds:p,printShow:s.printShow,threadShow:s.threadShow,outlineBuilds:jy.outlineBuilds,stitchOrder:N,stitchSectionStarts:M.starts,stitchOrderBuilds:Ny,stitchLayout:g?s.stitchLayout===`stroke`?`stroke`:s.stitchLayout===`line`?`line`:`flow`:`flat`,stitchLayoutNote:_??null,lineSource:g&&s.stitchLayout===`line`&&w?`svg`:`text`,lineSourceNote:s.stitchLayout===`line`?Vy(O?x:void 0,[...S===void 0?[]:[S],...C===void 0?[]:[C],...O?Jy?.notes??[]:[]]):null,strokeOverlapNote:A?zy(y):null,strokeSourceNote:g&&s.stitchLayout===`stroke`&&s.strokeSource===`kanjivg`?Hy(b):null,rendererBuilds:q.rendererBuilds,animFrames:window.__textweaving?.animFrames??0,playing:window.__textweaving?.playing??!1,typedAllocations:F.allocations,wireClamps:Ee().clamps,wireUnconverged:Ee().unconverged,peek:()=>Ub(le),stretches:()=>Gx(q),...rb?{setCamera:rb}:{},stageTimes:void 0};q.stretches=I,q.stretchFrameSeq+=1,q.stack=A,q.localStitches=m,q.resolved=s,q.typedItems=ce,q.zeroCache=V,q.itemsCache=K,q.offsetX=oe,q.offsetY=se,q.printContours=E?.contours,q.printLines=T,q.view=me,q.snapshot=ve;let ye=Ky(q,u(s));if(!(hx(q,ve.stitchLayout)&&q.renderer.drawCamera?.(Ux(q,ce,K,I,N,M.starts),ye,K,o)===!0)){let e=Hx(q,ce,I,N,M.starts);q.renderer.drawTyped(Xy(e,s.threadShow),ye,o)}if(window.__textweavingStageSync===!0&&o.measure(`draw`,()=>nb(i)),ve.stageTimes=o.finish(_e.length),window.__textweaving=ve,qx(q)){let e=xx(q);e.gpu&&wx(q,e)}return aS(q),ve}function $b(e){let t=e??document.querySelector(`canvas`);if(t)return Zy.get(t)?.webgl}function ex(e){let t=e??document.querySelector(`canvas`);return t?Zy.get(t)?.snapshot?.strokeOverlapNote??null:null}function tx(e){let t=e??document.querySelector(`canvas`);return t?Zy.get(t)?.snapshot?.strokeSourceNote??null:null}function nx(e){let t=e??(typeof document>`u`?null:document.querySelector(`canvas`));if(t)return Zy.get(t)?.snapshot?.lineSource}function rx(e){let t=e??(typeof document>`u`?null:document.querySelector(`canvas`));return t?Zy.get(t)?.snapshot?.lineSourceNote??null:null}function ix(e){let t=e??document.querySelector(`canvas`);return t?Zy.get(t)?.snapshot?.stitchLayoutNote??null:null}var ax=`textweaving:programs-redrawn`;function ox(e){let t=e??document.querySelector(`canvas`);return(t?Zy.get(t):void 0)?.renderer.whenProgramsSettled?.()??Promise.resolve()}var sx=()=>{let e=document.querySelector(`canvas`);return e?Zy.get(e)?.renderer:void 0};typeof window<`u`&&typeof document<`u`&&(window.__textweavingProbe={whenProgramsSettled:()=>ox(),warmPending:()=>sx()?.warmPending?.()===!0,firstImageAt:()=>{let e=sx()?.firstImageAt?.();return typeof e==`number`?e:null},setPassProbe:e=>{let t=sx();return t?.setPassProbe?(t.setPassProbe(e),!0):!1}});function cx(e){let t=e??document.querySelector(`canvas`);return t?Zy.get(t)?.renderer.hairNote?.()??null:null}function lx(e){let t=e??document.querySelector(`canvas`);return t?Zy.get(t)?.renderer.glassHairLayerNote?.()??null:null}function ux(e){let t=e??document.querySelector(`canvas`);return t?Zy.get(t)?.renderer.materialNote?.()??null:null}function dx(e,t){let n=t??document.querySelector(`canvas`);if(!n)return;let r=Zy.get(n);r?.snapshot&&(r.snapshot.playing=e)}var fx=Float64Array.from({length:9},(e,t)=>t===8?2:2*(t/8)**2);function px(e){if(!_b(e))return fx;let t=cb(e.phiRef);return!(t>0&&t<2)||fx.some(e=>Math.abs(e-t)<=1e-9)?fx:Float64Array.from([...fx,t].sort((e,t)=>e-t))}function mx(e){return e.mesh===!0&&e.renderer.drawStretch!==void 0&&e.snapshot!==void 0&&e.resolved.threadShow!==`off`}function hx(e,t){return e.mesh===!0&&e.renderer.drawCamera!==void 0&&t===`line`&&e.stack===void 0&&e.resolved.threadShow!==`off`}var gx=64,_x=0;function vx(e){if(e.stack!==void 0)return!1;let t=yx(e.resolved);return t!==void 0&&e.renderer.stretchGpuUsable?.(t)===!0}function yx(e){let t=e.model;return t===`wire`||t===`bezier`||t===`catenary`||t===`arch`?t:void 0}function bx(e){return Number.isFinite(e.p)&&e.p>0?e.p:1}function xx(e){let t=e.stack,n=[...Nb(e.resolved),t?.candidates??null,t?.press??null,vx(e)],r=e.stretchJob;if(r&&Pb(r.key,n)&&Object.is(r.offsetX,e.offsetX)&&Object.is(r.offsetY,e.offsetY)&&Uy(r.stitches,e.localStitches))return r.stitches=e.localStitches,r;r?.controller.abort();let i={stitches:e.localStitches,key:n,offsetX:e.offsetX,offsetY:e.offsetY,steps:(function*(){})(),controller:new AbortController};if(n[n.length-1]===!0)for(i.steps=Tx(i,e.resolved);!i.steps.next().done;);else i.steps=Ex(i,e.resolved,t);return e.stretchJob=i,i}var Sx=8;function Cx(e,t){let n=e.stitches,r=n.length,i=xb(t),a=sb(t.align,1),{alignScale:o}=db(t),s=t.model===`wire`,c=sb(t.twist,f),l=new Float32Array(r*Sx);for(let u=0;u<r;u+=1){let r=n[u],d=Sb(Math.hypot(r.b.x-r.a.x,r.b.y-r.a.y),t,i),f=u*Sx;l[f]=r.a.x+e.offsetX,l[f+1]=r.a.y+e.offsetY,l[f+2]=r.b.x-r.a.x,l[f+3]=r.b.y-r.a.y,l[f+4]=s?Ne(r,{align:a,alignScale:o}):c*Sy(r),l[f+5]=s&&Oe(r)?1:0,l[f+6]=d,l[f+7]=A(r,d)}return l}function wx(e,t){t.gpu&&t.inputsSent!==e.renderer&&e.renderer.stretchInputs?.(t.gpu.inputs,Cx(t,e.resolved),t.stitches.length)===!0&&(t.inputsSent=e.renderer)}function*Tx(e,t){let n=e.stitches,r=n.length,i=ky(t),a=px(t),o=new Float64Array(r*i*3);for(let t=0;t<r;t+=1){let{a:r,b:a}=n[t];o[t*i*3]=r.x+e.offsetX,o[t*i*3+1]=r.y+e.offsetY,o[(t*i+i-1)*3]=a.x+e.offsetX,o[(t*i+i-1)*3+1]=a.y+e.offsetY}let s={count:r,start:Uint32Array.from({length:r+1},(e,t)=>t*i),center:o,shadow:new Float64Array,normal:new Float64Array,lightSide:new Float64Array,offsetX:e.offsetX,offsetY:e.offsetY},c=2*Math.PI,l=db(t),u=yx(t)??`wire`,d={model:u,inputs:e,count:r,wire:{model:u,phiMax:sb(t.phiMax,p),p:u===`arch`?bx(t):t.p,...u===`arch`?{archTable:Float32Array.from(Hs(bx(t)))}:{},eRef:cb(t.phiRef),twist:sb(t.twist,f),alpha:(t.gravityAlpha%c+c)%c,beta:Math.min(Math.PI/2,Math.max(0,t.gravityBeta)),smax:l.smax,lref:l.lref,ratio:_b(t),unit:vb(t),points:i},light:{x:t.light.dir.x,y:t.light.dir.y,tanElevation:Math.tan(t.elevation)},knots:!0};e.gpu=d;let m=Array.from(a,()=>s);e.grid=a,e.levels={levels:m,stretches:a,gpu:{...d,knots:!1}},e.table={levels:m,stretches:a,gpu:d}}function*Ex(e,t,n){let r=e.stitches,i=r.length,a=px(t),o=a.length,s=ky(t),{reserve:c,...l}=xy(t.model),u=Array.from(a,()=>({count:i,start:Uint32Array.from({length:i+1},(e,t)=>t*s),center:new Float64Array(i*s*3),shadow:new Float64Array(i*s*2),normal:new Float64Array(i*s*2),lightSide:new Float64Array(i*s),offsetX:e.offsetX,offsetY:e.offsetY})),d=Math.min(gx,Math.max(1,i)),f={count:d,start:Uint32Array.from({length:d+1},(e,t)=>t*s),center:new Float64Array(d*s*3),shadow:new Float64Array(d*s*2),normal:new Float64Array(d*s*2),lightSide:new Float64Array(d*s)};for(let n=0;n<o;n+=1){let o={...t,stretch:a[n]},c=u[n];for(let t=0;t<i;t+=d){let n=Math.min(d,i-t),a={...f,count:n,start:f.start.subarray(0,n+1)};Eb(a,r.slice(t,t+n),o,l),_x+=n,Mb(a,e.offsetX,e.offsetY),c.center.set(a.center.subarray(0,n*s*3),t*s*3),c.shadow.set(a.shadow.subarray(0,n*s*2),t*s*2),c.normal.set(a.normal.subarray(0,n*s*2),t*s*2),c.lightSide.set(a.lightSide.subarray(0,n*s),t*s),yield}}let p=n?yield*Ox(e,t,n,u):void 0;p||(e.grid=a,e.tops=yield*Dx(u,i),e.levels={levels:u,stretches:a},yield);let m=yield*Fx(e,t,u,a);if(p){for(let e=0;e<o;e+=1)yield*jx(u[e],t,p,()=>[e,e,0]);if(m){let e=m.items.length;for(let n=0;n<e;n+=1)yield*jx(m.items[n],t,p,t=>Ax(a,m.knots[t*e+n]))}e.grid=a,e.tops=yield*Dx(u,i),e.levels={levels:u,stretches:a},yield}if(m){let t=m.items.length,n=new Float64Array(t*i);for(let e=0;e<t;e+=1){let t=m.items[e];for(let r=0;r<i;r+=1){let a=0;for(let e=t.start[r];e<t.start[r+1];e+=1)t.center[e*3+2]>a&&(a=t.center[e*3+2]);n[e*i+r]=a,(r+1)%gx===0&&(yield)}yield}e.layerTops=n}e.table=m?{levels:u,stretches:a,layers:m}:e.levels,p?.fix&&e.table&&(e.table.stackLift=p.fix)}function*Dx(e,t){let n=new Float64Array(e.length*t);for(let r=0;r<e.length;r+=1){let i=e[r];for(let e=0;e<t;e+=1){let a=0;for(let t=i.start[e];t<i.start[e+1];t+=1)i.center[t*3+2]>a&&(a=i.center[t*3+2]);n[r*t+e]=a,(e+1)%gx===0&&(yield)}}return n}function*Ox(e,t,n,r){let i=[];for(let a of r){let r=a.start[a.count],o=Float64Array.from(a.center.subarray(0,r*3));for(let t=0;t<r;t+=1)o[t*3]-=e.offsetX,o[t*3+1]-=e.offsetY;let s={...a,center:o},c,l=!1,u=e.controller.signal;for(Ng(Ab(s,t,n),u).then(e=>{c=e},e=>{Op(e)||console.error(e),l=!0}),yield;c===void 0&&!l;)yield`wait`;let d=c;i.push(d&&d.ok&&d.s.length>=r&&d.lift.length>=r?{s:d.s,lift:d.lift}:void 0)}return i.fix=yield*kx(e,t,n,r,i),i}function*kx(e,t,n,r,i){let a=r.length;if(a<2)return;let o=Math.floor(a/2),s=r[o],c=s.start[s.count],l=Float64Array.from(s.center.subarray(0,c*3));for(let t=0;t<c;t+=1)l[t*3]-=e.offsetX,l[t*3+1]-=e.offsetY;let u=Fm(Ab({...s,center:l},t,n));yield;let d=i[o],f=new Int32Array(c).fill(-1);for(let e=0;e<c;e+=1){let t=-1/0;for(let n=u.nbrStart[e];n<u.nbrStart[e+1];n+=1){let r=u.nbr[n],i=l[r*3+2]*(d?d.s[r]:1)+(d?d.lift[r]:0);i>t&&(t=i,f[e]=u.stitchOf[r])}}yield;let p=new Int32Array(c).fill(-1),m=new Int32Array(c).fill(-1),h=new Float32Array(c);for(let e=0;e<s.count;e+=1){let t=s.start[e],n=s.start[e+1],r=new Int32Array(n-t).fill(-1),i=-1;for(let e=t;e<n;e+=1)f[e]>=0&&(i=e),r[e-t]=i;i=-1;for(let e=n-1;e>=t;--e){f[e]>=0&&(i=e);let n=r[e-t],a=i;n>=0&&a>=0?(p[e]=f[n],m[e]=f[a],h[e]=a>n?(e-n)/(a-n):0):(n>=0||a>=0)&&(p[e]=m[e]=f[n>=0?n:a])}(e+1)%gx===0&&(yield)}let g=new Float32Array(c*a);for(let e=0;e<a;e+=1){let t=i[e];if(t)for(let n=0;n<c;n+=1)g[n*a+e]=t.lift[n]}let _=Math.tan(t.elevation),v=t.light.dir,y=_!==0&&Number.isFinite(_)?[-v.x/_,-v.y/_]:[0,0],b=new Float64Array(s.count);for(let e=0;e<s.count;e+=1){let t=0;for(let n=s.start[e];n<s.start[e+1];n+=1){let e=1/0,r=-1/0;for(let t=0;t<a;t+=1){let i=g[n*a+t];i<e&&(e=i),i>r&&(r=i)}p[n]>=0&&r-e>t&&(t=r-e)}b[e]=t}return{depL:p,depR:m,weight:h,lift:g,grid:Float64Array.from(px(t)),shadowShift:y,range:b}}function Ax(e,t){let n=e.length,r=Math.min(e[n-1],Math.max(e[0],Number.isFinite(t)?t:e[0])),i=0;for(let t=1;t<n-1;t+=1)r>=e[t]&&(i=t);let a=Math.min(n-1,i+1),o=e[a]-e[i];return[i,a,o>0?Math.min(1,Math.max(0,(r-e[i])/o)):0]}function*jx(e,t,n,r){let i=Math.tan(t.elevation),a=t.light.dir;for(let t=0;t<e.count;t+=1){let[o,s,c]=r(t),l=n[o],u=n[s];for(let n=e.start[t];n<e.start[t+1];n+=1){let t=l?l.s[n]:1,r=l?l.lift[n]:0,o=t+((u?u.s[n]:1)-t)*c,s=r+((u?u.lift[n]:0)-r)*c;(o!==1||s!==0)&&(e.center[n*3+2]=e.center[n*3+2]*o+s,kb(e,n,a,i))}(t+1)%gx===0&&(yield)}}var Mx=32,Nx=.1;function Px(e,t){return e<=0?t/4:(e+t)/2}function*Fx(e,t,n,r){let i=e.stitches,a=i.length,o=r.length;if(a===0||o<2||o>Mx||mb(t)||n.some(e=>e.count!==a))return;let s=ky(t);if(n.some(e=>e.start[a]!==a*s))return;let c,{reserve:l,...u}=xy(t.model),d=(n,r)=>{let a=n.length;if(a===0)return[];(!c||c.count<a)&&(c={count:a,start:Uint32Array.from({length:a+1},(e,t)=>t*s),center:new Float64Array(a*s*3),shadow:new Float64Array(a*s*2),normal:new Float64Array(a*s*2),lightSide:new Float64Array(a*s)});let o={...c,count:a,start:c.start.subarray(0,a+1)};if(Eb(o,n.map(e=>i[e]),t,u,r),_x+=a,o.start[a]!==a*s)throw Error(`stretchLayersSteps: 線の点の数が threadPoints でない`);return Mb(o,e.offsetX,e.offsetY),n.map((e,t)=>({e:r[t],center:o.center.slice(t*s*3,(t+1)*s*3),shadow:o.shadow.slice(t*s*2,(t+1)*s*2),normal:o.normal.slice(t*s*2,(t+1)*s*2),lightSide:o.lightSide.slice(t*s,(t+1)*s)}))},f=(e,t)=>{let i=n[e],a=t*s;return{e:r[e],center:i.center.slice(a*3,(a+s)*3),shadow:i.shadow.slice(a*2,(a+s)*2),normal:i.normal.slice(a*2,(a+s)*2),lightSide:i.lightSide.slice(a,a+s)}},p=(e,t,n)=>{let r=0;for(let i=0;i<e.center.length;i+=1){let a=Math.abs((e.center[i]+t.center[i])/2-n.center[i]);a<=r||(r=Number.isFinite(a)?a:1/0)}return r},m=[],h=[];for(let e=0;e<a;e+=1){m.push(Array.from({length:o},(t,n)=>f(n,e)));for(let t=0;t+1<o;t+=1)h.push({line:e,left:m[e][t],right:m[e][t+1]});(e+1)%gx===0&&(yield)}for(;h.length>0;){let e=new Map;for(let t=0;t<h.length;t+=gx){let n=h.slice(t,t+gx),r=d(n.map(e=>e.line),n.map(e=>Px(e.left.e,e.right.e)));n.forEach((t,n)=>{let i=p(t.left,t.right,r[n]);if(!(i>Nx))return;let a=e.get(t.line)??[];a.push({q:t,mid:r[n],error:i}),e.set(t.line,a)}),yield}let t=[],n=0;for(let[r,i]of e){let e=m[r];i.sort((e,t)=>t.error-e.error);for(let{q:n,mid:a}of i){if(e.length>=Mx)break;e.splice(e.indexOf(n.left)+1,0,a),t.push({line:r,left:n.left,right:a},{line:r,left:a,right:n.right})}n+=1,n%gx===0&&(yield)}h=t}let g=o;for(let e of m)e.length>g&&(g=e.length);let _=g,v=new Float32Array(a*_),y=[];for(let t=0;t<_;t+=1){let r={count:a,start:n[0].start.slice(),center:new Float64Array(a*s*3),shadow:new Float64Array(a*s*2),normal:new Float64Array(a*s*2),lightSide:new Float64Array(a*s),offsetX:e.offsetX,offsetY:e.offsetY};for(let e=0;e<a;e+=1){let n=m[e],i=n[Math.min(t,n.length-1)],a=e*s;r.center.set(i.center,a*3),r.shadow.set(i.shadow,a*2),r.normal.set(i.normal,a*2),r.lightSide.set(i.lightSide,a),v[e*_+t]=i.e,(e+1)%gx===0&&(yield)}y.push(r),yield}return{items:y,knots:v}}var Ix=4,Lx;function Rx(e,t,n){let r=e.stretchJob,i=e.localStitches,a=i.length;if(!r||r.stitches!==i||a===0||n===r.levels&&r.table!==r.levels)return;if(n.gpu)return e.renderer.stretchTop?.(n,t,sb(e.resolved.stretch,2));let o=n.layers;if(o&&n===r.table&&r.layerTops)return zx(o,r.layerTops,a,t,sb(e.resolved.stretch,2),n.stackLift);let s=r.grid,c=r.tops;if(!s||!c||c.length!==s.length*a)return;let l=s.length,u=sb(e.resolved.stretch,2),d=Math.min(Ix,a),f=new Int32Array(d).fill(-1),p=new Float64Array(d).fill(-1/0);for(let e=0;e<a;e+=1){let n=t!==void 0&&t.length===a?t[e]:u,r=Math.min(s[l-1],Math.max(s[0],Number.isFinite(n)?n:s[0])),i=0;for(let e=1;e<l-1;e+=1)r>=s[e]&&(i=e);let o=s[i+1]-s[i],m=o>0?Math.min(1,Math.max(0,(r-s[i])/o)):0,h=c[i*a+e],g=h+(c[(i+1)*a+e]-h)*m;if(!(g>p[d-1]))continue;let _=d-1;for(;_>0&&g>p[_-1];)p[_]=p[_-1],f[_]=f[_-1],--_;p[_]=g,f[_]=e}let m=ky(e.resolved);Lx&&Lx.start[1]===m||(Lx={count:1,start:Uint32Array.from([0,m]),center:new Float64Array(m*3),shadow:new Float64Array(m*2),normal:new Float64Array(m*2),lightSide:new Float64Array(m)});let h=Lx,{reserve:g,..._}=xy(e.resolved.model),v=0;for(let n of f){if(n<0)continue;let r=t!==void 0&&t.length===a?t[n]:u;Eb(h,[i[n]],e.resolved,_,[r]);for(let e=0;e<m;e+=1)h.center[e*3+2]>v&&(v=h.center[e*3+2])}return v}function zx(e,t,n,r,i,a){let o=e.items.length,s=e.knots,c=r!==void 0&&r.length===n,l=a&&c?(e,t)=>Bx(a,r,e,r[t]):void 0,u=Math.min(Ix,n),d=new Int32Array(u).fill(-1),f=new Float64Array(u).fill(-1/0),p=new Int32Array(u),m=new Float64Array(u);for(let e=0;e<n;e+=1){let c=r!==void 0&&r.length===n?r[e]:i,h=e*o,g=Math.min(s[h+o-1],Math.max(s[h],Number.isFinite(c)?c:s[h])),_=0;for(let e=1;e<o-1;e+=1)g>=s[h+e]&&s[h+e+1]>s[h+e]&&(_=e);let v=s[h+_],y=s[h+_+1],b=v<=0,x=b?Math.sqrt(Math.max(g,0)):g-v,S=b?Math.sqrt(Math.max(y,0)):y-v,C=S>0?Math.min(1,Math.max(0,x/S)):0,w=t[_*n+e],T=w+(t[(_+1)*n+e]-w)*C+(l&&a?.range?a.range[e]:0);if(!(T>f[u-1]))continue;let E=u-1;for(;E>0&&T>f[E-1];)f[E]=f[E-1],d[E]=d[E-1],p[E]=p[E-1],m[E]=m[E-1],--E;f[E]=T,d[E]=e,p[E]=_,m[E]=C}let h=0;for(let t=0;t<u;t+=1){let n=d[t];if(n<0)continue;let r=e.items[p[t]],i=e.items[p[t]+1],a=m[t];for(let e=r.start[n];e<r.start[n+1];e+=1){let t=r.center[e*3+2]+(i.center[e*3+2]-r.center[e*3+2])*a+(l?l(e,n):0);t>h&&(h=t)}}return h}function Bx(e,t,n,r){let i=e.grid.length,a=t=>{let[r,a,o]=Ax(e.grid,t),s=e.lift[n*i+r];return s+(e.lift[n*i+a]-s)*o},o=e.depL[n];if(o<0)return 0;let s=a(r),c=a(t[o])-s,l=e.depR[n];return c+((l<0?c:a(t[l])-s)-c)*e.weight[n]}function Vx(e){let t=e.resolved,n=xb(t),r=[n,t.k,t.heightMode,t.heightMax,t.stitchLayout],i=e.flowL0;if(i&&Uy(i.stitches,e.localStitches)&&Pb(i.key,r))return i.l0;let a=Float64Array.from(e.localStitches,e=>A(e,Sb(Math.hypot(e.b.x-e.a.x,e.b.y-e.a.y),t,n)));return e.flowL0={stitches:e.localStitches,key:r,l0:a},a}function Hx(e,t,n,r,i){if(t.count!==e.localStitches.length)return t;let a=Wx(e,n,r,i);return a?{...t,flow:a}:t}function Ux(e,t,n,r,i,a){let o=e.resolved,s=[r,i,a,o.stretchGroup,o.stretch,o.stretchMode,vb(o),o.material,o.fuzzAmount],c=e.cameraFlow;if(c&&c.key===n&&c.source===t&&Pb(c.inputs,s))return c.items;let l=Hx(e,t,r,i,a);return e.cameraFlow={key:n,source:t,inputs:s,items:l},l}function Wx(e,t,n,r){let i=e.resolved;if(!(Number.isFinite(i.fuzzAmount)&&i.fuzzAmount>0)&&i.material!==`fiber`)return;let a=e.localStitches.length;return{stretches:t!==void 0&&t.length===a?t:new Float64Array(a).fill(sb(i.stretch,2)),l0:Vx(e),mode:_b(i)?`ratio`:`absolute`,unit:vb(i),order:n,starts:r,group:i.stretchGroup}}function Gx(e){return e.stretches?Array.from(e.stretches):e.localStitches.map(()=>e.resolved.stretch)}function Kx(e){let t=e.resolved.fuzzAmount;return e.snapshot?.stitchLayout===`line`&&!(Number.isFinite(t)&&t>0)}function qx(e){if(!mx(e)||mb(e.resolved)||e.renderer.prepareStretch===void 0)return!1;let t=e.renderer.stretchStyleUsable;return t===void 0||t(Ky(e,u(e.resolved)))}function Jx(e){if(!qx(e))return!1;let t=xx(e);return t.table!==void 0&&e.renderer.stretchReady?.(t.table,Ky(e,u(e.resolved)))===!0}function Yx(e,t){let n=e.renderer;if(!qx(e)||!n.prepareStretch)return`refused`;let r=xx(e),i=Ky(e,u(e.resolved)),a=Kx(e);if(wx(e,r),r.gpu&&r.table)return n.prepareStretch(r.table,i,t);for(;!r.table&&t();){if(a&&r.levels&&n.stretchReady?.(r.levels,i)!==!0){if(n.prepareStretch(r.levels,i,t)===`refused`)return`refused`;continue}let e=r.steps.next();if(e.done&&!r.table)return`refused`;if(e.value===`wait`)break}return r.table?n.prepareStretch(r.table,i,t):`pending`}var Xx=!1,Zx=!1;function Qx(){if(Zx||typeof window>`u`||typeof window.addEventListener!=`function`)return;Zx=!0;let e=()=>{Xx=!0};for(let t of[`pointerdown`,`keydown`,`input`])window.addEventListener(t,e,{capture:!0,passive:!0})}var $x=!1;function eS(e){$x=e}function tS(){return(globalThis.document?.querySelector(`body > details`))?.matches(`:hover`)===!0}function nS(){let e=globalThis.navigator?.scheduling;return typeof e?.isInputPending==`function`&&e.isInputPending()===!0}var rS=12,iS=4;function aS(e){if(e.stretchIdle||!qx(e))return;e.stretchIdle=!0,Qx();let t=t=>{if(e.stretchIdle=!1,Xx){Xx=!1,aS(e);return}let n=performance.now(),r=_x,i=t&&!t.didTimeout?rS:iS,a=()=>{if(Xx||nS()||_x-r+gx>512)return!1;let e=performance.now()-n;return e>=i?!1:!t||t.didTimeout||t.timeRemaining()>1||e===0},o;try{o=Yx(e,a)}catch(e){console.error(e),o=`refused`}if(o===`pending`){aS(e);return}let s=e.stretchWaiters;e.stretchWaiters=void 0;for(let t of s??[])t(o===`ready`&&Jx(e))},n=globalThis.requestIdleCallback;typeof n==`function`?n.call(globalThis,t,{timeout:200}):setTimeout(()=>t(),16)}var oS=new WeakMap,sS=new WeakMap;function cS(e,t,n,r){let i=n??document.querySelector(`canvas`);if(!i)return;let a=Zy.get(i);if(!a?.snapshot)return;a.stretchFrameSeq+=1,a.resolved={...a.resolved,stretch:sb(e,2)},a.stretches=!t&&r!==void 0&&r.length===a.localStitches.length?Float64Array.from(r,e=>sb(e,2)):void 0,a.itemsCache=void 0;let o=Ky(a,u(a.resolved)),s=a.snapshot,c=!1,l;if(!t&&mx(a)&&qx(a)){let e=xx(a);if(e.table&&a.renderer.stretchReady?.(e.table,o)===!0)l=e.table;else if(Kx(a)&&!e.gpu&&!a.stack){for(;!e.levels&&!e.steps.next().done;);e.levels&&a.renderer.prepareStretch?.(e.levels,o,()=>!0,!0)===`ready`&&(l=e.levels)}(l===void 0||l!==e.table)&&aS(a)}if(oS.get(i)===`cpu`&&(l=void 0),l){let e=a.stretches?Float32Array.from(a.stretches):void 0,t=Wx(a,a.stretches,s.stitchOrder,s.stitchSectionStarts),n=Rx(a,a.stretches,l);c=a.renderer.drawStretch?.(l,{e:a.resolved.stretch,lines:e,...t?{flow:t}:{},...n===void 0?{}:{zLimit:n}},o)===!0}if(c){let e=a.resolved,t=a.stretches,n=a.localStitches,r=a.stack,i=a.offsetX,o=a.offsetY;s.peek=()=>{let s=(a.levelStage??=Hb()).buildCached(n,e,t,r);return Mb(s,i,o),Wb(s)}}else{let e=a.stretchFrameSeq,n=()=>{a.typedItems=a.itemsStage.buildCached(a.localStitches,a.resolved,a.stretches,a.stack,()=>{a.stretchFrameSeq===e&&Zy.get(i)===a&&a.snapshot===s&&n()}),Mb(a.typedItems,a.offsetX,a.offsetY);let r=Hx(a,a.typedItems,a.stretches,s.stitchOrder,s.stitchSectionStarts);a.renderer.drawTyped(Xy(r,a.resolved.threadShow),Ky(a,u(a.resolved)));let o=a.localStitches,c=a.resolved,l=a.stretches,d=a.stack,f=a.offsetX,p=a.offsetY;s.peek=()=>{let e=(a.levelStage??=Hb()).buildCached(o,c,l,d);return Mb(e,f,p),Wb(e)},t&&(s.items=Wb(a.typedItems))};n()}return sS.set(i,c?`table`:`cpu`),s.params.stretch=a.resolved.stretch,s.animFrames+=1,s.playing=!t,s.typedAllocations=a.itemsStage.allocations,s}function lS(e){let t={};for(let n of Array.from(e.attributes))t[n.name]=n.value;return{tag:e.localName,attrs:t,children:Array.from(e.children,lS)}}function uS(e){if(typeof e!=`string`||e.trim()===``)return null;let t;try{t=new DOMParser().parseFromString(e,`image/svg+xml`)}catch{return null}if(t.getElementsByTagName(`parsererror`).length>0)return null;let n=t.documentElement;return!n||n.localName!==`svg`?null:lS(n)}function dS(e){let t=uS(e);return t?{q:Nd(t),notes:Pd(t)}:{q:null,notes:[`SVG として読めなかった`]}}var fS=1,pS=2,mS=class{bytes=[];unsigned(e){let t=e;for(;t>=128;)this.bytes.push(t%128|128),t=Math.floor(t/128);this.bytes.push(t)}signed(e){let t=e<0,n=Math.abs(e),r=n%64;n=Math.floor(n/64),this.bytes.push(r|(t?64:0)|(n>0?128:0)),n>0&&this.unsigned(n)}byte(e){this.bytes.push(e)}result(){return Uint8Array.from(this.bytes)}},hS=class extends Error{},gS=class{bytes;at=0;constructor(e){this.bytes=e}get remaining(){return this.bytes.length-this.at}byte(){if(this.at>=this.bytes.length)throw new hS;return this.bytes[this.at++]}more(e,t){let n=e,r=t;for(;;){let e=this.byte();if(n+=(e&127)*r,!Number.isSafeInteger(n))throw new hS;if(!(e&128))return n;if(r*=128,r>2**53-1)throw new hS}}unsigned(){return this.more(0,1)}signed(){let e=this.byte(),t=e&128?this.more(e&63,64):e&63;return e&64?t===0?0:-t:t}done(){return this.at===this.bytes.length}};function _S(e,t){let n=new mS;n.byte(t.length>0?pS:fS),n.unsigned(e.width),n.unsigned(e.height),n.unsigned(e.lines.length);for(let t of e.lines){n.byte(+!!t.closed),n.unsigned(t.ops.length);for(let e of t.ops)n.byte(+(e===`C`));for(let e=0;e<t.pts.length;e+=1)n.signed(t.pts[e])}if(t.length>0){n.unsigned(t.length);for(let e of t)n.byte(e)}return n.result()}function vS(e){let t=new gS(e),n=t.byte();if(n!==fS&&n!==pS)throw new hS;let r=t.unsigned(),i=t.unsigned(),a=t.unsigned();if(a*4>t.remaining)throw new hS;let o=[];for(let e=0;e<a;e+=1){let e=t.byte();if(e!==0&&e!==1)throw new hS;let n=t.unsigned();if(n>t.remaining)throw new hS;let r=``,i=2;for(let e=0;e<n;e+=1){let e=t.byte();if(e===0)r+=`L`,i+=2;else if(e===1)r+=`C`,i+=6;else throw new hS}if(i>t.remaining)throw new hS;let a=Array(i);for(let e=0;e<i;e+=1)a[e]=t.signed();o.push({closed:e===1,ops:r,pts:a})}let s=[];if(n===pS){let e=t.unsigned();if(e===0||e>Ad.length)throw new hS;let n=new Set;for(let r=0;r<e;r+=1){let e=t.byte();if(e>=Ad.length||n.has(e))throw new hS;n.add(e),s.push(Ad[e])}}if(!t.done())throw new hS;return{q:{width:r,height:i,lines:o},notes:s}}var yS=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`,bS=new Map(Array.from(yS,(e,t)=>[e,t]));function xS(e){let t=``;for(let n=0;n<e.length;n+=3){let r=e[n],i=n+1<e.length?e[n+1]:0,a=n+2<e.length?e[n+2]:0,o=r<<16|i<<8|a;t+=yS[o>>18&63]+yS[o>>12&63],n+1<e.length&&(t+=yS[o>>6&63]),n+2<e.length&&(t+=yS[o&63])}return t}function SS(e){if(e.length%4==1)return null;let t=new Uint8Array(Math.floor(e.length*3/4)),n=0,r=0,i=0;for(let a of e){let e=bS.get(a);if(e===void 0)return null;r=(r<<6|e)&16777215,n+=6,n>=8&&(n-=8,t[i++]=r>>n&255)}return i===t.length?t:null}async function CS(e,t){let n=new Blob([e]).stream().pipeThrough(t);return new Uint8Array(await new Response(n).arrayBuffer())}async function wS(e,t=[]){let n=[];for(let e of t){let t=Ad.indexOf(e);t>=0&&!n.includes(t)&&n.push(t)}return xS(await CS(_S(e,n),new CompressionStream(`deflate-raw`)))}async function TS(e){try{if(typeof e!=`string`||e===``)return null;let t=SS(e);return!t||t.length===0?null:vS(await CS(t,new DecompressionStream(`deflate-raw`)))}catch{return null}}var ES=[[`bezier`,`ベジェ`],[`catenary`,`懸垂線`],[`arch`,`倒れるアーチ`],[`wire`,`張り`]],DS=[[`する`,`し`],[`切る`,`切り`],[`足す`,`足し`],[`揃える`,`揃え`],[`削る`,`削り`],[`見せる`,`見せ`]];function OS(e){for(let[t,n]of DS)if(e.endsWith(t))return e.slice(0,e.length-t.length)+n;throw Error(`連用形の表に無い終わりの節: ${e}`)}var kS=(e,t,n,r=[])=>({kind:e,end:t,joint:OS(t),text:``,holds:n,selects:r}),AS=(e,t,n=[])=>kS(`config`,e,t,n),jS=(e,t,n=[])=>kS(`amount`,e,t,n),MS=(e,t)=>({kind:`dim`,end:``,joint:``,text:e,holds:t,selects:[]}),NS=e=>Number.isFinite(e)&&e>0;function PS(e){let t=xy(e.model);return ES.find(([e])=>xy(e)===t)?.[0]??`bezier`}var FS=e=>e.printShow===`on`?`on`:`off`,IS=e=>e.threadShow===`off`?`off`:`on`,LS=e=>e.section===`band`,RS=e=>e.material===`silk`,zS=e=>e.material===`rubber`,BS=e=>e.material===`glass`,VS=e=>e.material===`irid`,HS=e=>e.material===`neon`,US=e=>e.material===`fiber`,WS=e=>RS(e)?`silk`:zS(e)?`rubber`:BS(e)?`glass`:VS(e)?`irid`:HS(e)?`neon`:US(e)?`fiber`:`standard`,GS=e=>e.glassDispersionMode===`shift`?`shift`:e.glassDispersionMode===`plate`?`plate`:`trt`,KS=e=>e.glassMode===`scatter`?`scatter`:`absorb`,qS=e=>e.stitchLayout===`flow`?`flow`:e.stitchLayout===`stroke`?`stroke`:e.stitchLayout===`line`?`line`:`flat`,JS=e=>e.linePlace===`corner`?`corner`:`even`,YS=e=>e.lineSource===`svg`?`svg`:`text`,XS=e=>e.strokeOver===`on`?`on`:`off`,ZS=e=>e.strokeOverlap===`stack`?`stack`:`exclusive`,QS=e=>e.strokeOverTrim===`off`?`off`:`on`,$S=e=>e.strokePhase===`off`?`off`:`on`,eC=e=>e.strokeTipFill===`off`?`off`:`on`,tC=e=>e.strokeTCut===`on`?`on`:`off`,nC=e=>e.strokeSource===`kanjivg`?`kanjivg`:`outline`,rC=e=>e.heightMode===`free`?`free`:`gap`,iC=e=>e.stretchOrder!==`together`,aC=e=>Number.isFinite(e.stretchPull)?e.stretchPull:Q.stretchPull,oC=e=>Number.isFinite(e.stretchPullDelay)?e.stretchPullDelay:Q.stretchPullDelay,sC=e=>e.stretchMode!==`absolute`,cC=e=>e.stretchTiming===`duration`||e.stretchTiming===`smooth`?e.stretchTiming:`speed`,lC=e=>cC(e)===`speed`,uC=e=>cC(e)===`smooth`,dC=e=>e.stretchGroup===`section`,fC=[MS(`WebGL で描くときだけ効く`,({webgl:e})=>e!==!1)],pC=AS(`断面を帯にする`,({params:e})=>LS(e),[`section`]),mC=AS(`断面を丸にする`,({params:e})=>!LS(e),[`section`]),hC=AS(`素材をガラス以外にする`,({params:e})=>!BS(e),[`material`]),gC={kind:`config`,end:``,joint:``,text:`標準の素材には照りが無いので効かない(シルク・ゴムは素材の鋭さのつまみが効く)`,holds:()=>!1,selects:[]},_C=jS(`伸びを 0 より大きくする`,({params:e})=>NS(e.stretch)),vC=[AS(`形を張りにする`,({params:e})=>PS(e)===`wire`,[`model`]),_C],yC=jS(`たわみの上限を 0 より大きくする`,({params:e})=>NS(e.wireSmax)),bC=[...vC,yC],xC=[...vC,jS(`輪の傾きか重力と布の角を 0 より大きくする`,({params:e})=>NS(e.twist)||NS(e.gravityBeta)),jS(`輪の傾きかたわみの上限を 0 より大きくする`,({params:e})=>NS(e.twist)||NS(e.wireSmax))],SC=[...vC,jS(`重力と布の角を 90° より小さくする`,({params:e})=>e.gravityBeta<Math.PI/2-1e-9),yC],CC=[...fC,AS(`下絵を見せる`,({params:e})=>FS(e)===`on`,[`printShow`])],wC=[AS(`縫い目の敷き方を線に沿う以外にする`,({params:e})=>qS(e)!==`line`,[`stitchLayout`])],TC=[AS(`縫い目の敷き方を線に沿うにする`,({params:e})=>qS(e)===`line`,[`stitchLayout`])],EC=[...TC,AS(`線の出どころを SVG の線にする`,({params:e})=>YS(e)===`svg`,[`lineSource`])],DC=[...CC,...EC,MS(`SVG の線で縫えたときだけ効く。今は字の輪郭で縫っている`,e=>e.lineSourceDrawn!==`text`)],OC=[...TC,AS(`針の落とし方を角に合わせるにする`,({params:e})=>JS(e)===`corner`,[`linePlace`])],kC=[AS(`縫い目の敷き方を流れにする`,({params:e})=>qS(e)===`flow`,[`stitchLayout`])],AC=[AS(`縫い目の敷き方を流れか画にする`,({params:e})=>{let t=qS(e);return t===`flow`||t===`stroke`},[`stitchLayout`])],jC=[AS(`縫い目の敷き方を画にする`,({params:e})=>qS(e)===`stroke`,[`stitchLayout`])],MC=[...jC,AS(`交わりの重ねを重ねるにする`,({params:e})=>ZS(e)===`stack`,[`strokeOverlap`])],NC=[...jC,AS(`交わりの重ねを重ねるにするか交わりの上の画を削る`,({params:e})=>ZS(e)===`stack`||QS(e)===`on`,[`strokeOverlap`,`strokeOverTrim`])],PC=[...jC,AS(`交わりの重ねを重ねないにする`,({params:e})=>ZS(e)!==`stack`,[`strokeOverlap`]),jS(`画の向きのぼかしを Infinity にする`,({params:e})=>e.strokeSigma===1/0)],FC=[...PC,AS(`画の糸の並びを揃える`,({params:e})=>$S(e)===`on`,[`strokePhase`])],IC=[...FC,AS(`先端に糸を足す`,({params:e})=>eC(e)===`on`,[`strokeTipFill`])],LC=[...jC,AS(`T 字・角で画の受け持ちを切る`,({params:e})=>tC(e)===`on`,[`strokeTCut`])],RC=[...jC,AS(`画の出どころを書き順のデータにする`,({params:e})=>nC(e)===`kanjivg`,[`strokeSource`])],zC=e=>qS(e.params)===`stroke`&&nC(e.params)===`kanjivg`?`書き順のデータの無い字にだけ効く`:null,BC=[AS(`時間の決め方をなめらかにする`,({params:e})=>uC(e),[`stretchTiming`])],VC=[mC,...fC],HC=[...VC,jS(`撚りの濃さを 0 より大きくする`,({params:e})=>NS(e.ply))],UC=[...HC,AS(`撚りの表し方を溝の凹凸にする`,({params:e})=>e.plyMode===`normal`,[`plyMode`])],WC=[...UC,AS(`溝の形を切れ込みにする`,({params:e})=>e.plyProfile===`notch`,[`plyProfile`])],GC=[...fC,AS(`素材をゴムにする`,({params:e})=>zS(e),[`material`])],KC=[...fC,AS(`素材を玉虫にする`,({params:e})=>VS(e),[`material`])],qC=e=>Number.isFinite(e.iridLayer)?e.iridLayer:1,JC=[...KC,jS(`玉虫の膜の重ねを 1 より小さくする`,({params:e})=>qC(e)<1)],YC=[...KC,jS(`玉虫の膜の重ねを 0 より大きくする`,({params:e})=>qC(e)>0)],XC=[...fC,AS(`素材をネオンにする`,({params:e})=>HS(e),[`material`])],ZC=(e,t)=>Number.isFinite(e)?e:t,QC=[...XC,jS(`ネオンの光の強さを 1 より大きくする`,({params:e})=>ZC(e.neonIntensity,Q.neonIntensity)>1)],$C=[...XC,jS(`ネオンの芯の混ぜを 0 より大きくする`,({params:e})=>ZC(e.neonCoreMix,Q.neonCoreMix)>0)],ew=[...XC,mC],tw=[...ew,AS(`光彩の混ぜを寄せ以外にする`,({params:e})=>e.glowBlend!==`tint`,[`glowBlend`])],nw=e=>ZC(e.glowStrength,Q.glowStrength),rw=[...ew,jS(`光彩の強さか光彩の照らしの強さを 0 より大きくする`,({params:e})=>nw(e)>0||ZC(e.glowIllum,Q.glowIllum)>0),jS(`光彩の強さを 0 より大きくするか光彩の混ぜを寄せ以外にする`,({params:e})=>nw(e)>0||e.glowBlend!==`tint`,[`glowBlend`])],iw=[...fC,AS(`素材を光ファイバーにする`,({params:e})=>US(e),[`material`])],aw=[...iw,mC],ow=[...aw,jS(`光ファイバーの曲がりの漏れを 0 より大きくする`,({params:e})=>ZC(e.fiberLeak,Q.fiberLeak)>0)],sw=[...fC,AS(`素材をガラスにする`,({params:e})=>BS(e),[`material`])],cw=[...sw,AS(`ガラスの分光の作り方を照りのずらしにする`,({params:e})=>GS(e)===`shift`,[`glassDispersionMode`])],lw=[...sw,pC],uw=[...lw,AS(`ガラスの透け方を散乱にする`,({params:e})=>KS(e)===`scatter`,[`glassMode`])],dw=[pC,AS(`素材をガラス以外にする`,e=>!(e.webgl!==!1&&BS(e.params)),[`material`])],fw=[...sw,mC],pw=[...fC,pC],mw=[...fC,AS(`素材をシルクにする`,({params:e})=>RS(e),[`material`])],hw=jS(`ガラスの影の透けを 1 より小さくする`,({params:e})=>!BS(e)||!(Number.isFinite(e.glassShadowClear)&&e.glassShadowClear>=1),[`material`]),gw=MS(`光ファイバー以外の素材でだけ効く。光ファイバーの毛は後の項目`,({params:e})=>!US(e)),_w=[...fC,gw],vw=jS(`毛羽の量を 0 より大きくする`,({params:e})=>NS(e.fuzzAmount)),yw=[..._w,vw],bw=[...yw,hw],xw=jS(`影の強さを 0 より大きくする`,({params:e})=>NS(e.shadowStrength)),Sw=jS(`光源の大きさを 0 より大きくする`,({params:e})=>NS(e.lightSize)),Cw=[mC,...fC,hC,xw],ww=[...Cw,Sw],Tw=[...bw,jS(`毛の影の強さを 0 より大きくする`,({params:e})=>NS(e.fuzzShadow)),xw],Ew=[...Tw,Sw],Dw=fC,Ow=`伸びの順を順番にする`,kw=AS(Ow,({params:e})=>iC(e),[`stretchOrder`]),Aw=AS(`時間の決め方を一定の時間にする`,({params:e})=>cC(e)===`duration`,[`stretchTiming`]),jw={printShow:fC,printColor:CC,printOpacity:CC,angle:wC,pitch:wC,step:wC,minLen:wC,gravityBeta:bC,twist:[jS(`伸びを 0 より大きくする`,({params:e})=>PS(e)!==`wire`||NS(e.stretch),[`model`])],align:xC,gravityAlpha:SC,wireSmax:vC,wireLref:bC,alignScale:[...xC,jS(`向きの揃いを 0 より大きくする`,({params:e})=>NS(e.align))],phiMax:[AS(`形をベジェか倒れるアーチにする`,({params:e})=>{let t=PS(e);return t===`bezier`||t===`arch`},[`model`]),_C],p:[AS(`形を懸垂線か倒れるアーチにする`,({params:e})=>{let t=PS(e);return t===`catenary`||t===`arch`},[`model`])],phiRef:[AS(`形を懸垂線以外にする`,({params:e})=>PS(e)!==`catenary`,[`model`]),_C,jS(`倒れの上限を 0 より大きくする`,({params:e})=>PS(e)===`wire`||NS(e.phiMax),[`model`]),jS(`輪の傾きかたわみの上限を 0 より大きくする`,({params:e})=>PS(e)!==`wire`||NS(e.twist)||NS(e.wireSmax),[`model`])],ply:VC,lightSize:fC,lightAzimuth:[jS(`光の高さを 90° より小さくする`,({params:e})=>e.elevation<Math.PI/2-1e-9)],shadowCoreDownscale:Cw,shadowPenumbraDownscale:ww,plyPitch:HC,plySlope:HC,plyContrast:HC,plyMode:HC,plyProfile:UC,plyGain:UC,plyNotch:WC,shininess:[...fC,gC],material:fC,heightMode:wC,heightMax:[AS(`縫い目の敷き方を線に沿うにするか高さの決め方を上限で抑えるにする`,({params:e})=>qS(e)===`line`||rC(e)===`free`,[`stitchLayout`,`heightMode`])],flowSigma:kC,flowCoherence:AC,flowStop:AC,flowTurn:AC,flowSplit:AC,strokePrune:jC,strokeMerge:jC,strokeJoin:jC,strokeReach:jC,strokeOver:jC,strokeRow:jC,strokeSigma:jC,strokeOverlap:jC,strokeOverlapBend:NC,strokeOverlapBack:NC,strokeOverlapPress:MC,strokeOverTrim:jC,strokePhase:PC,strokePhaseAngle:FC,strokeEdgeInset:FC,strokePhaseSpread:FC,strokePhaseStretch:FC,strokeTipFill:FC,strokeTipGap:IC,strokeTipStop:IC,strokeTCut:jC,strokeTBack:LC,strokeCornerMinSep:LC,strokeRunLen:jC,lineStitch:TC,lineGap:TC,lineMinLength:TC,linePlace:TC,lineCornerAngle:OC,lineCornerWindow:OC,lineSource:TC,lineSvgSize:EC,lineFlatten:EC,lineCloseGap:EC,printWidth:DC,strokeSource:jC,strokeFoldBend:RC,strokeTurnMax:RC,strokeFoldWindow:RC,strokeFoldMinBox:RC,strokeFitGlobalIter:RC,strokeFitGlobalReach:RC,strokeFitSearch:RC,strokeFitSearchCost:RC,strokeFitStrokeIter:RC,strokeFitStrokeReach:RC,strokeFitAngle:RC,strokeFitSnapIter:RC,strokeFitSnapReach:RC,strokeFitSmooth:RC,strokeFitTip:RC,strokeFitJoinReach:RC,strokeFitJoinBand:RC,strokeFitCrossTol:RC,mergeGap:[AS(`縫い目の敷き方を平行にする`,({params:e})=>qS(e)===`flat`,[`stitchLayout`])],shadowRatio:[...wC,AS(`高さの決め方を隙間で抑えるにする`,({params:e})=>rC(e)===`gap`,[`heightMode`])],iridThickness:KC,iridRange:KC,iridEta:KC,iridMix:JC,iridLayer:KC,iridFilm:YC,iridGloss:KC,iridSharpness:KC,neonIntensity:XC,neonWhite:QC,neonCoreMix:XC,neonCore:$C,glowStrength:ew,glowBlend:ew,glowIllum:tw,glowRadius:rw,glowScale:rw,fiberTint:aw,fiberRim:aw,fiberLeak:aw,fiberBendRadius:ow,fiberLeakWidth:ow,fiberShadowClear:iw,fiberExit:aw,fiberExitWidth:aw,silkGloss:mw,silkSharpness:mw,silkShift:mw,silkStreak:mw,silkDim:mw,rubberGloss:GC,rubberSharpness:GC,rubberRim:GC,glassColor:lw,bandFront:dw,bandBack:dw,glassTint:sw,glassMode:lw,glassHaze:uw,glassEdge:sw,glassMirror:sw,glassGloss:sw,glassSharpness:sw,glassEta:sw,glassDispersion:sw,glassSecondGloss:sw,glassSecondWidth:sw,glassDispersionMode:sw,glassSecondShift:cw,glassShadowClear:sw,glassCausticGain:fw,glassCausticSamples:fw,glassCausticBend:fw,fuzzAmount:_w,fuzzLength:yw,fuzzCurl:yw,fuzzLean:yw,fuzzWidth:yw,fuzzOpacity:yw,fuzzRootDark:yw,fuzzTolerance:yw,fuzzShadow:bw,fuzzShadowDownscale:Tw,fuzzShadowTolerance:Tw,fuzzShadowTaps:Ew,fuzzFlowReach:yw,fuzzHoleWindow:yw,glassHairLayerAbove:[...sw,vw],bandThickness:pw,width:[jS(`毛羽の量を 0 より大きくする`,({params:e})=>!LS(e)||NS(e.fuzzAmount),[`section`,`material`])],threadColor:[mC],bandWidth:[pC],cameraDragTilt:Dw,cameraDragTurn:Dw,cameraWheelZoom:Dw,cameraFov:fC,threadWiden:fC,threadMinRadius:fC,tuckRatio:fC,stretchDuration:[Aw,AS(`伸びの順を同時にする`,({params:e})=>!iC(e),[`stretchOrder`])],stretchLineDuration:[Aw,kw],stretchSpeed:[AS(`時間の決め方を同じ速さにする`,({params:e})=>cC(e)!==`duration`,[`stretchTiming`]),AS(Ow,({params:e})=>!uC(e)||iC(e),[`stretchTiming`,`stretchOrder`]),jS(`引かれの強さを 0 より大きくする`,({params:e})=>!uC(e)||aC(e)>0),jS(`引かれの遅れを 0 より大きくする`,({params:e})=>!uC(e)||oC(e)>0)],stitchStyle:[...wC,kw],stretchPull:[kw],stretchPullDelay:[kw,jS(`引かれの強さを 0 より大きくする`,({params:e})=>aC(e)>0)],stretchSmoothAccel:BC,stretchSmoothDecay:BC,stretchSmoothSnap:BC,stretchSectionLag:[AS(`再生の区切りを区画ごとにする`,({params:e})=>dC(e),[`stretchGroup`])],stretchUnit:[AS(`伸びの測り方を絶対値にする`,({params:e})=>!sC(e),[`stretchMode`])]};function Mw(e,t){return jw[e]?.find(e=>!e.holds(t))??null}function Nw(e){if(e.length===0)return``;let t=e[e.length-1];return[...e.slice(0,-1).map(e=>`${e.joint}、`),`${t.end}と`].join(``)}function Pw(e,t){let n=Mw(e,t);if(n===null)return null;if(n.kind===`dim`)return n.text;let r=jw[e].filter(e=>e.kind!==`dim`&&!e.holds(t)),i=r.find(e=>e.end===``);return i?i.text:`${Nw(r)}効く`}var Fw=new Set([`shininess`]),Iw=Object.keys(jw);function Lw(e,t){let n={params:t,webgl:void 0};return(jw[e]??[]).filter(e=>e.kind!==`dim`&&!e.holds(n))}function Rw(e,t,n){let r=new Set;for(let i of Iw){let a=Lw(i,e);a.length!==0&&(a.some(e=>e.kind===`config`)||n.kind===`all`||n.kind===`select`&&jw[i].some(e=>e.selects.includes(n.key))||t.has(i))&&r.add(i)}return r}function zw(e,t){let n=new Map;for(let r of Iw){if(!t.has(r)||Fw.has(r))continue;let i=Lw(r,e),a=i.map(e=>e.end).join(`\0`),o=n.get(a)??{missing:i,keys:[]};o.keys.push(r),n.set(a,o)}return[...n.values()].map(({missing:e,keys:t})=>({text:`${Nw(e)}、${t.length} 個出る`,keys:t}))}var Bw=`ネオンでは影にだけ効く`,Vw=`ネオンでは影と糸の高さにだけ効く`,Hw={shade:e=>e.webgl!==!1&&BS(e.params)?`ガラスでは影にだけ効く`:e.webgl!==!1&&HS(e.params)?Bw:null,lightAzimuth:e=>e.webgl!==!1&&HS(e.params)?Bw:null,elevation:e=>e.webgl!==!1&&HS(e.params)?qS(e.params)!==`line`&&rC(e.params)===`gap`?Vw:Bw:null,material:e=>e.materialNote??null,fuzzAmount:e=>NS(e.params.fuzzAmount)?e.hairNote??null:null,glassHairLayerAbove:e=>BS(e.params)&&NS(e.params.fuzzAmount)?e.glassHairLayerNote??null:null,stitchLayout:e=>qS(e.params)===`flat`?null:e.stitchLayoutNote??null,lineSource:e=>qS(e.params)===`line`?e.lineSourceNote??null:null,strokeOverlap:e=>qS(e.params)===`stroke`?e.strokeOverlapNote??null:null,strokeSource:e=>qS(e.params)===`stroke`&&nC(e.params)===`kanjivg`?e.strokeSourceNote??null:null,strokePrune:zC,strokeMerge:zC,strokeJoin:zC,strokeRow:zC,glassDispersionMode:e=>e.webgl!==!1&&BS(e.params)&&!LS(e.params)&&GS(e.params)===`plate`?`平行な板は断面が帯のときだけ効く。断面が丸のときは跳ね返りの屈折で描く`:null,stretchGroup:e=>e.webgl!==!1&&US(e.params)&&!LS(e.params)&&ZC(e.params.fiberExit,Q.fiberExit)>0?`光ファイバーでは出口の数も変える`:null,stretchSpeed:e=>uC(e.params)?`なめらかでは、縫い目の動きの重なりにだけ効く`:null},Uw=`lineSvg`,Ww=`text.font.background.pitch.width.angle.stitchLayout.flowSigma.flowCoherence.flowStop.flowTurn.flowSplit.strokePrune.strokeMerge.strokeJoin.strokeReach.strokeOver.strokeRow.strokeSigma.strokeOverlap.strokeOverlapBend.strokeOverlapBack.strokeOverlapPress.strokeOverTrim.strokePhase.strokePhaseAngle.strokeEdgeInset.strokePhaseSpread.strokePhaseStretch.strokeTipFill.strokeTipGap.strokeTipStop.strokeTCut.strokeTBack.strokeCornerMinSep.strokeRunLen.lineStitch.lineGap.lineMinLength.linePlace.lineCornerAngle.lineCornerWindow.lineSource.lineSvgSize.lineFlatten.lineCloseGap.threadShow.printShow.printColor.printOpacity.printWidth.strokeSource.strokeFoldBend.strokeTurnMax.strokeFoldWindow.strokeFoldMinBox.strokeFitGlobalIter.strokeFitGlobalReach.strokeFitSearch.strokeFitSearchCost.strokeFitStrokeIter.strokeFitStrokeReach.strokeFitAngle.strokeFitSnapIter.strokeFitSnapReach.strokeFitSmooth.strokeFitTip.strokeFitJoinReach.strokeFitJoinBand.strokeFitCrossTol.threadColor.model.stretch.stretchMode.stretchUnit.stretchTiming.stretchSpeed.stretchSmoothAccel.stretchSmoothDecay.stretchSmoothSnap.stretchGroup.stretchSectionLag.stretchDuration.stretchOrder.stretchLineDuration.stitchStyle.stretchPull.stretchPullDelay.twist.align.p.phiMax.phiRef.gravityBeta.gravityAlpha.wireSmax.wireLref.lightAzimuth.elevation.shadowStrength.lightSize.shadowPenumbraDownscale.shadowCoreDownscale.heightMode.shadowRatio.k.heightMax.shade.ply.plyPitch.plySlope.shininess.plyContrast.plyMode.plyProfile.plyGain.plyNotch.step.mergeGap.minLen.alignScale.section.bandWidth.bandFront.bandBack.bandThickness.material.silkGloss.silkSharpness.silkShift.silkStreak.silkDim.rubberGloss.rubberSharpness.rubberRim.glassColor.glassTint.glassMode.glassHaze.glassEdge.glassMirror.glassGloss.glassSharpness.glassEta.glassDispersionMode.glassDispersion.glassSecondGloss.glassSecondWidth.glassSecondShift.glassShadowClear.glassCausticGain.glassCausticSamples.glassCausticBend.iridThickness.iridRange.iridEta.iridLayer.iridMix.iridFilm.iridGloss.iridSharpness.neonIntensity.neonWhite.neonCoreMix.neonCore.glowStrength.glowBlend.glowIllum.glowRadius.glowScale.fiberTint.fiberRim.fiberLeak.fiberBendRadius.fiberLeakWidth.fiberShadowClear.fiberExit.fiberExitWidth.fuzzAmount.fuzzLength.fuzzCurl.fuzzLean.fuzzWidth.fuzzOpacity.fuzzRootDark.fuzzTolerance.fuzzShadow.fuzzShadowDownscale.fuzzShadowTolerance.fuzzShadowTaps.fuzzFlowReach.fuzzHoleWindow.glassHairLayerAbove.cameraDragTilt.cameraDragTurn.cameraWheelZoom.cameraFov.threadWiden.threadMinRadius.tuckRatio.threadPoints`.split(`.`),Gw=[[`together`,`同時`],[`sequence`,`順番`]],Kw=[[`on`,`見せる`],[`off`,`隠す`]],qw=[[`absolute`,`絶対値`],[`ratio`,`割合`]],Jw=[[`speed`,`同じ速さ`],[`duration`,`一定の時間`],[`smooth`,`なめらか`]],Yw=[[`all`,`全体`],[`section`,`区画ごと`]],Xw=[[`machine`,`端から`],[`hand`,`中ほどから`]],Zw=[[`flat`,`平行`],[`flow`,`流れ`],[`stroke`,`画`],[`line`,`線に沿う`]],Qw=[[`even`,`等間隔`],[`corner`,`角に合わせる`]],$w=[[`text`,`字の輪郭`],[`svg`,`SVG の線`]],eT=[[`off`,`折れの小さい方が上`],[`on`,`折れの大きい方が上`]],tT=[[`exclusive`,`重ねない`],[`stack`,`重ねる`]],nT=[[`on`,`削る`],[`off`,`削らない`]],rT=[[`on`,`揃える`],[`off`,`揃えない`]],iT=[[`on`,`足す`],[`off`,`足さない`]],aT=[[`on`,`切る`],[`off`,`切らない`]],oT=[[`outline`,`字の輪郭`],[`kanjivg`,`書き順のデータ`]],sT=[[`gap`,`隙間で抑える`],[`free`,`上限で抑える`]],cT=[[`round`,`丸`],[`band`,`帯`]],lT=[[`standard`,`標準`],[`silk`,`シルク`],[`rubber`,`ゴム`],[`glass`,`ガラス`],[`irid`,`玉虫`],[`neon`,`ネオン`],[`fiber`,`光ファイバー`]],uT=[[`shade`,`明るさの縞`],[`normal`,`溝の凹凸`]],dT=[[`trt`,`跳ね返りの屈折`],[`shift`,`照りのずらし`],[`plate`,`平行な板`]],fT=[[`absorb`,`吸収`],[`scatter`,`散乱`]],pT=[[`add`,`足す`],[`screen`,`スクリーン`],[`tint`,`寄せ`]],mT=[[`wave`,`なだらか`],[`notch`,`切れ込み`],[`scallop`,`丸い膨らみ`]],hT=new Set([`gravityBeta`,`angle`,`lightAzimuth`,`elevation`,`phiMax`,`gravityAlpha`,`twist`,`cameraDragTilt`,`cameraDragTurn`,`lightSize`,`fuzzLean`,`flowTurn`,`glassSecondWidth`,`glassSecondShift`]),gT={width:`px`,bandWidth:`px`,bandThickness:`px`,threadWiden:`画素`,threadMinRadius:`画素`,tuckRatio:`× 糸の半径`,threadPoints:`個`,pitch:`px`,angle:`度`,step:`px`,mergeGap:`px`,minLen:`px`,flowSigma:`px`,flowStop:`× 糸の間隔`,flowTurn:`度`,flowSplit:`× 糸の間隔`,strokePrune:`× 画の半幅`,strokeMerge:`× 画の半幅`,strokeJoin:`度`,strokeReach:`× 画の半幅`,strokeRow:`px`,strokeSigma:`px`,strokeOverlapBend:`度`,strokeOverlapBack:`× 画の半幅`,strokeOverlapPress:`倍`,strokeTBack:`× 画の半幅`,strokeCornerMinSep:`度`,strokePhaseAngle:`度`,strokeEdgeInset:`× 糸の間隔`,strokePhaseSpread:`× 糸の間隔`,strokePhaseStretch:`割合`,strokeTipGap:`× 糸の間隔`,strokeTipStop:`× 糸の間隔`,strokeRunLen:`px`,strokeFoldBend:`度`,strokeTurnMax:`度`,strokeFoldWindow:`データの単位`,strokeFoldMinBox:`データの単位`,strokeFitGlobalIter:`回`,strokeFitGlobalReach:`× 半幅の中央値`,strokeFitSearch:`× 半幅の中央値`,strokeFitStrokeIter:`回`,strokeFitStrokeReach:`× 半幅の中央値`,strokeFitAngle:`度`,strokeFitSnapIter:`回`,strokeFitSnapReach:`× 半幅の中央値`,strokeFitSmooth:`× 半幅の中央値`,strokeFitTip:`× 半幅の中央値`,strokeFitJoinReach:`× 画の半幅`,strokeFitJoinBand:`× 相手の画の半幅`,strokeFitCrossTol:`個`,lineStitch:`px`,lineGap:`px`,lineMinLength:`px`,lineCornerAngle:`度`,lineCornerWindow:`px`,lineSvgSize:`px`,lineFlatten:`px`,lineCloseGap:`px`,printOpacity:`割合`,printWidth:`px`,silkDim:`割合`,glassSecondWidth:`度`,glassSecondShift:`度`,glassShadowClear:`割合`,glassCausticGain:`倍`,glassCausticSamples:`個`,iridThickness:`nm`,glowRadius:`px`,glowScale:`分の 1`,lightAzimuth:`度`,elevation:`度`,lightSize:`度`,shadowPenumbraDownscale:`分の 1`,shadowCoreDownscale:`分の 1`,plyPitch:`× 糸の太さ`,plyNotch:`割合`,fuzzAmount:`本 / 糸の太さ`,fuzzLength:`× 糸の太さ`,fuzzLean:`度`,fuzzWidth:`× 糸の太さ`,fuzzOpacity:`割合`,fuzzRootDark:`割合`,fuzzTolerance:`画素`,fuzzShadow:`× 糸の影`,fuzzShadowDownscale:`分の 1`,fuzzShadowTolerance:`影の画素`,fuzzShadowTaps:`個`,fuzzFlowReach:`縫い目`,fuzzHoleWindow:`× 糸の太さ`,stretchUnit:`px`,stretchPullDelay:`ms`,stretchSpeed:`px/秒`,stretchDuration:`ms`,stretchLineDuration:`ms`,stretchSmoothAccel:`px/コマ²`,stretchSmoothDecay:`割合/コマ`,stretchSmoothSnap:`px`,stretchSectionLag:`ms`,shadowRatio:`倍`,k:`× 縫い目の長さ`,heightMax:`px`,phiMax:`度`,twist:`度`,gravityBeta:`度`,gravityAlpha:`度`,wireLref:`px`,alignScale:`px`,phiRef:`伸びと同じ`,cameraDragTilt:`度/px`,cameraDragTurn:`度/px`,cameraWheelZoom:`1/px`,cameraFov:`度`},_T={glassDispersion:e=>e.glassDispersionMode===`shift`?`rad`:``,stretch:e=>e.stretchMode===`absolute`?`× 伸びの単位`:`割合`},vT=2*Math.PI,yT=5,bT=1e3,xT=e=>Math.min(Math.PI/2,Math.max(0,e)),ST=e=>{let t=(e%vT+vT)%vT;return t<vT?t:0};function CT(e,t){return hT.has(e)?String(Math.round(t*180/Math.PI*1e9)/1e9):String(t)}function wT(e,t){if(typeof Q[e]!=`number`)return t;if(t.trim()===``)return;let n=Number(t),i=hT.has(e)?n*Math.PI/180:n;return r(e,i)?i:void 0}function TT(e){let t=e.trim(),n=/e-(\d+)$/i.exec(t);if(n)return Number(n[1]);let r=t.indexOf(`.`);return r<0?0:t.length-r-1}function ET(e,t=e.value){return Number(t).toFixed(TT(e.step))}function DT(e,t){let n=Math.max(ET(e,e.min).length,ET(e,e.max).length);t.style.setProperty(`--output-characters`,String(n))}function OT(e,t,n=e.value){t&&(t.textContent=ET(e,n))}function kT(){return i(``,Gy(window.location.search))}function AT(e){return e.trim()?`${e} を糸で刺繍した図`:`糸で刺繍した図(空)`}function jT(e){document.documentElement.style.backgroundColor=e,document.body.style.backgroundColor=`transparent`}function MT(e,t){let n=null,r=!1,i=()=>{n&&=(typeof n.removeEventListener==`function`?n.removeEventListener(`change`,o):n.removeListener(o),null)},a=()=>{n=e.matchMedia(`(resolution: ${e.devicePixelRatio}dppx)`),typeof n.addEventListener==`function`?n.addEventListener(`change`,o):n.addListener(o)},o=()=>{i(),r||(t(e.devicePixelRatio),r||a())};return a(),()=>{r=!0,i()}}function NT(){let e=[];for(let t of document.querySelectorAll(`form fieldset > legend > button[aria-expanded]`)){let n=t.closest(`fieldset`);if(!n)continue;let r=e=>{t.setAttribute(`aria-expanded`,String(e)),n.toggleAttribute(`data-collapsed`,!e)},i=t.getAttribute(`aria-expanded`)!==`false`;r(i),t.addEventListener(`click`,()=>r(t.getAttribute(`aria-expanded`)!==`true`)),e.push(()=>r(i))}return()=>{for(let t of e)t()}}function PT(){for(let e of document.querySelectorAll(`[data-build-version]`))e.textContent=`版 2dd5601 2026-12-08 13:44`}async function FT(e){let t=NT();PT();let n=e??document.querySelector(`canvas`)??void 0,r=Gy(window.location.search),a=i(window.location.search,r),o=wb(a),s=o!==a,c=null,l=async()=>{let e=new URLSearchParams(window.location.search).get(Uw);if(e===null)return;let t=await TS(e);t&&(Yy({q:t.q,notes:t.notes}),c=await wS(t.q,t.notes).catch(()=>null))};await l();let u=null,f=!1,p=!1,m=document.querySelector(`select[data-param="model"]`);if(!m)throw Error(`Missing control for model`);let h=xy(``);for(let[e,t]of ES)(e===`bezier`||xy(e)!==h)&&m.add(new Option(t,e));let g=document.querySelector(`select[data-param="section"]`);if(!g)throw Error(`Missing control for section`);for(let[e,t]of cT)g.add(new Option(t,e));let _=document.querySelector(`select[data-param="material"]`);if(!_)throw Error(`Missing control for material`);for(let[e,t]of lT)_.add(new Option(t,e));let v=document.querySelector(`select[data-param="plyMode"]`);if(!v)throw Error(`Missing control for plyMode`);for(let[e,t]of uT)v.add(new Option(t,e));let y=document.querySelector(`select[data-param="plyProfile"]`);if(!y)throw Error(`Missing control for plyProfile`);for(let[e,t]of mT)y.add(new Option(t,e));let b=document.querySelector(`select[data-param="glassDispersionMode"]`);if(!b)throw Error(`Missing control for glassDispersionMode`);for(let[e,t]of dT)b.add(new Option(t,e));let x=document.querySelector(`select[data-param="glowBlend"]`);if(!x)throw Error(`Missing control for glowBlend`);for(let[e,t]of pT)x.add(new Option(t,e));let S=document.querySelector(`select[data-param="glassMode"]`);if(!S)throw Error(`Missing control for glassMode`);for(let[e,t]of fT)S.add(new Option(t,e));let C=document.querySelector(`select[data-param="stretchOrder"]`);if(!C)throw Error(`Missing control for stretchOrder`);for(let[e,t]of Gw)C.add(new Option(t,e));let w=document.querySelector(`select[data-param="stretchMode"]`);if(!w)throw Error(`Missing control for stretchMode`);for(let[e,t]of qw)w.add(new Option(t,e));let T=document.querySelector(`select[data-param="stretchTiming"]`);if(!T)throw Error(`Missing control for stretchTiming`);for(let[e,t]of Jw)T.add(new Option(t,e));let E=document.querySelector(`select[data-param="stretchGroup"]`);if(!E)throw Error(`Missing control for stretchGroup`);for(let[e,t]of Yw)E.add(new Option(t,e));let D=document.querySelector(`select[data-param="stitchLayout"]`);if(!D)throw Error(`Missing control for stitchLayout`);for(let[e,t]of Zw)D.add(new Option(t,e));let O=document.querySelector(`select[data-param="linePlace"]`);if(!O)throw Error(`Missing control for linePlace`);for(let[e,t]of Qw)O.add(new Option(t,e));let k=document.querySelector(`select[data-param="lineSource"]`);if(!k)throw Error(`Missing control for lineSource`);for(let[e,t]of $w)k.add(new Option(t,e));for(let e of[`threadShow`,`printShow`]){let t=document.querySelector(`select[data-param="${e}"]`);if(!t)throw Error(`Missing control for ${e}`);for(let[e,n]of Kw)t.add(new Option(n,e))}let A=document.querySelector(`select[data-param="strokeOver"]`);if(!A)throw Error(`Missing control for strokeOver`);for(let[e,t]of eT)A.add(new Option(t,e));let j=document.querySelector(`select[data-param="strokeOverlap"]`);if(!j)throw Error(`Missing control for strokeOverlap`);for(let[e,t]of tT)j.add(new Option(t,e));let M=document.querySelector(`select[data-param="strokeOverTrim"]`);if(!M)throw Error(`Missing control for strokeOverTrim`);for(let[e,t]of nT)M.add(new Option(t,e));let N=document.querySelector(`select[data-param="strokePhase"]`);if(!N)throw Error(`Missing control for strokePhase`);for(let[e,t]of rT)N.add(new Option(t,e));let P=document.querySelector(`select[data-param="strokeTipFill"]`);if(!P)throw Error(`Missing control for strokeTipFill`);for(let[e,t]of iT)P.add(new Option(t,e));let F=document.querySelector(`select[data-param="strokeTCut"]`);if(!F)throw Error(`Missing control for strokeTCut`);for(let[e,t]of aT)F.add(new Option(t,e));let I=document.querySelector(`select[data-param="strokeSource"]`);if(!I)throw Error(`Missing control for strokeSource`);for(let[e,t]of oT)I.add(new Option(t,e));let L=document.querySelector(`select[data-param="heightMode"]`);if(!L)throw Error(`Missing control for heightMode`);for(let[e,t]of sT)L.add(new Option(t,e));let R=document.querySelector(`select[data-param="stitchStyle"]`);if(!R)throw Error(`Missing control for stitchStyle`);for(let[e,t]of Xw)R.add(new Option(t,e));let z=document.querySelector(`input[data-param="stretch"]`);if(!z)throw Error(`Missing control for stretch`);z.max=`2`;let B=document.querySelector(`input[data-param="cameraFov"]`);if(!B)throw Error(`Missing control for cameraFov`);B.max=`60`;let V=new Map,H=new Map;for(let e of Ww){let t=document.querySelector(`[data-param="${e}"]`);if(!t)throw Error(`Missing control for ${e}`);V.set(e,t);let n=document.querySelector(`output[for~="${t.id}"]`);n&&(H.set(e,n),t instanceof HTMLInputElement&&t.type===`range`&&DT(t,n))}let ee=new Map;for(let e of Ww){let t=gT[e],n=_T[e];if(t===void 0&&!n)continue;let r=V.get(e),i=document.createElement(`span`);i.className=`unit`,i.id=`${r.id}-unit`,t!==void 0&&(i.textContent=t),(H.get(e)??r).after(i),r.setAttribute(`aria-describedby`,i.id),n&&ee.set(e,i)}let te=()=>{for(let[e,t]of ee){let n=_T[e](o);t.textContent!==n&&(t.textContent=n),t.hidden=n===``}},U=new Map;for(let e of Ww){if(!jw[e]&&!Hw[e])continue;let t=V.get(e),n=document.createElement(`button`);n.type=`button`,n.className=`note`,n.id=`${t.id}-note`,n.hidden=!0,n.setAttribute(`aria-expanded`,`false`),(Hw[e]||(jw[e]??[]).some(e=>e.kind!==`config`))&&(n.dataset.reserve=``),n.addEventListener(`click`,()=>{n.setAttribute(`aria-expanded`,n.getAttribute(`aria-expanded`)===`true`?`false`:`true`)}),(t.closest(`.control`)??t.parentElement)?.append(n),t.setAttribute(`aria-describedby`,[t.getAttribute(`aria-describedby`),n.id].filter(Boolean).join(` `)),U.set(e,n)}let ne=new Map;for(let e of Ww){if(!(jw[e]??[]).some(e=>e.kind!==`dim`))continue;let t=V.get(e);ne.set(e,t.closest(`.control`)??t.parentElement)}let re=new Map,ie=e=>{let t=e.summary.getAttribute(`aria-expanded`)===`true`,n=t?JSON.stringify(e.bundles):``;n!==e.shown&&(e.shown=n,t?e.list.replaceChildren(...e.bundles.map(e=>{let t=document.createElement(`div`);t.className=`hidden-bundle`;let n=document.createElement(`p`);n.className=`hidden-bundle-text`,n.textContent=e.text;let r=document.createElement(`ul`);for(let t of e.keys){let e=document.createElement(`li`);e.textContent=G(t),r.append(e)}return t.append(n,r),t})):e.list.replaceChildren())};for(let e of ne.values()){let t=e.closest(`fieldset`);if(!t||re.has(t))continue;let n=document.createElement(`div`);n.className=`hidden-controls`,n.hidden=!0;let r=document.createElement(`button`);r.type=`button`,r.className=`hidden-summary`,r.setAttribute(`aria-expanded`,`false`);let i=document.createElement(`div`);i.className=`hidden-list`,i.id=`hidden-list-${re.size}`,i.hidden=!0,r.setAttribute(`aria-controls`,i.id);let a={row:n,summary:r,list:i,bundles:[],shown:``};r.addEventListener(`click`,()=>{let e=r.getAttribute(`aria-expanded`)!==`true`;r.setAttribute(`aria-expanded`,e?`true`:`false`),i.hidden=!e,ie(a)}),n.append(r,i),t.append(n),re.set(t,a)}let ae=new Map([...ne].map(([e,t])=>[e,t.closest(`fieldset`)])),oe=new Map;for(let e of re.keys())for(let t of e.querySelectorAll(`:scope > h3.group-heading`)){let e=[];for(let n=t.nextElementSibling;n&&!n.matches(`h3.group-heading`);n=n.nextElementSibling)n.matches(`.control`)&&e.push(n);oe.set(t,e)}let se=document.querySelector(`[data-stroke-source-credit]`),W=[`#line-svg-file-control`,`#line-svg-paste-control`].map(e=>{let t=document.querySelector(e);return t.closest(`.control`)??t.parentElement}),G=e=>{let t=V.get(e);return(document.querySelector(`label[for="${t.id}"]`)?.textContent??e).trim()},K=new Set,ce=e=>{K=Rw(o,K,e);for(let[e,t]of ne)t.hidden=K.has(e);for(let e of W)e.hidden=K.has(`lineSvgSize`);for(let[e,t]of oe)e.hidden=t.length>0&&t.every(e=>e.hidden);se&&(se.hidden=K.has(`strokeSource`));for(let[e,t]of re){let n=zw(o,new Set([...K].filter(t=>ae.get(t)===e))),r=n.reduce((e,t)=>e+t.keys.length,0);t.bundles=n,t.row.hidden=r===0,r===0&&(t.summary.setAttribute(`aria-expanded`,`false`),t.list.hidden=!0);let i=`隠れているつまみ ${r} 個`;t.summary.textContent!==i&&(t.summary.textContent=i),ie(t)}},le=(e={kind:`input`})=>{ce(e),te();let t={params:o,webgl:$b(n),materialNote:ux(n),stitchLayoutNote:ix(n),strokeOverlapNote:ex(n),strokeSourceNote:tx(n),hairNote:cx(n),glassHairLayerNote:lx(n),lineSourceNote:rx(n),lineSourceDrawn:nx(n)};for(let[e,n]of U){let r=Pw(e,t),i=V.get(e);i.disabled=r!==null,i.closest(`.control`)?.classList.toggle(`is-off`,r!==null);let a=r??Hw[e]?.(t)??null;n.hidden=a===null,a===null&&n.setAttribute(`aria-expanded`,`false`),n.textContent!==(a??``)&&(n.textContent=a??``)}},q=()=>{for(let e of Ww){let t=e===`threadShow`?IS(o):e===`printShow`?FS(o):e===`stretchOrder`?iC(o)?`sequence`:`together`:e===`stretchMode`?sC(o)?`ratio`:`absolute`:e===`stretchTiming`?cC(o):e===`stretchGroup`?dC(o)?`section`:`all`:e===`material`?WS(o):e===`glassDispersionMode`?GS(o):e===`glowBlend`?wi(o.glowBlend):e===`glassMode`?KS(o):e===`heightMode`?rC(o):e===`stitchLayout`?qS(o):e===`linePlace`?JS(o):e===`lineSource`?YS(o):e===`strokeOver`?XS(o):e===`strokeOverlap`?ZS(o):e===`strokeOverTrim`?QS(o):e===`strokePhase`?$S(o):e===`strokeTipFill`?eC(o):e===`strokeTCut`?tC(o):e===`strokeSource`?nC(o):CT(e,o[e]),n=V.get(e);n.value=t;let r=H.get(e);n instanceof HTMLInputElement&&n.type===`range`?OT(n,r):r&&(r.textContent=n.value)}},ue=null,de=[],fe=null,J=()=>{let e=d(o,r),t=c===null?``:`${Uw}=${c}`,n=e&&t?`${e}&${t}`:e||t,i=`${location.pathname}${n?`?${n}`:``}${location.hash}`;if(i===fe)return;let a=performance.now(),s=de.length<yT?a:de[0]+bT;if(s>a)ue===null&&(ue=setTimeout(()=>{ue=null,J()},s-a));else{ue!==null&&(clearTimeout(ue),ue=null),de.push(a),de.length>yT&&de.shift();try{history.replaceState(null,``,i),fe=i}catch{}}},pe=e=>{z.value=String(e),OT(z,H.get(`stretch`),e)},Y=null,me=Wd({value:()=>o.stretch,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>dx(e,n),duration:()=>o.stretchDuration,draw:(e,t)=>{o={...o,stretch:e},pe(e),le(),cS(e,t,n)},finish:e=>{o={...o,stretch:e},J()}}),he=Qd({value:()=>o.stretch,order:()=>window.__textweaving?.stitchOrder??[],lineDuration:()=>Number.isFinite(o.stretchLineDuration)&&o.stretchLineDuration>0?o.stretchLineDuration:Q.stretchLineDuration,pull:()=>aC(o),pullDelay:()=>Number.isFinite(o.stretchPullDelay)?o.stretchPullDelay:Q.stretchPullDelay,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(Y=null),dx(e,n)},draw:(e,t,r)=>{Y=r?null:e,o={...o,stretch:t},pe(t),le(),cS(t,r,n,r?void 0:e)},finish:e=>{Y=null,o={...o,stretch:e},J()}}),ge=cf({value:()=>o.stretch,order:()=>window.__textweaving?.stitchOrder??[],rates:()=>{let e=window.__textweaving?.stitches;return e?Cb(e,Tb(o)):[]},speed:()=>Tb(o).stretchSpeed,together:()=>!iC(o),pull:()=>aC(o),pullDelay:()=>Number.isFinite(o.stretchPullDelay)?o.stretchPullDelay:Q.stretchPullDelay,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(Y=null),dx(e,n)},draw:(e,t,r)=>{Y=r?null:e,o={...o,stretch:t},pe(t),le(),cS(t,r,n,r?void 0:e)},finish:e=>{Y=null,o={...o,stretch:e},J()}}),_e=yf({value:()=>o.stretch,order:()=>window.__textweaving?.stitchOrder??[],rates:()=>{let e=window.__textweaving?.stitches;return e?Cb(e,Tb(o)):[]},accel:()=>Tb(o).stretchSmoothAccel,decay:()=>Tb(o).stretchSmoothDecay,snap:()=>Tb(o).stretchSmoothSnap,pull:()=>aC(o),pullDelay:()=>oC(o),speed:()=>Tb(o).stretchSpeed,together:()=>!iC(o),reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(Y=null),dx(e,n)},draw:(e,t,r)=>{Y=r?null:e,o={...o,stretch:t},pe(t),le(),cS(t,r,n,r?void 0:e)},finish:e=>{Y=null,o={...o,stretch:e},J()}}),ve=jf({value:()=>o.stretch,sections:()=>{let e=window.__textweaving;return{order:e?.stitchOrder??[],starts:e?.stitchSectionStarts??[0]}},rates:()=>{let e=window.__textweaving?.stitches;return e?Cb(e,Tb(o)):[]},timing:()=>cC(o),together:()=>!iC(o),speed:()=>Tb(o).stretchSpeed,duration:()=>o.stretchDuration,lineDuration:()=>Number.isFinite(o.stretchLineDuration)&&o.stretchLineDuration>0?o.stretchLineDuration:Q.stretchLineDuration,pull:()=>aC(o),pullDelay:()=>oC(o),accel:()=>Tb(o).stretchSmoothAccel,decay:()=>Tb(o).stretchSmoothDecay,snap:()=>Tb(o).stretchSmoothSnap,lag:()=>Tb(o).stretchSectionLag,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(Y=null),dx(e,n)},draw:(e,t,r)=>{Y=r?null:e,o={...o,stretch:t},pe(t),le(),cS(t,r,n,r?void 0:e)},finish:e=>{Y=null,o={...o,stretch:e},J()}}),ye={play(e){dC(o)?ve.play(e):uC(o)?_e.play(e):lC(o)?ge.play(e):iC(o)?he.play(e):me.play(e)},stop(){me.stop(),he.stop(),ge.stop(),_e.stop(),ve.stop(),Y=null}},be=e=>{ye.stop(),o={...o,...e},De(!1)},X=[],xe=[];ib(e=>new Promise(t=>{let n={};for(let t of[`cameraTilt`,`cameraTurn`,`cameraZoom`,`cameraPanX`,`cameraPanY`])e[t]!==void 0&&(n[t]=e[t]);X.push(t),be(n)}));let Se=()=>{let e=$b(n);return e===!0&&Mw(`cameraDragTilt`,{params:o,webgl:e})===null},Ce=e=>{Number.isFinite(e)&&e>0&&be({cameraZoom:e})},we=e=>{let t=new Map,n=null,r=null,i=null,a=()=>{let[e,n]=[...t.values()];return Math.hypot(n.x-e.x,n.y-e.y)},s=()=>{let[e,n]=[...t.values()];return{x:(e.x+n.x)/2,y:(e.y+n.y)/2}},c=t=>{try{e.setPointerCapture(t.pointerId)}catch{}t.preventDefault()};e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,e=>{let l=e.pointerType===`mouse`;if(l&&(e.button===2||e.button===0&&e.shiftKey)){if(i||t.size>0)return;i={id:e.pointerId,x:e.clientX,y:e.clientY,panX:o.cameraPanX,panY:o.cameraPanY},c(e)}else(!l||e.button===0&&Se())&&(i||t.size>=2||(t.set(e.pointerId,{x:e.clientX,y:e.clientY}),c(e),t.size===1?(n=Se()?{x:e.clientX,y:e.clientY,tilt:o.cameraTilt,turn:o.cameraTurn}:null,r=null):(n=null,r={distance:a(),zoom:o.cameraZoom,mid:s(),panX:o.cameraPanX,panY:o.cameraPanY})))}),e.addEventListener(`pointermove`,e=>{if(i&&e.pointerId===i.id){be({cameraPanX:i.panX+(e.clientX-i.x),cameraPanY:i.panY+(e.clientY-i.y)});return}let c=t.get(e.pointerId);if(c){if(c.x=e.clientX,c.y=e.clientY,n&&t.size===1){if(!Se())return;be({cameraTilt:xT(n.tilt+o.cameraDragTilt*(e.clientY-n.y)),cameraTurn:ST(n.turn+o.cameraDragTurn*(e.clientX-n.x))})}else if(r&&t.size===2){let e=s(),t={cameraPanX:r.panX+(e.x-r.mid.x),cameraPanY:r.panY+(e.y-r.mid.y)};if(Se()){let e=r.zoom*Math.exp(o.cameraWheelZoom*(a()-r.distance));Number.isFinite(e)&&e>0&&(t.cameraZoom=e)}be(t)}}});let l=e=>{i&&e.pointerId===i.id?i=null:t.delete(e.pointerId)&&(t.size<2&&(r=null),t.size===0&&(n=null))};e.addEventListener(`pointerup`,l),e.addEventListener(`pointercancel`,l),e.addEventListener(`wheel`,e=>{if(!Se())return;e.preventDefault();let t=e.deltaMode===WheelEvent.DOM_DELTA_LINE?16:e.deltaMode===WheelEvent.DOM_DELTA_PAGE?window.innerHeight:1;Ce(o.cameraZoom*Math.exp(-o.cameraWheelZoom*e.deltaY*t))},{passive:!1})},Te=!1,Ee=async e=>{p=!1,Te=!1,f=!0;let t=o,r=X;X=[];try{e&&J(),await Zb(t,n,Y??void 0),n?.setAttribute(`aria-label`,AT(t.text)),le()}finally{f=!1,eS(p);for(let e of r)e();let e=xe;xe=[];for(let t of e)t();p&&De(Te)}},De=(e=!0)=>{p=!0,e&&(Te=!0),eS(!0),u!==null||f||(u=requestAnimationFrame(async()=>{u=null,await Ee(Te)}))};for(let e of Ww)V.get(e).addEventListener(`input`,t=>{ye.stop();let n=t.currentTarget,r=wT(e,n.value);if(r===void 0)return;o={...o,[e]:r},e===`background`&&jT(o.background);let i=H.get(e);n instanceof HTMLInputElement&&n.type===`range`?OT(n,i):i&&(i.textContent=n.value),le(),De()}),V.get(e).addEventListener(`change`,t=>{let n=t.currentTarget;if(wT(e,n.value)===void 0){n.value=CT(e,o[e]);let t=H.get(e);n instanceof HTMLInputElement&&n.type===`range`?OT(n,t):t&&(t.textContent=n.value)}n instanceof HTMLSelectElement&&le({kind:`select`,key:e}),J()});let Oe=0,ke=e=>{ye.stop();let t=dS(e);Yy(t),c=null;let n=Oe+=1;t.q&&wS(t.q,t.notes).then(e=>{n===Oe&&(c=e,J())},()=>void 0),o={...o,stitchLayout:`line`,lineSource:`svg`},q(),le({kind:`select`,key:`stitchLayout`}),De()},Ae=document.querySelector(`#line-svg-file-control`),je=document.querySelector(`#line-svg-paste-control`);if(!Ae||!je)throw Error(`Missing SVG controls`);Ae.addEventListener(`change`,()=>{let e=Ae.files?.[0];e&&e.text().then(e=>ke(e),()=>ke(``))}),je.addEventListener(`input`,()=>ke(je.value));let Me=document.querySelector(`[data-stretch-to="max"]`),Ne=document.querySelector(`[data-stretch-to="min"]`);if(!Me||!Ne)throw Error(`Missing stretch animation buttons`);Me.addEventListener(`click`,()=>ye.play(2)),Ne.addEventListener(`click`,()=>ye.play(0));let Pe=document.querySelector(`[data-reset]`);if(!Pe)throw Error(`Missing reset button`);Pe.addEventListener(`click`,()=>{ye.stop(),o=kT(),jT(o.background),q(),le({kind:`all`}),De()}),n?.addEventListener(ax,()=>le()),n&&we(n),window.addEventListener(`resize`,()=>De()),MT(window,()=>De());let Fe=async e=>{jT(o.background),q(),le({kind:`all`});try{await Ee(e)}finally{let e=document.querySelector(`details`);e&&(e.open=window.innerWidth>=640)}},Ie=async e=>{for(ye.stop();f||u!==null;)u!==null&&(cancelAnimationFrame(u),u=null),f&&await new Promise(e=>xe.push(e));p=!1,Te=!1,ue!==null&&(clearTimeout(ue),ue=null),de.length=0,fe=null;let a=e===``||e.startsWith(`?`)?e:`?${e}`;history.replaceState(null,``,`${location.pathname}${a}${location.hash}`),r=Gy(window.location.search);let s=i(window.location.search,r);o=wb(s),Oe+=1,c=null,Yy(null),Ae.value=``,je.value=``,await l(),Y=null,dx(!1,n),t();for(let e of U.values())e.setAttribute(`aria-expanded`,`false`);for(let e of re.values())e.summary.setAttribute(`aria-expanded`,`false`),e.list.hidden=!0;K=new Set,document.activeElement instanceof HTMLElement&&document.activeElement.blur();let d=document.createElement(`span`);d.tabIndex=-1,document.body.prepend(d),d.focus({preventScroll:!0}),d.blur(),d.remove(),window.getSelection()?.removeAllRanges();let m=document.querySelector(`details`);m&&(m.open=!1,m.scrollTop=0),window.scrollTo(0,0),await Fe(o!==s)},Le=Promise.resolve();window.__textweavingReopen=e=>{let t=Le.then(()=>Ie(e));return Le=t.catch(()=>void 0),t},await Fe(s)}await FT();