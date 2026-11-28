(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(t){return Array.isArray(t)?t.map(e):typeof t==`object`&&t?Object.fromEntries(Object.entries(t).map(([t,n])=>[t,e(n)])):t}var t=new Set([`cameraTilt`,`cameraTurn`,`cameraZoom`,`cameraPanX`,`cameraPanY`]),n=new Set([`heightMax`,`flowTurn`,`flowSplit`]);function r(e,t){return Number.isFinite(t)||t===1/0&&n.has(e)}function i(n,i){let a=e(i),o=new URLSearchParams(n.startsWith(`?`)?n.slice(1):n);for(let e of Object.keys(i)){if(t.has(String(e))||!o.has(String(e)))continue;let n=o.get(String(e));if(n===null)continue;let s=i[e];if(typeof s==`string`)a[e]=n;else if(typeof s==`number`&&n.trim()!==``){let t=Number(n);r(String(e),t)&&(a[e]=t)}}return a}function a(e,t,n,r){return r*(e-t)*Math.tan(n)}var o=[{x:1,y:0},{x:Math.SQRT1_2,y:Math.SQRT1_2},{x:0,y:1},{x:-Math.SQRT1_2,y:Math.SQRT1_2},{x:-1,y:0},{x:-Math.SQRT1_2,y:-Math.SQRT1_2},{x:0,y:-1},{x:Math.SQRT1_2,y:-Math.SQRT1_2}];function s(e){let t=Number.isFinite(e)?e:5*Math.PI/4,n=t/(Math.PI/4),r=Math.round(n);return Math.abs(n-r)<1e-9?{...o[(r%8+8)%8]}:{x:Math.cos(t),y:Math.sin(t)}}function c(e){return[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16))}function l(e,t,n){let r=c(e),i=c(t);return`#${r.map((e,t)=>Math.round(e+n*(i[t]-e))).map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function u(e){let t=e.threadColor.toLowerCase();return{background:e.background,width:e.width,ply:e.ply,shade:e.shade,plyPitch:e.plyPitch,plySlope:e.plySlope,shininess:e.shininess,plyContrast:e.plyContrast,...e.plyMode===`normal`?{plyNormal:{profile:e.plyProfile===`notch`||e.plyProfile===`scallop`?e.plyProfile:`wave`,gain:e.plyGain,notch:e.plyNotch}}:{},light:{dir:s(e.lightAzimuth),elevation:e.elevation,...e.lightSize!==0&&e.lightSize!==void 0?{size:e.lightSize}:{}},...e.section===`band`?{band:{width:e.bandWidth,front:e.bandFront,back:e.bandBack,thickness:e.bandThickness,...e.material===`glass`?{glassColor:e.glassColor}:{},...e.material===`glass`&&e.glassMode===`scatter`?{glassMode:`scatter`,glassHaze:e.glassHaze}:{}}}:{},...e.material===`silk`?{material:{name:`silk`,gloss:e.silkGloss,sharpness:e.silkSharpness,shift:e.silkShift,dim:e.silkDim,streak:e.silkStreak}}:e.material===`rubber`?{material:{name:`rubber`,gloss:e.rubberGloss,sharpness:e.rubberSharpness,rim:e.rubberRim}}:e.material===`glass`?{material:{name:`glass`,tint:e.glassTint,edge:e.glassEdge,mirror:e.glassMirror,gloss:e.glassGloss,sharpness:e.glassSharpness,eta:e.glassEta,dispersion:e.glassDispersion,secondGloss:e.glassSecondGloss,secondWidth:e.glassSecondWidth,dispersionMode:e.glassDispersionMode,secondShift:e.glassSecondShift,shadowClear:e.glassShadowClear,causticGain:e.glassCausticGain,causticSamples:e.glassCausticSamples,causticBend:e.glassCausticBend}}:{},shadow:{strength:e.shadowStrength},layers:[{color:t,widthRatio:1,offsetRatio:0},{color:l(t,`#ffffff`,.3),widthRatio:.6,offsetRatio:.12},{color:l(t,`#ffffff`,.8),widthRatio:.22,offsetRatio:.22}]}}function d(e,n){let r=new URLSearchParams;for(let i of Object.keys(n)){let a=n[i];t.has(i)||typeof a!=`string`&&typeof a!=`number`||e[i]===a||r.set(i,String(e[i]))}return r.toString()}var f=Math.PI/2,p=Math.PI/2,m=new Float64Array([.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499]),h=new Float64Array([.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096]),g=12,_=2e-14,v=new Float64Array(2),y=1e8,b=.001;function x(e,t,n,r,i,a,o,s){let c=6*a*(1-a),l=3*(1-2*a),u=e*c,d=t*c+n*r*l,f=n*i*l,p=Math.hypot(u,d,f);v[0]+=o*p,s&&p>0&&(v[1]+=o*((t*c*r*l+n*l*l)/p))}var S=new Float64Array(16),C=new Float64Array(16);for(let e=0;e<m.length;e++)for(let t=-1,n=0;t<=1;t+=2,n++)S[2*e+n]=.5*(1+t*m[e]),C[2*e+n]=h[e]*.5;var w=new Float64Array(16),T=new Float64Array(16),E=1e-4;function D(e,t,n,r,i){let a=n*r;if(!(a>0))return!1;let o=.5+t/(2*(a+Math.hypot(a,t))),s=Math.hypot(e*6*o*(1-o),n*i*3*(1-2*o)),c=Math.abs(6*t*(1-2*o)-6*a),l=Math.max(b,s/(c*r));if(!(l<y))return!1;let u=Math.asinh(-o/l),d=Math.asinh((1-o)/l)-u;for(let e=0;e<m.length;e++)for(let t=-1,n=0;t<=1;t+=2,n++){let r=u+d*.5*(1+t*m[e]);w[2*e+n]=o+l*Math.sinh(r),T[2*e+n]=h[e]*.5*l*d*Math.cosh(r)}return!0}function O(e,t,n,r,i,a,o,s,c){v[0]=0,v[1]=0,c&&(c.quad+=16);for(let c=0;c<16;c++)x(e,t,n,r,i,o[c],s[c],a)}function k(e,t,n){return O(e.b.x-e.a.x,e.b.y-e.a.y,4*t/3,0,1,!1,S,C,n),v[0]}function A(e,t){return k(e,t)}function j(e,t,n,r,i){let a=4*t.H/3;if(n===0&&!(r>0))return a;let o=e.b.x-e.a.x,s=e.b.y-e.a.y,c=Math.hypot(o,s),l=(t.L0===void 0?k(e,t.H,t.work):t.L0)*(1+n),u=Math.max(a,Math.sqrt(Math.max(0,l*l-c*c))),d=D(o,s,u,r,i),f=!1;for(let e=0;e<g;e++){O(o,s,u,r,i,!0,d?w:S,d?T:C,t.work),t.work&&(t.work.newton+=1);let e=v[0]-l;if(!f&&Math.abs(e)<=E*l)f=!0,d=D(o,s,u,r,i);else if(Math.abs(e)<=_*l)break;let n=u-e/v[1];u=Number.isFinite(n)&&n>=a?n:(u+a)*.5}return u}function M(e,t){let n=e===0?0:Math.min(p,t.phiMax)*Math.min(1,e/t.eRef);return t.tau===void 0||t.tau===0?Math.min(p,n):Math.min(p,Math.max(0,n+t.tau))}function N(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=M(n,t),i=Math.sin(r),a=Math.cos(r),o=j(e,t,n,i,a),s=e.b.x-e.a.x,c=e.b.y-e.a.y,l=o*i,u=o*a,d=t.n-1,f=Array(t.n);for(let n=0;n<t.n;n++)if(n===0)f[n]={x:e.a.x,y:e.a.y,z:0};else if(n===t.n-1)f[n]={x:e.b.x,y:e.b.y,z:0};else{let t=n*2<=d?n/d:1-(d-n)/d,r=t*t,i=3*r-2*r*t,a=3*t*(1-t);f[n]={x:e.a.x+s*i,y:e.a.y+c*i+l*a,z:u*a}}return f}function P(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=M(i,t),o=Math.sin(a),s=Math.cos(a),c=j(e,t,i,o,s),l=e.b.x-e.a.x,u=e.b.y-e.a.y,d=c*o,f=c*s,p=t.n-1;for(let i=0;i<t.n;i++){let a=r+i*3;if(i===0)n[a]=e.a.x,n[a+1]=e.a.y,n[a+2]=0;else if(i===t.n-1)n[a]=e.b.x,n[a+1]=e.b.y,n[a+2]=0;else{let t=i*2<=p?i/p:1-(p-i)/p,r=t*t,o=3*r-2*r*t,s=3*t*(1-t);n[a]=e.a.x+l*o,n[a+1]=e.a.y+u*o+d*s,n[a+2]=f*s}}}var F=.45,ee=.0025,I=.3,L=.1,R=1e-12,z={alpha:Math.PI/2,beta:0},B=12,te=2e-13,ne=1e-10,re=16384,ie=16384,ae=1024,oe={light:{dir:{x:0,y:0},elevation:Math.PI/2},width:0},V=[.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499],se=[.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096],H=V.length*2,ce=new Float64Array(H),U=new Float64Array(H),W=new Float64Array(H),le=new Float64Array(H);for(let e=0,t=0;e<V.length;e++)for(let n of[-1,1]){let r=.5*(1+n*V[e]);ce[t]=se[e]*.5,U[t]=6*r*(1-r),W[t]=3*(1-2*r),le[t]=32*r*(1-r)*(1-2*r),t+=1}var ue=new Float64Array(33),de=new Float64Array(33),fe=new Float64Array(33);for(let e=0;e<=32;e++){let t=e/32,n=t*t;ue[e]=3*n-2*n*t,de[e]=3*t*(1-t),fe[e]=16*n*(1-t)*(1-t)}var pe=new Float64Array(H),G=new Float64Array(H),K=new Float64Array(H),me=new Float64Array(H),he=new Float64Array(H),ge=new Float64Array(H),_e=new Float64Array(H),ve=new Float64Array(H),ye=0,be=0;function q(){return{clamps:ye,unconverged:be}}function J(e){return e.a.x<e.b.x||e.a.x===e.b.x&&e.a.y<=e.b.y?e:{a:e.b,b:e.a}}function xe(e){return e.a.x>e.b.x||e.a.x===e.b.x&&e.a.y>e.b.y}function Se(e){let{a:t,b:n}=J(e);return Math.sin(t.x*12.9898+t.y*78.233+n.x*37.719+n.y*19.913)}function Ce(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return 2*(n-Math.floor(n))-1}var we=e=>e*e*e*(e*(e*6-15)+10);function Te(e,t){let n=Math.floor(e),r=Math.floor(t),i=we(e-n),a=we(t-r),o=Ce(n,r),s=Ce(n+1,r),c=Ce(n,r+1),l=Ce(n+1,r+1),u=o+(s-o)*i;return u+(c+(l-c)*i-u)*a}function Ee(e,t){let n=Se(e),r=t.align;if(r===void 0||!(r>0))return n;let i=Math.min(1,r),a=t.alignScale??60,o=(e.a.x+e.b.x)/2,s=(e.a.y+e.b.y)/2,c=Te(o/a,s/a),l=1-i;return l*l*n+2*i*l*c+i*i}var De=e=>Number.isFinite(e)&&e>0?e:0,Oe=e=>e.eMax!==void 0&&Number.isFinite(e.eMax)&&e.eMax>2?e.eMax:2;function ke(e,t){let n=De(t.e);return n===0||t.twist===void 0||t.twist===0?0:Math.min(1,n/t.eRef)*t.twist*Ee(e,t)}var Ae=e=>({...e,H:Math.abs(e.H),phiMax:0,tau:void 0,gravity:void 0});function je(e,t,n,r){P(e,Ae(t),n,r);let i=ke(e,t);if(i===0)return;let a=J(e),o=a.b.x-a.a.x,s=a.b.y-a.a.y,c=Math.hypot(o,s),l=c===0?0:-s/c,u=c===0?0:o/c,d=Math.sin(i),f=Math.cos(i);for(let e=1;e<t.n-1;e++){let t=r+e*3,i=n[t+2];n[t]+=i*d*l,n[t+1]+=i*d*u,n[t+2]=i*f}}function Me(e){let t=J(e),n=t.b.x-t.a.x,r=t.b.y-t.a.y,i=Math.hypot(n,r);return{a:{x:t.a.x,y:t.a.y},dx:n,dy:r,D:i,cx:i===0?0:n/i,cy:i===0?0:r/i,nx:i===0?0:-r/i,ny:i===0?0:n/i}}function Ne(e,t,n,r,i,a){let o=Math.sin(t),s=Math.cos(t),c=o*e.nx,l=o*e.ny,u=s,d=s*e.nx,f=s*e.ny,p=-o,m=Math.cos(r),h=Math.sin(r),g=m*e.cx+h*e.cy,_=m*d+h*f,v=Math.cos(i),y=Math.sin(i),b=v*(g*e.cx+_*d)+y*a*d,x=v*(g*e.cy+_*f)+y*a*f,S=v*_*p+y*a*p,C=Math.hypot(b,x,S);if(C>1&&(b/=C,x/=C,S/=C),t!==0&&S<0)S=0;else if(t!==0&&S>0){let n=1-Math.abs(t)/I;if(n>0){let e=(1-n)*(b*d+x*f+S*p);b-=e*d,x-=e*f,S-=e*p}else{let t=b*e.nx+x*e.ny;b-=t*e.nx,x-=t*e.ny,S=0}}let w=t===0?n:Math.min(n,.75*s/Math.abs(o));return{ux:c,uy:l,uz:u,gx:b,gy:x,gz:S,c:w}}function Pe(e,t){for(let n=0;n<H;n++){let r=t.ux*W[n]+t.c*t.gx*le[n],i=t.uy*W[n]+t.c*t.gy*le[n],a=t.uz*W[n]+t.c*t.gz*le[n],o=e.dx*U[n],s=e.dy*U[n];me[n]=o,he[n]=s,ge[n]=r,_e[n]=i,ve[n]=a,pe[n]=o*o+s*s,G[n]=o*r+s*i,K[n]=r*r+i*i+a*a}}function Fe(e,t,n=!1){let r=0,i=0;for(let t=0;t<H;t++){let a=me[t]+e*ge[t],o=he[t]+e*_e[t],s=e*ve[t],c=n?Math.sqrt(pe[t]+2*e*G[t]+e*e*K[t]):Math.hypot(a,o,s);r+=ce[t]*c,i+=ce[t]*(n?G[t]+e*K[t]:a*ge[t]+o*_e[t]+s*ve[t])/c}return t&&(t.quad+=16),[r,i]}function Y(e,t,n){return 4/3*N(e,{...Ae(t),e:n,n:3})[1].z}function Ie(e,t,n,r){let i=0,a=0;for(let t=0;t<H;t++){let o=r.ux*W[t]+r.c*r.gx*le[t],s=r.uy*W[t]+r.c*r.gy*le[t],c=r.uz*W[t]+r.c*r.gz*le[t],l=e.dx*U[t],u=e.dy*U[t],d=l*l+u*u,f=l*o+u*s,p=o*o+s*s+c*c,m=Math.sqrt(d+2*n*f+n*n*p);i+=ce[t]*m,a+=ce[t]*(f+n*p)/m}let o=n-(i-t)/a;return!Number.isFinite(o)||o<0||o>=n?n:Math.min(n,o+1e-10*Math.max(1,n))}function Le(e,t,n,r,i,a=n,o=!1){Pe(e,r);let s=a>0&&a<n,c=s?a:n,l=o?2:1;for(let e=0;e<l;e++){let r=o&&e===0,l=0,u=n;c=e===0&&s?a:n;for(let e=0;e<B;e++){let[e,n]=Fe(c,i,r);i&&(i.newton+=1);let a=e-t;if(Math.abs(a)<=(r?ne:te)*t)return c;a>0?u=c:l=c;let o=c-a/n;c=Number.isFinite(o)&&o>l&&o<u?o:(l+u)/2}}return be+=1,c}var Re=new Map;function ze(e,t,n,r){let i=J(e),a=t.gravity??z;return[i.a.x,i.a.y,i.b.x,i.b.y,t.H,t.p,t.L0,n,t.eRef,t.twist??0,a.alpha,a.beta,r,t.align??0,t.alignScale??60,t.lref??80].join(`|`)}function Be(e,t){let n=De(t.e),r=t.smax??.45;if(n===0||r===0)return;let i=t.work===void 0?ze(e,t,n,r):void 0;if(i!==void 0){let e=Re.get(i);if(e!==void 0)return e}let a=Me(e),o=(t.L0??A(e,t.H))*(1+n),s=ke(e,t),c=Math.min(1,n/t.eRef)*r*Math.min(1,o/(t.lref??80));if(c===0)return;let l=t.gravity??z,u=Math.min(1,Math.max(-1,Ee(e,t)/L)),d=Ne(a,s,c,l.alpha,l.beta,u),f=Y(e,t,n),p={frame:a,radius:Le(a,o,f,d,t.work,f,!0),deflection:d};if(i!==void 0){if(Re.size>=re){let e=Re.keys().next().value;e!==void 0&&Re.delete(e)}Re.set(i,p)}return p}function Ve(e,t,n,r,i){let{frame:a,radius:o,deflection:s}=i,c=t.n-1,l=xe(e);for(let i=0;i<t.n;i++){let u=r+i*3;if(i===0||i===t.n-1){let t=i===0?e.a:e.b;n[u]=t.x,n[u+1]=t.y,n[u+2]=0;continue}let d=l?c-i:i,f=d*2<=c?d/c:1-(c-d)/c,p=f*f,m=3*p-2*p*f,h=3*f*(1-f),g=16*p*(1-f)*(1-f);n[u]=a.a.x+a.dx*m+o*(h*s.ux+s.c*g*s.gx),n[u+1]=a.a.y+a.dy*m+o*(h*s.uy+s.c*g*s.gy),n[u+2]=o*(h*s.uz+s.c*g*s.gz)}}function He(e,t,n){let{frame:r,radius:i,deflection:a}=n,o=$e(e,t,Oe(t),oe),s=t.n-1,c=xe(e),l=Array(t.n);for(let t=0;t<=s;t++){if(t===0||t===s){let n=t===0?e.a:e.b,r=n.x<o.minX?o.minX:n.x>o.maxX?o.maxX:n.x,i=n.y<o.minY?o.minY:n.y>o.maxY?o.maxY:n.y;(r!==n.x||i!==n.y)&&(ye+=1),l[t]={x:r,y:i,z:0};continue}let n=c?s-t:t,u=n*2<=s?n/s:1-(s-n)/s,d=u*u,f=3*d-2*d*u,p=3*u*(1-u),m=16*d*(1-u)*(1-u),h=r.a.x+r.dx*f+i*(p*a.ux+a.c*m*a.gx),g=r.a.y+r.dy*f+i*(p*a.uy+a.c*m*a.gy),_=i*(p*a.uz+a.c*m*a.gz),v=h<o.minX?o.minX:h>o.maxX?o.maxX:h,y=g<o.minY?o.minY:g>o.maxY?o.maxY:g,b=_<0?0:_>o.maxZ?o.maxZ:_;(v!==h||y!==g||b!==_)&&(ye+=1),l[t]={x:v,y,z:b}}return l}function Ue(e,t,n,r){let i=$e(e,t,Oe(t),oe);for(let e=0;e<t.n;e++){let t=r+e*3,a=Math.min(i.maxX,Math.max(i.minX,n[t])),o=Math.min(i.maxY,Math.max(i.minY,n[t+1])),s=Math.min(i.maxZ,Math.max(0,n[t+2]));(a!==n[t]||o!==n[t+1]||s!==n[t+2])&&(ye+=1),n[t]=a,n[t+1]=o,n[t+2]=s}}function We(e,t,n){let r=$e(e,t,Oe(t),oe);for(let e of n){let t=Math.min(r.maxX,Math.max(r.minX,e.x)),n=Math.min(r.maxY,Math.max(r.minY,e.y)),i=Math.min(r.maxZ,Math.max(0,e.z));(t!==e.x||n!==e.y||i!==e.z)&&(ye+=1),e.x=t,e.y=n,e.z=i}}function Ge(e,t){let n=Be(e,t);if(!n){let n=N(e,Ae(t)),r=ke(e,t);if(r!==0){let t=Me(e),i=Math.sin(r),a=Math.cos(r);for(let e=1;e<n.length-1;e++){let r=n[e].z;n[e].x+=r*i*t.nx,n[e].y+=r*i*t.ny,n[e].z=r*a}}return We(e,t,n),n}return He(e,t,n)}function Ke(e,t,n,r){let i=Be(e,t);i?Ve(e,t,n,r,i):je(e,t,n,r),Ue(e,t,n,r)}function qe(e,t,n,r){e.minX=Math.min(e.minX,t-r),e.minY=Math.min(e.minY,n-r),e.maxX=Math.max(e.maxX,t+r),e.maxY=Math.max(e.maxY,n+r)}function Je(e,t,n){let r=[-e*Math.sin(n)+t*Math.cos(n),e*Math.sin(n)+t*Math.cos(n)],i=Math.atan2(e,t);for(let a of[i-Math.PI,i,i+Math.PI])a>=-n&&a<=n&&r.push(e*Math.sin(a)+t*Math.cos(a));return[Math.min(...r),Math.max(...r)]}var Ye=new Map,Xe=new Map;function Ze(e,t,n){let r=Me(e);return[r.dx,r.dy,t.H,n,t.smax??.45,(t.gravity??z).alpha,t.lref??80].join(`|`)}function Qe(e,t,n,r){let i=Xe.get(r);if(i!==void 0)return i;let a=Me(e),o=A(e,t.H)*(1+n),s=Y(e,{...t,L0:void 0,work:void 0},n),c=Math.min(1,n)*f,l=Math.min(1,n)*(t.smax??.45)*Math.min(1,o/(t.lref??80)),u=(t.gravity??z).alpha,d=c===0?0:2*c/30,p=Math.PI/2/6,m=[],h=[],g=[],_=[],v=[],y=[],b=[],x=[],S=(e,t)=>{m.push(e),h.push(t.ux),g.push(t.uy),_.push(t.uz),v.push(t.gx),y.push(t.gy),b.push(t.gz),x.push(t.c)};for(let e=0;e<=30;e++){let t=c===0?0:-c+e*d;if(S(s,Ne(a,t,0,u,0,1)),l!==0){let e=Ne(a,t,l,u,0,1);S(Ie(a,o,s,e),e);for(let e=1;e<=6;e++)for(let n of[-1,1]){let r=Ne(a,t,l,u,e*p,n);S(Ie(a,o,s,r),r)}}}let C={target:o,rigid:s,thetaMax:c,cMax:l,radii:m,ux:h,uy:g,uz:_,gx:v,gy:y,gz:b,c:x};if(Xe.size>=ae){let e=Xe.keys().next().value;e!==void 0&&Xe.delete(e)}return Xe.set(r,C),C}function $e(e,t,n,r){let i=De(n),a=Ze(e,t,i),o=`${e.a.x}|${e.a.y}|${e.b.x}|${e.b.y}|${a}|${r.light.dir.x}|${r.light.dir.y}|${r.light.elevation}|${r.width}`,s=Ye.get(o);if(s)return s;let c=Me(e),{target:l,rigid:u,thetaMax:d,cMax:f,radii:p,ux:m,uy:h,uz:g,gx:_,gy:v,gz:y,c:b}=Qe(e,t,i,a),x={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0,maxZ:u*.75+R*Math.max(1,l)},S=r.width/2,C=Math.tan(r.light.elevation),w=r.light.dir.x/C,T=r.light.dir.y/C,E={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0};for(let e=0;e<=32;e++){let t=ue[e],n=de[e],i=fe[e],a=c.a.x+c.dx*t,o=c.a.y+c.dy*t,s=u*(n+f*i);qe(E,a-s,o-s,S),qe(E,a+s,o+s,S),qe(E,a-s-w*s,o-s-T*s,S),qe(E,a+s-w*s,o+s-T*s,S);let l=a,D=o,O=a,k=o;for(let e=0;e<p.length;e++){let t=p[e],r=a+t*(n*m[e]+b[e]*i*_[e]),s=o+t*(n*h[e]+b[e]*i*v[e]),c=t*(n*g[e]+b[e]*i*y[e]);r<l&&(l=r),s<D&&(D=s),r>O&&(O=r),s>k&&(k=s);let u=r-w*c,d=s-T*c;u<l&&(l=u),d<D&&(D=d),u>O&&(O=u),d>k&&(k=d)}let A=u*n,j=Math.sin(d),M=a-A*j*Math.abs(c.nx),N=o-A*j*Math.abs(c.ny),P=a+A*j*Math.abs(c.nx),F=o+A*j*Math.abs(c.ny);M<l&&(l=M),N<D&&(D=N),P>O&&(O=P),F>k&&(k=F);let[ee,I]=Je(c.nx,-r.light.dir.x/C,d),[L,R]=Je(c.ny,-r.light.dir.y/C,d),z=a+A*ee,B=o+A*L,te=a+A*I,ne=o+A*R;z<l&&(l=z),B<D&&(D=B),te>O&&(O=te),ne>k&&(k=ne),qe(x,l,D,S),qe(x,O,k,S)}let D=f===0?0:ee*Math.max(1,l);if(x.minX=Math.max(E.minX,x.minX-D),x.minY=Math.max(E.minY,x.minY-D),x.maxX=Math.min(E.maxX,x.maxX+D),x.maxY=Math.min(E.maxY,x.maxY+D),x.minX=Math.min(x.minX,e.a.x-S,e.b.x-S),x.minY=Math.min(x.minY,e.a.y-S,e.b.y-S),x.maxX=Math.max(x.maxX,e.a.x+S,e.b.x+S),x.maxY=Math.max(x.maxY,e.a.y+S,e.b.y+S),Ye.size>=ie){let e=Ye.keys().next().value;e!==void 0&&Ye.delete(e)}return Ye.set(o,x),x}function et(e,t,n,r,i){let a=$e(e,t,n,i);r.minX=Math.min(r.minX,a.minX),r.minY=Math.min(r.minY,a.minY),r.maxX=Math.max(r.maxX,a.maxX),r.maxY=Math.max(r.maxY,a.maxY)}var tt=.001,nt=Math.sqrt(3)/2,rt=1e-4;function it(e){return!Number.isFinite(e)||!(e>0)?0:Math.tan(Math.min(e,Math.PI/2))}function at({z:e,elevation:t,size:n,dir:r,normal:i}){let a=it(n),o=Math.sin(t);if(!(e>0)||!Number.isFinite(e)||!(o>0)||!(a>0))return 0;let s=i.x*r.x+i.y*r.y,c=-i.x*r.y+i.y*r.x,l=e*a/o*Math.sqrt(c*c+s*s/(o*o));return Number.isFinite(l)?l:0}var ot=e=>{let t=String(e);return/e/i.test(t)?e.toFixed(20).replace(/0+$/,``):t.includes(`.`)?t:`${t}.0`},st=`
// P125: 足跡の関数(src/render/footprint.ts と同じ式・同じ定数)。
const float PENUMBRA_W_MIN = ${ot(tt)};
// P87: 画素(1×1 の箱)のうち、画面の向き (a, b)(|n.x|, |n.y|、a ≥ b)の座標が t より小さい部分の面積(台形の分布の累積)。
float pixelBelow(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  float mid = 0.5 * (a - b);
  if (t <= -lo) return 0.0;
  if (t >= lo) return 1.0;
  if (b < ${ot(rt)}) return clamp(0.5 + t / a, 0.0, 1.0);
  if (t < -mid) return (t + lo) * (t + lo) / (2.0 * a * b);
  if (t > mid) return 1.0 - (lo - t) * (lo - t) / (2.0 * a * b);
  return 0.5 + t / a;
}
// P125: pixelBelow の原始関数の t ≤ 0 の側。
float pixelBelowIntegralNeg(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  if (t <= -lo) return 0.0;
  if (b < ${ot(rt)}) {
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
`,ct=1e-4,lt=.001,ut=1e4,dt=1e-6,ft=1e-12,pt=.25,mt=1/64,ht=.001,gt=1e-6,_t=1e-12,vt=`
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
`,yt=`
// P130: 焦光の関数(src/render/caustic.ts と同じ式・同じ定数)。
const float CAUSTIC_PERP_MIN = ${ot(ct)};
const float CAUSTIC_LAND_MIN = ${ot(lt)};
const float CAUSTIC_FAR = ${ot(ut)};
const float CAUSTIC_SPREAD_MIN = ${ot(dt)};
const float CAUSTIC_NORMAL_MIN2 = ${ot(ft)};
const float CAUSTIC_SPLIT_HALF = ${ot(pt)};
const float CAUSTIC_FAST_SPLIT_HALF = ${ot(mt)};
const float CAUSTIC_THIN = ${ot(rt)};
const float CAUSTIC_THIN_SMOOTH = ${ot(ht)};
const float CAUSTIC_ETA_MIN = ${ot(gt)};
const float CAUSTIC_LIGHT_Z_MIN = ${ot(_t)};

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

`,bt=`${yt}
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

`,xt=`${yt}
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
`,St=`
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
`,Ct=1e30;function wt(e){return typeof e!=`number`||!Number.isFinite(e)||!(e>0)?0:Math.min(e,Ct)}function Tt(e,t){let n=e.count>0?e.start[e.count]:0,r=t&&t.length>=n*3?t:new Float64Array(n*3),i=e.center,a=e.bandNormal;if(!a)return r.fill(0,0,n*3),r;for(let t=0;t<e.count;t+=1){let n=e.start[t],o=e.start[t+1]-1;for(let e=n;e<=o;e+=1){let t=e>n?e-1:e,s=e<o?e+1:e,c=Math.hypot(i[s*3]-i[t*3],i[s*3+1]-i[t*3+1],i[s*3+2]-i[t*3+2]),l=0,u=0,d=0;Number.isFinite(c)&&c>=1e-12&&(l=(a[s*3]-a[t*3])/c,u=(a[s*3+1]-a[t*3+1])/c,d=(a[s*3+2]-a[t*3+2])/c,Number.isFinite(l)&&Number.isFinite(u)&&Number.isFinite(d)||(l=0,u=0,d=0)),r[e*3]=l,r[e*3+1]=u,r[e*3+2]=d}}return r}var Et=`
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
`,Dt=.5,Ot=.5,kt=.2;function At(e){let t=e.shade,n=typeof t==`number`&&Number.isFinite(t)?Math.min(1,Math.max(0,t)):kt,r=e.shadow?.strength,i=typeof r==`number`&&Number.isFinite(r)?Math.max(0,r):1,a=Math.min(1,i*n),o=e.material?.name===`glass`?e.material.shadowClear:void 0;return{k:n,sigma:i,kappa:a,kappaDark:Math.min(1,Math.max(0,a*(1-(typeof o==`number`&&Number.isFinite(o)?o:0))))}}function jt(e,t){let n=1-t.kappaDark;return[e[0]*n,e[1]*n,e[2]*n,1]}var Mt=.001,Nt=e=>Number.isNaN(e)?0:Math.min(1,Math.max(0,e)),Pt=e=>Number.isNaN(e)||!(e>0)?0:e,Ft=e=>Number.isNaN(e)?Mt:Math.min(1,Math.max(e,Mt));function It(e,t){return!(e>0)||t===1/0?0:e===1/0?1:Nt(e/(e+Math.max(0,t)))}function Lt(e,t){return t===0||e===1?0:e===0?1/0:t*-Math.log(e)}function Rt(e,t,n){let r=Pt(n),i=Lt(e,t),a=r===0?1:Math.exp(-r),o=It(r,Number.isNaN(i)?0:i),s=Math.exp(-(i+r))+(o===0?0:e*o*(1-a)*a/2);return s>0?-Math.log(s):1/0}function zt(e,t,n){let r=Ft(e),i=r>=1?0:t*-Math.log(r),a=(Number.isNaN(i)?0:i)+Pt(n);return Number.isNaN(a)?0:a}function Bt(e){let t=e.map(e=>e===1/0?1/0:Number.isNaN(e)?0:e===-1/0?-Number.MAX_VALUE:e),n=t.reduce((e,t)=>t!==1/0&&Math.abs(t)>e?Math.abs(t):e,0);if(!t.some(e=>e===1/0)&&n===0)return{color:[1,1,1],tint:0};let r=n>0?n:1;return{color:t.map(e=>e===1/0?0:e===0?1:Math.exp(-e/r)),tint:r}}function Vt(e,t){let n=Math.cos(e),r=Math.sin(e),i=Math.cos(t),a=Math.sin(t);return new Float64Array([i,-a,0,n*a,n*i,-r,r*a,r*i,n])}function Ht(e){return e===void 0||e.tilt===0&&e.turn===0&&(e.zoom===void 0||e.zoom===1)}function Ut(e){let t=Math.log2(e);if(!Number.isInteger(e)||e<1||!Number.isInteger(t)||t>30)throw Error(`表の texture の幅は正の整数の 2 の冪であること: ${e}`);return{mask:e-1,shift:t}}var Wt=7,Gt=Float32Array.BYTES_PER_ELEMENT,Kt=`#version 300 es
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
}`,qt=`#version 300 es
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
}`,Jt=`#version 300 es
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
}`,Yt=1024,{mask:Xt,shift:Zt}=Ut(Yt),Qt=16384,$t=6,en=`#version 300 es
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
  return texelFetch(table, ivec2(texel & ${Xt}, texel >> ${Zt}), 0);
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
}`,tn=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,nn=`
const float BOX_FLOAT_MAX = 3.4e38;
out vec4 outColor;
vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${Xt}, texel >> ${Zt}), 0);
}
int boxFragmentTexel() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  return p.y * ${Yt} + p.x;
}
// Math.hypot の写し(大きな成分の 2 乗で溢れない)。成分に有限でない数があれば有限でない数か NaN を返す。
float boxLength(vec3 v) {
  float m = max(max(abs(v.x), abs(v.y)), abs(v.z));
  return m > 0.0 && m <= BOX_FLOAT_MAX ? m * length(v / m) : m;
}
bool boxFinite3(vec3 v) {
  return abs(v.x) <= BOX_FLOAT_MAX && abs(v.y) <= BOX_FLOAT_MAX && abs(v.z) <= BOX_FLOAT_MAX;
}
`,rn=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform int uTexels;
uniform float uDepth;
uniform float uRho;
${nn}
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
}`,an=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxValues;
uniform highp sampler2D uBoxSpan;
uniform int uCount;
uniform int uStride;
uniform float uSlope;
${nn}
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
}`,on=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxSpan;
uniform int uTexels;
uniform float uHalfWidth;
${nn}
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
}`,sn=32,cn=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxCorners;
uniform int uCount;
uniform vec4 uRow;
uniform int uFinal;
uniform float uSlotSign;
${nn}
void main() {
  ivec2 o = ivec2(gl_FragCoord.xy);
  float infinity = uintBitsToFloat(0x7f800000u);
  float z = 0.0;
  float hi = -infinity;
  float lo = infinity;
  for (int dy = 0; dy < ${sn}; dy++) {
    int row = (o.y * ${sn} + dy) * ${Yt} + o.x * ${sn};
    if (row >= uCount) break;
    for (int dx = 0; dx < ${sn}; dx++) {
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
}`,ln=`#version 300 es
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
  for (int dy = 0; dy < ${sn}; dy++) {
    int y = o.y * ${sn} + dy;
    if (y >= uSize.y) break;
    for (int dx = 0; dx < ${sn}; dx++) {
      int x = o.x * ${sn} + dx;
      if (x >= uSize.x) break;
      vec4 v = texelFetch(uBoxStage, ivec2(x, y), 0);
      if (v.x > z) z = v.x;
      if (v.y > hi) hi = v.y;
      if (v.z < lo) lo = v.z;
    }
  }
  outColor = vec4(z, hi, lo, uFinal == 1 ? uSlotSign : 0.0);
}`,un=`#version 300 es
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
}`,dn=`#version 300 es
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
}`,fn=`#version 300 es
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
}`,pn=`#version 300 es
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
}`,mn=`#version 300 es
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
${Et}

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
}`,hn=`#version 300 es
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
}`,gn=hn.replace(`#version 300 es
`,`#version 300 es
#define SCATTER_BOX
`),_n=`#version 300 es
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
${st}
// P122: 板の透過(src/render/caustic.ts の PLATE_GLSL = plateTransmittance の写し)。
${vt}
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
}`;function vn(e,t=Kt,n=_n,r){let i=(t,n)=>{let i=e.createShader(t);if(!i)throw Error(`Unable to create WebGL band shader`);if(e.shaderSource(i,n),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(i)??`WebGL band shader compilation failed`;throw e.deleteShader(i),r?.add(n),Error(t)}return i},a=i(e.VERTEX_SHADER,t),o;try{o=i(e.FRAGMENT_SHADER,n)}catch(t){throw e.deleteShader(a),t}let s=e.createProgram();if(!s)throw e.deleteShader(a),e.deleteShader(o),Error(`Unable to create WebGL band program`);if(e.attachShader(s,a),e.attachShader(s,o),e.linkProgram(s),e.deleteShader(a),e.deleteShader(o),!e.getProgramParameter(s,e.LINK_STATUS)){let t=e.getProgramInfoLog(s)??`WebGL band program link failed`;throw e.deleteProgram(s),Error(t)}return s}function yn(e,t,n){let r=e.createShader(e.VERTEX_SHADER),i=e.createShader(e.FRAGMENT_SHADER),a=r&&i?e.createProgram():null;if(!r||!i||!a)throw r&&e.deleteShader(r),i&&e.deleteShader(i),Error(`Unable to create WebGL band program`);return e.shaderSource(r,t),e.compileShader(r),e.shaderSource(i,n),e.compileShader(i),e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),{program:a,vertex:r,fragment:i,vertexSource:t,fragmentSource:n}}function bn(e,t,n){let{program:r,vertex:i,fragment:a}=t,o=e.getProgramParameter(r,e.LINK_STATUS),s=``;if(!o){for(let[r,o]of[[i,t.vertexSource],[a,t.fragmentSource]])e.getShaderParameter(r,e.COMPILE_STATUS)||(n.add(o),s||=e.getShaderInfoLog(r)??``);s||=e.getProgramInfoLog(r)??``}if(e.deleteShader(i),e.deleteShader(a),!o)throw e.deleteProgram(r),Error(s||`WebGL band program link failed`);return r}function xn(e,t){e.deleteShader(t.vertex),e.deleteShader(t.fragment),e.deleteProgram(t.program)}var Sn=1e6,Cn=/^#[0-9a-f]{6}$/i,X=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,wn=4,Tn=4,En=5,Dn=6,On=Math.PI/4,kn=-Math.SQRT1_2,An=-Math.SQRT1_2,jn=1.5,Mn=1e6,Nn=1e30,Pn=e=>Number.isInteger(e)?`${e}.0`:String(e),Fn=`#version 300 es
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

const float SHADOW_FLOAT_MAX = 3.4e38;
// SHADOW_SHIFT_MAX(TS の同名の定数 1e30)。
const float SHADOW_SHIFT_MAX = 1e30;

vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${Xt}, texel >> ${Zt}), 0);
}
// Math.hypot の写し(大きな成分の 2 乗で溢れない)。
float shadowLength(vec2 v) {
  float m = max(abs(v.x), abs(v.y));
  return m > 0.0 && m <= SHADOW_FLOAT_MAX ? m * length(v / m) : m;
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
  float l = shadowLength(t);
  if (l > 1e-12) return vec2(-t.y / l, t.x / l);
  vec2 e = plus - center;
  float el = shadowLength(e);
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
  float ppw = shadowLength(s);
  return ppw >= 0.0 && ppw <= SHADOW_FLOAT_MAX ? ppw : 0.0;
}
// 光源の像の布の上の半幅 b(src/render/footprint.ts の lightImageHalfWidth と同じ式。有限でなければ 0)。
float lightImageHalfWidth(float z, vec2 n) {
  float t = uShadowLens.x;
  float s = uShadowLens.y;
  if (!(z > 0.0) || !(z <= SHADOW_FLOAT_MAX) || !(s > 0.0) || !(t > 0.0)) return 0.0;
  float along = dot(n, uShadowLight.xy) / s;
  float across = -n.x * uShadowLight.y + n.y * uShadowLight.x;
  float b = (z * t / s) * sqrt(across * across + along * along);
  return b <= SHADOW_FLOAT_MAX ? b : 0.0;
}
float blurOf(float z, vec2 n, float limit) {
  float w = min(${Pn(nt)} * lightImageHalfWidth(z, n), limit);
  return w > 0.0 && w <= SHADOW_FLOAT_MAX ? w : 0.0;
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
  float tLength = shadowLength(after - before);
  float h = dot(plus.xy - c, left);
  vec2 n = (h < 0.0 ? -1.0 : 1.0) * left;
  h = abs(h) <= SHADOW_FLOAT_MAX ? abs(h) : 0.0;
  float ppw = pixelsPerWorld(c, n);
  float fringe = ppw > 0.0 ? min(${Pn(jn)} / ppw, SHADOW_SHIFT_MAX) : 0.0;
  float blurLimit = ppw > 0.0 ? min(${Pn(Mn)} / ppw, SHADOW_SHIFT_MAX) : SHADOW_SHIFT_MAX;
  float wPlus = blurOf(plus.z, n, blurLimit);
  float wMinus = blurOf(minus.z, n, blurLimit);
  // 曲がりの内側の抑え(3 点の外接円の半径。今の半幅 h + fringe より狭めない。線の端の点は抑えない)。
  float bend = uintBitsToFloat(0x7f800000u);
  float turn = 0.0;
  if (i > first && i < last) {
    vec2 a = c - before;
    vec2 b = after - c;
    turn = a.x * b.y - a.y * b.x;
    if (turn != 0.0) bend = (shadowLength(a) * shadowLength(b) * tLength) / (2.0 * abs(turn));
  }
  float outward = side == 0 ? 1.0 : -1.0;
  float w = side == 0 ? wPlus : wMinus;
  vec2 o = outward * n;
  float ext = h + w + fringe;
  if (w > 0.0 && dot(o, left) * turn > 0.0) ext = min(ext, max(h + fringe, bend));
  vec2 at = (side == 0 ? plus.xy : minus.xy) + o * (ext - h);
  vNormal = vec3(h, wPlus, wMinus);
  vAcross = outward * ext;
  vec4 range = texelFetch(uBoxRange, ivec2(0, 0), 0);
  float depth = boxTexel(uBoxPoints, 3 * i + 2).w + 0.5 * abs(range.w);
  vWorld = vec3(at, 0.0);
  vec4 clip = uProj * (uView * vec4(vWorld, 1.0));
  clip.z = (depth * 2.0 - 1.0) * clip.w;
  gl_Position = clip;
}`,In=[rn,an,on,cn,ln];function Ln(e){e.getExtension(`KHR_parallel_shader_compile`);let t=vn(e),n=(t,n)=>{let r=e.getUniformLocation(t,n);if(r===null)throw Error(`WebGL band uniform ${n} is unavailable`);return r},r=e=>n(t,e),i={program:t,view:r(`uView`),proj:r(`uProj`),shadow:r(`uShadow`),shadowColor:r(`uShadowColor`),shadowAlpha:r(`uShadowAlpha`),cloth:r(`uCloth`),fill:r(`uFill`),front:r(`uFront`),back:r(`uBack`),light:r(`uLight`),viewDir:r(`uViewDir`),ambient:r(`uAmbient`),diffuse:r(`uDiffuse`),plate:r(`uPlate`)},a=e.createVertexArray(),o=e.createBuffer(),s=e.createBuffer(),c=e.createBuffer(),l=null,u=new Float32Array;if(!a||!o||!s||!c)throw Error(`Unable to create WebGL band buffers`);e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,o),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,s);for(let t=0;t<4;t+=1)e.enableVertexAttribArray(t);e.bindVertexArray(null);let d=new Float32Array,f=new Float32Array,p=new Float64Array,m=new Float64Array,h=new Float32Array(16),g=new Float32Array(16),_=0,v=-1,y=-1,b,x=t=>{let n=Wt*Gt,r=t*n;e.bindBuffer(e.ARRAY_BUFFER,o),e.vertexAttribPointer(0,3,e.FLOAT,!1,n,r),e.vertexAttribPointer(1,3,e.FLOAT,!1,n,r+3*Gt),e.vertexAttribPointer(2,1,e.FLOAT,!1,n,r+6*Gt),e.bindBuffer(e.ARRAY_BUFFER,c),e.vertexAttribPointer(3,1,e.FLOAT,!1,Gt,t*Gt)},S=new Map,C=new Set,w=(e,t)=>`${e}\u0000${t}`,T=(t,n)=>{let r=w(t,n);if(!(S.has(r)||C.has(t)||C.has(n)))try{S.set(r,yn(e,t,n))}catch{}},E=(t,n)=>{let r=w(t,n),i=S.get(r);if(i)return S.delete(r),bn(e,i,C);if(C.has(t)||C.has(n))throw Error(`WebGL band shader compilation failed`);return vn(e,t,n,C)},D=(t,n)=>{let r=w(t,n),i=S.get(r);i&&(S.delete(r),xn(e,i))},O,k=!1,A=new Float32Array,j=new Float32Array,M=new Float64Array,N=()=>{if(O||k)return O;let t;try{t=vn(e,qt,un)}catch{k=!0;return}let r=e.createBuffer();if(!r){e.deleteProgram(t),k=!0;return}let i=e=>n(t,e);return O={program:t,view:i(`uView`),proj:i(`uProj`),front:i(`uFront`),back:i(`uBack`),light:i(`uLight`),eye:i(`uEye`),ambient:i(`uAmbient`),diffuse:i(`uDiffuse`),silk:i(`uSilk`),streak:i(`uStreak`),tangentBuffer:r},O},P,F=!1,ee=()=>{if(P||F)return P;let t;try{t=vn(e,dn,fn)}catch{F=!0;return}let r=e=>n(t,e);return P={program:t,view:r(`uView`),proj:r(`uProj`),front:r(`uFront`),back:r(`uBack`),light:r(`uLight`),eye:r(`uEye`),ambient:r(`uAmbient`),diffuse:r(`uDiffuse`),rubber:r(`uRubber`)},P},I,L=!1,R=()=>{if(I||L)return I;let t;try{t=vn(e,qt,pn)}catch{L=!0;return}let r=e.createBuffer();if(!r){e.deleteProgram(t),L=!0;return}let i=e=>n(t,e);return I={program:t,view:i(`uView`),proj:i(`uProj`),pass:i(`uPass`),front:i(`uFront`),back:i(`uBack`),light:i(`uLight`),eye:i(`uEye`),glass:i(`uGlass`),glassB:i(`uGlassB`),glassC:i(`uGlassC`),tangentBuffer:r},I},z,B=!1,te=!1,ne=()=>{if(z||B)return z;let t;try{t=E(Jt,mn)}catch{B=!0;return}let r=e.createBuffer();if(!r){e.deleteProgram(t),B=!0;return}let i=e=>n(t,e);try{z={program:t,view:i(`uView`),proj:i(`uProj`),pass:i(`uPass`),front:i(`uFront`),back:i(`uBack`),light:i(`uLight`),eye:i(`uEye`),glass:i(`uGlass`),glassB:i(`uGlassB`),glassC:i(`uGlassC`),thick:i(`uThick`),boxSpan:i(`uBoxSpan`),slopeBuffer:r}}catch{e.deleteProgram(t),e.deleteBuffer(r),B=!0;return}return z},re,ie=!1,ae=!1,oe=()=>{if(re||ie)return re;let t;try{t=vn(e,qt,hn)}catch{ie=!0;return}let r=e=>n(t,e);try{re={program:t,view:r(`uView`),proj:r(`uProj`),pass:r(`uPass`),light:r(`uLight`),eye:r(`uEye`),scatter:r(`uScatter`),scatterColor:r(`uScatterColor`),scatterB:r(`uScatterB`)}}catch{e.deleteProgram(t),ie=!0;return}return re},V=0,se=-1,H=new Float64Array,ce=new Float64Array,U=new Float64Array,W=new Float64Array,le=!1,ue=(e,t,n)=>{for(let r=0;r<n;r+=1)if(!Object.is(e[r],t[r]))return!1;return!0},de=(e,t,n)=>{let r=e.length>=n?e:new Float64Array(n);for(let e=0;e<n;e+=1)r[e]=t[e];return r},fe=e=>{let t=e.count>0?e.start[e.count]:0,n=e.band,r=e.bandNormal,i=n!==void 0&&r!==void 0;se===e.count&&le===i&&ue(H,e.start,e.count+1)&&ue(ce,e.center,t*3)&&(!i||ue(U,n,t*3)&&ue(W,r,t*3))||(V+=1,se=e.count,le=i,H=de(H,e.start,e.count+1),ce=de(ce,e.center,t*3),i&&(U=de(U,n,t*3),W=de(W,r,t*3)))},pe=0,G=-1,K=e=>{G!==pe&&(G=pe,fe(e))},me=-1,he=(e,t,n)=>(K(e),M.length<n*3&&(M=new Float64Array(n*3),me=-1),me!==V&&(Tt({count:e.count,start:e.start,center:e.center,bandNormal:t},M),me=V),M),ge=!1,_e,ve=!1,ye,be=!1,q,J=!1,xe,Se=!1,Ce=(t,r)=>{let i;try{i=E(en,t)}catch{return}try{return r(e=>n(i,e),i)}catch{e.deleteProgram(i);return}},we=e=>({faceBase:e(`uFaceBase`),points:e(`uBoxPoints`),values:e(`uBoxValues`),corners:e(`uBoxCorners`),range:e(`uBoxRange`)}),Te=()=>(ye||be||(ye=Ce(_n,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),shadow:e(`uShadow`),shadowColor:e(`uShadowColor`),shadowAlpha:e(`uShadowAlpha`),cloth:e(`uCloth`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),viewDir:e(`uViewDir`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),box:we(e)})),be=!ye),ye),Ee=()=>(q||J||(q=Ce(fn,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),rubber:e(`uRubber`),box:we(e)})),J=!q),q),De=()=>(xe||Se||(xe=Ce(un,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),silk:e(`uSilk`),streak:e(`uStreak`),box:we(e)})),Se=!xe),xe),Oe,ke=!1,Ae=!1,je=()=>(Oe||ke||(Oe=Ce(mn,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),pass:e(`uPass`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),glass:e(`uGlass`),glassB:e(`uGlassB`),glassC:e(`uGlassC`),thick:e(`uThick`),box:we(e)})),ke=!Oe),Oe),Me,Ne=!1,Pe=()=>{if(Me||Ne)return Me;let t;try{t=E(Fn,_n)}catch{Ne=!0;return}let r=e=>n(t,e);try{Me={program:t,view:r(`uView`),proj:r(`uProj`),shadow:r(`uShadow`),shadowColor:r(`uShadowColor`),shadowAlpha:r(`uShadowAlpha`),cloth:r(`uCloth`),front:r(`uFront`),back:r(`uBack`),light:r(`uLight`),viewDir:r(`uViewDir`),ambient:r(`uAmbient`),diffuse:r(`uDiffuse`),plate:r(`uPlate`),points:r(`uBoxPoints`),corners:r(`uBoxCorners`),range:r(`uBoxRange`),shadowLight:r(`uShadowLight`),shadowLens:r(`uShadowLens`)}}catch{e.deleteProgram(t),Ne=!0;return}return Me},Fe,Y=!1,Ie=()=>(Fe||Y||(Fe=Ce(gn,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),pass:e(`uPass`),light:e(`uLight`),eye:e(`uEye`),scatter:e(`uScatter`),scatterColor:e(`uScatterColor`),scatterB:e(`uScatterB`),thick:e(`uThick`),box:we(e)})),Y=!Fe),Fe),Le=(e,t,n=!1)=>{if(e===`glass`?(!Oe&&!ke&&T(en,mn),t&&!Fe&&!Y&&T(en,gn)):(e===`silk`&&!xe&&!Se&&T(en,un),e===`standard`&&!ye&&!be&&T(en,_n),e===`silk`||n&&e!==`rubber`||q||J||T(en,fn)),!_e&&!ve)for(let e of In)T(tn,e);!Me&&!Ne&&T(Fn,_n)},Re=()=>{if(_e||ve)return _e;if(!e.getExtension(`EXT_color_buffer_float`)){for(let e of In)D(tn,e);ve=!0;return}let t=[],n=(n,r)=>{let i=E(tn,n);return t.push(i),{program:i,u:Object.fromEntries(r.map(t=>[t,e.getUniformLocation(i,t)]))}},r;try{r={valuesPass:n(rn,[`uBoxPoints`,`uTexels`,`uDepth`,`uRho`]),spanPass:n(an,[`uBoxPoints`,`uBoxValues`,`uBoxSpan`,`uCount`,`uStride`,`uSlope`]),cornerPass:n(on,[`uBoxPoints`,`uBoxSpan`,`uTexels`,`uHalfWidth`]),reduceFirst:n(cn,[`uBoxCorners`,`uCount`,`uRow`,`uFinal`,`uSlotSign`]),reduceNext:n(ln,[`uBoxStage`,`uSize`,`uFinal`,`uSlotSign`])}}catch{for(let n of t)e.deleteProgram(n);for(let e of In)D(tn,e);ve=!0;return}let i=e.createVertexArray(),o=e.createVertexArray(),c=e.createFramebuffer(),l=Array.from({length:10},()=>e.createTexture());if(!i||!o||!c||l.some(e=>!e)){i&&e.deleteVertexArray(i),o&&e.deleteVertexArray(o),c&&e.deleteFramebuffer(c);for(let t of l)t&&e.deleteTexture(t);for(let n of t)e.deleteProgram(n);ve=!0;return}e.bindVertexArray(i),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,s),e.activeTexture(ze[0]);for(let t of l)e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindVertexArray(a);let u=l,d=e=>({texture:u[e],width:0,rows:0}),f=Number(e.getParameter(e.MAX_TEXTURE_SIZE));return _e={vao:i,points:{textures:u.slice(0,3),rows:[0,0,0],turn:2,texels:3,data:new Float32Array},values:d(3),corners:d(4),range:d(5),spans:[d(6),d(7)],stages:[d(8),d(9)],framebuffer:c,passVao:o,...r,maxRows:Number.isFinite(f)&&f>0?Math.min(f,Qt):Qt},_e},ze=[e.TEXTURE6,e.TEXTURE7,e.TEXTURE8,e.TEXTURE9],Be=(t,n,r)=>{t.turn=(t.turn+1)%3;let i=t.texels===0?1:Yt;e.activeTexture(ze[n]),e.bindTexture(e.TEXTURE_2D,t.textures[t.turn]),t.rows[t.turn]!==r&&(e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,i,r,0,e.RGBA,e.FLOAT,null),t.rows[t.turn]=r),e.texSubImage2D(e.TEXTURE_2D,0,0,0,i,r,e.RGBA,e.FLOAT,t.data,0)},Ve=(e,t)=>Math.max(1,Math.ceil(e*t/Yt)),He=(e,t)=>{let n=4*Yt*t;return e.data.length<n&&(e.data=new Float32Array(n)),e.data},Ue=(t,n,r)=>{(t.width!==n||t.rows!==r)&&(e.activeTexture(ze[0]),e.bindTexture(e.TEXTURE_2D,t.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,r,0,e.RGBA,e.FLOAT,null),t.width=n,t.rows=r)},We=-1,Ge=NaN,Ke=NaN,qe=0,Je=e=>{let t=0;for(let n=0;n<e.count;n+=1)t=Math.max(t,e.start[n+1]-e.start[n]);let n=0;for(;2**n<t;)n+=1;return n},Ye=(t,n,r,i,a,o,s,c)=>{K(n);let l=n.band,u=n.bandNormal,d=n.center,f=1/(n.count+1),p=We===V&&Object.is(Ge,i)&&Object.is(Ke,a)&&qe===r,m=Ve(1,r);if(!p){let e=He(t.points,Ve(3,r));for(let t=0;t<n.count;t+=1){let r=n.start[t],i=n.start[t+1]-1,a=1-(t+1)*f;for(let t=r;t<=i;t+=1){for(let n=0;n<3;n+=1)e[t*12+n]=d[t*3+n],e[t*12+4+n]=l[t*3+n],e[t*12+8+n]=u[t*3+n];e[t*12+3]=r,e[t*12+7]=i,e[t*12+11]=a}}Be(t.points,0,Ve(3,r)),Ue(t.values,Yt,Ve(2,r)),Ue(t.corners,Yt,Ve(4,r)),Ue(t.spans[0],Yt,m),Ue(t.spans[1],Yt,m)}let h=[],g=Math.ceil(Yt/sn),_=Math.ceil(m/sn);for(h.push([g,_]);g>1||_>1;)g=Math.ceil(g/sn),_=Math.ceil(_/sn),h.push([g,_]);let v=h.length-1,y=e=>e===v?t.range:t.stages[e&1];h.forEach(([e,t],n)=>Ue(y(n),e,t));let b=(t,n)=>{e.activeTexture(ze[t]),e.bindTexture(e.TEXTURE_2D,n)},x=t=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.texture,0),e.viewport(0,0,t.width,t.rows)},S=(t,n,r)=>{e.useProgram(t.program),r(t.u),x(n),e.drawArrays(e.TRIANGLES,0,3)};e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.bindVertexArray(t.passVao);let C=t.points.textures[t.points.turn];if(!p){let o=wt(a);b(0,C),S(t.valuesPass,t.values,t=>{e.uniform1i(t.uBoxPoints,$t),e.uniform1i(t.uTexels,2*r),e.uniform1f(t.uDepth,o),e.uniform1f(t.uRho,Dt)}),b(1,t.values.texture);let s=Je(n),c=1;for(let n=-1;n<s;n+=1){let i=1-c;b(2,t.spans[c].texture),S(t.spanPass,t.spans[i],t=>{e.uniform1i(t.uBoxPoints,$t),e.uniform1i(t.uBoxValues,7),e.uniform1i(t.uBoxSpan,8),e.uniform1i(t.uCount,r),e.uniform1i(t.uStride,n<0?0:2**n),e.uniform1f(t.uSlope,Ot)}),c=i}b(2,t.spans[c].texture),S(t.cornerPass,t.corners,t=>{e.uniform1i(t.uBoxPoints,$t),e.uniform1i(t.uBoxSpan,8),e.uniform1i(t.uTexels,4*r),e.uniform1f(t.uHalfWidth,i)}),We=V,Ge=i,Ke=a,qe=r}let w=o?f:-f;b(2,t.corners.texture),S(t.reduceFirst,y(0),t=>{e.uniform1i(t.uBoxCorners,8),e.uniform1i(t.uCount,r),e.uniform4f(t.uRow,s[2],s[6],s[10],s[14]),e.uniform1i(t.uFinal,+(v===0)),e.uniform1f(t.uSlotSign,w)});for(let n=1;n<=v;n+=1){let r=y(n-1);b(3,r.texture),S(t.reduceNext,y(n),t=>{e.uniform1i(t.uBoxStage,9),e.uniform2i(t.uSize,r.width,r.rows),e.uniform1i(t.uFinal,+(n===v)),e.uniform1f(t.uSlotSign,w)})}e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.enable(e.BLEND),c&&e.enable(e.DEPTH_TEST),b(0,C),b(1,t.values.texture),b(2,t.corners.texture),b(3,t.range.texture),e.activeTexture(e.TEXTURE0)},Xe=()=>{for(let t=0;t<4;t+=1)e.activeTexture(ze[t]),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},Ze=(t,n)=>{e.uniform1i(t.points,$t),e.uniform1i(t.values,7),e.uniform1i(t.corners,8),e.uniform1i(t.range,9),e.uniform1i(t.faceBase,n)},Qe=(e,t)=>{if(e.count!==v||t!==y||!b)return!1;if(b===e.start)return!0;for(let t=0;t<=e.count;t+=1)if(b[t]!==e.start[t])return!1;return!0},$e=(t,n)=>{let r=0;for(let e=0;e<t.count;e+=1)r+=Math.max(0,t.start[e+1]-t.start[e]-1);let i=new Uint32Array(r*6),a=0;for(let e=0;e<t.count;e+=1)for(let n=t.start[e];n+1<t.start[e+1];n+=1){let e=n*2;i[a]=e,i[a+1]=e+1,i[a+2]=e+2,i[a+3]=e+2,i[a+4]=e+1,i[a+5]=e+3,a+=6}e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,s),e.bufferData(e.ELEMENT_ARRAY_BUFFER,i,e.STATIC_DRAW),_=a,v=t.count,y=n,b=Uint32Array.from(t.start.subarray(0,t.count+1))},et=(t,n,r,i,a,o,s)=>{let c=n.light?.size??0,l={x:a,y:o},u=e.drawingBufferWidth,f=e.drawingBufferHeight,h=r.view,g=r.proj,_=(e,t,n,r)=>{let i=0;for(let a=0;a<4;a+=1){let o=g[a*4+e];o!==0&&(i+=o*(h[a]*t+h[4+a]*n+h[12+a]*r))}return i},v=(e,t,n,r)=>{let i=_(0,e,t,1),a=_(1,e,t,1),o=Math.max(_(3,e,t,1),1e-6),s=_(0,n,r,0),c=_(1,n,r,0),l=_(3,n,r,0),d=(s*o-i*l)/(o*o)*.5*u,p=(c*o-a*l)/(o*o)*.5*f,m=Math.hypot(d,p);return Number.isFinite(m)?m:0},y=e=>.5*(p[e*4]+p[e*4+2]),b=e=>.5*(p[e*4+1]+p[e*4+3]);for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.start[e+1]-1;for(let e=n;e<=r;e+=1){let t=e>n?e-1:e,a=e<r?e+1:e,o=y(e),u=b(e),f=p[e*4],h=p[e*4+1],g=y(a)-y(t),_=b(a)-b(t),x=Math.hypot(g,_),S=0,C=1;if(x>1e-12)S=-_/x,C=g/x;else{let e=Math.hypot(f-o,h-u);e>1e-12&&(S=(f-o)/e,C=(h-u)/e)}let w=(f-o)*S+(h-u)*C,T=w<0?-1:1,E=T*S,D=T*C;w=Number.isFinite(w)?Math.abs(w):0;let O=v(o,u,E,D),k=O>0?Math.min(jn/O,Nn):0,A=O>0?Math.min(Mn/O,Nn):Nn,j=e=>{let t=at({z:m[e],elevation:i,size:c,dir:l,normal:{x:E,y:D}}),n=Math.min(nt*t,A);return Number.isFinite(n)&&n>0?n:0},M=j(e*2),N=j(e*2+1),P=1/0,F=0;if(e>n&&e<r){let e=o-y(t),n=u-b(t),r=y(a)-o,i=b(a)-u;F=e*i-n*r,F!==0&&(P=Math.hypot(e,n)*Math.hypot(r,i)*x/(2*Math.abs(F)))}for(let t=0;t<2;t+=1){let n=t===0?1:-1,r=e*2+t,i=t===0?M:N,a=n*E,o=n*D,c=w+i+k;i>0&&(a*S+o*C)*F>0&&(c=Math.min(c,Math.max(w+k,P)));let l=c-w,u=s+r*Wt;d[u]=p[r*2]+a*l,d[u+1]=p[r*2+1]+o*l,d[u+3]=w,d[u+4]=M,d[u+5]=N,d[u+6]=n*c}}}},tt=(t,n,r,i)=>{let a=t.bandNormal,o=t.start[t.count];u.length<o*6&&(u=new Float32Array(o*6));for(let e=0;e<o;e+=1)for(let t=0;t<3;t+=1){let n=a?a[e*3+t]:0,r=Number.isFinite(n)?n:0;u[e*6+t]=r,u[e*6+3+t]=r}e.uniform4f(r,X(n.eta,1),X(n.dispersion,0),i??X(n.tint,0),1),l??=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,u.subarray(0,o*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(En,3,e.FLOAT,!1,3*Gt,0),e.enableVertexAttribArray(En)},rt=(t,n,r)=>{let i=n.proj[11];if(i!==0){let a=-r[12],o=-r[13],s=-n.proj[15]/i-r[14];e.uniform4f(t,r[0]*a+r[1]*o+r[2]*s,r[4]*a+r[5]*o+r[6]*s,r[8]*a+r[9]*o+r[10]*s,1)}else e.uniform4f(t,r[2],r[6],r[10],0)};return{silkUnavailable:()=>k,rubberUnavailable:()=>F,glassUnavailable:()=>L,thickUnavailable:()=>B&&te||Ae,boxWallUnavailable:()=>ge,scatterUnavailable:()=>ae,warm(t,n){let r=t?.name,i=S.size;r===`glass`?I&&Le(`glass`,n===!0,!0):r===`silk`?O?Le(`silk`,!1,!0):k&&Le(`standard`,!1,!0):r===`rubber`?P?Le(`rubber`,!1,!0):F&&Le(`standard`,!1,!0):Le(`standard`,!1,!0),S.size>i&&e.flush()},draw(t,n,r,s,l,u,v){let y=wt(n.band?.thickness),b=u?.name===`glass`?y:0;ge=!1,Ae=!1;let S=u?.name===`glass`&&u.dispersionMode===`plate`;te=b>0||S;let C=u?.name===`glass`&&n.band?.glassMode===`scatter`;ae=!1;let w=t.band,T=t.bandNormal;if(!w||!T||!n.band)return;pe+=1;let E=t.start[t.count],D=Math.max(0,n.band.width)/2,O=n.light?.dir.x??kn,k=n.light?.dir.y??An,P=n.light?.elevation??On,F=Math.tan(P);e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,o);let I=E*4*Wt;d.length<I&&(d=new Float32Array(I),e.bufferData(e.ARRAY_BUFFER,d.byteLength,e.DYNAMIC_DRAW)),Qe(t,E)||$e(t,E);let L=l.view,z=n.view,B=Ht(z)||z===void 0;f.length<E*4&&(f=new Float32Array(E*4)),p.length<E*4&&(p=new Float64Array(E*4)),m.length<E*2&&(m=new Float64Array(E*2));let re,ie,V;if(y>0&&_>0){let e=!1,t=u?.name===`glass`&&R()!==void 0;if(u?.name!==`glass`&&(re=u?.name===`silk`&&N()?`silk`:u?.name===`rubber`&&ee()?`rubber`:`standard`),t?Le(`glass`,C):re&&Le(re,!1),u?.name===`glass`?t&&(e=je()!==void 0,Ae=!0):(e=re===`silk`?De()!==void 0:(re===`rubber`||Te()!==void 0)&&Ee()!==void 0,ge=!0),Ae||ge){let t=e?Re():void 0,n=t&&Ve(4,E)<=t.maxRows&&Pe()?t:void 0;Ae?(V=n,Ae=!n):(ie=n,ge=!n)}}let se=ie??V;if(!se){let r=0;for(let e=0;e<E;e+=1){let n=t.center[e*3+2]+D;n>r&&(r=n)}let i=1/(t.count+1),a=E*2*Wt,o=1/0,s=-1/0;for(let e=0;e<t.count;e+=1){let n=1-(e+1)*i;for(let c=t.start[e];c<t.start[e+1];c+=1){let e=t.center[c*3],l=t.center[c*3+1],u=t.center[c*3+2],h=w[c*3]*D,g=w[c*3+1]*D,_=w[c*3+2]*D;for(let t=0;t<2;t+=1){let v=t===0?1:-1,y=e+v*h,b=l+v*g,x=Math.max(0,u+v*_),S=(c*2+t)*Wt,C=a+S,w=x===0?0:x/F;d[S]=y,d[S+1]=b,d[S+2]=x;let D=c*2+t;if(B)f[D]=n+i*(.5-.45*(r>0?x/r:0));else{let e=L[2]*y+L[6]*b+L[10]*x+L[14];f[D]=e,e<o&&(o=e),e>s&&(s=e)}f[E*2+D]=n+i*.5,p[D*2]=y-O*w,p[D*2+1]=b-k*w,m[D]=x,d[S+3]=T[c*3],d[S+4]=T[c*3+1],d[S+5]=T[c*3+2],d[S+6]=v,d[C+2]=0}}}if(et(t,n,l,P,O,k,a),!B&&E>0){let e=s-o,t=Number.isFinite(e)&&e>1e-9?.98/e:0;for(let e=0;e<E*2;e+=1)f[e]=t===0?.5:.01+(s-f[e])*t}I>0&&e.bufferSubData(e.ARRAY_BUFFER,0,d,0,I),e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,f.subarray(0,E*4),e.DYNAMIC_DRAW)}let H=u?.name===`silk`?N():void 0,ce=u?.name===`rubber`?ee():void 0,U=u?.name===`glass`?R():void 0,W=V?Oe:void 0,le=U&&te&&!W?ne():void 0,ue=U&&C&&!(b>0)?oe():void 0;U&&C&&!(b>0)&&!ue&&(ae=!0);let de=U&&C&&b>0&&W?Ie():void 0;U&&C&&b>0&&!de&&(ae=!0);let fe=ue??de;if((H||U)&&!se){A.length<E*6&&(A=new Float32Array(E*6));for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.start[e+1]-1;for(let e=n;e<=r;e+=1){let i=e>n?e-1:e,a=e<r?e+1:e,o=t.center[a*3]-t.center[i*3],s=t.center[a*3+1]-t.center[i*3+1],c=t.center[a*3+2]-t.center[i*3+2],l=Math.hypot(o,s,c);l>1e-12?(o/=l,s/=l,c/=l):(o=1,s=0,c=0);for(let t=0;t<2;t+=1){let n=(e*2+t)*3;A[n]=o,A[n+1]=s,A[n+2]=c}}}}e.useProgram(i.program);for(let e=0;e<16;e+=1)h[e]=l.view[e],g[e]=l.proj[e];e.uniformMatrix4fv(i.view,!1,h),e.uniformMatrix4fv(i.proj,!1,g);let G=r(n.background),K=jt(G,At(n));e.uniform4f(i.shadowColor,K[0],K[1],K[2],K[3]),e.uniform1f(i.shadowAlpha,1);let me=[0,1,2].every(e=>K[e]<=G[e]),_e=[0,1,2].every(e=>K[e]>=G[e]),ve=G[3]>=1&&(me||_e);e.uniform4f(i.cloth,G[0],G[1],G[2],G[3]);let be=U?r(Cn.test(n.band.glassColor??``)?n.band.glassColor:`#ffffff`):void 0,J=be??r(n.band.front),Se=be??(n.band.back===void 0?J:r(n.band.back)),Ce=n.band.glassHaze,we=typeof Ce==`number`&&Number.isFinite(Ce)?Math.max(0,Ce):1,ke=X(u?.tint,0),Ne,Fe;if(fe&&be){let e=e=>[e(be[0],ke,we),e(be[1],ke,we),e(be[2],ke,we)];Ne=Bt(e(Rt)),Fe=Bt(e(zt))}let Y=Ne?[...Ne.color,1]:J,ze=Ne?[...Ne.color,1]:Se;e.uniform4f(i.front,Y[0],Y[1],Y[2],Y[3]),e.uniform4f(i.back,ze[0],ze[1],ze[2],ze[3]);let Be=Math.cos(P);if(e.uniform3f(i.light,O*Be,k*Be,Math.sin(P)),e.uniform3f(i.viewDir,L[2],L[6],L[10]),e.uniform1f(i.ambient,s.ambient),e.uniform1f(i.diffuse,s.diffuse),e.enable(e.BLEND),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.enable(e.DEPTH_TEST),e.depthMask(!0),_>0){e.disable(e.DEPTH_TEST);let r=U!==void 0&&u?.name===`glass`&&v?.causticZero!==!0,a=se?Me:void 0;if(se&&a){Ye(se,t,E,D,y,B,L,!1),e.bindVertexArray(se.vao);let i=a;e.useProgram(i.program),e.uniformMatrix4fv(i.view,!1,h),e.uniformMatrix4fv(i.proj,!1,g),e.uniform4f(i.shadowColor,K[0],K[1],K[2],K[3]),e.uniform1f(i.shadowAlpha,1),e.uniform4f(i.cloth,G[0],G[1],G[2],G[3]),e.uniform4f(i.front,Y[0],Y[1],Y[2],Y[3]),e.uniform4f(i.back,ze[0],ze[1],ze[2],ze[3]),e.uniform3f(i.light,O*Be,k*Be,Math.sin(P)),e.uniform3f(i.viewDir,L[2],L[6],L[10]),e.uniform1f(i.ambient,s.ambient),e.uniform1f(i.diffuse,s.diffuse),e.uniform1i(i.points,$t),e.uniform1i(i.corners,8),e.uniform1i(i.range,9),e.uniform4f(i.shadowLight,O,k,F,0),e.uniform4f(i.shadowLens,it(n.light?.size??0),Math.sin(P),e.drawingBufferWidth,e.drawingBufferHeight),e.uniform1i(i.shadow,ve?1:3),r&&tt(t,u,i.plate,Ne?.tint)}else e.uniform1i(i.shadow,ve?1:3),x(E*2),r&&tt(t,u,i.plate,Ne?.tint);ve?(e.blendEquation(me?e.MIN:e.MAX),e.drawElements(e.TRIANGLES,_,e.UNSIGNED_INT,0),e.blendEquation(e.FUNC_ADD)):(e.colorMask(!1,!1,!1,!0),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.blendEquation(e.MAX),e.drawElements(e.TRIANGLES,_,e.UNSIGNED_INT,0),e.blendEquation(e.FUNC_ADD),e.colorMask(!0,!0,!0,!0),e.blendFuncSeparate(e.DST_ALPHA,e.ONE_MINUS_DST_ALPHA,e.ONE,e.ZERO),a&&(r&&e.uniform4f(a.plate,0,0,0,0),e.useProgram(i.program)),e.uniform1i(i.shadow,2),e.uniform1i(i.fill,1),e.drawArrays(e.TRIANGLES,0,3),e.uniform1i(i.fill,0),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)),r&&(e.disableVertexAttribArray(En),a?ve&&e.uniform4f(a.plate,0,0,0,0):e.uniform4f(i.plate,0,0,0,0)),e.enable(e.DEPTH_TEST),e.clear(e.DEPTH_BUFFER_BIT),e.depthFunc(e.LESS);let o=(t,n)=>{e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,h),e.uniformMatrix4fv(t.proj,!1,g),e.uniform4f(t.front,J[0],J[1],J[2],J[3]),e.uniform4f(t.back,Se[0],Se[1],Se[2],Se[3]),e.uniform3f(t.light,O*Be,k*Be,Math.sin(P)),rt(t.eye,l,L),e.uniform1f(t.ambient,s.ambient),e.uniform1f(t.diffuse,s.diffuse),e.uniform4f(t.silk,X(n.gloss,0),Math.max(0,X(n.sharpness,0)),X(n.shift,0),Math.min(1,Math.max(0,X(n.dim,0)))),e.uniform1f(t.streak,Math.max(0,X(n.streak,Sn)))},c=(t,n,r,i)=>{e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,h),e.uniformMatrix4fv(t.proj,!1,g),e.uniform4f(t.front,J[0],J[1],J[2],J[3]),e.uniform4f(t.back,Se[0],Se[1],Se[2],Se[3]),e.uniform3f(t.light,O*Be,k*Be,Math.sin(P)),rt(t.eye,l,L),e.uniform1f(t.ambient,s.ambient),e.uniform1f(t.diffuse,s.diffuse),e.uniform3f(t.rubber,n,r,i)};if(ie){if(e.bindVertexArray(ie.vao),re===`silk`&&xe&&u)o(xe,u),Ze(xe.box,0),e.drawElementsInstanced(e.TRIANGLES,_,e.UNSIGNED_INT,0,4);else if(re===`rubber`&&q&&u)c(q,X(u.gloss,0),Math.max(0,X(u.sharpness,0)),X(u.rim,0)),Ze(q.box,0),e.drawElementsInstanced(e.TRIANGLES,_,e.UNSIGNED_INT,0,4);else if(ye&&q){let t=ye;e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,h),e.uniformMatrix4fv(t.proj,!1,g),e.uniform4f(t.shadowColor,K[0],K[1],K[2],K[3]),e.uniform1f(t.shadowAlpha,1),e.uniform4f(t.cloth,G[0],G[1],G[2],G[3]),e.uniform4f(t.front,Y[0],Y[1],Y[2],Y[3]),e.uniform4f(t.back,ze[0],ze[1],ze[2],ze[3]),e.uniform3f(t.light,O*Be,k*Be,Math.sin(P)),e.uniform3f(t.viewDir,L[2],L[6],L[10]),e.uniform1f(t.ambient,s.ambient),e.uniform1f(t.diffuse,s.diffuse),e.uniform1i(t.shadow,0),Ze(t.box,0),e.drawElementsInstanced(e.TRIANGLES,_,e.UNSIGNED_INT,0,2),c(q,0,1,0),Ze(q.box,2),e.drawElementsInstanced(e.TRIANGLES,_,e.UNSIGNED_INT,0,2)}Xe()}else if(H&&u)o(H,u),x(0),e.bindBuffer(e.ARRAY_BUFFER,H.tangentBuffer),e.bufferData(e.ARRAY_BUFFER,A.subarray(0,E*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(Tn,3,e.FLOAT,!1,3*Gt,0),e.enableVertexAttribArray(Tn),e.drawElements(e.TRIANGLES,_,e.UNSIGNED_INT,0),e.disableVertexAttribArray(Tn);else if(ce&&u)c(ce,X(u.gloss,0),Math.max(0,X(u.sharpness,0)),X(u.rim,0)),x(0),e.drawElements(e.TRIANGLES,_,e.UNSIGNED_INT,0);else if(U&&u){let n=W??le??U;e.useProgram(n.program),e.uniformMatrix4fv(n.view,!1,h),e.uniformMatrix4fv(n.proj,!1,g),e.uniform4f(n.front,J[0],J[1],J[2],J[3]),e.uniform4f(n.back,Se[0],Se[1],Se[2],Se[3]),e.uniform3f(n.light,O*Be,k*Be,Math.sin(P)),rt(n.eye,l,L),e.uniform4f(n.glass,X(u.tint,0),X(u.edge,1),X(u.mirror,0),X(u.gloss,0));let r=u.dispersionMode===`shift`;e.uniform4f(n.glassB,X(u.sharpness,1),X(u.eta,1),0,r?X(u.secondShift,0):0),e.uniform4f(n.glassC,X(u.dispersion,0),X(u.secondGloss,0),X(u.secondWidth,0),+!!r);let i=W??le;i&&e.uniform4f(i.thick,b,D,+!!S,+!!W);let a=_;if(W&&V)e.bindVertexArray(V.vao),Ze(W.box,0);else if(x(0),e.bindBuffer(e.ARRAY_BUFFER,U.tangentBuffer),e.bufferData(e.ARRAY_BUFFER,A.subarray(0,E*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(Tn,3,e.FLOAT,!1,3*Gt,0),e.enableVertexAttribArray(Tn),le){he(t,T,E),j.length<E*6&&(j=new Float32Array(E*6));for(let e=0;e<E;e+=1)for(let t=0;t<2;t+=1){let n=(e*2+t)*3;j[n]=M[e*3],j[n+1]=M[e*3+1],j[n+2]=M[e*3+2]}e.bindBuffer(e.ARRAY_BUFFER,le.slopeBuffer),e.bufferData(e.ARRAY_BUFFER,j.subarray(0,E*6),e.DYNAMIC_DRAW),e.vertexAttribPointer(Dn,3,e.FLOAT,!1,3*Gt,0),e.enableVertexAttribArray(Dn)}e.disable(e.DEPTH_TEST),e.uniform1i(n.pass,0),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.ONE);let o=()=>{W?e.drawElementsInstanced(e.TRIANGLES,a,e.UNSIGNED_INT,0,4):e.drawElements(e.TRIANGLES,a,e.UNSIGNED_INT,0)};if(o(),fe&&Fe){let[t,r,i]=Fe.color;e.uniform4f(n.front,t,r,i,1),e.uniform4f(n.back,t,r,i,1),e.uniform4f(n.glass,Fe.tint,X(u.edge,1),X(u.mirror,0),X(u.gloss,0))}if(e.uniform1i(n.pass,1),e.blendFuncSeparate(e.ONE,e.ONE,e.ZERO,e.ONE),o(),fe&&be){let t=fe;e.useProgram(t.program),e.uniformMatrix4fv(t.view,!1,h),e.uniformMatrix4fv(t.proj,!1,g),e.uniform3f(t.light,O*Be,k*Be,Math.sin(P)),rt(t.eye,l,L),e.uniform4f(t.scatter,we,ke,s.ambient,s.diffuse),e.uniform4f(t.scatterColor,be[0],be[1],be[2],G[3]),e.uniform4f(t.scatterB,X(u.eta,1),X(u.edge,1),0,0),de&&(e.uniform4f(de.thick,b,D,+!!S,1),Ze(de.box,0)),e.uniform1i(t.pass,2),e.enable(e.DEPTH_TEST),e.depthMask(!0),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(0,wn),e.colorMask(!1,!1,!1,!0),e.blendFuncSeparate(e.ZERO,e.ONE,e.ONE,e.ZERO),o(),e.disable(e.POLYGON_OFFSET_FILL),e.polygonOffset(0,0),e.disable(e.DEPTH_TEST),e.colorMask(!0,!0,!0,!0),e.uniform1i(t.pass,0),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA),o(),e.useProgram(n.program),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.depthMask(!1),e.blendFuncSeparate(e.ONE_MINUS_DST_ALPHA,e.ONE,e.ZERO,e.ONE),o(),e.useProgram(t.program),e.uniform1i(t.pass,3),e.blendFuncSeparate(e.ONE_MINUS_DST_ALPHA,e.ONE,e.ONE,e.ZERO),o(),G[3]<1&&(e.disable(e.DEPTH_TEST),e.colorMask(!1,!1,!1,!0),e.uniform1i(t.pass,4),e.blendFuncSeparate(e.ZERO,e.ONE,e.ONE,e.ZERO),o(),e.colorMask(!0,!0,!0,!0)),e.disable(e.DEPTH_TEST),e.depthMask(!0),e.depthFunc(e.LESS)}W?Xe():(e.disableVertexAttribArray(Tn),le&&e.disableVertexAttribArray(Dn)),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)}else e.uniform1i(i.shadow,0),x(0),e.drawElements(e.TRIANGLES,_,e.UNSIGNED_INT,0)}e.disable(e.DEPTH_TEST),e.bindVertexArray(null)}}}var Rn=12,zn=.2;function Bn(e,t,n,r){return Math.min(n,Math.max(t,typeof e==`number`&&Number.isFinite(e)?e:r))}function Vn(e,t){let{k:n}=At(e),r=Bn(e.plyPitch,1,12,6),i=typeof e.width==`number`&&Number.isFinite(e.width)?Math.max(2**-52,e.width):1,a=t??{ambient:0,diffuse:0,specular:0,shininess:0,ply:0,plyPitch:0,plyContrast:0,plySlope:0};return a.ambient=1-n,a.diffuse=n,a.specular=0,a.shininess=Bn(e.shininess,1,256,Rn),a.ply=Bn(e.ply,0,1,0),a.plyPitch=r*i,a.plyContrast=Bn(e.plyContrast,0,1,zn),a.plySlope=Bn(e.plySlope,-1,1,.35),a}var Hn=`この端末では素材の描き方を作れなかったので、標準で描いている`,Un=Math.PI/180,Wn=16,Gn=8;function Kn(e,t,n){return Math.max(0,e)+2*Math.max(0,t)+2*Math.max(0,n)+Wn}function qn(e,t,n){let r=Math.max(0,e),i=Math.max(0,t),a=Math.max(0,n);if(!(r>0))return 0;let o=i+a+Wn+Gn;return Math.min(60,2*Math.atan(r/(r+i+a+o))/Un)}function Jn(e,t){let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let t=0;t<e.count;t+=1){let o=e.start[t],s=e.start[t+1];if(!(s<=o))for(let t of[o,s-1]){let o=e.center[t*3],s=e.center[t*3+1];o<n&&(n=o),o>i&&(i=o),s<r&&(r=s),s>a&&(a=s)}}if(!Number.isFinite(n+r+i+a))return 0;let o=Math.max(Math.abs(n-t.x),Math.abs(i-t.x)),s=Math.max(Math.abs(r-t.y),Math.abs(a-t.y));return Math.hypot(o,s)}function Yn(e){let{cssW:t,cssH:n,center:r}=e,i=Number.isFinite(e.zoom)&&e.zoom>0?e.zoom:1,a=Vt(e.tilt,e.turn),o=r.x,s=r.y,c=new Float64Array(16);for(let e=0;e<3;e+=1)c[e]=a[e*3],c[4+e]=a[e*3+1],c[8+e]=a[e*3+2],c[12+e]=-(a[e*3]*o+a[e*3+1]*s);c[15]=1;let l=qn(e.rScene,e.zLimit,e.width),u=Number.isFinite(e.fov)?Math.max(0,e.fov):0,d=Math.min(u,l),f=Kn(e.rScene,e.zLimit,e.width),p=new Float64Array(16),m=2*o/t-1,h=1-2*s/n;if(d>0){let r=e.rScene/Math.tan(d*Un/2),a=Math.max(Gn,r-f),o=r+f,s=(o+a)/(o-a),l=2*o*a/(o-a);return p[0]=2*i*r/t,p[5]=-2*i*r/n,p[8]=-m,p[9]=-h,p[10]=-s,p[11]=-1,p[12]=m*r,p[13]=h*r,p[14]=s*r-l,p[15]=r,{view:c,proj:p,fov:d,eye:r,near:a,far:o,depthExtent:f}}return p[0]=2*i/t,p[5]=-2*i/n,p[10]=-1/f,p[12]=m,p[13]=h,p[15]=1,{view:c,proj:p,fov:0,eye:0,near:-f,far:f,depthExtent:f}}var Xn=1e-12;function Zn(e,t,n,r,i){let a=Math.abs(e),o=Math.abs(t),s=Math.abs(n),c=0;o<a&&(c=1),s<(c===0?a:o)&&(c=2);let l=c===0?e:c===1?t:n,u=+(c===0)-l*e,d=+(c===1)-l*t,f=+(c===2)-l*n,p=Math.hypot(u,d,f);u/=p,d/=p,f/=p,r[i]=u,r[i+1]=d,r[i+2]=f}var Qn=new Float64Array,$n=new Uint8Array;function er(e,t,n,r,i,a,o){if(n<=0)return;let s=Math.max(0,n-1);Qn.length<s*3&&(Qn=new Float64Array(s*3),$n=new Uint8Array(s));let c=Qn,l=$n,u=-1,d=0;a[o]=0;for(let n=0;n<s;n+=1){let r=(t+n)*3,i=e[r+3]-e[r],s=e[r+4]-e[r+1],f=e[r+5]-e[r+2],p=Math.hypot(i,s,f);d+=p,a[o+n+1]=d,p>Xn?(c[n*3]=i/p,c[n*3+1]=s/p,c[n*3+2]=f/p,l[n]=1,u<0&&(u=n)):l[n]=0}let f=u;for(let e=0;e<s;e+=1)l[e]?f=e:f>=0?(c[e*3]=c[f*3],c[e*3+1]=c[f*3+1],c[e*3+2]=c[f*3+2]):(c[e*3]=1,c[e*3+1]=0,c[e*3+2]=0);for(let e=0;e<n;e+=1){let t=(o+e)*3,a,l,u;if(s===0)a=1,l=0,u=0;else if(e===0||e===n-1){let t=(e===0?0:s-1)*3;a=c[t],l=c[t+1],u=c[t+2]}else{let t=(e-1)*3,n=e*3;a=c[t]+c[n],l=c[t+1]+c[n+1],u=c[t+2]+c[n+2];let r=Math.hypot(a,l,u);r>1e-9?(a/=r,l/=r,u/=r):(a=c[n],l=c[n+1],u=c[n+2])}if(r[t]=a,r[t+1]=l,r[t+2]=u,e===0){Zn(a,l,u,i,t);continue}let d=t-3,f=i[d]*a+i[d+1]*l+i[d+2]*u,p=i[d]-f*a,m=i[d+1]-f*l,h=i[d+2]-f*u,g=Math.hypot(p,m,h);g>1e-6?(i[t]=p/g,i[t+1]=m/g,i[t+2]=h/g):Zn(a,l,u,i,t)}}function tr(e){if(!(e<0))return 2;let t=Math.sqrt(Math.max(0,1-e*e))/-e;return Math.min(2,t)}var nr=new Float64Array,rr=new Float64Array,ir=new Float64Array;function ar(e,t){let n=e.start[e.count],r=t??new Float32Array(12*n);ir.length<n&&(nr=new Float64Array(n*3),rr=new Float64Array(n*3),ir=new Float64Array(n));let i=e.center;for(let t=0;t<e.count;t+=1){let n=e.start[t],a=e.start[t+1],o=a-n;er(i,n,o,nr,rr,ir,n);for(let e=n;e<a;e+=1){let s=e*12;r[s]=i[e*3],r[s+1]=i[e*3+1],r[s+2]=i[e*3+2],r[s+3]=ir[e],r[s+4]=nr[e*3],r[s+5]=nr[e*3+1],r[s+6]=nr[e*3+2],r[s+7]=t,r[s+8]=rr[e*3],r[s+9]=rr[e*3+1],r[s+10]=rr[e*3+2];let c=0;o>=2&&e===n?c=-(1+tr(-nr[e*3+2])):o>=2&&e===a-1&&(c=1+tr(nr[e*3+2])),r[s+11]=c}}return r}var or=.71,sr=new Float64Array,cr=new Float64Array,lr=new Float64Array;function ur(e,t,n,r,i,a){if(r<=0)return;let o=n[r];lr.length<o&&(sr=new Float64Array(o),cr=new Float64Array(o),lr=new Float64Array(o));let s=or+i;for(let i=0;i<r;i+=1){let r=n[i],o=n[i+1];for(let n=r;n<o;n+=1){let r=n+1<o?n+1:n,i=e[2*n],c=e[2*n+1],l=e[2*r],u=e[2*r+1],d=l-i,f=u-c,p=t[n],m=t[r];sr[n]=.5*(i+l),cr[n]=.5*(c+u),lr[n]=.5*Math.sqrt(d*d+f*f)+(p>m?p:m)+s,a[2*n]=n,a[2*n+1]=n}for(let e=r;e<o;e+=1){let t=sr[e],n=cr[e],r=lr[e],i=a[2*e+1];for(let s=e+1;s<o;s+=1){let o=sr[s]-t,c=cr[s]-n,l=r+lr[s];o*o+c*c<=l*l&&(i=s,e<a[2*s]&&(a[2*s]=e))}a[2*e+1]=i}}}function dr(e,t,n,r){for(let i=0;i<t;i+=1){let t=e[i],a=e[i+1];for(let e=t;e<a;e+=1)r[e]=n?t+a-1-e:e}}function fr(e,t,n){let r=0,i=0;for(let n=0;n<t;n+=1){let t=e[n+1]-e[n];t>=2&&(r+=t-1,i+=2)}let a=r*n*6,o=i*(n-2)*3,s=r*6,c=new Uint32Array(a+o+s),l=0;for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];for(let e=t;e+1<i;e+=1)for(let t=0;t<n;t+=1){let r=t+1===n?0:t+1,i=e*n+t,a=e*n+r,o=(e+1)*n+t,s=(e+1)*n+r;c[l++]=i,c[l++]=o,c[l++]=a,c[l++]=a,c[l++]=o,c[l++]=s}}for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];if(!(i-t<2))for(let e of[t,i-1])for(let t=1;t+1<n;t+=1)c[l++]=e*n,c[l++]=e*n+t,c[l++]=e*n+t+1}for(let n=0;n<t;n+=1){let t=e[n],r=e[n+1];for(let e=t;e+1<r;e+=1){let t=2*e;c[l++]=t,c[l++]=t+1,c[l++]=t+2,c[l++]=t+1,c[l++]=t+3,c[l++]=t+2}}return{index:c,tubeCount:a,capCount:o,shadowCount:s}}function pr(e){if(!(e>.25))return 6;if(e===1/0)return 24;let t=Math.acos(1-.5/e);return t>0?Math.min(24,Math.max(6,Math.ceil(Math.PI/t))):24}var mr=.7,hr=1e6,gr=4294967295,_r=1024,{mask:vr,shift:yr}=Ut(_r),br=4,xr=1.5,Sr=1e6,Cr=e=>Number.isInteger(e)?`${e}.0`:String(e),wr=0,Tr=1,Er=2,Dr=3,Or=4,kr=5,Ar=7,jr=`#version 300 es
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

out vec3 vNormal;
out vec3 vTangent;
out vec3 vWorld;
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

vec4 fetchPoint(int texel) {
  return texelFetch(uPoints, ivec2(texel & ${vr}, texel >> ${yr}), 0);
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

// P125: 光源の像の布の上の半幅 b(世界の単位) = (z / sinε)·tanβ·√((n·l⊥)² + (n·l∥)²/sin²ε)(src/render/footprint.ts と同じ式)。
// z ≤ 0・sinε ≤ 0・β ≤ 0 で 0。(n·l∥)/sinε を先に割ってから 2 乗する(sinε² の下溢れで 0/0 にしない)。
float lightImageHalfWidth(float z, vec2 n) {
  float t = uPenumbra.x;
  float s = uPenumbra.y;
  if (!(z > 0.0) || !(s > 0.0) || !(t > 0.0)) return 0.0;
  float along = dot(n, uPenumbra.zw) / s;
  float across = -n.x * uPenumbra.w + n.y * uPenumbra.z;
  return (z * t / s) * sqrt(across * across + along * along);
}

// P104: 点 q の軸の点(端は外へ向く接線の向きに沈めた点。main の center と同じ式)。
vec3 axisAt(int q) {
  vec3 at = fetchPoint(q * 3).xyz;
  vec3 tq = fetchPoint(q * 3 + 1).xyz;
  float mq = fetchPoint(q * 3 + 2).w;
  if (mq != 0.0) at += (mq < 0.0 ? -1.0 : 1.0) * (abs(mq) - 1.0) * effectiveRadius(at) * tq;
  return at;
}

// P104: 世界の点の、画面の画素の座標(gl_FragCoord.xy と同じ)。
vec2 screenOf(vec3 world) {
  vec4 clip = clipOf(world);
  return (clip.xy / max(clip.w, 1e-6) * 0.5 + 0.5) * uViewport;
}

void main() {
  vNormal = vec3(0.0, 0.0, 1.0);
  vTangent = vec3(1.0, 0.0, 0.0);
  vWorld = vec3(0.0);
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
  if (uMode == ${Tr}) {
    int k = gl_VertexID;
    vec2 corner = vec2((k == 0 || k == 2) ? -1.0 : 1.0, k < 2 ? -1.0 : 1.0);
    gl_Position = clipOf(vec3(uPlane.xy + corner * uPlane.z, 0.0));
    return;
  }
  if (uMode == ${Er} || uMode == ${Ar}) {
    int p = gl_VertexID >> 1;
    float side = (gl_VertexID & 1) == 0 ? 1.0 : -1.0;
    vec4 s = texelFetch(uShadowPoints, ivec2(p & ${vr}, p >> ${yr}), 0);
    float r = effectiveRadius(vec3(s.xy, 0.0));
    // P87: 影の帯も被覆の帯の分だけ広げ、帯の軸からの距離(device px)を渡す(平たい帯なので線形の補間で正しい)。
    float px = pixelsAt(vec3(s.xy, 0.0));
    float fringe = px > 0.0 ? uFringe / px : 0.0;
    // P125: 半影。光源の像の箱の半幅 w = (√3/2)·b(b は管の点の高さ z と帯の法線から)。帯の半幅を r + w + fringe へ広げる。
    float blurPx = px > 0.0 ? min(${Cr(nt)} * lightImageHalfWidth(fetchPoint(p * 3).z, s.zw) * px, ${Cr(Sr)}) : 0.0;
    float blur = px > 0.0 ? blurPx / px : 0.0;
    float halfWidth = r + blur + fringe;
    // P125: 曲がりの内側では、半幅を影の折れ線の曲率半径(点 p − 1・p・p + 1 の外接円)で抑える(strip の内側の辺が交差して
    // 裏返った三角形の補間が偽の筋を出さない)。今の半幅 r + fringe より狭めない(β 0 は今の帯のまま)。線の端の点は抑えない。
    if (blur > 0.0 && fetchPoint(p * 3 + 2).w == 0.0) {
      int pa = p - 1;
      int pc = p + 1;
      vec2 sa = texelFetch(uShadowPoints, ivec2(pa & ${vr}, pa >> ${yr}), 0).xy;
      vec2 sc = texelFetch(uShadowPoints, ivec2(pc & ${vr}, pc >> ${yr}), 0).xy;
      vec2 e1 = s.xy - sa;
      vec2 e2 = sc - s.xy;
      float turn = e1.x * e2.y - e1.y * e2.x;
      // 曲がりの中心は、左へ曲がる(turn > 0)とき帯の法線 s.zw(= 前後の点の差の左の法線)の側。
      if (side * turn > 0.0) {
        float bend = length(e1) * length(e2) * length(sc - sa) / (2.0 * abs(turn));
        halfWidth = min(halfWidth, max(r + fringe, bend));
      }
    }
    gl_Position = clipOf(vec3(s.xy + side * halfWidth * s.zw, 0.0));
    vAcrossPx = side * halfWidth * px;
    vRadiusPx = px > 0.0 ? r * px : 1e6;
    vBlurPx = blurPx;
    return;
  }
  if (uMode == ${kr}) {
    // P87: 画面いっぱいの三角形(影の被覆の最大で、影の色を 1 度だけ混ぜる)。
    int k = gl_VertexID;
    gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
    return;
  }
  bool ribbon = uMode == ${Or};
  // 管・蓋は (点, 角) = (id / N, id % N)。P87 の縁の帯は (点, 側) = (id / 2, id % 2)(影と同じ index)。
  int p = ribbon ? gl_VertexID >> 1 : gl_VertexID / uSides;
  int j = ribbon ? gl_VertexID & 1 : gl_VertexID - p * uSides;
  vec4 c = fetchPoint(p * 3);
  vec3 t = fetchPoint(p * 3 + 1).xyz;
  vec4 uu = fetchPoint(p * 3 + 2);
  vec3 u = uu.xyz;
  float mark = uu.w;
  vec3 center = c.xyz;
  float r = effectiveRadius(center);
  float outward = mark < 0.0 ? -1.0 : 1.0;
  float arc = c.w;
  if (mark != 0.0) {
    // 端の沈め: 外へ向く接線の向きに k·r_eff(k = |印| − 1 ≤ 2)。
    float sink = (abs(mark) - 1.0) * r;
    center += outward * sink * t;
    // P95: 弧長も沈めた分だけ延ばす(端の区間の中で弧長が縮まず、撚りの縞が始点からの弧長に貼り付く)。
    arc += outward * sink;
  }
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
    vec3 world = center + side * (r + fringe) * across + (r + fringe) * eyeDir;
    gl_Position = clipOf(world);
    vAcrossPx = side * (r + fringe) * px;
    vNormal = across;
    vWorld = world;
    vRadiusWorld = r;
    // 帯の三角形(線ごとの strip)の最後の頂点は、どちらも区間の後の点。区間 (p − 1, p) の軸の両端と環の面の向きを渡す。
    vSegment0 = mark < 0.0 ? center : axisAt(p - 1);
    vSegment1 = center;
    vSegmentTangent0 = mark < 0.0 ? t : fetchPoint((p - 1) * 3 + 1).xyz;
    vSegmentTangent1 = t;
    return;
  }
  // P104: 縁の帯が覆い切らない所の印(FS は、そこでは内の外も捨てずに不透明に描く)。管の三角形の最後の頂点は、
  // 区間 (p, p + 1) の前の環 p にある(描き手が index を回して揃える)ので、区間の 2 枚の三角形は同じ値で判定する。
  // きつく曲がる印と線の頭・尾の画面の位置は、描き手が点ごと・線ごとに 1 度だけ求めて渡す(頂点ごとに求めると重い):
  //   点の texel 1 の w = 2 × 線の番号 + きつく曲がる印、線の表の 2 texel = (頭, 頭の隣)・(尾, 尾の隣) の画面の位置。
  vLineCode = int(fetchPoint(p * 3 + 1).w + 0.5);
  vAxis1 = screenOf(center);
  vAxis2 = screenOf(mark > 0.0 ? center : axisAt(p + 1));
  vReach = vRadiusPx + uFringe;
  vec3 b = cross(t, u);
  float phi = 6.28318530718 * float(j) / float(uSides);
  vec3 n = cos(phi) * u + sin(phi) * b;
  vec3 world = center + r * n;
  // P87: 画素の中心の、軸からの画面の上の距離 = 環の点の、画面の横(cross(V, T))への成分。
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - world : uEye.xyz;
  vec3 across = cross(toEye, t);
  float acrossLength = length(across);
  vAcrossPx = acrossLength > 1e-9 ? dot(r * n, across / acrossLength) * px : 0.0;
  gl_Position = clipOf(world);
  vNormal = uMode == ${Dr} ? outward * t : n;
  vWorld = world;
}`,Mr=`  float plyWave = 0.5 + 0.5 * sin(6.28318530718 * (vArc / max(uPly.y, 1e-6) + uPly.w * acrossN));
  float ply = 1.0 - uPly.x * uPly.z * plyWave;
  outColor = vec4(shadeThread(N, T, V, ply) * alpha, alpha);`,Nr={wave:0,notch:1,scallop:2},Pr=`// P110: 法線の揺らぎ: (溝の深さ plyGain, 溝の形 0 なだらか・1 切れ込み・2 丸い膨らみ, 切れ込みの幅, 未使用)。
uniform vec4 uPlyNormal;
`,Fr=`2.0`,Ir=`  float plyPhase = 6.28318530718 * (vArc / max(uPly.y, 1e-6) + uPly.w * acrossN);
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
  vec3 sideUnit = sideLength > 1e-6 ? side / sideLength : vec3(0.0);
  vec3 aroundDir = sideUnit - dot(sideUnit, N) * N;
  float aroundLength = length(aroundDir);
  aroundDir = aroundLength > 1e-6 ? aroundDir / aroundLength : vec3(0.0);
  float cosAround = sqrt(max(0.0, 1.0 - acrossN * acrossN));
  vec3 phaseGrad = T / max(uPly.y, 1e-6) + aroundDir * (uPly.w * cosAround / max(vRadiusWorld, 1e-6));
  float phaseGradLength = length(phaseGrad);
  vec3 grooveDir = phaseGradLength > 1e-9 ? phaseGrad / phaseGradLength : vec3(0.0);
  float plyTilt = clamp(uPly.x * uPly.z * uPlyNormal.x * plySlopeH, -${Fr}, ${Fr});
  N = normalize(N - plyTilt * grooveDir);
  outColor = vec4(shadeThread(N, T, V, 1.0) * alpha, alpha);`,Lr=(e,t=!1,n=!1)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${t?`#define RIBBON_DEPTH 1`:``}
uniform int uMode;
uniform vec3 uLight;
uniform vec3 uColor;
uniform vec4 uShading;
uniform vec4 uShadowColor;
// P87: 影を混ぜた後の alpha(布の色の alpha)。
uniform float uFillAlpha;
// P104: 布の色(影の帯は、この上での自分の混ぜを出す)。
uniform vec3 uCloth;
// 撚り: (濃さ, 間隔 × 太さ, 波の強さ, 傾き)。
uniform vec4 uPly;
${n?Pr:``}uniform vec4 uEye;
uniform int uSides;
// P104・P106: 線ごとの 2 texel((頭, 頭の隣)・(尾, 尾の隣) の画面の位置。xy = 端、zw = 隣)。
uniform sampler2D uLines;
uniform int uTexWidth;

in vec3 vNormal;
in vec3 vTangent;
in vec3 vWorld;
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

// P104: 点 q の、画面の区間 a → b の上への写しが、区間の外にあるか。管の三角形の区間がそうなる画素(軸に沿って縮んで写る
// 区間の環の張り出し)は、その区間の縁の帯の四角形が覆わない。
bool outsideSegment(vec2 q, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float l = dot(ab, ab);
  if (l < 1e-12) return true;
  // 継ぎ目の画素(隣の区間の帯が覆う。点の横の向きは両側の区間の向きの和に垂直)の 0.5 px は外と見なさない。
  float along = dot(q - a, ab) / sqrt(l);
  return along < -0.5 || along > sqrt(l) + 0.5;
}

// P125: 足跡の関数(pixelBelow・原始関数・対ごとの差・半影の被覆)。src/render/footprint.ts の FOOTPRINT_GLSL をそのまま埋める。
${st}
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

// P125: 影の被覆 = 硬い帯を画素の箱と光源の像の箱(半幅 vBlurPx)で畳んだ面積。w < PENUMBRA_W_MIN では edgeCoverage と同じ式。
float shadowCoverage() {
  vec2 grad = vec2(dFdx(vAcrossPx), dFdy(vAcrossPx));
  float gradLength = length(grad);
  vec2 axis = gradLength > 1e-6 ? abs(grad / gradLength) : vec2(1.0, 0.0);
  float wide = max(axis.x, axis.y);
  float thin = min(axis.x, axis.y);
  return penumbraCoverage(vAcrossPx, vRadiusPx, vBlurPx, wide, thin);
}

void main() {
#ifdef RIBBON_DEPTH
  gl_FragDepth = gl_FragCoord.z;
#endif
  if (uMode == ${Tr}) {
    outColor = vec4(0.0);
    return;
  }
  // P106: 被覆(edgeCoverage)は、使う所(影の帯・縁の帯)でだけ求める(管・蓋は使わない)。uMode は uniform なので、
  // 分岐の中の dFdx も画素の組でそろう。
  if (uMode == ${Er}) {
    float coverage = shadowCoverage();
    // 影の濃さ × 被覆を alpha だけに出す(MAX で、画素ごとに被覆の最大を残す)。
    // P104: discard しない(被覆 0 は MAX で効かない。管・蓋と同じ program の深さの検査を後回しにしない)。
    outColor = vec4(0.0, 0.0, 0.0, uShadowColor.a * max(coverage, 0.0));
    return;
  }
  if (uMode == ${Ar}) {
    float coverage = shadowCoverage();
    // 布の色の上で、影の色を「濃さ × 被覆」の割合で混ぜた色。被覆が大きいほど影の色へ単調に寄るので、重なる帯を MIN(影が布より
    // 暗いとき)か MAX(明るいとき)で合わせると、画素ごとに被覆の最大の 1 度だけの混ぜになる(重なっても 2 度は暗くならない)。
    outColor = vec4(mix(uCloth, uShadowColor.rgb, uShadowColor.a * max(coverage, 0.0)), 1.0);
    return;
  }
  if (uMode == ${kr}) {
    outColor = vec4(uShadowColor.rgb, uFillAlpha);
    return;
  }
  bool ribbon = uMode == ${Or};
  // 管の内: 環(内接の N 角形)が画素を丸ごと覆う所(軸からの距離 ≤ 半径·cos(π/N) − 画素の半対角線)。
  // 管・蓋は内だけを不透明に描いて深さを書く。縁の帯は内の外を被覆で混ぜる(P104: 帯の深さは帯の program が書く)。
  // P104: 管は、縁の帯が覆い切らない所(きつく曲がる所・線の端の外・軸に沿って縮んで写る区間の環の張り出し)では、
  // 内の外も捨てずに不透明に描く(穴を空けない。そこでは縁は MSAA の被覆になる)。
  float inner = vRadiusPx * cos(3.14159265359 / float(max(uSides, 3))) - 0.7072;
  // 帯は内の縁から 1 px 内側まで重ねる(管と帯で d の見積もりがわずかに違っても、間に穴を空けない)。
#ifdef RIBBON_DEPTH
  // 帯の program は帯だけを描く(管の印は読まない)。
  float coverage = edgeCoverage();
  if (abs(vAcrossPx) <= inner - 1.0 || coverage <= 0.0) discard;
  float alpha = coverage;
#else
  // P104: 管・蓋は discard しない(深さの検査を後回しにしない)。内の外は alpha 0 で出し、描き手が alpha-to-coverage で
  // 標本を書かせない(色も深さも書かない。discard と同じ形)。帯が覆い切らない所は内の外も不透明。
  // P106: 内の画素は線の表を読まない。内の外の画素だけが読む(判定は P104 と同じ)。
  bool core = abs(vAcrossPx) <= inner;
  if (!core && !ribbon) {
    int line = vLineCode >> 1;
    vec4 head = texelFetch(uLines, ivec2((2 * line) & ${vr}, (2 * line) >> ${yr}), 0);
    vec4 tail = texelFetch(uLines, ivec2((2 * line + 1) & ${vr}, (2 * line + 1) >> ${yr}), 0);
    core = (vLineCode & 1) == 1 || beyondEnd(gl_FragCoord.xy, head, vReach) || beyondEnd(gl_FragCoord.xy, tail, vReach)
      || outsideSegment(gl_FragCoord.xy, vAxis1, vAxis2);
  }
  float alpha = core ? 1.0 : 0.0;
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
    if (!hit && qa > 1e-8) {
      // 当たらない帯: 軸に最も近づく点が布の面より下なら描かない(布の下へ沈めた端など)。上なら、奥へ下げた点が布の面より
      // 下へ出ないように、視線に沿って布の面の少し上へ戻す(布に寝た線の縁が、布の深さに隠れない)。
      vec3 closest = vWorld - (qb / qa) * ray;
      if (closest.z < 0.0) discard;
      float floorZ = 1e-3 * vRadiusWorld;
      if (surface.z < floorZ && ray.z > 1e-6) surface += ((floorZ - surface.z) / ray.z) * ray;
    }
    // 帯の組(uRibbonPass): 0 は被覆 1 の帯だけ、3 は被覆 1 未満の帯だけ。
    if ((uRibbonPass == 3) != (coverage < 1.0)) discard;
    // 交点は、区間の両端の環の面から半径の内(帯の四角形は画面で切るので、継ぎ目の画素の交点は隣の区間へ少しはみ出す)に限る。
    // 曲がる線では、区間を延ばした円柱が本当の面より手前で視線に当たり、別の区間の帯が手前の面を覆う。外の帯は捨てる。
    if (dot(surface - vSegment0, vSegmentTangent0) < -vRadiusWorld || dot(surface - vSegment1, vSegmentTangent1) > vRadiusWorld) discard;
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
${n?Ir:Mr}
}`,Rr=`vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  float diffuse = max(0.0, dot(N, uLight));
  float brightness = uShading.x + uShading.y * diffuse;
  return uColor * brightness * ply;
}`,zr=`uniform vec4 uSilk;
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
}`,Br=`uniform vec3 uRubber;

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
}`,Vr=Lr(Rr),Hr=`#version 300 es
precision highp float;
out vec4 outColor;
void main() {
  outColor = vec4(0.0);
}`,Ur=Lr(zr),Wr=Lr(Rr,!0),Gr=Lr(zr,!0),Kr=Lr(Br),qr=Lr(Br,!0),Z=3,Jr=.25,Yr=1.42,Xr=`#version 300 es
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
  return texelFetch(uWin, ivec2(i & ${vr}, i >> ${yr}), 0);
}

void main() {
  int slot = gl_VertexID / 6;
  int c = gl_VertexID - 6 * slot;
  int k = int(winAt(${Z} * slot + 1).z + 0.5);
  vec4 a0 = winAt(${Z} * k);
  vec4 a1 = (int(a0.w + 0.5) & 1) == 1 ? a0 : winAt(${Z} * k + ${Z});
  float h = max(a0.z, a1.z) + ${Yr.toFixed(2)};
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
}`,Zr=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uWin;
uniform sampler2D uPoints;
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
  return texelFetch(uWin, ivec2(i & ${vr}, i >> ${yr}), 0);
}

vec4 pointAt(int i) {
  return texelFetch(uPoints, ivec2(i & ${vr}, i >> ${yr}), 0);
}

bool lastPoint(vec4 texel0) {
  return (int(texel0.w + 0.5) & 1) == 1;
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
  vec4 k0 = winAt(${Z} * k);
  int code = int(k0.w + 0.5);
  vec4 k1 = (code & 1) == 1 ? k0 : winAt(${Z} * k + ${Z});
  // 自分の区間で d > r(t) + 0.71 なら捨てる(布の下・被覆 0 も discard に統一)。
  if (reachGap(k0, k1, q) > 0.0) discard;
  vec4 range = winAt(${Z} * k + 1);
  int lo = int(range.x + 0.5);
  int hi = int(range.y + 0.5);
  // P139(issue #255): 画素の持ち主は、この線の区間のうち画素が r(t) + 0.71 の内に入る区間の番号の最小。持ち主でない
  // fragment は、安い距離の判定だけで捨てる(重い窓の loop を、区間の長方形の重なりの数だけ回さない)。値は D2 により
  // どの区間の fragment でも同じなので、持ち主が描いても先着が描いても画素は変わらない。画素に入る 2 つの区間は互いの窓に
  // 入る(中点の距離 ≤ 半長 + r + 0.71 の和)ので、持ち主の候補は窓の [lo, k) を見れば足りる。深さの NOTEQUAL は残す。
  // 近い区間ほど画素に入りやすいので、k − 1 から lo へ向けて見る(「k より小さい番号で入るものがあるか」は向きに依らない)。
  for (int j = k - 1; j >= lo; j--) {
    vec4 a = winAt(${Z} * j);
    vec4 b = lastPoint(a) ? a : winAt(${Z} * j + ${Z});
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
  vec4 aNext = winAt(${Z} * lo);
  vec4 paNext = winAt(${Z} * lo + 2);
  for (int j = lo; j <= hi; j++) {
    vec4 a = aNext;
    vec4 pa = paNext;
    bool jLast = lastPoint(a);
    vec4 b = jLast ? a : winAt(${Z} * j + ${Z});
    vec4 pb = jLast ? pa : winAt(${Z} * j + ${Z} + 2);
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
  vec4 m0 = winAt(${Z} * m);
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
    vec4 ae = winAt(${Z} * hitPoint + 2);
    rw = ae.w;
    entry = origin + hitAlong * ray;
    axisPoint = ae.xyz;
    T = pointAt(3 * hitPoint + 1).xyz;
    arc = pointAt(3 * hitPoint).w;
    bool isLast = lastPoint(winAt(${Z} * hitPoint));
    bool isFirst = hitPoint == 0 || lastPoint(winAt(${Z} * hitPoint - ${Z}));
    if (isFirst && isLast) {
      capWhole = true;
    } else if (isFirst || isLast) {
      vec3 inner = winAt(${Z} * (isLast ? hitPoint - 1 : hitPoint + 1) + 2).xyz;
      capOut = dot(T, ae.xyz - inner) < 0.0 ? -T : T;
    }
  } else if (hitSegment >= 0) {
    vec4 a0 = winAt(${Z} * hitSegment + 2);
    vec4 a1 = winAt(${Z} * hitSegment + ${Z} + 2);
    rw = mix(a0.w, a1.w, hitT);
    entry = origin + hitAlong * ray;
    axisPoint = mix(a0.xyz, a1.xyz, hitT);
    T = mix(pointAt(3 * hitSegment + 1).xyz, pointAt(3 * hitSegment + 4).xyz, hitT);
    arc = mix(pointAt(3 * hitSegment).w, pointAt(3 * hitSegment + 3).w, hitT);
  } else if (endPoint >= 0) {
    // 端: 点を中心にした半径 r の球と視線の交点(目に近い方)。T・弧長・r はその点のもの。
    vec4 ae = winAt(${Z} * endPoint + 2);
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
    vec4 a0 = winAt(${Z} * m + 2);
    vec4 a1 = winAt(${Z} * m + ${Z} + 2);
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
    float plyTilt = clamp(uPly.x * uPly.z * uPlyNormal.x * plySlopeH, -${Fr}, ${Fr});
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
}`,Qr=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,$r=`#version 300 es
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
}`,ei=`precision highp sampler2D;
`,ti=`    vBlurPx = blurPx;
    return;
  }`,ni=(()=>{if(jr.split(ei).length!==2||jr.split(ti).length!==2)throw Error(`mesh: the caustic vertex shader anchors are missing`);return jr.replace(ei,`${ei}invariant gl_Position;
// P130: 端の均しのつまみ c。
uniform float uCausticBend;
out vec3 vCausticCenter;
out vec3 vCausticTangent;
out vec2 vCausticNormal;
out float vCausticRadius;
out float vCausticBend;
${St}`).replace(ti,`    vBlurPx = blurPx;
    // P130: 焦光の varying(点の中心・接線・帯の法線・世界の半径・端の均しの重み)。
    vCausticCenter = fetchPoint(p * 3).xyz;
    vCausticTangent = fetchPoint(p * 3 + 1).xyz;
    vCausticNormal = s.zw;
    vCausticRadius = r;
    float causticMark = fetchPoint(p * 3 + 2).w;
    int causticPrev = causticMark < 0.0 ? p : p - 1;
    int causticNext = causticMark > 0.0 ? p : p + 1;
    vec2 causticA = texelFetch(uShadowPoints, ivec2(causticPrev & ${vr}, causticPrev >> ${yr}), 0).xy;
    vec2 causticC = texelFetch(uShadowPoints, ivec2(causticNext & ${vr}, causticNext >> ${yr}), 0).xy;
    vCausticBend = causticBendWeight(causticA, s.xy, causticC, r, uCausticBend);
    return;
  }`)})(),ri=0,ii=1,ai=`// P133: channel ごとの η_c。
vec3 causticEtaRGB() {
  return vec3(uCausticOptics.x) + uCausticDispersion * vec3(-1.0, 0.0, 1.0);
}
vec3 causticExposureRGB(float bend, float wide, float thin) {
  return causticExposureFast(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, bend, causticEtaRGB(), uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}
vec3 causticUntouchedRGB(float wide, float thin) {
  return causticUntouchedFast(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, causticEtaRGB(), uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}`,oi=`// P131: 帯の画素の光の倍率 E を η で 1 度数える(P130 の路)。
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
}`,si=e=>`#version 300 es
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

${st}
${e?bt:xt}
${e?oi:ai}
void main() {
  vec2 grad = vec2(dFdx(vAcrossPx), dFdy(vAcrossPx));
  float gradLength = length(grad);
  vec2 axis = gradLength > 1e-6 ? abs(grad / gradLength) : vec2(1.0, 0.0);
  float wide = max(axis.x, axis.y);
  float thin = min(axis.x, axis.y);
  if (uCausticPhase == ${ii}) {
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
    outDark = vec4(uCausticCloth.rgb * lit, uCausticCloth.a);
    outBright = vec4(0.0);
    return;
  }
  causticFrame(vCausticCenter, vCausticTangent, vCausticRadius, uCausticLight, vCausticNormal);
  vec3 E = causticExposureRGB(clamp(vCausticBend, 0.0, 1.0), wide, thin);
  outDark = vec4(min(E, vec3(1.0)), 1.0);
  outBright = vec4(-max(E, vec3(1.0)), -1.0);
}`,ci=new Float32Array([1,1,1,1]),li=new Float32Array([-1,-1,-1,-1]),ui=new Map;function di(e){let t=ui.get(e);if(t)return t;let n,r=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(r)n=[Number.parseInt(r[1],16)/255,Number.parseInt(r[2],16)/255,Number.parseInt(r[3],16)/255,1];else{let t=/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*(\d*\.?\d+)\s*)?\)$/i.exec(e);if(t)n=[Number(t[1])/255,Number(t[2])/255,Number(t[3])/255,t[4]===void 0?1:Number(t[4])];else if(typeof document<`u`){let t=document.createElement(`canvas`).getContext(`2d`);if(t){t.fillStyle=`#000000`,t.fillStyle=e;let r=String(t.fillStyle);r!==e&&(n=di(r))}}}let i=n??[0,0,0,1];return ui.set(e,i),i}function fi(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Unable to create a WebGL shader`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`mesh shader: ${t??``}`)}return r}function pi(e,t,n,r=jr){let i=e.createProgram();if(!i)throw Error(`Unable to create a WebGL program`);let a=[];try{if(a.push(fi(e,e.VERTEX_SHADER,r)),e.attachShader(i,a[0]),a.push(fi(e,e.FRAGMENT_SHADER,t)),e.attachShader(i,a[1]),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error(`mesh program: ${e.getProgramInfoLog(i)??``}`);n?.push(...a)}catch(t){for(let t of a)e.deleteShader(t);throw e.deleteProgram(i),t}return i}function mi(e,t){let n=[],r=[];try{for(let i of t)n.push(pi(e,i,r));return n}catch{for(let t of r)e.deleteShader(t);for(let t of n)e.deleteProgram(t);return null}}var hi={points:`uPoints`,shadowPoints:`uShadowPoints`,lines:`uLines`,texWidth:`uTexWidth`,sides:`uSides`,mode:`uMode`,viewProj:`uViewProj`,pixelScale:`uPixelScale`,radius:`uRadius`,widen:`uWiden`,minRadius:`uMinRadius`,plane:`uPlane`,light:`uLight`,color:`uColor`,shading:`uShading`,shadowColor:`uShadowColor`,fillAlpha:`uFillAlpha`,ply:`uPly`,eye:`uEye`,fringe:`uFringe`,viewport:`uViewport`,ribbonPass:`uRibbonPass`,cloth:`uCloth`,silk:`uSilk`,streak:`uStreak`,penumbra:`uPenumbra`};function gi(e,t){let n={};for(let r of Object.keys(hi))n[r]=e.getUniformLocation(t,hi[r]);return{program:t,u:n}}function Q(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function _i(e){let t=new Uint32Array(e.length+1);for(let n=0;n<e.length;n+=1)t[n+1]=t[n]+e[n].center.length;let n=t[e.length],r=new Float64Array(n*3),i=new Float64Array(n*2),a=new Float64Array(n*2),o=new Float64Array(n);return e.forEach((e,n)=>{e.center.forEach((s,c)=>{let l=t[n]+c;r[l*3]=s.x,r[l*3+1]=s.y,r[l*3+2]=s.z,i[l*2]=e.shadow[c].x,i[l*2+1]=e.shadow[c].y,a[l*2]=e.normal[c].x,a[l*2+1]=e.normal[c].y,o[l]=e.lightSide[c]})}),{count:e.length,start:t,center:r,shadow:i,normal:a,lightSide:o}}var vi=new Float64Array;function yi(e,t,n){let r=e.center;vi.length<e.count&&(vi=new Float64Array(e.count));for(let i=0;i<e.count;i+=1){let a=e.start[i],o=e.start[i+1],s=0;for(let e=a;e<o;e+=1)s+=t[2]*r[e*3]+t[6]*r[e*3+1]+t[10]*r[e*3+2];vi[i]=o>a?s/(o-a):0,n[i]=i}let i=(t,n)=>{let i=e.start[t],a=e.start[t+1]-1;return n<3?r[i*3+n]:n<6?r[a*3+n-3]:a-i};n.subarray(0,e.count).sort((e,t)=>{let n=vi[e]-vi[t];if(n!==0)return n;for(let n=0;n<7;n+=1){let r=i(e,n)-i(t,n);if(r!==0)return r}return 0})}function bi(e,t){let n=e[0],r=e[1],i=e[2],a=e[3],o=e[4],s=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],m=e[12],h=e[13],g=e[14],_=e[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;if(!Number.isFinite(A)||A===0){t.fill(0),t[0]=t[5]=t[10]=t[15]=1;return}let j=1/A;t[0]=(s*k-c*O+l*D)*j,t[1]=(i*O-r*k-a*D)*j,t[2]=(h*C-g*S+_*x)*j,t[3]=(f*S-d*C-p*x)*j,t[4]=(c*E-o*k-l*T)*j,t[5]=(n*k-i*E+a*T)*j,t[6]=(g*b-m*C-_*y)*j,t[7]=(u*C-f*b+p*y)*j,t[8]=(o*O-s*E+l*w)*j,t[9]=(r*E-n*O-a*w)*j,t[10]=(m*S-h*b+_*v)*j,t[11]=(d*b-u*S-p*v)*j,t[12]=(s*T-o*D-c*w)*j,t[13]=(n*D-r*T+i*w)*j,t[14]=(h*y-m*x-g*v)*j,t[15]=(u*x-d*y+f*v)*j}var xi=new Float64Array,Si=new Float64Array,Ci=new Float64Array,wi=new Uint8Array,Ti=new Uint8Array,Ei=new Float64Array(16);function Di(e,t,n,r,i,a,o,s,c){let l=n-e,u=r-t,d=i-n,f=a-r,p=Math.sqrt(l*l+u*u),m=Math.sqrt(d*d+f*f);if(s||c)return(s?m:p)<.5;if(p<.5||m<.5)return!0;let h=Math.abs(l*f-u*d)/(p*m);return(l*d+u*f)/(p*m)<0||o*h>.5*Math.min(p,m)}function Oi(e,t,n,r,i,a){let o=e.start[e.count]??0;Si.length<o&&(xi=new Float64Array(o*2),Si=new Float64Array(o),Ci=new Float64Array(o),wi=new Uint8Array(o),Ti=new Uint8Array(o));let s=r.view,c=r.proj,l=Ei;for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=c[r*4+t]*s[e*4+r];l[e*4+t]=n}let u=l[0],d=l[1],f=l[3],p=l[4],m=l[5],h=l[7],g=l[8],_=l[9],v=l[11],y=l[12],b=l[13],x=l[15],S=i.pixelScale,C=i.radius,w=i.widen,T=i.minRadius,E=i.fringe,D=.5*i.viewportW,O=.5*i.viewportH,k=xi,A=Si;for(let e=0,n=0;e<o;e+=1,n+=12){let r=t[n],i=t[n+1],o=t[n+2],s=f*r+h*i+v*o+x,c=S/(s>1e-6?s:1e-6),l=c>0?Math.max(C*c+w,T)/c:C,j=t[n+11];if(j!==0){let e=(j<0?1-Math.abs(j):Math.abs(j)-1)*l;r+=e*t[n+4],i+=e*t[n+5],o+=e*t[n+6]}a&&(a[e*4]=r,a[e*4+1]=i,a[e*4+2]=o,a[e*4+3]=l);let M=f*r+h*i+v*o+x,N=M>1e-6?M:1e-6;k[e*2]=((u*r+p*i+g*o+y)/N+1)*D,k[e*2+1]=((d*r+m*i+_*o+b)/N+1)*O,A[e]=S/N*l+E}let j=Ci,M=wi,N=Ti;for(let r=0;r<e.count;r+=1){let i=e.start[r],a=e.start[r+1],o=a-i>=2;for(let e=i;e<a;e+=1){let t=e===i,n=e===a-1,r=t?e:e-1,s=n?e:e+1;M[e]=o&&Di(k[r*2],k[r*2+1],k[e*2],k[e*2+1],k[s*2],k[s*2+1],A[e],t,n)?1:0,j[e]=t?0:j[e-1]+Math.hypot(k[e*2]-k[r*2],k[e*2+1]-k[r*2+1])}let s=-1/0;for(let e=i;e<a;e+=1)M[e]&&(s=Math.max(s,j[e]+A[e])),N[e]=+(j[e]<=s);let c=1/0;for(let e=a-1;e>=i;--e){let n=e===a-1?e:e+1;M[n]&&(c=Math.min(c,j[n]-A[n]));let i=N[e]===1||j[n]>=c;t[e*12+7]=2*r+ +!!i}let l=r*8;o?(n[l]=k[i*2],n[l+1]=k[i*2+1],n[l+2]=k[(i+1)*2],n[l+3]=k[(i+1)*2+1],n[l+4]=k[(a-1)*2],n[l+5]=k[(a-1)*2+1],n[l+6]=k[(a-2)*2],n[l+7]=k[(a-2)*2+1]):n.fill(0,l,l+8)}}function ki(e,t){let n=e.getContext(`webgl2`,{antialias:!0,depth:!0,stencil:!1,preserveDrawingBuffer:!0});if(!n)throw Error(`WebGL2 context is unavailable`);let r=gi(n,pi(n,Vr)),i=gi(n,pi(n,Wr)),a=gi(n,pi(n,Hr)),o,s,c=!1,l=!1,u=!1,d,f,p=!1,m=!1,h=()=>{if(d||p)return d;let e=mi(n,[Kr,qr]);if(!e)p=!0;else return d={...gi(n,e[0]),rubber:n.getUniformLocation(e[0],`uRubber`)},f={...gi(n,e[1]),rubber:n.getUniformLocation(e[1],`uRubber`)},d},g=new Map,_=e=>{let t=g.get(e);if(t!==void 0)return t;let r=e===`silk`?zr:e===`rubber`?Br:Rr,i=mi(n,[Lr(r,!1,!0),Lr(r,!0,!0)]),a=i?i.map(t=>({...gi(n,t),rubber:e===`rubber`?n.getUniformLocation(t,`uRubber`):void 0,plyNormal:n.getUniformLocation(t,`uPlyNormal`)})):null;return g.set(e,a),a},v=()=>{if(o||c)return o;let e=mi(n,[Ur,Gr]);if(!e)c=!0;else return o=gi(n,e[0]),s=gi(n,e[1]),o},y=t.glassReverse===!0,b=!1,x=!1,S,C=()=>{x=!0},w=e=>{let t=n.drawingBufferWidth,r=n.drawingBufferHeight;if(e.width===t&&e.height===r)return!0;e.absorb&&n.deleteTexture(e.absorb),e.reflect&&n.deleteTexture(e.reflect),e.depth&&n.deleteRenderbuffer(e.depth),n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),n.activeTexture(n.TEXTURE4);let i=[n.createTexture(),n.createTexture()];i.forEach((e,i)=>{n.bindTexture(n.TEXTURE_2D,e),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA16F,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+i,n.TEXTURE_2D,e,0)}),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0);let a=n.createRenderbuffer();n.bindRenderbuffer(n.RENDERBUFFER,a),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,t,r),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,a),n.bindRenderbuffer(n.RENDERBUFFER,null);let o=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;return n.bindFramebuffer(n.FRAMEBUFFER,null),e.absorb=i[0],e.reflect=i[1],e.depth=a,e.width=t,e.height=r,o},T=()=>{if(x)return;if(!S){let e=[],t=[];try{t.push(pi(n,Zr,e,Xr)),t.push(pi(n,$r,e,Qr))}catch{for(let t of e)n.deleteShader(t);for(let e of t)n.deleteProgram(e);return C()}let r=n.getExtension(`EXT_color_buffer_float`),i=n.getExtension(`EXT_color_buffer_half_float`),a=r||i?n.createFramebuffer():null;if(!a){for(let t of e)n.deleteShader(t);for(let e of t)n.deleteProgram(e);return C()}let[o,s]=t,c=e=>n.getUniformLocation(o,e);S={line:o,compose:s,framebuffer:a,absorb:null,reflect:null,depth:null,width:-1,height:-1,u:{texWidth:c(`uTexWidth`),viewport:c(`uViewport`),invViewProj:c(`uInvViewProj`),eye:c(`uEye`),light:c(`uLight`),color:c(`uColor`),ply:c(`uPly`),plyNormal:c(`uPlyNormal`),glass:c(`uGlass`),glassB:c(`uGlassB`),glassC:c(`uGlassC`)},which:n.getUniformLocation(s,`uWhich`)},n.useProgram(o),n.uniform1i(c(`uWin`),3),n.uniform1i(c(`uPoints`),0),n.useProgram(s),n.uniform1i(n.getUniformLocation(s,`uAbsorb`),4),n.uniform1i(n.getUniformLocation(s,`uReflect`),5),n.useProgram(null)}if(w(S))return S;let e=S;return e.absorb&&n.deleteTexture(e.absorb),e.reflect&&n.deleteTexture(e.reflect),e.depth&&n.deleteRenderbuffer(e.depth),n.deleteFramebuffer(e.framebuffer),n.deleteProgram(e.line),n.deleteProgram(e.compose),S=void 0,C()},E=[null,null,null],D=[0,0,0],O=2,k=new Float32Array,A=new Float64Array,j=new Float64Array,M=new Int32Array,N=new Int32Array,P=new Float32Array(16),F=new Float64Array(16),ee=t.causticZero===!0,I=t.causticExact===!0,L=t.passProbe,R=!1,z=e=>{L&&(R=L.begin(e)===!1&&e!==`prepare`)},B=e=>{L&&(R=!1,L.end(e))},te=[{gpu:void 0,failed:!1},{gpu:void 0,failed:!1}],ne=()=>te[+!!I],re=()=>{let e=ne();if(e.gpu||e.failed)return e.gpu;let t;try{t=pi(n,si(I),void 0,ni)}catch{e.failed=!0;return}let r=e=>n.getUniformLocation(t,e),i={...gi(n,t),c:{phase:r(`uCausticPhase`),light:r(`uCausticLight`),optics:r(`uCausticOptics`),color:r(`uCausticColor`),samples:r(`uCausticSamples`),kappa:r(`uCausticKappa`),cloth:r(`uCausticCloth`),bend:r(`uCausticBend`),dispersion:r(`uCausticDispersion`)}};return n.useProgram(t),n.uniform1i(r(`uCausticDark`),4),n.uniform1i(r(`uCausticBright`),5),n.useProgram(null),e.gpu=i,i},ie=n.createVertexArray(),ae=n.createBuffer(),oe=n.createTexture(),V=n.createTexture(),se=n.createTexture();if(!ie||!ae||!oe||!V||!se)throw Error(`Unable to create WebGL mesh buffers`);n.bindVertexArray(ie),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,ae),n.bindVertexArray(null);for(let e of[oe,V,se])n.bindTexture(n.TEXTURE_2D,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);n.bindTexture(n.TEXTURE_2D,null);let H,ce=new Float32Array,U=0,W=new Float32Array,le=0,ue=new Float32Array,de=0,fe,pe=0,G=0,K=0,me=0,he=0,ge=new Int32Array,_e=new Int32Array,ve=0,ye=new Uint32Array,be=(e,t,n,r)=>{let i=r;for(let a=0;a<e.count;a+=1){let o=t[a],s=e.start[o],c=e.start[o+1];if(!(c-s<2)){i>r&&(n[i++]=gr);for(let e=2*s;e<2*c;e+=1)n[i++]=e}}},q,J={ambient:0,diffuse:0,specular:0,shininess:0,ply:0,plyPitch:0,plyContrast:0,plySlope:0},xe=new Float32Array(16),Se=t=>{let n=t.scale??1,r=Math.max(1,Math.round(t.cssW*n*t.dpr)),i=Math.max(1,Math.round(t.cssH*n*t.dpr)),a=t.cssW*n,o=t.cssH*n,s=t.dpr*n;H&&H.bitmapW===r&&H.bitmapH===i&&H.cssW===a&&H.cssH===o&&H.transform===s&&e.width===r&&e.height===i||(e.width=r,e.height=i,e.style.width=`${a}px`,e.style.height=`${o}px`,H={bitmapW:r,bitmapH:i,cssW:a,cssH:o,transform:s})},Ce=e=>{e.glassReverse!==void 0&&(y=e.glassReverse===!0),e.causticZero!==void 0&&(ee=e.causticZero===!0),e.causticExact!==void 0&&(I=e.causticExact===!0),e.passProbe!==void 0&&(L=e.passProbe),Se(e)},we=(e,t,r)=>{let i=e.count;if(fe&&pe===t&&fe.length===i+1){let t=!0;for(let n=0;n<=i;n+=1)if(fe[n]!==e.start[n]){t=!1;break}if(t)return}let a=fr(e.start,i,t);G=a.tubeCount,K=a.capCount,me=a.shadowCount,he=0;for(let t=0;t<i;t+=1){let n=e.start[t+1]-e.start[t];n>=2&&(he+=+(he>0)+2*n)}let o=new Uint32Array(a.index.length+he);o.set(a.index);for(let e=0;e<a.tubeCount;e+=3){let n=Math.floor(o[e]/t),r=Math.floor(o[e+1]/t),i=Math.floor(o[e+2]/t),a=Math.min(n,r,i);if(i===a)continue;let[s,c,l]=[o[e],o[e+1],o[e+2]];n===a?(o[e]=c,o[e+1]=l,o[e+2]=s):(o[e]=l,o[e+1]=s,o[e+2]=c)}ge.length<i&&(ge=new Int32Array(i),_e=new Int32Array(i)),yi(e,r,ge),ve=a.index.length,be(e,ge,o,ve),ye=new Uint32Array(he),n.bindVertexArray(ie),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,ae),n.bufferData(n.ELEMENT_ARRAY_BUFFER,o,n.STATIC_DRAW),n.bindVertexArray(null),fe=e.start.slice(0,i+1),pe=t},Te=(e,t)=>{let n=e.shadow;for(let r=0;r<e.count;r+=1){let i=e.start[r],a=e.start[r+1];for(let e=i;e<a;e+=1){let r=e>i?e-1:e,o=e+1<a?e+1:e,s=n[o*2]-n[r*2],c=n[o*2+1]-n[r*2+1],l=Math.hypot(s,c),u=e*br;t[u]=n[e*2],t[u+1]=n[e*2+1],t[u+2]=l>0?-c/l:0,t[u+3]=l>0?s/l:0}}},Ee=(e,t,r,i)=>{n.bindTexture(n.TEXTURE_2D,e),i&&n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,_r,r,0,n.RGBA,n.FLOAT,null),n.texSubImage2D(n.TEXTURE_2D,0,0,0,_r,r,n.RGBA,n.FLOAT,t)},De=(e,t=!1)=>{let r=di(e.background);n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.disable(n.SCISSOR_TEST),n.clearColor(r[0],r[1],r[2],t?0:r[3]),n.clearDepth(1),R||n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT)},Oe=(e,t,n,r)=>{let i=Q((t.mesh??{}).cameraFov,45),a=t.view,o=Q(a?.tilt,0),s=Q(a?.turn,0),c=Q(a?.zoom,1)>0?Q(a?.zoom,1):1,l=a?.center??{x:n/2,y:r/2},u=Math.max(0,Q(t.width,1)),d=0;for(let t=2;t<e.center.length;t+=3)e.center[t]>d&&(d=e.center[t]);return{camera:Yn({tilt:o,turn:s,zoom:c,center:l,cssW:n,cssH:r,fov:i,rScene:Jn(e,l),zLimit:d,width:u}),zoom:c,center:l,width:u}},ke=(e,t)=>{q??=Ln(n),De(t);let r=H?.transform??1,i=n.drawingBufferWidth/r,a=n.drawingBufferHeight/r,{camera:o}=Oe(e,t,i,a);q.draw(e,t,di,Vn(t,J),o,t.material,{causticZero:ee}),Me(t)},Ae=``,je=!1,Me=e=>{let t=e.material,n=t?.name===`glass`&&e.band?.glassMode===`scatter`,r=`${t?.name??`standard`}|${n}`;if(r===Ae||je)return;let i=globalThis.requestIdleCallback;typeof i==`function`&&(Ae=r,je=!0,i.call(globalThis,()=>{je=!1,q?.warm(t,n)},{timeout:100}))},Ne=(e,t,r,i,a,o,s)=>{z(`glass-target`);let c=t.start[t.count],l=n.drawingBufferWidth,u=n.drawingBufferHeight;j.length<c&&(j=new Float64Array(c),M=new Int32Array(c*2),N=new Int32Array(c));let d=xi,f=Si;for(let e=0;e<c;e+=1)j[e]=f[e]-xr;ur(d,j,t.start,t.count,Jr,M),dr(t.start,t.count,y,N);let p=Math.max(1,Math.ceil(c*Z/_r));k.length<_r*p*4&&(k=new Float32Array(_r*p*4));let m=k,h=1/0,g=1/0,_=-1/0,v=-1/0;for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.start[e+1];for(let t=n;t<r;t+=1){let n=t===r-1,i=n?t:t+1,a=t*Z*4;m[a]=d[t*2],m[a+1]=d[t*2+1],m[a+2]=j[t],m[a+3]=2*e+ +!!n,m[a+4]=M[t*2],m[a+5]=M[t*2+1],m[a+6]=N[t],m[a+7]=0,m[a+8]=A[t*4],m[a+9]=A[t*4+1],m[a+10]=A[t*4+2],m[a+11]=A[t*4+3];let o=(Math.max(j[t],j[i])+Yr)*Math.SQRT2;for(let e of[t,i]){let t=d[e*2],n=d[e*2+1];t-o<h&&(h=t-o),t+o>_&&(_=t+o),n-o<g&&(g=n-o),n+o>v&&(v=n+o)}}}let b=Math.max(0,Math.floor(h)),x=Math.max(0,Math.floor(g)),S=Math.min(l,Math.ceil(_)),C=Math.min(u,Math.ceil(v));O=(O+1)%3,n.activeTexture(n.TEXTURE3);let w=E[O];if(w?n.bindTexture(n.TEXTURE_2D,w):(w=n.createTexture(),E[O]=w,n.bindTexture(n.TEXTURE_2D,w),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)),p>D[O]&&(n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,_r,p,0,n.RGBA,n.FLOAT,null),D[O]=p),n.texSubImage2D(n.TEXTURE_2D,0,0,0,_r,p,n.RGBA,n.FLOAT,m),n.activeTexture(n.TEXTURE0),S>b&&C>x){let d=S-b,f=C-x;n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.viewport(0,0,l,u),n.enable(n.SCISSOR_TEST),n.scissor(b,x,d,f),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.clearColor(0,0,0,0),n.clearDepth(1),R||n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.useProgram(e.line);for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=i.proj[r*4+t]*i.view[e*4+r];F[e*4+t]=n}bi(F,P);let p=i.view,m=r.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},h=r.light?.elevation??Math.PI/4,g=r.material,_=r.plyNormal;n.uniform1i(e.u.texWidth,_r),n.uniform2f(e.u.viewport,l,u),n.uniformMatrix4fv(e.u.invViewProj,!1,P),i.fov>0?n.uniform4f(e.u.eye,s.x+p[2]*i.eye,s.y+p[6]*i.eye,p[10]*i.eye,1):n.uniform4f(e.u.eye,p[2],p[6],p[10],0),n.uniform3f(e.u.light,m.x*Math.cos(h),m.y*Math.cos(h),Math.sin(h)),n.uniform3f(e.u.color,a[0],a[1],a[2]),n.uniform4f(e.u.ply,o.ply,o.plyPitch,o.plyContrast,o.plySlope),n.uniform4f(e.u.plyNormal,_?Q(_.gain,0):0,_?Nr[_.profile]??Nr.wave:0,_?Q(_.notch,0):0,+!!_),n.uniform4f(e.u.glass,Q(g?.tint,0),Q(g?.edge,1),Q(g?.mirror,0),Q(g?.gloss,0));let v=g?.dispersionMode===`shift`;n.uniform4f(e.u.glassB,Q(g?.sharpness,1),Q(g?.eta,1),t.count,v?Q(g?.secondShift,0):0),n.uniform4f(e.u.glassC,Q(g?.dispersion,0),Q(g?.secondGloss,0),Q(g?.secondWidth,0),+!!v),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,w),n.activeTexture(n.TEXTURE0),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),n.enable(n.DEPTH_TEST),n.depthFunc(n.NOTEQUAL),n.depthMask(!0),R||n.drawArrays(n.TRIANGLES,0,6*c)}B(`glass-target`),z(`glass-compose`),S>b&&C>x&&(n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.DEPTH_TEST),n.useProgram(e.compose),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,e.absorb),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,e.reflect),n.uniform1i(e.which,0),n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.ONE),R||n.drawArrays(n.TRIANGLES,0,3),n.uniform1i(e.which,1),n.blendFuncSeparate(n.ONE,n.ONE,n.ZERO,n.ONE),R||n.drawArrays(n.TRIANGLES,0,3)),n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.SCISSOR_TEST),n.viewport(0,0,l,u);for(let e of[n.TEXTURE5,n.TEXTURE4,n.TEXTURE3])n.activeTexture(e),n.bindTexture(n.TEXTURE_2D,null);n.activeTexture(n.TEXTURE0),n.colorMask(!0,!0,!0,!0),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.depthMask(!0),n.depthFunc(n.LESS),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.bindVertexArray(null),B(`glass-compose`)},Pe=(e,t,r,i,a,o,s,c,l,u)=>{z(`caustic-min`);let d=r.material,f=l(e);n.uniform1i(f.mode,Er),n.uniform3f(e.c.light,s.x*Math.cos(c),s.y*Math.cos(c),Math.sin(c)),n.uniform4f(e.c.optics,Q(d?.eta,1),Q(d?.tint,0),Q(d?.causticGain,1),+!!ee),n.uniform3f(e.c.color,o[0],o[1],o[2]);let p=Q(d?.causticSamples,8);n.uniform1i(e.c.samples,Math.min(2147483647,Math.max(1,Math.round(p)))),n.uniform2f(e.c.kappa,i.kappa,i.kappaDark),n.uniform4f(e.c.cloth,a[0],a[1],a[2],a[3]),n.uniform1f(e.c.bend,Q(d?.causticBend,1)),n.uniform1f(e.c.dispersion,Q(d?.dispersion,0)),n.bindFramebuffer(n.FRAMEBUFFER,t.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),R||(n.clearBufferfv(n.COLOR,0,ci),n.clearBufferfv(n.COLOR,1,li)),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),n.disable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendEquation(n.MIN),n.uniform1i(e.c.phase,ri),R||n.drawElements(n.TRIANGLE_STRIP,he,n.UNSIGNED_INT,u),n.blendEquation(n.FUNC_ADD),B(`caustic-min`),z(`caustic-compose`),n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.BLEND),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,t.absorb),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,t.reflect),n.uniform1i(e.c.phase,ii),R||n.drawElements(n.TRIANGLE_STRIP,he,n.UNSIGNED_INT,u),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),n.enable(n.BLEND),n.enable(n.DEPTH_TEST),B(`caustic-compose`)},Fe=(e,t)=>{if(t.band&&e.band&&e.bandNormal){l=t.material?.name===`silk`,m=t.material?.name===`rubber`,b=t.material?.name===`glass`,u=!0,ke(e,t);return}let o=t.material;l=o?.name===`silk`,m=o?.name===`rubber`,b=o?.name===`glass`,u=!1;let c=e.start[e.count]??0;if(e.count===0||c===0){z(`clear`),De(t),B(`clear`);return}let d=b?T():void 0,p=At(t),g=p.kappaDark>0,y=d&&p.kappa>0?re():void 0,x=di(t.background),S=jt(x,p),C=[0,1,2].every(e=>S[e]<=x[e]),w=[0,1,2].every(e=>S[e]>=x[e]),E=x[3]>=1&&(C||w);z(`clear`),De(t,!y&&g&&!E),B(`clear`),z(`prepare`);let D=H?.transform??1,O=n.drawingBufferWidth/D,k=n.drawingBufferHeight/D,j=t.mesh??{},M=Q(j.threadWiden,0),N=Q(j.threadMinRadius,mr),{camera:P,zoom:F,center:ee,width:I}=Oe(e,t,O,k),L=F*(P.fov>0?P.eye:1)*D,te=P.fov>0?P.eye/P.near:1,ne=pr(Math.max(I/2*F*te*D+M,N)),fe=Math.max(1,Math.ceil(c*3/_r)),pe=fe>U;pe&&(U=fe,ce=new Float32Array(_r*fe*4)),ar(e,ce);let q=Math.max(1,Math.ceil(c/_r)),Se=q>le;Se&&(le=q,W=new Float32Array(_r*q*br)),Te(e,W);let Ce=Math.max(1,Math.ceil(2*e.count/_r)),Ae=Ce>de;Ae&&(de=Ce,ue=new Float32Array(_r*Ce*4)),d&&A.length<c*4&&(A=new Float64Array(c*4)),Oi(e,ce,ue,P,{pixelScale:L,radius:I/2,widen:M,minRadius:N,fringe:xr,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight},d?A:void 0),we(e,ne,P.view),yi(e,P.view,_e);let je=!1;for(let t=0;t<e.count;t+=1)if(_e[t]!==ge[t]){je=!0;break}je&&(ge.set(_e.subarray(0,e.count)),be(e,ge,ye,0),n.bindVertexArray(ie),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,ae),n.bufferSubData(n.ELEMENT_ARRAY_BUFFER,ve*Uint32Array.BYTES_PER_ELEMENT,ye),n.bindVertexArray(null));let Me=t.plyNormal,Fe=Me?_(l?`silk`:m?`rubber`:`standard`):null,Y=Fe?void 0:l?v():void 0,Ie=Fe||Y?void 0:m?h():void 0,Le=Fe?.[0]??Y??Ie??r,Re=Fe?.[1]??(Y?s:Ie?f:void 0)??i,ze=Fe!==null&&l,Be=Fe!==null&&m;n.bindVertexArray(ie),n.activeTexture(n.TEXTURE0),Ee(oe,ce,U,pe),n.activeTexture(n.TEXTURE1),Ee(V,W,le,Se),n.activeTexture(n.TEXTURE2),Ee(se,ue,de,Ae),n.activeTexture(n.TEXTURE0);for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=P.proj[r*4+t]*P.view[e*4+r];xe[e*4+t]=n}let Ve=2*P.depthExtent,He=Vn(t,J),Ue=t.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},We=t.light?.elevation??Math.PI/4,Ge=di(t.layers[0]?.color??`#ffffff`),Ke=P.view,qe=it(Q(t.light?.size,0)),Je=Q(Math.sin(We),0),Ye=({program:e,u:t,rubber:r,plyNormal:i})=>(n.useProgram(e),n.uniform1i(t.points,0),n.uniform1i(t.shadowPoints,1),n.uniform1i(t.lines,2),n.uniform1i(t.texWidth,_r),n.uniform1i(t.sides,ne),n.uniformMatrix4fv(t.viewProj,!1,xe),n.uniform1f(t.pixelScale,L),n.uniform1f(t.radius,I/2),n.uniform1f(t.widen,M),n.uniform1f(t.minRadius,N),n.uniform3f(t.plane,ee.x,ee.y,Ve),n.uniform4f(t.shading,He.ambient,He.diffuse,He.specular,He.shininess),n.uniform3f(t.light,Ue.x*Math.cos(We),Ue.y*Math.cos(We),Math.sin(We)),n.uniform3f(t.color,Ge[0],Ge[1],Ge[2]),n.uniform4f(t.ply,He.ply,He.plyPitch,He.plyContrast,He.plySlope),P.fov>0?n.uniform4f(t.eye,ee.x+Ke[2]*P.eye,ee.y+Ke[6]*P.eye,Ke[10]*P.eye,1):n.uniform4f(t.eye,Ke[2],Ke[6],Ke[10],0),Me&&i&&n.uniform4f(i,Q(Me.gain,0),Nr[Me.profile]??Nr.wave,Q(Me.notch,0),0),(Y||ze)&&o&&(n.uniform4f(t.silk,Q(o.gloss,0),Math.max(0,Q(o.sharpness,0)),Q(o.shift,0),Math.min(1,Math.max(0,Q(o.dim,0)))),n.uniform1f(t.streak,Math.max(0,Q(o.streak,hr)))),(Ie||Be)&&o&&r&&n.uniform3f(r,Q(o.gloss,0),Math.max(0,Q(o.sharpness,0)),Q(o.rim,0)),n.uniform4f(t.shadowColor,S[0],S[1],S[2],S[3]),n.uniform1f(t.fringe,xr),n.uniform4f(t.penumbra,qe,Je,Ue.x,Ue.y),n.uniform3f(t.cloth,x[0],x[1],x[2]),n.uniform2f(t.viewport,n.drawingBufferWidth,n.drawingBufferHeight),t),Xe=Ye(Re),Ze=Ye(Le);n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);let Qe=Uint32Array.BYTES_PER_ELEMENT,$e=(G+K+me)*Qe;B(`prepare`),y&&d?Pe(y,d,t,p,x,Ge,Ue,We,Ye,$e):g&&E?(z(`shadow`),n.disable(n.DEPTH_TEST),n.blendEquation(C?n.MIN:n.MAX),n.uniform1i(Ze.mode,Ar),R||n.drawElements(n.TRIANGLE_STRIP,he,n.UNSIGNED_INT,$e),n.blendEquation(n.FUNC_ADD),n.enable(n.DEPTH_TEST),B(`shadow`)):g&&(z(`shadow`),n.disable(n.DEPTH_TEST),n.colorMask(!1,!1,!1,!0),n.blendEquation(n.MAX),n.uniform1i(Ze.mode,Er),R||n.drawElements(n.TRIANGLE_STRIP,he,n.UNSIGNED_INT,$e),n.blendEquation(n.FUNC_ADD),n.colorMask(!0,!0,!0,!0),n.blendFuncSeparate(n.DST_ALPHA,n.ONE_MINUS_DST_ALPHA,n.ONE,n.ZERO),n.uniform1f(Ze.fillAlpha,x[3]),n.uniform1i(Ze.mode,kr),R||n.drawArrays(n.TRIANGLES,0,3),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.enable(n.DEPTH_TEST),B(`shadow`)),d?Ne(d,e,t,P,Ge,He,ee):(z(`cloth`),n.useProgram(a.program),n.uniform1i(a.u.mode,Tr),n.uniformMatrix4fv(a.u.viewProj,!1,xe),n.uniform3f(a.u.plane,ee.x,ee.y,Ve),n.depthMask(!0),n.depthFunc(n.LESS),R||n.clear(n.DEPTH_BUFFER_BIT),n.colorMask(!1,!1,!1,!1),R||n.drawArrays(n.TRIANGLE_STRIP,0,4),n.colorMask(!0,!0,!0,!0),B(`cloth`),z(`tube`),n.useProgram(Le.program),n.enable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.CULL_FACE),n.cullFace(n.BACK),n.uniform1i(Ze.mode,wr),R||n.drawElements(n.TRIANGLES,G,n.UNSIGNED_INT,0),n.disable(n.CULL_FACE),K>0&&(n.uniform1i(Ze.mode,Dr),R||n.drawElements(n.TRIANGLES,K,n.UNSIGNED_INT,G*Qe)),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),B(`tube`),z(`ribbon`),n.useProgram(Re.program),n.uniform1i(Xe.mode,Or),n.uniform1i(Xe.ribbonPass,0),n.depthFunc(n.LESS),n.depthMask(!0),n.colorMask(!0,!0,!0,!0),R||n.drawElements(n.TRIANGLE_STRIP,he,n.UNSIGNED_INT,$e),n.uniform1i(Xe.ribbonPass,3),((e,t)=>{n.depthFunc(e),n.colorMask(t,t,t,t),n.depthMask(!1),R||n.drawElements(n.TRIANGLE_STRIP,he,n.UNSIGNED_INT,$e)})(n.LESS,!0),n.depthMask(!0),n.depthFunc(n.LESS),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.bindVertexArray(null),B(`ribbon`))};return Se(t),{draw(e,t){Fe(_i(e),t)},drawTyped:Fe,resize:Ce,materialNote:()=>l&&(u?q?.silkUnavailable()??!1:c)||m&&(u?q?.rubberUnavailable()??!1:p)||b&&(u?q?.glassUnavailable()??!1:x||ne().failed)||b&&u&&(q?.thickUnavailable()??!1)||b&&u&&(q?.scatterUnavailable()??!1)||u&&(q?.boxWallUnavailable()??!1)?Hn:null}}var Ai=1.1868238913561442,ji=1.2566370614359172,$={text:`1234567890`,font:`bold 200px sans-serif`,angle:Math.PI/4,stitchLayout:`flat`,flowSigma:12,flowCoherence:.05,flowStop:.5,flowTurn:Math.PI/3,flowSplit:.25,pitch:8,width:2,shadowRatio:1,lightAzimuth:ji,elevation:Ai,p:.4,k:.07,heightMode:`gap`,heightMax:1/0,stretch:1.042,stretchMode:`ratio`,stretchUnit:36,stretchTiming:`speed`,stretchSpeed:1350,stretchSmoothAccel:.5,stretchSmoothDecay:.15,stretchSmoothSnap:.5,stretchSectionLag:300,stretchDuration:700,stretchOrder:`sequence`,stretchLineDuration:30,stitchStyle:`machine`,stretchPull:.9,stretchPullDelay:35,twist:0,gravityAlpha:4.363323129985823,gravityBeta:1.5707963267948966,align:0,wireSmax:.4,wireLref:300,alignScale:60,ply:.55,phiMax:Math.PI/3,phiRef:1,model:`wire`,step:.5,mergeGap:1,minLen:2,threadColor:`#ffffff`,background:`#6fcee2`,shadowStrength:1,lightSize:10*Math.PI/180,shade:kt,plyPitch:6,plySlope:.5,shininess:1,plyContrast:.15,plyMode:`shade`,plyProfile:`wave`,plyGain:10,plyNotch:.15,section:`round`,bandWidth:6,bandFront:`#ffffff`,bandBack:`#ffffff`,bandThickness:0,material:`standard`,silkGloss:.8,silkSharpness:12,silkShift:.15,silkStreak:.5,silkDim:0,rubberGloss:.3,rubberSharpness:4,rubberRim:.2,glassColor:`#ffffff`,glassTint:.5,glassMode:`absorb`,glassHaze:1,glassEdge:5,glassMirror:0,glassGloss:.5,glassSharpness:30,glassEta:1.5,glassDispersion:0,glassSecondGloss:.5,glassSecondWidth:.3,glassDispersionMode:`trt`,glassSecondShift:.35,glassShadowClear:.5,glassCausticGain:1,glassCausticSamples:8,glassCausticBend:1,cameraTilt:.5846852994181003,cameraTurn:0,cameraZoom:1,cameraDragTilt:.25*Math.PI/180,cameraDragTurn:-(.4*Math.PI)/180,cameraWheelZoom:.002,cameraPanX:0,cameraPanY:0,cameraFov:45,threadWiden:0,threadMinRadius:mr,light:{dir:s(ji),elevation:Ai}},{width:Mi,...Ni}=u($),Pi=3e3;function Fi(e,{from:t,to:n,duration:r}){if(e<0)return t;if(r<=0||e>=r)return n;if(t===n)return t;let i=e/r,a=i*i*(3-2*i);return t+(n-t)*a}function Ii(e){let t=null,n=()=>{let t=e.duration?.();return typeof t==`number`&&Number.isFinite(t)&&t>0?t:Pi},r=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},i=n=>{let r=t;if(!r)return;r.startedAt===null&&(r.startedAt=n);let a=n-r.startedAt,o=a>=r.duration,s=Fi(a,{from:r.from,to:r.to,duration:r.duration});e.draw(s,o),o?(t=null,e.finish(r.to)):r.frame=requestAnimationFrame(i)};return{play(r){if(t?.to===r)return;let a=e.value();if(!t&&a===r)return;let o=t;o?.frame!==null&&o?.frame!==void 0&&cancelAnimationFrame(o.frame),t={from:a,to:r,duration:n(),startedAt:null,frame:null},e.playing(!0),e.reducedMotion()?(e.draw(r,!0),t=null,e.finish(r)):t.frame=requestAnimationFrame(i)},stop:r}}var Li=4,Ri=2**-53;function zi(e,t,n,r,i,a){let o=e.length;if(o===0)return;let s=(n,r)=>{let i=t[n];return i>0?Math.min(1,Math.max(0,(r-e[n])/i)):+(r>=e[n])},c=new Float64Array(o);for(let t=1;t<o;t+=1)c[t]=Math.min(e[t],c[t-1]+i);let l=1;for(;l<o;)l*=2;let u=null,d=(t,n)=>{if(t<0)return-1;if(!u){u=new Float64Array(2*l).fill(1/0);for(let t=0;t<o;t+=1)u[l+t]=e[t]-t*i;for(let e=l-1;e>=1;--e)u[e]=Math.min(u[2*e],u[2*e+1])}let r=l+t;if(u[r]<=n)return t;for(;;){if(r===1)return-1;if(r%2==1&&u[r-1]<=n){--r;break}r=Math.floor(r/2)}for(;r<l;)r=u[2*r+1]<=n?2*r+1:2*r;return r-l},f=[];for(let t=0;t<o&&!(n<c[t]);t+=1){let o=n-t*i;f.length=0;let l=t,u;for(;;){let e=n-(t-l)*i;if(e<0||e<c[l]){u=0;break}let r=s(l,e);if(l===0){u=r;break}if(r>=1){u=1;break}if(r>0){f.push(l),--l;continue}let a=n-(t-l+1)*i;if(a<0||a<c[l-1]){u=0;break}let p=d(l-1,o);for(;p>=0&&s(p,n-(t-p)*i)<=0;)p=d(p-1,o);if(p<0){u=0;break}f.push(-(l-p)),l=p}let p=u;for(let e=f.length-1;e>=0;--e){let a=f[e];if(a>=0)p=Math.min(1,1-(1-r*p)*(1-s(a,n-(t-a)*i)));else if(-a<=Li)for(let e=0;e<-a;e+=1)p=Math.min(1,1-(1-r*p));else p=Math.min(1,p*r**+-a),p<Ri&&(p=0)}if(p>0)a(t,p);else if(n<=e[t])break}}function Bi(e,t,n,r,i,a=0,o=0){let s=Float64Array.from(t),c=Number.isFinite(r)&&r>0;if(c&&a>0&&o>0)return Hi(s,e,t,n,r,i,a,o);if(c&&a>0)return Vi(s,e,t,n,r,i,a);let l=c?Math.floor(Math.max(0,i)/r):1/0,u=0;for(let a=0;a<e.length;a+=1){let o=e[a],c=t[o];if(c===n)s[o]=n;else{if(u<l)s[o]=n;else if(u===l)s[o]=Fi(i-u*r,{from:c,to:n,duration:r});else break;u+=1}}return s}function Vi(e,t,n,r,i,a,o){let s=Math.max(0,a),c=Math.floor(s/i),l=0,u=0;for(let a=0;a<t.length;a+=1){let d=t[a],f=n[d];if(f===r){e[d]=r;continue}let p=Math.min(1,Math.max(0,(s-u*i)/i)),m=u===0?p:Math.min(1,1-(1-o*l)*(1-p));if(m<=0&&u>c)break;m>=1?e[d]=r:m>0&&(e[d]=f+(r-f)*(m*m*(3-2*m))),l=m,u+=1}return e}function Hi(e,t,n,r,i,a,o,s){let c=[];for(let i=0;i<t.length;i+=1){let a=t[i];n[a]===r?e[a]=r:c.push(a)}let l=c.length,u=new Float64Array(l);for(let e=0;e<l;e+=1)u[e]=e*i;return zi(u,new Float64Array(l).fill(i),Math.max(0,a),o,s,(t,i)=>{let a=c[t],o=n[a];e[a]=i>=1?r:o+(r-o)*(i*i*(3-2*i))}),e}function Ui(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function Wi(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=n=>{let i=t;if(!i)return;i.startedAt===null&&(i.startedAt=n);let a=n-i.startedAt;if(a>=i.total){let n=new Float64Array(i.from.length).fill(i.to);i.current=n,t=null,e.draw(n,i.to,!0),e.finish(i.to);return}let o=Bi(i.order,i.from,i.to,i.lineMs,a,i.pull,i.delay);i.current=o,e.draw(o,Ui(o),!1),i.frame=requestAnimationFrame(r)};return{play(n){if(t?.to===n)return;let i=Array.from(e.order()),a=i.length,o=t?Float64Array.from(t.current):new Float64Array(a).fill(e.value());if(!t&&o.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let s=n<Ui(o)?i:i.reverse(),c=0;for(let e=0;e<o.length;e+=1)o[e]!==n&&(c+=1);let l=e.lineDuration(),u=e.pull?.()??0,d=e.pullDelay?.()??0,f=Number.isFinite(l)&&l>0?c*l:0,p=t!==null;if(t={order:s,from:o,to:n,lineMs:l,pull:u,delay:d,total:f,startedAt:null,frame:null,current:o},p||e.playing(!0),e.reducedMotion()){let r=new Float64Array(a).fill(n);t=null,e.draw(r,n,!0),e.finish(n)}else t.frame=requestAnimationFrame(r)},stop:n}}var Gi=class e extends EventTarget{static fps=60;snap;_accel=0;_decay=0;_brake=0;scalar;n;pos;tgt;vel;dir;perp;active=!1;_phase=`idle`;d0=0;constructor(e,t,n,r={}){super();let i=r.value??0;this.scalar=typeof i==`number`;let a=this.scalar?1:Array.isArray(i)?i.length:0;if(!(a>=1))throw RangeError(`SmoothInOut: value must be a number or a non-empty number[]`);if(this.n=a,this.pos=new Float64Array(a),this.tgt=new Float64Array(a),this.vel=new Float64Array(a),this.dir=new Float64Array(a),this.perp=new Float64Array(a),this.read(i,this.pos,`value`),this.tgt.set(this.pos),this.accel=e,this.decay=t,!(n>=0)||!Number.isFinite(n))throw RangeError(`SmoothInOut: snap must be >= 0 (got ${n})`);this.snap=n,this.brake=r.brake??2}get axes(){return this.n}get accel(){return this._accel}set accel(e){if(!(e>0)||!Number.isFinite(e))throw RangeError(`SmoothInOut: accel must be > 0 (got ${e})`);this._accel=e}get decay(){return this._decay}set decay(e){if(!(e>0&&e<1))throw RangeError(`SmoothInOut: decay must be in (0, 1) (got ${e})`);this._decay=e}get brake(){return this._brake}set brake(e){if(!(e>0)||!Number.isFinite(e))throw RangeError(`SmoothInOut: brake must be > 0 (got ${e})`);this._brake=e}get value(){return this.out(this.pos,1)}get target(){return this.out(this.tgt,1)}get velocity(){return this.out(this.vel,1/e.fps)}get speed(){let t=0;for(let e=0;e<this.n;e++)t+=this.vel[e]*this.vel[e];return Math.sqrt(t)/e.fps}get idle(){return!this.active}get phase(){return this._phase}get progress(){return!this.active||!(this.d0>0)?1:Math.min(1,Math.max(0,1-this.dist()/this.d0))}get eta(){if(!this.active)return 0;if(!(this.snap>0))return 1/0;let t=e.fps,n=this._accel*t*t,r=-Math.log(1-this._decay)*t,i=this._brake*n,a=0;for(let e=0;e<this.n;e++)a+=(this.tgt[e]-this.pos[e])**2;a=Math.sqrt(a);let o=0;if(a>0)for(let e=0;e<this.n;e++)o+=this.vel[e]*(this.tgt[e]-this.pos[e])/a;let s=0;if(o<0){let e=-o/i;s+=e,a+=-o*e/2,o=0}if(a<=this.snap)return s*1e3;let c=0,l=o-r*a;if(l<0){let e=.5*r*n,t=n+r*o;c=-2*l/(t+Math.sqrt(t*t-4*e*l))}let u=a-o*c-.5*n*c*c;return u<=this.snap?(s+c)*1e3:(s+c+Math.log(u/this.snap)/r)*1e3}to(e){return this.read(e,this.tgt,`target`),this.active=!0,this.d0=this.dist(),this}jump(e){return this.read(e,this.pos,`value`),this.tgt.set(this.pos),this.vel.fill(0),this.active=!1,this._phase=`idle`,this}stop(){return this.active&&(this.jump(this.value),this.dispatchEvent(new Event(`stop`))),this}step(t){if(!this.active)return this.value;let n=t/1e3;if(!(n>0))return this.value;let r=e.fps,i=this._accel*r*r,a=-Math.log(1-this._decay)*r,o=this._brake*i,s=this.n,c=this.pos,l=this.tgt,u=this.vel,d=this.dir,f=this.perp,p=0;for(let e=0;e<s;e++){let t=l[e]-c[e];d[e]=t,p+=t*t}p=Math.sqrt(p);let m=0;if(p>0){for(let e=0;e<s;e++)d[e]/=p;for(let e=0;e<s;e++)m+=u[e]*d[e]}else d.fill(0);let h=0;for(let e=0;e<s;e++)f[e]=u[e]-m*d[e],h+=f[e]*f[e];h=Math.sqrt(h);let g=0,_=0;if(h>0){let e=h/o;e>=n?(_=(h-.5*o*n)*n,g=h-o*n):_=.5*h*e}let v=n,y=0,b=`brake`;if(m<0){let e=-m/o;e>=n?(y=m*n+.5*o*n*n,m+=o*n,v=0):(y=.5*m*e,m=0,v-=e),p-=y}if(v>0&&p>0){let e=0,t=m-a*p;if(t<0){let n=.5*a*i,r=i+a*m;e=-2*t/(r+Math.sqrt(r*r-4*n*t))}let n,r;e>=v?(n=p-m*v-.5*i*v*v,r=m+i*v,n<0&&(n=0),b=`in`):(n=Math.max(0,p-m*e-.5*i*e*e)*Math.exp(-a*(v-e)),r=a*n,b=`out`),y+=p-n,m=r}let x=h>0?_/h:0,S=h>0?g/h:0;for(let e=0;e<s;e++)c[e]+=y*d[e]+x*f[e],u[e]=m*d[e]+S*f[e];this._phase=b;let C=0;for(let e=0;e<s;e++){let t=l[e]-c[e];C+=t*t}return Math.sqrt(C)<=this.snap&&g===0&&m>=0&&(c.set(l),u.fill(0),this.active=!1,this._phase=`idle`,this.dispatchEvent(new Event(`done`))),this.value}dist(){let e=0;for(let t=0;t<this.n;t++)e+=(this.tgt[t]-this.pos[t])**2;return Math.sqrt(e)}out(e,t){return this.scalar?e[0]*t:Array.from(e,e=>e*t)}read(e,t,n){if(this.scalar){if(typeof e!=`number`||!Number.isFinite(e))throw TypeError(`SmoothInOut: ${n} must be a finite number`);t[0]=e}else{if(!Array.isArray(e)||e.length!==this.n)throw RangeError(`SmoothInOut: ${n} must be a number[] of length ${this.n}`);for(let r=0;r<this.n;r++){let i=e[r];if(typeof i!=`number`||!Number.isFinite(i))throw TypeError(`SmoothInOut: ${n}[${r}] must be a finite number`);t[r]=i}}}},Ki=()=>{let e=$.stretchSectionLag;return typeof e==`number`&&Number.isFinite(e)?e:300},qi=e=>Number.isFinite(e)&&e>0?e:$.stretchSmoothAccel,Ji=e=>e>0&&e<1?e:$.stretchSmoothDecay,Yi=e=>Number.isFinite(e)&&e>0?e:$.stretchSmoothSnap,Xi=e=>Number.isFinite(e)?e>0?e:0:Ki();function Zi(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function Qi(e,t){if(e.length<1||e[0]!==0||e[e.length-1]!==t)return!1;for(let t=1;t<e.length;t+=1){let n=e[t];if(!Number.isInteger(n)||!(n>e[t-1]))return!1}return!0}function $i(e,t,n,r,i){let a=t.length,o=Array.from(e.order),s=Qi(e.starts,o.length)?Array.from(e.starts):Array.from({length:o.length+1},(e,t)=>t),c=[];for(let e=0;e+1<s.length;e+=1){let t=o.slice(s[e],s[e+1]).filter(e=>Number.isInteger(e)&&e>=0&&e<a);t.sort((e,t)=>e-t),c.push(t)}n<Zi(t)||c.reverse();let l=[],u=[],d=[];for(let e of c){let i=0;for(let a of e)i+=Math.abs(t[a]-n)*r[a];Number.isFinite(i)&&i>0?(l.push(e),u.push(i)):d.push(...e)}let f=new Float64Array(l.length);for(let e=1;e<l.length;e+=1)f[e]=e*i;return{lines:l,L0:Float64Array.from(u),starts:f,still:d}}function ea(e,t,n,r,i){let a=Float64Array.from(t);if(!(r>0))return{stretches:a,done:!1};for(let t of e.still)a[t]=n;let o=!0;for(let s=0;s<e.lines.length;s+=1){let c=r-e.starts[s];if(!(c>0)){o=!1;continue}let l=e.L0[s];i.jump(l),i.to(0),i.step(c);let u=e.lines[s];if(i.idle){for(let e of u)a[e]=n;continue}o=!1;let d=1-i.value/l;if(d>=1)for(let e of u)a[e]=n;else if(d>0)for(let e of u)a[e]=t[e]+(n-t[e])*d}return{stretches:a,done:o}}function ta(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let a=t;if(!a)return;a.startedAt===null&&(a.startedAt=n);let o=n-a.startedAt,{stretches:s,done:c}=ea(a.plan,a.from,a.to,o,a.probe);c?r(a.from.length,a.to):(a.current=s,e.draw(s,Zi(s),!1),a.frame=requestAnimationFrame(i))};return{play(n){if(t?.to===n)return;let a=e.sections(),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=qi(e.accel()),u=Ji(e.decay()),d=Yi(e.snap()),f=$i(a,c,n,o,Xi(e.lag())),p=new Gi(l,u,d,{value:0}),m=t!==null;t={plan:f,from:c,to:n,probe:p,startedAt:null,frame:null,current:c},m||e.playing(!0),e.reducedMotion()||f.lines.length===0?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}function na(e,t,n,r){let i=new Float64Array(e.length);for(let a=0;a<e.length;a+=1)i[a]=e[a]===t?0:1e3*Math.abs(t-e[a])*n[a]/r;return i}function ra(e,t){let n=0,r=0;for(let t=0;t<e.length;t+=1)n=Math.max(n,e[t]),r+=e[t];return t?n:r}var ia=e=>Math.min(1,Math.max(0,e)),aa=(e,t,n)=>n>=1?t:n<=0?e:e+(t-e)*n;function oa(e,t,n,r,i,a,o=0,s=0){let c=Float64Array.from(t);if(i>=ra(r,a))return c.fill(n);let l=Math.max(0,i);if(a){for(let e=0;e<t.length;e+=1){let i=t[e];if(i===n)continue;let a=r[e];c[e]=aa(i,n,a>0?ia(l/a):1)}return c}let u=o>0;if(u&&s>0)return sa(c,e,t,n,r,l,o,s);let d=0,f=0,p=0;for(let i=0;i<e.length;i+=1){let a=e[i],s=t[a];if(s===n)continue;let m=r[a],h=m>0?ia((l-d)/m):+(l>=d),g=p===0||!u?h:Math.min(1,1-(1-o*f)*(1-h));if(g<=0)break;c[a]=aa(s,n,g),f=g,d+=m,p+=1}return c}function sa(e,t,n,r,i,a,o,s){let c=[];for(let e=0;e<t.length;e+=1)n[t[e]]!==r&&c.push(t[e]);let l=c.length,u=new Float64Array(l),d=new Float64Array(l),f=0;for(let e=0;e<l;e+=1)u[e]=f,d[e]=i[c[e]],f+=d[e];return zi(u,d,a,o,s,(t,i)=>{let a=c[t];e[a]=aa(n[a],r,i)}),e}function ca(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function la(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let a=t;if(!a)return;a.startedAt===null&&(a.startedAt=n);let o=n-a.startedAt;if(o>=a.total){r(a.from.length,a.to);return}let s=oa(a.order,a.from,a.to,a.durations,o,a.together,a.pull,a.delay);a.current=s,e.draw(s,ca(s),!1),a.frame=requestAnimationFrame(i)};return{play(n){if(t?.to===n)return;let a=Array.from(e.order()),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=n<ca(c)?a:a.reverse(),u=e.together(),d=u?0:e.pull?.()??0,f=u?0:e.pullDelay?.()??0,p=na(c,n,o,e.speed()),m=ra(p,u),h=t!==null;t={order:l,from:c,to:n,durations:p,together:u,pull:d,delay:f,total:m,startedAt:null,frame:null,current:c},h||e.playing(!0),e.reducedMotion()||!(Number.isFinite(m)&&m>0)?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}var ua=e=>Number.isFinite(e)&&e>0?e:$.stretchSmoothAccel,da=e=>e>0&&e<1?e:$.stretchSmoothDecay,fa=e=>Number.isFinite(e)&&e>0?e:$.stretchSmoothSnap;function pa(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function ma(e,t,n,r,i){let a=Float64Array.from(t),o=0;for(let s=0;s<e.length;s+=1){let c=e[s];if(i<=o)break;let l=r[c];a[c]=i>=o+l?n:t[c]+(n-t[c])*(i-o)/l,o+=l}return a}var ha=1024,ga=1e-13,_a=0;function va(e,t,n,r){let i=0;for(let a=0;a<e.length;a+=1){let o=e[a];i+=Math.abs(t[o]-n)*r[o]}return i}function ya(e,t,n,r,i,a,o,s){let c=ha,l=ra(r,!1),u=e=>e/c*l,d=a=>(_a+=1,va(e,oa(e,t,n,r,a,!1,o,s),n,i)),f=new Float64Array(1025).fill(NaN);f[0]=a,f[c]=0;let p=e=>{let t=f[e];return Number.isNaN(t)&&(t=d(u(e)),f[e]=t),t},m=ga*a,h=0;return{stretches(i){for(;h>0&&p(h)<=i;)--h;let a=h+1;if(!(p(a)<=i)&&a<c){let e=!Number.isNaN(f[h+1]),t=c;for(let n=1;;n=e?n*2:1){let e=Math.min(a+n,c);if(p(e)<=i||e===c){t=e;break}a=e}for(;t-a>1;){let e=a+Math.floor((t-a)/2);p(e)<=i?t=e:a=e}h=t-1}else a>=c&&(h=1023);let l=u(h),g=u(h+1),_=p(h)-i,v=p(h+1)-i,y;if(!(_>0))y=l;else if(!(v<0))y=g;else{let e=0,t=_,n=v,r=l,a=_,o=p(h+1)===0?l:g,s=p(h+1)===0?_:v,c=p(h+1)===0;for(let u=0;u<12;u+=1){let u=s===a?NaN:o-s*(o-r)/(s-a);if(u>l&&u<g||(u=c?l+(g-l)/2:(l*v-g*_)/(v-_)),u>l&&u<g||(u=l+(g-l)/2),u<=l||u>=g)break;let f=d(u),p=f-i;if(f!==0&&(r=o,a=s,o=u,s=p),p<0?(g=u,v=p,n=p,c=f===0,e===-1&&(_/=2),e=-1):(l=u,_=p,t=p,e===1&&(v/=2),e=1),Math.abs(p)<=m)break}if(Math.min(t,-n)<=m)y=t<-n?l:g;else{for(;;){let e=l+(g-l)/2;if(e<=l||e>=g)break;d(e)-i>0?l=e:g=e}y=g}}return oa(e,t,n,r,y,!1,o,s)}}}function ba(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let o=t;if(!o)return;if(o.warp){a(o,o.warp,n);return}if(o.last!==null&&(o.driver.step(n-o.last),o.driver.idle)){r(o.from.length,o.to);return}o.last=n;let s=ma(o.seq,o.from,o.to,o.ex,o.L0-o.driver.value);o.current=s,e.draw(s,pa(s),!1),o.frame=requestAnimationFrame(i)},a=(t,n,a)=>{n.startedAt===null&&(n.startedAt=a);let o=a-n.startedAt,s;if(o>0){let e=n.probe;if(e.jump(t.L0),e.to(0),e.step(o),e.idle){r(t.from.length,t.to);return}s=n.solver.stretches(e.value)}else s=Float64Array.from(t.from);t.current=s,e.draw(s,pa(s),!1),t.frame=requestAnimationFrame(i)};return{play(n){if(t?.to===n)return;let a=Array.from(e.order()),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=(n<pa(c)?a:a.reverse()).filter(e=>e>=0&&e<s&&c[e]!==n),u=new Float64Array(s),d=0;for(let e of l)u[e]=Math.abs(c[e]-n)*o[e],d+=u[e];let f=ua(e.accel()),p=da(e.decay()),m=fa(e.snap()),h=new Gi(f,p,m,{value:Number.isFinite(d)?d:0});h.to(0);let g=e.pull?.()??0,_=e.pullDelay?.()??0,v=(e.speed?.()??$.stretchSpeed)*_/1e3,y=null;if(g>0&&v!==1/0){let e=Float64Array.from(c);for(let t of l)u[t]>0||(e[t]=n);y={solver:ya(l,e,n,u,Float64Array.from(o),d,g,v>0?v:0),probe:new Gi(f,p,m,{value:Number.isFinite(d)?d:0}),startedAt:null}}let b=t!==null;t={seq:l,from:c,to:n,ex:u,L0:d,driver:h,last:null,frame:null,current:c,warp:y},b||e.playing(!0),e.reducedMotion()||!(Number.isFinite(d)&&d>0)?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}function xa(e,t){let n=Number.isFinite(t)&&t>0?t:1;return Number.isInteger(n)?Math.round(e):Math.round(e*n)/n}function Sa(e){let{zeroCenter:t,viewportWidth:n,viewportHeight:r,panX:i,panY:a,devicePixelRatio:o}=e,s=t!==void 0&&Number.isFinite(t.x)&&Number.isFinite(t.y),c=s?t.x:n/2,l=s?t.y:r/2,u=xa(n/2+i-c,o),d=xa(r/2+a-l,o);return{offsetX:u,offsetY:d,center:{x:u+c,y:d+l}}}function Ca(e){let t=new Uint32Array(e.length+1);for(let n=0;n<e.length;n+=1)t[n+1]=t[n]+e[n].center.length;let n=t[e.length],r=new Float64Array(n*3),i=new Float64Array(n*2),a=new Float64Array(n*2),o=new Float64Array(n);for(let n=0;n<e.length;n+=1){let s=e[n];for(let e=0;e<s.center.length;e+=1){let c=t[n]+e;r[c*3]=s.center[e].x,r[c*3+1]=s.center[e].y,r[c*3+2]=s.center[e].z,i[c*2]=s.shadow[e].x,i[c*2+1]=s.shadow[e].y,a[c*2]=s.normal[e].x,a[c*2+1]=s.normal[e].y,o[c]=s.lightSide[e]}}return{count:e.length,start:t,center:r,shadow:i,normal:a,lightSide:o}}var wa=Math.PI/4,Ta=.8,Ea=-Math.SQRT1_2,Da=-Math.SQRT1_2;function Oa(e){if(/^#[0-9a-f]{6}$/i.test(e))return[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16))}function ka(e,t){e.fillStyle=`#000000`,e.fillStyle=t.background;let n=String(e.fillStyle),r=Oa(n),i=/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(n),a=r??(i?[Number(i[1]),Number(i[2]),Number(i[3])]:[0,0,0]);return`rgb(${jt([a[0]/255,a[1]/255,a[2]/255,1],At(t)).slice(0,3).map(e=>Math.round(e*255)).join(`, `)})`}var Aa=256,ja=1.25;function Ma(e,t){if(t&&t.front===e)return t;let n=Oa(e)??[255,255,255],r=[];for(let e=0;e<Aa;e+=1){let t=e/255*ja,i=Math.min(255,Math.round(n[0]*t)),a=Math.min(255,Math.round(n[1]*t)),o=Math.min(255,Math.round(n[2]*t));r.push(`rgb(${i},${a},${o})`)}return{front:e,fills:r}}function Na(e,t,n,r,i){return e[r*3]+i*n*t[r*3]}function Pa(e,t,n,r,i){return e[r*3+1]+i*n*t[r*3+1]}function Fa(e,t,n,r,i,a){return Math.max(0,e[i*3+2]+a*n*t[i*3+2])/r}function Ia(e,t,n,r,i,a,o){return Na(e,t,n,a,o)-r*Fa(e,t,n,i,a,o)}function La(e,t,n,r,i,a,o){return Pa(e,t,n,a,o)-r*Fa(e,t,n,i,a,o)}function Ra(e,t,n,r,i){let a=t.band,o=t.bandNormal;if(!a||!o||!n.band)return;let s=t.center,c=Math.max(0,n.band.width)/2,l=n.light?.dir.x??Ea,u=n.light?.dir.y??Da,d=n.light?.elevation??wa,f=Math.tan(d),p=Math.cos(d),m=l*p,h=u*p,g=Math.sin(d),_=.9-.7*Ta,v=.9*Ta;e.globalAlpha=1,e.fillStyle=ka(e,n);for(let n=0;n<t.count;n+=1){let r=t.start[n],i=t.start[n+1];if(!(i-r<2)){e.beginPath();for(let t=r;t+1<i;t+=1)e.moveTo(Ia(s,a,c,l,f,t,1),La(s,a,c,u,f,t,1)),e.lineTo(Ia(s,a,c,l,f,t,-1),La(s,a,c,u,f,t,-1)),e.lineTo(Ia(s,a,c,l,f,t+1,-1),La(s,a,c,u,f,t+1,-1)),e.lineTo(Ia(s,a,c,l,f,t+1,1),La(s,a,c,u,f,t+1,1)),e.closePath();e.fill(`nonzero`)}}e.globalAlpha=1,e.lineWidth=.5;for(let n=0;n<t.count;n+=1){let l=t.start[n],u=t.start[n+1];for(let t=l;t+1<u;t+=1){let n=o[t*3]+o[(t+1)*3],l=o[t*3+1]+o[(t+1)*3+1],u=o[t*3+2]+o[(t+1)*3+2],d=Math.hypot(n,l,u)||1,f=u,p=f>=0?1/d:-1/d,y=_+v*Math.max(0,(n*m+l*h+u*g)*p),b=Math.min(255,Math.max(0,Math.round(y/ja*255))),x=(f>=0?r:i).fills[b];e.fillStyle=x,e.strokeStyle=x,e.beginPath(),e.moveTo(Na(s,a,c,t,1),Pa(s,a,c,t,1)),e.lineTo(Na(s,a,c,t,-1),Pa(s,a,c,t,-1)),e.lineTo(Na(s,a,c,t+1,-1),Pa(s,a,c,t+1,-1)),e.lineTo(Na(s,a,c,t+1,1),Pa(s,a,c,t+1,1)),e.closePath(),e.fill(),e.stroke()}}}function za(e,t){let n=e.getContext(`2d`);if(!n)throw Error(`Canvas 2D context is unavailable`);let r,i,a,o=t=>{let r=t.scale??1,i=Math.round(t.cssW*r*t.dpr),o=Math.round(t.cssH*r*t.dpr),s=t.cssW*r,c=t.cssH*r,l=t.dpr*r,u=n.getTransform();if(a&&a.bitmapW===i&&a.bitmapH===o&&a.cssW===s&&a.cssH===c&&a.transform===l&&e.width===i&&e.height===o&&e.style.width===a.styleW&&e.style.height===a.styleH&&u.a===a.matrix[0]&&u.b===a.matrix[1]&&u.c===a.matrix[2]&&u.d===a.matrix[3]&&u.e===a.matrix[4]&&u.f===a.matrix[5])return;e.width=i,e.height=o,e.style.width=`${s}px`,e.style.height=`${c}px`,n.setTransform(l,0,0,l,0,0);let d=n.getTransform();a={bitmapW:i,bitmapH:o,cssW:s,cssH:c,styleW:e.style.width,styleH:e.style.height,transform:l,matrix:[d.a,d.b,d.c,d.d,d.e,d.f]}},s=(t,a)=>{if(n.save(),n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.fillStyle=a.background,n.fillRect(0,0,e.width,e.height),n.restore(),n.lineCap=`round`,n.lineJoin=`round`,n.shadowBlur=0,a.band&&t.band&&t.bandNormal){r=Ma(a.band.front,r);let e=a.band.back??a.band.front;i=e===a.band.front?r:Ma(e,i),Ra(n,t,a,r,i)}else{n.globalAlpha=1,n.strokeStyle=ka(n,a),n.lineWidth=a.width;for(let e=0;e<t.count;e+=1){let r=t.start[e],i=t.start[e+1];if(!(i-r<2)){n.beginPath(),n.moveTo(t.shadow[r*2],t.shadow[r*2+1]);for(let e=r+1;e<i;e+=1)n.lineTo(t.shadow[e*2],t.shadow[e*2+1]);n.stroke()}}n.globalAlpha=1;for(let e=0;e<t.count;e+=1){let r=t.start[e],i=t.start[e+1];if(!(i-r<2))for(let e of a.layers){n.strokeStyle=e.color,n.lineWidth=a.width*e.widthRatio;let o=e.offsetRatio*a.width;n.beginPath();for(let e=r;e<i;e+=1){let i=o*t.lightSide[e],a=t.center[e*3]+i*t.normal[e*2],s=t.center[e*3+1]+i*t.normal[e*2+1];e===r?n.moveTo(a,s):n.lineTo(a,s)}n.stroke()}}}};return o(t),{draw(e,t){s(Ca(e),t)},drawTyped:s,resize:o}}var Ba=1e-6;function Va(e,t){let n=e*t;return n>0?n:0}function Ha(e,t,n){if(!(e>0))return 0;let r=Math.max(t,n),i=Math.ceil(3*e);return Number.isFinite(i)?Math.min(i,r):r}function Ua(e,t){return e===0||t===1/0?1:Math.exp(-(e*e)/(2*t*t))}function Wa(e){let t=Number.isFinite(e)?e:0;return{x:Math.cos(t),y:-Math.sin(t)}}function Ga(e){let t=Number.isFinite(e)?e:e>0?34e37:0,n=new Float32Array([t]);if(n[0]<t){let e=new Uint32Array(n.buffer);n[0]>0?e[0]+=1:n[0]<0?--e[0]:e[0]=1}return n[0]}var Ka=16384,qa=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Ja=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uMask;
out ivec2 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  o = texelFetch(uMask, p, 0).r > 0.5 ? ivec2(-1) : p;
}`,Ya=`#version 300 es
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
}`,Xa=`#version 300 es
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
}`,Za=`#version 300 es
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
}`,Qa=`#version 300 es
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
}`,$a=null;function eo(){return typeof document<`u`?document.createElement(`canvas`):typeof OffscreenCanvas<`u`?new OffscreenCanvas(1,1):null}function to(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function no(e,t,n){let r=to(e,e.FRAGMENT_SHADER,n);if(!r)return null;let i=e.createProgram();if(!i)return e.deleteShader(r),null;if(e.attachShader(i,t),e.attachShader(i,r),e.linkProgram(i),e.deleteShader(r),!e.getProgramParameter(i,e.LINK_STATUS))return e.deleteProgram(i),null;let a=new Map;return{program:i,loc:t=>(a.has(t)||a.set(t,e.getUniformLocation(i,t)),a.get(t)??null)}}function ro(e){e.getExtension(`WEBGL_lose_context`)?.loseContext()}function io(){let e=eo();if(!e)return`canvas が作れない`;let t=e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1});if(!t)return`WebGL2 の context が作れない`;if(!t.getExtension(`EXT_color_buffer_float`))return ro(t),`EXT_color_buffer_float が無い`;let n=to(t,t.VERTEX_SHADER,qa);if(!n)return ro(t),`向きの場の shader が作れない`;let r=[Ja,Ya,Xa,Za,Qa].map(e=>no(t,n,e));t.deleteShader(n);let i=t.createFramebuffer(),a=t.createVertexArray();if(r.some(e=>e===null)||!i||!a)return ro(t),`向きの場の shader が作れない`;let[o,s,c,l,u]=r,d={gl:t,lost:!1,seed:o,jfa:s,angle:c,blurH:l,blurV:u,framebuffer:i,vao:a};return e.addEventListener(`webglcontextlost`,()=>{d.lost=!0,$a===d&&($a=null)}),d}function ao(e,t,n,r,i,a,o){let s=e.createTexture();return s?(e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t,n,r,0,i,a,o),s):null}function oo(e,t){let{width:n,height:r}=e;if(n<=0||r<=0)return{ok:!0,field:{width:n,height:r,scale:e.scale,dir:new Float32Array,coherence:new Float32Array}};if(n>Ka||r>Ka)return{ok:!1,reason:`mask が大きすぎる(${n}×${r})`};try{if($a&&($a.lost||$a.gl.isContextLost())&&($a=null),!$a){let e=io();if(typeof e==`string`)return{ok:!1,reason:e};$a=e}let n=$a,r=so(n,e,t);return n.gl.isContextLost()?(n.lost=!0,$a===n&&($a=null),{ok:!1,reason:`向きの場の WebGL の context を失った`}):r}catch(e){return{ok:!1,reason:`向きの場の計算に失敗した: ${String(e)}`}}}function so(e,t,n){let{gl:r}=e,{width:i,height:a}=t,o=r.getParameter(r.MAX_TEXTURE_SIZE);if(i>o||a>o)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${o})を越える`};let s=Va(n.sigma,t.scale),c=Ha(s,i,a),l=new Float32Array(c+1);for(let e=0;e<=c;e+=1)l[e]=Ua(e,s);let u=[],d=e=>{if(!e)throw Error(`texture が作れない`);return u.push(e),e};r.pixelStorei(r.UNPACK_ALIGNMENT,1);try{let o=d(ao(r,r.R8,i,a,r.RED,r.UNSIGNED_BYTE,co(t))),s=d(ao(r,r.R32F,c+1,1,r.RED,r.FLOAT,l)),u=d(ao(r,r.RG16I,i,a,r.RG_INTEGER,r.SHORT,null)),f=d(ao(r,r.RG16I,i,a,r.RG_INTEGER,r.SHORT,null)),p=d(ao(r,r.RGBA32F,i,a,r.RGBA,r.FLOAT,null)),m=d(ao(r,r.RGBA32F,i,a,r.RGBA,r.FLOAT,null)),h=d(ao(r,r.RGBA32F,i,a,r.RGBA,r.FLOAT,null));r.bindFramebuffer(r.FRAMEBUFFER,e.framebuffer),r.bindVertexArray(e.vao),r.viewport(0,0,i,a),r.disable(r.BLEND),r.disable(r.DEPTH_TEST),r.disable(r.SCISSOR_TEST);let g=e=>{r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let t=r.checkFramebufferStatus(r.FRAMEBUFFER);return t===r.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${t.toString(16)})`},_=(e,t,n,i)=>{r.activeTexture(r.TEXTURE0+t),r.bindTexture(r.TEXTURE_2D,i),r.uniform1i(e.loc(n),t)},v=()=>r.drawArrays(r.TRIANGLES,0,3),y=g(u);if(y)return{ok:!1,reason:y};r.useProgram(e.seed.program),_(e.seed,0,`uMask`,o),v();let b=u,x=f,S=1;for(;S*2<Math.max(i,a);)S*=2;let C=[];for(let e=S;e>=1;e=Math.floor(e/2))C.push(e);C.push(1),r.useProgram(e.jfa.program),r.uniform2i(e.jfa.loc(`uSize`),i,a);for(let t of C){if(y=g(x),y)return{ok:!1,reason:y};_(e.jfa,0,`uSeed`,b),r.uniform1i(e.jfa.loc(`uStep`),t),v();let n=b;b=x,x=n}if(y=g(p),y||(r.useProgram(e.angle.program),_(e.angle,0,`uMask`,o),_(e.angle,1,`uSeed`,b),r.uniform2i(e.angle.loc(`uSize`),i,a),v(),y=g(m),y)||(r.useProgram(e.blurH.program),_(e.blurH,0,`uSrc`,p),_(e.blurH,1,`uWeights`,s),r.uniform1i(e.blurH.loc(`uRadius`),c),r.uniform2i(e.blurH.loc(`uSize`),i,a),v(),y=g(h),y))return{ok:!1,reason:y};let w=Wa(n.angle);r.useProgram(e.blurV.program),_(e.blurV,0,`uSrc`,m),_(e.blurV,1,`uWeights`,s),_(e.blurV,2,`uMask`,o),r.uniform1i(e.blurV.loc(`uRadius`),c),r.uniform2i(e.blurV.loc(`uSize`),i,a),r.uniform1f(e.blurV.loc(`uEpsilon`),Ga(n.epsilon)),r.uniform1f(e.blurV.loc(`uZero`),Ba),r.uniform2f(e.blurV.loc(`uFallback`),w.x,w.y),v();let T=new Float32Array(i*a*4);if(r.readPixels(0,0,i,a,r.RGBA,r.FLOAT,T),r.isContextLost())return{ok:!1,reason:`向きの場の WebGL の context を失った`};let E=r.getError();if(E!==r.NO_ERROR)return{ok:!1,reason:`向きの場の WebGL の誤り(0x${E.toString(16)})`};let D=i*a,O=new Float32Array(2*D),k=new Float32Array(D);for(let e=0;e<D;e+=1){let t=T[4*e],n=T[4*e+1],r=T[4*e+2];if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(r))return{ok:!1,reason:`向きの場に有限でない値がある`};O[2*e]=t,O[2*e+1]=n,k[e]=r}return{ok:!0,field:{width:i,height:a,scale:t.scale,dir:O,coherence:k}}}finally{if(!r.isContextLost()){r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindVertexArray(null);for(let e of u)r.deleteTexture(e)}}}function co(e){let t=new Uint8Array(e.width*e.height),{data:n}=e;for(let e=0;e<t.length;e+=1)t[e]=n[e]===0?0:255;return t}var lo=127;function uo(e){return{inside:()=>!1,bounds:{x:0,y:0,w:0,h:0},mask:{width:0,height:0,scale:e,data:new Uint8Array}}}function fo(e,t){let n=e.canvas.width,r=e.canvas.height;if(n===0||r===0)return uo(t);let i=e.getImageData(0,0,n,r).data,a=new Uint8Array(n*r),o=n,s=r,c=-1,l=-1;for(let e=0;e<r;e+=1)for(let t=0;t<n;t+=1)i[(e*n+t)*4+3]<=lo||(a[e*n+t]=1,o=Math.min(o,t),s=Math.min(s,e),c=Math.max(c,t),l=Math.max(l,e));let u=(e,a)=>{let o=Math.floor(e*t),s=Math.floor(a*t);return o<0||o>=n||s<0||s>=r?!1:i[(s*n+o)*4+3]>lo},d={width:n,height:r,scale:t,data:a};return c<o||l<s?{inside:u,bounds:{x:0,y:0,w:0,h:0},mask:d}:{inside:u,mask:d,bounds:{x:o/t,y:s/t,w:(c-o+1)/t,h:(l-s+1)/t}}}async function po(e,t,n){await document.fonts.load(t);let r=document.createElement(`canvas`),i=r.getContext(`2d`,{willReadFrequently:!0});if(!i)throw Error(`2D canvas context is unavailable`);i.font=t,i.textAlign=`left`,i.textBaseline=`alphabetic`;let a=i.measureText(e),o=a.actualBoundingBoxLeft,s=a.actualBoundingBoxAscent,c=o+a.actualBoundingBoxRight,l=s+a.actualBoundingBoxDescent;return c===0||l===0?uo(n):(r.width=Math.ceil(c*n),r.height=Math.ceil(l*n),i.font=t,i.textAlign=`left`,i.textBaseline=`alphabetic`,i.scale(n,n),i.fillText(e,o,s),fo(i,n))}function mo(e,t,n,r=`machine`){let i=e.length,a=()=>({order:Int32Array.from({length:i},(e,t)=>t),starts:Int32Array.from({length:i+1},(e,t)=>t)});if(i<=1||!Number.isFinite(t)||!Number.isFinite(n)||!(n>0))return a();let o=Math.sin(t),s=Math.cos(t),c=Math.cos(t),l=-Math.sin(t),u=new Float64Array(i),d=1/0;for(let t=0;t<i;t+=1){let{a:n}=e[t];u[t]=o*n.x+s*n.y,u[t]<d&&(d=u[t])}if(!Number.isFinite(d))return a();let f=new Float64Array(i),p=new Float64Array(i),m=new Map,h=new Int32Array(i);for(let t=0;t<i;t+=1){let{a:r,b:i}=e[t],a=c*r.x+l*r.y,o=c*i.x+l*i.y;f[t]=Math.min(a,o),p[t]=Math.max(a,o);let s=Math.round((u[t]-d)/n);h[t]=s;let g=m.get(s);g?g.push(t):m.set(s,[t])}let g=Int32Array.from({length:i},(e,t)=>t),_=e=>{for(;g[e]!==e;)g[e]=g[g[e]],e=g[e];return e},v=Array.from({length:i},()=>[]),y=Array.from({length:i},()=>[]);for(let[e,t]of m){let n=m.get(e+1);if(n){for(let e of t)for(let t of n)if(f[e]<p[t]&&f[t]<p[e]){v[e].push(t),y[t].push(e);let n=_(e),r=_(t);n!==r&&(g[n]=r)}}}let b=new Map,x=[];for(let t=0;t<i;t+=1){let n=_(t),r=b.get(n);r||(r={members:[],x0:1/0,x1:-1/0,y0:1/0},b.set(n,r),x.push(r));let{a:i,b:a}=e[t];r.members.push(t),r.x0=Math.min(r.x0,i.x,a.x),r.x1=Math.max(r.x1,i.x,a.x),r.y0=Math.min(r.y0,i.y,a.y)}let S=x.length,C=Int32Array.from({length:S},(e,t)=>t),w=e=>{for(;C[e]!==e;)C[e]=C[C[e]],e=C[e];return e};for(let e=0;e<S;e+=1)for(let t=e+1;t<S;t+=1){let n=x[e],r=x[t],[i,a]=n.x1-n.x0<=r.x1-r.x0?[n,r]:[r,n],o=(i.x0+i.x1)/2;if(o>=a.x0&&o<=a.x1){let n=w(e),r=w(t);n!==r&&(C[n]=r)}}let T=new Map;for(let e=0;e<S;e+=1){let t=w(e);T.set(t,Math.min(T.get(t)??1/0,x[e].x0))}let E=x.map((e,t)=>({c:e,p:t,g:w(t)}));E.sort((e,t)=>{if(e.g!==t.g){let n=T.get(e.g)-T.get(t.g);return n===0?e.g-t.g:n}return e.c.y0-t.c.y0||e.c.x0-t.c.x0||e.p-t.p});let D=go(i,v,y),O=new Int32Array(i),k=[0],A=0;for(let{c:e}of E)for(let t of _o(e.members,D,h,v,y))A=ho(t,r,O,A),k.push(A);return{order:O,starts:Int32Array.from(k)}}function ho(e,t,n,r){let i=e.length;if(t===`hand`){let t=Math.floor((i-1)/2);for(let i=t;i>=0;--i)n[r++]=e[i];for(let a=t+1;a<i;a+=1)n[r++]=e[a]}else for(let t of e)n[r++]=t;return r}function go(e,t,n){let r=new Int32Array(e).fill(-1),i=[],a=e=>n[e].length===1&&t[n[e][0]].length===1;for(let o=0;o<e;o+=1){if(r[o]>=0)continue;let e=o;for(;a(e);)e=n[e][0];let s=i.length,c=[],l=e;for(;r[l]=s,c.push(l),t[l].length===1;){let e=t[l][0];if(n[e].length!==1)break;l=e}i.push(c)}return{of:r,lines:i}}function _o(e,t,n,r,i){let a=[],o=new Set,s=[...new Set(e.map(e=>t.of[e]))],c=(e,n)=>i[e].some(e=>t.of[e]===n)||r[e].some(e=>t.of[e]===n),l=(e,n)=>{let r=t.lines[e];a.push(n===r[0]?r:[...r].reverse()),o.add(e)},u=e=>{let n=t.lines[e];return n.length===1?[n[0]]:[n[0],n[n.length-1]]},d=(e,t)=>{let r=e[0];for(let i of e){let e=Math.abs(n[i]-n[t]),a=Math.abs(n[r]-n[t]);(e<a||e===a&&i<r)&&(r=i)}return r},f=t.of[e[0]];for(l(f,e[0]);o.size<s.length;){let e=a[a.length-1],p=e[e.length-1],m=-1,h=-1;for(let e of t.lines[f])for(let n of[...i[e],...r[e]]){let e=t.of[n];if(e===f||o.has(e))continue;let r=d(u(e).filter(e=>c(e,f)),p);(m<0||r<h)&&(m=e,h=r)}if(m<0)for(let e of s){if(o.has(e))continue;let t=d(u(e),p);if(m<0){m=e,h=t;continue}let r=Math.abs(n[t]-n[p]),i=Math.abs(n[h]-n[p]);(r<i||r===i&&t<h)&&(m=e,h=t)}l(m,h),f=m}return a}var vo=1.5,yo=1-1e-9,bo=(e,t,n,r,i,a)=>(n-e)*(a-t)-(r-t)*(i-e);function xo(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?((e-n)*o+(t-r)*s)/c:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(n+l*o),t-(r+l*s))}function So(e,t){let n=(e,t)=>e.x===t.x&&e.y===t.y;if(n(e.a,t.a)||n(e.a,t.b)||n(e.b,t.a)||n(e.b,t.b))return!1;let r=bo(t.a.x,t.a.y,t.b.x,t.b.y,e.a.x,e.a.y),i=bo(t.a.x,t.a.y,t.b.x,t.b.y,e.b.x,e.b.y),a=bo(e.a.x,e.a.y,e.b.x,e.b.y,t.a.x,t.a.y),o=bo(e.a.x,e.a.y,e.b.x,e.b.y,t.b.x,t.b.y);if((r>0&&i<0||r<0&&i>0)&&(a>0&&o<0||a<0&&o>0))return!0;let s=1e-9,c=(e,t,n,r)=>Math.abs(r)<=s&&Math.min(t.x,n.x)-s<=e.x&&e.x<=Math.max(t.x,n.x)+s&&Math.min(t.y,n.y)-s<=e.y&&e.y<=Math.max(t.y,n.y)+s;return c(e.a,t.a,t.b,r)||c(e.b,t.a,t.b,i)||c(t.a,e.a,e.b,a)||c(t.b,e.a,e.b,o)}function Co(e,t){return So(e,t)?0:Math.min(xo(e.a.x,e.a.y,t.a.x,t.a.y,t.b.x,t.b.y),xo(e.b.x,e.b.y,t.a.x,t.a.y,t.b.x,t.b.y),xo(t.a.x,t.a.y,e.a.x,e.a.y,e.b.x,e.b.y),xo(t.b.x,t.b.y,e.a.x,e.a.y,e.b.x,e.b.y))}var wo=class{cell;gw;gh;cells;mark=[];stamp=0;constructor(e,t,n){this.cell=e,this.gw=t,this.gh=n,this.cells=Array.from({length:t*n},()=>[])}ix(e){let t=Math.floor(e/this.cell);return t<0?0:t>=this.gw?this.gw-1:t}iy(e){let t=Math.floor(e/this.cell);return t<0?0:t>=this.gh?this.gh-1:t}add(e,t,n,r,i){let a=this.ix(t),o=this.ix(r),s=this.iy(n),c=this.iy(i);for(let t=s;t<=c;t+=1)for(let n=a;n<=o;n+=1)this.cells[t*this.gw+n].push(e)}some(e,t,n,r,i){this.stamp+=1;let a=this.ix(e),o=this.ix(n),s=this.iy(t),c=this.iy(r);for(let e=s;e<=c;e+=1)for(let t=a;t<=o;t+=1)for(let n of this.cells[e*this.gw+t])if(this.mark[n]!==this.stamp&&(this.mark[n]=this.stamp,i(n)))return!0;return!1}};function To(e,t){let n=e.length,r=new Uint8Array(n);r[0]=1,r[n-1]=1;let i=[[0,n-1]];for(;i.length>0;){let[n,a]=i.pop(),o=-1,s=-1;for(let t=n+1;t<a;t+=1){let r=xo(e[t].x,e[t].y,e[n].x,e[n].y,e[a].x,e[a].y);r>s&&(s=r,o=t)}o>=0&&s>t&&(r[o]=1,i.push([o,a],[n,o]))}let a=[];for(let e=0;e<n;e+=1)r[e]&&a.push(e);return a}var Eo=()=>({stitches:[],order:new Int32Array,starts:Int32Array.of(0)});function Do(e,t,n){let{width:r,height:i,scale:a,data:o}=e,s=n.pitch;if(!(s>0)||!Number.isFinite(s)||!(r>0)||!(i>0)||!(a>0)||!Number.isFinite(a))return Eo();let c=n.strokes;if(c===void 0)return Oo(e,t,n,e=>o[e]===1,{x0:0,y0:0,x1:r-1,y1:i-1});let l=new Map;for(let e=0;e<i;e+=1)for(let t=0;t<r;t+=1){let n=e*r+t;if(o[n]!==1)continue;let i=c[n];if(!(i>=0))continue;let a=l.get(i);a===void 0?l.set(i,{x0:t,y0:e,x1:t,y1:e}):(t<a.x0&&(a.x0=t),t>a.x1&&(a.x1=t),a.y1=e)}if(l.size===0)return Eo();let u=[],d=[],f=[0];for(let r of[...l.keys()].sort((e,t)=>e-t)){let i=Oo(e,t,n,e=>o[e]===1&&c[e]===r,l.get(r)),a=u.length;for(let e of i.stitches)u.push(e);for(let e=0;e<i.order.length;e+=1)d.push(i.order[e]+a);for(let e=1;e<i.starts.length;e+=1)f.push(i.starts[e]+a)}return{stitches:u,order:Int32Array.from(d),starts:Int32Array.from(f)}}function Oo(e,t,n,r,i){let{width:a,height:o,scale:s}=e,c=n.pitch,l=n.style??`machine`,u=n.step>0&&Number.isFinite(n.step)?n.step:.5,d=n.tol>0?n.tol:0,f=n.stop*c>0?n.stop*c:0,p=n.turn,m=n.split>=0?n.split*c:n.split<0?0:1/0,h=Number.isFinite(n.angle)?{x:Math.cos(n.angle),y:-Math.sin(n.angle)}:{x:1,y:0},g=(e,t)=>{let n=Math.floor(e*s),i=Math.floor(t*s);return n>=0&&n<a&&i>=0&&i<o&&r(i*a+n)},_=(e,n)=>{let r=Math.floor(e*s),i=Math.floor(n*s);if(r>=0&&r<t.width&&i>=0&&i<t.height){let e=2*(i*t.width+r),n=t.dir[e],a=t.dir[e+1],o=Math.hypot(n,a);if(o>0&&Number.isFinite(o))return{x:n/o,y:a/o}}return h},v=(e,t)=>e.x*t.x+e.y*t.y<0?{x:-e.x,y:-e.y}:e,y=a/s,b=o/s,x=c,S=Math.max(1,Math.min(4096,Math.ceil(y/x)+1)),C=Math.max(1,Math.min(4096,Math.ceil(b/x)+1)),w=new wo(Math.max(x,y/S,b/C),S,C),T=[],E=[],D=e=>{let t=T.length;return T.push(e),E.push(-1),w.add(t,Math.min(e.a.x,e.b.x),Math.min(e.a.y,e.b.y),Math.max(e.a.x,e.b.x),Math.max(e.a.y,e.b.y)),t},O=(e,t,n)=>w.some(e-n,t-n,e+n,t+n,r=>{let{a:i,b:a}=T[r];return xo(e,t,i.x,i.y,a.x,a.y)<n}),k=(e,t)=>{let n=Math.hypot(t.x-e.x,t.y-e.y);if(!(n>0))return!1;let r=Math.ceil(n/u);for(let n=1;n<r;n+=1){let i=n/r;if(!g(e.x+(t.x-e.x)*i,e.y+(t.y-e.y)*i))return!1}let i={a:e,b:t},a=1e-9;return!w.some(Math.min(e.x,t.x)-a,Math.min(e.y,t.y)-a,Math.max(e.x,t.x)+a,Math.max(e.y,t.y)+a,e=>So(i,T[e]))},A=Math.ceil(4*(y+b)/u)+16,j=Math.PI/2*f+2*u,M=new wo(w.cell,S,C),N=[],P=[],F=[],ee=(e,t)=>{let n=P.length;P.push(e),F.push(t);let r=Math.min(S-1,Math.max(0,Math.floor(e.x/M.cell))),i=Math.min(C-1,Math.max(0,Math.floor(e.y/M.cell)));M.cells[i*S+r].push(n),N.push(i*S+r)},I=()=>{for(let e of N)M.cells[e].length=0;N.length=0,P.length=0,F.length=0},L=(e,t)=>M.some(e.x-f,e.y-f,e.x+f,e.y+f,n=>{if(Math.abs(F[n]-t)<=j)return!1;let r=P[n];return Math.hypot(r.x-e.x,r.y-e.y)<f}),R=(e,t,n)=>{let r={x:n*t.x,y:n*t.y},i=[],a=e,o=r;for(let e=0;e<A;e+=1){let t=v(_(a.x,a.y),o),s=a.x+.5*u*t.x,c=a.y+.5*u*t.y,l=v(_(s,c),t),m=Math.max(-1,Math.min(1,l.x*r.x+l.y*r.y));if(Math.acos(m)>p)break;let h={x:a.x+u*l.x,y:a.y+u*l.y};if(!g(h.x,h.y)){let e=0,t=1;for(let n=0;n<64&&(t-e)*u>d;n+=1){let n=(e+t)/2;g(a.x+u*l.x*n,a.y+u*l.y*n)?e=n:t=n}e>0&&i.push({x:a.x+u*l.x*e,y:a.y+u*l.y*e});break}let y=n*(e+1)*u;if(f>0&&(O(h.x,h.y,f)||L(h,y)))break;i.push(h),ee(h,y),a=h,o=l}return i},z=[],B=(e,t)=>{let n=T[e],r=vo*c;return w.some(Math.min(n.a.x,n.b.x)-r,Math.min(n.a.y,n.b.y)-r,Math.max(n.a.x,n.b.x)+r,Math.max(n.a.y,n.b.y)+r,i=>i!==e&&E[i]===t&&Co(n,T[i])<=r)},te=(e,t)=>{let n=z.length-1,r=e;t||n<0?n=-1:B(e[0],n)||(B(e[e.length-1],n)?r=[...e].reverse():n=-1),n<0&&(z.push([]),n=z.length-1);for(let e of r)E[e]=n,z[n].push(e)},ne=(e,t)=>{let r=_(e.x,e.y);ee(e,0);let i=R(e,r,1),a=R(e,r,-1);I();let o=[...a.reverse(),e,...i];if(o.length<2)return[];let s=o.length,c,l=k(o[0],o[s-1]);if(l)c=[[0,s-1]];else if(Number.isFinite(m)){let e=To(o,m);c=e.slice(1).map((t,n)=>[e[n],t])}else c=[];let u=[],d=[],f=t,p=()=>{d.length!==0&&(te(d,f),f=!1,d=[])};for(let[e,t]of c){let r=o[e],i=o[t];if(Math.hypot(i.x-r.x,i.y-r.y)<n.minLen||!(l||k(r,i))){p();continue}let a=D({a:r,b:i});u.push(a),d.push(a)}return p(),u};function*re(e,t,n){let r=(e.length-1)/2,i=[...e.keys()].sort((e,t)=>Math.abs(e-r)-Math.abs(t-r)||e-t);for(let r of i){let{a:i,b:a}=T[e[r]],o=Math.hypot(a.x-i.x,a.y-i.y),s=-(a.y-i.y)/o,l=(a.x-i.x)/o,d=n?s*n.x+l*n.y<0?-1:1:t;s*=d,l*=d;let f=Math.max(u,o/64),p=Math.floor(o/2/f);for(let e=0;e<=2*p;e+=1){let t=.5+(e%2==1?1:-1)*Math.ceil(e/2)*f/o,n={x:i.x+(a.x-i.x)*t,y:i.y+(a.y-i.y)*t};yield{c:{x:n.x+c*s,y:n.y+c*l},base:n}}}}let ie=e=>g(e.x,e.y)&&!O(e.x,e.y,c*yo),ae=(e,t,n)=>{let r=e,i=null,a=0,o=n;for(;;){let e=[],n=null;for(let{c:a,base:s}of re(r,t,i))if(ie(a)&&(e=ne(a,o),e.length>0)){n={x:a.x-s.x,y:a.y-s.y};break}if(e.length===0)return a;o=!1,a+=e.length,r=e,i=n}};for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*a+t))continue;let n={x:(t+.5)/s,y:(e+.5)/s};if(O(n.x,n.y,c*yo))continue;let i=ne(n,!0);i.length!==0&&ae(i,-1,ae(i,1,!1)>0)}let oe=new Int32Array(T.length),V=[0],se=0;for(let e of z)se=ho(e,l,oe,se),V.push(se);return{stitches:T,order:oe,starts:Int32Array.from(V)}}function ko(e,t,n,r,i,a,o){let s={x:e*n.x,y:e*n.y},c=-1/0,l=1/0;for(let[e,n,u,d]of[[s.x,t.x,r,a],[s.y,t.y,i,o]]){if(Math.abs(n)<1e-15){if(e<u||e>d)return;continue}let t=(u-e)/n,r=(d-e)/n;c=Math.max(c,Math.min(t,r)),l=Math.min(l,Math.max(t,r))}return l>c?{lo:c,hi:l}:void 0}function Ao(e,t){let{bounds:n}=e;if(!(n.w>0)||!(n.h>0))return[];let r=t.angle,i=t.pitch,a=t.phase,o=t.step>0?t.step:.5,s=Math.max(0,t.tol),c={x:Math.cos(r),y:-Math.sin(r)},l={x:Math.sin(r),y:Math.cos(r)},u=n.x,d=n.y,f=u+n.w,p=d+n.h;if(!(i>0)||!Number.isFinite(i))return[];let m=[l.x*u+l.y*d,l.x*f+l.y*d,l.x*u+l.y*p,l.x*f+l.y*p],h=Math.min(...m),g=Math.max(...m),_=Math.ceil((h-a)/i),v=Math.floor((g-a)/i),y=[],b=(e,t)=>({x:e*l.x+t*c.x,y:e*l.y+t*c.y});for(let n=_;n<=v;n++){let r=a+n*i,m=ko(r,c,l,u,d,f,p);if(!m)continue;let h=m.hi-m.lo,g=Math.max(1,Math.ceil(h/o)),_=h/g,v=[],x=m.lo,S=b(r,x),C=e.inside(S.x,S.y),w=C?m.lo:void 0;for(let t=1;t<=g;t++){let n=t===g?m.hi:m.lo+t*_,i=b(r,n),a=e.inside(i.x,i.y);if(a!==C){let t=x,i=n,o=C,c=s>0?2*s:2**-52*Math.max(1,Math.abs(t),Math.abs(i));for(;i-t>c;){let n=(t+i)/2;if(n===t||n===i)break;let a=b(r,n);e.inside(a.x,a.y)===o?t=n:i=n}let l=(t+i)/2;a?w=l:w!==void 0&&(l>w&&v.push({lo:w,hi:l}),w=void 0)}x=n,C=a}w!==void 0&&m.hi>w&&v.push({lo:w,hi:m.hi});let T=[];for(let e of v){let n=T[T.length-1];n&&e.lo-n.hi<t.mergeGap?n.hi=e.hi:T.push({...e})}for(let e of T)e.hi-e.lo<t.minLen||y.push({a:b(r,e.lo),b:b(r,e.hi)})}return y}var jo=2,Mo=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.sigma,t.sigma)&&Object.is(e.epsilon,t.epsilon)&&Object.is(e.stop,t.stop)&&Object.is(e.turn,t.turn)&&Object.is(e.split,t.split),No=(e,t)=>e.text===t.text&&e.font===t.font&&e.options.angle===t.options.angle&&e.options.pitch===t.options.pitch&&e.options.phase===t.options.phase&&e.options.step===t.options.step&&e.options.tol===t.options.tol&&e.options.mergeGap===t.options.mergeGap&&e.options.minLen===t.options.minLen&&Mo(e.flow,t.flow),Po=e=>({text:e.text,font:e.font,options:{angle:e.angle,pitch:e.pitch,phase:0,step:Math.min(e.step,1/jo),tol:.05,mergeGap:e.mergeGap,minLen:e.minLen},...e.stitchLayout===`flow`?{flow:{sigma:e.flowSigma,epsilon:e.flowCoherence,stop:e.flowStop,turn:e.flowTurn,split:e.flowSplit}}:{}}),Fo=e=>e.stitchStyle===`hand`?`hand`:`machine`,Io=e=>e.map(({a:e,b:t})=>({a:{...e},b:{...t}}));function Lo(e,t){return Ao(e,t).filter(({a:e,b:t})=>Math.hypot(t.x-e.x,t.y-e.y)>0)}function Ro(e,t,n,r,i){return Do(n,r,{angle:e.options.angle,pitch:e.options.pitch,step:e.options.step,tol:e.options.tol,minLen:e.options.minLen,stop:t.stop,turn:t.turn,split:t.split,style:i})}function zo(e,t,n,r){if(!r)return{ok:!1,reason:`向きの場を計算できない`};let i=e.mask;if(!i)return{ok:!1,reason:`字の mask が無い`};try{let e=r(i,{sigma:n.sigma,epsilon:n.epsilon,angle:t.options.angle});return e.ok?{ok:!0,mask:i,field:e.field}:{ok:!1,reason:e.reason}}catch(e){return{ok:!1,reason:`向きの場の計算に失敗した: ${String(e)}`}}}var Bo=e=>`向きの場を作れないので平行で敷いた(${e||`理由は不明`})`;function Vo(e,t,n){let r={stitches:Io(e.stitches),bounds:{...e.bounds}};if(e.fallback!==void 0&&(r.fallback=e.fallback),e.flow&&t.flow){let i=e.flow.sections[n];if(!i){let{order:r,starts:a}=Ro(t,t.flow,e.flow.mask,e.flow.field,n);i={order:r,starts:a},e.flow.sections[n]=i}r.flow={order:Int32Array.from(i.order),starts:Int32Array.from(i.starts)}}return r}function Ho(e,t){let n=0,r,i,a=[];return{get builds(){return n},async get(o){let s=Po(o),c=Fo(o);if(r=s,i&&No(i.key,s))return Vo(i.built,i.key,c);let l=a.find(e=>No(e.key,s));if(l)return Vo(await l.promise,l.key,c);n+=1;let u=(async()=>{let n=await e(s.text,s.font,jo),r={...n.bounds},i=s.flow;if(!i)return{stitches:Lo(n,s.options),bounds:r};let a=zo(n,s,i,t);if(!a.ok)return{stitches:Lo(n,s.options),bounds:r,fallback:Bo(a.reason)};let o=Ro(s,i,a.mask,a.field,c);return{stitches:o.stitches,bounds:r,flow:{mask:a.mask,field:a.field,sections:{[c]:{order:o.order,starts:o.starts}}}}})(),d={key:s,promise:u};a.push(d);try{let e=await u;return r&&No(r,s)&&(i={key:s,built:e}),Vo(e,s,c)}finally{let e=a.indexOf(d);e>=0&&a.splice(e,1)}}}}function Uo(e,t){let n=Math.min(1,Math.max(0,e));return(4*n*(1-n))**t}function Wo(e,t){let{H:n,p:r,n:i}=t;return Array.from({length:i},(t,a)=>{let o=a/(i-1);return{x:e.a.x+(e.b.x-e.a.x)*o,y:e.a.y+(e.b.y-e.a.y)*o,z:a===0||a===i-1?0:n*Uo(o,r)}})}function Go(e,t,n){return Math.min(t,n*e)}var Ko=new Float64Array([.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499]),qo=new Float64Array([.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096]),Jo=12,Yo=2e-14;function Xo(e,t,n,r){let i=0,a=0,o=1/n;for(let r=0;r<Ko.length;r++){let s=Ko[r],c=qo[r]*.5;for(let r=-1;r<=1;r+=2){let l=.5*(1+r*s),u=l**+o,d=.5*u,f=.5*o*u/l,p=4*d*(1-d),m=t*n*p**(n-1)*4*(1-2*d)*f,h=e*f,g=Math.hypot(h,m);i+=c*g,a+=c*(e*f*f/g)}}return r&&(r.quad+=16),[2*i,2*a]}function Zo(e,t,n){if(n===0)return e;let[r,i]=Xo(e,t.H,t.p,t.work),a=t.L0===void 0?r:t.L0,o=a*(1+n),s=Math.max(e+n*a/i,o-2*t.H);for(let n=0;n<Jo;n++){let[n,r]=Xo(s,t.H,t.p,t.work);t.work&&(t.work.newton+=1);let i=n-o;if(Math.abs(i)<=Yo*o)break;let a=s-i/r;s=Number.isFinite(a)&&a>=e?a:(s+e)*.5}return s}function Qo(e,t){let n=e-1;if(n<=1e-15)return Math.sqrt(Math.max(0,6*n));let r;if(e<1.5)r=Math.sqrt(6*n)*(1-3*n/20);else{let t=Math.log(2*e);r=t+Math.log(t)}for(let n=0;n<Jo;n++){let n=Math.sinh(r),i=n/r-e;if(Math.abs(i)<=Yo*e)break;let a=(r*Math.cosh(r)-n)/(r*r),o=r-i/a;r=Number.isFinite(o)&&o>0?o:r*.5,t&&(t.newton+=1)}return r}function $o(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=e.b.x-e.a.x,i=e.b.y-e.a.y,a=Math.hypot(r,i),o=Zo(a,t,n),s=t.n-1,c=Array(t.n),l=Math.abs(r),u=n===0||l===0?0:Math.sqrt(Math.max(0,o*o-i*i)),d=n===0||l===0?0:Qo(u/l,t.work);if(n===0||l!==0&&!(d>0)){for(let n=0;n<t.n;n++)if(n===0)c[n]={x:e.a.x,y:e.a.y,z:0};else if(n===s)c[n]={x:e.b.x,y:e.b.y,z:0};else{let a=n*2<=s?n/s:1-(s-n)/s;c[n]={x:e.a.x+r*a,y:e.a.y+i*a,z:t.H*Uo(a,t.p)}}return ts(e,c,t.tau)}if(l===0){let n=(o+i)/(2*o),r=e.a.y+(o+i)*.5;for(let i=0;i<t.n;i++)if(i===0)c[i]={x:e.a.x,y:e.a.y,z:0};else if(i===s)c[i]={x:e.b.x,y:e.b.y,z:0};else{let a=i*2<=s?i/s:1-(s-i)/s,l=a<=n?e.a.y+o*a:r-o*(a-n);c[i]={x:e.a.x,y:l,z:t.H*Uo(a,t.p)}}return ts(e,c,t.tau)}let f=Math.asinh(i/u)+d,p=Math.sinh(f),m=2*d*o/l,h=l/(2*d),g=Math.cosh(f);for(let n=0;n<t.n;n++)if(n===0)c[n]={x:e.a.x,y:e.a.y,z:0};else if(n===s)c[n]={x:e.b.x,y:e.b.y,z:0};else{let o=n*2<=s?n/s:1-(s-n)/s,l,u,_;if(d>6||Math.abs(i)>.49*a){u=o;let e=p-m*u;l=(f-Math.asinh(e))/(2*d),_=Math.hypot(1,e)}else{l=o;let e=f-2*d*l,t=Math.exp(e),n=1/t,r=(t-n)*.5;_=(t+n)*.5,u=(p-r)/m}c[n]={x:e.a.x+r*l,y:e.a.y+h*(g-_),z:t.H*Uo(u,t.p)}}return ts(e,c,t.tau)}function es(e,t,n,r,i,a,o){if(n===void 0||n>=0||n===0)return;let s=e.b.x-e.a.x,c=e.b.y-e.a.y,l=Math.hypot(s,c);if(!(l>0))return;let u=s/l,d=c/l,f=-d,p=u;p<0&&(f=-f,p=-p);let m=Math.PI/2;for(let n=1;n<t-1;n++){let t=(r(n)-e.a.x)*f+(i(n)-e.a.y)*p;t>0&&(m=Math.min(m,Math.atan2(a(n),t)))}let h=Math.min(-n,m);if(!(h>0))return;let g=Math.sin(h),_=Math.cos(h);for(let n=1;n<t-1;n++){let t=r(n),s=i(n),c=a(n),l=t-e.a.x,m=s-e.a.y,h=l*u+m*d,v=l*f+m*p,y=v*_+c*g,b=c*_-v*g;o(n,e.a.x+h*u+y*f,e.a.y+h*d+y*p,Math.max(0,b))}}function ts(e,t,n){return es(e,t.length,n,e=>t[e].x,e=>t[e].y,e=>t[e].z,(e,n,r,i)=>{t[e]={x:n,y:r,z:i}}),t}function ns(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=e.b.x-e.a.x,o=e.b.y-e.a.y,s=Math.hypot(a,o),c=Zo(s,t,i),l=t.n-1,u=(e,t,i,a)=>{let o=r+e*3;n[o]=t,n[o+1]=i,n[o+2]=a},d=()=>{es(e,t.n,t.tau,e=>n[r+e*3],e=>n[r+e*3+1],e=>n[r+e*3+2],u)},f=Math.abs(a),p=i===0||f===0?0:Math.sqrt(Math.max(0,c*c-o*o)),m=i===0||f===0?0:Qo(p/f,t.work);if(i===0||f!==0&&!(m>0)){for(let n=0;n<t.n;n++)if(n===0)u(n,e.a.x,e.a.y,0);else if(n===l)u(n,e.b.x,e.b.y,0);else{let r=n*2<=l?n/l:1-(l-n)/l;u(n,e.a.x+a*r,e.a.y+o*r,t.H*Uo(r,t.p))}d();return}if(f===0){let n=(c+o)/(2*c),r=e.a.y+(c+o)*.5;for(let i=0;i<t.n;i++)if(i===0)u(i,e.a.x,e.a.y,0);else if(i===l)u(i,e.b.x,e.b.y,0);else{let a=i*2<=l?i/l:1-(l-i)/l,o=a<=n?e.a.y+c*a:r-c*(a-n);u(i,e.a.x,o,t.H*Uo(a,t.p))}d();return}let h=Math.asinh(o/p)+m,g=Math.sinh(h),_=2*m*c/f,v=f/(2*m),y=Math.cosh(h);for(let n=0;n<t.n;n++)if(n===0)u(n,e.a.x,e.a.y,0);else if(n===l)u(n,e.b.x,e.b.y,0);else{let r=n*2<=l?n/l:1-(l-n)/l,i,c,d;if(m>6||Math.abs(o)>.49*s){c=r;let e=g-_*c;i=(h-Math.asinh(e))/(2*m),d=Math.hypot(1,e)}else{i=r;let e=h-2*m*i,t=Math.exp(e),n=1/t,a=(t-n)*.5;d=(t+n)*.5,c=(g-a)/_}u(n,e.a.x+a*i,e.a.y+v*(y-d),t.H*Uo(c,t.p))}d()}var rs=64,is=256,as=4,os=16,ss=Math.sin(Math.PI/18),cs=new Float64Array(rs),ls=new Float64Array(rs);function us(){let e=rs/2;for(let t=0;t<e;t++){let e=Math.cos(Math.PI*(t+.75)/64.5),n=0;for(;;){let t=1,r=e;for(let n=2;n<=rs;n++){let i=((2*n-1)*e*r-(n-1)*t)/n;t=r,r=i}n=rs*(e*r-t)/(e*e-1);let i=e-r/n;if(i===e||Math.abs(i-e)<=2e-16){e=i;break}e=i}let r=1/((1-e*e)*n*n);cs[t]=(1-e)*.5,cs[63-t]=(1+e)*.5,ls[t]=r,ls[63-t]=r}}us();function ds(e,t,n){let r=1,i=0,a=1/t;for(let n=0;n<rs;n++){let o=cs[n],s=.5*o**+a,c=4*s*(1-s),l=4*t*(1-2*s)*c**(t-1),u=.5*a*o**(a-1),d=Math.hypot(1,e*l),f=2*ls[n]*u;r+=f*(d-1),i+=f*(e*l*l/d)}return n&&(n.quad+=rs),[r,i]}var fs=new Map;function ps(e){let t=fs.get(e);if(t)return t;let n=new Float64Array(is),r=new Float64Array(is);for(let t=0;t<is;t++){let i=t/255;n[t]=as*i*i,r[t]=ds(n[t],e)[0]}let i={p:e,r:n,length:r};return fs.set(e,i),i}function ms(e,t){if(t>=e.length[255])return Math.max(e.r[255],t*.5);let n=0,r=255;for(;r-n>1;){let i=n+r>>>1;e.length[i]<t?n=i:r=i}let i=(t-e.length[n])/(e.length[r]-e.length[n]);return e.r[n]+(e.r[r]-e.r[n])*i}function hs(e,t,n,r){let i=e.b.x-e.a.x,a=e.b.y-e.a.y,o=Math.hypot(i,a);if(!(o>0))return t.H;let s=t.H/o,c=(t.L0===void 0?ds(s,r,t.work)[0]:t.L0/o)*(1+n),l=ms(ps(r),c),u=t.L0===void 0?1:2;for(let e=0;e<Math.min(u,os);e++){let[e,n]=ds(l,r,t.work);t.work&&(t.work.newton+=1);let i=l-(e-c)/n;if(!Number.isFinite(i)||i<s)break;l=i}return l*o}function gs(e,t,n){let r=t.eRef>0?Math.min(1,e/t.eRef):1,i=Math.min(1,Math.abs(n)/ss),a=Math.min(p,t.phiMax)*r*i,o=t.tau===void 0?0:t.tau;return o===0?Math.min(p,a):Math.min(p,Math.max(0,a+o))}function _s(e,t){let n=Number.isFinite(t.e)&&t.e>0?t.e:0,r=t.tau===void 0?0:t.tau;if(n===0&&r===0)return Wo(e,{H:t.H,p:t.p,n:t.n});let i=Number.isFinite(t.p)&&t.p>0?t.p:1,a=hs(e,t,n,i),o=e.b.x-e.a.x,s=e.b.y-e.a.y,c=Math.hypot(o,s);if(!(c>0))return Wo(e,{H:a,p:i,n:t.n});let l=o/c,u=-(s/c),d=l;d<0&&(u=-u,d=-d);let f=gs(n,t,d),p=Math.sin(f),m=Math.cos(f),h=t.n-1,g=Array(t.n);for(let n=0;n<t.n;n++)if(n===0)g[n]={x:e.a.x,y:e.a.y,z:0};else if(n===t.n-1)g[n]={x:e.b.x,y:e.b.y,z:0};else{let t=n/h,r=a*Uo(t,i),c=r*p;g[n]={x:e.a.x+o*t+u*c,y:e.a.y+s*t+d*c,z:r*m}}return g}function vs(e,t,n,r){let i=Number.isFinite(t.e)&&t.e>0?t.e:0,a=t.tau===void 0?0:t.tau,o=Number.isFinite(t.p)&&t.p>0?t.p:1,s=i===0&&a===0?t.H:hs(e,t,i,o),c=e.b.x-e.a.x,l=e.b.y-e.a.y,u=Math.hypot(c,l),d=0,f=0,p=0,m=1;if((i>0||a!==0)&&u>0){d=-(l/u),f=c/u,f<0&&(d=-d,f=-f);let e=gs(i,t,f);p=Math.sin(e),m=Math.cos(e)}let h=t.n-1;for(let i=0;i<t.n;i++){let a=r+i*3;if(i===0)n[a]=e.a.x,n[a+1]=e.a.y,n[a+2]=0;else if(i===t.n-1)n[a]=e.b.x,n[a+1]=e.b.y,n[a+2]=0;else{let t=i/h,r=s*Uo(t,o),u=r*p;n[a]=e.a.x+c*t+d*u,n[a+1]=e.a.y+l*t+f*u,n[a+2]=r*m}}}var ys={shape:N,shapeInto:P},bs=new Map([[`bezier`,ys],[`catenary`,{shape:$o,shapeInto:ns}],[`arch`,{shape:_s,shapeInto:vs}],[`wire`,{shape:Ge,shapeInto:Ke,boundInto:et}]]);function xs(e){return bs.get(e)??ys}function Ss(e){let t=Math.round(e.a.x*10),n=Math.round(e.a.y*10),r=Math.round(e.b.x*10),i=Math.round(e.b.y*10),a=Math.sin(t*12.9898+n*78.233+r*37.719+i*19.913)*43758.5453123;return 2*(a-Math.floor(a))-1}var Cs=1e-12;function ws(e,t,n,r,i,a){let o=r.b.x-r.a.x,s=r.b.y-r.a.y,c=Math.hypot(o,s),l=c>0?-s/c:0,u=c>0?o/c:1,d=l,f=u,p=0;for(let r=0;r<n;r+=1){let a=t+(r===0?0:r-1),o=t+(r===n-1?r:r+1),s=e[o*3]-e[a*3],c=e[o*3+1]-e[a*3+1],m=Math.hypot(s,c),h=d,g=f;m>Cs*Math.max(1,Math.abs(e[o*3+2]-e[a*3+2]))&&(h=-c/m,g=s/m,r>0&&h*d+g*f<0&&(h=-h,g=-g)),d=h,f=g,p+=h*l+g*u;let _=(t+r)*3;i[_]=h,i[_+1]=g,i[_+2]=0}let m=p<0?-1:1;for(let r=0;r<n;r+=1){let o=t+(r===0?0:r-1),s=t+(r===n-1?r:r+1),c=e[s*3]-e[o*3],l=e[s*3+1]-e[o*3+1],u=e[s*3+2]-e[o*3+2],d=(t+r)*3,f=m*i[d],p=m*i[d+1];i[d]=f,i[d+1]=p;let h=-u*p,g=u*f,_=c*p-l*f,v=Math.hypot(h,g,_);v>0?(h/=v,g/=v,_/=v):(h=0,g=0,_=1),a[d]=h,a[d+1]=g,a[d+2]=_}}var Ts=33,Es=Ho(po,oo),Ds=null,Os=0;function ks(e){return $}function As(e,t){let n=e.view?{...t,view:e.view}:t;if(!e.mesh)return n;let{cameraFov:r,threadWiden:i,threadMinRadius:a}=e.resolved;return{...n,mesh:{cameraFov:r,threadWiden:i,threadMinRadius:a}}}var js=new WeakMap;function Ms(e,t){let n=t/2,r={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0};for(let t of e)for(let e of[...t.center,...t.shadow])r.minX=Math.min(r.minX,e.x-n),r.minY=Math.min(r.minY,e.y-n),r.maxX=Math.max(r.maxX,e.x+n),r.maxY=Math.max(r.maxY,e.y+n);if(Number.isFinite(r.minX+r.minY+r.maxX+r.maxY))return{x:(r.minX+r.maxX)/2,y:(r.minY+r.maxY)/2}}var Ns;function Ps(e){Ns=e,window.__textweaving&&(window.__textweaving.setCamera=e)}var Fs=(e,t,n)=>({x:e.x+t,y:e.y+n});function Is(e){return Number.isFinite(e)&&e>0?Math.min(e,2):1}function Ls(e,t){return typeof e!=`number`||Number.isNaN(e)?0:Math.min(t,Math.max(0,e))}function Rs(e){return typeof e!=`number`||!Number.isFinite(e)||e<=0?1:Math.min(e,2)}function zs(e,t){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:t}function Bs(e,t,n){return typeof e!=`number`||!Number.isFinite(e)?n:Math.min(t,Math.max(0,e))}function Vs(e){return{smax:Bs(e.wireSmax,1,F),lref:zs(e.wireLref,80),alignScale:zs(e.alignScale,60)}}var Hs=/^#[0-9a-f]{6}$/i;function Us(e){return zs(e.bandWidth,$.bandWidth)}function Ws(e){return e.section===`band`}function Gs(e){return Ws(e)?0:e.width}function Ks(e){return Ws(e)?Us(e):e.width}function qs(e){return e.stretchMode!==`absolute`}function Js(e){return typeof e.stretchUnit==`number`&&Number.isFinite(e.stretchUnit)?e.stretchUnit:$.stretchUnit}function Ys(e,t,n,r){if(qs(r)||e===0)return e;let i=A(t,n),a=e*Js(r)/i;return Number.isFinite(a)&&a>0?a:0}function Xs(e,t,n){return Math.max(2,Ys(2,e,t,n))}function Zs(e){return Math.max(0,a(e.pitch,Gs(e),e.elevation,e.shadowRatio))}function Qs(e,t,n){if(t.heightMode!==`free`)return Go(e,n,t.k);let r=t.k*e;if(!Number.isFinite(r)||!(r>0))return 0;let i=t.heightMax;return typeof i!=`number`||Number.isNaN(i)?r:Math.max(0,Math.min(r,i))}function $s(e,t){let n=new Float64Array(e.length);if(!qs(t)){let e=Js(t);return n.fill(e>0?e:0)}let r=Zs(t);for(let i=0;i<e.length;i+=1){let a=e[i],o=Math.hypot(a.b.x-a.a.x,a.b.y-a.a.y);n[i]=A(a,Qs(o,t,r))}return n}function ec(e){let t=xs(e.model)===xs(`bezier`)?`bezier`:e.model,n=Number.isFinite(e.gravityAlpha)?e.gravityAlpha:$.gravityAlpha,r=Number.isFinite(e.gravityBeta)?e.gravityBeta:$.gravityBeta,i=2*Math.PI,a=Vs(e);return{...e,stretch:Ls(e.stretch,2),stretchMode:qs(e)?`ratio`:`absolute`,stretchUnit:Js(e),twist:Ls(e.twist,f),cameraTilt:Ls(e.cameraTilt,f),cameraTurn:Number.isFinite(e.cameraTurn)?e.cameraTurn:$.cameraTurn,cameraZoom:zs(e.cameraZoom,$.cameraZoom),cameraDragTilt:Number.isFinite(e.cameraDragTilt)?e.cameraDragTilt:$.cameraDragTilt,cameraDragTurn:Number.isFinite(e.cameraDragTurn)?e.cameraDragTurn:$.cameraDragTurn,cameraWheelZoom:Number.isFinite(e.cameraWheelZoom)?e.cameraWheelZoom:$.cameraWheelZoom,cameraPanX:Number.isFinite(e.cameraPanX)?e.cameraPanX:$.cameraPanX,cameraPanY:Number.isFinite(e.cameraPanY)?e.cameraPanY:$.cameraPanY,cameraFov:Number.isFinite(e.cameraFov)?e.cameraFov:$.cameraFov,threadWiden:Number.isFinite(e.threadWiden)?e.threadWiden:$.threadWiden,threadMinRadius:Number.isFinite(e.threadMinRadius)?e.threadMinRadius:$.threadMinRadius,gravityAlpha:(n%i+i)%i,gravityBeta:Math.min(Math.PI/2,Math.max(0,r)),align:Ls(e.align,1),phiMax:Ls(e.phiMax,p),phiRef:Rs(e.phiRef),model:t,lightAzimuth:Number.isFinite(e.lightAzimuth)?e.lightAzimuth:$.lightAzimuth,stretchDuration:zs(e.stretchDuration,$.stretchDuration),stretchTiming:e.stretchTiming===`duration`||e.stretchTiming===`smooth`||e.stretchTiming===`section`?e.stretchTiming:`speed`,stretchSpeed:zs(e.stretchSpeed,$.stretchSpeed),stretchSmoothAccel:Number.isFinite(e.stretchSmoothAccel)?e.stretchSmoothAccel:$.stretchSmoothAccel,stretchSmoothDecay:Number.isFinite(e.stretchSmoothDecay)?e.stretchSmoothDecay:$.stretchSmoothDecay,stretchSmoothSnap:Number.isFinite(e.stretchSmoothSnap)?e.stretchSmoothSnap:$.stretchSmoothSnap,stretchSectionLag:Number.isFinite(e.stretchSectionLag)?e.stretchSectionLag:$.stretchSectionLag,stretchOrder:e.stretchOrder===`together`?`together`:`sequence`,stretchLineDuration:zs(e.stretchLineDuration,$.stretchLineDuration),stitchStyle:e.stitchStyle===`hand`?`hand`:`machine`,stretchPull:Number.isFinite(e.stretchPull)?e.stretchPull:$.stretchPull,stretchPullDelay:Number.isFinite(e.stretchPullDelay)?e.stretchPullDelay:$.stretchPullDelay,wireSmax:a.smax,wireLref:a.lref,alignScale:a.alignScale,section:Ws(e)?`band`:`round`,bandWidth:Us(e),bandFront:Hs.test(e.bandFront)?e.bandFront:$.bandFront,bandBack:Hs.test(e.bandBack)?e.bandBack:$.bandBack,bandThickness:Number.isFinite(e.bandThickness)?e.bandThickness:$.bandThickness,material:e.material===`silk`||e.material===`rubber`||e.material===`glass`?e.material:`standard`,silkGloss:Number.isFinite(e.silkGloss)?e.silkGloss:$.silkGloss,silkSharpness:Number.isFinite(e.silkSharpness)?e.silkSharpness:$.silkSharpness,silkShift:Number.isFinite(e.silkShift)?e.silkShift:$.silkShift,silkStreak:Number.isFinite(e.silkStreak)?Math.max(0,e.silkStreak):$.silkStreak,silkDim:Number.isFinite(e.silkDim)?Math.min(1,Math.max(0,e.silkDim)):$.silkDim,rubberGloss:Number.isFinite(e.rubberGloss)?e.rubberGloss:$.rubberGloss,rubberSharpness:Number.isFinite(e.rubberSharpness)?e.rubberSharpness:$.rubberSharpness,rubberRim:Number.isFinite(e.rubberRim)?e.rubberRim:$.rubberRim,glassColor:Hs.test(e.glassColor)?e.glassColor:$.glassColor,glassTint:Number.isFinite(e.glassTint)?e.glassTint:$.glassTint,glassMode:e.glassMode===`scatter`?`scatter`:`absorb`,glassHaze:Number.isFinite(e.glassHaze)?Math.max(0,e.glassHaze):$.glassHaze,glassEdge:Number.isFinite(e.glassEdge)?e.glassEdge:$.glassEdge,glassMirror:Number.isFinite(e.glassMirror)?e.glassMirror:$.glassMirror,glassGloss:Number.isFinite(e.glassGloss)?e.glassGloss:$.glassGloss,glassSharpness:Number.isFinite(e.glassSharpness)?e.glassSharpness:$.glassSharpness,glassEta:Number.isFinite(e.glassEta)?e.glassEta:$.glassEta,glassDispersion:Number.isFinite(e.glassDispersion)?e.glassDispersion:$.glassDispersion,glassSecondGloss:Number.isFinite(e.glassSecondGloss)?e.glassSecondGloss:$.glassSecondGloss,glassSecondWidth:Number.isFinite(e.glassSecondWidth)?e.glassSecondWidth:$.glassSecondWidth,glassDispersionMode:e.glassDispersionMode===`shift`?`shift`:e.glassDispersionMode===`plate`?`plate`:`trt`,glassSecondShift:Number.isFinite(e.glassSecondShift)?e.glassSecondShift:$.glassSecondShift,glassShadowClear:Number.isFinite(e.glassShadowClear)?e.glassShadowClear:$.glassShadowClear,glassCausticGain:Number.isFinite(e.glassCausticGain)?e.glassCausticGain:$.glassCausticGain,glassCausticSamples:Number.isFinite(e.glassCausticSamples)?Math.max(1,Math.round(e.glassCausticSamples)):$.glassCausticSamples,glassCausticBend:Number.isFinite(e.glassCausticBend)?e.glassCausticBend:$.glassCausticBend,plyMode:e.plyMode===`normal`?`normal`:`shade`,plyProfile:e.plyProfile===`notch`||e.plyProfile===`scallop`?e.plyProfile:`wave`,plyGain:Number.isFinite(e.plyGain)?e.plyGain:$.plyGain,plyNotch:Number.isFinite(e.plyNotch)?e.plyNotch:$.plyNotch,light:{dir:s(e.lightAzimuth),elevation:e.elevation}}}function tc(e,t,n,r,i,a,o){let s={dir:n.light.dir,elevation:n.elevation},c=Zs(n),l=Ls(n.phiMax,p),u=Ls(n.twist,f),d=Ls(n.align,1),m=Vs(n),h=2*Math.PI,g={alpha:(n.gravityAlpha%h+h)%h,beta:Math.min(Math.PI/2,Math.max(0,n.gravityBeta))};for(let f=0;f<t.length;f+=1){let p=t[f],h=Ls(i===void 0?n.stretch:i[f],2);if(o){let e=f*4;if(o.valid[f]===1&&Object.is(o.e[f],h)&&Object.is(o.ends[e],p.a.x)&&Object.is(o.ends[e+1],p.a.y)&&Object.is(o.ends[e+2],p.b.x)&&Object.is(o.ends[e+3],p.b.y))continue;o.valid[f]=1,o.e[f]=h,o.ends[e]=p.a.x,o.ends[e+1]=p.a.y,o.ends[e+2]=p.b.x,o.ends[e+3]=p.b.y}let _=Math.hypot(p.b.x-p.a.x,p.b.y-p.a.y),v=e.start[f],y=Qs(_,n,c),b=Ys(h,p,y,n),x=qs(n)?void 0:Xs(p,y,n);r.shapeInto(p,{e:b,H:y,p:n.p,n:Ts,phiMax:l,eRef:Rs(n.phiRef),tau:a===void 0?u*Ss(p):a,twist:u,gravity:g,align:d,...m,...x===void 0?{}:{eMax:x}},e.center,v*3);let S=e.start[f+1]-v,C=Math.tan(s.elevation);for(let t=0;t<S;t+=1){let n=v+t,r=v+(t===0?0:t-1),i=v+(t===S-1?t:t+1),a=e.center[i*3]-e.center[r*3],o=e.center[i*3+1]-e.center[r*3+1],c=Math.hypot(a,o),l=-o/c,u=a/c;e.normal[n*2]=l,e.normal[n*2+1]=u;let d=e.center[n*3],f=e.center[n*3+1],p=e.center[n*3+2];if(p===0)e.shadow[n*2]=d,e.shadow[n*2+1]=f;else{let t=p/C;e.shadow[n*2]=d-s.dir.x*t,e.shadow[n*2+1]=f-s.dir.y*t}e.lightSide[n]=s.dir.x*l+s.dir.y*u}e.band&&e.bandNormal&&ws(e.center,v,S,p,e.band,e.bandNormal)}}function nc(e,t,n){let r=e.start[e.count];for(let i=0;i<r;i+=1)e.center[i*3]+=t,e.center[i*3+1]+=n,e.shadow[i*2]+=t,e.shadow[i*2+1]+=n}function rc(e){return[e.model,e.section,e.bandWidth,e.light.dir.x,e.light.dir.y,e.lightAzimuth,e.elevation,e.pitch,Gs(e),e.shadowRatio,e.k,e.heightMode,e.heightMax,e.p,e.phiMax,e.phiRef,e.twist,e.align,e.wireSmax,e.wireLref,e.alignScale,e.gravityAlpha,e.gravityBeta,e.stretchMode,e.stretchUnit]}function ic(e,t){if(!e||e.length!==t.length)return!1;for(let n=0;n<t.length;n+=1)if(!Object.is(e[n],t[n]))return!1;return!0}function ac(){let e,t,n,r,i=0,a=e=>{let t=e*Ts;return i+=5,{count:e,start:new Uint32Array(e+1),center:new Float64Array(t*3),shadow:new Float64Array(t*2),normal:new Float64Array(t*2),lightSide:new Float64Array(t)}};return{build(o,s,c){e&&t&&n&&e.count===o.length||(e=a(o.length),t=a(o.length),n={e:new Float64Array(o.length),ends:new Float64Array(o.length*4),valid:new Uint8Array(o.length)},r=void 0);let l=rc(s);ic(r,l)||n.valid.fill(0),r=l,Ws(s)?(e.band&&e.bandNormal&&e.band.length===e.center.length||(e.band=new Float64Array(e.center.length),e.bandNormal=new Float64Array(e.center.length),i+=2,n.valid.fill(0)),t.band&&t.bandNormal&&t.band.length===t.center.length||(t.band=new Float64Array(t.center.length),t.bandNormal=new Float64Array(t.center.length),i+=2)):(e.band=void 0,e.bandNormal=void 0,t.band=void 0,t.bandNormal=void 0);for(let t=0;t<=o.length;t+=1)e.start[t]=t*Ts;return tc(e,o,s,xs(s.model),c,void 0,n),t.start.set(e.start),t.center.set(e.center),t.shadow.set(e.shadow),t.normal.set(e.normal),t.lightSide.set(e.lightSide),t.band&&t.bandNormal&&e.band&&e.bandNormal&&(t.band.set(e.band),t.bandNormal.set(e.bandNormal)),t},get allocations(){return i}}}function oc(e){let t=[];for(let n=0;n<e.count;n+=1){let r=[],i=[],a=[],o=[];for(let t=e.start[n];t<e.start[n+1];t+=1)r.push({x:e.center[t*3],y:e.center[t*3+1],z:e.center[t*3+2]}),i.push({x:e.shadow[t*2],y:e.shadow[t*2+1]}),a.push({x:e.normal[t*2],y:e.normal[t*2+1]}),o.push(e.lightSide[t]);t.push({center:r,shadow:i,normal:a,lightSide:o})}return t}function sc(e,t,n,r,i){let a=e.length*Ts,o={count:e.length,start:new Uint32Array(e.length+1),center:new Float64Array(a*3),shadow:new Float64Array(a*2),normal:new Float64Array(a*2),lightSide:new Float64Array(a)};for(let t=0;t<=e.length;t+=1)o.start[t]=t*Ts;return tc(o,e,t,n,r,i),oc(o)}async function cc(e,t,n){if(typeof document>`u`||typeof window>`u`)throw Error(`drawTextWeaving requires a browser DOM`);let r=t??document.querySelector(`canvas`);if(!r)throw Error(`The page needs a canvas element`);let i=ec(e),{light:a,...o}=i,{stitches:s,bounds:c,flow:l,fallback:d}=await Es.get(i),f=l;if(!f){Ds?.builds!==Es.builds&&(Ds={builds:Es.builds,orders:{}});let e=i.stitchStyle===`hand`?`hand`:`machine`;f=Ds.orders[e],f||(f=mo(s,i.angle,i.pitch,e),Ds.orders[e]=f,Os+=1)}let p=f.order,m=js.get(r),h=m?.itemsStage??ac(),g=n!==void 0&&n.length===s.length?Float64Array.from(n,e=>Ls(e,2)):void 0,_=h.build(s,i,g),v=sc(s,i,xs(i.model),s.map(()=>0),0),y=Is(window.devicePixelRatio),b=window.innerWidth,x=window.innerHeight,S={cssW:b,cssH:x,dpr:y,scale:1},C=i.cameraTilt,w=i.cameraTurn,T=i.cameraZoom,E=m;if(!E){let e,t=!0,n=!1;try{e=ki(r,S),n=!0}catch{e=za(r,S),t=!1}E={renderer:e,webgl:t,viewportWidth:b,viewportHeight:x,dpr:y,rendererBuilds:1,itemsStage:h,localStitches:s,resolved:i,typedItems:_,offsetX:0,offsetY:0,...n?{mesh:!0}:{}},js.set(r,E)}let D=E.webgl?C:0,O=E.webgl?w:0,k=E.webgl?T:1,A=D!==0||O!==0||k!==1,j=E.mesh!==void 0;E.renderer.resize(S),m&&(E.viewportWidth=b,E.viewportHeight=x,E.dpr=y);let{offsetX:M,offsetY:N,center:P}=Sa({zeroCenter:Ms(v,Ks(i)),viewportWidth:b,viewportHeight:x,panX:i.cameraPanX,panY:i.cameraPanY,devicePixelRatio:window.devicePixelRatio}),F=A||j?{tilt:D,turn:O,zoom:k,center:P}:void 0,ee={x:c.x+M,y:c.y+N,w:c.w,h:c.h},I=s.map(({a:e,b:t})=>({a:Fs(e,M,N),b:Fs(t,M,N)}));nc(_,M,N);let L=oc(_);r.style.position=`fixed`,r.style.left=`0px`,r.style.top=`0px`,r.style.transform=`none`;let R={bounds:ee,offsetX:M,offsetY:N,params:o,stitches:I,items:L,display:{scale:1,dpr:y,cssW:b,cssH:x},view:{tilt:D,turn:O,zoom:k,center:P},stitchBuilds:Es.builds,stitchOrder:p,stitchSectionStarts:f.starts,stitchOrderBuilds:Os,stitchLayout:l?`flow`:`flat`,stitchLayoutNote:d??null,rendererBuilds:E.rendererBuilds,animFrames:window.__textweaving?.animFrames??0,playing:window.__textweaving?.playing??!1,typedAllocations:h.allocations,wireClamps:q().clamps,wireUnconverged:q().unconverged,peek:()=>oc(_),stretches:()=>pc(E),...Ns?{setCamera:Ns}:{}};return E.stretches=g,E.localStitches=s,E.resolved=i,E.typedItems=_,E.offsetX=M,E.offsetY=N,E.view=F,E.snapshot=R,E.renderer.drawTyped(_,As(E,u(i))),window.__textweaving=R,R}function lc(e){let t=e??document.querySelector(`canvas`);if(t)return js.get(t)?.webgl}function uc(e){let t=e??document.querySelector(`canvas`);return t?js.get(t)?.snapshot?.stitchLayoutNote??null:null}function dc(e){let t=e??document.querySelector(`canvas`);return t?js.get(t)?.renderer.materialNote?.()??null:null}function fc(e,t){let n=t??document.querySelector(`canvas`);if(!n)return;let r=js.get(n);r?.snapshot&&(r.snapshot.playing=e)}function pc(e){return e.stretches?Array.from(e.stretches):e.localStitches.map(()=>e.resolved.stretch)}function mc(e,t,n,r){let i=n??document.querySelector(`canvas`);if(!i)return;let a=js.get(i);if(!a?.snapshot)return;a.resolved={...a.resolved,stretch:Ls(e,2)},a.stretches=!t&&r!==void 0&&r.length===a.localStitches.length?Float64Array.from(r,e=>Ls(e,2)):void 0,a.typedItems=a.itemsStage.build(a.localStitches,a.resolved,a.stretches),nc(a.typedItems,a.offsetX,a.offsetY),a.renderer.drawTyped(a.typedItems,As(a,u(a.resolved)));let o=a.snapshot;return o.params.stretch=a.resolved.stretch,o.animFrames+=1,o.playing=!t,o.typedAllocations=a.itemsStage.allocations,o.peek=()=>oc(a.typedItems),t&&(o.items=oc(a.typedItems)),o}var hc=`text.font.background.pitch.width.angle.stitchLayout.flowSigma.flowCoherence.flowStop.flowTurn.flowSplit.threadColor.model.stretch.stretchMode.stretchUnit.stretchTiming.stretchSpeed.stretchSmoothAccel.stretchSmoothDecay.stretchSmoothSnap.stretchSectionLag.stretchDuration.stretchOrder.stretchLineDuration.stitchStyle.stretchPull.stretchPullDelay.twist.align.p.phiMax.phiRef.gravityBeta.gravityAlpha.wireSmax.wireLref.lightAzimuth.elevation.shadowStrength.lightSize.heightMode.shadowRatio.k.heightMax.shade.ply.plyPitch.plySlope.shininess.plyContrast.plyMode.plyProfile.plyGain.plyNotch.step.mergeGap.minLen.alignScale.section.bandWidth.bandFront.bandBack.bandThickness.material.silkGloss.silkSharpness.silkShift.silkStreak.silkDim.rubberGloss.rubberSharpness.rubberRim.glassColor.glassTint.glassMode.glassHaze.glassEdge.glassMirror.glassGloss.glassSharpness.glassEta.glassDispersionMode.glassDispersion.glassSecondGloss.glassSecondWidth.glassSecondShift.glassShadowClear.glassCausticGain.glassCausticSamples.glassCausticBend.cameraDragTilt.cameraDragTurn.cameraWheelZoom.cameraFov.threadWiden.threadMinRadius`.split(`.`),gc=[[`bezier`,`ベジェ`],[`catenary`,`懸垂線`],[`arch`,`倒れるアーチ`],[`wire`,`張り`]],_c=[[`together`,`同時`],[`sequence`,`順番`]],vc=[[`absolute`,`絶対値`],[`ratio`,`割合`]],yc=[[`speed`,`同じ速さ`],[`duration`,`一定の時間`],[`smooth`,`なめらか`],[`section`,`区画の時差`]],bc=[[`machine`,`機械`],[`hand`,`手`]],xc=[[`flat`,`平行`],[`flow`,`流れ`]],Sc=[[`gap`,`隙間`],[`free`,`自由`]],Cc=[[`round`,`丸い線`],[`band`,`帯`]],wc=[[`standard`,`標準`],[`silk`,`シルク・サテン`],[`rubber`,`ゴム`],[`glass`,`ガラス`]],Tc=[[`shade`,`明るさの縞`],[`normal`,`法線の揺らぎ`]],Ec=[[`trt`,`跳ね返りの屈折`],[`shift`,`照りのずらし`],[`plate`,`平行な板`]],Dc=[[`absorb`,`吸収`],[`scatter`,`散乱`]],Oc=[[`wave`,`なだらか`],[`notch`,`切れ込み`],[`scallop`,`丸い膨らみ`]],kc=new Set([`gravityBeta`,`angle`,`lightAzimuth`,`elevation`,`phiMax`,`gravityAlpha`,`twist`,`cameraDragTilt`,`cameraDragTurn`,`lightSize`]),Ac=e=>Number.isFinite(e)&&e>0;function jc(e){let t=xs(e.model);return gc.find(([e])=>xs(e)===t)?.[0]??`bezier`}var Mc=({params:e})=>jc(e)===`wire`&&Ac(e.stretch)?null:`形を張りにして伸びを 0 より大きくすると効く`,Nc=e=>Mc(e)??(Ac(e.params.twist)||Ac(e.params.gravityBeta)?null:`輪の傾きか重力の向きを 0 より大きくすると効く`),Pc=e=>Mc(e)??(e.params.gravityBeta<Math.PI/2-1e-9?null:`重力の向きを 90° より小さくすると効く`),Fc=({webgl:e})=>e===!1?`WebGL で描くときだけ効く`:null,Ic=e=>e.section===`band`,Lc=e=>e.material===`silk`,Rc=e=>e.material===`rubber`,zc=e=>e.material===`glass`,Bc=e=>Lc(e)?`silk`:Rc(e)?`rubber`:zc(e)?`glass`:`standard`,Vc=e=>e.glassDispersionMode===`shift`?`shift`:e.glassDispersionMode===`plate`?`plate`:`trt`,Hc=e=>e.glassMode===`scatter`?`scatter`:`absorb`,Uc=e=>e.stitchLayout===`flow`?`flow`:`flat`,Wc=({params:e})=>Uc(e)===`flow`?null:`縫い目の敷き方を流れにすると効く`,Gc=e=>e.heightMode===`free`?`free`:`gap`,Kc=e=>e.stretchOrder!==`together`,qc=e=>Number.isFinite(e.stretchPull)?e.stretchPull:$.stretchPull,Jc=e=>Number.isFinite(e.stretchPullDelay)?e.stretchPullDelay:$.stretchPullDelay,Yc=e=>e.stretchMode!==`absolute`,Xc=e=>e.stretchTiming===`duration`||e.stretchTiming===`smooth`||e.stretchTiming===`section`?e.stretchTiming:`speed`,Zc=e=>Xc(e)===`speed`,Qc=e=>Xc(e)===`smooth`,$c=`時間の決め方をなめらか以外にすると効く`,el=e=>Xc(e)===`section`,tl=`時間の決め方を区画の時差以外にすると効く`,nl=({params:e})=>Qc(e)||el(e)?null:`時間の決め方をなめらかか区画の時差にすると効く`,rl={width:`round`,threadColor:`round`,ply:`round`,plyPitch:`round`,plySlope:`round`,plyContrast:`round`,plyMode:`round`,plyProfile:`round`,plyGain:`round`,plyNotch:`round`,bandWidth:`band`,bandFront:`band`,bandBack:`band`},il=(e,t)=>{let n=rl[e];return n===void 0||n===(Ic(t)?`band`:`round`)},al=e=>Fc(e)??(Ac(e.params.ply)?null:`撚りの濃さを 0 より大きくすると効く`),ol=e=>al(e)??(e.params.plyMode===`normal`?null:`撚りの表し方を法線の揺らぎにすると効く`),sl=e=>ol(e)??(e.params.plyProfile===`notch`?null:`溝の形を切れ込みにすると効く`),cl=e=>Fc(e)??(Rc(e.params)?null:`素材をゴムにすると効く`),ll=e=>Fc(e)??(zc(e.params)?null:`素材をガラスにすると効く`),ul=e=>ll(e)??(Vc(e.params)===`shift`?null:`分光の作り方を照りのずらしにすると効く`),dl=e=>ll(e)??(Ic(e.params)?null:`帯のガラスでだけ効く`),fl=e=>dl(e)??(Hc(e.params)===`scatter`?null:`ガラスの方式を散乱にすると効く`),pl=e=>e.webgl!==!1&&zc(e.params)&&Ic(e.params)?`ガラスでは効かない(ガラスの色が効く)`:null,ml=e=>ll(e)??(Ic(e.params)?`丸い線のガラスの影でだけ効く`:null),hl=e=>Fc(e)??(Ic(e.params)?null:`帯のときだけ効く`),gl=e=>Fc(e)??(Lc(e.params)?null:`素材をシルク・サテンにすると効く`),_l=Fc,vl=2*Math.PI,yl=5,bl=1e3,xl=e=>Math.min(Math.PI/2,Math.max(0,e)),Sl=e=>{let t=(e%vl+vl)%vl;return t<vl?t:0},Cl={gravityBeta:Mc,twist:({params:e})=>jc(e)!==`wire`||Ac(e.stretch)?null:`伸びを 0 より大きくすると効く`,align:Nc,gravityAlpha:Pc,wireSmax:Mc,wireLref:Mc,alignScale:e=>Nc(e)??(Ac(e.params.align)?null:`向きの揃いを 0 より大きくすると効く`),phiMax:({params:e})=>{let t=jc(e);return t!==`bezier`&&t!==`arch`?`形をベジェか倒れるアーチにすると効く`:Ac(e.stretch)?null:`伸びを 0 より大きくすると効く`},p:({params:e})=>{let t=jc(e);return t===`catenary`||t===`arch`?null:`形を懸垂線か倒れるアーチにすると効く`},ply:Fc,lightSize:Fc,plyPitch:al,plySlope:al,plyContrast:al,plyMode:al,plyProfile:ol,plyGain:ol,plyNotch:sl,shininess:e=>Fc(e)??`標準の素材には照りが無いので効かない(シルク・ゴムは素材の鋭さのつまみが効く)`,material:Fc,heightMax:({params:e})=>Gc(e)===`free`?null:`高さの決め方を自由にすると効く`,flowSigma:Wc,flowCoherence:Wc,flowStop:Wc,flowTurn:Wc,flowSplit:Wc,mergeGap:({params:e})=>Uc(e)===`flat`?null:`縫い目の敷き方を平行にすると効く`,shadowRatio:({params:e})=>Gc(e)===`gap`?null:`高さの決め方を隙間にすると効く`,silkGloss:gl,silkSharpness:gl,silkShift:gl,silkStreak:gl,silkDim:gl,rubberGloss:cl,rubberSharpness:cl,rubberRim:cl,glassColor:dl,bandFront:pl,bandBack:pl,glassTint:ll,glassMode:dl,glassHaze:fl,glassEdge:ll,glassMirror:ll,glassGloss:ll,glassSharpness:ll,glassEta:ll,glassDispersion:ll,glassSecondGloss:ll,glassSecondWidth:ll,glassDispersionMode:ll,glassSecondShift:ul,glassShadowClear:ll,glassCausticGain:ml,glassCausticSamples:ml,glassCausticBend:ml,bandThickness:hl,cameraDragTilt:_l,cameraDragTurn:_l,cameraWheelZoom:_l,cameraFov:Fc,threadWiden:Fc,threadMinRadius:Fc,stretchDuration:({params:e})=>el(e)?tl:Xc(e)===`duration`?Kc(e)?`伸びの順を同時にすると効く`:null:`時間の決め方を一定の時間にすると効く`,stretchLineDuration:({params:e})=>el(e)?tl:Xc(e)===`duration`?Kc(e)?null:`伸びの順を順番にすると効く`:`時間の決め方を一定の時間にすると効く`,stretchSpeed:({params:e})=>el(e)?tl:Zc(e)?null:Qc(e)?qc(e)>0?Jc(e)>0?null:`引かれの遅れを 0 より大きくすると効く`:`引かれの強さを 0 より大きくすると効く`:`時間の決め方を同じ速さにすると効く`,stitchStyle:({params:e})=>el(e)?tl:Qc(e)||Kc(e)?null:`伸びの順を順番にすると効く`,stretchOrder:({params:e})=>el(e)?tl:Qc(e)?$c:null,stretchPull:({params:e})=>el(e)?tl:Qc(e)||Kc(e)?null:`伸びの順を順番にするか、時間の決め方をなめらかにすると効く`,stretchPullDelay:({params:e})=>el(e)?tl:!Qc(e)&&!Kc(e)?`伸びの順を順番にすると効く`:qc(e)>0?null:`引かれの強さを 0 より大きくすると効く`,stretchSmoothAccel:nl,stretchSmoothDecay:nl,stretchSmoothSnap:nl,stretchSectionLag:({params:e})=>el(e)?null:`時間の決め方を区画の時差にすると効く`,stretchUnit:({params:e})=>Yc(e)?`伸びの測り方を絶対値にすると効く`:null},wl={shade:e=>e.webgl!==!1&&zc(e.params)?`ガラスの糸の陰影には効かない(影には効く)`:null,material:e=>Lc(e.params)||Rc(e.params)||zc(e.params)?e.materialNote??null:null,stitchLayout:e=>Uc(e.params)===`flow`?e.stitchLayoutNote??null:null,glassDispersionMode:e=>e.webgl!==!1&&zc(e.params)&&!Ic(e.params)&&Vc(e.params)===`plate`?`平行な板は帯のときだけ。丸い線では跳ね返りの屈折(trt)と同じに描く`:null,stretchSpeed:e=>Qc(e.params)?`なめらかでは全体の時間に効かず、重なりの具合に効く(伸びの速さ × 遅れ)`:null};function Tl(e,t){return kc.has(e)?String(Math.round(t*180/Math.PI*1e9)/1e9):String(t)}function El(e,t){if(typeof $[e]!=`number`)return t;if(t.trim()===``)return;let n=Number(t),i=kc.has(e)?n*Math.PI/180:n;return r(e,i)?i:void 0}function Dl(e){let t=e.trim(),n=/e-(\d+)$/i.exec(t);if(n)return Number(n[1]);let r=t.indexOf(`.`);return r<0?0:t.length-r-1}function Ol(e,t=e.value){return Number(t).toFixed(Dl(e.step))}function kl(e,t){let n=Math.max(Ol(e,e.min).length,Ol(e,e.max).length);t.style.setProperty(`--output-characters`,String(n))}function Al(e,t,n=e.value){t&&(t.textContent=Ol(e,n))}function jl(){return i(``,ks(window.location.search))}function Ml(e){return e.trim()?`${e} を糸で刺繍した図`:`糸で刺繍した図(空)`}function Nl(e){document.documentElement.style.backgroundColor=e,document.body.style.backgroundColor=`transparent`}function Pl(e,t){let n=null,r=!1,i=()=>{n&&=(typeof n.removeEventListener==`function`?n.removeEventListener(`change`,o):n.removeListener(o),null)},a=()=>{n=e.matchMedia(`(resolution: ${e.devicePixelRatio}dppx)`),typeof n.addEventListener==`function`?n.addEventListener(`change`,o):n.addListener(o)},o=()=>{i(),r||(t(e.devicePixelRatio),r||a())};return a(),()=>{r=!0,i()}}function Fl(){for(let e of document.querySelectorAll(`form fieldset > legend > button[aria-expanded]`)){let t=e.closest(`fieldset`);if(!t)continue;let n=n=>{e.setAttribute(`aria-expanded`,String(n)),t.toggleAttribute(`data-collapsed`,!n)};n(e.getAttribute(`aria-expanded`)!==`false`),e.addEventListener(`click`,()=>n(e.getAttribute(`aria-expanded`)!==`true`))}}function Il(){for(let e of document.querySelectorAll(`[data-build-version]`))e.textContent=`版 9de2638 2026-11-29 01:27`}async function Ll(e){let t=document.querySelector(`details`);t&&(t.open=window.innerWidth>=640),Fl(),Il();let n=e??document.querySelector(`canvas`)??void 0,r=ks(window.location.search),a=i(window.location.search,r),o=null,s=!1,c=!1,l=document.querySelector(`select[data-param="model"]`);if(!l)throw Error(`Missing control for model`);let u=xs(``);for(let[e,t]of gc)(e===`bezier`||xs(e)!==u)&&l.add(new Option(t,e));let f=document.querySelector(`select[data-param="section"]`);if(!f)throw Error(`Missing control for section`);for(let[e,t]of Cc)f.add(new Option(t,e));let p=document.querySelector(`select[data-param="material"]`);if(!p)throw Error(`Missing control for material`);for(let[e,t]of wc)p.add(new Option(t,e));let m=document.querySelector(`select[data-param="plyMode"]`);if(!m)throw Error(`Missing control for plyMode`);for(let[e,t]of Tc)m.add(new Option(t,e));let h=document.querySelector(`select[data-param="plyProfile"]`);if(!h)throw Error(`Missing control for plyProfile`);for(let[e,t]of Oc)h.add(new Option(t,e));let g=document.querySelector(`select[data-param="glassDispersionMode"]`);if(!g)throw Error(`Missing control for glassDispersionMode`);for(let[e,t]of Ec)g.add(new Option(t,e));let _=document.querySelector(`select[data-param="glassMode"]`);if(!_)throw Error(`Missing control for glassMode`);for(let[e,t]of Dc)_.add(new Option(t,e));let v=document.querySelector(`select[data-param="stretchOrder"]`);if(!v)throw Error(`Missing control for stretchOrder`);for(let[e,t]of _c)v.add(new Option(t,e));let y=document.querySelector(`select[data-param="stretchMode"]`);if(!y)throw Error(`Missing control for stretchMode`);for(let[e,t]of vc)y.add(new Option(t,e));let b=document.querySelector(`select[data-param="stretchTiming"]`);if(!b)throw Error(`Missing control for stretchTiming`);for(let[e,t]of yc)b.add(new Option(t,e));let x=document.querySelector(`select[data-param="stitchLayout"]`);if(!x)throw Error(`Missing control for stitchLayout`);for(let[e,t]of xc)x.add(new Option(t,e));let S=document.querySelector(`select[data-param="heightMode"]`);if(!S)throw Error(`Missing control for heightMode`);for(let[e,t]of Sc)S.add(new Option(t,e));let C=document.querySelector(`select[data-param="stitchStyle"]`);if(!C)throw Error(`Missing control for stitchStyle`);for(let[e,t]of bc)C.add(new Option(t,e));let w=document.querySelector(`input[data-param="stretch"]`);if(!w)throw Error(`Missing control for stretch`);w.max=`2`;let T=document.querySelector(`input[data-param="cameraFov"]`);if(!T)throw Error(`Missing control for cameraFov`);T.max=`60`;let E=new Map,D=new Map;for(let e of hc){let t=document.querySelector(`[data-param="${e}"]`);if(!t)throw Error(`Missing control for ${e}`);E.set(e,t);let n=document.querySelector(`output[for~="${t.id}"]`);n&&(D.set(e,n),t instanceof HTMLInputElement&&t.type===`range`&&kl(t,n))}let O=new Map;for(let e of hc){if(!Cl[e]&&!wl[e])continue;let t=E.get(e),n=document.createElement(`small`);n.className=`note`,n.id=`${t.id}-note`,n.hidden=!0,(t.closest(`.control`)??t.parentElement)?.append(n),t.setAttribute(`aria-describedby`,n.id),O.set(e,n)}let k=new Map;for(let e of Object.keys(rl)){let t=E.get(e);k.set(e,t.closest(`.control`)??t.parentElement)}let A=new Set([...k.values()].map(e=>e.closest(`fieldset`)).filter(e=>e!==null)),j=()=>{for(let[e,t]of k)t.hidden=!il(e,a);for(let e of A){let t=[...e.querySelectorAll(`:scope > .control`)];e.hidden=t.length>0&&t.every(e=>e.hidden)}},M=()=>{j();let e={params:a,webgl:lc(n),materialNote:dc(n),stitchLayoutNote:uc(n)};for(let[t,n]of O){let r=Cl[t]?.(e)??null,i=E.get(t);i.disabled=r!==null,i.closest(`.control`)?.classList.toggle(`is-off`,r!==null);let a=r??wl[t]?.(e)??null;n.hidden=a===null,n.textContent=a??``,a===null?n.removeAttribute(`title`):n.title=a}},N=()=>{for(let e of hc){let t=e===`stretchOrder`?Kc(a)?`sequence`:`together`:e===`stretchMode`?Yc(a)?`ratio`:`absolute`:e===`stretchTiming`?Xc(a):e===`material`?Bc(a):e===`glassDispersionMode`?Vc(a):e===`glassMode`?Hc(a):e===`heightMode`?Gc(a):e===`stitchLayout`?Uc(a):Tl(e,a[e]),n=E.get(e);n.value=t;let r=D.get(e);n instanceof HTMLInputElement&&n.type===`range`?Al(n,r):r&&(r.textContent=n.value)}},P=null,F=[],ee=null,I=()=>{let e=d(a,r),t=`${location.pathname}${e?`?${e}`:``}${location.hash}`;if(t===ee)return;let n=performance.now(),i=F.length<yl?n:F[0]+bl;if(i>n)P===null&&(P=setTimeout(()=>{P=null,I()},i-n));else{P!==null&&(clearTimeout(P),P=null),F.push(n),F.length>yl&&F.shift();try{history.replaceState(null,``,t),ee=t}catch{}}},L=e=>{w.value=String(e),Al(w,D.get(`stretch`),e)},R=null,z=Ii({value:()=>a.stretch,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>fc(e,n),duration:()=>a.stretchDuration,draw:(e,t)=>{a={...a,stretch:e},L(e),M(),mc(e,t,n)},finish:e=>{a={...a,stretch:e},I()}}),B=Wi({value:()=>a.stretch,order:()=>window.__textweaving?.stitchOrder??[],lineDuration:()=>Number.isFinite(a.stretchLineDuration)&&a.stretchLineDuration>0?a.stretchLineDuration:$.stretchLineDuration,pull:()=>qc(a),pullDelay:()=>Number.isFinite(a.stretchPullDelay)?a.stretchPullDelay:$.stretchPullDelay,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(R=null),fc(e,n)},draw:(e,t,r)=>{R=r?null:e,a={...a,stretch:t},L(t),M(),mc(t,r,n,r?void 0:e)},finish:e=>{R=null,a={...a,stretch:e},I()}}),te=la({value:()=>a.stretch,order:()=>window.__textweaving?.stitchOrder??[],rates:()=>{let e=window.__textweaving?.stitches;return e?$s(e,ec(a)):[]},speed:()=>ec(a).stretchSpeed,together:()=>!Kc(a),pull:()=>qc(a),pullDelay:()=>Number.isFinite(a.stretchPullDelay)?a.stretchPullDelay:$.stretchPullDelay,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(R=null),fc(e,n)},draw:(e,t,r)=>{R=r?null:e,a={...a,stretch:t},L(t),M(),mc(t,r,n,r?void 0:e)},finish:e=>{R=null,a={...a,stretch:e},I()}}),ne=ba({value:()=>a.stretch,order:()=>window.__textweaving?.stitchOrder??[],rates:()=>{let e=window.__textweaving?.stitches;return e?$s(e,ec(a)):[]},accel:()=>ec(a).stretchSmoothAccel,decay:()=>ec(a).stretchSmoothDecay,snap:()=>ec(a).stretchSmoothSnap,pull:()=>qc(a),pullDelay:()=>Jc(a),speed:()=>ec(a).stretchSpeed,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(R=null),fc(e,n)},draw:(e,t,r)=>{R=r?null:e,a={...a,stretch:t},L(t),M(),mc(t,r,n,r?void 0:e)},finish:e=>{R=null,a={...a,stretch:e},I()}}),re=ta({value:()=>a.stretch,sections:()=>{let e=window.__textweaving;return{order:e?.stitchOrder??[],starts:e?.stitchSectionStarts??[0]}},rates:()=>{let e=window.__textweaving?.stitches;return e?$s(e,ec(a)):[]},accel:()=>ec(a).stretchSmoothAccel,decay:()=>ec(a).stretchSmoothDecay,snap:()=>ec(a).stretchSmoothSnap,lag:()=>ec(a).stretchSectionLag,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(R=null),fc(e,n)},draw:(e,t,r)=>{R=r?null:e,a={...a,stretch:t},L(t),M(),mc(t,r,n,r?void 0:e)},finish:e=>{R=null,a={...a,stretch:e},I()}}),ie={play(e){el(a)?re.play(e):Qc(a)?ne.play(e):Zc(a)?te.play(e):Kc(a)?B.play(e):z.play(e)},stop(){z.stop(),B.stop(),te.stop(),ne.stop(),re.stop(),R=null}},ae=e=>{ie.stop(),a={...a,...e},W(!1)},oe=[];Ps(e=>new Promise(t=>{let n={};for(let t of[`cameraTilt`,`cameraTurn`,`cameraZoom`,`cameraPanX`,`cameraPanY`])e[t]!==void 0&&(n[t]=e[t]);oe.push(t),ae(n)}));let V=()=>{let e=lc(n);return e===!0&&_l({params:a,webgl:e})===null},se=e=>{Number.isFinite(e)&&e>0&&ae({cameraZoom:e})},H=e=>{let t=new Map,n=null,r=null,i=null,o=()=>{let[e,n]=[...t.values()];return Math.hypot(n.x-e.x,n.y-e.y)},s=()=>{let[e,n]=[...t.values()];return{x:(e.x+n.x)/2,y:(e.y+n.y)/2}},c=t=>{try{e.setPointerCapture(t.pointerId)}catch{}t.preventDefault()};e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,e=>{let l=e.pointerType===`mouse`;if(l&&(e.button===2||e.button===0&&e.shiftKey)){if(i||t.size>0)return;i={id:e.pointerId,x:e.clientX,y:e.clientY,panX:a.cameraPanX,panY:a.cameraPanY},c(e)}else(!l||e.button===0&&V())&&(i||t.size>=2||(t.set(e.pointerId,{x:e.clientX,y:e.clientY}),c(e),t.size===1?(n=V()?{x:e.clientX,y:e.clientY,tilt:a.cameraTilt,turn:a.cameraTurn}:null,r=null):(n=null,r={distance:o(),zoom:a.cameraZoom,mid:s(),panX:a.cameraPanX,panY:a.cameraPanY})))}),e.addEventListener(`pointermove`,e=>{if(i&&e.pointerId===i.id){ae({cameraPanX:i.panX+(e.clientX-i.x),cameraPanY:i.panY+(e.clientY-i.y)});return}let c=t.get(e.pointerId);if(c){if(c.x=e.clientX,c.y=e.clientY,n&&t.size===1){if(!V())return;ae({cameraTilt:xl(n.tilt+a.cameraDragTilt*(e.clientY-n.y)),cameraTurn:Sl(n.turn+a.cameraDragTurn*(e.clientX-n.x))})}else if(r&&t.size===2){let e=s(),t={cameraPanX:r.panX+(e.x-r.mid.x),cameraPanY:r.panY+(e.y-r.mid.y)};if(V()){let e=r.zoom*Math.exp(a.cameraWheelZoom*(o()-r.distance));Number.isFinite(e)&&e>0&&(t.cameraZoom=e)}ae(t)}}});let l=e=>{i&&e.pointerId===i.id?i=null:t.delete(e.pointerId)&&(t.size<2&&(r=null),t.size===0&&(n=null))};e.addEventListener(`pointerup`,l),e.addEventListener(`pointercancel`,l),e.addEventListener(`wheel`,e=>{if(!V())return;e.preventDefault();let t=e.deltaMode===WheelEvent.DOM_DELTA_LINE?16:e.deltaMode===WheelEvent.DOM_DELTA_PAGE?window.innerHeight:1;se(a.cameraZoom*Math.exp(-a.cameraWheelZoom*e.deltaY*t))},{passive:!1})},ce=!1,U=async e=>{c=!1,ce=!1,s=!0;let t=a,r=oe;oe=[];try{e&&I(),await cc(t,n,R??void 0),n?.setAttribute(`aria-label`,Ml(t.text)),M()}finally{s=!1;for(let e of r)e();c&&W(ce)}},W=(e=!0)=>{c=!0,e&&(ce=!0),o!==null||s||(o=requestAnimationFrame(async()=>{o=null,await U(ce)}))};for(let e of hc)E.get(e).addEventListener(`input`,t=>{ie.stop();let n=t.currentTarget,r=El(e,n.value);if(r===void 0)return;a={...a,[e]:r},e===`background`&&Nl(a.background);let i=D.get(e);n instanceof HTMLInputElement&&n.type===`range`?Al(n,i):i&&(i.textContent=n.value),M(),W()}),E.get(e).addEventListener(`change`,t=>{let n=t.currentTarget;if(El(e,n.value)===void 0){n.value=Tl(e,a[e]);let t=D.get(e);n instanceof HTMLInputElement&&n.type===`range`?Al(n,t):t&&(t.textContent=n.value)}I()});let le=document.querySelector(`[data-stretch-to="max"]`),ue=document.querySelector(`[data-stretch-to="min"]`);if(!le||!ue)throw Error(`Missing stretch animation buttons`);le.addEventListener(`click`,()=>ie.play(2)),ue.addEventListener(`click`,()=>ie.play(0));let de=document.querySelector(`[data-reset]`);if(!de)throw Error(`Missing reset button`);de.addEventListener(`click`,()=>{ie.stop(),a=jl(),Nl(a.background),N(),M(),W()}),n&&H(n),window.addEventListener(`resize`,()=>W()),Pl(window,()=>W()),Nl(a.background),N(),M(),await U(!1)}await Ll();