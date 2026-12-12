const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./irid-Dp7_jnIF.js","./irid-BdCC6qSo.js","./dependencies-PTOQxXSN.js","./silk-CP0EV9bK.js","./silk-DCYfP1_z.js","./rubber-BA_0Aphx.js","./rubber-C1wlSf6V.js","./neon-CXDKI6q6.js","./neon-Cc_cxd8U.js","./glass-DmdP2cOq.js","./glass-B7SLVC6h.js","./invert4-CN5wcxxr.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,At as n,B as r,C as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,Ft as d,G as f,H as p,I as m,It as h,L as g,M as _,Mt as v,N as y,Nt as b,O as x,Ot as S,P as C,Pt as w,Q as T,R as E,S as D,St as O,T as k,Tt as A,U as j,V as M,W as N,Z as P,_ as F,_t as I,at as L,b as R,bt as z,c as B,ct as V,d as H,dt as U,et as ee,f as W,ft as G,g as te,gt as ne,h as re,ht as ie,it as ae,j as oe,k as se,kt as K,l as ce,lt as le,n as ue,nt as de,ot as fe,p as pe,pt as q,rt as me,st as he,tt as J,u as ge,ut as _e,v as ve,vt as ye,wt as be,x as xe,xt as Se,y as Y,yt as Ce,z as we}from"./dependencies-PTOQxXSN.js";import{A as Te,C as Ee,D as X,E as De,M as Oe,N as ke,O as Ae,P as je,S as Me,T as Ne,b as Pe,c as Fe,d as Ie,f as Le,h as Re,i as Z,j as ze,k as Be,l as Ve,m as He,n as Ue,p as We,r as Ge,s as Ke,t as qe,u as Je,v as Ye,w as Xe,y as Ze}from"./invert4-CN5wcxxr.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var Qe={},$e=new Map,et=new Set;function tt(e){Qe=e}function nt(e){return typeof Qe[e]==`function`}function rt(e){return et.has(e)&&!$e.has(e)&&!K(e)}function it(e){if(K(e))return Promise.resolve(!0);let t=Qe[e];if(typeof t!=`function`)return null;let n=$e.get(e);if(n)return n;et.delete(e);let r=t().then(()=>K(e),()=>!1);return $e.set(e,r),r.then(t=>{!t&&$e.get(e)===r&&($e.delete(e),et.add(e))}),r}function at(e){return Array.isArray(e)?e.map(at):typeof e==`object`&&e?Object.fromEntries(Object.entries(e).map(([e,t])=>[e,at(t)])):e}var ot=new Set([`cameraTilt`,`cameraTurn`,`cameraZoom`,`cameraPanX`,`cameraPanY`]),st=new Set([`heightMax`,`flowTurn`,`flowSplit`,`lineStitch`,`lineGap`,`lineFlatten`,`lineCloseGap`,`strokeSigma`,`strokePrune`,`strokeRow`,`strokeOverlapBend`,`strokeTurnMax`,`strokeFitCrossTol`]);function ct(e,t){return Number.isFinite(t)||t===1/0&&(st.has(e)||v(h(e)??void 0)?.ui?.infinityKeys?.includes(e)===!0)}function lt(e,t){let n=at(t),r=new URLSearchParams(e.startsWith(`?`)?e.slice(1):e);for(let e of Object.keys(t)){if(ot.has(String(e))||!r.has(String(e)))continue;let i=r.get(String(e));if(i===null)continue;let a=t[e];if(typeof a==`string`)n[e]=i;else if(typeof a==`number`&&i.trim()!==``){let t=Number(i);ct(String(e),t)&&(n[e]=t)}}return n}var ut=.2;function dt(e,t,n,r){return Math.min(n,Math.max(t,typeof e==`number`&&Number.isFinite(e)?e:r))}function ft(e,t){let{k:n}=Ie(e),r=dt(e.plyPitch,1,1/0,6),i=typeof e.width==`number`&&Number.isFinite(e.width)?Math.max(2**-52,e.width):1,a=t??{ambient:0,diffuse:0,specular:0,ply:0,plyPitch:0,plyContrast:0,plySlope:0};return a.ambient=1-n,a.diffuse=n,a.specular=0,a.ply=dt(e.ply,0,1,0),a.plyPitch=r*i,a.plyContrast=dt(e.plyContrast,0,1,ut),a.plySlope=dt(e.plySlope,-1,1,.35),a}var pt=`この端末では素材の描き方を作れなかったので、標準で描いている`,mt=3*Math.PI,ht=.6,gt=65536;function _t(e,t,n){if(!(Number.isFinite(e)&&e>0)||!(Number.isFinite(t)&&t>0)||!(Number.isFinite(n)&&n>0))return 0;let r=e*t/n;return Number.isFinite(r)&&r>0?r:0}function vt(e){if(!(Number.isFinite(e)&&e>0))return{count:0,fade:0};let t=Math.ceil(e);return{count:t,fade:e-(t-1)}}function yt(e,t){let n=0;for(let r=0;r<e.length;r+=1)t[e[r]]>0&&(n+=1);let r=new Int32Array(n*4),i=0,a=0;for(let n=0;n<e.length;n+=1){let o=e[n],s=t[o];s>0&&(r[a*4]=i,r[a*4+1]=o,r[a*4+2]=s,r[a*4+3]=0,i+=s,a+=1)}return{table:r,total:i}}function bt(e,t){let n=e.count,r=new Int32Array(n),i=new Float32Array(n),a=new Float64Array(n),o=new Float32Array(n*4),{offsetX:s,offsetY:c,amount:l,threadWidth:u}=t;for(let t=0;t<n;t+=1){let n=e.start[t],d=e.start[t+1]-1;o[t*4]=e.center[n*3]-s,o[t*4+1]=e.center[n*3+1]-c,o[t*4+2]=e.center[d*3]-s,o[t*4+3]=e.center[d*3+1]-c;let f=_t(l,Math.hypot(o[t*4+2]-o[t*4],o[t*4+3]-o[t*4+1]),u),p=vt(f);a[t]=f,r[t]=p.count,i[t]=p.fade}let{table:d,total:f}=yt(t.order,r);return{count:r,fade:i,expect:a,needles:o,table:d,total:f}}function xt(e,t){let n=ht*Math.max(0,e.curl)*3*Math.max(0,e.length)*t;return Number.isFinite(n)?n:0}function St(e,t){return 2*xt(e,t)}function Ct(e,t,n,r){let i=xt(e,t);if(!(i>0))return 0;let a=Math.min(i*mt*mt/(8*r*r),4*i)*n;return Number.isNaN(a)?1/0:a}function wt(e,t,n){let r=xt(e,t);if(!(r>0))return 1;let i=e.tolerance;if(Ct(e,t,n,1)<=i)return 1;if(!(i>0)||!Number.isFinite(n))return gt;let a=Math.sqrt(r*mt*mt*n/(8*i));if(!Number.isFinite(a))return gt;let o=Math.max(2,Math.min(gt,Math.ceil(a)));for(;o>1&&Ct(e,t,n,o-1)<=i;)--o;for(;o<gt&&!(Ct(e,t,n,o)<=i);)o+=1;return o}var Tt=`
const float FUZZ_LENGTH_TAIL = ${3 .toFixed(1)};
const float FUZZ_CURL_OMEGA = ${mt.toPrecision(9)};
const float FUZZ_CURL_GAIN = ${ht.toFixed(2)};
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
`;function Et(e){let t,n,r,i,a=()=>{let e=globalThis.requestAnimationFrame;return typeof e==`function`?e:void 0},o=()=>{let t=e.checkFramebufferStatus(e.FRAMEBUFFER),n=t===e.FRAMEBUFFER_COMPLETE;return i=n?void 0:t,n};return{made:i=>{let s=a();if(ze(e)||!s||!Be(e)||je(e))return r=void 0,n=o(),n;if(t!==void 0)return r=void 0,n=t,n;let c={framebuffer:i,armed:!1};r=c,n=void 0,s.call(globalThis,()=>{c.armed=!0})},status:()=>n,failureStatus:()=>i,pending:()=>r!==void 0,settle:()=>{let i=r;return i?i.armed?(r=void 0,e.bindFramebuffer(e.FRAMEBUFFER,i.framebuffer),t=o(),e.bindFramebuffer(e.FRAMEBUFFER,null),n=t,!0):!1:!0},reset:()=>{t=void 0,n=void 0,r=void 0,i=void 0}}}var Dt=Math.PI/180,Ot=16,kt=8;function At(e,t,n){return Math.max(0,e)+2*Math.max(0,t)+2*Math.max(0,n)+Ot}function jt(e,t,n){let r=Math.max(0,e),i=Math.max(0,t),a=Math.max(0,n);if(!(r>0))return 0;let o=i+a+Ot+kt;return Math.min(60,2*Math.atan(r/(r+i+a+o))/Dt)}function Mt(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a=0;a<e.count;a+=1){let o=e.start[a],s=e.start[a+1];if(!(s<=o))for(let a of[o,s-1]){let o=e.center[a*3],s=e.center[a*3+1];o<t&&(t=o),o>r&&(r=o),s<n&&(n=s),s>i&&(i=s)}}return{minX:t,minY:n,maxX:r,maxY:i}}function Nt(e,t){let{minX:n,minY:r,maxX:i,maxY:a}=e;if(!Number.isFinite(n+r+i+a))return 0;let o=Math.max(Math.abs(n-t.x),Math.abs(i-t.x)),s=Math.max(Math.abs(r-t.y),Math.abs(a-t.y));return Math.hypot(o,s)}function Pt(e,t){return Nt(Mt(e),t)}function Ft(e){let{cssW:t,cssH:n,center:r}=e,i=Number.isFinite(e.zoom)&&e.zoom>0?e.zoom:1,a=Je(e.tilt,e.turn),o=r.x,s=r.y,c=new Float64Array(16);for(let e=0;e<3;e+=1)c[e]=a[e*3],c[4+e]=a[e*3+1],c[8+e]=a[e*3+2],c[12+e]=-(a[e*3]*o+a[e*3+1]*s);c[15]=1;let l=jt(e.rScene,e.zLimit,e.width),u=Number.isFinite(e.fov)?Math.max(0,e.fov):0,d=Math.min(u,l),f=At(e.rScene,e.zLimit,e.width),p=new Float64Array(16),m=2*o/t-1,h=1-2*s/n;if(d>0){let r=e.rScene/Math.tan(d*Dt/2),a=Math.max(kt,r-f),o=r+f,s=(o+a)/(o-a),l=2*o*a/(o-a);return p[0]=2*i*r/t,p[5]=-2*i*r/n,p[8]=-m,p[9]=-h,p[10]=-s,p[11]=-1,p[12]=m*r,p[13]=h*r,p[14]=s*r-l,p[15]=r,{view:c,proj:p,fov:d,eye:r,near:a,far:o,depthExtent:f}}return p[0]=2*i/t,p[5]=-2*i/n,p[10]=-1/f,p[12]=m,p[13]=h,p[15]=1,{view:c,proj:p,fov:0,eye:0,near:-f,far:f,depthExtent:f}}var It=1e-12;function Lt(e,t,n,r,i){let a=Math.abs(e),o=Math.abs(t),s=Math.abs(n),c=0;o<a&&(c=1),s<(c===0?a:o)&&(c=2);let l=c===0?e:c===1?t:n,u=+(c===0)-l*e,d=+(c===1)-l*t,f=+(c===2)-l*n,p=Math.hypot(u,d,f);u/=p,d/=p,f/=p,r[i]=u,r[i+1]=d,r[i+2]=f}var Rt=new Float64Array,zt=new Uint8Array;function Bt(e,t,n,r,i,a,o){if(n<=0)return;let s=Math.max(0,n-1);Rt.length<s*3&&(Rt=new Float64Array(s*3),zt=new Uint8Array(s));let c=Rt,l=zt,u=-1,d=0;a[o]=0;for(let n=0;n<s;n+=1){let r=(t+n)*3,i=e[r+3]-e[r],s=e[r+4]-e[r+1],f=e[r+5]-e[r+2],p=Math.hypot(i,s,f);d+=p,a[o+n+1]=d,p>It?(c[n*3]=i/p,c[n*3+1]=s/p,c[n*3+2]=f/p,l[n]=1,u<0&&(u=n)):l[n]=0}let f=u;for(let e=0;e<s;e+=1)l[e]?f=e:f>=0?(c[e*3]=c[f*3],c[e*3+1]=c[f*3+1],c[e*3+2]=c[f*3+2]):(c[e*3]=1,c[e*3+1]=0,c[e*3+2]=0);for(let e=0;e<n;e+=1){let t=(o+e)*3,a,l,u;if(s===0)a=1,l=0,u=0;else if(e===0||e===n-1){let t=(e===0?0:s-1)*3;a=c[t],l=c[t+1],u=c[t+2]}else{let t=(e-1)*3,n=e*3;a=c[t]+c[n],l=c[t+1]+c[n+1],u=c[t+2]+c[n+2];let r=Math.hypot(a,l,u);r>1e-9?(a/=r,l/=r,u/=r):(a=c[n],l=c[n+1],u=c[n+2])}if(r[t]=a,r[t+1]=l,r[t+2]=u,e===0){Lt(a,l,u,i,t);continue}let d=t-3,f=i[d]*a+i[d+1]*l+i[d+2]*u,p=i[d]-f*a,m=i[d+1]-f*l,h=i[d+2]-f*u,g=Math.hypot(p,m,h);g>1e-6?(i[t]=p/g,i[t+1]=m/g,i[t+2]=h/g):Lt(a,l,u,i,t)}}function Vt(e){if(!(e<0))return 2;let t=Math.sqrt(Math.max(0,1-e*e))/-e;return Math.min(2,t)}function Ht(e,t,n){return!(t>0)||!(e>0)||!(n>0)?0:Math.min(t*e,.5*n)}function Ut(e,t,n){if(!(n>0)||!(t>0)||!(e<n))return 0;let r=Math.max(0,e)/n;return t*(1-r*r*(3-2*r))**4}var Wt=`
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
`;function Gt(e,t,n){if(!(n>0)||!(t>0)||!(e<n)||!Number.isFinite(n))return 0;let r=Math.max(0,e)/n,i=t*4*(1-r*r*(3-2*r))**3*6*r*(1-r)/n;return i/Math.hypot(1,i)}function Kt(e,t,n,r,i,a){let o=Math.sqrt(Math.max(0,1-r*r)),s=o*e,c=o*t,l=o*n+i*r,u=Math.hypot(s,c,l);u>1e-12?(s/=u,c/=u,l/=u):(s=e,c=t,l=n),a[0]=s,a[1]=c,a[2]=l}var qt=new Float64Array(3);function Jt(e,t,n,r,i){return Kt(e,t,n,r,i,qt),qt}function Yt(e,t,n,r,i,a,o,s,c,l){let u=e[t]??0;for(let e=0;e<u*3;e+=1)s[e]=n[e],c[e]=r[e],l[e]=i[e];if(!(o>0)||!(a>0))return 0;let d=0;for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];if(i-t<3)continue;Xt.length<i-t&&(Xt=new Float64Array(i-t));let u=0;Xt[0]=0;for(let e=t+1;e<i;e+=1)u+=Math.hypot(n[e*3]-n[e*3-3],n[e*3+1]-n[e*3-2],n[e*3+2]-n[e*3-1]),Xt[e-t]=u;let f=Ht(a,o,u);if(f>0)for(let e=t;e<i;e+=1){let r=Xt[e-t],o=u-r,p=r<=o?r:o,m=r<=o?1:-1,h=Ut(p,a,f);if(!(h>0))continue;d+=1,s[e*3+2]=n[e*3+2]-h;let g=e>t?e-1:e,_=e+1<i?e+1:e,v=n[_*3]-n[g*3],y=n[_*3+1]-n[g*3+1],b=n[_*3+2]-n[g*3+2],x=Math.hypot(v,y,b);if(x>0){Kt(v/x,y/x,b/x,Gt(p,a,f),m,qt),v=qt[0],y=qt[1],b=qt[2];for(let t of[c,l]){let n=t[e*3]*v+t[e*3+1]*y+t[e*3+2]*b,r=t[e*3]-n*v,i=t[e*3+1]-n*y,a=t[e*3+2]-n*b,o=Math.hypot(r,i,a);o>1e-9&&(t[e*3]=r/o,t[e*3+1]=i/o,t[e*3+2]=a/o)}}}}return d}var Xt=new Float64Array,Zt=new Float64Array,Qt=new Float64Array,$t=new Float64Array;function en(e,t){let n=e.start[e.count],r=t??new Float32Array(12*n);$t.length<n&&(Zt=new Float64Array(n*3),Qt=new Float64Array(n*3),$t=new Float64Array(n));let i=e.center;for(let t=0;t<e.count;t+=1){let n=e.start[t],a=e.start[t+1],o=a-n;Bt(i,n,o,Zt,Qt,$t,n);for(let e=n;e<a;e+=1){let s=e*12;r[s]=i[e*3],r[s+1]=i[e*3+1],r[s+2]=i[e*3+2],r[s+3]=$t[e],r[s+4]=Zt[e*3],r[s+5]=Zt[e*3+1],r[s+6]=Zt[e*3+2],r[s+7]=t,r[s+8]=Qt[e*3],r[s+9]=Qt[e*3+1],r[s+10]=Qt[e*3+2];let c=0;o>=2&&e===n?c=-(1+Vt(-Zt[e*3+2])):o>=2&&e===a-1&&(c=1+Vt(Zt[e*3+2])),r[s+11]=c}}return r}var tn=0,nn=1,rn=2,an=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function on(e,t,n,r){return`#version 300 es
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
  if (uKind == ${tn}) {
    // markEdges の S・R: 端を沈めた軸の点の画面の位置と、画面の半径(r は沈める前の点の実効の半径)+ 帯の幅。
    vec3 at = fetchPoint(t * 3).xyz;
    float r = effectiveRadius(at);
    vec3 axis = axisAt(t);
    outValue = vec4(screenOf(axis), r * pixelsAt(axis) + uFringe, 0.0);
    return;
  }
  if (uKind == ${nn}) {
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
}`}function sn(e,t,n){let r=e.createProgram();if(!r)return null;let i=[];for(let[a,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(a);if(!t)break;e.shaderSource(t,o),e.compileShader(t),i.push(t),e.attachShader(r,t)}if(i.length!==2){for(let t of i)e.deleteShader(t);return e.deleteProgram(r),null}return e.linkProgram(r),{program:r,shaders:i}}function cn(e,t){let{program:n,shaders:r}=t,i=e.getProgramParameter(n,e.LINK_STATUS)===!0;for(let t of r)e.deleteShader(t);return i?n:(e.deleteProgram(n),null)}function ln(e,t,n,r,i={}){let a=Math.log2(t),o=e.getExtension(`EXT_color_buffer_float`)!==null&&Number.isInteger(a),s=e.getExtension(`KHR_parallel_shader_compile`)!==null||je(e),c=o?sn(e,an,on(r,t-1,a,n)):null,l=null,u=c===null,d=()=>{if(u||!c)return;let r=cn(e,c);c=null,u=!0,l=r?dn(e,r,t,n,i):null};return{ready:()=>u?!0:c&&s&&!Ae(e,c.program)?!1:(d(),!0),pass:()=>(d(),l)}}function un(e,t,n,r){return ln(e,t,n,r).pass()}function dn(e,t,n,r,i){let a=i.checkFramebuffer!==!1,o=e.createFramebuffer(),s=e.createVertexArray(),c=e.createTexture(),l=e.createTexture(),u=e.createTexture();if(!o||!s||!c||!l||!u)return e.deleteProgram(t),null;let[d,f,p]=Ge.hairPrecompute,m=[d,f,p].map(t=>Z(e,t)),h=n=>e.getUniformLocation(t,n),g={points:h(`uPoints`),lines:h(`uLines`),screen:h(`uScreen`),viewProj:h(`uViewProj`),pixelScale:h(`uPixelScale`),radius:h(`uRadius`),widen:h(`uWiden`),minRadius:h(`uMinRadius`),tuck:h(`uTuck`),fringe:h(`uFringe`),viewport:h(`uViewport`),kind:h(`uKind`),count:h(`uCount`)};for(let t of[c,l,u])e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);e.bindTexture(e.TEXTURE_2D,null);let _=0,v=0,y=0,b=new WeakSet,x=c,S=l,C=()=>{let t=Math.max(1,Math.ceil(_/n));t>y&&(y=t,e.bindTexture(e.TEXTURE_2D,u),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,t,0,e.RGBA,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),b.delete(u))};return{setBase:(t,r,i,a,o,s)=>{_=o,v=s,x=c,S=l,e.activeTexture(m[0]),e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,r,0,e.RGBA,e.FLOAT,t),e.bindTexture(e.TEXTURE_2D,l),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,a,0,e.RGBA,e.FLOAT,i);let d=Math.max(1,Math.ceil(_/n));d>y&&(y=d,e.bindTexture(e.TEXTURE_2D,u),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,d,0,e.RGBA,e.FLOAT,null),b.delete(u)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)},setBaseTextures:(e,t,n,r)=>{_=n,v=r,x=e,S=t,C()},run:(i,c)=>{e.useProgram(t),e.uniform1i(g.points,d),e.uniform1i(g.lines,f),e.uniform1i(g.screen,p),e.uniformMatrix4fv(g.viewProj,!1,i.viewProj),e.uniform1f(g.pixelScale,i.pixelScale),e.uniform1f(g.radius,i.radius),e.uniform1f(g.widen,i.widen),e.uniform1f(g.minRadius,i.minRadius),e.uniform1f(g.tuck,i.tuck),e.uniform1f(g.fringe,i.fringe),e.uniform2f(g.viewport,i.viewportW,i.viewportH),e.activeTexture(m[0]),e.bindTexture(e.TEXTURE_2D,x),e.activeTexture(m[1]),e.bindTexture(e.TEXTURE_2D,S),e.activeTexture(m[2]),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindVertexArray(s),e.bindFramebuffer(e.FRAMEBUFFER,o),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0);let l=[[tn,u,y,_,void 0],[nn,c.points,c.pointRows,_*3,c.pointLayer],[rn,c.lines,c.lineRows,v*r,c.lineLayer]];for(let[t,r,i,o,s]of l){if(s===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,r,0,s),a&&!b.has(r)){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error(`edgePass: framebuffer が COMPLETE でない`);b.add(r)}e.viewport(0,0,n,i),e.uniform1i(g.kind,t),e.uniform1i(g.count,o),e.drawArrays(e.TRIANGLES,0,3),s!==void 0&&e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,null,0,0),t===tn&&(e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.activeTexture(m[2]),e.bindTexture(e.TEXTURE_2D,u),e.activeTexture(e.TEXTURE0))}e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.bindVertexArray(null);for(let t of m)e.activeTexture(t),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)}}}var fn=`
float hairSelfOcclusion(vec3 P, vec3 A, vec3 T, float r, vec3 L, float tanBeta) {
  float axisLength = length(T);
  if (!(r > 0.0) || isinf(r) || !(axisLength > 0.0) || isinf(axisLength)) return 0.0;

  vec3 p = cross(P - A, T / axisLength);
  vec3 l = cross(L, T) / axisLength;
  float l2 = dot(l, l);
  if (!(l2 > 0.0) || isinf(l2)) return 0.0;
  float tStar = -dot(p, l) / l2;
  if (!(tStar > 0.0) || isinf(tStar)) return 0.0;

  float x = length(p + tStar * l);
  if (isnan(x) || isinf(x)) return 0.0;
  float w = tanBeta > 0.0 && !isinf(tanBeta) ? ${Me(Ze)} * tStar * tanBeta : 0.0;
  if (w == 0.0) return x < r ? 1.0 : 0.0;
  return max(0.0, min(min(1.0, r / w), 0.5 + 0.5 * ((r - x) / w)));
}

float hairShadowedShade(float shade, float ambient, float occ) {
  return ambient + (shade - ambient) * (1.0 - clamp(occ, 0.0, 1.0));
}
`;function pn(e){let t=new Float64Array(e.count*6).fill(NaN);for(let n=0;n<e.count;n+=1){let r=e.start[n],i=e.start[n+1];if(!(i>r))continue;let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=!0;for(let t=r;t<i;t+=1){let n=e.center[t*3],r=e.center[t*3+1],i=e.center[t*3+2];if(!(Number.isFinite(n)&&Number.isFinite(r)&&Number.isFinite(i))){d=!1;break}n<a&&(a=n),r<o&&(o=r),i<s&&(s=i),n>c&&(c=n),r>l&&(l=r),i>u&&(u=i)}d&&t.set([a,o,s,c,l,u],n*6)}return t}function mn(e){let{items:t,slots:n}=e,r=e.boxes&&e.boxes.length===t.count*6?e.boxes:pn(t),i=e.viewProj,a=Number.isFinite(e.pad)&&e.pad>0?e.pad:0,o=1+2*Math.max(0,e.marginPx)/Math.max(1,e.viewport[0]),s=1+2*Math.max(0,e.marginPx)/Math.max(1,e.viewport[1]),c=e.sections??null,l=new Uint8Array(t.count),u=!1;for(let e=0;e<t.count;e+=1){if(!c&&!(n[e]>0))continue;let t=e*6;if(!Number.isFinite(r[t]))continue;let d=0,f=0,p=0,m=0,h=0,g=!0;for(let e=0;e<8;e+=1){let n=e&1?r[t+3]+a:r[t]-a,c=e&2?r[t+4]+a:r[t+1]-a,l=e&4?r[t+5]+a:r[t+2]-a,u=i[0]*n+i[4]*c+i[8]*l+i[12],_=i[1]*n+i[5]*c+i[9]*l+i[13],v=i[3]*n+i[7]*c+i[11]*l+i[15];if(!(Number.isFinite(u)&&Number.isFinite(_)&&Number.isFinite(v))){g=!1;break}u<-o*v&&(d+=1),u>o*v&&(f+=1),_<-s*v&&(p+=1),_>s*v&&(m+=1),v>0||(h+=1)}!g||d<8&&f<8&&p<8&&m<8&&h<8||(l[e]=1,u=!0)}if(!u)return null;if(c){let e=c.starts;for(let n=0;n+1<e.length;n+=1){let r=Math.max(0,Math.floor(e[n])),i=Math.min(c.order.length,Math.floor(e[n+1])),a=!1;for(let e=r;e<i&&!a;e+=1){let n=c.order[e];n>=0&&n<t.count&&l[n]===0&&(a=!0)}if(a)for(let e=r;e<i;e+=1){let n=c.order[e];n>=0&&n<t.count&&(l[n]=0)}}}let d=null;for(let e=0;e<t.count;e+=1)l[e]!==0&&n[e]>0&&(d??=Int32Array.from(n),d[e]=0);return d}var hn=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,gn=(e,t)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp isampler2D;
ivec2 texAt(int i) {
  return ivec2(i & ${e}, i >> ${t});
}
`,_n=e=>`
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
`,vn=(e,t)=>`${gn(e,t)}${_n(t)}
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
}`,yn=(e,t)=>`${gn(e,t)}${_n(t)}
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
}`,bn=(e,t,n)=>`${gn(e,t)}${_n(t)}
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
}`;function xn(e,t,n,r,i){let a=t=>{let n=new Map;return{program:t,loc:r=>(n.has(r)||n.set(r,e.getUniformLocation(t,r)),n.get(r)??null)}},o=t=>{let n=Oe(e,hn,t,t=>e.linkProgram(t));if(!n)return null;let r=!0;for(let t of n.shaders)e.getShaderParameter(t,e.COMPILE_STATUS)||(r=!1);r&&!e.getProgramParameter(n.program,e.LINK_STATUS)&&(r=!1),r||console.error(`hairOrderGpu: shader の compile に失敗`,e.getShaderInfoLog(n.shaders[1])??e.getProgramInfoLog(n.program));for(let t of n.shaders)e.deleteShader(t);return r?a(n.program):(e.deleteProgram(n.program),null)},s=t=>X(e,{start:()=>Oe(e,hn,t,t=>e.linkProgram(t)),adopt:a,sync:()=>o(t),failed:e=>console.error(`hairOrderGpu: shader の compile に失敗`,e)}),c={init:s(vn(n,r)),scan:s(yn(n,r)),table:s(bn(n,r,i))},l=[c.init,c.scan,c.table],u=()=>{let e=l.map(e=>e.poll());if(e.some(e=>e===null))return!1;if(!e.some(e=>e===void 0))return!0},d=null,f=[null,null],p=0,m=()=>Ge.hairPrecompute.map(t=>Z(e,t)),h=n=>{let r=e.createTexture();return r?(e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32I,t,n,0,e.RGBA_INTEGER,e.INT,null),r):null},g=(n,r)=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.viewport(0,0,t,r),e.drawArrays(e.TRIANGLES,0,3)},_=()=>{for(let t of m().slice(0,2))e.activeTexture(t),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)};return{ready:u,pending:()=>l.some(e=>e.pending()),settle:()=>l.map(e=>e.settle()).every(Boolean),build:(n,r,a,o,s,l,v,y)=>{if(u()!==!0||s<=0||r<=0)return!1;let b=c.init.peek(),x=c.scan.peek(),S=c.table.peek(),[C,w]=m(),T=n.blockRows*r;if(!f[0]||!f[1]||T>p){for(let t of f)t&&e.deleteTexture(t);if(e.activeTexture(C),f=[h(T),h(T)],p=T,e.bindTexture(e.TEXTURE_2D,null),!f[0]||!f[1])return!1}if(d??=e.createFramebuffer(),!d)return!1;e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,d),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0);try{e.useProgram(b.program),e.uniform1i(b.loc(`uBlockRows`),n.blockRows),e.uniform1i(b.loc(`uCount`),s),e.uniform1i(b.loc(`uLineTexels`),o),e.uniform1i(b.loc(`uOrders`),Ge.hairPrecompute[0]),e.uniform1i(b.loc(`uLines`),Ge.hairPrecompute[1]),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,n.texture),e.activeTexture(w),e.bindTexture(e.TEXTURE_2D,a),g(f[0],T),_();let c=0;e.useProgram(x.program),e.uniform1i(x.loc(`uBlockRows`),n.blockRows),e.uniform1i(x.loc(`uCount`),s),e.uniform1i(x.loc(`uIn`),Ge.hairPrecompute[0]);for(let t=1;t<s;t*=2)e.uniform1i(x.loc(`uStep`),t),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,f[c]),g(f[1-c],T),e.bindTexture(e.TEXTURE_2D,null),c=1-c;let u=l+Math.ceil(v/(1<<i)),d=Math.max(1,Math.ceil(Math.max(1,u)/t));e.useProgram(S.program),e.uniform1i(S.loc(`uBlockRows`),n.blockRows),e.uniform1i(S.loc(`uCount`),s),e.uniform1i(S.loc(`uEntries`),l),e.uniform1i(S.loc(`uTotal`),v),e.uniform1i(S.loc(`uScan`),Ge.hairPrecompute[0]);for(let t=0;t<r;t+=1){let n=y[t];if((!n.tex||d>n.rows)&&(n.tex&&e.deleteTexture(n.tex),e.activeTexture(w),n.tex=h(d),n.rows=d,e.bindTexture(e.TEXTURE_2D,null),!n.tex))return!1;e.uniform1i(S.loc(`uLevel`),t),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,f[c]),g(n.tex,n.rows)}return _(),!0}finally{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),_()}}}}var Sn=Math.SQRT1_2,Cn=`この端末では毛羽の描き方を作れなかったので、毛羽を描いていない`,wn=`この端末は層ごとの混ぜ(OES_draw_buffers_indexed)を持たないので、ガラスの毛は量に依らず 2 回の描きで描いている`;function Tn(e,t){return`${e===`rgba16f`?`毛の影の層は 16F`:`毛の影の層は RGBA8 の退き`}、${t===`precompute`?`毛の本体は前計算の路`:`毛の本体は vertex の路`}で描いている`}var En=Ge.hairTable[0],Dn=Ge.hairTable[1],On=1024,{mask:kn,shift:An}=Fe(On),jn=2,Mn=5,Nn=32,Pn=.4,Fn=4,In=(e,t)=>`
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

${Wt}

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
  return texelFetch(uHairTable, ivec2(e & ${kn}, e >> ${An}), 0);
}

vec4 hairLine(int texel) {
  return texelFetch(uHairLines, ivec2(texel & ${kn}, texel >> ${An}), 0);
}

${Ln}

vec4 flowLineOf(int line) {
  return texelFetch(uFlowLine, ivec2(line & ${kn}, line >> ${An}), 0);
}

vec4 flowMatAt(int x) {
  return texelFetch(uFlowMat, ivec2(x & ${kn}, x >> ${An}), 0);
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
  // 探す範囲は、毛 ${Nn} 本ごとの区画の索引(表の entry の後ろ、1 区画 1 texel = (区画の頭の毛の entry, 尾の毛の entry))で狭める。
  ivec4 bucket = hairEntry(uEntries + (hair >> ${Mn}));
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
  vec4 needles = hairLine(${jn} * base);
  vec4 info = hairLine(${jn} * base + 1);
  float c = info.x;
  // P237: 毛の素性(種・長さ・向きの乱数・端数の薄め)は静止の基準 (base, k) のまま。根元・接線・弧の法線は今の縫い目 line の素材の割合 t の点。
  int line;
  float t;
  float w;
  hairPlace(base, fuzzHairT(needles, c, k), line, t, w);
  vec4 now = line == base ? info : hairLine(${jn} * line + 1);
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
`,Ln=`
vec4 flowIn(int texel) {
  return texelFetch(uFlowIn, ivec2(texel & ${kn}, texel >> ${An}), 0);
}`,Rn=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,zn=`
uniform float uOne;
void flowAdd(inout vec2 acc, float v) {
  float y = v - acc.y;
  float t = acc.x + y;
  acc.y = (t * uOne - acc.x) - y;
  acc.x = t;
}
float flowSum(vec2 acc) {
  return acc.x - acc.y;
}`,Bn=`${Rn}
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
${Ln}
${zn}

// 位置の texel v(v.z = 線)の線の e。
float flowEOf(vec4 v) {
  if (uEUniform == 1) return uE;
  int line = int(v.z + 0.5);
  return texelFetch(uFlowE, ivec2(line & ${kn}, line >> ${An}), 0).r;
}

// 線の歪み s(main の lineStretchOf と同じ式。割合 s = e、絶対値 s = e·U/L0、有限の正でなければ 0)。
float flowStrain(vec4 v) {
  float e = flowEOf(v);
  if (uRatio == 1 || e == 0.0) return e;
  float s = v.x > 0.0 ? e * uUnit / v.x : 0.0;
  return s > 0.0 && s < 3.0e38 ? s : 0.0;
}

void main() {
  int x = (int(gl_FragCoord.y) << ${An}) + int(gl_FragCoord.x);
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
}`,Vn=`${Rn}
uniform sampler2D uFlowIn;
uniform sampler2D uFlowGain;
uniform int uCount;
uniform int uFlowMode;
out vec4 outColor;
${Ln}
${zn}

vec4 flowGainAt(int x) {
  return texelFetch(uFlowGain, ivec2(x & ${kn}, x >> ${An}), 0);
}

void main() {
  int x = (int(gl_FragCoord.y) << ${An}) + int(gl_FragCoord.x);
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
}`,Hn=`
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
// P428: (丸の糸の半径、tanβ)。帯では半径 0。
uniform vec2 uHairSelfShadow;

out vec3 vHairTangent;
out vec3 vRootNormal;
out vec3 vWorld;
flat out vec3 vYarnAxisPoint;
flat out vec3 vYarnAxis;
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
void hairEmit(int hair, int node, int side, vec3 root, vec3 lenDir, vec3 curlU, vec3 curlV, vec3 rootN, vec3 yarnAxis, vec3 fallback, float fade, int line) {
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
  vYarnAxisPoint = root - uHairSelfShadow.x * normalize(rootN);
  vYarnAxis = yarnAxis;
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
  float widthPx = uHairWidth.x / max(clip.w, 1e-6) * mix(1.0, ${Pn.toFixed(2)}, q);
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
`,Un=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp isampler2D;
`,Wn=(e,t)=>`${Un}
${Tt}
${In(e,t)}
${Hn}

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
  hairEmit(hv.x, hv.y, hv.z, root, lenDir, curlU, curlV, rootN, tangent, tangent, fade, hairValuesLine);
}`,Gn=`
vec3 hairAxisBasis(vec3 N) {
  vec3 ref = abs(N.z) < 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
  return normalize(cross(ref, N));
}

vec3 packHairAxis(vec3 N, vec3 T) {
  // 0 に近い成分にも正規化数を使い、下位 bit が非正規化数として失われるのを防ぐ。
  vec3 safeN = mix(N, vec3(1e-20), lessThan(abs(N), vec3(1e-20)));
  uvec3 bits = (floatBitsToUint(safeN) + 64u) & 0xffffff80u;
  vec3 n = normalize(uintBitsToFloat(bits));
  vec3 U = hairAxisBasis(n);
  float x = dot(T, U);
  float y = dot(T, cross(n, U));
  float angle = x == 0.0 ? sign(y) * (0.25 * FUZZ_TAU) : atan(y, x);
  uint code = uint(round((angle / FUZZ_TAU + 0.5) * 2097151.0));
  uvec3 chunks = (uvec3(code) >> uvec3(0u, 7u, 14u)) & 127u;
  return uintBitsToFloat(bits | chunks);
}

vec3 unpackHairAxis(vec3 packedNormal, out vec3 rootN) {
  uvec3 bits = floatBitsToUint(packedNormal);
  rootN = normalize(uintBitsToFloat(bits & 0xffffff80u));
  uvec3 chunks = bits & 127u;
  uint code = chunks.x | (chunks.y << 7u) | (chunks.z << 14u);
  float angle = (float(code) / 2097151.0 - 0.5) * FUZZ_TAU;
  vec3 U = hairAxisBasis(rootN);
  return cos(angle) * U + sin(angle) * cross(rootN, U);
}
`,Kn=`${Un}
uniform sampler2D uHairA;
uniform sampler2D uHairB;
uniform sampler2D uHairC;
uniform sampler2D uHairD;

${Tt}
${Gn}
${Hn}

void main() {
  ivec3 hv = hairInstanceVertex();
  ivec2 at = ivec2(hv.x & ${kn}, hv.x >> ${An});
  vec4 a = texelFetch(uHairA, at, 0);
  vec4 b = texelFetch(uHairB, at, 0);
  vec4 c = texelFetch(uHairC, at, 0);
  vec4 d = texelFetch(uHairD, at, 0);
  vec3 rootN = vec3(b.w, c.w, d.w);
  vec3 yarnAxis = vec3(0.0);
  if (uBandDepth.x < 0.5) yarnAxis = unpackHairAxis(vec3(b.w, c.w, d.w), rootN);
  // P218: 帯の frame は A.w = 2·線 + 端数の薄め(前計算の FS が詰める。薄めは (0, 1])。丸の frame は薄めのまま。
  int line = uBandDepth.x > 0.5 ? int(floor((a.w + 0.5) * 0.5)) : 0;
  float fade = uBandDepth.x > 0.5 ? a.w - 2.0 * float(line) : a.w;
  // along の退き(長さ 0 の毛だけ)は長さ·dir の向き → 根元の法線。
  hairEmit(hv.x, hv.y, hv.z, a.xyz, b.xyz, c.xyz, d.xyz, rootN, yarnAxis, fuzzSafeDir(b.xyz, rootN), fade, line);
}`,qn=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,Jn=(e,t)=>`${Un}
uniform int uTotal;

layout(location = 0) out vec4 outA;
layout(location = 1) out vec4 outB;
layout(location = 2) out vec4 outC;
layout(location = 3) out vec4 outD;

${Tt}
${Gn}
${In(e,t)}

void main() {
  int hair = (int(gl_FragCoord.y) << ${An}) + int(gl_FragCoord.x);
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
  vec3 packedNormal = uBandRoot.x > 0.5 ? rootN : packHairAxis(rootN, tangent);
  outB = vec4(lenDir, packedNormal.x);
  outC = vec4(curlU, packedNormal.y);
  outD = vec4(curlV, packedNormal.z);
}`,Yn=`
uniform sampler2D uHairA;
uniform sampler2D uHairB;
uniform sampler2D uHairC;
uniform sampler2D uHairD;

void hairPreValues(int hair, out vec3 root, out vec3 lenDir, out vec3 curlU, out vec3 curlV, out vec3 rootN, out vec3 tangent, out float fade) {
  ivec2 at = ivec2(hair & ${kn}, hair >> ${An});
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
`,Xn=(e,t,n=!1)=>`${Un}
${Tt}
${n?Yn:In(e,t)}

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
  float r = uHairRadius.x * mix(1.0, ${Pn.toFixed(2)}, q);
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
}`,Zn=`#version 300 es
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

${Pe}

vec4 hairShadowBandWeights(float z, vec2 band) {
  if (!(z >= 0.0)) return vec4(0.0);
  vec4 weights = vec4(1.0, 0.0, 0.0, 0.0);
  float z0 = band.x;
  if (!(z0 > 0.0 && band.y > 0.0) || z <= z0) return weights;
  float rho = exp(band.y);
  if (rho <= 1.0) return weights;
  float z1 = z0 * rho;
  float z2 = z1 * rho;
  vec4 knots = vec4(z0, z1, z2, z2 * rho);
  const int lastBand = 3;
  weights = vec4(0.0);
  if (z >= knots[lastBand]) {
    weights[lastBand] = 1.0;
    return weights;
  }
  int k = z < z1 ? 0 : (z < z2 ? 1 : 2);
  float lo = knots[k];
  float hi = knots[k + 1];
  // (z² − lo²)/(hi² − lo²) を因数分解し、和の項を hi で割る。
  float f = clamp(((z - lo) / (hi - lo)) * ((z / hi + lo / hi) / (1.0 + lo / hi)), 0.0, 1.0);
  weights[k] = 1.0 - f;
  weights[k + 1] = f;
  return weights;
}


void main() {
  float across = pixelBelow(vHalf - vAcross, vBox.x, vBox.y) - pixelBelow(-vHalf - vAcross, vBox.x, vBox.y);
  float along = pixelBelow(vLength - vAlong, vBox.x, vBox.y) - pixelBelow(-vAlong, vBox.x, vBox.y);
  float c = vShadowZ >= 0.0 ? max(across, 0.0) * max(along, 0.0) * vWeight : 0.0;
  float tau = c > 0.0 ? -log(1.0 - min(c, ${.999999.toFixed(7)})) * vRatio : 0.0;
  outColor = hairShadowBandWeights(vShadowZ, uBand) * (tau * uTauInv);
}`,Qn=(e,t)=>`#version 300 es
precision highp float;
precision highp int;

uniform vec3 uLight;
uniform vec3 uColor;
uniform vec2 uHairSelfShadow;
// (ambient, diffuse)。
uniform vec2 uShading;
// (根元の暗さ, 継ぎ目の口 0/1)。
uniform vec2 uHairLook;
uniform vec4 uEye;
// P344(issue #669): 毛の透過(pass, 形, 厚み, 色の濃さ tint)。pass 0 = 通常の over で合成(link の後の値)、
// 1 = 掛け(dst × 透過)、2 = 足し(反射 + 散った光り)。形 0 = 丸・1 = 帯。厚み = 毛の太さ(毛の径 / 糸の太さ)。
// P350(issue #677): 3 = 層(MRT)へ 1 回で書く(層 0 = 掛けの項(rgb 透過・a 1 − 被覆)、層 1・2 = 足しの項)。
uniform vec4 uTransmitPass;
// P344: 毛の透過の光学(屈折率 η, 縁の冪, 霞 h, 0)。霞は帯の散乱の型だけ(ほかは 0)。
uniform vec4 uTransmitOptics;

in vec3 vHairTangent;
in vec3 vRootNormal;
in vec3 vWorld;
flat in vec3 vYarnAxisPoint;
flat in vec3 vYarnAxis;
in float vHeight;
in float vQ;
in float vAlpha;
flat in int vHairFlat;
in float vHairSmooth;
in float vAcross;
in float vWidthPx;
layout(location = 0) out vec4 outColor;
${t?`layout(location = 1) out vec4 outEmission;`:`// P350: 層 1・2(足しの項。層 2 の a は被覆)。層の framebuffer へ描くときだけ読まれる(既定の framebuffer の描きでは捨てられる)。
layout(location = 1) out vec4 outAdd;
layout(location = 2) out vec4 outSat;`}

${P(e)}
${fn}
void main() {
  ${t?`outEmission = vec4(0.0);`:`outAdd = vec4(0.0);
  outSat = vec4(0.0);`}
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
${t?``:`  // P344(issue #669): 毛は胴と同じ透過の式(素材のモジュールに検証用の TS 実装がある)。地の色 × 陰りは塗らない。
  //   dst′ = dst·transmit + add、transmit = 1 − a(1 − Tb)、add = a·(照り + 散った光り G)。掛け(pass 1)と足し(pass 2)を別の draw にする。
  if (uTransmitPass.x > 0.5) {
    // P350: 掛けの項(pass 1・3)と足しの項(pass 2・3)。
    bool wantMul = uTransmitPass.x < 1.5 || uTransmitPass.x > 2.5;
    bool wantAdd = uTransmitPass.x > 1.5;
    // 透過の視線の角は芯の法線(V を毛の向きに直交へ射影した向き)で取る: |N_芯·V| = |V − (V·T)T|(厚みを芯で取るのと同じ読み)。
    float facing = clamp(length(V - dot(V, T) * T), 0.0, 1.0);
    float eta = max(uTransmitOptics.x, 1e-3);
    float f0 = (eta - 1.0) * (eta - 1.0) / ((eta + 1.0) * (eta + 1.0));
    float fresnel = clamp(f0 + (1.0 - f0) * pow(max(1.0 - facing, 0.0), max(uTransmitOptics.y, 1e-3)), 0.0, 1.0);
    vec3 C = clamp(uColor, vec3(1e-3), vec3(1.0));
    float thick = max(uTransmitPass.z, 0.0);
    float tint = uTransmitPass.w;
    float h = clamp(uTransmitOptics.z, 0.0, 3.0e38);
    // P348: 透過 Tb は掛けの pass だけが読む(足しの pass では求めない)。
    vec3 Tb = vec3(1.0);
    vec3 glow = vec3(0.0);
    if (uTransmitPass.y > 0.5) {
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
    if (uTransmitPass.x > 2.5) {
      // P350: 層 0 の alpha は 1 − 被覆(掛けで溜めて Π(1 − a_i))。合わせで dst.a′ = 1 − (1 − dst.a)·Π(1 − a_i)(over の積み重ねと同じ)。
      outColor = vec4(mulOut.rgb, 1.0 - mulOut.a);
      outAdd = addOut;
      outSat = vec4(addOut.rgb, 1.0);
    } else {
      outColor = uTransmitPass.x < 1.5 ? mulOut : addOut;
    }
    return;
  }
`}  float rootShade = uShading.x + uShading.y * max(0.0, dot(normalize(vRootNormal), L));
  // P341(issue #659): 先の陰りは糸の標準の式を毛の法線で(hairShade。P341 の前は Kajiya–Kay の拡散 ambient + diffuse·sinL)。
  float tipShade = hairShade(T, L, V, uShading, across);
  float shade = mix(rootShade, tipShade, smoothstep(0.0, 1.0, vQ));
  float occ = hairSelfOcclusion(vWorld, vYarnAxisPoint, vYarnAxis, uHairSelfShadow.x, L, uHairSelfShadow.y);
  shade = hairShadowedShade(shade, uShading.x, occ);
  shade *= 1.0 - clamp(uHairLook.x, 0.0, 1.0) * (1.0 - vQ);
  // P341: 素材の照り(rgb = 足す項、a = 地の色の倍率。標準は (0, 0, 0, 1))。
  vec4 sheen = hairSheen(T, L, V, uColor, uShading, across);
  vec3 color = clamp(uColor * shade * sheen.a + sheen.rgb, 0.0, 1.0);
  outColor = vec4(color * a, a);${t?`
  outEmission = outColor;`:``}
}`,$n=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,er=`#version 300 es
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
}`,tr=`#version 300 es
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
}`,nr=new WeakMap,rr=e=>e.sheen?.material??`standard`,ir=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function ar(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}var or=[`uLight`,`uColor`,`uShading`,`uHairLook`,`uEye`,`uTransmitPass`,`uTransmitOptics`,`uHairSelfShadow`],sr=[`uNodes`,`uViewProj`,`uViewProjInv`,`uViewport`,`uHairWidth`,`uBandDepth`,`uBandSlot`,`uBandEye`],cr=[`uEntries`,`uShape`,`uThreadWidth`,`uRadius`,`uFlowOn`,`uHoleWindow`,`uTuck`,`uTuckClipW`,`uTuckRadius`,`uBandRoot`],lr=[`uCount`,`uFlowMode`,`uReach`,`uCut`,`uRatio`,`uUnit`,`uOne`,`uEUniform`,`uE`],ur=[],dr=[`uNodes`,`uViewProj`,`uShadowShift`,`uLayerMap`,`uLayerShift`,`uLayerSize`,`uHairRadius`,`uLightDir`,`uBand`,`uTauInv`],fr=Ge.hairPrecompute[0],pr=Ge.hairPrecompute.length,mr=Ge.hairPrecompute[0],hr=Ge.hairPrecompute[1],gr=Ge.hairPrecompute[2],_r=17,vr=1<<30;function yr(e,t,n,r){let i=new Map,a=new Map,o=new Map,s=new Map,c,l,u,d=[],f=!1,p={tex:null,rows:0},m={tex:null,rows:0},h=null,g=null,_=0,v=new Int32Array,y=new Float32Array,b=null,x=Et(e),S=Et(e),C=[],w=0,E=()=>Ge.hairPrecompute.map(t=>Z(e,t)),D=()=>Z(e,En),O=()=>Z(e,Dn),k=(t,n,r)=>{let i={};for(let r of n)i[r]=e.getUniformLocation(t,r);e.useProgram(t);for(let[n,i]of r)e.uniform1i(e.getUniformLocation(t,n),i);return{program:t,u:i}},A=(t,n,r,i)=>{let a=ar(e,e.VERTEX_SHADER,t),o=a?ar(e,e.FRAGMENT_SHADER,n):null,s=a&&o?e.createProgram():null;return s&&a&&o&&(e.attachShader(s,a),e.attachShader(s,o),e.linkProgram(s),e.getProgramParameter(s,e.LINK_STATUS))?k(s,r,i):(a&&e.deleteShader(a),o&&e.deleteShader(o),s&&e.deleteProgram(s),null)},j=(t,n,r,i)=>{let a=X(e,{start:()=>Oe(e,t,n,t=>e.linkProgram(t)),adopt:e=>k(e,r,i),sync:()=>A(t,n,r,i)});return d.push(a),a},M=[[`uPoints`,0],[`uHairTable`,En],[`uHairLines`,Dn],[`uFlowIn`,mr],[`uFlowLine`,hr],[`uFlowMat`,gr]],N=(t,n)=>(!t||t.sheen||(t.sheen=new Map(T(n).map(n=>[n,e.getUniformLocation(t.program,n)]))),t),P=(e,t=!1)=>{let a=t?o:i,s=a.get(e);return s||(s=j(Wn(n,r),Qn(e,t),[...cr,...sr,...or],M),a.set(e,s)),N(s.poll(),e)},F=(e,t=!1)=>{let n=t?s:a,r=n.get(e);return r||(r=j(Kn,Qn(e,t),[...sr,...or],I()),n.set(e,r)),N(r.poll(),e)},I=()=>[`uHairA`,`uHairB`,`uHairC`,`uHairD`].map((e,t)=>[e,fr+t]),L=()=>(l??=j(Xn(n,r),Zn,[...cr,...dr],M),l.poll()),R=()=>(u??=j(Xn(n,r,!0),Zn,[...dr],I()),u.poll()),z=()=>(c??=j(qn,Jn(n,r),[...cr,`uTotal`],M),c.poll()),B=null,V=!1,H=!1,U=null,ee=!1,W=!1,G=()=>{ee||(ee=!0,U=e.getExtension(`OES_draw_buffers_indexed`),U||K())},te,ne,re=Et(e),ie=Ge.hairPrecompute,ae=()=>[e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1,e.COLOR_ATTACHMENT2],oe=()=>(te??=j($n,er,ur,[[`uLayerMul`,ie[0]],[`uLayerAdd`,ie[1]],[`uLayerSat`,ie[2]]]),te.poll()),se=()=>(ne??=j($n,tr,[],[[`uLayerDepth`,ie[0]],[`uLayerDst`,ie[1]]]),ne.poll()),K=()=>{if(V=!0,B){for(let t of new Set([B.draw,B.resolve,B.screenCopy]))e.deleteFramebuffer(t);for(let t of[...B.targets,B.depthTex,B.dstTex])e.deleteTexture(t);for(let t of B.buffers)e.deleteRenderbuffer(t);B=null}},ce=()=>e.getContextAttributes()?.stencil!==!1,le=()=>e.getContextAttributes()?.alpha!==!1,ue=(t,n,r,i,a,o)=>{e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,i,n,r,0,a,o,null)},de=(t,n,r)=>{e.activeTexture(Z(e,ie[0]));for(let i of t.targets)ue(i,n,r,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE);le()?ue(t.dstTex,n,r,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE):ue(t.dstTex,n,r,e.RGB8,e.RGB,e.UNSIGNED_BYTE),ce()?ue(t.depthTex,n,r,e.DEPTH24_STENCIL8,e.DEPTH_STENCIL,e.UNSIGNED_INT_24_8):ue(t.depthTex,n,r,e.DEPTH_COMPONENT24,e.DEPTH_COMPONENT,e.UNSIGNED_INT),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0);let[i,...a]=t.buffers;e.bindRenderbuffer(e.RENDERBUFFER,i),t.samples>0?e.renderbufferStorageMultisample(e.RENDERBUFFER,t.samples,e.DEPTH_COMPONENT24,n,r):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,n,r);for(let i of a)e.bindRenderbuffer(e.RENDERBUFFER,i),e.renderbufferStorageMultisample(e.RENDERBUFFER,t.samples,e.RGBA8,n,r);e.bindRenderbuffer(e.RENDERBUFFER,null),t.width=n,t.height=r},fe=()=>{e.bindFramebuffer(e.FRAMEBUFFER,null);let t=Number(e.getParameter(e.SAMPLES))||0;if(t<=0)return 0;let n=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA8,e.SAMPLES);return Math.max(0,n?Math.min(t,n[0]??0):t)},pe=()=>{if(V)return null;if(G(),!U)return K(),null;let t=oe(),n=se();if(t===null||n===null)return K(),null;if(t===void 0||n===void 0)return null;let r=e.drawingBufferWidth,i=e.drawingBufferHeight,a;if(B)a=re.status(),a&&(B.width!==r||B.height!==i)&&de(B,r,i);else{let t=fe(),n=e.createFramebuffer(),o=t>0?e.createFramebuffer():n,s=e.createFramebuffer(),c=Array.from({length:3},()=>e.createTexture()),l=e.createTexture(),u=e.createTexture(),d=Array.from({length:t>0?4:1},()=>e.createRenderbuffer());if(!n||!o||!s||!l||!u||c.some(e=>!e)||d.some(e=>!e))return V=!0,null;let f={draw:n,resolve:o,screenCopy:s,targets:c,depthTex:l,dstTex:u,buffers:d,samples:t,width:0,height:0};B=f,de(f,r,i);let p=ae();if(e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,u,0),e.framebufferTexture2D(e.FRAMEBUFFER,ce()?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,e.TEXTURE_2D,l,0),t>0){e.bindFramebuffer(e.FRAMEBUFFER,o);for(let[t,n]of f.targets.entries())e.framebufferTexture2D(e.FRAMEBUFFER,p[t],e.TEXTURE_2D,n,0)}e.bindFramebuffer(e.FRAMEBUFFER,n),e.drawBuffers(p);for(let n=0;n<3;n+=1)t>0?e.framebufferRenderbuffer(e.FRAMEBUFFER,p[n],e.RENDERBUFFER,f.buffers[1+n]):e.framebufferTexture2D(e.FRAMEBUFFER,p[n],e.TEXTURE_2D,f.targets[n],0);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,f.buffers[0]),a=re.made(n),e.bindFramebuffer(e.FRAMEBUFFER,null)}return a===!1?(K(),null):a?B:null},q=t=>{let n=se();if(!n)return!1;let r=t.width,i=t.height;if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,t.screenCopy),!H)for(let t=0;t<16&&e.getError()!==0;t+=1);return e.blitFramebuffer(0,0,r,i,0,0,r,i,e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT,e.NEAREST),!H&&(H=!0,e.getError()!==0)?(e.bindFramebuffer(e.FRAMEBUFFER,null),!1):(e.bindFramebuffer(e.FRAMEBUFFER,t.draw),e.useProgram(n.program),e.activeTexture(Z(e,ie[0])),e.bindTexture(e.TEXTURE_2D,t.depthTex),e.activeTexture(Z(e,ie[1])),e.bindTexture(e.TEXTURE_2D,t.dstTex),e.activeTexture(e.TEXTURE0),e.bindVertexArray(null),e.disable(e.BLEND),e.colorMask(!0,!0,!0,!0),e.enable(e.DEPTH_TEST),e.depthFunc(e.ALWAYS),e.depthMask(!0),e.drawArrays(e.TRIANGLES,0,3),e.depthFunc(e.LESS),e.disable(e.DEPTH_TEST),me(),e.bindFramebuffer(e.FRAMEBUFFER,null),!0)},me=()=>{for(let t of ie)e.activeTexture(Z(e,t)),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},he=t=>{if(t.samples<=0)return;let n=ae();e.bindFramebuffer(e.READ_FRAMEBUFFER,t.draw),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,t.resolve);for(let r=0;r<3;r+=1)e.readBuffer(n[r]),e.drawBuffers(n.map((t,n)=>n===r?t:e.NONE)),e.blitFramebuffer(0,0,t.width,t.height,0,0,t.width,t.height,e.COLOR_BUFFER_BIT,e.NEAREST);e.bindFramebuffer(e.FRAMEBUFFER,null)},J=t=>{let n=oe();if(n){e.useProgram(n.program);for(let[n,r]of t.targets.entries())e.activeTexture(Z(e,ie[n])),e.bindTexture(e.TEXTURE_2D,r);e.activeTexture(e.TEXTURE0),e.disable(e.BLEND),e.drawArrays(e.TRIANGLES,0,3),me()}},ge=t=>{if(b&&t<=w)return x.status();if(!e.getExtension(`EXT_color_buffer_float`))return!1;for(let t of C)e.deleteTexture(t);C=[],w=t,e.activeTexture(E()[0]);for(let n=0;n<pr;n+=1){let n=e.createTexture();if(!n)break;C.push(n),e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,On,t,0,e.RGBA,e.FLOAT,null)}if(e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),C.length<pr||(b??=e.createFramebuffer(),!b))return!1;e.bindFramebuffer(e.FRAMEBUFFER,b);let n=[e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1,e.COLOR_ATTACHMENT2,e.COLOR_ATTACHMENT3];for(let t=0;t<pr;t+=1)e.framebufferTexture2D(e.FRAMEBUFFER,n[t],e.TEXTURE_2D,C[t],0);e.drawBuffers(n);let r=x.made(b);return e.bindFramebuffer(e.FRAMEBUFFER,null),r},_e=()=>{f=!0;for(let t of C)e.deleteTexture(t);C=[],w=0,b&&e.deleteFramebuffer(b),b=null},ve=(t,n,r,i)=>{let a=Math.ceil(i/Nn),o=r+a,s=Math.max(1,Math.ceil(o/On));e.activeTexture(D()),v.length<On*s*4&&(v=new Int32Array(On*s*4)),!t.tex||s>t.rows?(t.tex&&e.deleteTexture(t.tex),t.tex=e.createTexture(),t.rows=s,e.bindTexture(e.TEXTURE_2D,t.tex),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32I,On,s,0,e.RGBA_INTEGER,e.INT,null)):e.bindTexture(e.TEXTURE_2D,t.tex),v.fill(0,0,On*s*4),v.set(n.subarray(0,r*4));let c=0,l=e=>{for(;c+1<r&&n[(c+1)*4]<=e;)c+=1;return c};for(let e=0;e<a;e+=1){let t=(r+e)*4;v[t]=l(e*Nn),v[t+1]=l(Math.min((e+1)*Nn,i)-1)}e.texSubImage2D(e.TEXTURE_2D,0,0,0,On,s,e.RGBA_INTEGER,e.INT,v.subarray(0,On*s*4))},ye=t=>{let n=Math.max(1,Math.ceil(t/On));e.activeTexture(O()),!g||n>_?(g&&e.deleteTexture(g),g=e.createTexture(),_=n,e.bindTexture(e.TEXTURE_2D,g),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,On,n,0,e.RGBA,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,g),e.texSubImage2D(e.TEXTURE_2D,0,0,0,On,n,e.RGBA,e.FLOAT,y.subarray(0,On*n*4))},be=(t,n,r,i,a)=>{let o=i.threadWidth;e.uniform1i(t.uEntries??null,Math.max(1,n)),e.uniform3f(t.uShape??null,r.length,r.curl,r.lean),e.uniform1f(t.uThreadWidth??null,o),e.uniform1f(t.uRadius??null,o/2),e.uniform1i(t.uFlowOn??null,+!!a.on),e.uniform1f(t.uHoleWindow??null,a.on?a.window:0);let s=i.tuck,c=s&&typeof s.ratio==`number`&&Number.isFinite(s.ratio)&&s.ratio>0?s.ratio:0;if(e.uniform1f(t.uTuck??null,c),c>0&&s){let n=i.viewProj;e.uniform4f(t.uTuckClipW??null,n[3],n[7],n[11],n[15]),e.uniform3f(t.uTuckRadius??null,ir(i.pixelScale,i.transform),ir(s.widen,0),ir(s.minRadius,0))}let l=i.band;e.uniform3f(t.uBandRoot??null,+!!l,l?ir(l.halfWidth,0):0,l?ir(l.thickness,0):0)},xe={on:!1,window:0},Se=!1,Y,Ce,we=null,Te=null,Ee=null,De=null,ke=0,Ae=0,je=0,Me=null,Ne=new Float32Array,Pe=new Float32Array,Fe=null,Ie=new Float32Array,Le=null,Re=null,ze=0,Be=null,Ve=(t,n,r,i,a)=>{e.activeTexture(Z(e,t));let o=n,s=r;return!o||a>s?(o&&e.deleteTexture(o),o=e.createTexture(),s=a,e.bindTexture(e.TEXTURE_2D,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,On,a,0,e.RGBA,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,o),i&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,On,a,e.RGBA,e.FLOAT,i.subarray(0,On*a*4)),e.bindTexture(e.TEXTURE_2D,null),[o,s]},He=(e,t)=>{if(!e||t<=0||e.stretches.length!==t||e.l0.length!==t)return!1;let n=e.order.length;if(n<=0||e.starts.length<2)return!1;for(let r=0;r<n;r+=1){let n=e.order[r];if(!Number.isInteger(n)||n<0||n>=t)return!1}for(let t=0;t<e.starts.length;t+=1){let r=e.starts[t];if(!Number.isInteger(r)||r<0||r>n||t>0&&r<e.starts[t-1])return!1}return!0},Ue=(t,n)=>{let r=Fe;if(r!==null&&r.n===n&&ot(r.l0,t.l0,n)&&ot(r.order,t.order,t.order.length)&&ot(r.starts,t.starts,t.starts.length))return!1;let i=t.order.length,a=Float64Array.from(t.l0),o=Int32Array.from(t.order),s=Int32Array.from(t.starts);Fe={n,l0:a,order:o,starts:s};let c=Math.max(1,Math.ceil(2*i/On));Ne.length<On*c*4&&(Ne=new Float32Array(On*c*4)),Ne.fill(0);let l=Math.max(1,Math.ceil(n/On));Pe.length<On*l*4&&(Pe=new Float32Array(On*l*4)),Pe.fill(0);for(let e=0;e<n;e+=1)Pe[e*4]=-1,Pe[e*4+3]=a[e];for(let e=0;e<i;e+=1){let t=e*8;Ne[t]=a[o[e]],Ne[t+2]=o[e],Ne[t+5]=e,Ne[t+6]=e+1}for(let e=0;e+1<s.length;e+=1){let t=s[e],n=s[e+1],r=t;for(;r<n&&!(a[o[r]]>0);)r+=1;let i=n-1;for(;i>=r&&!(a[o[i]]>0);)--i;let c=0;for(let e=t;e<n;e+=1){let s=o[e],l=Math.fround(c),u=e*8;Ne[u+3]=l,Ne[u+4]=c-l,Ne[u+5]=t,Ne[u+6]=n,Pe[s*4]=e,Pe[s*4+1]=r,Pe[s*4+2]=i+1,c+=a[s]}}return[Te,Ae]=Ve(hr,Te,Ae,Pe,l),[we,ke]=Ve(mr,we,ke,Ne,c),e.activeTexture(e.TEXTURE0),Ie=new Float32Array,Le=null,!0},We=(t,n,r)=>{let i=Math.fround(t.stretches[0]),a=!0;for(let e=1;e<n;e+=1)if(!Object.is(Math.fround(t.stretches[e]),i)){a=!1;break}if(a){let e=r||Le===null||!Object.is(Le,i);return Le=i,Ie=new Float32Array,e}let o=r||Le!==null||Ie.length!==n;Le=null,Ie.length!==n&&(Ie=new Float32Array(n));for(let e=0;e<n;e+=1){let n=Math.fround(t.stretches[e]);Object.is(Ie[e],n)||(Ie[e]=n,o=!0)}if(!o)return!1;let s=Math.max(1,Math.ceil(n/On));e.activeTexture(Z(e,hr)),!Re||s>ze?(Re&&e.deleteTexture(Re),Re=e.createTexture(),ze=s,e.bindTexture(e.TEXTURE_2D,Re),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.R32F,On,s,0,e.RED,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,Re);let c=Math.floor(n/On),l=n-c*On;return c>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,On,c,e.RED,e.FLOAT,Ie,0),l>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,c,l,1,e.RED,e.FLOAT,Ie,c*On),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),!0},Ke=t=>{if(Me&&Ee&&De&&t<=je)return S.status();if(!e.getExtension(`EXT_color_buffer_float`)||([Ee]=Ve(gr,Ee,0,null,t),[De]=Ve(gr,De,0,null,t),e.activeTexture(e.TEXTURE0),je=t,Me??=e.createFramebuffer(),!Ee||!De||!Me))return!1;e.bindFramebuffer(e.FRAMEBUFFER,Me),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,De,0),e.drawBuffers([e.COLOR_ATTACHMENT0]);let n=S.made(Me);return e.bindFramebuffer(e.FRAMEBUFFER,null),n},Je=()=>{Y??=j(qn,Bn,lr,[[`uFlowIn`,mr],[`uFlowE`,hr]]);let e=Y.poll();Ce??=j(qn,Vn,lr,[[`uFlowIn`,mr],[`uFlowGain`,hr]]);let t=Ce.poll();if(e!==void 0&&t!==void 0)return e&&t?{gain:e,mat:t}:null},Ye=(t,n)=>{let r=t.flow,i=t.items.count;if(Se||!He(r,i))return xe;let a=Je();if(a===void 0)return xe;let o=r.order.length,s=Math.max(1,Math.ceil(o/On)),c=a?Ke(s):!1;if(c===void 0)return e.activeTexture(e.TEXTURE0),xe;if(!a||!c)return Se=!0,e.activeTexture(e.TEXTURE0),xe;let l=Ue(r,i),u=We(r,i,l),d=typeof t.flowReach==`number`?t.flowReach:NaN,f=d>0?d===1/0?2:1:0,p=f===1?Math.min(vr,Math.floor(_r*d)):0,m=r.mode===`ratio`,h=r.unit,g={mode:f,reach:f===1?d:0,cut:p,ratio:m,unit:m?0:h},_=Be;if(!(!u&&_!==null&&_.mode===g.mode&&Object.is(_.reach,g.reach)&&_.cut===g.cut&&_.ratio===g.ratio&&Object.is(_.unit,g.unit))){Be=null,e.bindFramebuffer(e.FRAMEBUFFER,Me),e.viewport(0,0,On,s),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0),e.activeTexture(Z(e,mr)),e.bindTexture(e.TEXTURE_2D,we);let t=Le!==null;e.activeTexture(Z(e,hr)),e.bindTexture(e.TEXTURE_2D,t?null:Re),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ee,0),e.useProgram(a.gain.program);let r=a.gain.u;e.uniform1i(r.uEUniform??null,+!!t),e.uniform1f(r.uE??null,t?Le:0),e.uniform1i(r.uCount??null,o),e.uniform1i(r.uFlowMode??null,f),e.uniform1f(r.uReach??null,f===1?d:1),e.uniform1i(r.uCut??null,p),e.uniform1i(r.uRatio??null,+!!m),e.uniform1f(r.uUnit??null,Number.isFinite(h)?h:0),e.uniform1f(r.uOne??null,1),n||e.drawArrays(e.TRIANGLES,0,3),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,De,0),e.activeTexture(Z(e,hr)),e.bindTexture(e.TEXTURE_2D,Ee),e.useProgram(a.mat.program);let i=a.mat.u;e.uniform1i(i.uCount??null,o),e.uniform1i(i.uFlowMode??null,f),e.uniform1f(i.uOne??null,1),n||e.drawArrays(e.TRIANGLES,0,3),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(Z(e,mr)),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),n||(Be=g)}return e.activeTexture(e.TEXTURE0),{on:!0,window:typeof t.holeWindow==`number`&&Number.isFinite(t.holeWindow)&&t.holeWindow>0?t.holeWindow:0}},Xe=t=>{t.on&&(e.activeTexture(Z(e,mr)),e.bindTexture(e.TEXTURE_2D,we),e.activeTexture(Z(e,hr)),e.bindTexture(e.TEXTURE_2D,Te),e.activeTexture(Z(e,gr)),e.bindTexture(e.TEXTURE_2D,De),e.activeTexture(e.TEXTURE0))},Ze=t=>{if(t.on){for(let t of[mr,hr,gr])e.activeTexture(Z(e,t)),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)}},Qe=null,$e=null,et=!!e.getExtension(`EXT_color_buffer_float`),tt=null,nt=null,rt=null,it=null,at=new Float32Array,ot=(e,t,n)=>{if(e.length!==n||t.length<n)return!1;for(let r=0;r<n;r+=1)if(!Object.is(e[r],t[r]))return!1;return!0},st=(e,t,n)=>{if(e.length!==n||t.length<n)return!1;let r=new Uint32Array(e.buffer,e.byteOffset,n),i=new Uint32Array(t.buffer,t.byteOffset,n);for(let e=0;e<n;e+=1)if(r[e]!==i[e])return!1;return!0},ct=(e,t)=>{let{items:n,fuzz:r}=e,i=n.count;at.length<i*4&&(at=new Float32Array(i*4));for(let t=0;t<i;t+=1){let r=n.start[t],i=n.start[t+1]-1;at[t*4]=n.center[r*3]-e.offsetX,at[t*4+1]=n.center[r*3+1]-e.offsetY,at[t*4+2]=n.center[i*3]-e.offsetX,at[t*4+3]=n.center[i*3+1]-e.offsetY}let a=tt;return a!==null&&a.count===i&&Object.is(a.amount,r.amount)&&Object.is(a.threadWidth,t)&&ot(a.start,n.start,i+1)&&st(a.needles,at,i*4)},lt=new Float32Array(16),ut=()=>{for(let t=0;t<pr;t+=1)e.activeTexture(E()[t]),e.bindTexture(e.TEXTURE_2D,C[t])},dt=t=>{if(e.activeTexture(D()),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(O()),e.bindTexture(e.TEXTURE_2D,null),t)for(let t=0;t<pr;t+=1)e.activeTexture(E()[t]),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},ft=null,pt=null,mt,ht=()=>(mt===void 0&&(mt=e.getExtension(`EXT_color_buffer_float`)?xn(e,On,n,r,Mn):null),mt),gt=!1,_t=(t,n,r,i)=>{let{orders:a,index:o}=t;if(!(Number.isInteger(o)&&o>=0&&o<a.length)||a.some(e=>e.length<r))return null;let s=ft;if(!(s!==null&&s.n===r&&s.orders.length===a.length&&s.orders.every((e,t)=>e===a[t])&&ot(s.slots,n,n.length))){let t=s?.tables??[];for(let n=a.length;n<t.length;n+=1)t[n].tex&&e.deleteTexture(t[n].tex);t.length=Math.min(t.length,a.length);for(let e=0;e<a.length;e+=1)t[e]??={tex:null,rows:0,entries:0,total:0};let o=`cpu`,c=pt!==null&&pt.orders===a&&pt.orders.length===a.length?pt.source:null,l=c&&i&&gt&&g&&r>0?ht():null;if(l){let e=l.ready();if(e===void 0)return`pending`;if(e){let e=0,i=0;for(let t=0;t<r;t+=1)n[t]>0&&(e+=1,i+=n[t]);if(l.build(c,a.length,g,jn,r,e,i,t)){for(let n of t)n.entries=e,n.total=i;o=`gpu`}}}if(o===`cpu`)for(let e=0;e<a.length;e+=1){let i=yt(a[e].length===r?a[e]:Array.prototype.slice.call(a[e],0,r),n),o=i.table.length/4,s=t[e];ve(s,i.table,Math.max(1,o),i.total),s.entries=o,s.total=i.total}e.activeTexture(D()),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),ft={orders:a.slice(),n:r,slots:Int32Array.from(n),tables:t,built:o}}return ft.tables[o]},vt=(t,n)=>{let{items:r,fuzz:i}=t,a=t.threadWidth,o=a/2+3*Math.max(0,ir(i.length,0))*a+St({amount:i.amount,length:ir(i.length,0),curl:ir(i.curl,0),lean:ir(i.lean,0),width:ir(i.width,0),tolerance:ir(i.tolerance,0)},a)+Math.max(0,ir(i.width,0))*a,s=He(t.flow,r.count)?t.flow:null,c=e.drawingBufferWidth,l=e.drawingBufferHeight,u=t.lineBoxes&&t.lineBoxes.length===r.count*6?t.lineBoxes:pn(r),d=it;if(d&&ot(d.boxes,u,u.length)&&ot(d.slots,n,n.length)&&(s?d.order!==null&&d.starts!==null&&ot(d.order,s.order,s.order.length)&&ot(d.starts,s.starts,s.starts.length):d.order===null)&&d.width===c&&d.height===l&&Object.is(d.pad,o)&&ot(d.viewProj,t.viewProj,16))return d.result;let f=mn({sections:s?{order:s.order,starts:s.starts}:null,items:r,slots:n,viewProj:t.viewProj,pad:o,viewport:[c,l],marginPx:4,boxes:u});return it={boxes:Float64Array.from(u),slots:Int32Array.from(n),order:s?Float64Array.from(s.order):null,starts:s?Float64Array.from(s.starts):null,viewProj:Float32Array.from(t.viewProj),width:c,height:l,pad:o,result:f},f},xt=(n,r,i=!1,a=!1)=>{Qe=null;let{items:o,fuzz:s}=n,c=n.threadWidth,l=ct(n,c)?null:bt(o,{offsetX:n.offsetX,offsetY:n.offsetY,amount:s.amount,threadWidth:c,order:n.order}),u=l?l.count:tt.slots,d=n.orderSet?_t(n.orderSet,u,o.count,l===null):null;if(d===`pending`)return null;let _=d,v=i&&!n.exact&&_===null&&!n.orderSet?vt(n,u):null,x=v??u,S=v?m:p,C=v?rt:nt,w=_!==null||C!==null&&ot(C.slots,x,x.length)&&ot(C.order,n.order,n.order.length)?null:l&&!v?{table:l.table,total:l.total}:yt(n.order,x),T=_?_.entries:w?w.table.length/4:C.entries,E=_?_.total:w?w.total:C.total,k=null,A=null;if((n.path??`precompute`)===`precompute`&&!f){let e=F(rr(n),a);a&&e===null&&(e=F(rr(n)));let t=e===null?null:z();if(e===void 0||t===void 0)return null;k=e,A=t,k&&A||(k=null,A=null,f=!0)}let j=Math.max(1,Math.ceil(Math.max(1,E)/On)),M=!k||ge(j);if(M===void 0)return null;k&&!M&&(_e(),k=null,A=null);let N=k??P(rr(n),a);if(a&&N===null&&(N=P(rr(n))),!N)return null;let I={amount:s.amount,length:ir(s.length,0),curl:ir(s.curl,0),lean:ir(s.lean,0),width:ir(s.width,0),tolerance:ir(s.tolerance,0)},L=n.probe?.nodes,R=typeof L==`number`&&Number.isInteger(L)&&L>0?L:Math.min(wt(I,c,n.nearScale),Fn*wt(I,c,1)),B=2*R+2,V=o.count,H=Math.max(1,jn*V);if(e.bindVertexArray(t),_)h=_.tex,e.activeTexture(D()),e.bindTexture(e.TEXTURE_2D,h);else if(w){ve(S,w.table,Math.max(1,T),E);let e={order:Float64Array.from(n.order),slots:Int32Array.from(x),entries:T,total:E};v?rt=e:nt=e,h=S.tex}else h=S.tex,e.activeTexture(D()),e.bindTexture(e.TEXTURE_2D,h);if(l){let e=Math.max(1,Math.ceil(H/On));y.length<On*e*4&&(y=new Float32Array(On*e*4)),y.fill(0,0,On*e*4);for(let e=0;e<V;e+=1){let t=e*jn*4;y[t]=l.needles[e*4],y[t+1]=l.needles[e*4+1],y[t+2]=l.needles[e*4+2],y[t+3]=l.needles[e*4+3],y[t+4]=l.expect[e],y[t+5]=l.fade[e],y[t+6]=o.start[e],y[t+7]=o.start[e+1]-o.start[e]}ye(H),gt=!0;for(let e=0;e<V;e+=1){let t=Math.fround(l.expect[e]);if((t>0&&Number.isFinite(t)?Math.ceil(t):0)!==l.count[e]){gt=!1;break}}tt={count:V,start:Float64Array.from({length:V+1},(e,t)=>o.start[t]),needles:at.slice(0,V*4),amount:s.amount,threadWidth:c,slots:Int32Array.from(l.count)}}else e.activeTexture(O()),e.bindTexture(e.TEXTURE_2D,g);e.activeTexture(e.TEXTURE0);let U=Ye(n,r);if(Xe(U),k&&A&&b){e.useProgram(A.program),be(A.u,T,I,n,U),e.uniform1i(A.u.uTotal??null,E),e.bindFramebuffer(e.FRAMEBUFFER,b),e.viewport(0,0,On,j),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0);let t=!r&&E>0&&n.probe?.precompute!==!1;t&&e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),Ze(U),ut(),e.activeTexture(e.TEXTURE0),t&&n.onPrecompute&&n.onPrecompute({framebuffer:b,width:On,rows:j,total:E,order:n.order})}return Qe={frame:n,hair:N,pre:k!==null,entries:T,total:E,shape:I,nodes:R,perHair:B,flow:U},Qe},Ct=(e,t)=>{let n=ir(e.pixelScale,e.transform);return Math.max(0,t.width)*e.threadWidth*n},Tt=n=>{e.bindVertexArray(t),e.activeTexture(D()),e.bindTexture(e.TEXTURE_2D,h),e.activeTexture(O()),e.bindTexture(e.TEXTURE_2D,g),n.pre?ut():Xe(n.flow),e.activeTexture(e.TEXTURE0)};return{draw:(t,n,r)=>{let i=r?.emissionTarget,a=t.transmission!==void 0&&!n;a&&G(),n||(W=a&&U===null);let o;if(Qe&&Qe.frame===t?(o=Qe,Tt(o)):o=xt(t,n,!0,i!==void 0),Qe=r?.keep&&o?o:null,$e=null,!o)return;let{hair:s,pre:c,shape:l,nodes:u,perHair:d,total:f}=o,p=null;a&&U&&!V&&f>0&&d*f>(t.layerAbove??NaN)&&(p=pe(),p&&!q(p)&&(K(),p=null),Tt(o)),$e=c?`precompute`:`vertex`;let{fuzz:m}=t,h=s.u;e.useProgram(s.program),c||be(h,o.entries,l,t,o.flow),e.uniform1i(h.uNodes??null,u),e.uniformMatrix4fv(h.uViewProj??null,!1,t.viewProj),qe(t.viewProj,lt),e.uniformMatrix4fv(h.uViewProjInv??null,!1,lt);let g=e.drawingBufferWidth,_=e.drawingBufferHeight,v=Ct(t,l),y=Math.min(1,Math.max(0,ir(m.opacity,1)));e.uniform2f(h.uViewport??null,g,_),e.uniform2f(h.uHairWidth??null,v,y),e.uniform3f(h.uLight??null,t.light[0],t.light[1],t.light[2]),e.uniform2f(h.uHairSelfShadow??null,t.band||t.transmission?0:t.threadWidth/2,t.lightSizeTangent??0),e.uniform3f(h.uColor??null,t.color[0],t.color[1],t.color[2]),e.uniform2f(h.uShading??null,t.ambient,t.diffuse),e.uniform2f(h.uHairLook??null,ir(m.rootDark,0),+!!t.seam);for(let[n,r]of Object.entries(t.sheen?.uniforms??{})){let t=s.sheen?.get(n);t&&(r.length===1?e.uniform1f(t,r[0]):r.length===2?e.uniform2f(t,r[0],r[1]):r.length===3?e.uniform3f(t,r[0],r[1],r[2]):r.length===4&&e.uniform4f(t,r[0],r[1],r[2],r[3]))}e.uniform4f(h.uEye??null,t.eye[0],t.eye[1],t.eye[2],t.eye[3]);let b=t.transmission,x=Math.max(0,ir(l.width,0)),S=+(b?.form===`band`),C=b?ir(b.tint,0):0;if(b){let t=Number.isNaN(b.haze)||!(b.haze>0)?0:Math.min(b.haze,3e38);e.uniform4f(h.uTransmitOptics??null,ir(b.eta,1),ir(b.edge,1),t,0)}let w=t=>{let n=t>0?[t,S,x,C]:[0,0,0,0],r=n.join(`,`);(nr.get(s.program)??`0,0,0,0`)!==r&&(nr.set(s.program,r),e.uniform4f(h.uTransmitPass??null,n[0],n[1],n[2],n[3]))},T=t.band?.depth;e.uniform4f(h.uBandDepth??null,T?T.top?1:2:0,T?T.zMax:0,T?T.hi:0,T?T.lo:0),e.uniform1f(h.uBandSlot??null,T?T.slot:0),e.uniform4f(h.uBandEye??null,T?T.row[0]:0,T?T.row[1]:0,T?T.row[2]:0,T?T.row[3]:0);let E=t=>{e.enable(e.DEPTH_TEST),e.depthFunc(t?e.GREATER:e.LESS),e.depthMask(!1),e.colorMask(!0,!0,!0,!0),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD)},D=()=>{if(n||f<=0)return;let r=t.probe?.raster;r===`discard`&&e.enable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,1,1),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,d,f),r===`discard`&&e.disable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,g,_)},O=t=>{e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),t&&e.depthFunc(e.LESS),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),dt(c),c||Ze(o.flow),e.bindVertexArray(null)};e.bindFramebuffer(e.FRAMEBUFFER,i??null),E(r?.behind);let k=null;if(p&&U&&f>0){let t=U;e.bindFramebuffer(e.FRAMEBUFFER,p.draw),w(3),t.blendFuncSeparateiOES(0,e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA),t.blendFuncSeparateiOES(1,e.ONE,e.ONE,e.ONE,e.ONE),t.blendFuncSeparateiOES(2,e.ONE,e.ONE,e.ONE,e.ONE),D(),e.bindFramebuffer(e.FRAMEBUFFER,null),k=p}k||(b?(w(1),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ONE,e.ONE_MINUS_SRC_ALPHA),D(),w(2),e.blendFuncSeparate(e.ONE,e.ONE,e.ONE,e.ONE),D()):(w(0),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA),i&&e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),D(),i&&e.drawBuffers([e.COLOR_ATTACHMENT0]))),O(r?.behind),k&&(he(k),J(k))},drawLayer:(t,n)=>{let r=(t.path??`precompute`)===`precompute`&&!t.exact,i=r?R():null;if(i===void 0)return!1;let a=xt(r&&i?t:{...t,path:`vertex`},!1);if(Qe=null,!a)return!1;let o=a.pre&&i?i:L();if(!o)return dt(a.pre),a.pre||Ze(a.flow),e.bindVertexArray(null),!1;let s=o.u;e.useProgram(o.program),a.pre||be(s,a.entries,a.shape,t,a.flow);let c=Math.max(1,Math.floor(ir(n.segments,1)));e.uniform1i(s.uNodes??null,c),e.uniformMatrix4fv(s.uViewProj??null,!1,t.viewProj);let[l,u,d]=t.light,f=Number.isFinite(d)&&d>0;e.uniform3f(s.uShadowShift??null,f?l/d:0,f?u/d:0,+!!f),e.uniform4f(s.uLayerMap??null,n.viewport[0],n.viewport[1],n.scale,n.margin),e.uniform2f(s.uLayerShift??null,ir(n.shift?.[0],0),ir(n.shift?.[1],0)),e.uniform2f(s.uLayerSize??null,n.width,n.height),e.uniform2f(s.uHairRadius??null,.5*Math.max(0,a.shape.width)*t.threadWidth,Math.min(1,Math.max(0,ir(t.fuzz.opacity,1))));let p=Math.hypot(l,u);if(e.uniform2f(s.uLightDir??null,p>0?l/p:1,p>0?u/p:0),e.uniform2f(s.uBand??null,ir(n.z0,0),ir(n.logRho,0)),e.uniform1f(s.uTauInv??null,n.tauScale>0?1/n.tauScale:1),e.bindFramebuffer(e.FRAMEBUFFER,n.framebuffer),e.viewport(0,0,n.width,n.height),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0),e.clearBufferfv(e.COLOR,0,[0,0,0,0]),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ONE),a.total>0){let r=t.probe?.shadowRaster;r===`discard`&&e.enable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,1,1),e.drawArraysInstanced(e.TRIANGLES,0,6*c,a.total),r===`discard`&&e.disable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,n.width,n.height)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.disable(e.BLEND),dt(a.pre),a.pre||Ze(a.flow),e.bindVertexArray(null),!0},failed:()=>[...i.values()].some(e=>e.peek()===null),hairLayerMissing:()=>W,pending:()=>d.some(e=>e.pending())||(mt?.pending()??!1)||x.pending()||S.pending()||re.pending(),settle:()=>[...d.map(e=>e.settle()),mt?.settle()??!0,x.settle(),S.settle(),re.settle()].every(Boolean),warm:(e,t)=>{let n=t??`standard`;(e??`precompute`)===`precompute`&&!f?F(n)!==null&&z():P(n)},bodyPath:()=>$e,layerFormat:()=>et?`rgba16f`:`rgba8`,prepareOrderSet:(t,n,r)=>{r&&(pt={orders:t,source:r});let i=tt;if(i===null||i.count!==n||t.length===0)return!1;let a=ft,o=_t({orders:t,index:0},i.slots,n,!0);return ft!==a&&ft?.built===`gpu`&&e.flush(),o!==null&&o!==`pending`},warmOrderSet:()=>{ht()?.ready()},orderTables:()=>{let t=ft;if(t===null)return null;let n=t=>{let n=new Int32Array(On*t.rows*4);if(!t.tex)return n;let r=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.tex,0),e.readPixels(0,0,On,t.rows,e.RGBA_INTEGER,e.INT,n),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(r),n};return{built:t.built,slots:Int32Array.from(t.slots),orders:t.orders.map(e=>Int32Array.from(Array.prototype.slice.call(e,0,t.n))),tables:t.tables.map(e=>({entries:Math.max(1,e.entries),total:e.total,texels:n(e)})),bucketShift:Mn}}}}var br=1,xr=65536,Sr=`
vec4 hairShadowOpacity(vec4 tau) {
  tau = mix(vec4(0.0), tau, greaterThan(tau, vec4(0.0)));
  float sum = dot(tau, vec4(1.0));
  if (sum == 0.0) return vec4(0.0);
  if (isinf(sum)) {
    bvec4 infinite = isinf(tau);
    if (any(infinite)) {
      tau = mix(vec4(0.0), vec4(1.0), infinite);
    } else {
      float peak = max(max(tau.x, tau.y), max(tau.z, tau.w));
      tau = tau / peak;
    }
    return tau / dot(tau, vec4(1.0));
  }
  // S が小さいときは (1 − exp(−S)) / S のテイラー展開で桁落ちを避ける。
  float scale = sum < 1e-3 ? 1.0 - sum * (0.5 - sum / 6.0) : (1.0 - exp(-sum)) / sum;
  return tau * scale;
}
`;function Cr(e,t){if(!(Number.isFinite(e)&&e>0&&Number.isFinite(t)&&t>e))return 0;let n=t/e;return(Number.isFinite(n)?Math.log(n):Math.log(t)-Math.log(e))/3}function wr(e){let t=Ze*e.tanBeta*e.scale,n=e.downscale*e.sinElevation;if(!(t>0)||!(n>0))return 1/0;let r=n/t;return Number.isFinite(r)&&r>0?r:1/0}function Tr(e){return e.zLimit+e.radius+3*e.length*(1+1.2*e.curl)}function Er(e){let{lo:t,hi:n}=e.bounds,[r,i,a]=[e.light[0],e.light[1],e.light[2]],o=Math.max(0,e.zTop,n[2]),s=Number.isFinite(a)&&a>0,c=s?r/a*o:0,l=s?i/a*o:0,u=e.sinElevation,d=e.tanBeta>0?u>0?Ze*o*e.tanBeta/(u*u):1/0:0,f=Math.min(t[0],t[0]-c)-d,p=Math.max(n[0],n[0]-c)+d,m=Math.min(t[1],t[1]-l)-d,h=Math.max(n[1],n[1]-l)+d;if(![f,p,m,h,c,l].every(Number.isFinite))return null;let g=e.viewProj,[_,v]=e.viewport,y=[1/0,1/0,-1/0,-1/0];for(let e of[f,p])for(let t of[m,h]){let n=g[3]*e+g[7]*t+g[15];if(!(n>0))return null;let r=((g[0]*e+g[4]*t+g[12])/n+1)*.5*_,i=((g[1]*e+g[5]*t+g[13])/n+1)*.5*v;if(!Number.isFinite(r)||!Number.isFinite(i))return null;y[0]=Math.min(y[0],r),y[1]=Math.min(y[1],i),y[2]=Math.max(y[2],r),y[3]=Math.max(y[3],i)}return[y[0],y[1],y[2],y[3]]}function Dr(e,t,n,r,i,a=[0,0]){let[o,s]=[a[0],a[1]],c=e[3]*o+e[7]*s+e[15],l=Number.isFinite(i)&&i>=1?i:1;if(!(c>0)||!(n>0)||!Number.isFinite(n))return[0,0];let u=e[0]*o+e[4]*s+e[12],d=e[1]*o+e[5]*s+e[13];return[(u/c+1)/2*t[0],(d/c+1)/2*t[1]].map(e=>{let t=e/n+r+l-1;if(!Number.isFinite(t))return 0;let i=t-l*Math.floor(t/l);return i>=0&&i<l?i-(l-1):0})}function Or(e){let t=e.sinElevation,n=t>0&&t<1?1/t:1,r=e.nearScale>0&&Number.isFinite(e.nearScale)&&e.scale>0?e.nearScale/e.scale:0,i=2*(Math.max(0,...e.halfWidths.filter(e=>Number.isFinite(e)))*n*r)/Math.max(1,e.taps),a=1,o=Math.min(e.maxTextureSize-Math.max(e.width,e.height),Math.min(e.width,e.height)/2)+2;for(;a<i&&4*a<=o&&a<1<<30;)a*=2;return a}var kr=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,Ar=`#version 300 es
precision highp float;
uniform highp sampler2D uSource;
uniform float uTauScale;
out vec4 outColor;
${Sr}
void main() {
  vec4 tau = texelFetch(uSource, ivec2(gl_FragCoord.xy), 0) * uTauScale;
  outColor = hairShadowOpacity(tau);
}
`,jr=256,Mr=256;function Nr(e){let t=e.viewProj,[n,r]=e.viewport,i=Math.max(1,Math.floor(e.taps)),a=new Float32Array(i),o=(e,i)=>{let a=t[3]*e+t[7]*i+t[15];return[((t[0]*e+t[4]*i+t[12])/a*.5+.5)*n,((t[1]*e+t[5]*i+t[13])/a*.5+.5)*r,a]},s=Math.max(0,e.halfWorld),[c,l]=e.anchor,[u,d]=e.axis,f=u*(2*s/i),p=d*(2*s/i),m=c-u*s,h=l-d*s,g=o(c,l),_=o(c+.5*f,l+.5*p),v=o(c-.5*f,l-.5*p),y=Math.hypot(_[0]-v[0],_[1]-v[1]);for(let t=0;t<i;t+=1){let n=o(m+f*t,h+p*t),r=o(m+f*(t+1),h+p*(t+1)),i=o(m+f*(t+.5),h+p*(t+.5));if(!(g[2]>0&&n[2]>0&&r[2]>0&&i[2]>0)){a[t]=-1;continue}let s=Math.hypot(r[0]-n[0],r[1]-n[1]),c=g[2]/i[2],l=y>1e-6?s/y:1,u=l>1e-6?c*c*c/l:1,d=Math.log2(Math.max(Math.max(s/e.scale,1),Math.max(l,u)));a[t]=Number.isFinite(d)?d:-1}return a}var Pr=`#version 300 es
precision highp float;
#define LOD_MASK 255
#define LOD_SHIFT ${Math.log2(jr)}
uniform highp sampler2D uSource;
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
`,Fr=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function Ir(e){let t=e.frame.fuzz,n=e.frame.threadWidth,r=e.frame.nearScale,i=Fr(t.shadowDownscale,4),a=Fr(e.zoom,1),o=Math.max(1,(i>=1?i:1)*(a>0?a:1)),[s,c]=e.viewport,l=Math.max(1,Math.ceil(s/o)),u=Math.max(1,Math.ceil(c/o)),d=Math.max(0,Fr(t.length,0)),f=Math.max(0,Fr(t.curl,0)),p=Tr({zLimit:e.zLimit,radius:n/2,length:d*n,curl:f}),m=wr({downscale:o,tanBeta:e.tanBeta,sinElevation:e.sinElevation,scale:e.bandScale}),h=e.sinElevation,g=h>0&&e.tanBeta>0?Ze*p*e.tanBeta*r/(h*h*o):h>0&&e.tanBeta===0?0:1/0,_=Math.max(1,Math.min(Math.floor((e.maxTextureSize-l)/2),Math.floor((e.maxTextureSize-u)/2),Math.ceil(Math.max(l,u)/2))),v=g>=0&&Number.isFinite(g)?Math.ceil(g)+1:1/0,y=Math.min(v,_),b=Math.min(e.maxTextureSize,l+2*y),x=Math.min(e.maxTextureSize,u+2*y),S=Fr(t.shadowTolerance,1),C=wt({amount:t.amount,length:Fr(t.length,0),curl:Fr(t.curl,0),lean:Fr(t.lean,0),width:Fr(t.width,0),tolerance:Math.max(Fr(t.tolerance,0),S*o)},n,r),w=.5*Math.max(0,Fr(t.width,0))*n,T=r>0&&Number.isFinite(r)?o*Sn/r:0,E=3*d*n*(1+1.2*f),D=Math.floor(E/(2*(w+T))),O=D>=1?Math.min(D,xr):1;return{scale:o,margin:y,width:b,height:x,z0:m,zTop:p,toleranceSegments:C,nofoldSegments:O,segments:Math.min(C,O)}}function Lr(e){let t=!!e.getExtension(`EXT_color_buffer_float`),n=Math.max(1,Number(e.getParameter(e.MAX_TEXTURE_SIZE))||4096),r=t?1:br,i=null,a=[],o,s,c=[`uViewProj`,`uViewProjInv`,`uViewport`,`uGrid`,`uShift`,`uAxis`,`uHalfWorld`,`uTaps`,`uAnchor`,`uLodRow`,`uLodTable`],l={},u=new Float32Array(16),d=Ge.hairTable[0],f=Ge.hairTable[1],p=null,m=0,h=new Float32Array,g=t=>{e.useProgram(t),e.uniform1i(e.getUniformLocation(t,`uSource`),d);let n=e.getUniformLocation(t,`uTauScale`);n!==null&&e.uniform1f(n,r);let i=e.getUniformLocation(t,`uLods`);return i&&e.uniform1i(i,f),t},_=t=>{let n=(t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},r=n(e.VERTEX_SHADER,kr),i=r?n(e.FRAGMENT_SHADER,t):null,a=r&&i?e.createProgram():null;return a&&r&&i&&(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.getProgramParameter(a,e.LINK_STATUS))?g(a):(r&&e.deleteShader(r),i&&e.deleteShader(i),a&&e.deleteProgram(a),null)},v=t=>X(e,{start:()=>Oe(e,kr,t,t=>e.linkProgram(t)),adopt:g,sync:()=>_(t)}),y=v(Ar),b=v(Pr),x=()=>{if(o===void 0){let e=y.poll();e!==void 0&&(o=e)}if(s===void 0){let t=b.poll();if(t!==void 0&&(s=t,t))for(let n of c)l[n]=e.getUniformLocation(t,n)}return o&&s?{copy:o,blur:s}:null},S=Et(e),C=[Et(e),Et(e),Et(e)],w=()=>S.pending()||C.some(e=>e.pending()),T=()=>y.pending()||b.pending()||w(),E=()=>{if(!T())return!0;(y.pending()||b.pending())&&x(),S.settle();for(let e of C)e.settle();return!T()},D=(n,r)=>{if(i&&i.width===n&&i.height===r){let t=S.status();return t===!0?i:(t===void 0||(e.deleteTexture(i.texture),e.deleteFramebuffer(i.framebuffer),i=null),null)}i&&=(e.deleteTexture(i.texture),e.deleteFramebuffer(i.framebuffer),null);let a=e.createTexture(),o=e.createFramebuffer();if(!a||!o)return null;e.activeTexture(Z(e,Ge.hairTable[0])),e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texStorage2D(e.TEXTURE_2D,1,t?e.RGBA16F:e.RGBA8,n,r),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0);let s=S.made(o);return e.bindFramebuffer(e.FRAMEBUFFER,null),s===!1?(e.deleteTexture(a),e.deleteFramebuffer(o),null):(i={texture:a,framebuffer:o,width:n,height:r},s?i:null)},O=(n,r)=>{if(a.length===3&&a.every(e=>e.width===n&&e.height===r)){let e=C.map(e=>e.status());if(e.every(e=>e===!0))return a;if(e.some(e=>e===void 0))return null}for(let t of a)e.deleteTexture(t.texture),e.deleteFramebuffer(t.framebuffer);a=[];let i=Math.floor(Math.log2(Math.max(n,r)))+1;for(let o=0;o<3;o+=1){let s=e.createTexture(),c=e.createFramebuffer();if(!s||!c)return null;let l=o<2?i:1;e.activeTexture(Z(e,d)),e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,l>1?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texStorage2D(e.TEXTURE_2D,l,t?e.RGBA16F:e.RGBA8,n,r),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0);let u=C[o].made(c);if(e.bindFramebuffer(e.FRAMEBUFFER,null),u===!1)return e.deleteTexture(s),e.deleteFramebuffer(c),null;a.push({texture:s,framebuffer:c,width:n,height:r,levels:l})}return C.every(e=>e.status()===!0)?a:null},k=t=>{e.activeTexture(Z(e,d)),e.bindTexture(e.TEXTURE_2D,t),e.activeTexture(e.TEXTURE0)},A=t=>{e.activeTexture(Z(e,d)),e.bindTexture(e.TEXTURE_2D,t),e.generateMipmap(e.TEXTURE_2D),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)};return{draw:(i,a)=>{let o=[e.drawingBufferWidth,e.drawingBufferHeight],s=Ir({...a,viewport:o,maxTextureSize:n}),c=Cr(s.z0,s.zTop),g=Math.exp(c),_=a.sinElevation,v=[],y=[],b=c>0?s.z0:0;for(let e=0;e<=3;e+=1){let[e,t]=Ee(b,a.tanBeta,_);v.push(Math.min(e,0x56bc75e2d63100000)),y.push(Math.min(t,0x56bc75e2d63100000)),b*=g}let S=Fr(a.frame.fuzz.shadowTaps,8),C=Math.max(1,Math.floor(S)),w=a.bounds?.lo,T=a.bounds?.hi,E=w&&T?[.5*(w[0]+T[0]),.5*(w[1]+T[1])]:[0,0],j=E.every(Number.isFinite)?[E[0],E[1]]:[0,0],M=a.frame.viewProj,N=M[3]*j[0]+M[7]*j[1]+M[15],P=N>0?Fr(a.frame.pixelScale,Fr(a.frame.transform,1))/N:0,F=Or({halfWidths:v,sinElevation:_,nearScale:Number.isFinite(a.frame.nearScale)&&a.frame.nearScale>0?a.frame.nearScale:P,scale:s.scale,taps:C,width:s.width,height:s.height,maxTextureSize:n}),I=e=>Math.min(n,Math.ceil((e+F-1)/F)*F),L=D(I(s.width),I(s.height));if(!L)return null;let R=Dr(a.frame.viewProj,o,s.scale,s.margin,F,j);if(!i.drawLayer(a.frame,{framebuffer:L.framebuffer,width:L.width,height:L.height,scale:s.scale,margin:s.margin,shift:R,viewport:o,segments:s.segments,z0:s.z0,logRho:c,tauScale:r}))return null;let z=x(),B=O(L.width,L.height);if(!z||!B)return null;let[V,H,U]=B;e.disable(e.DEPTH_TEST),e.disable(e.BLEND),e.colorMask(!0,!0,!0,!0);let ee=a.bounds?Er({bounds:a.bounds,light:a.frame.light,zTop:s.zTop,tanBeta:a.tanBeta,sinElevation:a.sinElevation,viewProj:a.frame.viewProj,viewport:o}):null,W=(()=>{if(!ee)return[0,0,L.width,L.height];let e=(e,t)=>Math.min(t,Math.max(0,e)),t=e(Math.floor(ee[0]/s.scale+s.margin-R[0])-1,L.width),n=e(Math.floor(ee[1]/s.scale+s.margin-R[1])-1,L.height),r=e(Math.ceil(ee[2]/s.scale+s.margin-R[0])+1,L.width),i=e(Math.ceil(ee[3]/s.scale+s.margin-R[1])+1,L.height);return[t,n,Math.max(1,r-t),Math.max(1,i-n)]})();e.disable(e.SCISSOR_TEST);for(let t of B)e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.clearBufferfv(e.COLOR,0,[0,0,0,0]);e.enable(e.SCISSOR_TEST),e.scissor(W[0],W[1],W[2],W[3]),e.useProgram(z.copy),k(L.texture),e.bindFramebuffer(e.FRAMEBUFFER,V.framebuffer),e.viewport(0,0,L.width,L.height),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(Z(e,d)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),A(V.texture),qe(a.frame.viewProj,u);let[G,te]=a.frame.light,ne=Math.hypot(G,te),re=ne>0?[G/ne,te/ne]:[1,0],ie=[-re[1],re[0]],ae=Math.max(1,Math.ceil(8*C/jr)),oe=!a.exact&&ae<=Math.min(Mr,n);oe&&(h.length<ae*jr&&(h=new Float32Array(ae*jr)),[ie,re].forEach((e,t)=>{let n=t===0?v:y;for(let r=0;r<4;r+=1)h.set(Nr({viewProj:a.frame.viewProj,viewport:o,scale:s.scale,anchor:j,axis:e,halfWorld:n[r],taps:C}),(t*4+r)*C)})),e.activeTexture(Z(e,f)),oe?!p||ae>m?(p&&e.deleteTexture(p),p=e.createTexture(),m=ae,e.bindTexture(e.TEXTURE_2D,p),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texStorage2D(e.TEXTURE_2D,1,e.R32F,jr,m)):e.bindTexture(e.TEXTURE_2D,p):e.bindTexture(e.TEXTURE_2D,null),oe&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,jr,ae,e.RED,e.FLOAT,h,0),e.activeTexture(e.TEXTURE0);let se=(t,n,r,i,c)=>{e.useProgram(z.blur),e.uniform1i(l.uLodRow??null,c),e.uniform1i(l.uLodTable??null,+!!oe),k(t),e.uniformMatrix4fv(l.uViewProj??null,!1,a.frame.viewProj),e.uniformMatrix4fv(l.uViewProjInv??null,!1,u),e.uniform2f(l.uViewport??null,o[0],o[1]),e.uniform4f(l.uGrid??null,s.scale,s.margin,L.width,L.height),e.uniform2f(l.uShift??null,R[0],R[1]),e.uniform2f(l.uAxis??null,r[0],r[1]),e.uniform4f(l.uHalfWorld??null,i[0],i[1],i[2],i[3]),e.uniform1i(l.uTaps??null,C),e.uniform2f(l.uAnchor??null,j[0],j[1]),e.bindFramebuffer(e.FRAMEBUFFER,n.framebuffer),e.viewport(0,0,n.width,n.height),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(Z(e,d)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)};if(se(V.texture,H,ie,v,0),A(H.texture),!a.exact){let t=(e,t)=>Math.min(t,Math.max(0,e)),n=t(Math.floor(s.margin-R[0])-1,L.width),r=t(Math.floor(s.margin-R[1])-1,L.height),i=t(Math.ceil(o[0]/s.scale+s.margin-R[0])+1,L.width),a=t(Math.ceil(o[1]/s.scale+s.margin-R[1])+1,L.height),c=Math.max(W[0],n),l=Math.max(W[1],r),u=Math.min(W[0]+W[2],i),d=Math.min(W[1]+W[3],a);e.scissor(c,l,Math.max(1,u-c),Math.max(1,d-l))}se(H.texture,U,re,y,1),e.activeTexture(Z(e,f)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,o[0],o[1]),e.scissor(0,0,o[0],o[1]),e.disable(e.SCISSOR_TEST);let K={framebuffer:L.framebuffer,width:L.width,height:L.height,scale:s.scale,margin:s.margin,shift:[R[0],R[1]],format:t?`rgba16f`:`rgba8`,tauScale:r,segments:s.segments,toleranceSegments:s.toleranceSegments,nofoldSegments:s.nofoldSegments,nearScale:a.frame.nearScale,z0:s.z0,zTop:s.zTop,viewProj:new Float32Array(a.frame.viewProj),viewport:o,blur:{framebuffer:U.framebuffer,width:U.width,height:U.height,scale:s.scale,margin:s.margin,shift:[R[0],R[1]],format:t?`rgba16f`:`rgba8`,tauScale:1},taps:C};return a.hook?.(K),{texture:U.texture,width:U.width,height:U.height,scale:s.scale,margin:s.margin,shift:R,tauScale:1,box:ee}},pending:T,settle:E}}function Rr(e){return typeof e==`number`&&Number.isFinite(e)&&e>1?e:1}function zr(e,t,n){let r=Rr(e),i=n?Rr(t):1;return i>1?[{scale:r,cut:!0,shrink:i,weight:!1},{scale:i,cut:!1,shrink:0,weight:!0}]:r>1?[{scale:r,cut:!1,shrink:0,weight:!1}]:null}var Br=`
float hairShadowF(vec4 q, float a, float fuzzShadow) {
  vec4 t = vec4(1.0) - min(vec4(1.0), q);
  float transmission = t.x * t.y * t.z * t.w;
  return min(1.0, a * fuzzShadow * (1.0 - transmission));
}
`,Vr=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,Hr=`#version 300 es
precision highp float;

uniform sampler2D uShadowLowA;
uniform sampler2D uShadowLowB;
uniform highp sampler2D uHairShadow;
// 描き先の画素の座標 → target の座標((1 / (s·幅), 1 / (s·高さ)) を A・B の順に)。
uniform vec4 uShadowLowScale;
// (B を使う 0/1, alpha だけに出す 0/1)。
uniform vec2 uShadowLowUse;
// (毛を使う 0/1, fuzzShadow, q̃ の読み取り倍率, 余白 texel)。
uniform vec4 uHairUse;
// (1 / (s·width), 1 / (s·height), (margin − shift.x) / width, (margin − shift.y) / height)。
uniform vec4 uHairMap;
uniform vec3 uCloth;
uniform vec4 uShadowColor;

out vec4 outColor;

${Br}
void main() {
  float f = 0.0;
  if (uShadowLowUse.x > 0.5) f = texture(uShadowLowA, gl_FragCoord.xy * uShadowLowScale.xy).a;
  if (uShadowLowUse.x > 1.5) f = max(f, texture(uShadowLowB, gl_FragCoord.xy * uShadowLowScale.zw).a);
  if (uHairUse.x > 0.5) {
    vec4 q = texture(uHairShadow, gl_FragCoord.xy * uHairMap.xy + uHairMap.zw) * uHairUse.z;
    float hair = hairShadowF(q, uShadowColor.a, uHairUse.y);
    f = max(f, hair);
  }
  if (!(f > 0.0)) discard;
  outColor = uShadowLowUse.y > 0.5 ? vec4(0.0, 0.0, 0.0, f) : vec4(mix(uCloth, uShadowColor.rgb, f), 1.0);
}`,Ur=Ge.hairTable[0],Wr=Ge.hairTable[1],Gr=Ge.hairPrecompute[0];function Kr(e){let t=[],n=[],r,i={};e.canvas?.addEventListener?.(`webglcontextrestored`,()=>{t=[],n=[],r=void 0,i={},s.reset()});let a=(t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},o=t=>{for(let n of[`uShadowLowScale`,`uShadowLowUse`,`uHairUse`,`uHairMap`,`uCloth`,`uShadowColor`])i[n]=e.getUniformLocation(t,n);return e.useProgram(t),e.uniform1i(e.getUniformLocation(t,`uShadowLowA`),Ur),e.uniform1i(e.getUniformLocation(t,`uShadowLowB`),Wr),e.uniform1i(e.getUniformLocation(t,`uHairShadow`),Gr),t},s=X(e,{start:()=>Oe(e,Vr,Hr,t=>e.linkProgram(t)),adopt:o,sync:()=>{let t=a(e.VERTEX_SHADER,Vr),n=t?a(e.FRAGMENT_SHADER,Hr):null,r=t&&n?e.createProgram():null;return r&&t&&n&&(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.getProgramParameter(r,e.LINK_STATUS))?o(r):(t&&e.deleteShader(t),n&&e.deleteShader(n),r&&e.deleteProgram(r),null)}}),c=()=>{if(r!==void 0)return r;let e=s.poll();return e===void 0?null:(r=e,e)},l=(r,i,a)=>{let o=Math.max(1,Math.ceil(i/r)),s=Math.max(1,Math.ceil(a/r)),c=t.find(e=>e.scale===r);return c&&c.texture&&c.framebuffer&&c.width===o&&c.height===s?(c.complete||(c.complete=c.check.status()===!0),c.complete?c:null):(c||(t=t.filter(t=>{let r=n.includes(t);return r||(t.texture&&e.deleteTexture(t.texture),t.framebuffer&&e.deleteFramebuffer(t.framebuffer)),r}),c={scale:r,texture:null,framebuffer:null,width:0,height:0,complete:!1,check:Et(e)},t.push(c)),c.texture&&e.deleteTexture(c.texture),c.texture=e.createTexture(),c.framebuffer??=e.createFramebuffer(),c.width=o,c.height=s,c.complete=!1,!c.texture||!c.framebuffer?null:(e.activeTexture(Z(e,Ur)),e.bindTexture(e.TEXTURE_2D,c.texture),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,s,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,c.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,c.texture,0),c.complete=c.check.made(c.framebuffer)===!0,e.bindFramebuffer(e.FRAMEBUFFER,null),c.complete?c:null))};return{pending:()=>s.pending()||t.some(e=>e.check.pending()),settle:()=>[s.settle(),...t.map(e=>e.check.settle())].every(Boolean),targets(t){if(n=[],!c())return null;let r=e.drawingBufferWidth,i=e.drawingBufferHeight,a=[];for(let e of t){let t=Rr(e.scale);if(t<=1){a.push({...e,scale:1,framebuffer:null,width:r,height:i,kx:1,ky:1});continue}let o=l(t,r,i);if(!o)return n=[],null;n.includes(o)||n.push(o),a.push({...e,scale:t,framebuffer:o.framebuffer,width:o.width,height:o.height,kx:r/t/o.width,ky:i/t/o.height})}return a},clear(t){for(let r of n)e.bindFramebuffer(e.FRAMEBUFFER,r.framebuffer),e.viewport(0,0,r.width,r.height),e.colorMask(!0,!0,!0,!0),t||e.clearBufferfv(e.COLOR,0,[0,0,0,0]);e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight)},compose(t,r,a,o,s,l){let u=c();if(!u||n.length===0&&!s)return;let[d,f]=n;e.useProgram(u),d&&(e.activeTexture(Z(e,Ur)),e.bindTexture(e.TEXTURE_2D,d.texture)),f&&(e.activeTexture(Z(e,Wr)),e.bindTexture(e.TEXTURE_2D,f.texture)),s&&(e.activeTexture(Z(e,Gr)),e.bindTexture(e.TEXTURE_2D,s.texture)),e.activeTexture(e.TEXTURE0);let p=f??d;e.uniform4f(i.uShadowLowScale??null,d?1/(d.scale*d.width):0,d?1/(d.scale*d.height):0,p?1/(p.scale*p.width):0,p?1/(p.scale*p.height):0),e.uniform2f(i.uShadowLowUse??null,f?2:+!!d,+!!t),e.uniform4f(i.uHairUse??null,+!!s,s?.strength??0,s?.tauScale??1,s?.margin??0),e.uniform4f(i.uHairMap??null,s?1/(s.scale*s.width):0,s?1/(s.scale*s.height):0,s?(s.margin-(s.shift?.[0]??0))/s.width:0,s?(s.margin-(s.shift?.[1]??0))/s.height:0),e.uniform3f(i.uCloth??null,r[0],r[1],r[2]),e.uniform4f(i.uShadowColor??null,a[0],a[1],a[2],a[3]),e.enable(e.SCISSOR_TEST),l?e.scissor(l[0],l[1],l[2],l[3]):e.scissor(0,0,e.drawingBufferWidth,e.drawingBufferHeight),o||e.drawArrays(e.TRIANGLES,0,3),d&&(e.activeTexture(Z(e,Ur)),e.bindTexture(e.TEXTURE_2D,null)),f&&(e.activeTexture(Z(e,Wr)),e.bindTexture(e.TEXTURE_2D,null)),s&&(e.activeTexture(Z(e,Gr)),e.bindTexture(e.TEXTURE_2D,null)),e.activeTexture(e.TEXTURE0),e.scissor(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.disable(e.SCISSOR_TEST)}}}function qr(e,t,n){let r=0,i=0;for(let n=0;n<t;n+=1){let t=e[n+1]-e[n];t>=2&&(r+=t-1,i+=2)}let a=r*n*6,o=i*(n-2)*3,s=r*6,c=new Uint32Array(a+o+s),l=0;for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];for(let e=t;e+1<i;e+=1)for(let t=0;t<n;t+=1){let r=t+1===n?0:t+1,i=e*n+t,a=e*n+r,o=(e+1)*n+t,s=(e+1)*n+r;c[l++]=i,c[l++]=o,c[l++]=a,c[l++]=a,c[l++]=o,c[l++]=s}}for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];if(!(i-t<2))for(let e of[t,i-1])for(let t=1;t+1<n;t+=1)c[l++]=e*n,c[l++]=e*n+t,c[l++]=e*n+t+1}for(let n=0;n<t;n+=1){let t=e[n],r=e[n+1];for(let e=t;e+1<r;e+=1){let t=2*e;c[l++]=t,c[l++]=t+1,c[l++]=t+2,c[l++]=t+1,c[l++]=t+3,c[l++]=t+2}}return{index:c,tubeCount:a,capCount:o,shadowCount:s}}function Jr(e){if(!(e>.25))return 6;if(e===1/0)return 24;let t=Math.acos(1-.5/e);return t>0?Math.min(24,Math.max(6,Math.ceil(Math.PI/t))):24}var Yr=3,Xr=1<<20,Zr=0,Qr=1,$r=2,ei=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function ti(e){return`#version 300 es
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
  float a = texelFetch(uLineE, at(base + ${Yr} + k0), 0).r;
  float b = texelFetch(uLineE, at(base + ${Yr} + k1), 0).r;
  return a + (b - a) * f;
}

// P316: 点 p の持ち上げの補正 L_p(e_dep) − L_p(e_自分)(線ごとの e のコマだけ。他は 0)。
float liftFix(int p, float eOwn) {
  if (uLiftK < 2 || uPerLine != 1) return 0.0;
  int base = uLiftBase + p * (uLiftK + ${Yr});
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
  for (int i = 0; i < ${Xr}; i += 1) {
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
  if (uKind == ${$r}) {
    line = t / LINE_TEXELS;
  } else {
    p = uKind == ${Zr} ? t / 3 : t;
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
  if (uKind == ${Zr}) {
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
  } else if (uKind == ${Qr}) {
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
}`}function ni(e,t,n){let r=e.createProgram();if(!r)return null;let i=[];for(let[a,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(a);if(!t)break;e.shaderSource(t,o),e.compileShader(t),i.push(t),e.attachShader(r,t)}i.length===2&&e.linkProgram(r);let a=i.length===2&&e.getProgramParameter(r,e.LINK_STATUS)===!0;for(let t of i)e.deleteShader(t);return a?r:(e.deleteProgram(r),null)}function ri(e,t,n){if(!e.getExtension(`EXT_color_buffer_float`))return null;let r=ni(e,ei,ti(n));return r?ai(e,r,t,n):null}function ii(e,t,n){let r=e.getExtension(`EXT_color_buffer_float`)!==null;return X(e,{start:()=>r?Oe(e,ei,ti(n),t=>e.linkProgram(t)):null,adopt:r=>ai(e,r,t,n),sync:()=>ri(e,t,n)})}function ai(e,t,n,r){let i=e.createFramebuffer(),a=e.createVertexArray();if(!i||!a)return e.deleteProgram(t),null;let[o,s,c,l]=Ge.hairPrecompute,u=[o,s,c,l].map(t=>Z(e,t)),d=n=>e.getUniformLocation(t,n),f={table:d(`uTable`),points:d(`uPoints`),lineE:d(`uLineE`),kind:d(`uKind`),width:d(`uWidth`),count:d(`uCount`),perLine:d(`uPerLine`),layers:d(`uLayers`),knotBase:d(`uKnotBase`),e:d(`uE`),liftK:d(`uLiftK`),liftBase:d(`uLiftBase`),grid:d(`uGrid`),shadowShift:d(`uShadowShift`)},p=t=>{e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(t,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)},m=new WeakSet;return{createSet:(t,r,i,a,o,s)=>{if(r<2||r>32)throw Error(`stretchPlay: 層の数 ${r}`);if(t.length!==r*o)throw Error(`stretchPlay: 節の数 ${t.length} ≠ 層 ${r} × 線 ${o}`);let c=()=>{let t=e.createTexture();if(!t)throw Error(`stretchPlay: texture を作れない`);return t},l=c(),d=c(),f=c(),m=c();e.activeTexture(u[0]);for(let[t,a]of[[l,i.points],[d,i.shadow],[f,i.lines]])e.bindTexture(e.TEXTURE_2D_ARRAY,t),p(e.TEXTURE_2D_ARRAY),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA32F,n,a,r);e.bindTexture(e.TEXTURE_2D_ARRAY,null);let h=Math.max(1,Math.ceil(o/n)),g=Math.max(1,Math.ceil(t.length/n)),_=s&&s.grid.length>=2&&s.grid.length<=16&&s.depL.length===a&&s.depR.length===a&&s.weight.length===a&&s.lift.length===a*s.grid.length?s.grid.length:0,v=_>0?Math.ceil(a*(_+Yr)/n):0,y=new Float32Array(n*(h+g+v));y.set(t,h*n);let b=(h+g)*n;if(s&&_>0)for(let e=0;e<a;e+=1){let t=b+e*(_+Yr);y[t]=s.depL[e],y[t+1]=s.depR[e],y[t+2]=s.weight[e];for(let n=0;n<_;n+=1)y[t+Yr+n]=s.lift[e*_+n]}e.bindTexture(e.TEXTURE_2D,m),p(e.TEXTURE_2D),e.texImage2D(e.TEXTURE_2D,0,e.R32F,n,h+g+v,0,e.RED,e.FLOAT,y),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0);let x=new Float32Array(16);return s&&_>0&&x.set(s.grid),{layers:r,pointCount:a,lineCount:o,rows:i,pointTable:l,shadowTable:d,lineTable:f,lineE:m,eRows:h,liftBase:b,liftK:_,liftGrid:x,shadowShift:s&&_>0?s.shadowShift:[0,0]}},createEmptySet:(t,r,i,a)=>{if(t<2||t>32)throw Error(`stretchPlay: 層の数 ${t}`);let o=()=>{let t=e.createTexture();if(!t)throw Error(`stretchPlay: texture を作れない`);return t},s=o(),c=o(),l=o(),d=o();e.activeTexture(u[0]);for(let[i,a]of[[s,r.points],[c,r.shadow],[l,r.lines]])e.bindTexture(e.TEXTURE_2D_ARRAY,i),p(e.TEXTURE_2D_ARRAY),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA32F,n,a,t);e.bindTexture(e.TEXTURE_2D_ARRAY,null);let f=Math.max(1,Math.ceil(a/n)),m=Math.max(1,Math.ceil(t*a/n));return e.bindTexture(e.TEXTURE_2D,d),p(e.TEXTURE_2D),e.texImage2D(e.TEXTURE_2D,0,e.R32F,n,f+m,0,e.RED,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),{layers:t,pointCount:i,lineCount:a,rows:r,pointTable:s,shadowTable:c,lineTable:l,lineE:d,eRows:f,liftBase:0,liftK:0,liftGrid:new Float32Array(16),shadowShift:[0,0]}},textures:e=>{let t=e;return{points:t.pointTable,shadow:t.shadowTable,lines:t.lineTable,lineE:t.lineE,eRows:t.eRows}},uploadRows:(t,r,i,a,o,s)=>{let c=t,l=r===`points`?c.pointTable:r===`shadow`?c.shadowTable:c.lineTable;e.activeTexture(u[0]),e.bindTexture(e.TEXTURE_2D_ARRAY,l),e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,a,i,n,o,1,e.RGBA,e.FLOAT,s,a*n*4),e.bindTexture(e.TEXTURE_2D_ARRAY,null),e.activeTexture(e.TEXTURE0)},deleteSet:t=>{let n=t;for(let t of[n.pointTable,n.shadowTable,n.lineTable,n.lineE])e.deleteTexture(t)},interpolate:(d,p,h,g)=>{let _=d,{pointTable:v,shadowTable:y,lineTable:b,lineE:x,pointCount:S,lineCount:C}=_,w=h!==void 0&&h.length===C;if(w){e.activeTexture(u[3]),e.bindTexture(e.TEXTURE_2D,x);let t=Math.floor(C/n),r=C-t*n;t>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,n,t,e.RED,e.FLOAT,h,0),r>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,t,r,1,e.RED,e.FLOAT,h,t*n)}e.activeTexture(u[0]),e.bindTexture(e.TEXTURE_2D_ARRAY,v),e.activeTexture(u[1]),e.bindTexture(e.TEXTURE_2D_ARRAY,y),e.activeTexture(u[2]),e.bindTexture(e.TEXTURE_2D_ARRAY,b),e.activeTexture(u[3]),e.bindTexture(e.TEXTURE_2D,x),e.activeTexture(e.TEXTURE0),e.useProgram(t),e.uniform1i(f.layers,_.layers),e.uniform1i(f.knotBase,_.eRows*n),e.uniform1i(f.width,n),e.uniform1i(f.points,o),e.uniform1i(f.lineE,l),e.uniform1f(f.e,p),e.uniform1i(f.perLine,+!!w),e.uniform1i(f.liftK,_.liftK),e.uniform1i(f.liftBase,_.liftBase),e.uniform1fv(f.grid,_.liftGrid),e.uniform2f(f.shadowShift,_.shadowShift[0],_.shadowShift[1]),e.bindVertexArray(a),e.bindFramebuffer(e.FRAMEBUFFER,i),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0);let T=[[Zr,o,g.points,g.pointRows,S*3],[Qr,s,g.shadow,g.shadowRows,S],[$r,c,g.lines,g.lineRows,C*r]];for(let[t,r,i,a,o]of T){if(e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),!m.has(i)){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error(`stretchPlay: framebuffer が COMPLETE でない`);m.add(i)}e.viewport(0,0,n,a),e.uniform1i(f.kind,t),e.uniform1i(f.table,r),e.uniform1i(f.count,o),e.drawArrays(e.TRIANGLES,0,3)}e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.bindVertexArray(null);for(let t=0;t<3;t+=1)e.activeTexture(u[t]),e.bindTexture(e.TEXTURE_2D_ARRAY,null);e.activeTexture(u[3]),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)}}}var oi=e=>{let t=String(e);return/[.eE]/.test(t)?t:`${t}.0`},si=`
const float STRETCH_MAX_F = ${oi(2)};
const float TWIST_MAX_F = ${oi(A)};
const float GX[8] = float[8](${[.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499].map(oi).join(`, `)});
const float GW[8] = float[8](${[.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096].map(oi).join(`, `)});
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

`,ci=`${si}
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
    float keep = 1.0 - abs(theta) / ${oi(I)};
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
  float side = clamp(L.sigma / ${oi(ye)}, -1.0, 1.0);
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
  float thetaStep = thetaMax == 0.0 ? 0.0 : 2.0 * thetaMax / ${oi(30)};
  float betaStep = 1.5707963267948966 / ${oi(6)};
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
        float t = float(ti) / ${oi(32)};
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
    float t = float(ti) / ${oi(32)};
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
  float pad = cMax == 0.0 ? 0.0 : ${oi(ne)} * max(1.0, target);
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
`,li=`
const float PHI_LIMIT_F = ${oi(be)};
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
`,ui=`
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
`,di=`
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
`,fi=64,pi=`
#define AN ${p.length}
#define AT 256
const float AX[AN] = float[AN](${Array.from(p).map(oi).join(`, `)});
const float AW[AN] = float[AN](${Array.from(M).map(oi).join(`, `)});
uniform vec4 uArchTable[${fi}];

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
  return ${oi(4)} * t * t;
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
  float verticalFraction = min(1.0, abs(ny) / ${oi(j)});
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
`,mi=fi;function hi(e){return e===`wire`?ci:`${si}${li}${e===`bezier`?ui:e===`catenary`?di:pi}`}var gi=.1,_i=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function vi(e,t){return`#version 300 es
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
`}var yi=(e,t)=>`${e}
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
}`,bi=`
uniform highp sampler2D uBoxes;
uniform highp sampler2D uBoxZ;
vec4 boxOf(int line) {
  return texelFetch(uBoxes, texAt(line), 0);
}
float maxZOf(int line) {
  return texelFetch(uBoxZ, texAt(line), 0).x;
}
`,xi=`
#define KMAX 32
float knotMid(float a, float b) {
  return a <= 0.0 ? b / 4.0 : (a + b) / 2.0;
}
`,Si=e=>`${e}
${xi}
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
}`,Ci=(e,t)=>`${e}
${t}
${bi}
${xi}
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
}`,wi=e=>`${e}
${xi}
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
    if (er[i] > ${gi.toFixed(1)}) candidates += 1;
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
    if (er[t] > ${gi.toFixed(1)} && m == candidates) {
      chosen = true;
    } else if (er[t] > ${gi.toFixed(1)}) {
      int rank = 0;
      for (int i = 0; i < KMAX; i += 1) {
        if (er[i] > ${gi.toFixed(1)} && (er[i] > er[t] || (er[i] == er[t] && i < t))) rank += 1;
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
}`,Ti=e=>`${e}
${xi}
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
}`,Ei=(e,t)=>`${e}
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
}`,Di=(e,t)=>`${e}
${t}
${bi}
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
}`,Oi=(e,t)=>`${e}
${t}
${bi}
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
}`,ki=e=>`${e}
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
}`,Ai=(e,t)=>`${e}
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
}`,ji=e=>`${e}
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
}`,Mi=(e,t)=>`${e}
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
}`,Ni=(e,t)=>`${e}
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
}`,Pi=e=>`${e}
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
}`,Fi=e=>`${e}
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
}`,Ii=e=>`${e}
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
}`,Li=(e,t)=>`${e}
uniform highp sampler2D uPerm;
uniform int uRow0;
out vec4 outValue;
void main() {
  int i = ((int(gl_FragCoord.y) - uRow0) << ${t}) + int(gl_FragCoord.x);
  outValue = i >= 0 && i < uCount ? texelFetch(uPerm, texAt(i), 0) : vec4(0.0);
}`,Ri=(e,t)=>`${e}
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
}`,zi=e=>`${e}
uniform highp sampler2D uSrc;
out vec4 outValue;
void main() {
  int i = texelIndex();
  outValue = i < uCount ? texelFetch(uSrc, texAt(i), 0) : vec4(0.0);
}`,Bi=[`bound`,`knotErr`,`solve`,`shape`,`probe`];function Vi(e,t){let n=e.createProgram();if(!n)return null;let r=[];for(let[i,a]of[[e.VERTEX_SHADER,_i],[e.FRAGMENT_SHADER,t]]){let t=e.createShader(i);if(!t)break;e.shaderSource(t,a),e.compileShader(t),r.push(t),e.attachShader(n,t)}if(r.length!==2){for(let t of r)e.deleteShader(t);return e.deleteProgram(n),null}return e.linkProgram(n),{program:n,shaders:r}}function Hi(e,t){let{program:n,shaders:r}=t,i=e.getProgramParameter(n,e.LINK_STATUS)===!0;if(!i){let t=e.getShaderInfoLog(r[1])??e.getProgramInfoLog(n);console.error(`stretchGpu: shader の compile に失敗`,t)}for(let t of r)e.deleteShader(t);if(!i)return e.deleteProgram(n),null;let a=new Map;return{program:n,loc:t=>(a.has(t)||a.set(t,e.getUniformLocation(n,t)),a.get(t)??null)}}function Ui(e,t,n){if(!e.getExtension(`EXT_color_buffer_float`)||e.getParameter(e.MAX_DRAW_BUFFERS)<8||e.getParameter(e.MAX_COLOR_ATTACHMENTS)<8)return null;let r=Math.log2(t);if(!Number.isInteger(r))return null;let i=vi(t-1,r),a=e=>{let t=hi(e);return{bound:yi(i,t),knotErr:Ci(i,t),solve:Ei(i,t),shape:Di(i,t),probe:Oi(i,t)}},o={knotInit:Si(i),knotSplit:wi(i),knotFinal:Ti(i),pack:ki(i),baseLines:Ai(i,n),shadow:ji(i),zpack:Mi(i,r),tops:Ni(i,r),reduce:Pi(i),keys:Fi(i),sort:Ii(i),copy:Li(i,r),knotWrite:Ri(i,r),copyInput:zi(i)},s=e.getExtension(`KHR_parallel_shader_compile`)!==null||je(e),c=new Map,l=!1,u=()=>{if(!l){l=!0;for(let t of Object.keys(o))c.set(t,Vi(e,o[t]))}},d=new Map,f=new Set,p=t=>{if(u(),f.has(t))return;f.add(t);let n=a(t);for(let r of Bi)c.set(`${r}:${t}`,Vi(e,n[r]))},m=t=>{let n=c.get(t);c.delete(t),d.set(t,n?Hi(e,n):null)},h=(e,t)=>!e.includes(`:`)||e.endsWith(`:${t}`),g=t=>{p(t);let n=!1;for(let[r,i]of[...c])h(r,t)&&(i&&s&&!Ae(e,i.program)?n=!0:m(r));return!n},_=`wire`,v=(e,t=_)=>{u();let n=Bi.includes(e)?`${e}:${t}`:e;n!==e&&p(t),c.has(n)&&m(n);let r=d.get(n);if(!r)throw Error(`stretchGpu: program ${n} を作れない`);return r},y=e.createFramebuffer(),b=e.createVertexArray();if(!y||!b)return null;let x=[...Ge.edgeStats,...Ge.hairPrecompute],S=x.map(t=>Z(e,t)),C=(e,n=t)=>Math.max(1,Math.ceil(e/n)),w=()=>{let t=e.createTexture();if(!t)throw Error(`stretchGpu: texture を作れない`);return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t},T=(n,r)=>{if(n&&n.rows>=r)return n;let i=n?.texture??w();return e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,t,r,0,e.RGBA,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),{texture:i,rows:r}},E,D,O=0,k={},A=0,j,M=null,N,P=(t,n)=>{n.forEach(([n,r],i)=>{e.activeTexture(S[i]),e.bindTexture(e.TEXTURE_2D,r),e.uniform1i(t.loc(n),x[i])}),e.activeTexture(e.TEXTURE0)},F=t=>{for(let n=0;n<t;n+=1)e.activeTexture(S[n]),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},I=new WeakMap,L=(t,n)=>{if(e.uniform1f(t.loc(`uPhiMax`),n.phiMax),e.uniform1f(t.loc(`uP`),n.p),n.model===`arch`&&n.archTable&&I.get(t)!==n.archTable){if(n.archTable.length!==mi*4)throw Error(`stretchGpu: アーチの長さの表の大きさが違う`);e.uniform4fv(t.loc(`uArchTable`),n.archTable),I.set(t,n.archTable)}e.uniform1f(t.loc(`uERef`),n.eRef),e.uniform1f(t.loc(`uTwist`),n.twist),e.uniform1f(t.loc(`uAlpha`),n.alpha),e.uniform1f(t.loc(`uBeta`),n.beta),e.uniform1f(t.loc(`uSmax`),n.smax),e.uniform1f(t.loc(`uLref`),n.lref),e.uniform1f(t.loc(`uUnit`),n.unit),e.uniform1i(t.loc(`uRatio`),+!!n.ratio)},R=(n,r,i=0,a,o=t)=>{e.bindFramebuffer(e.FRAMEBUFFER,y),n.forEach((t,n)=>{`layer`in t?e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,t.texture,0,t.layer):e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.TEXTURE_2D,t,0)}),e.drawBuffers(n.map((t,n)=>e.COLOR_ATTACHMENT0+n)),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0);let s=C(r,o);if(e.viewport(0,i,o,s),a){let t=Math.floor(a[0]/o),n=Math.ceil(a[1]/o);e.enable(e.SCISSOR_TEST),e.scissor(0,i+t,o,Math.max(1,n-t))}else e.disable(e.SCISSOR_TEST);e.bindVertexArray(b),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.disable(e.SCISSOR_TEST),n.forEach((t,n)=>{`layer`in t?e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,null,0,0):e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.TEXTURE_2D,null,0)}),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight)},z={bound:[`box`,`boxZ`],knotFinal:[`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`],solve:[`sol0`,`sol1`,`sol2`]},B={bound:[`uIn`],knotFinal:[`uKv`],solve:[`uIn`,`uKnots`]},V=new WeakSet,H=t=>{let n=E?.texture;if(!n)throw Error(`stretchGpu: 線ごとの入力が無い`);let r=[];for(let i of Object.keys(z)){let a=v(i,t);V.has(a)||r.push(()=>{let t=[],r=B[i];try{for(let n of z[i]){let n=w();t.push(n),e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,1,1,0,e.RGBA,e.FLOAT,null)}e.bindTexture(e.TEXTURE_2D,null),e.useProgram(a.program),e.uniform1i(a.loc(`uCount`),0),P(a,r.map(e=>[e,n])),R(t,1,0,void 0,1),e.flush(),V.add(a)}finally{F(r.length),e.useProgram(null);for(let n of t)e.deleteTexture(n)}})}return r},U=e=>{let t=k[e];if(!t)throw Error(`stretchGpu: ${e} が無い`);return t.texture},ee=(n,r,i)=>{let a=new Float32Array(t*i*4);return e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.readBuffer(e.COLOR_ATTACHMENT0),e.readPixels(0,r,t,i,e.RGBA,e.FLOAT,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),a},W=new Map,G=new Map,te=()=>{for(let{buffer:t}of W.values())e.deleteBuffer(t);W.clear(),G.clear()},ne=(n,r,i,a)=>{let o=W.get(n);o&&e.deleteBuffer(o.buffer),W.delete(n),G.delete(n);let s=e.createBuffer();if(!s)throw Error(`stretchGpu: buffer を作れない`);let c=t*a*4;e.bindBuffer(e.PIXEL_PACK_BUFFER,s),e.bufferData(e.PIXEL_PACK_BUFFER,c*4,e.STREAM_READ),e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.readBuffer(e.COLOR_ATTACHMENT0),e.readPixels(0,i,t,a,e.RGBA,e.FLOAT,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),W.set(n,{buffer:s,floats:c})},re=t=>{let n=G.get(t);if(n)return G.delete(t),n;let r=W.get(t);if(!r)throw Error(`stretchGpu: ${t} の写しを投げていない`);if(M)throw Error(`stretchGpu: ${t} の写しの終わりを見ていない`);let i=new Float32Array(r.floats);return e.bindBuffer(e.PIXEL_PACK_BUFFER,r.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,i),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.deleteBuffer(r.buffer),W.delete(t),i},ie=()=>{let e=W.keys().next();return!e.done&&(G.set(e.value,re(e.value)),!0)},ae=(n,r,i)=>{let a=C(i*2);E=T(E,a),e.bindTexture(e.TEXTURE_2D,E.texture);let o=Math.floor(i*2/t),s=i*2-o*t;o>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,t,o,e.RGBA,e.FLOAT,r,0),s>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,o,s,1,e.RGBA,e.FLOAT,r,o*t*4),e.bindTexture(e.TEXTURE_2D,null),D=n,O=i},oe=()=>C(A),se=0,K=e=>{if(!Number.isInteger(e.points)||e.points<2)throw Error(`stretchGpu: 糸 1 本の点の数 ${e.points} は 2 以上の整数でない`);return e.points},ce=()=>A*se,le=(t,r)=>{if(!E||O!==t)throw Error(`stretchGpu: 線ごとの入力が無い`);A=t,j=r,se=K(r),_=r.model;let i=oe();k.in=T(k.in,C(t*2));for(let e of[`box`,`boxZ`,`sol0`,`sol1`,`sol2`,`keys`,`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`])k[e]=T(k[e],i);for(let e of[`kvA`,`kvB`,`kerr`])k[e]=T(k[e],C(t*32));k.center=T(k.center,C(ce())),k.packed=T(k.packed,C(ce()*3)),k.lines=T(k.lines,C(t*n));let a=v(`copyInput`);ue(a),e.uniform1i(a.loc(`uCount`),t*2),P(a,[[`uSrc`,E.texture]]),R([U(`in`)],t*2),F(1)},ue=t=>{e.useProgram(t.program),e.uniform1i(t.loc(`uNP`),se)},de=e=>{let t=v(e);return ue(t),j&&L(t,j),t},fe=(t,n)=>{let r=de(`bound`);e.uniform1i(r.loc(`uCount`),A),P(r,[[`uIn`,U(`in`)]]),R(z.bound.map(U),A,0,[t,n]),F(1)},pe=(t,n,r,i)=>{let a=A*32,o=[n*32,r*32],s=v(`knotInit`);ue(s),e.uniform1i(s.loc(`uCount`),a),e.uniform1i(s.loc(`uSplit`),+!!i);let c=new Float32Array(16);c.set(Array.from(t).slice(0,16)),e.uniform1fv(s.loc(`uGrid`),c),e.uniform1i(s.loc(`uK`),Math.min(16,t.length));let l=`kvA`,u=`kvB`;if(R([U(l)],a,0,o),i)for(let t=0;t<32;t+=1){let t=de(`knotErr`);e.uniform1i(t.loc(`uCount`),a),P(t,[[`uIn`,U(`in`)],[`uBoxes`,U(`box`)],[`uBoxZ`,U(`boxZ`)],[`uKv`,U(l)]]),R([U(`kerr`)],a,0,o),F(4);let n=v(`knotSplit`);ue(n),e.uniform1i(n.loc(`uCount`),a),P(n,[[`uKv`,U(l)],[`uErr`,U(`kerr`)]]),R([U(u)],a,0,o),F(2),[l,u]=[u,l]}let d=v(`knotFinal`);ue(d),e.uniform1i(d.loc(`uCount`),A),P(d,[[`uKv`,U(l)]]),R(z.knotFinal.map(U),A,0,[n,r]),F(1)},q=(t,n)=>{let r=de(`solve`);e.uniform1i(r.loc(`uCount`),A),e.uniform1f(r.loc(`uE`),t),e.uniform1i(r.loc(`uKnot`),n),P(r,[[`uIn`,U(`in`)],[`uKnots`,U(`k${Math.max(0,n)>>2}`)]]),R(z.solve.map(U),A),F(2)},me=()=>{let t=de(`shape`);e.uniform1i(t.loc(`uCount`),ce()),P(t,[[`uIn`,U(`in`)],[`uBoxes`,U(`box`)],[`uBoxZ`,U(`boxZ`)],[`uSol0`,U(`sol0`)],[`uSol1`,U(`sol1`)],[`uSol2`,U(`sol2`)]]),R([U(`center`)],ce()),F(6)},he=n=>{let r=v(`reduce`);k.boxes=T(k.boxes,1);for(let i of[0,1]){let a=U(`center`),o=ce(),s=0;for(;;){let c=Math.ceil(o/16);if(ue(r),e.uniform1i(r.loc(`uSrcCount`),o),e.uniform1i(r.loc(`uMax`),i),P(r,[[`uSrc`,a]]),c>1){let t=`red${i}${s}`;k[t]=T(k[t],C(c)),e.uniform1i(r.loc(`uCount`),c),e.uniform1i(r.loc(`uOutBase`),0),R([U(t)],c),F(1),a=U(t),o=c,s=1-s;continue}let l=2*n+i;e.uniform1i(r.loc(`uCount`),1),e.uniform1i(r.loc(`uOutBase`),l),e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,U(`boxes`),0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.colorMask(!0,!0,!0,!0),e.viewport(0,0,t,1),e.enable(e.SCISSOR_TEST),e.scissor(l,0,1,1),e.bindVertexArray(b),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.disable(e.SCISSOR_TEST),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),F(1);break}}},J=()=>{let e=1;for(;e<A;)e*=2;return e},ge=()=>C(A),_e=(n,r,i)=>{let a=v(`keys`);ue(a),e.uniform1i(a.loc(`uCount`),A),e.uniform3f(a.loc(`uViewRow`),i[2],i[6],i[10]),P(a,[[`uCenter`,U(`center`)]]),R([U(`keys`)],A),F(1);let o=J();k.permA=T(k.permA,C(o)),k.permB=T(k.permB,C(o));let s=v(`sort`);ue(s),e.uniform1i(s.loc(`uCount`),o),e.uniform1i(s.loc(`uLines`),A),e.uniform1i(s.loc(`uInit`),1),R([U(`permA`)],o),e.uniform1i(s.loc(`uInit`),0);let c=`permA`,l=`permB`;for(let t=2;t<=o;t*=2)for(let n=t/2;n>=1;n/=2)ue(s),e.uniform1i(s.loc(`uStage`),t),e.uniform1i(s.loc(`uStep`),n),P(s,[[`uPerm`,U(c)],[`uKeys`,U(`keys`)],[`uIn`,U(`in`)]]),R([U(l)],o),F(3),[c,l]=[l,c];let u=ge();k.orders=T(k.orders,u*r);let d=v(`copy`);ue(d),e.uniform1i(d.loc(`uCount`),A),e.uniform1i(d.loc(`uRow0`),n*u),P(d,[[`uPerm`,U(c)]]),e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,U(`orders`),0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SCISSOR_TEST),e.viewport(0,n*u,t,u),e.bindVertexArray(b),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),F(1)},ve=()=>C(Math.ceil(ce()/4));return{setInputs:ae,inputsOwner:()=>D,programsReady:g,warm:p,mrtPrimes:H,begin:le,bound:fe,knots:pe,solve:q,shape:me,reduceBox:he,sort:_e,pack:(t,r,i,a,o)=>{let s=v(`pack`);ue(s),e.uniform1i(s.loc(`uCount`),ce()*3),P(s,[[`uCenter`,U(`center`)]]),R([U(`packed`)],ce()*3),F(1);let c=v(`baseLines`);ue(c),e.uniform1i(c.loc(`uCount`),A*n),e.uniform1f(c.loc(`uTuck`),t),P(c,[[`uPacked`,U(`packed`)]]),R([U(`lines`)],A*n),F(1);let l=v(`shadow`);ue(l),e.uniform1i(l.loc(`uCount`),ce()),e.uniform2f(l.loc(`uLightDir`),r.x,r.y),e.uniform1f(l.loc(`uTanElevation`),r.tanElevation),P(l,[[`uCenter`,U(`center`)]]),R([{texture:i.texture,layer:i.layer}],ce()),F(1);let u=ve(),d=oe();k.z=T(k.z,u*o),k.tops=T(k.tops,d*o);let f=v(`zpack`);ue(f),e.uniform1i(f.loc(`uCount`),Math.ceil(ce()/4)),e.uniform1i(f.loc(`uPoints`),ce()),e.uniform1i(f.loc(`uRow0`),a*u),P(f,[[`uCenter`,U(`center`)]]),R([U(`z`)],Math.ceil(ce()/4),a*u),F(1);let p=v(`tops`);ue(p),e.uniform1i(p.loc(`uCount`),A),e.uniform1i(p.loc(`uRow0`),a*d),P(p,[[`uCenter`,U(`center`)]]),R([U(`tops`)],A,a*d),F(1)},basePoints:()=>U(`packed`),baseLines:()=>U(`lines`),writeKnots:(t,n,r)=>{let i=v(`knotWrite`);ue(i);let a=A*r;e.uniform1i(i.loc(`uCount`),a),e.uniform1i(i.loc(`uRow0`),n),e.uniform1i(i.loc(`uLayers`),r),P(i,[`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`].map((e,t)=>[`uKnot${t}`,U(e)])),R([t],a,n),F(8)},fence:()=>{M&&e.deleteSync(M),M=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()},fenceDone:()=>{if(!M)return!0;let t=e.getSyncParameter(M,e.SYNC_STATUS)===e.SIGNALED;return t&&(e.deleteSync(M),M=null),t},pullNext:ie,stageBoxes:()=>ne(`boxes`,U(`boxes`),0,1),stageKnots:()=>{let e=oe();for(let t=0;t<8;t+=1)ne(`k${t}`,U(`k${t}`),0,e)},stageOrders:e=>ne(`orders`,U(`orders`),0,ge()*e),stageZ:e=>{ne(`z`,U(`z`),0,ve()*e),ne(`tops`,U(`tops`),0,oe()*e)},readBoxes:e=>{let t=re(`boxes`),n=new Float32Array(6*e);for(let r=0;r<e;r+=1)for(let e=0;e<3;e+=1)n[6*r+e]=t[2*r*4+e],n[6*r+3+e]=t[(2*r+1)*4+e];return n},readKnots:()=>{let e=new Float32Array(A*32);for(let t=0;t<8;t+=1){let n=re(`k${t}`);for(let r=0;r<A;r+=1)for(let i=0;i<4;i+=1)e[r*32+4*t+i]=n[r*4+i]}return e},readOrders:e=>{let n=ge(),r=re(`orders`),i=[];for(let a=0;a<e;a+=1){let e=new Int32Array(A),o=a*n*t;for(let t=0;t<A;t+=1)e[t]=Math.round(r[(o+t)*4]);i.push(e)}return i},readZ:e=>{let n=ve(),r=oe(),i=ce(),a=re(`z`),o=new Float32Array(i*e);for(let r=0;r<e;r+=1)o.set(a.subarray(r*n*t*4,r*n*t*4+i),r*i);let s=re(`tops`),c=new Float32Array(A*e);for(let n=0;n<e;n+=1){let e=n*r*t;for(let t=0;t<A;t+=1)c[n*A+t]=s[(e+t)*4]}return{z:o,tops:c}},takeOrders:()=>{let e=U(`orders`);return k.orders=void 0,e},orderRows:ge,probe:(n,r,i,a)=>{if(!E||O!==a)throw Error(`stretchGpu: 線ごとの入力が無い`);let o={count:A,wire:j,points:se,model:_,in:k.in,box:k.box,boxZ:k.boxZ};A=a,j=i,se=K(i),_=i.model,k.in=T(k.probeIn,C(a*2)),k.box=T(k.probeBox,oe()),k.boxZ=T(k.probeBoxZ,oe());try{let i=v(`copyInput`);ue(i),e.uniform1i(i.loc(`uCount`),a*2),P(i,[[`uSrc`,E.texture]]),R([U(`in`)],a*2),F(1),fe(0,a);let o=n.length;N=T(N,C(o));let s=new Float32Array(t*C(o)*4);n.forEach((e,t)=>{s[t*4]=e,s[t*4+1]=r[t]}),e.bindTexture(e.TEXTURE_2D,N.texture),e.texSubImage2D(e.TEXTURE_2D,0,0,0,t,C(o),e.RGBA,e.FLOAT,s),e.bindTexture(e.TEXTURE_2D,null);let c=o*se;k.probeOut=T(k.probeOut,C(c));let l=de(`probe`);e.uniform1i(l.loc(`uCount`),c),P(l,[[`uIn`,U(`in`)],[`uBoxes`,U(`box`)],[`uBoxZ`,U(`boxZ`)],[`uProbe`,N.texture]]),R([U(`probeOut`)],c),F(4);let u=ee(U(`probeOut`),0,C(c)),d=new Float32Array(c*3);for(let e=0;e<c;e+=1)for(let t=0;t<3;t+=1)d[e*3+t]=u[e*4+t];return d}finally{k.probeIn=k.in,k.probeBox=k.box,k.probeBoxZ=k.boxZ,k.in=o.in,k.box=o.box,k.boxZ=o.boxZ,A=o.count,j=o.wire,se=o.points,_=o.model}},end:()=>{for(let t of Object.keys(k)){if(t===`orders`)continue;let n=k[t];n&&e.deleteTexture(n.texture),k[t]=void 0}M&&=(e.deleteSync(M),null),te()}}}var Wi=1.5,Gi=.1,Ki=Math.SQRT1_2;function qi(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:0}var Ji=5,Yi=4294967295,Xi=1024,{mask:Zi,shift:Qi}=Fe(Xi),$i=4,ea=1.5,ta=e=>Number.isInteger(e)?`${e}.0`:String(e),na=`
bool needleGateOfLine(int line, int k, vec3 c, float reach, out vec4 plane) {
  plane = vec4(0.0);
  if (!(reach > 0.0)) return false;
  int lt = ${Ji} * line + 2;
  vec4 info = texelFetch(uLines, ivec2(lt & ${Zi}, lt >> ${Qi}), 0);
  if (!(info.w > 0.5) || !(info.x > 0.0)) return false;
  int pt = lt + 1 + k;
  plane = texelFetch(uLines, ivec2(pt & ${Zi}, pt >> ${Qi}), 0);
  if (!(dot(plane.zw, plane.zw) > 0.5)) return false;
  vec2 rel = c.xy - plane.xy;
  float h = -dot(rel, plane.zw);
  return h < reach && h > -2.0 * reach && abs(rel.x * plane.w - rel.y * plane.z) < 2.0 * reach;
}

// 点の実効の半径 r からの門の届き(管・帯・ガラスで同じ)。
float needleReach(float r) {
  return r * ${ta(1.0001)};
}

// 世界の点が面の外(端の外の向き)へ出た量(> 0 なら針の点の外)。
float beyondFace(vec4 plane, vec3 world) {
  return dot(world.xy - plane.xy, plane.zw);
}
`,ra=0,ia=1,aa=2,oa=3,sa=4,ca=5,la=7,ua=`
vec4 fetchPoint(int texel) {
  return texelFetch(uPoints, ivec2(texel & ${Zi}, texel >> ${Qi}), 0);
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
  int lt = ${Ji} * tuckLineOf(q) + 2;
  vec4 lineEnds = texelFetch(uLines, ivec2(lt & ${Zi}, lt >> ${Qi}), 0);
  float total = lineEnds.z - lineEnds.y >= 1.5 ? lineEnds.x : 0.0;
  float back = total - arc;
  return arc <= back ? vec3(arc, 1.0, total) : vec3(back, -1.0, total);
}

// P212・P239: 潜りの区間の長さ tuckSpan と量 tuckDrop(1 か所の GLSL。毛の値の GLSL と共有)。
${Wt}
// P212: 潜りの区間の接線の傾きの sin(|drop′| = r·p(1 − s)^(p−1)·6t(1 − t) / span)。frames.ts の tuckSine と同じ式。
float tuckSine(float d, float r, float len) {
  if (!(len > 0.0) || !(r > 0.0) || !(d < len)) return 0.0;
  float t = max(d, 0.0) / len;
  float slope = r * ${ta(4)} * pow(1.0 - t * t * (3.0 - 2.0 * t), ${ta(3)}) * 6.0 * t * (1.0 - t) / len;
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
      int lt = ${Ji} * tuckLineOf(q) + 2;
      if (texelFetch(uLines, ivec2(lt & ${Zi}, lt >> ${Qi}), 0).x > 0.0) mq = mq < 0.0 ? -1.0 : 1.0;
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
`,da=`#version 300 es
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

${ua}
// P289: strip の頂点の番号(点 = v / 2、側 = v % 2)。uRemapP > 0 なら頂点の番号 id は三角形の列の番号。
int stripVertex(int id) {
  if (uRemapP <= 0) return id;
  int tri = id / 3;
  int c = id - tri * 3;
  int per = 2 * uRemapP - 2;
  int j = tri / per;
  int local = tri - j * per + c;
  int line = int(texelFetch(uOrderTex, ivec2(j & ${Zi}, (j >> ${Qi}) + uOrderRow0), 0).r + 0.5);
  return 2 * (line * uRemapP + (local >> 1)) + (local & 1);
}

// P125・P234: 影の帯の式(光源の像の半幅・半影の箱の半幅・帯の半幅と曲がりの内側の抑え)。src/render/shadowBand.ts の
// SHADOW_BAND_GLSL をそのまま埋める(毛の影の VS と 1 か所の式)。
${We}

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
${na}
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
  if (uMode == ${ia}) {
    int k = gl_VertexID;
    vec2 corner = vec2((k == 0 || k == 2) ? -1.0 : 1.0, k < 2 ? -1.0 : 1.0);
    gl_Position = clipOf(vec3(uPlane.xy + corner * uPlane.z, 0.0));
    return;
  }
  if (uMode == ${aa} || uMode == ${la}) {
    int sv = stripVertex(gl_VertexID);
    int p = sv >> 1;
    float side = (sv & 1) == 0 ? 1.0 : -1.0;
    vec4 s = texelFetch(uShadowPoints, ivec2(p & ${Zi}, p >> ${Qi}), 0);
    float r = effectiveRadius(vec3(s.xy, 0.0));
    float shadowZ = fetchPoint(p * 3).z;
    // P125・P130: 帯の前後の点(線の端では自分。CPU の packShadow の法線と、集光の縁の均しと同じ選び)。
    float shadowMark = fetchPoint(p * 3 + 2).w;
    int shadowPrev = shadowMark < 0.0 ? p : p - 1;
    int shadowNext = shadowMark > 0.0 ? p : p + 1;
    vec2 shadowA = texelFetch(uShadowPoints, ivec2(shadowPrev & ${Zi}, shadowPrev >> ${Qi}), 0).xy;
    vec2 shadowC = texelFetch(uShadowPoints, ivec2(shadowNext & ${Zi}, shadowNext >> ${Qi}), 0).xy;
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
  if (uMode == ${ca}) {
    // P87: 画面いっぱいの三角形(影の被覆の最大で、影の色を 1 度だけ混ぜる)。
    int k = gl_VertexID;
    gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
    return;
  }
  bool ribbon = uMode == ${sa};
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
      // P220(issue #429): 線の端の点の帯の 2 頂点を、軸の外向きに画面で ${ta(Wi)} px 延ばす(断片が生まれるのは画素の中心が
      // strip の内の画素だけなので、端の面が画素の中を通る画素にも断片を作る。延ばした分は FS の端の面の被覆が 0 にする)。
      // 交点の判定・端の面(vSegment・vEndFace)は延ばす前のまま。延ばす向きは軸の画面の写しの長さで割り、画面で一定の幅にする。
      vec2 alongScreen = screenOf(world + t / px) - screenOf(world);
      float alongPx = length(alongScreen);
      world += outward * (${ta(Wi)} / max(alongPx, ${ta(Gi)})) * (t / px);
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
  vNormal = uMode == ${oa} ? outward * t : n;
  vWorld = world;
  vHeight = world.z;
}`,fa=`  float plyWave = 0.5 + 0.5 * sin(6.28318530718 * (vArc / max(uPly.y, 1e-6) + uPly.w * acrossN));
  float ply = 1.0 - uPly.x * uPly.z * plyWave;
  outColor = vec4(shadeThread(N, T, V, ply) * alpha, alpha);`,pa={wave:0,notch:1,scallop:2},ma=`// P110: 溝の凹凸: (溝の深さ plyGain, 溝の形 0 なだらか・1 切れ込み・2 丸い膨らみ, 切れ込みの幅, 未使用)。
uniform vec4 uPlyNormal;
// P208: 継ぎ目からの位置 t ≤ x(1 周 = 1)のうち、周の中の区間 [start, start + width) に入る長さ(x について単調・連続)。
// 区間 [a, b] に入る長さは plyRun(b, …) − plyRun(a, …)。
float plyRun(float x, float start, float width) {
  return floor(x) * width + clamp(fract(x) - start, 0.0, width);
}
`,ha=`0.001`,ga=`  float plyStep = 6.28318530718 * (fwidth(vArc) / max(uPly.y, 1e-6) + abs(uPly.w) * fwidth(vAcrossPx) / max(vRadiusPx, 1e-6));
`,_a=`2.0`,va=`  float plyPhase = 6.28318530718 * (vArc / max(uPly.y, 1e-6) + uPly.w * acrossN);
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
    float plyHalfU = 0.5 * max(plyStep, ${ha}) / 6.28318530718;
    float plyU0 = fract(plyPhase / 6.28318530718 - 0.25);
    float plyA = plyU0 - plyHalfU;
    float plyB = plyU0 + plyHalfU;
    float plyUp = clamp((plyRun(plyB, 0.0, plyWidth) - plyRun(plyA, 0.0, plyWidth)) / (2.0 * plyHalfU), 0.0, 1.0);
    float plyDown = clamp((plyRun(plyB, 1.0 - plyWidth, plyWidth) - plyRun(plyA, 1.0 - plyWidth, plyWidth)) / (2.0 * plyHalfU), 0.0, 1.0 - plyUp);
    float plyFlat = 1.0 - plyUp - plyDown;
    float plyTilt = clamp(plyAmp * plyRise, -${_a}, ${_a});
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
  float plyTilt = clamp(plyAmp * plySlopeH, -${_a}, ${_a});
  N = normalize(N - plyTilt * grooveDir);
  outColor = vec4(shadeThread(N, T, V, 1.0) * alpha, alpha);`,ya=`uniform int uGlowEmit;
`,ba=`  if (uGlowEmit == 1) alpha = vHeight >= 0.0 ? 1.0 : 0.0;
`,xa=(e,t=!1,n=!1,r=!1)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${t?`#define RIBBON_DEPTH 1`:``}
uniform int uMode;
${r?ya:``}uniform vec3 uLight;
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
${n?ma:``}uniform vec4 uEye;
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
${Pe}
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

${He}

void main() {
#ifdef RIBBON_DEPTH
  gl_FragDepth = gl_FragCoord.z;
#endif
${n?ga:``}  if (uMode == ${ia}) {
    outColor = vec4(0.0);
    return;
  }
  // P106: 被覆(edgeCoverage)は、使う所(影の帯・縁の帯)でだけ求める(管・蓋は使わない)。uMode は uniform なので、
  // 分岐の中の dFdx も画素の組でそろう。
  if (uMode == ${aa}) {
    float coverage = shadowCoverage();
    if (uShadowPiece.z > 0.5) coverage *= min(1.0, vBlurPx);
    // 影の暗さ × 被覆を alpha だけに出す(MAX で、画素ごとに被覆の最大を残す)。
    // P104: discard しない(被覆 0 は MAX で効かない。管・蓋と同じ program の深さの検査を後回しにしない)。
    outColor = vec4(0.0, 0.0, 0.0, uShadowColor.a * max(coverage, 0.0));
    return;
  }
  if (uMode == ${la}) {
    float coverage = shadowCoverage();
    // 布の色の上で、影の色を「濃さ × 被覆」の割合で混ぜた色。被覆が大きいほど影の色へ単調に寄るので、重なる帯を MIN(影が布より
    // 暗いとき)か MAX(明るいとき)で合わせると、画素ごとに被覆の最大の 1 度だけの混ぜになる(重なっても 2 度は暗くならない)。
    outColor = vec4(mix(uCloth, uShadowColor.rgb, uShadowColor.a * max(coverage, 0.0)), 1.0);
    return;
  }
  if (uMode == ${ca}) {
    outColor = vec4(uShadowColor.rgb, uFillAlpha);
    return;
  }
  bool ribbon = uMode == ${sa};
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
    vec4 head = texelFetch(uLines, ivec2((${Ji} * line) & ${Zi}, (${Ji} * line) >> ${Qi}), 0);
    vec4 tail = texelFetch(uLines, ivec2((${Ji} * line + 1) & ${Zi}, (${Ji} * line + 1) >> ${Qi}), 0);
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
${r?ba:``}#endif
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
        (endBitsF & 1) != 0 ? -dot(axisNear - vSegment0, vSegmentTangent0) : ${ta(-1e6)},
        (endBitsF & 2) != 0 ? dot(axisNear - vSegment1, vSegmentTangent1) : ${ta(-1e6)},
        (endBitsF & 4) != 0 ? dot(axisNear.xy - vEndFace0.xy, vEndFace0.zw) : ${ta(-1e6)},
        (endBitsF & 8) != 0 ? dot(axisNear.xy - vEndFace1.xy, vEndFace1.zw) : ${ta(-1e6)}) / max(endLength, vec4(1e-9));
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
          (endBitsF & 1) != 0 ? -dot(surface - vSegment0, vSegmentTangent0) : ${ta(-1e6)},
          (endBitsF & 2) != 0 ? dot(surface - vSegment1, vSegmentTangent1) : ${ta(-1e6)},
          (endBitsF & 4) != 0 ? dot(surface.xy - vEndFace0.xy, vEndFace0.zw) : ${ta(-1e6)},
          (endBitsF & 8) != 0 ? dot(surface.xy - vEndFace1.xy, vEndFace1.zw) : ${ta(-1e6)}) / max(endLength, vec4(1e-9));
        if (any(greaterThanEqual(endPx, vec4(${ta(Ki)})))) discard;
        if (any(greaterThan(endPx, vec4(${ta(-Ki)})))) {
          vec2 acrossDir = length(acrossGrad) > 1e-6 ? normalize(acrossGrad) : vec2(1.0, 0.0);
          vec2 axisDir0 = axisGradLength0 > 1e-12 ? vAxisGrad0 / axisGradLength0 : vec2(1.0, 0.0);
          vec2 axisDir1 = axisGradLength1 > 1e-12 ? vAxisGrad1 / axisGradLength1 : vec2(1.0, 0.0);
          vec4 dirSign = sign(vEndScale);
          float nearFace = ${ta(-Ki)};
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
${n?va:fa}
}`,Sa=`vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  float diffuse = max(0.0, dot(N, uLight));
  float brightness = uShading.x + uShading.y * diffuse;
  return uColor * brightness * ply;
}`,Ca=xa(Sa),wa=`#version 300 es
precision highp float;
out vec4 outColor;
void main() {
  outColor = vec4(0.0);
}`,Ta=xa(Sa,!0),Ea={x:-Math.SQRT1_2,y:-Math.SQRT1_2},Da=new Map;function Oa(t){return{material:ee(t),uniforms:e(t)}}function ka(e){let t=Da.get(e);if(t)return t;let n,r=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(r)n=[Number.parseInt(r[1],16)/255,Number.parseInt(r[2],16)/255,Number.parseInt(r[3],16)/255,1];else{let t=/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*(\d*\.?\d+)\s*)?\)$/i.exec(e);if(t)n=[Number(t[1])/255,Number(t[2])/255,Number(t[3])/255,t[4]===void 0?1:Number(t[4])];else if(typeof document<`u`){let t=document.createElement(`canvas`).getContext(`2d`);if(t){t.fillStyle=`#000000`,t.fillStyle=e;let r=String(t.fillStyle);r!==e&&(n=ka(r))}}}let i=n??[0,0,0,1];return Da.set(e,i),i}function Aa(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Unable to create a WebGL shader`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`mesh shader: ${t??``}`)}return r}function ja(e,t,n,r=da){let i=e.createProgram();if(!i)throw Error(`Unable to create a WebGL program`);let a=[];try{if(a.push(Aa(e,e.VERTEX_SHADER,r)),e.attachShader(i,a[0]),a.push(Aa(e,e.FRAGMENT_SHADER,t)),e.attachShader(i,a[1]),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw Error(`mesh program: ${e.getProgramInfoLog(i)??``}`);n?.push(...a)}catch(t){for(let t of a)e.deleteShader(t);throw e.deleteProgram(i),t}return i}function Ma(e,t){let n=[],r=[];try{for(let i of t)n.push(ja(e,i,r));return n}catch{for(let t of r)e.deleteShader(t);for(let t of n)e.deleteProgram(t);return null}}function Na(e,t,n=da){return Oe(e,n,t,t=>e.linkProgram(t))}function Pa(e,t,n,r){let i,a,o=``,s=()=>i===void 0&&a!==void 0,c=()=>{if(i!==void 0)return i;if(!Be(e))return i=r(),i;a??=t.map(([t,n])=>X(e,{start:()=>Na(e,t,n),adopt:e=>e,sync:()=>null,failed:e=>{o||=e}}));let s=a.map(e=>e.poll());if(!s.some(e=>e===void 0)){if(s.some(e=>e===null)){for(let t of s)t&&e.deleteProgram(t);return i=null,i}return i=n(s),i}};return{poll:c,pending:s,settle:()=>(s()&&c(),!s()),error:()=>o}}var Fa={points:`uPoints`,shadowPoints:`uShadowPoints`,lines:`uLines`,texWidth:`uTexWidth`,sides:`uSides`,mode:`uMode`,viewProj:`uViewProj`,pixelScale:`uPixelScale`,radius:`uRadius`,widen:`uWiden`,minRadius:`uMinRadius`,plane:`uPlane`,light:`uLight`,color:`uColor`,shading:`uShading`,shadowColor:`uShadowColor`,fillAlpha:`uFillAlpha`,ply:`uPly`,eye:`uEye`,fringe:`uFringe`,viewport:`uViewport`,ribbonPass:`uRibbonPass`,cloth:`uCloth`,penumbra:`uPenumbra`,tuck:`uTuck`,shadowSplit:`uShadowSplit`,shadowPiece:`uShadowPiece`,orderTex:`uOrderTex`,orderRow0:`uOrderRow0`,remapP:`uRemapP`};function Ia(e,t){let n={};for(let r of Object.keys(Fa))n[r]=e.getUniformLocation(t,Fa[r]);return{program:t,u:n}}function La(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function Ra(e){let t=new Uint32Array(e.length+1);for(let n=0;n<e.length;n+=1)t[n+1]=t[n]+e[n].center.length;let n=t[e.length],r=new Float64Array(n*3),i=new Float64Array(n*2),a=new Float64Array(n*2),o=new Float64Array(n);return e.forEach((e,n)=>{e.center.forEach((s,c)=>{let l=t[n]+c;r[l*3]=s.x,r[l*3+1]=s.y,r[l*3+2]=s.z,i[l*2]=e.shadow[c].x,i[l*2+1]=e.shadow[c].y,a[l*2]=e.normal[c].x,a[l*2+1]=e.normal[c].y,o[l]=e.lightSide[c]})}),{count:e.length,start:t,center:r,shadow:i,normal:a,lightSide:o}}function za(e,t,n,r,i,a){let o=e.fov>0?e.eye/e.near:1;return Jr(Math.max(n/2*t*o*r+i,a))}var Ba=new Float64Array;function Va(e,t,n){let r=e.center;Ba.length<e.count&&(Ba=new Float64Array(e.count));for(let i=0;i<e.count;i+=1){let a=e.start[i],o=e.start[i+1],s=0;for(let e=a;e<o;e+=1)s+=t[2]*r[e*3]+t[6]*r[e*3+1]+t[10]*r[e*3+2];Ba[i]=o>a?s/(o-a):0,n[i]=i}let i=(t,n)=>{let i=e.start[t],a=e.start[t+1]-1;return n<3?r[i*3+n]:n<6?r[a*3+n-3]:a-i};n.subarray(0,e.count).sort((e,t)=>{let n=Ba[e]-Ba[t];if(n!==0)return n;for(let n=0;n<7;n+=1){let r=i(e,n)-i(t,n);if(r!==0)return r}return 0})}var Ha=new Float64Array,Ua=new Float64Array,Wa=new Float64Array,Ga=new Uint8Array,Ka=new Uint8Array,qa=new Float64Array(16);function Ja(e,t,n,r,i,a,o,s,c){let l=n-e,u=r-t,d=i-n,f=a-r,p=Math.sqrt(l*l+u*u),m=Math.sqrt(d*d+f*f);if(s||c)return(s?m:p)<.5;if(p<.5||m<.5)return!0;let h=Math.abs(l*f-u*d)/(p*m);return(l*d+u*f)/(p*m)<0||o*h>.5*Math.min(p,m)}function Ya(e,t,n,r,i,a){let o=e.start[e.count]??0;Ua.length<o&&(Ha=new Float64Array(o*2),Ua=new Float64Array(o),Wa=new Float64Array(o),Ga=new Uint8Array(o),Ka=new Uint8Array(o));let s=r.view,c=r.proj,l=qa;for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=c[r*4+t]*s[e*4+r];l[e*4+t]=n}let u=l[0],d=l[1],f=l[3],p=l[4],m=l[5],h=l[7],g=l[8],_=l[9],v=l[11],y=l[12],b=l[13],x=l[15],S=i.pixelScale,C=i.radius,w=i.widen,T=i.minRadius,E=i.fringe,D=.5*i.viewportW,O=.5*i.viewportH,k=Ha,A=Ua,j=i.tuck!==void 0&&i.tuck>0?i.tuck:0;for(let n=0,r=0;n<o;n+=1,r+=12){let i=t[r],o=t[r+1],s=t[r+2],c=f*i+h*o+v*s+x,l=S/(c>1e-6?c:1e-6),M=l>0?Math.max(C*l+w,T)/l:C,N=t[r+11],P=t[r+4],F=t[r+5],I=t[r+6];if(j>0){let n=t[r+7],i=t[r+3],a=e.start[n+1],o=a-e.start[n]>=3?t[(a-1)*12+3]:0,c=o-i,l=i<=c?i:c,u=i<=c?1:-1,d=Ht(M,j,o),f=Ut(l,M,d);if(f>0){s-=f;let e=Jt(P,F,I,Gt(l,M,d),u);P=e[0],F=e[1],I=e[2],N!==0&&(N=N<0?-1:1)}else N!==0&&t[(a-1)*12+3]>0&&(N=N<0?-1:1)}if(N!==0){let e=(N<0?1-Math.abs(N):Math.abs(N)-1)*M;i+=e*P,o+=e*F,s+=e*I}a&&(a[n*4]=i,a[n*4+1]=o,a[n*4+2]=s,a[n*4+3]=M);let L=f*i+h*o+v*s+x,R=L>1e-6?L:1e-6;k[n*2]=((u*i+p*o+g*s+y)/R+1)*D,k[n*2+1]=((d*i+m*o+_*s+b)/R+1)*O,A[n]=S/R*M+E}let M=Wa,N=Ga,P=Ka;for(let r=0;r<e.count;r+=1){let i=e.start[r],a=e.start[r+1],o=a-i>=2;for(let e=i;e<a;e+=1){let t=e===i,n=e===a-1,r=t?e:e-1,s=n?e:e+1;N[e]=o&&Ja(k[r*2],k[r*2+1],k[e*2],k[e*2+1],k[s*2],k[s*2+1],A[e],t,n)?1:0,M[e]=t?0:M[e-1]+Math.hypot(k[e*2]-k[r*2],k[e*2+1]-k[r*2+1])}let s=-1/0;for(let e=i;e<a;e+=1)N[e]&&(s=Math.max(s,M[e]+A[e])),P[e]=+(M[e]<=s);let c=1/0;for(let e=a-1;e>=i;--e){let n=e===a-1?e:e+1;N[n]&&(c=Math.min(c,M[n]-A[n]));let i=P[e]===1||M[n]>=c;t[e*12+7]=2*r+ +!!i}let l=r*4*Ji;if(o){n[l]=k[i*2],n[l+1]=k[i*2+1],n[l+2]=k[(i+1)*2],n[l+3]=k[(i+1)*2+1],n[l+4]=k[(a-1)*2],n[l+5]=k[(a-1)*2+1],n[l+6]=k[(a-2)*2],n[l+7]=k[(a-2)*2+1],n[l+8]=t[(a-1)*12+3],n[l+9]=i,n[l+10]=a-1,n[l+11]=+(j>0);for(let e=0;e<2;e+=1){let r=e===0?i:a-1,o=e===0?i+1:a-2,s=t[r*12],c=t[r*12+1],u=s-t[o*12],d=c-t[o*12+1],f=Math.hypot(u,d),p=l+12+4*e;j>0&&f>0?(n[p]=s,n[p+1]=c,n[p+2]=u/f,n[p+3]=d/f):n.fill(0,p,p+4)}}else n.fill(0,l,l+20)}}function Xa(e,t){let n=typeof t==`number`&&Number.isFinite(t)&&t>0?t/2:0;if(n===0)return new Float32Array;let r=Math.max(8,Math.min(64,Math.ceil(Math.PI/Math.acos(Math.max(-1,1-.05/n))))),i=[],a=[];for(let e=0;e<=r;e+=1)a.push(Math.cos(2*Math.PI*e/r),Math.sin(2*Math.PI*e/r));for(let t of e){let e=t.points,o=Math.floor(e.length/2);for(let t=0;t<o;t+=1){let o=e[2*t],s=e[2*t+1];if(Number.isFinite(o)&&Number.isFinite(s))for(let e=0;e<r;e+=1)i.push(o,s,o+n*a[2*e],s+n*a[2*e+1],o+n*a[2*e+2],s+n*a[2*e+3])}let s=t.closed&&o>2?o:o-1;for(let t=0;t<s;t+=1){let r=(t+1)%o,a=e[2*t],s=e[2*t+1],c=e[2*r],l=e[2*r+1],u=Math.hypot(c-a,l-s);if(!(u>0)||!Number.isFinite(u))continue;let d=-(l-s)/u*n,f=(c-a)/u*n;i.push(a+d,s+f,c+d,l+f,c-d,l-f,a+d,s+f,c-d,l-f,a-d,s-f)}}return Float32Array.from(i)}var Za=[`KHR_parallel_shader_compile`,`EXT_color_buffer_float`,`EXT_color_buffer_half_float`,`EXT_depth_clamp`];function Qa(e,t){let r=e.getContext(`webgl2`,{antialias:!0,depth:!0,stencil:!0,preserveDrawingBuffer:!0});if(!r)throw Error(`WebGL2 context is unavailable`);let i=Z(r,Ue.points),a=Z(r,Ue.shadow),o=Z(r,Ue.lines),s=Z(r,Ue.transmitWindow),c=Z(r,Ue.transmitAbsorb),l=Z(r,Ue.transmitReflect),u=t.nonBlockingPrograms===!0;if(u?ke(r):Ne(r),u)for(let e of Za)r.getExtension(e);let d=[],f=e=>{let t=!1;return d.push({pending:()=>t&&e.pending(),settle:()=>!t||e.settle()}),{want:()=>{t=!0}}},p=!u,m=!1,h=(e,t)=>{if(e?.hairTarget){if(!p)m=!0;else return e.hairTarget(t)}},g=null,_,y=!1,b,x=!1,S=!u,C=()=>p||S,T=(e,t,n)=>{let i=Pa(r,e,t,n),a=f(i);return{...i,poll:()=>(a.want(),i.poll()),warm:()=>i.poll()}},E=T([[Ca],[Ta],[wa]],e=>e.map(e=>Ia(r,e)),()=>[Ia(r,ja(r,Ca)),Ia(r,ja(r,Ta)),Ia(r,ja(r,wa))]),D,O,k,A=!1,j=()=>{if(A)return!0;let e=E.poll();if(e===void 0)return!1;if(e===null)throw Error(`mesh ${E.error()}`);return[D,O,k]=e,A=!0,!0};u||j();let M,N=`#version 300 es
precision highp float;
uniform vec4 uColor;
out vec4 outColor;
void main() {
  outColor = vec4(uColor.rgb * uColor.a, uColor.a);
}`,P=`#version 300 es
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
}`,F=T([[N,P]],e=>e[0],()=>ja(r,N,void 0,P)),I=()=>{if(M)return M;let e=F.poll();if(e===void 0)return;if(e===null)throw Error(`mesh ${F.error()}`);let t=r.createVertexArray(),n=r.createBuffer();if(!t||!n)throw Error(`Unable to create print buffers`);return r.bindVertexArray(t),r.bindBuffer(r.ARRAY_BUFFER,n),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0),r.bindVertexArray(null),M={program:e,vao:t,buffer:n,viewProj:r.getUniformLocation(e,`uViewProj`),offset:r.getUniformLocation(e,`uOffset`),clampZ:r.getUniformLocation(e,`uClampZ`),depthClamp:(()=>{let e=r.getExtension(`EXT_depth_clamp`);return typeof e?.DEPTH_CLAMP_EXT==`number`?e.DEPTH_CLAMP_EXT:void 0})(),cover:r.getUniformLocation(e,`uCover`),color:r.getUniformLocation(e,`uColor`)},M};r.STATIC_DRAW,r.ARRAY_BUFFER,r.FLOAT,r.FRAMEBUFFER,r.DEPTH_TEST,r.CULL_FACE,r.SAMPLE_ALPHA_TO_COVERAGE,r.TRIANGLE_FAN,r.TRIANGLES,r.STENCIL_TEST,r.ALWAYS,r.NOTEQUAL,r.EQUAL,r.KEEP,r.REPLACE,r.INVERT,r.STENCIL_BUFFER_BIT,r.BLEND,r.FUNC_ADD,r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE_MINUS_DST_ALPHA,r.DST_ALPHA,r.ZERO;let L,R=[],z,B,V={first:0,count:0},H=new Float32Array(16),U=(e,t)=>{for(let n=0;n<4;n+=1)for(let r=0;r<4;r+=1){let i=0;for(let t=0;t<4;t+=1)i+=e.proj[t*4+r]*e.view[n*4+t];t[n*4+r]=i}return t},W=(e,t,n,i=!1,a)=>{let o=e.print;if(!o)return;let s=I();if(!s)return;if(De(`print`),L!==o.contours||z!==o.lines||!Object.is(B,o.width)){L=o.contours,z=o.lines,B=o.width;let e=0;R=[];for(let t of o.contours){let n=Math.floor(t.points.length/2);n<3||(R.push({first:e/2,count:n}),e+=n*2)}let t=o.lines?Xa(o.lines,o.width):new Float32Array;V={first:e/2,count:t.length/2};let n=new Float32Array(e+t.length),i=0;for(let e of o.contours){let t=Math.floor(e.points.length/2);if(!(t<3))for(let r=0;r<t*2;r+=1)n[i++]=e.points[r]}n.set(t,i),r.bindBuffer(r.ARRAY_BUFFER,s.buffer),r.bufferData(r.ARRAY_BUFFER,n,r.STATIC_DRAW)}let c=Number.isFinite(o.opacity)?Math.min(1,Math.max(0,o.opacity)):0,l=ka(o.color);r.bindFramebuffer(r.FRAMEBUFFER,a??null),r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight),r.disable(r.DEPTH_TEST),r.depthMask(!1),r.disable(r.CULL_FACE),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.useProgram(s.program),r.bindVertexArray(s.vao),r.uniformMatrix4fv(s.viewProj,!1,t),r.uniform2f(s.offset,La(o.offsetX,0),La(o.offsetY,0)),r.enable(r.STENCIL_TEST),r.stencilMask(1),r.stencilFunc(r.ALWAYS,0,1),r.stencilOp(r.KEEP,r.KEEP,r.INVERT),r.colorMask(!1,!1,!1,!1),r.uniform1i(s.cover,0),r.uniform1i(s.clampZ,+(s.depthClamp===void 0)),s.depthClamp!==void 0&&r.enable(s.depthClamp);for(let e of R)X||r.drawArrays(r.TRIANGLE_FAN,e.first,e.count);if(V.count>0&&(r.stencilFunc(r.ALWAYS,1,1),r.stencilOp(r.KEEP,r.KEEP,r.REPLACE),X||r.drawArrays(r.TRIANGLES,V.first,V.count)),s.depthClamp!==void 0&&r.disable(s.depthClamp),r.colorMask(!0,!0,!0,!0),r.stencilMask(0),r.stencilFunc(r.NOTEQUAL,0,1),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.uniform1i(s.cover,1),r.uniform4f(s.color,l[0],l[1],l[2],c),r.enable(r.BLEND),r.blendEquation(r.FUNC_ADD),i)c>=1?(r.blendFuncSeparate(r.ONE,r.ZERO,r.ZERO,r.ONE),X||r.drawArrays(r.TRIANGLES,0,3),n?.(c,s)):n?.(c,s)||(r.uniform4f(s.color,l[0],l[1],l[2],c),r.enable(r.BLEND),r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE),X||r.drawArrays(r.TRIANGLES,0,3));else{r.blendFuncSeparate(r.ONE_MINUS_DST_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE),X||r.drawArrays(r.TRIANGLES,0,3);let t=1-Ie(e).kappaDark;r.uniform4f(s.color,l[0]*t,l[1]*t,l[2]*t,c),r.blendFuncSeparate(r.DST_ALPHA,r.ONE,r.ZERO,r.ONE),X||r.drawArrays(r.TRIANGLES,0,3)}r.stencilMask(255),r.disable(r.STENCIL_TEST),r.disable(r.BLEND),r.colorMask(!1,!1,!1,!0),r.uniform4f(s.color,0,0,0,ka(e.background)[3]),X||r.drawArrays(r.TRIANGLES,0,3),r.colorMask(!0,!0,!0,!0),r.enable(r.BLEND),r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE),r.depthMask(!0),r.enable(r.DEPTH_TEST),r.bindVertexArray(Fe),Oe(`print`)},G=!1,te=new Map,ne=e=>{if(e===void 0)return;let t=te.get(e);if(t)return t;let n=v(e)?.mesh?.light;if(!n)return;let i=[xa(n.glsl,!1,!1,n.emit===!0),xa(n.glsl,!0)],a={name:e,light:n,set:T(i.map(e=>[e]),e=>e,()=>Ma(r,i)),failed:!1};return te.set(e,a),a};for(let e of w)ne(e);let re=e=>{let t=wt;return t?t.opaqueUnavailable(e):!1},ae=(e,t,n)=>({...Ia(r,t),lit:e.light.uniforms.map(e=>r.getUniformLocation(t,e)),...n&&e.light.emit?{glowEmit:r.getUniformLocation(t,`uGlowEmit`)}:{}}),oe=e=>{if(e.tube||e.failed)return e.tube;let t=e.set.poll();if(t!==void 0){if(!t)e.failed=!0;else return e.tube=ae(e,t[0],!0),e.ribbon=ae(e,t[1],!1),e.tube}},se=new Map,ce=new Map,le=e=>{let t=ce.get(e);if(!t){let n=ne(e)?.light,i=n?.glsl??Sa,a=[xa(i,!1,!0,n?.emit===!0),xa(i,!0,!0)];t=T(a.map(e=>[e]),e=>e,()=>Ma(r,a)),ce.set(e,t)}return t},ue=e=>{let t=se.get(e);if(t!==void 0)return t;let n=le(e).poll();if(n===void 0)return null;let i=ne(e)?.light,a=n?n.map((e,t)=>({...Ia(r,e),lit:i?i.uniforms.map(t=>r.getUniformLocation(e,t)):void 0,glowEmit:i?.emit&&t===0?r.getUniformLocation(e,`uGlowEmit`):void 0,plyNormal:r.getUniformLocation(e,`uPlyNormal`)})):null;return se.set(e,a),a},de=t.reverseSegments===!0,fe=t.causticZero===!0,pe=t.causticExact===!0,q={gl:r,get vao(){return Fe},tubeMode:ra,capMode:oa,clothMode:ia,shadowMode:aa,get edgeScreen(){return Ha},get edgeReach(){return Ua},edgeFringe:ea,needleGateGlsl:na,plyMaxTilt:_a,plyProfileCode:e=>pa[e]??pa.wave,get reverseSegments(){return de},get causticZero(){return fe},get causticExact(){return pe},inputActive:()=>t.inputSign?.()===!0,lastStep:e=>Fn(e),colorChannels:ka,drawStrips:()=>zn(),drawReverseStrip:()=>{Bn(),X||r.drawElements(r.TRIANGLE_STRIP,lt,r.UNSIGNED_INT,0),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,ze)},drawHairAtTubeDepth:(e,t)=>Kn(e,t),drawHairShadowAfterCompose:e=>Gn(e),vertexShader:da,texels:{width:Xi,mask:Zi,shift:Qi,perLine:Ji},passOf:e=>Ia(r,e),useWithUniforms:e=>Rn(e),clothStage:()=>Wn(),isBandFrame:()=>G,unit:{index:[Ue.transmitWindow,Ue.transmitAbsorb,Ue.transmitReflect],texture:[s,c,l]},lazySet:T,wantedWaiter:f,framebufferCheck:()=>Et(r),createProgram:(e,t,n)=>ja(r,e,t,n),passBegin:e=>De(e),passEnd:e=>Oe(e),skipping:()=>X},me=new Map,he=e=>{if(e===void 0)return;let t=me.get(e);if(t)return t;let n=(v(e)?.mesh)?.stages?.(q);return n&&me.set(e,n),n},J=t.passProbe,ge=t.hairSeam===!0,_e=t.hairPath,ve=t.hairProbe,ye=t.shadowLowRes!==!1,be=t.workExact===!0,xe=new Float64Array,Se,Y,Ce,we=t.hairShadowLayer,Te=t.hairPrecompute,Ee=!1,X=!1,De=e=>{J&&(X=J.begin(e)===!1&&e!==`prepare`)},Oe=e=>{J&&(X=!1,J.end(e))},Ae,je,Me=(e,t)=>{if(!e||Ae)return t();Ae=e,je=e.enter(`draw`);try{return t()}finally{je?.(),je=void 0,Ae=void 0}},Pe=(e,t)=>{let n=Ae;if(!n)return t();je?.(),je=void 0;try{return n.measure(e,t)}finally{je=n.enter(`draw`)}},Fe=r.createVertexArray(),ze=r.createBuffer(),He=r.createTexture(),We=r.createTexture(),Ge=r.createTexture();if(!Fe||!ze||!He||!We||!Ge)throw Error(`Unable to create WebGL mesh buffers`);r.bindVertexArray(Fe),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,ze),r.bindVertexArray(null);for(let e of[He,We,Ge])r.bindTexture(r.TEXTURE_2D,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE);r.bindTexture(r.TEXTURE_2D,null);let qe,Je=new Float32Array,Ze=0,Qe=new Float32Array,$e=0,et=new Float32Array,tt=0,it,at=0,ot=0,st=0,ct=0,lt=0,ut=new Int32Array,dt=new Int32Array,mt=0,ht=new Uint32Array,gt=0,_t=null,vt=-1,yt=(e,t,n,r)=>{let i=r;for(let a=0;a<e.count;a+=1){let o=t[a],s=e.start[o],c=e.start[o+1];if(!(c-s<2)){i>r&&(n[i++]=Yi);for(let e=2*s;e<2*c;e+=1)n[i++]=e}}},bt=(e,t)=>{Va(e,t,dt);let n=!1;for(let t=0;t<e.count;t+=1)if(dt[t]!==ut[t]){n=!0;break}n&&(ut.set(dt.subarray(0,e.count)),yt(e,ut,ht,0),r.bindVertexArray(Fe),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,ze),r.bufferSubData(r.ELEMENT_ARRAY_BUFFER,mt*Uint32Array.BYTES_PER_ELEMENT,ht),r.bindVertexArray(null),gt+=1)},xt,Ct,wt,Tt={ambient:0,diffuse:0,specular:0,ply:0,plyPitch:0,plyContrast:0,plySlope:0},Dt=new Float32Array(16),Ot,kt=t=>{let n=t.scale??1,i=Math.max(1,Math.round(t.cssW*n*t.dpr)),a=Math.max(1,Math.round(t.cssH*n*t.dpr)),o=t.cssW*n,s=t.cssH*n,c=t.dpr*n;qe&&qe.bitmapW===i&&qe.bitmapH===a&&qe.cssW===o&&qe.cssH===s&&qe.transform===c&&e.width===i&&e.height===a||(Ot=void 0,e.width=i,e.height=a,e.style.width=`${o}px`,e.style.height=`${s}px`,r.scissor(0,0,i,a),qe={bitmapW:i,bitmapH:a,cssW:o,cssH:s,transform:c})},At=e=>{e.reverseSegments!==void 0&&(de=e.reverseSegments===!0),e.causticZero!==void 0&&(fe=e.causticZero===!0),e.causticExact!==void 0&&(pe=e.causticExact===!0),e.passProbe!==void 0&&(J=e.passProbe),e.hairSeam!==void 0&&(ge=e.hairSeam===!0),e.hairPath!==void 0&&(_e=e.hairPath),e.hairProbe!==void 0&&(ve=e.hairProbe),e.hairShadowLayer!==void 0&&(we=e.hairShadowLayer),e.hairPrecompute!==void 0&&(Te=e.hairPrecompute),e.shadowLowRes!==void 0&&(ye=e.shadowLowRes!==!1),e.workExact!==void 0&&(be=e.workExact===!0),kt(e)},jt=(e,t,n,r)=>{let i=n.count;if(!e||t!==r||e.length!==i+1)return!1;for(let t=0;t<=i;t+=1)if(e[t]!==n.start[t])return!1;return!0},It=(e,t)=>{if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0},Lt=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],Rt,zt=()=>{if(!Rt){let e=r.createBuffer();if(!e)throw Error(`Unable to create WebGL mesh buffers`);Rt={buffer:e,start:void 0,sides:0,tubeCount:0,capCount:0,shadowCount:0,ribbonCount:0,lineOrder:new Int32Array,nextOrder:new Int32Array,stripBase:0,stripIndex:new Uint32Array}}let e=Rt,t={buffer:e.buffer,start:e.start,sides:e.sides,tubeCount:e.tubeCount,capCount:e.capCount,shadowCount:e.shadowCount,ribbonCount:e.ribbonCount,lineOrder:e.lineOrder,nextOrder:e.nextOrder,stripBase:e.stripBase,stripIndex:e.stripIndex};Rt={buffer:ze,start:it,sides:at,tubeCount:ot,capCount:st,shadowCount:ct,ribbonCount:lt,lineOrder:ut,nextOrder:dt,stripBase:mt,stripIndex:ht},ze=t.buffer,it=t.start,at=t.sides,ot=t.tubeCount,st=t.capCount,ct=t.shadowCount,lt=t.ribbonCount,ut=t.lineOrder,dt=t.nextOrder,mt=t.stripBase,ht=t.stripIndex,gt+=1,Ct=void 0,r.bindVertexArray(Fe),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,ze),r.bindVertexArray(null)},Bt,Vt=0,Ht=(e,t,n)=>{for(let e=0;e<16;e+=1)Lt[e]=n[e];jt(it,at,e,t)||(Rt&&jt(Rt.start,Rt.sides,e,t)?zt():(Bt&&it&&at===Vt&&It(it,Bt)&&zt(),Wt(e,t,n)))},Ut=(e,t,n)=>{let r=Bt!==void 0&&it!==void 0&&at===Vt&&It(it,Bt);Bt=e.start.slice(0,e.count+1),Vt=t,jt(it,at,e,t)||Rt&&jt(Rt.start,Rt.sides,e,t)||(r?(Wt(e,t,n),Ot&&(Ot.geometryValid=!1)):(zt(),Wt(e,t,n),zt()))},Wt=(e,t,n)=>{let i=e.count;Ct=void 0;let a=qr(e.start,i,t);ot=a.tubeCount,st=a.capCount,ct=a.shadowCount,lt=0;for(let t=0;t<i;t+=1){let n=e.start[t+1]-e.start[t];n>=2&&(lt+=+(lt>0)+2*n)}let o=new Uint32Array(a.index.length+lt);o.set(a.index);for(let e=0;e<a.tubeCount;e+=3){let n=Math.floor(o[e]/t),r=Math.floor(o[e+1]/t),i=Math.floor(o[e+2]/t),a=Math.min(n,r,i);if(i===a)continue;let[s,c,l]=[o[e],o[e+1],o[e+2]];n===a?(o[e]=c,o[e+1]=l,o[e+2]=s):(o[e]=l,o[e+1]=s,o[e+2]=c)}ut.length<i&&(ut=new Int32Array(i),dt=new Int32Array(i)),Va(e,n,ut),mt=a.index.length,yt(e,ut,o,mt),ht=new Uint32Array(lt),ht.set(o.subarray(mt)),gt+=1,r.bindVertexArray(Fe),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,ze),r.bufferData(r.ELEMENT_ARRAY_BUFFER,o,r.STATIC_DRAW),r.bindVertexArray(null),it=e.start.slice(0,i+1),at=t},Gt=(e,t)=>{let n=e.shadow;for(let r=0;r<e.count;r+=1){let i=e.start[r],a=e.start[r+1];for(let e=i;e<a;e+=1){let r=e>i?e-1:e,o=e+1<a?e+1:e,s=n[o*2]-n[r*2],c=n[o*2+1]-n[r*2+1],l=Math.hypot(s,c),u=e*$i;t[u]=n[e*2],t[u+1]=n[e*2+1],t[u+2]=l>0?-c/l:0,t[u+3]=l>0?s/l:0}}},Kt=(e,t,n,i)=>{r.bindTexture(r.TEXTURE_2D,e),i&&r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,Xi,n,0,r.RGBA,r.FLOAT,null),r.texSubImage2D(r.TEXTURE_2D,0,0,0,Xi,n,r.RGBA,r.FLOAT,t)},qt=(e,t=!1,n)=>{let i=ka(e.background);r.bindFramebuffer(r.FRAMEBUFFER,n??null),r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight),r.colorMask(!0,!0,!0,!0),r.depthMask(!0),r.disable(r.SCISSOR_TEST),n&&(r.drawBuffers([r.COLOR_ATTACHMENT0,r.COLOR_ATTACHMENT1]),r.clearBufferfv(r.COLOR,1,[0,0,0,0]),r.drawBuffers([r.COLOR_ATTACHMENT0])),r.clearColor(i[0],i[1],i[2],t?0:i[3]),r.clearDepth(1),X||r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT|(e.print?r.STENCIL_BUFFER_BIT:0))},Jt=(e,t,n,r,i,a)=>{let o=La((t.mesh??{}).cameraFov,45),s=t.view,c=La(s?.tilt,0),l=La(s?.turn,0),u=La(s?.zoom,1)>0?La(s?.zoom,1):1,d=s?.center??{x:n/2,y:r/2},f=Math.max(0,La(t.width,1)),p=0;if(i!==void 0)p=i;else for(let t=2;t<e.center.length;t+=3)e.center[t]>p&&(p=e.center[t]);return{camera:Ft({tilt:c,turn:l,zoom:u,center:d,cssW:n,cssH:r,fov:o,rScene:a?Nt(a,d):Pt(e,d),zLimit:p,width:f}),zoom:u,center:d,width:f,zLimit:p}},Xt=new Float64Array,Zt=new Float64Array,Qt=new Float64Array,$t=(e,t)=>{let n=qi(t.mesh?.tuckRatio),r=e.band,i=e.bandNormal,a=Math.max(0,La(t.band?.width,0))/2;if(!(n>0)||!(a>0)||!r||!i)return e;let o=(e.start[e.count]??0)*3;Xt.length<o&&(Xt=new Float64Array(o),Zt=new Float64Array(o),Qt=new Float64Array(o));let s=Xt.subarray(0,o),c=Zt.subarray(0,o),l=Qt.subarray(0,o);return Yt(e.start,e.count,e.center,r,i,a,n,s,c,l)===0?e:{...e,center:s,band:c,bandNormal:l}},tn=null,nn=0,rn=new Float32Array,an=new Int32Array,on=new Float32Array(16),sn=(e,t)=>{let n=t.fuzz?.amount;return typeof n==`number`&&Number.isFinite(n)&&n>0&&!!t.band&&!!e.band&&e.count>0&&(e.start[e.count]??0)>0},cn=null,dn=(e,t,{camera:n,zoom:a,center:o,width:s,transform:c})=>{let l=t.fuzz,u=t.band,d=e.start[e.count]??0,f=Math.max(1,Math.ceil(d*3/Xi)),p=f>nn||!tn;p&&(nn=Math.max(f,nn),rn=new Float32Array(Xi*nn*4)),en(e,rn);let m=e.band,h=e.bandNormal;for(let e=0;e<d;e+=1){let t=e*12,n=m[e*3],r=m[e*3+1],i=m[e*3+2],a=rn[t+4],o=rn[t+5],s=rn[t+6],c=h&&(o*i-s*r)*h[e*3]+(s*n-a*i)*h[e*3+1]+(a*r-o*n)*h[e*3+2]<0?-1:1;rn[t+8]=c*n,rn[t+9]=c*r,rn[t+10]=c*i}r.activeTexture(i),tn||(tn=r.createTexture(),r.bindTexture(r.TEXTURE_2D,tn),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),tn&&Kt(tn,rn,nn,p),r.activeTexture(r.TEXTURE0),an.length<e.count&&(an=new Int32Array(e.count)),Va(e,n.view,an),U(n,on);let g=a*(n.fov>0?n.eye:1)*c,_=rr(e,l,s,on,g),y=ft(t,Tt),b=t.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},x=t.light?.elevation??Math.PI/4,S=n.view,C=v(t.material?.name)?.hair,w=C?.transmit?.(t,`band`);return{frame:{items:e,order:an.subarray(0,e.count),fuzz:l,threadWidth:s,offsetX:La(e.offsetX,0),offsetY:La(e.offsetY,0),viewProj:on,nearScale:_.scale,pixelScale:g,transform:c,eye:n.fov>0?[o.x+S[2]*n.eye,o.y+S[6]*n.eye,S[10]*n.eye,1]:[S[2],S[6],S[10],0],light:[b.x*Math.cos(x),b.y*Math.cos(x),Math.sin(x)],color:ka(C?.bandColor?.(t)??u.front),ambient:y.ambient,diffuse:y.diffuse,...w?{transmission:w}:{},layerAbove:w?C?.layerAbove?.(t):void 0,sheen:Oa(t),seam:ge,path:_e??`precompute`,probe:ve,flow:e.flow,flowReach:typeof l.flowReach==`number`?l.flowReach:NaN,holeWindow:(typeof l.holeWindow==`number`?l.holeWindow:NaN)*s,onPrecompute:Te,exact:be,lineBoxes:gn(e.count,t),band:{halfWidth:Math.max(0,La(u.width,0))/2,thickness:Ye(u.thickness),depth:hn(e,t,n.view)}},bounds:_.bounds}},fn=(e,t,n,a)=>{let o=cn;if(cn=null,!t.fuzz||!t.band||!e.band||!sn(e,t))return;Ee=!0,De(`hair`);let s;o?(s=o.frame,r.activeTexture(i),r.bindTexture(r.TEXTURE_2D,tn),r.activeTexture(r.TEXTURE0)):s=dn(e,t,n).frame,Y??=yr(r,Fe,Zi,Qi),Y.draw(s,X,a?{emissionTarget:a}:void 0),r.enable(r.BLEND),r.activeTexture(i),r.bindTexture(r.TEXTURE_2D,null),r.activeTexture(r.TEXTURE0),Oe(`hair`)},pn=(e,t,n)=>{Ee=!0,De(`hair`);let a=cn??dn(e,t,n);cn=a,r.activeTexture(i),r.bindTexture(r.TEXTURE_2D,tn),r.activeTexture(r.TEXTURE0),Y??=yr(r,Fe,Zi,Qi),Y.draw(a.frame,X,{behind:!0,keep:!0}),r.activeTexture(i),r.bindTexture(r.TEXTURE_2D,null),r.activeTexture(r.TEXTURE0),Oe(`hair`)},mn,hn=(e,t,n)=>{let r=e.band,i=e.bandNormal,a=Math.max(0,La(t.band?.width,0))/2,o=Ye(t.band?.thickness),s=e.start[e.count]??0,c=o>0&&i?(mn=Re(e,a,o,mn)).thickness:void 0,l=0,u=-1/0,d=1/0;for(let t=0;t<s;t+=1){let o=c?c[t]:0;for(let s=0;s<4&&!(s>=2&&!c);s+=1){let c=s&1?-1:1,f=e.center[t*3]+c*r[t*3]*a+(s>=2?o*i[t*3]:0),p=e.center[t*3+1]+c*r[t*3+1]*a+(s>=2?o*i[t*3+1]:0),m=Math.max(0,e.center[t*3+2]+c*r[t*3+2]*a+(s>=2?o*i[t*3+2]:0));m>l&&(l=m);let h=n[2]*f+n[6]*p+n[10]*m+n[14];h>u&&(u=h),h<d&&(d=h)}}return{top:Ve(t.view)||t.view===void 0,slot:1/(e.count+1),zMax:l,hi:u,lo:d,row:[n[2],n[6],n[10],n[14]]}},gn=(e,t)=>{let n=xe.subarray(0,e*6),r=Math.hypot(Math.max(0,La(t.band?.width,0))/2,Ye(t.band?.thickness))-Math.max(0,La(t.width,0))/2;if(r>0&&Number.isFinite(r))for(let t=0;t<e*6;t+=1)n[t]+=t%6<3?-r:r;return n},_n=(e,t)=>{let n=t.fuzz?.shadow;return sn(e,t)&&typeof n==`number`&&Number.isFinite(n)&&n>0&&Ie(t).kappaDark>0},vn=(e,t,n,a,o,s)=>{Ee=!0;let c=dn(t,n,a);cn=c,Y??=yr(r,Fe,Zi,Qi),Ce??=Lr(r),Se??=Kr(r);let l=Se.targets([]),u=n.light?.elevation??Math.PI/4,d=X?null:Ce.draw(Y,{frame:c.frame,zLimit:o,tanBeta:Xe(La(n.light?.size,0)),sinElevation:La(Math.sin(u),0),bandScale:a.zoom*a.transform,zoom:a.zoom,bounds:c.bounds,hook:we,exact:be});if(r.activeTexture(i),r.bindTexture(r.TEXTURE_2D,null),r.activeTexture(r.TEXTURE0),!d||!l)return;s&&r.bindFramebuffer(r.FRAMEBUFFER,s),r.enable(r.BLEND),r.blendEquation(e.equation),r.colorMask(!e.alphaOnly,!e.alphaOnly,!e.alphaOnly,!0);let f=yn(e.cloth,e.shadow,Ie(n),e.alphaOnly,n.fuzz.shadow);Se.compose(e.alphaOnly,e.cloth,f.color,X,{...d,strength:f.strength},bn(d,[]))},yn=(e,t,n,r,i)=>{if(r)return{color:t,strength:i};let a=1-n.kappaDark;return{color:[e[0]*a,e[1]*a,e[2]*a,1],strength:i}},bn=(e,t)=>{let n=e?.box;if(!n)return null;let i=2.5*Math.max(e.scale,...t.map(e=>e.scale))+1,a=r.drawingBufferWidth,o=r.drawingBufferHeight,s=Math.min(a,Math.max(0,Math.floor(n[0]-i))),c=Math.min(o,Math.max(0,Math.floor(n[1]-i))),l=Math.min(a,Math.max(0,Math.ceil(n[2]+i))),u=Math.min(o,Math.max(0,Math.ceil(n[3]+i)));return[s,c,Math.max(1,l-s),Math.max(1,u-c)]},xn=(e,t)=>{cn=null,wt??=Ke(r,u&&Be(r));let n=wt.ready(t,t.material,{color:ka,forceAlphaShadow:t.print!==void 0}),i=he(Ln(t)),a=i?.bandAfter?.(t),o=!a||!u||i?.ready(t,`band`)!==!1;if(!n||!o){sn(e,t)&&(Ee=!0,Y??=yr(r,Fe,Zi,Qi),Y.warm(_e??`precompute`,ee(t)));return}let s=a&&!X&&sn(e,t)?h(i,t):void 0;qt(t,t.print!==void 0,s);let c=qe?.transform??1,l=r.drawingBufferWidth/c,d=r.drawingBufferHeight/c,{camera:f,zoom:p,center:m,width:g,zLimit:_}=Jt(e,t,l,d),b={camera:f,zoom:p,center:m,width:g,transform:c},x=$t(e,t),S=wt.draw(x,t,ka,ft(t,Tt),f,t.material,{causticZero:fe,forceAlphaShadow:t.print!==void 0,replayFace:a!==void 0,target:s,afterShadow:t.print?()=>W(t,U(f,H),void 0,!1,s):void 0,..._n(x,t)?{joinShadow:e=>vn(e,x,t,b,_,s)}:{},...x.band&&sn(x,t)&&v(t.material?.name)?.hair?.transmit?.(t,`band`)?{behind:()=>pn(x,t,b)}:{}});y=!0,fn(x,t,b,s),a&&(S||s)&&a(t,c,p,S,s),Mn(t),wt.provisional()&&(Sn=e,En=t,On())},Sn,En,Dn=!1,On=()=>{if(Dn)return;let e=globalThis.requestAnimationFrame;typeof e==`function`&&(Dn=!0,e.call(globalThis,kn))},kn=()=>{Dn=!1;let e=Sn,t=En;!e||!t||!wt?.provisional()||r.isContextLost?.()?(Sn=void 0,En=void 0):wt.linkSettled()?(Sn=void 0,En=void 0,mr(e,t)):On()},An=``,jn=!1,Mn=e=>{let t=e.material,n=Ln(e),r=v(n)?.band?.warmScatter?.(e)===!0,i=`${n??`standard`}|${r}`;if(i===An||jn)return;let a=globalThis.requestIdleCallback;typeof a==`function`&&(An=i,jn=!0,a.call(globalThis,()=>{jn=!1,wt?.warm(t,r)},{timeout:100}))},Nn={},Pn=new WeakSet,Fn=e=>(Pn.add(e),e),In=Uint32Array.BYTES_PER_ELEMENT,Ln=e=>e.material?.name,Rn=({program:e,u:t,lit:n,plyNormal:i,applyMaterial:a})=>{let{style:o,play:s,camera:c,center:l,sides:u,pixelScale:d,width:f,widen:p,minRadius:m,plane:h,values:g,dir:_,elevation:v,thread:y,shadowRgb:b,penumbraTangent:x,penumbraSine:S,tuckRatio:C,clothColor:w,litLight:T}=Nn,E=o.plyNormal,D=o.material,O=c.view;return r.useProgram(e),r.uniform1i(t.points,Ue.points),r.uniform1i(t.shadowPoints,Ue.shadow),r.uniform1i(t.lines,Ue.lines),r.uniform1i(t.texWidth,Xi),r.uniform1i(t.sides,u),r.uniformMatrix4fv(t.viewProj,!1,Dt),r.uniform1f(t.pixelScale,d),r.uniform1f(t.radius,f/2),r.uniform1f(t.widen,p),r.uniform1f(t.minRadius,m),r.uniform3f(t.plane,l.x,l.y,h),r.uniform4f(t.shading,g.ambient,g.diffuse,g.specular,0),r.uniform3f(t.light,_.x*Math.cos(v),_.y*Math.cos(v),Math.sin(v)),r.uniform3f(t.color,y[0],y[1],y[2]),r.uniform4f(t.ply,g.ply,g.plyPitch,g.plyContrast,g.plySlope),c.fov>0?r.uniform4f(t.eye,l.x+O[2]*c.eye,l.y+O[6]*c.eye,O[10]*c.eye,1):r.uniform4f(t.eye,O[2],O[6],O[10],0),E&&i&&r.uniform4f(i,La(E.gain,0),pa[E.profile]??pa.wave,La(E.notch,0),0),T&&D&&n&&T.apply(r,n,D),D&&a?.(D),r.uniform4f(t.shadowColor,b[0],b[1],b[2],b[3]),r.uniform1f(t.fringe,ea),r.uniform4f(t.penumbra,x,S,_.x,_.y),r.uniform1f(t.tuck,C),r.uniform3f(t.cloth,w[0],w[1],w[2]),r.uniform2f(t.viewport,r.drawingBufferWidth,r.drawingBufferHeight),r.uniform1i(t.orderTex,Ue.transmitWindow),r.uniform1i(t.remapP,s?.remap?s.remap.points:0),r.uniform1i(t.orderRow0,s?.remap?s.remap.row0:0),t},zn=()=>{Nn.play?.remap?r.drawArrays(r.TRIANGLES,0,Nn.remapVertices):r.drawElements(r.TRIANGLE_STRIP,lt,r.UNSIGNED_INT,Nn.stripOffset)},Bn=()=>{if(_t??=r.createBuffer(),!_t)throw Error(`Unable to create reverse strip buffer`);if(r.bindVertexArray(Fe),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,_t),vt!==gt){let e=new Uint32Array(lt);for(let t=0;t<lt;t+=1)e[t]=ht[lt-1-t];r.bufferData(r.ELEMENT_ARRAY_BUFFER,e,r.STATIC_DRAW),vt=gt}},Vn=e=>{let{center:t,plane:n,mainPass:i,u:a}=Nn;r.bindVertexArray(Fe),r.enable(r.DEPTH_TEST),r.depthFunc(r.LESS),r.depthMask(!0),r.colorMask(!1,!1,!1,!1),X||r.clear(r.DEPTH_BUFFER_BIT),e&&(r.useProgram(k.program),r.uniform1i(k.u.mode,ia),r.uniformMatrix4fv(k.u.viewProj,!1,Dt),r.uniform3f(k.u.plane,t.x,t.y,n),X||r.drawArrays(r.TRIANGLE_STRIP,0,4)),r.useProgram(i.program),r.enable(r.SAMPLE_ALPHA_TO_COVERAGE),r.enable(r.CULL_FACE),r.cullFace(r.BACK),r.uniform1i(a.mode,ra),X||r.drawElements(r.TRIANGLES,ot,r.UNSIGNED_INT,0),r.disable(r.CULL_FACE),st>0&&(r.uniform1i(a.mode,oa),X||r.drawElements(r.TRIANGLES,st,r.UNSIGNED_INT,ot*In)),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.colorMask(!0,!0,!0,!0),r.disable(r.DEPTH_TEST),r.bindVertexArray(null)},Hn=e=>{let t=Nn.u;r.uniform4f(t.shadowSplit,e.scale,e.kx,e.ky,0),r.uniform4f(t.shadowPiece,+!!e.cut,e.shrink,+!!e.weight,0),r.uniform1f(t.fringe,ea*e.scale),X||zn()},Un=(e,t)=>{r.depthFunc(e),r.colorMask(t,t,t,t),r.depthMask(!t),X||zn()},Wn=()=>{let{center:e,plane:t}=Nn;De(`cloth`),r.useProgram(k.program),r.uniform1i(k.u.mode,ia),r.uniformMatrix4fv(k.u.viewProj,!1,Dt),r.uniform3f(k.u.plane,e.x,e.y,t),r.depthMask(!0),r.depthFunc(r.LESS),X||r.clear(r.DEPTH_BUFFER_BIT),r.colorMask(!1,!1,!1,!1),X||r.drawArrays(r.TRIANGLE_STRIP,0,4),r.colorMask(!0,!0,!0,!0),Oe(`cloth`)},Gn=e=>{let t=Nn;if(!t.hairFrame||!(t.hairShadowStrength>0)||X)return;Ee=!0,Y??=yr(r,Fe,Zi,Qi),Ce??=Lr(r),Se??=Kr(r),De(`shadow`);let n=Se.targets([]),i=Ce.draw(Y,{frame:t.hairFrame,zLimit:t.zLimit,tanBeta:t.penumbraTangent,sinElevation:t.penumbraSine,bandScale:t.zoom*t.transform,zoom:t.zoom,bounds:t.hairBounds,hook:we,exact:be});if(i&&n){r.enable(r.BLEND),r.blendEquation(t.lightShadow&&!t.darkShadow?r.MAX:r.MIN),r.colorMask(!0,!0,!0,!0);let e=yn(t.clothColor,t.shadowRgb,t.light,!1,t.hairShadowStrength);Se.compose(!1,t.clothColor,e.color,X,{...i,strength:e.strength},bn(i,[]))}e(),Oe(`shadow`)},Kn=(e,t)=>{Ee=!0,De(`hair`),t&&(Y??=yr(r,Fe,Zi,Qi)),Vn(!t),Y??=yr(r,Fe,Zi,Qi),t?(Y.draw(e,X,{behind:!0,keep:!0}),r.bindVertexArray(Fe)):Y.draw(e,X),Oe(`hair`)};for(let e of w)he(e);let qn,Jn=e=>{if(!u)return!0;let t=e=>e!==void 0,n=j(),r=Ln(e),i=ne(r),a=e.plyNormal?le(i?i.name:`standard`).poll():null;(a===void 0||a===null&&i&&!t(i.set.poll()))&&(n=!1);let o=he(r);return o&&!o.ready(e)&&(n=!1),e.print&&!t(F.poll())&&(n=!1),n},Yn,Xn=!1,Zn=!1,Qn=()=>m||d.some(e=>e.pending())||(Y?.pending()??!1)||(Ce?.pending()??!1)||(Se?.pending()??!1)||(wt?.pending()??!1),$n=()=>(m=!1,[...d.map(e=>e.settle()),Y?.settle()??!0,Ce?.settle()??!0,Se?.settle()??!0,wt?.settle()??!0].every(Boolean)),er=(e=!0)=>{if(!u||!Xn&&!Qn()||(Zn||=e,Xn))return;let t=globalThis.requestAnimationFrame;typeof t==`function`&&(Xn=!0,t.call(globalThis,tr))},tr=()=>{Xn=!1,r.isContextLost?.()||(t.inputPending?.()===!0?er(!1):$n()?Zn&&(Zn=!1,Yn?.(),t.onProgramsRedrawn?.()):er(!1))},nr=()=>new Promise(e=>{if(!u){e();return}let n=globalThis.MessageChannel,i=typeof n==`function`?new n:void 0,a=()=>{i?i.port2.postMessage(0):setTimeout(s,0)},o=()=>{i?.port1.close(),e()},s=()=>{try{if(r.isContextLost?.()){o();return}if(Qn()){$n()&&(Yn?.(),t.onProgramsRedrawn?.()),a();return}if(Sn&&En&&wt?.provisional()){wt.linkSettled()&&kn(),a();return}o()}catch(t){i?.port1.close(),console.error(t),e()}};i&&(i.port1.onmessage=s),s()}),rr=(e,t,n,r,i,a)=>{let o=null,s=1,c={amount:t.amount,length:La(t.length,0),curl:La(t.curl,0),lean:La(t.lean,0),width:La(t.width,0),tolerance:La(t.tolerance,0)},l=n/2+3*Math.max(0,c.length)*n+St(c,n),u=a?Array.from(a.lo):[1/0,1/0,1/0],d=a?Array.from(a.hi):[-1/0,-1/0,-1/0];a||(xe.length<e.count*6&&(xe=new Float64Array(e.count*6)),xe.fill(NaN,0,e.count*6));for(let t=0;!a&&t<e.count;t+=1){let n=e.start[t],r=e.start[t+1],i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0,f=r>n;for(let t=n;t<r;t+=1){let n=e.center[t*3],r=e.center[t*3+1],p=e.center[t*3+2];Number.isFinite(n)?(u[0]=Math.min(u[0],n),d[0]=Math.max(d[0],n),n<i&&(i=n),n>s&&(s=n)):f=!1,Number.isFinite(r)?(u[1]=Math.min(u[1],r),d[1]=Math.max(d[1],r),r<a&&(a=r),r>c&&(c=r)):f=!1,Number.isFinite(p)?(u[2]=Math.min(u[2],p),d[2]=Math.max(d[2],p),p<o&&(o=p),p>l&&(l=p)):f=!1}if(f){let e=t*6;xe[e]=i,xe[e+1]=a,xe[e+2]=o,xe[e+3]=s,xe[e+4]=c,xe[e+5]=l}}[...u,...d,l].every(Number.isFinite)&&(o={lo:u.map(e=>e-l),hi:d.map(e=>e+l)}),s=0;for(let e of[u[0]-l,d[0]+l])for(let t of[u[1]-l,d[1]+l])for(let n of[u[2]-l,d[2]+l]){let a=i/(r[3]*e+r[7]*t+r[11]*n+r[15]);!(a>=0)||!Number.isFinite(a)?s=1/0:s!==1/0&&(s=Math.max(s,a))}return{scale:s,bounds:o}},ir=!1,ar=()=>{ir||typeof globalThis.requestAnimationFrame!=`function`||(ir=!0,globalThis.requestAnimationFrame(or))},or=()=>{ir=!1;let n=Ot;n&&e.isConnected!==!1&&!r.isContextLost?.()&&(t.playing?.()!==!0&&t.drawRequested?.()!==!0&&(n.geometryValid?pr(n.items,n.style,void 0,!0):Yn?.()),ar())},sr=e=>!e.band&&he(Ln(e))?.animate?.(e)===!0,cr=(e,t,n)=>{Ot=void 0,y=!1,pr(e,t,n),y&&g===null&&(g=performance.now()),y&&!p&&(p=!0,dr(),ur(t)),y&&(!n||n.cameraOnly)&&e.count>0&&(e.start[e.count]??0)>0&&sr(t)&&(Ot={items:e,style:t,geometryValid:!0},ar())},lr,ur=e=>{if(!u||e.band||r.getExtension(`KHR_parallel_shader_compile`)===null||r.isContextLost?.())return;let n=globalThis.requestAnimationFrame;if(typeof n!=`function`)return;let i=Ln(e),a=e=>ne(e)===void 0?`standard`:e,o=[],s=e=>e!==void 0,c=[],l=e=>{(Pn.has(e)?c:o).push(e)},d=new Set,f=[],p=t=>{let n=a(t);if(e.plyNormal){if(!d.has(n)&&n!==a(i)){d.add(n);let e=le(n);l(()=>s(e.warm()))}}else{let e=ne(t)?.set;e&&l(()=>s(e.warm()))}let r=he(t);if(r)for(let e of r.warm())l(e)};for(let e of[`standard`,...w])e!==(i??`standard`)&&(e!==`standard`&&!K(e)&&nt(e)?f.push(e):p(e));if(o.length===0&&f.length===0&&c.length===0)return;lr=o;let m=0,h=()=>{o.length===0&&f.length===0&&c.length>0&&o.push(...c.splice(0))},g=()=>{if(lr!==o||r.isContextLost?.())return;for(let e=0;e<f.length;e+=1){if(K(f[e]))p(f[e]);else if(!rt(f[e]))continue;f.splice(e,1),--e}if(h(),t.inputPending?.()===!0||t.drawRequested?.()===!0||Qn()){n.call(globalThis,g);return}let e=!1;for(let n=0;n<o.length&&!(Pn.has(o[n])&&t.playing?.()===!0);n+=1){if(n>=m){if(e||m>0)break;m=n+1,e=!0}o[n]()&&(o.splice(n,1),--m,--n,h())}o.length>0||f.length>0||c.length>0?n.call(globalThis,g):lr=void 0};n.call(globalThis,g)},dr=()=>{let e=_;_=void 0,e&&(Se??=Kr(r),Se.targets(e),r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight)),fr()},fr=()=>{let e=b;b=void 0;let t=x;if(x=!1,!(e===void 0&&!t||!Be(r)||r.isContextLost?.())){if(e!==void 0){let t=Sr();t&&(t.warm(e),xr??=ln(r,Xi,Ji,ua,br))}_r()}},pr=(e,t,c,l=!1)=>{let u=Ln(t),d=n(u);if(Ee=!1,Sn=void 0,En=void 0,t.band&&e.band&&e.bandNormal){qn=u,G=!0,xn(e,t);return}if(S||(S=!0,fr()),!Jn(t))return;y=!0,qn=u,G=!1;let f=he(u),m=e.start[e.count]??0;if(e.count===0||m===0){if(De(`clear`),qt(t,t.print!==void 0),Oe(`clear`),t.print){let n=qe?.transform??1,{camera:i}=Jt(e,t,r.drawingBufferWidth/n,r.drawingBufferHeight/n);W(t,U(i,H))}return}let g=Ie(t),v=Nn;v.items=e,v.style=t,v.play=c,v.reuseGeometry=l,v.light=g;let b=f?.begin(v),x=t.fuzz,C=x!==void 0&&Number.isFinite(x.amount)&&x.amount>0&&!t.band&&d?.traits?.roundHair!==!1,w=b?.after&&C&&!X?h(f,t):void 0,T=g.kappaDark>0,E=ka(t.background),A=Le(E,g),j=!0,M=!0;for(let e=0;e<3;e+=1)A[e]<=E[e]||(j=!1),A[e]>=E[e]||(M=!1);v.clothColor=E,v.shadowRgb=A,v.darkShadow=j,v.lightShadow=M;let N=t.print===void 0&&E[3]>=1&&(j||M);De(`clear`),qt(t,t.print!==void 0||!b?.keepAlpha&&T&&!N,w),Oe(`clear`),De(`prepare`);let P=qe?.transform??1,F=r.drawingBufferWidth/P,I=r.drawingBufferHeight/P,L=t.mesh??{},R=La(L.threadWiden,0),z=La(L.threadMinRadius,ie),B=qi(L.tuckRatio),{camera:V,zoom:ee,center:te,width:re,zLimit:ae}=l?v:Jt(e,t,F,I,c?.zLimit,c?.box),se=ee*(V.fov>0?V.eye:1)*P,K=l?v.sides:c?.sides??za(V,ee,re,P,R,z);v.camera=V,v.zoom=ee,v.center=te,v.width=re,v.zLimit=ae,v.transform=P,v.pixelScale=se,v.sides=K,v.widen=R,v.minRadius=z,v.tuckRatio=B;let ce=!1,le=!1,de=!1;c?(c.prepare(V.view,{camera:V,sides:K,pixelScale:se,width:re,widen:R,minRadius:z,tuck:B}),w&&r.bindFramebuffer(r.FRAMEBUFFER,w)):l||Pe(`items`,()=>{let t=Math.max(1,Math.ceil(m*3/Xi));ce=t>Ze,ce&&(Ze=t,Je=new Float32Array(Xi*t*4)),en(e,Je);let n=Math.max(1,Math.ceil(m/Xi));le=n>$e,le&&($e=n,Qe=new Float32Array(Xi*n*$i)),Gt(e,Qe);let i=Math.max(1,Math.ceil(Ji*e.count/Xi));de=i>tt,de&&(tt=i,et=new Float32Array(Xi*i*4));let a=b?.axis?b.axis(m):void 0;Ya(e,Je,et,V,{pixelScale:se,radius:re/2,widen:R,minRadius:z,fringe:ea,viewportW:r.drawingBufferWidth,viewportH:r.drawingBufferHeight,tuck:B},a),Ht(e,K,V.view),bt(e,V.view)});let fe=t.plyNormal,pe=f?.pass?f.pass(v):void 0,q=ne(u),me=fe&&pe?.plyNormal!==!1?ue(q?q.name:`standard`):null,J=me||!q?void 0:oe(q),ke=me?.[0]??J??D,Ae=me?.[1]??(J?q?.ribbon:void 0)??O;v.litLight=me!==null||J?q?.light:void 0,v.mainPass=ke,v.clothPass=k,v.tubeCount=ot,v.capCount=st,v.indexBytes=In,r.bindVertexArray(Fe),c||l?(r.activeTexture(i),r.bindTexture(r.TEXTURE_2D,He),r.activeTexture(a),r.bindTexture(r.TEXTURE_2D,We),r.activeTexture(o),r.bindTexture(r.TEXTURE_2D,Ge)):(Pe(`upload`,()=>{r.activeTexture(i),Kt(He,Je,Ze,ce),r.activeTexture(a),Kt(We,Qe,$e,le),r.activeTexture(o),Kt(Ge,et,tt,de)}),xt=void 0),r.activeTexture(r.TEXTURE0),U(V,Dt);let je=ft(t,Tt),Me=t.light?.dir??Ea,Ne=t.light?.elevation??Math.PI/4;v.plane=2*V.depthExtent,v.values=je,v.dir=Me,v.elevation=Ne,v.thread=ka(t.layers[0]?.color??`#ffffff`);let Re=V.view,Z=Xe(La(t.light?.size,0)),ze=La(Math.sin(Ne),0);v.penumbraTangent=Z,v.penumbraSine=ze,c?.remap&&(r.activeTexture(s),r.bindTexture(r.TEXTURE_2D,c.remap.texture),r.activeTexture(r.TEXTURE0));let Be=Rn(Ae),Ve=Rn(ke);v.u=Ve,r.disable(r.CULL_FACE),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.enable(r.DEPTH_TEST),r.enable(r.BLEND),r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE),v.stripOffset=(ot+st+ct)*In,v.remapVertices=c?.remap?e.count*(2*c.remap.points-2)*3:0;let Ue=x&&C?rr(e,x,re,Dt,se,c?.centerBox):null,Ke=Ue?Ue.scale:1,Ye=Ue?Ue.bounds:null,nt=b?.transmit,rt=x&&C?{items:e,order:ut.subarray(0,e.count),fuzz:x,threadWidth:re,offsetX:La(e.offsetX,0),offsetY:La(e.offsetY,0),viewProj:Dt,nearScale:Ke,pixelScale:se,transform:P,eye:V.fov>0?[te.x+Re[2]*V.eye,te.y+Re[6]*V.eye,Re[10]*V.eye,1]:[Re[2],Re[6],Re[10],0],light:[Me.x*Math.cos(Ne),Me.y*Math.cos(Ne),Math.sin(Ne)],lightSizeTangent:Z,color:v.thread,ambient:je.ambient,diffuse:je.diffuse,...nt?{transmission:nt}:{},layerAbove:nt?d?.hair?.layerAbove?.(t):void 0,sheen:Oa(t),seam:ge,path:_e??`precompute`,probe:ve,flow:c?.flow??e.flow,flowReach:typeof x.flowReach==`number`?x.flowReach:NaN,holeWindow:(typeof x.holeWindow==`number`?x.holeWindow:NaN)*re,onPrecompute:Te,tuck:{ratio:B,widen:R,minRadius:z},...c?.orderSet?{orderSet:c.orderSet}:{},exact:be,...c?.centerBox?{}:{lineBoxes:xe.subarray(0,e.count*6)}}:null,it=rt&&g.kappaDark>0&&typeof x?.shadow==`number`&&Number.isFinite(x.shadow)&&x.shadow>0?x.shadow:0;if(v.hairFrame=rt,v.hairBounds=Ye,v.hairShadowStrength=it,Oe(`prepare`),!(b?.shadow&&b.shadow())&&T){let e=ye&&!b?.noShadowSplit?zr(t.shadow?.coreDownscale,t.shadow?.penumbraDownscale,Z>0&&ze>0):null,n=!!rt&&it>0&&!X,i=!!(e||n);i&&!p&&(_=e??[]);let a=i&&p;a&&(Se??=Kr(r));let o=!!Se&&a,s=o?Se.targets(e??[]):null,c=s&&s.length>0?s:null;o&&(w&&r.bindFramebuffer(r.FRAMEBUFFER,w),r.useProgram(ke.program));let l=!N,u=N&&j?r.MIN:r.MAX;De(`shadow`),r.disable(r.DEPTH_TEST),l&&r.colorMask(!1,!1,!1,!0),r.blendEquation(u);let d=N?la:aa;if(!c)r.uniform1i(Ve.mode,d),X||zn();else{r.uniform1i(Ve.mode,d);for(let e of c)e.framebuffer===null&&Hn(e);Se.clear(X),r.uniform1i(Ve.mode,aa),r.blendEquation(r.MAX);for(let e of c)e.framebuffer!==null&&(r.bindFramebuffer(r.FRAMEBUFFER,e.framebuffer),r.viewport(0,0,e.width,e.height),r.colorMask(!0,!0,!0,!0),Hn(e));r.bindFramebuffer(r.FRAMEBUFFER,w??null),r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight),r.uniform4f(Ve.shadowSplit,0,0,0,0),r.uniform4f(Ve.shadowPiece,0,0,0,0),r.uniform1f(Ve.fringe,ea)}let f=null;if(n&&rt&&!X&&(Ee=!0,Y??=yr(r,Fe,Zi,Qi),Ce??=Lr(r),f=Ce.draw(Y,{frame:rt,zLimit:ae,tanBeta:Z,sinElevation:ze,bandScale:ee*P,zoom:ee,bounds:Ye,hook:we,exact:be}),w&&r.bindFramebuffer(r.FRAMEBUFFER,w),r.useProgram(ke.program),r.bindVertexArray(Fe),r.enable(r.BLEND),r.blendEquation(u),r.colorMask(!l,!l,!l,!0)),(c||f)&&Se){r.enable(r.BLEND),r.blendEquation(u),r.colorMask(!l,!l,!l,!0);let e=bn(f,c??[]),t=yn(E,A,g,l,it);Se.compose(l,E,f?t.color:A,X,f?{...f,strength:t.strength}:void 0,e),r.useProgram(ke.program),r.bindVertexArray(Fe)}r.blendEquation(r.FUNC_ADD),l&&(r.colorMask(!0,!0,!0,!0),r.blendFuncSeparate(r.DST_ALPHA,r.ONE_MINUS_DST_ALPHA,t.print?r.ZERO:r.ONE,t.print?r.ONE:r.ZERO),r.uniform1f(Ve.fillAlpha,E[3]),r.uniform1i(Ve.mode,ca),X||r.drawArrays(r.TRIANGLES,0,3),r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE)),r.enable(r.DEPTH_TEST),Oe(`shadow`)}let at=b?.print;W(t,Dt,at,at!==void 0,w),b?.body?b.body():(Wn(),De(`tube`),r.useProgram(ke.program),r.enable(r.SAMPLE_ALPHA_TO_COVERAGE),r.enable(r.CULL_FACE),r.cullFace(r.BACK),r.uniform1i(Ve.mode,ra),X||r.drawElements(r.TRIANGLES,ot,r.UNSIGNED_INT,0),r.disable(r.CULL_FACE),st>0&&(r.uniform1i(Ve.mode,oa),X||r.drawElements(r.TRIANGLES,st,r.UNSIGNED_INT,ot*In)),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),Oe(`tube`),De(`ribbon`),r.useProgram(Ae.program),r.uniform1i(Be.mode,sa),r.uniform1i(Be.ribbonPass,0),r.depthFunc(r.LESS),r.depthMask(!0),r.colorMask(!0,!0,!0,!0),X||zn(),r.uniform1i(Be.ribbonPass,3),Un(r.LESS,!0),r.depthMask(!0),r.depthFunc(r.LESS),r.disable(r.BLEND),r.disable(r.DEPTH_TEST),r.bindVertexArray(null),Oe(`ribbon`),rt&&(Ee=!0,De(`hair`),Y??=yr(r,Fe,Zi,Qi),Y.draw(rt,X,w?{emissionTarget:w}:void 0),Oe(`hair`)),b?.after&&b.after(w))},mr=(e,t,n)=>{Yn=()=>mr(e,t),Me(n,()=>cr(e,t)),er()},hr,gr,_r=()=>{if(hr!==void 0)return hr;if(!C())return x=!0,`wait`;gr??=ii(r,Xi,Ji);let e=gr.poll();return e===void 0?`wait`:(hr=e,e)},vr,br={checkFramebuffer:!1},xr,Sr=()=>{if(vr===void 0)try{vr=Ui(r,Xi,Ji),vr&&!xr&&C()&&(xr=ln(r,Xi,Ji,ua,br))}catch(e){console.error(e),vr=null}return vr},Cr,wr,Tr=(e,t,n)=>{let i=(e,t)=>{Ot&&(Ot.geometryValid=!1),r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,Xi,t,0,r.RGBA,r.FLOAT,null),r.bindTexture(r.TEXTURE_2D,null)};e>Ze&&(Ze=e,Je=new Float32Array(Xi*e*4),i(He,e)),t>$e&&($e=t,Qe=new Float32Array(Xi*t*$i),i(We,t),xt=void 0),n>tt&&(tt=n,et=new Float32Array(Xi*n*4),i(Ge,n))},Er=(e,t,n)=>{let i=t.mesh??{},a=t.view;return[e,r.drawingBufferWidth,r.drawingBufferHeight,n,a?.tilt,a?.turn,a?.zoom,a?.center?.x,a?.center?.y,i.cameraFov,i.threadWiden,i.threadMinRadius,i.tuckRatio,t.width]},Dr=function*(e,t,n,i,a){let o=e.levels,s=o.length,c=o[0],l=c.start[c.count]??0,u=c.count,d=r.drawingBufferWidth/i,f=r.drawingBufferHeight/i,p=t.mesh??{},m=La(p.threadWiden,0),h=La(p.threadMinRadius,ie),g=qi(p.tuckRatio),_=[];for(let e of o)_.push(Jt(e,t,d,f)),yield;let v=Float64Array.from(_,e=>e.zLimit),y=0;for(let e=1;e<s;e+=1)v[e]>v[y]&&(y=e);let b=za(_[y].camera,_[y].zoom,_[y].width,i,m,h),x=0;for(let e=0;e<u;e+=1){let t=c.start[e+1]-c.start[e];t>=2&&(x+=+(x>0)+2*t)}let S=Math.max(1,Math.ceil(l*3/Xi)),C=Math.max(1,Math.ceil(l/Xi)),w=Math.max(1,Math.ceil(Ji*u/Xi)),T=Xi*S*4,E=Xi*C*$i,D=Xi*w*4,O=new Uint32Array(x*s),k=[],A=new Float64Array(6*s);for(let e=0;e<s;e+=1){let t=o[e];A.fill(1/0,6*e,6*e+3),A.fill(-1/0,6*e+3,6*e+6);for(let n=0;n<l;n+=1)for(let r=0;r<3;r+=1){let i=t.center[n*3+r];Number.isFinite(i)&&(i<A[6*e+r]&&(A[6*e+r]=i),i>A[6*e+3+r]&&(A[6*e+3+r]=i))}let n=new Int32Array(t.count);Va(t,_[e].camera.view,n),k.push(n),yt(t,n,O,e*x),yield}let j=e.layers?.items??o,M=j.length,N=e.layers?.knots;if(!N){N=new Float32Array(M*u);for(let t=0;t<u;t+=1)for(let n=0;n<M;n+=1)N[t*M+n]=e.stretches[n]}let P=new Int32Array(u);for(let e=0;e<u;e+=1){let t=1;for(;t<M&&N[e*M+t]>N[e*M+t-1];)t+=1;P[e]=t}let F=u>0?c.start[1]-c.start[0]:0,I=F>0;for(let e=0;I&&e<u;e+=1)c.start[e]!==e*F&&(I=!1);I&&c.start[u]!==u*F&&(I=!1);let L=a.createSet(N,M,{points:S,shadow:C,lines:w},l,u,e.stackLift),R=!1;try{let t=new Float32Array(T),o=new Float32Array(E),c=new Float32Array(D);for(let e=0;e<M;e+=1){yield;let n=j[e],{camera:l,zoom:d,width:f}=_[Math.min(e,s-1)],p={pixelScale:d*(l.fov>0?l.eye:1)*i,radius:f/2,widen:m,minRadius:h,fringe:ea,viewportW:r.drawingBufferWidth,viewportH:r.drawingBufferHeight,tuck:g};if(t.fill(0),o.fill(0),c.fill(0),!I)en(n,t),Gt(n,o),Ya(n,t,c,l,p);else{let r=[];for(let t=0;t<u;t+=1)P[t]>e&&r.push(t);for(let e=0;e<r.length;e+=128){let i=r.slice(e,e+128),a=i.length,s={count:a,start:Uint32Array.from({length:a+1},(e,t)=>t*F),center:new Float64Array(a*F*3),shadow:new Float64Array(a*F*2),normal:new Float64Array(a*F*2),lightSide:new Float64Array(a*F)};i.forEach((e,t)=>{let r=e*F;s.center.set(n.center.subarray(r*3,(r+F)*3),t*F*3),s.shadow.set(n.shadow.subarray(r*2,(r+F)*2),t*F*2),s.normal.set(n.normal.subarray(r*2,(r+F)*2),t*F*2),s.lightSide.set(n.lightSide.subarray(r,r+F),t*F)});let u=new Float32Array(a*F*12),d=new Float32Array(a*F*$i),f=new Float32Array(a*Ji*4);en(s,u),Gt(s,d),Ya(s,u,f,l,p),i.forEach((e,n)=>{let r=(e-n)*F;t.set(u.subarray(n*F*12,(n+1)*F*12),e*F*12);for(let r=0;r<F;r+=1)t[(e*F+r)*12+7]+=2*(e-n);o.set(d.subarray(n*F*$i,(n+1)*F*$i),e*F*$i);let i=e*Ji*4;c.set(f.subarray(n*Ji*4,(n+1)*Ji*4),i),c[i+9]+=r,c[i+10]+=r}),yield}}for(let[n,r,i]of[[`points`,S,t],[`shadow`,C,o],[`lines`,w,c]])for(let t=0;t<r;t+=16)a.uploadRows(L,n,e,t,Math.min(16,r-t),i),yield}yield;let l=r.createBuffer();if(!l)throw Error(`Unable to create stretch strip buffer`);let d=r.getParameter(r.VERTEX_ARRAY_BINDING);r.bindVertexArray(null);let f=r.getParameter(r.ELEMENT_ARRAY_BUFFER_BINDING);return r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,l),r.bufferData(r.ELEMENT_ARRAY_BUFFER,O,r.STATIC_DRAW),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,f),r.bindVertexArray(d),R=!0,{key:n,levels:e.stretches,zLimits:v,sides:b,orders:k,boxes:A,strips:O,ribbon:x,stripBuffer:l,set:L,pointRows:S,shadowRows:C,lineRows:w,orderLevel:-1,generation:-1}}finally{R||a.deleteSet(L)}},Or=Xi,kr=function*(e,n,i,a,o,s,c){let l=e.gpu,u=l.count,d=l.wire.points,f=u*d,m=e.stretches,h=m.length,g=e.levels[0],_=r.drawingBufferWidth/a,v=r.drawingBufferHeight/a,y=n.mesh??{},b=La(y.threadWiden,0),x=La(y.threadMinRadius,ie),S=qi(y.tuckRatio),w=Mt(g),T=function*(){let e=globalThis.requestAnimationFrame;if(typeof e!=`function`)return;let t=!1;for(e.call(globalThis,()=>{t=!0});!t;)yield`wait`},E=function*(){for(s.fence();!s.fenceDone();)yield`wait`;for(yield*T();s.pullNext();)yield`wait`};if(s.inputsOwner()!==l.inputs)throw Error(`stretchGpu: 線ごとの入力がこの表のものでない`);for(;!C();)yield`wait`;xr||=ln(r,Xi,Ji,ua,br);let D=xr;for(;;){let e=s.programsReady(l.wire.model),t=D.ready();if(e&&t)break;yield`wait`}for(;!p;)yield`wait`;let O=s.mrtPrimes(l.wire.model);if(O.length>0){yield*T();for(let e of O){for(;t.playing?.()===!0;)yield`wait`;e(),yield*T()}}if(s.inputsOwner()!==l.inputs)throw Error(`stretchGpu: 線ごとの入力がこの表のものでない`);s.begin(u,l.wire);let k,A=!1;try{for(let e=0;e<u;e+=Or)s.bound(e,Math.min(u,e+Or));r.flush(),yield;for(let e=0;e<u;e+=Or)s.knots(m,e,Math.min(u,e+Or),l.knots),r.flush(),yield;let e=Jt(g,n,_,v,0,w).camera.view;for(let t=0;t<h;t+=1)s.solve(m[t],-1),s.shape(),s.reduceBox(t),s.sort(t,h,e),r.flush(),yield;s.stageBoxes(),s.stageKnots(),yield*E();let t=Float64Array.from(s.readBoxes(h)),c=[];for(let e=0;e<h;e+=1){let r=t[6*e+5];c.push(Jt(g,n,_,v,Number.isFinite(r)&&r>0?r:0,w))}let p=Float64Array.from(c,e=>e.zLimit),y=0;for(let e=1;e<h;e+=1)p[e]>p[y]&&(y=e);let C=za(c[y].camera,c[y].zoom,c[y].width,a,b,x),T=s.readKnots(),O=h;for(let e=0;e<u;e+=1){let t=1;for(;t<32&&T[e*32+t]>T[e*32+t-1];)t+=1;t>O&&(O=t)}O=Math.min(O,32);let j=new Float32Array(u*O);for(let e=0;e<u;e+=1)for(let t=0;t<O;t+=1)j[e*O+t]=T[e*32+Math.min(t,31)];let M=Math.max(1,Math.ceil(f*3/Xi)),N=Math.max(1,Math.ceil(f/Xi)),P=Math.max(1,Math.ceil(Ji*u/Xi));k=o.createEmptySet(O,{points:M,shadow:N,lines:P},f,u);let F=o.textures(k),I=D.pass();if(!I)throw Error(`stretchGpu: 縁の印の pass を作れない`);let L=new Float32Array(16);for(let e=0;e<O;e+=1){let{camera:t,zoom:n,width:i}=c[Math.min(e,h-1)];s.solve(0,e),s.shape(),s.pack(S,l.light,{texture:F.shadow,layer:e,rows:N},e,O),I.setBaseTextures(s.basePoints(),s.baseLines(),f,u),I.run({viewProj:U(t,L),pixelScale:n*(t.fov>0?t.eye:1)*a,radius:i/2,widen:b,minRadius:x,tuck:S,fringe:ea,viewportW:r.drawingBufferWidth,viewportH:r.drawingBufferHeight},{points:F.points,pointRows:M,lines:F.lines,lineRows:P,pointLayer:e,lineLayer:e}),r.flush(),yield}s.writeKnots(F.lineE,F.eRows,O),s.stageOrders(h),s.stageZ(O),yield*E();let R=s.readOrders(h),{z,tops:B}=s.readZ(O),V=s.orderRows(),H=s.takeOrders();return s.end(),A=!0,{key:i,levels:m,zLimits:p,sides:C,orders:R,boxes:t,strips:new Uint32Array,ribbon:0,stripBuffer:null,set:k,pointRows:M,shadowRows:N,lineRows:P,orderLevel:-1,generation:-1,gpu:{orders:H,orderRows:V,knots:j,layers:O,count:u,points:d,z,tops:B}}}finally{A||(k&&o.deleteSet(k),s.end())}},Ar=e=>{let t=Cr;t&&t!==e&&(hr?.deleteSet(t.set),t.stripBuffer&&r.deleteBuffer(t.stripBuffer),t.gpu&&r.deleteTexture(t.gpu.orders)),Tr(e.pointRows,e.shadowRows,e.lineRows),Cr=e},jr=()=>{let e=wr;wr=void 0,e&&e.steps.return(void 0)},Mr=e=>!e.band&&v(Ln(e))?.traits?.tablePlay!==!1,Nr=(e,t)=>{if(!Mr(t))return;let n=e.levels,r=n.length;if(r<2||r>16||e.stretches.length!==r)return;if(e.gpu){let r=Sr(),i=n[0];if(!r||e.gpu.count!==i.count||i.count===0||i.start[i.count]!==i.count*e.gpu.wire.points)return;let a=_r();if(a===`wait`)return`wait`;if(!a)return;let o=qe?.transform??1;return{pass:a,key:Er(e,t,o),transform:o,gpu:r}}let i=e.layers;if(i&&(i.items.length<2||i.items.length>32||i.knots.length!==i.items.length*n[0].count||i.items.some(e=>e.count!==n[0].count))||!i&&r>32)return;let a=n[0];if(a.count===0||(a.start[a.count]??0)===0)return;let o=_r();if(o===`wait`)return`wait`;if(!o)return;let s=qe?.transform??1;return{pass:o,key:Er(e,t,s),transform:s}},Pr=(e,t)=>e.length===t.length&&e.every((e,n)=>Object.is(e,t[n])),Fr=(e,t,n,i=!1)=>{if(r.isContextLost?.())return`refused`;let a=Nr(e,t);if(!a)return`refused`;if(a===`wait`)return`pending`;let{pass:o,key:s,transform:c,gpu:l}=a;if(Cr&&Pr(Cr.key,s))return Ir(Cr,e,t),`ready`;if(wr&&!Pr(wr.key,s)&&jr(),!wr){if(l&&l.inputsOwner()!==e.gpu?.inputs)return`refused`;l&&Y&&t.fuzz!==void 0&&t.fuzz.amount>0&&(Y.warmOrderSet(),er(!1));let n={block:i};wr={key:s,mode:n,steps:l?kr(e,t,s,c,o,l,n):Dr(e,t,s,c,o)}}let u=wr;for(u.mode.block=i;n();){let n;try{n=u.steps.next()}catch(e){throw wr=void 0,e}if(n.done)return wr=void 0,Ar(n.value),Ir(n.value,e,t),Ut(e.levels[0],n.value.sides,Lt),`ready`;if(n.value===`wait`)return`pending`}return`pending`},Ir=(e,t,n)=>{let r=n.fuzz;if(!Y||r===void 0||!(Number.isFinite(r.amount)&&r.amount>0))return;let i=e.gpu;Y.prepareOrderSet(e.orders,t.levels[0].count,i?{texture:i.orders,blockRows:i.orderRows}:void 0),i&&er(!1)},Rr=(e,t)=>{let n=Nr(e,t);return n!==void 0&&n!==`wait`&&Cr!==void 0&&Pr(Cr.key,n.key)},Br=(e,t)=>{let n=e.length,r=Math.min(e[n-1],Math.max(e[0],Number.isFinite(t)?t:e[0])),i=0;for(let t=1;t<n-1;t+=1)r>=e[t]&&(i=t);let a=e[i+1]-e[i];return{k0:i,f:a>0?Math.min(1,Math.max(0,(r-e[i])/a)):0}},Vr=(e,t,n)=>{if(!Jn(n))return!1;Yn=()=>Vr(e,t,n);try{return Hr(e,t,n)}finally{er()}},Hr=(e,t,n)=>{let i=Nr(e,n);if(!i||i===`wait`||!Cr||!Pr(Cr.key,i.key))return!1;let a=i.pass,o=e.levels[0],s=Cr,c=t.e;if(t.lines){c=-1/0;for(let e=0;e<t.lines.length;e+=1)t.lines[e]>c&&(c=t.lines[e])}let l=Br(s.levels,c),u=s.zLimits[l.k0]+(s.zLimits[l.k0+1]-s.zLimits[l.k0])*l.f;typeof t.zLimit==`number`&&Number.isFinite(t.zLimit)&&(u=t.zLimit);let d,f=n.fuzz;if(f!==void 0&&Number.isFinite(f.amount)&&f.amount>0){let e=t.e;if(t.lines){e=1/0;for(let n=0;n<t.lines.length;n+=1)t.lines[n]<e&&(e=t.lines[n])}let n=Br(s.levels,e),r=Br(s.levels,c),i=n.k0,a=r.f>0?r.k0+1:r.k0,o=[1/0,1/0,1/0],l=[-1/0,-1/0,-1/0];for(let e=i;e<=a;e+=1)for(let t=0;t<3;t+=1)o[t]=Math.min(o[t],s.boxes[6*e+t]),l[t]=Math.max(l[t],s.boxes[6*e+3+t]);typeof t.zLimit==`number`&&Number.isFinite(t.zLimit)&&(l[2]=t.zLimit),d={lo:o,hi:l}}let p=Br(s.levels,t.e),m=p.f<.5?p.k0:p.k0+1,h=s.gpu;return cr(o,n,{zLimit:u,sides:s.sides,...d?{centerBox:d,orderSet:{orders:s.orders,index:m}}:{},...t.flow?{flow:t.flow}:{},...h?{remap:{texture:h.orders,row0:m*h.orderRows,points:h.points}}:{},prepare:e=>{if(Ht(o,s.sides,e),!h&&s.stripBuffer&&s.ribbon===lt&&(s.orderLevel!==m||s.generation!==gt)){r.bindVertexArray(Fe),r.bindBuffer(r.COPY_READ_BUFFER,s.stripBuffer);let e=Uint32Array.BYTES_PER_ELEMENT;r.copyBufferSubData(r.COPY_READ_BUFFER,r.ELEMENT_ARRAY_BUFFER,m*lt*e,mt*e,lt*e),r.bindBuffer(r.COPY_READ_BUFFER,null),r.bindVertexArray(null),ut.set(s.orders[m]),ht.set(s.strips.subarray(m*lt,(m+1)*lt)),gt+=1,s.orderLevel=m,s.generation=gt}xt=void 0,a.interpolate(s.set,t.e,t.lines,{points:He,pointRows:s.pointRows,shadow:We,shadowRows:s.shadowRows,lines:Ge,lineRows:s.lineRows})}}),!0},Ur=(e,t,n)=>{if(r.isContextLost?.())return!1;let i=Sr();if(!i)return!1;if(t.length<n*2*4)throw Error(`stretchInputs: 入力が短い`);return i.setInputs(e,t,n),!0},Wr=(e,t,n)=>{let r=Cr,i=r?.gpu;if(!r||!i||r.key[0]!==e)return;let a=i.layers,o=i.count,s=i.points,c=i.knots,l=Math.min(4,o),u=new Int32Array(l).fill(-1),d=new Float64Array(l).fill(-1/0),f=new Int32Array(l),p=new Float64Array(l);for(let e=0;e<o;e+=1){let r=t!==void 0&&t.length===o?t[e]:n,s=e*a,m=Math.min(c[s+a-1],Math.max(c[s],Number.isFinite(r)?r:c[s])),h=0;for(let e=1;e<a-1;e+=1)m>=c[s+e]&&c[s+e+1]>c[s+e]&&(h=e);let g=c[s+h],_=c[s+h+1],v=g<=0,y=v?Math.sqrt(Math.max(m,0)):m-g,b=v?Math.sqrt(Math.max(_,0)):_-g,x=b>0?Math.min(1,Math.max(0,y/b)):0,S=i.tops[h*o+e],C=S+(i.tops[(h+1)*o+e]-S)*x;if(!(C>d[l-1]))continue;let w=l-1;for(;w>0&&C>d[w-1];)d[w]=d[w-1],u[w]=u[w-1],f[w]=f[w-1],p[w]=p[w-1],--w;d[w]=C,u[w]=e,f[w]=h,p[w]=x}let m=0;for(let e=0;e<l;e+=1){let t=u[e];if(t<0)continue;let n=f[e]*o*s+t*s,r=n+o*s,a=p[e];for(let e=0;e<s;e+=1){let t=i.z[n+e]+(i.z[r+e]-i.z[n+e])*a;t>m&&(m=t)}}return m},Gr=(e,t,n)=>{let r=Sr();if(r&&r.inputsOwner()===e.inputs)return r.probe(t,n,e.wire,e.count)},Jr,Yr,Xr=new Float32Array(16),Zr=(e,t,n,i,a)=>{let o=e.start[e.count]??0,s=qe?.transform??1,c=r.drawingBufferWidth/s,l=r.drawingBufferHeight/s,u=t.mesh??{},d=La(u.threadWiden,0),f=La(u.threadMinRadius,ie),{camera:p,zoom:m,width:h,zLimit:g}=Jt(e,t,c,l),_=Math.max(1,Math.ceil(o*3/Xi)),v=Math.max(1,Math.ceil(o/Xi)),y=Math.max(1,Math.ceil(Ji*e.count/Xi)),b=new Float32Array(Xi*_*4),x=new Float32Array(Xi*y*4),S=new Float32Array(Xi*v*$i);return Pe(`items`,()=>{en(e,b),Gt(e,S),Ya(e,b,x,p,{pixelScale:m*(p.fov>0?p.eye:1)*s,radius:h/2,widen:d,minRadius:f,fringe:ea,viewportW:r.drawingBufferWidth,viewportH:r.drawingBufferHeight,tuck:i});for(let e=0,t=7;e<o;e+=1,t+=12)b[t]=2*Math.floor(b[t]/2)}),Pe(`upload`,()=>{a.setBase(b,_,x,y,o,e.count),Tr(_,v,y)}),{key:n,items:e,tuck:i,zLimit:g,box:Mt(e),shadow:S,pointRows:_,shadowRows:v,lineRows:y,orderView:void 0,orderGeneration:-1}},Qr,$r=(e,t,n,r)=>{if(Qr=void 0,!Jn(t))return Qr=`frame`,!1;let i=Me(r,()=>ti(e,t,n));return i&&(Yn=()=>$r(e,t,n)),er(),i},ei,ti=(e,t,n)=>{if(t.band||v(Ln(t))?.traits?.cameraFast===!1)return!1;let i=t.fuzz;if(i!==void 0&&Number.isFinite(i.amount)&&i.amount>0||e.count===0||(e.start[e.count]??0)===0)return!1;if(Jr===void 0){if(u){if(ei??=ln(r,Xi,Ji,ua),!ei.ready())return Qr=`edge`,!1;Jr=ei.pass()}else Jr=un(r,Xi,Ji,ua)}let o=Jr;if(!o)return!1;let s=qi(t.mesh?.tuckRatio),c=Yr;c&&c.key===n&&c.items===e&&Object.is(c.tuck,s)||(c=Zr(e,t,n,s,o),Yr=c);let l=c;return cr(e,t,{cameraOnly:!0,zLimit:l.zLimit,box:l.box,prepare:(t,n)=>{Pe(`items`,()=>{(Ct!==l||at!==n.sides)&&(Ht(e,n.sides,t),Ct=l);let r=l.orderView;r&&l.orderGeneration===gt&&Object.is(r[0],t[2])&&Object.is(r[1],t[6])&&Object.is(r[2],t[10])||(bt(e,t),l.orderView=[t[2],t[6],t[10]],l.orderGeneration=gt)}),xt!==l&&(Pe(`upload`,()=>{r.activeTexture(a),r.bindTexture(r.TEXTURE_2D,We),r.texSubImage2D(r.TEXTURE_2D,0,0,0,Xi,l.shadowRows,r.RGBA,r.FLOAT,l.shadow),r.activeTexture(r.TEXTURE0)}),xt=l),o.run({viewProj:U(n.camera,Xr),pixelScale:n.pixelScale,radius:n.width/2,widen:n.widen,minRadius:n.minRadius,tuck:n.tuck,fringe:ea,viewportW:r.drawingBufferWidth,viewportH:r.drawingBufferHeight},{points:He,pointRows:l.pointRows,lines:Ge,lineRows:l.lineRows})}}),!0};return kt(t),{draw(e,t){mr(Ra(e),t)},drawTyped:mr,drawStretch:Vr,prepareStretch:Fr,whenProgramsSettled:nr,warmPending:()=>lr!==void 0,cameraPending:()=>Qr!==void 0,cameraLinkPending:()=>Qr?Qr===`frame`?Qn():ei?.ready()===!1:!1,firstImageAt:()=>g,setPassProbe:e=>{J=e,X=!1},stretchReady:Rr,stretchInputs:Ur,stretchGpuUsable:e=>{let t=Sr();return t&&e&&C()?(t.warm(e),Be(r)&&!r.isContextLost?.()&&_r()):t&&e&&(b=e),t!==null},stretchTop:Wr,stretchShapeProbe:Gr,hairOrderTables:()=>Y?.orderTables()??null,stretchKnots:()=>{let e=Cr,t=e?.gpu;return e&&t?{grid:e.levels,layers:t.layers,count:t.count,knots:t.knots}:void 0},stretchStyleUsable:Mr,drawCamera:$r,resize:At,materialNote:()=>{let e=ne(qn),t=qn===void 0?void 0:me.get(qn);return(Ee?t?.hairMaterialNote?.():void 0)||(e!==void 0&&(G?re(e.name):e.failed)||(G?wt?.strategyUnavailable(qn)??!1:t?.failed()??!1)||G&&(wt?.boxWallUnavailable()??!1)?pt:null)},hairNote:()=>Ee&&(Y?.failed()??!1)?Cn:null,hairLayerNote:()=>Ee&&(Y?.hairLayerMissing()??!1)?wn:null,hairPathNote:()=>{let e=Ee&&Y?Y.bodyPath():null;return Y&&e?Tn(Y.layerFormat(),e):null}}}function $a(e,t){let n=Number.isFinite(t)&&t>0?t:1;return Number.isInteger(n)?Math.round(e):Math.round(e*n)/n}function eo(e){let{zeroCenter:t,viewportWidth:n,viewportHeight:r,panX:i,panY:a,devicePixelRatio:o}=e,s=t!==void 0&&Number.isFinite(t.x)&&Number.isFinite(t.y),c=s?t.x:n/2,l=s?t.y:r/2,u=$a(n/2+i-c,o),d=$a(r/2+a-l,o);return{offsetX:u,offsetY:d,center:{x:u+c,y:d+l}}}function to(e){let t=new Uint32Array(e.length+1);for(let n=0;n<e.length;n+=1)t[n+1]=t[n]+e[n].center.length;let n=t[e.length],r=new Float64Array(n*3),i=new Float64Array(n*2),a=new Float64Array(n*2),o=new Float64Array(n);for(let n=0;n<e.length;n+=1){let s=e[n];for(let e=0;e<s.center.length;e+=1){let c=t[n]+e;r[c*3]=s.center[e].x,r[c*3+1]=s.center[e].y,r[c*3+2]=s.center[e].z,i[c*2]=s.shadow[e].x,i[c*2+1]=s.shadow[e].y,a[c*2]=s.normal[e].x,a[c*2+1]=s.normal[e].y,o[c]=s.lightSide[e]}}return{count:e.length,start:t,center:r,shadow:i,normal:a,lightSide:o}}var no=Math.PI/4,ro=.8,io=-Math.SQRT1_2,ao=-Math.SQRT1_2;function oo(e){if(/^#[0-9a-f]{6}$/i.test(e))return[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16))}function so(e,t){e.fillStyle=`#000000`,e.fillStyle=t.background;let n=String(e.fillStyle),r=oo(n),i=/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(n),a=r??(i?[Number(i[1]),Number(i[2]),Number(i[3])]:[0,0,0]);return`rgb(${Le([a[0]/255,a[1]/255,a[2]/255,1],Ie(t)).slice(0,3).map(e=>Math.round(e*255)).join(`, `)})`}var co=256,lo=1.25;function uo(e,t){if(t&&t.front===e)return t;let n=oo(e)??[255,255,255],r=[];for(let e=0;e<co;e+=1){let t=e/255*lo,i=Math.min(255,Math.round(n[0]*t)),a=Math.min(255,Math.round(n[1]*t)),o=Math.min(255,Math.round(n[2]*t));r.push(`rgb(${i},${a},${o})`)}return{front:e,fills:r}}function fo(e,t,n,r,i){return e[r*3]+i*n*t[r*3]}function po(e,t,n,r,i){return e[r*3+1]+i*n*t[r*3+1]}function mo(e,t,n,r,i,a){return Math.max(0,e[i*3+2]+a*n*t[i*3+2])/r}function ho(e,t,n,r,i,a,o){return fo(e,t,n,a,o)-r*mo(e,t,n,i,a,o)}function go(e,t,n,r,i,a,o){return po(e,t,n,a,o)-r*mo(e,t,n,i,a,o)}function _o(e,t,n,r,i){let a=t.band,o=t.bandNormal;if(!a||!o||!n.band)return;let s=t.center,c=Math.max(0,n.band.width)/2,l=n.light?.dir.x??io,u=n.light?.dir.y??ao,d=n.light?.elevation??no,f=Math.tan(d),p=Math.cos(d),m=l*p,h=u*p,g=Math.sin(d),_=.9-.7*ro,v=.9*ro;e.globalAlpha=1,e.fillStyle=so(e,n);for(let n=0;n<t.count;n+=1){let r=t.start[n],i=t.start[n+1];if(!(i-r<2)){e.beginPath();for(let t=r;t+1<i;t+=1)e.moveTo(ho(s,a,c,l,f,t,1),go(s,a,c,u,f,t,1)),e.lineTo(ho(s,a,c,l,f,t,-1),go(s,a,c,u,f,t,-1)),e.lineTo(ho(s,a,c,l,f,t+1,-1),go(s,a,c,u,f,t+1,-1)),e.lineTo(ho(s,a,c,l,f,t+1,1),go(s,a,c,u,f,t+1,1)),e.closePath();e.fill(`nonzero`)}}e.globalAlpha=1,e.lineWidth=.5;for(let n=0;n<t.count;n+=1){let l=t.start[n],u=t.start[n+1];for(let t=l;t+1<u;t+=1){let n=o[t*3]+o[(t+1)*3],l=o[t*3+1]+o[(t+1)*3+1],u=o[t*3+2]+o[(t+1)*3+2],d=Math.hypot(n,l,u)||1,f=u,p=f>=0?1/d:-1/d,y=_+v*Math.max(0,(n*m+l*h+u*g)*p),b=Math.min(255,Math.max(0,Math.round(y/lo*255))),x=(f>=0?r:i).fills[b];e.fillStyle=x,e.strokeStyle=x,e.beginPath(),e.moveTo(fo(s,a,c,t,1),po(s,a,c,t,1)),e.lineTo(fo(s,a,c,t,-1),po(s,a,c,t,-1)),e.lineTo(fo(s,a,c,t+1,-1),po(s,a,c,t+1,-1)),e.lineTo(fo(s,a,c,t+1,1),po(s,a,c,t+1,1)),e.closePath(),e.fill(),e.stroke()}}}function vo(e,t){let n=e.getContext(`2d`);if(!n)throw Error(`Canvas 2D context is unavailable`);let r,i,a,o=t=>{let r=t.scale??1,i=Math.round(t.cssW*r*t.dpr),o=Math.round(t.cssH*r*t.dpr),s=t.cssW*r,c=t.cssH*r,l=t.dpr*r,u=n.getTransform();if(a&&a.bitmapW===i&&a.bitmapH===o&&a.cssW===s&&a.cssH===c&&a.transform===l&&e.width===i&&e.height===o&&e.style.width===a.styleW&&e.style.height===a.styleH&&u.a===a.matrix[0]&&u.b===a.matrix[1]&&u.c===a.matrix[2]&&u.d===a.matrix[3]&&u.e===a.matrix[4]&&u.f===a.matrix[5])return;e.width=i,e.height=o,e.style.width=`${s}px`,e.style.height=`${c}px`,n.setTransform(l,0,0,l,0,0);let d=n.getTransform();a={bitmapW:i,bitmapH:o,cssW:s,cssH:c,styleW:e.style.width,styleH:e.style.height,transform:l,matrix:[d.a,d.b,d.c,d.d,d.e,d.f]}},s=(e,t,n)=>{n?n.measure(`draw`,()=>c(e,t)):c(e,t)},c=(t,a)=>{if(n.save(),n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.fillStyle=a.background,n.fillRect(0,0,e.width,e.height),n.restore(),n.lineCap=`round`,n.lineJoin=`round`,n.shadowBlur=0,a.band&&t.band&&t.bandNormal){r=uo(a.band.front,r);let e=a.band.back??a.band.front;i=e===a.band.front?r:uo(e,i),_o(n,t,a,r,i)}else{n.globalAlpha=1,n.strokeStyle=so(n,a),n.lineWidth=a.width;for(let e=0;e<t.count;e+=1){let r=t.start[e],i=t.start[e+1];if(!(i-r<2)){n.beginPath(),n.moveTo(t.shadow[r*2],t.shadow[r*2+1]);for(let e=r+1;e<i;e+=1)n.lineTo(t.shadow[e*2],t.shadow[e*2+1]);n.stroke()}}n.globalAlpha=1;for(let e=0;e<t.count;e+=1){let r=t.start[e],i=t.start[e+1];if(!(i-r<2))for(let e of a.layers){n.strokeStyle=e.color,n.lineWidth=a.width*e.widthRatio;let o=e.offsetRatio*a.width;n.beginPath();for(let e=r;e<i;e+=1){let i=o*t.lightSide[e],a=t.center[e*3]+i*t.normal[e*2],s=t.center[e*3+1]+i*t.normal[e*2+1];e===r?n.moveTo(a,s):n.lineTo(a,s)}n.stroke()}}}};return o(t),{draw(e,t){s(to(e),t)},drawTyped:s,resize:o}}function yo({marks:e,redraw:t}){let n=!1,r=()=>e.warmPending?.()===!0||e.cameraPending?.()===!0;return{afterDraw(){n=r()},tick(){n&&!r()&&(n=!1,t())},armed:()=>n}}var bo=1e-6;function xo(e,t){let n=e*t;return n>0?n:0}function So(e,t,n){if(!(e>0))return 0;let r=Math.max(t,n),i=Math.ceil(3*e);return Number.isFinite(i)?Math.min(i,r):r}function Co(e,t){return e===0||t===1/0?1:Math.exp(-(e*e)/(2*t*t))}function wo(e){let t=Number.isFinite(e)?e:0;return{x:Math.cos(t),y:-Math.sin(t)}}function To(e){let t=Number.isFinite(e)?e:e>0?34e37:0,n=new Float32Array([t]);if(n[0]<t){let e=new Uint32Array(n.buffer);n[0]>0?e[0]+=1:n[0]<0?--e[0]:e[0]=1}return n[0]}function Eo(e){let t=e.x.length,n=new Float64Array(t);for(let r=1;r<t;r+=1)n[r]=n[r-1]+Math.hypot(e.x[r]-e.x[r-1],e.y[r]-e.y[r-1]);return n}function Do(e){return Number.isNaN(e)||e<0?0:e}function Oo(e,t,n){let r=e.x.length,i=new Float64Array(r),a=new Int32Array(r);for(let o=0;o<r;o+=1){let s=e.r[o],c=t[o]-n*s,l=t[o]+n*s,u=0,d=r;for(;u<d;){let e=u+d>>1;t[e]<=c?u=e+1:d=e}let f=u-1;for(u=0,d=r;u<d;){let e=u+d>>1;t[e]>=l?d=e:u=e+1}let p=u<r&&t[u]>=l?u:-1;i[o]=f>=0&&p>=0?Math.min(s,Math.max(e.r[f],e.r[p])):s,a[o]=Math.round(i[o]*i[o])}return{rc:i,rc2:a}}function ko(e,t){let n=e.x.length,r=new Float64Array(n),i=new Float64Array(n);if(n>=2)for(let t=0;t<n;t+=1)t===0?(r[t]=e.x[1]-e.x[0],i[t]=e.y[1]-e.y[0]):t===n-1?(r[t]=e.x[n-1]-e.x[n-2],i[t]=e.y[n-1]-e.y[n-2]):(r[t]=(e.x[t+1]-e.x[t-1])/2,i[t]=(e.y[t+1]-e.y[t-1])/2);let a=new Float64Array(n),o=new Float64Array(n);for(let s=0;s<n;s+=1){let c=e.r[s],l=0,u=0;for(let e=0;e<n;e+=1){let n=t[e]-t[s];if(Math.abs(n)>3*c)continue;let a=Math.exp(-(n*n)/(2*c*c));l+=a*r[e],u+=a*i[e]}let d=Math.hypot(l,u);d>0||(l=r[s],u=i[s],d=Math.hypot(l,u)),a[s]=d>0?l/d:1,o[s]=d>0?u/d:0}return{tx:a,ty:o}}function Ao(e,t){let n=Math.floor((e-1)/2),r=0;for(;r<e&&t(r);)r+=1;let i=0;for(;i<e&&t(e-1-i);)i+=1;return{lo:Math.min(r,n),hi:e-Math.min(i,e-1-n),trimHit:r>n||i>e-1-n}}function jo(e,t){let n=Do(t),r=e.map(e=>{let t=Eo(e);return{...ko(e,t),...Oo(e,t,n)}});return e.map((t,n)=>{let i=t.x.length,a=i=>{let a=t.x[i],o=t.y[i];for(let t=0;t<e.length;t+=1){if(t===n)continue;let i=e[t],s=r[t].rc2;for(let e=0;e<i.x.length;e+=1){let t=a-i.x[e],n=o-i.y[e];if(t*t+n*n<s[e])return!0}}return!1};return{...r[n],...Ao(i,a)}})}function Mo(e,t){return e<t||e<=1e-6}var No=64;function Po(e,t,n,r,i=No){let a=[];for(let o=0;o<=i;o+=1){let s=o/i,c=s*s,l=c*s,u=2*l-3*c+1,d=l-2*c+s,f=-2*l+3*c,p=l-c;a.push([u*e[0]+d*t[0]+f*n[0]+p*r[0],u*e[1]+d*t[1]+f*n[1]+p*r[1]])}return a}function Fo(e){let{a:t,b:n}=e,r=Math.hypot(n.x-t.x,n.y-t.y),i=[t.tx*r,t.ty*r],a=[n.tx*r,n.ty*r];return{left:Po([t.x-t.ty*t.w,t.y+t.tx*t.w],i,[n.x-n.ty*n.w,n.y+n.tx*n.w],a),right:Po([t.x+t.ty*t.w,t.y-t.tx*t.w],i,[n.x+n.ty*n.w,n.y-n.tx*n.w],a)}}var Io=e=>e.left.concat(e.right.slice().reverse());function Lo(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}function Ro(e,t,n){let r=1/0;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[a],[c,l]=e[i],u=c-o,d=l-s,f=u*u+d*d,p=f>0?((t-o)*u+(n-s)*d)/f:0;p=Math.max(0,Math.min(1,p)),r=Math.min(r,Math.hypot(t-o-p*u,n-s-p*d))}return r}function zo(e,t){let n=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);for(let r=0;r+1<e.length;r+=1)for(let i=0;i+1<t.length;i+=1){let a=n(t[i],t[i+1],e[r]),o=n(t[i],t[i+1],e[r+1]),s=n(e[r],e[r+1],t[i]),c=n(e[r],e[r+1],t[i+1]);if((a>0&&o<0||a<0&&o>0)&&(s>0&&c<0||s<0&&c>0))return!0}return!1}function Bo(e){if(!Number.isFinite(e))return 0;let t=e;for(;t>=Math.PI/2;)t-=Math.PI;for(;t<-Math.PI/2;)t+=Math.PI;return t}var Vo=e=>Math.acos(Math.max(-1,Math.min(1,e)))*180/Math.PI;function Ho(e,t){let n=Int32Array.from({length:e},(e,t)=>t),r=e=>{for(;n[e]!==e;)e=n[e];return e};for(let[e,i]of t){let t=r(e),a=r(i);t!==a&&(t<a?n[a]=t:n[t]=a)}return Int32Array.from({length:e},(e,t)=>r(t))}function Uo(e,t,n,r){let i=1/0,a=1/0,o=-1/0,s=-1/0;for(let t of e)for(let[e,n]of t)e<i&&(i=e),e>o&&(o=e),n<a&&(a=n),n>s&&(s=n);return{x0:Math.max(0,Math.floor(i-t)),y0:Math.max(0,Math.floor(a-t)),x1:Math.min(n-1,Math.ceil(o+t)),y1:Math.min(r-1,Math.ceil(s+t))}}function Wo(e,t){let{mask:n,graph:r,points:i}=e,a=Math.max(0,n.width|0),o=Math.max(0,n.height|0),s=a*o,c=n.data,l=r.strokes,u=l.length,d=t.strokeOverlap===`stack`,f=t.strokeOverlapBack,p=t.strokeOverlapBend,m=e=>{let[t,n]=e,r=l[t],a=i[t];if(!r||!a||r.x.length===0)return null;let o=r.x.length,s=Eo(r),c=n===0?a.lo:a.hi-1;if(c<0||c>o-1)return null;let u=n===0?1:-1,d=f*r.r[c],p=c;for(;p>=0&&p<=o-1&&Math.abs(s[p]-s[c])<d;)p+=u;if(p<0||p>o-1)return null;let m=n===0?-1:1;return{x:r.x[p],y:r.y[p],tx:m*a.tx[p],ty:m*a.ty[p],w:r.r[p]}},h=[];r.junctions.forEach((e,t)=>{if(e.kind!==`X`)return;let n=e.under.map(([e,t])=>[e,t]),r={junction:t,over:e.over[0],under:n,fallback:null,bend:null,lower:null,upper:null,trim:`off`,repOver:e.over[0],repUnder:-1};if(h.push(r),e.underMany?r.fallback=`many`:n.length===2?e.underSelf&&(r.fallback=`self`):r.fallback=`no-pair`,r.fallback!==null)return;let i=m(n[0]),a=m(n[1]);if(!i||!a){r.fallback=`section`;return}if(r.lower={a:i,b:{x:a.x,y:a.y,tx:-a.tx,ty:-a.ty,w:a.w}},r.bend=Vo(-(i.tx*a.tx+i.ty*a.ty)),r.bend>=p){r.fallback=`bend`;return}let o=Fo(r.lower);zo(o.left,o.right)&&(r.fallback=`band`)});let g=Int32Array.from({length:u},(e,t)=>t);if(d){let e=h.map((e,t)=>t).filter(e=>h[e].fallback===null),t=e=>[h[e].under[0][0],h[e].under[1][0]],n=Ho(u,e.map(t)),r=new Set(e.filter(e=>n[h[e].over]===n[h[e].under[0][0]])),i=e.filter(e=>!r.has(e)),a=Ho(u,i.map(t)),o=new Set;for(let e of r){let t=h[e];(a[t.over]===a[t.under[0][0]]||a[t.over]===a[t.under[1][0]])&&o.add(a[t.over])}let s=new Set(i.filter(e=>o.has(a[h[e].under[0][0]])));g=Ho(u,i.filter(e=>!s.has(e)).map(t));for(let e of r)h[e].fallback=`transitive`;for(let e of s)h[e].fallback=`component`}for(let e of h)e.repOver=g[e.over],e.repUnder=e.under.length===2?g[e.under[0][0]]:-1;let _=(e,t,n)=>{let r=l[e],a=i[e],o=r.x.length,s=0,c=1/0;for(let e=0;e<o;e+=1){let i=(r.x[e]-t)**2+(r.y[e]-n)**2;i<c&&(c=i,s=e)}return Math.sign(-(t-r.x[s])*a.ty[s]+(n-r.y[s])*a.tx[s])},v=[];for(let e of h){if(!t.strokeOverTrim){e.trim=`off`;continue}if(e.fallback!==null||!e.lower){e.trim=`skip`;continue}let n=Io(Fo(e.lower)),s=l[e.over],c=i[e.over],u=s.x.length,d=Eo(s),m=r.junctions[e.junction],h=0,g=1/0;for(let e=0;e<u;e+=1){let t=(s.x[e]-m.x)**2+(s.y[e]-m.y)**2;t<g&&(g=t,h=e)}let _=e=>{let t=h;for(;Lo(n,s.x[t],s.y[t]);){if(t+e<0||t+e>u-1)return-1;t+=e}let r=d[t],i=f*s.r[t];for(;t+e>=0&&t+e<=u-1&&Math.abs(d[t]-r)<i;)t+=e;return t},y=_(-1),b=_(1);if(y<0||b<0||y>=b){e.trim=`section`;continue}let x=e=>({x:s.x[e],y:s.y[e],tx:c.tx[e],ty:c.ty[e],w:s.r[e]});if(e.upper={a:x(y),b:x(b)},Vo(e.upper.a.tx*e.upper.b.tx+e.upper.a.ty*e.upper.b.ty)>=p){e.trim=`bend`;continue}let S=Io(Fo(e.upper)),C=e.upper,w=1.5*Math.max(C.a.w,C.b.w,e.lower.a.w,e.lower.b.w),T=Uo([n,S],w,a,o);e.trim=`applied`,v.push({c:e,top:e.over,lowerPoly:n,upperPoly:S,box:T,inWin:(e,t)=>(e-C.a.x)*C.a.tx+(t-C.a.y)*C.a.ty>=0&&(e-C.b.x)*C.b.tx+(t-C.b.y)*C.b.ty<=0,overlapped:!1})}if(v.length>1){let e=new Int32Array(s).fill(-1);v.forEach((t,n)=>{for(let r=t.box.y0;r<=t.box.y1;r+=1)for(let i=t.box.x0;i<=t.box.x1;i+=1){let o=r*a+i;c[o]&&t.inWin(i,r)&&(e[o]>=0&&e[o]!==n?(t.overlapped=!0,v[e[o]].overlapped=!0):e[o]=n)}})}let y=[];return d&&h.forEach((e,t)=>{if(e.fallback!==null||!e.lower)return;let n=Fo(e.lower),r=Io(n);y.push({ci:t,c:e,edges:n,poly:r,box:Uo([r],1,a,o)})}),{W:a,H:o,crosses:h,rep:g,plans:v,bands:y,sideOf:_}}function Go(e,t){let n=t[e.under[0][0]]??t[e.under[1][0]]??[1,0],r=t[e.under[1][0]]??n,i=Math.atan2(n[1],n[0]);return{angA:i,delta:Bo(Math.atan2(r[1],r[0])-i)}}function Ko(e,t,n,r,i,a,o,s){return{gl:e,x:t,y:n,w:r,h:i,format:a,type:o,out:s}}var qo=e=>typeof e==`object`&&!!e&&`gl`in e&&`out`in e;function Jo(e){return{gl:e,error:!0}}var Yo=e=>typeof e==`object`&&!!e&&`gl`in e&&`error`in e,Xo=class extends Error{constructor(){super(`場の計算を取り消した`),this.name=`CancelledError`}};function Zo(e){return e instanceof Xo||e instanceof Error&&e.name===`CancelledError`}function Qo(e){if(e?.aborted)throw new Xo}function $o(e){let t=e.next();for(;!t.done;){let n=t.value;if(Yo(n))t=e.next(n.gl.getError());else{if(!qo(n))throw Error(`場の計算の読みの求めでない`);try{n.gl.readPixels(n.x,n.y,n.w,n.h,n.format,n.type,n.out)}catch(n){t=e.throw(n);continue}t=e.next()}}return t.value}function es(){let e=globalThis.MessageChannel;return typeof e==`function`?new Promise(t=>{let n=new e;n.port1.onmessage=()=>{n.port1.close(),t()},n.port2.postMessage(0)}):new Promise(e=>setTimeout(e,0))}var ts=new WeakMap;function ns(e,t){let n=ts.get(e);if(n&&n.bytes>=t)return n.buffer;n&&e.deleteBuffer(n.buffer);let r=e.createBuffer();if(!r)throw Error(`読み戻しの buffer が作れない`);return e.bindBuffer(e.PIXEL_PACK_BUFFER,r),e.bufferData(e.PIXEL_PACK_BUFFER,t,e.STREAM_READ),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),ts.set(e,{buffer:r,bytes:t}),r}var rs=16;function is(e){let t=e.getParameter(e.ACTIVE_TEXTURE),n=[];for(let t=0;t<rs;t+=1)e.activeTexture(e.TEXTURE0+t),n.push(e.getParameter(e.TEXTURE_BINDING_2D));return e.activeTexture(t),{fb:e.getParameter(e.FRAMEBUFFER_BINDING),vao:e.getParameter(e.VERTEX_ARRAY_BINDING),program:e.getParameter(e.CURRENT_PROGRAM),viewport:e.getParameter(e.VIEWPORT),active:t,units:n}}function as(e,t){e.bindFramebuffer(e.FRAMEBUFFER,t.fb),e.bindVertexArray(t.vao),e.useProgram(t.program),e.viewport(t.viewport[0],t.viewport[1],t.viewport[2],t.viewport[3]);for(let n=0;n<rs;n+=1)e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,t.units[n]);e.activeTexture(t.active)}async function os(e,t){for(;;)if(await es(),e.isContextLost()||e.getSyncParameter(t,e.SYNC_STATUS)===e.SIGNALED)return}async function ss(e){let{gl:t,out:n}=e;if(t.isContextLost())return;let r=ns(t,n.byteLength);t.bindBuffer(t.PIXEL_PACK_BUFFER,r),t.readPixels(e.x,e.y,e.w,e.h,e.format,e.type,0),t.bindBuffer(t.PIXEL_PACK_BUFFER,null);let i=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!i)throw Error(`読み戻しの fence が作れない`);t.flush();let a=is(t);try{await os(t,i)}finally{t.isContextLost()||(t.deleteSync(i),as(t,a))}t.isContextLost()||(t.bindBuffer(t.PIXEL_PACK_BUFFER,r),t.getBufferSubData(t.PIXEL_PACK_BUFFER,0,n,0,n.length),t.bindBuffer(t.PIXEL_PACK_BUFFER,null))}function cs(e){throw e.return(void 0),new Xo}async function ls(e,t){t?.aborted&&cs(e);let n=e.next();for(;!n.done;){let r=n.value;if(Yo(r))n=e.next(r.gl.NO_ERROR);else{if(!qo(r))throw Error(`場の計算の読みの求めでない`);try{await ss(r)}catch(t){n=e.throw(t);continue}t?.aborted&&cs(e),n=e.next()}}return n.value}async function us(e){let t=e.length,n=Array(t),r=new Map,i=(e,t,n)=>{let i=r.get(t);if(i&&i.gl===e&&i.bytes>=n)return i.buffer;i&&!i.gl.isContextLost()&&i.gl.deleteBuffer(i.buffer),r.delete(t);let a=e.createBuffer();if(!a)throw Error(`読み戻しの buffer が作れない`);let o=Math.max(4,n);return e.bindBuffer(e.PIXEL_PACK_BUFFER,a),e.bufferData(e.PIXEL_PACK_BUFFER,o,e.STREAM_READ),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),r.set(t,{gl:e,buffer:a,bytes:o}),a},a=t=>{try{e[t].job.return(void 0)}catch{}n[t]={ok:!1,error:new Xo}},o=(t,r)=>{let a=e[t].job;try{let e=r();for(;;){if(e.done)return n[t]={ok:!0,value:e.value},null;let r=e.value;if(Yo(r)){e=a.next(r.gl.NO_ERROR);continue}if(!qo(r))throw Error(`場の計算の読みの求めでない`);let{gl:o}=r;if(o.isContextLost())return{i:t,req:r,buffer:null,saved:null};let s;try{s=i(o,t,r.out.byteLength),o.bindBuffer(o.PIXEL_PACK_BUFFER,s),o.readPixels(r.x,r.y,r.w,r.h,r.format,r.type,0),o.bindBuffer(o.PIXEL_PACK_BUFFER,null)}catch(t){e=a.throw(t);continue}return{i:t,req:r,buffer:s,saved:is(o)}}}catch(e){return n[t]={ok:!1,error:e},null}},s=async()=>{let n=[];for(let r=0;r<t;r+=1){if(r>0&&await es(),e[r].signal?.aborted){a(r);continue}let t=o(r,()=>e[r].job.next());t&&n.push(t)}for(;n.length>0;){for(let e of new Set(n.map(e=>e.req.gl))){if(e.isContextLost())continue;let t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(t){e.flush();try{await os(e,t)}finally{e.isContextLost()||e.deleteSync(t)}}else{let t=Error(`読み戻しの fence が作れない`);for(let r of n)r.req.gl===e&&(r.error=t)}}let t=[];for(let[r,i]of n.entries()){r>0&&await es();let{gl:n,out:s}=i.req,c=e[i.i].job,l;if(i.error!==void 0){let e=i.error;l=()=>c.throw(e)}else{if(!n.isContextLost()&&i.buffer&&(n.bindBuffer(n.PIXEL_PACK_BUFFER,i.buffer),n.getBufferSubData(n.PIXEL_PACK_BUFFER,0,s,0,s.length),n.bindBuffer(n.PIXEL_PACK_BUFFER,null)),e[i.i].signal?.aborted){a(i.i);continue}l=()=>c.next()}i.saved&&!n.isContextLost()&&as(n,i.saved);let u=o(i.i,l);u&&t.push(u)}n=t}};try{await s()}finally{for(let{gl:e,buffer:t}of r.values())e.isContextLost()||e.deleteBuffer(t)}return n.map(e=>e??{ok:!1,error:Error(`場の計算が終わらなかった`)})}var ds=Promise.resolve();function fs(e,t){let n=()=>t?.aborted?Promise.reject(new Xo):e(),r=ds.then(n,n);return ds=r.catch(()=>void 0),r}var ps=new WeakMap;function ms(e,t){e&&ps.set(e,t)}var hs=new WeakMap;function gs(e,t,n=``){let r=ps.get(t);if(r===void 0)return e.checkFramebufferStatus(e.FRAMEBUFFER);let i=`${r}|${n}`,a=hs.get(e);if(a?.has(i))return e.FRAMEBUFFER_COMPLETE;let o=e.checkFramebufferStatus(e.FRAMEBUFFER);return o===e.FRAMEBUFFER_COMPLETE&&(a||hs.set(e,a=new Set),a.add(i)),o}var _s=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
`,vs=`
const ivec2 NB[8] = ivec2[8](ivec2(-1, -1), ivec2(0, -1), ivec2(1, -1), ivec2(-1, 0), ivec2(1, 0), ivec2(-1, 1), ivec2(0, 1), ivec2(1, 1));
bool inImg(ivec2 q) { return q.x >= 0 && q.y >= 0 && q.x < uSize.x && q.y < uSize.y; }
ivec2 pxAt(int i) { return ivec2(i % uSize.x, i / uSize.x); }
`,ys=`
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
`,bs=`${_s}
uniform highp isampler2D uPtI;
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
${ys}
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
}`,xs=`${_s}
uniform isampler2D uProp;
out int o;
void main() { o = texelFetch(uProp, ivec2(gl_FragCoord.xy), 0).y; }`,Ss=`
uniform isampler2D uPlan;
uniform int uWave;
`,Cs=`${_s}
uniform isampler2D uS;
uniform isampler2D uTp;
${Ss}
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
}`,ws=`${_s}
uniform isampler2D uT;
uniform ivec2 uSize;
${vs}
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
}`,Ts=`${_s}
uniform isampler2D uT;
out int o;
void main() {
  ivec4 v = texelFetch(uT, ivec2(gl_FragCoord.xy), 0);
  o = v.z != 0 ? v.y : v.x;
}`,Es=`${_s}
uniform isampler2D uS;
uniform isampler2D uFlag;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int s = texelFetch(uS, c, 0).r;
  o = s >= 0 && texelFetch(uFlag, ivec2(s, 0), 0).r != 0 ? c.y * uSize.x + c.x : -1;
}`,Ds=`${_s}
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
}`,Os=`float depthOf(int v) { return float(v) * (1.0 / 16777216.0); }`,ks=`${_s}
uniform isampler2D uC;
${Os}
out int o;
void main() {
  int v = texelFetch(uC, ivec2(gl_FragCoord.xy), 0).r;
  o = v;
  gl_FragDepth = v >= 0 ? depthOf(v) : 1.0;
}`,As=`${_s}
uniform isampler2D uS;
uniform isampler2D uC;
uniform ivec2 uSize;
uniform ivec4 uRoi;
${vs}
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
}`,js=`${_s}
${Os}
flat in int vVal;
out int o;
void main() {
  o = vVal;
  gl_FragDepth = depthOf(vVal);
}`,Ms=`${_s}
uniform isampler2D uC;
uniform ivec2 uSize;
${vs}
out int o;
void main() {
  int v = texelFetch(uC, ivec2(gl_FragCoord.xy), 0).r;
  for (int i = 0; i < 1024 && v >= 0; i++) {
    int w = texelFetch(uC, pxAt(v), 0).r;
    if (w == v) break;
    v = w;
  }
  o = v;
}`,Ns=`${_s}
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
}`,Ps=`${_s}
out int o;
void main() { o = 1; }`,Fs=`${_s}
uniform isampler2D uS;
uniform isampler2D uC;
uniform isampler2D uReach;
uniform isampler2D uTp;
uniform ivec2 uSize;
${Ss}
${vs}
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
}`,Is=`${_s}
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
}`,Ls=`${_s}
uniform isampler2D uS;
uniform isampler2D uTp;
uniform isampler2D uProp;
${Ss}
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int s = texelFetch(uS, c, 0).r;
  int tp = texelFetch(uTp, c, 0).r;
  if (tp >= 0 && texelFetch(uPlan, ivec2(1, tp >> 5), 0).y != 0) s = texelFetch(uProp, c, 0).y;
  o = s;
}`,Rs=`${_s}
uniform isampler2D uS;
uniform isampler2D uRep;
out int o;
void main() {
  int s = texelFetch(uS, ivec2(gl_FragCoord.xy), 0).r;
  o = s >= 0 ? texelFetch(uRep, ivec2(s, 0), 0).r : -1;
}`,zs=`
uniform isampler2D uBand;
uniform int uNBand;
`,Bs=`${_s}
uniform isampler2D uL;
uniform isampler2D uH;
uniform int uWave;
${ys}
${zs}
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
}`,Vs=`${_s}
uniform isampler2D uT;
uniform isampler2D uL;
uniform ivec2 uSize;
${zs}
${vs}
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
}`,Hs=`${_s}
uniform isampler2D uT;
uniform isampler2D uH;
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  ivec4 v = texelFetch(uT, c, 0);
  o = v.y != 0 ? v.x : texelFetch(uH, c, 0).r;
}`,Us=`${_s}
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
}`,Ws=`${_s}
uniform isampler2D uH;
uniform highp sampler2D uU;
${zs}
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
}`,Gs=`${_s}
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
}`,Ks=[[`pred`,null,bs],[`init`,null,xs],[`trimA`,null,Cs],[`move`,null,ws],[`moved`,null,Ts],[`ccInit`,null,Es],[`bbox`,null,Ds],[`ccCopy`,null,ks],[`ccHook`,As,js],[`ccJump`,null,Ms],[`reach`,Ns,Ps],[`island`,null,Fs],[`count`,null,Is],[`restore`,null,Ls],[`relabel`,null,Rs],[`claim`,null,Bs],[`ok`,null,Vs],[`take`,null,Hs],[`u`,null,Us],[`urange`,null,Ws],[`final`,null,Gs]];function qs(e){let t=Ks,n={};for(let[r,i,a]of t){let t=e(i,a);if(!t)return null;n[r]=t}return n}function Js(e,t){let n=[];return e.forEach((r,i)=>{let a=0;for(let o=0;o<i;o+=1)t(e[o],r)&&(a=Math.max(a,n[o]+1));n.push(a)}),n}var Ys=e=>[e.c.over,e.c.under[0][0],e.c.under[1][0]];function*Xs(e,t){let{gl:n,passes:r,W:i,H:a,K:o,maxTex:s}=e;if(i*a>1<<24)return`隠れた層の段には mask が大きすぎる(${i}×${a})`;let{texture:c,bind:l}=e,u=n.createRenderbuffer();if(!u)return`renderbuffer が作れない`;e.onRelease(()=>n.deleteRenderbuffer(u)),n.bindRenderbuffer(n.RENDERBUFFER,u),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT32F,i,a),n.bindRenderbuffer(n.RENDERBUFFER,null);let d=new Map,f=()=>n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),p=(t,r,o)=>{if(r!==i||o!==a)return f(),e.target(t,r,o);let s=d.get(t);if(s)n.bindFramebuffer(n.FRAMEBUFFER,s);else{let r=n.createFramebuffer();if(!r)return`framebuffer が作れない`;s=r,e.onRelease(()=>n.deleteFramebuffer(r)),d.set(t,s),n.bindFramebuffer(n.FRAMEBUFFER,s),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,u);let i=gs(n,t,`depth32f`);if(i!==n.FRAMEBUFFER_COMPLETE)return`framebuffer が COMPLETE でない(0x${i.toString(16)})`}return n.viewport(0,0,i,a),null},m=function*(t,n){return f(),yield*e.changed(t,n)},h=()=>n.drawArrays(n.TRIANGLES,0,3),g=()=>c(n.R32I,i,a,n.RED_INTEGER,n.INT,null),_=()=>c(n.RGBA32I,i,a,n.RGBA_INTEGER,n.INT,null),v=(e,t,r)=>c(n.RGBA32I,e,t,n.RGBA_INTEGER,n.INT,r),y=e=>n.uniform2i(e.loc(`uSize`),i,a),b=t.plans;for(let e of b)e.overlapped&&(e.c.trim=`split`);let x=b.map((e,t)=>({pl:e,pi:t})).filter(({pl:e})=>!e.overlapped),S=t.bands,C=x.length?x[0].pl.lowerPoly.length:S.length?S[0].poly.length:1,w=2*x.length+S.length,T=Math.max(1,w*C),E=Math.min(1024,s),D=Math.ceil(T/E),O=Math.max(1,b.length),k=Math.max(1,S.length);if(D>s||O>s||k>s)return`隠れた層の段の帯が多すぎる`;let A=new Float32Array(4*E*D),j=0,M=e=>{if(e.length!==C)throw Error(`帯の多角形の頂点の数が揃わない`);let t=j;for(let[t,n]of e)A[4*j]=t,A[4*j+1]=n,j+=1;return t},N=Math.max(1,x.length),P=new Int32Array(12*N),F=new Float32Array(8*N);x.forEach(({pl:t,pi:n},r)=>{let i=M(t.upperPoly),a=M(t.lowerPoly),o=t.c.upper;P.set([t.box.x0,t.box.y0,t.box.x1,t.box.y1],12*r),P.set([i,a,e.starts[t.top],e.counts[t.top]],12*r+4),P.set([n,0,0,0],12*r+8),F.set([o.a.x,o.a.y,o.a.tx,o.a.ty],8*r),F.set([o.b.x,o.b.y,o.b.tx,o.b.ty],8*r+4)});let I=S.map(e=>M(e.poly)),L=c(n.RGBA32F,E,D,n.RGBA,n.FLOAT,A),R=g(),z=p(R,i,a);if(z)return z;{let t=r.pred,i=v(3,N,P),a=c(n.RGBA32F,2,N,n.RGBA,n.FLOAT,F);n.useProgram(t.program),l(t,0,`uPtI`,e.ptITex),l(t,1,`uPoly`,L),l(t,2,`uMask`,e.maskTex),l(t,3,`uTan`,e.tanTex),l(t,4,`uPlanI`,i),l(t,5,`uPlanF`,a),n.uniform1i(t.loc(`uPW`),e.PW),n.uniform1i(t.loc(`uPolyW`),E),n.uniform1i(t.loc(`uPolyN`),C),n.uniform1i(t.loc(`uNPlan`),x.length),h()}let B=[g(),g(),g()],V=B[0],H=(...e)=>B.find(t=>!e.includes(t));if(z=p(V,i,a),z)return z;n.useProgram(r.init.program),l(r.init,0,`uProp`,e.propTex),h();let U=[_(),_()],ee=[g(),g(),g(),g()],W={x0:0,y0:0,x1:i-1,y1:a-1},G=e=>{let t={x0:i-1,y0:a-1,x1:0,y1:0};for(let n of e)t.x0=Math.min(t.x0,n.x0),t.y0=Math.min(t.y0,n.y0),t.x1=Math.max(t.x1,n.x1),t.y1=Math.max(t.y1,n.y1);return t.x0<=t.x1&&t.y0<=t.y1?t:W},te=function*(e,t,r,o,s){let c=e[0],l=e[1];for(let n of e){let e=t(n);if(e)return e}let u=Math.max(1,o);for(;;){for(let e=0;e<u;e+=1){let e=p(l,i,a);if(e)return e;n.viewport(s.x0,s.y0,s.x1-s.x0+1,s.y1-s.y0+1),r(c);let t=c;c=l,l=t}let e=yield*m(c,l);if(typeof e==`string`)return e;if(e===0)return c;u*=2}},ne=new Int32Array(Math.max(1,o)),re=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,ne),ie=function*(e,t,s){ne.fill(0);for(let e of t)ne[e]=1;n.bindTexture(n.TEXTURE_2D,re),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Math.max(1,o),1,n.RED_INTEGER,n.INT,ne);let c=ee[0],u=null,d=null;for(let t of ee){if(d=p(t,i,a),d)return d;n.useProgram(r.ccInit.program),l(r.ccInit,0,`uS`,e),l(r.ccInit,1,`uFlag`,re),y(r.ccInit),h()}let f=()=>n.viewport(s.x0,s.y0,s.x1-s.x0+1,s.y1-s.y0+1),g=(e,t)=>p(t,i,a)||(f(),n.useProgram(r.ccJump.program),l(r.ccJump,0,`uC`,e),y(r.ccJump),h(),null);for(;;){for(let t=0;t<6;t+=1){let[t,o]=ee.filter(e=>e!==c&&e!==u);if(d=p(t,i,a),!d){f(),n.enable(n.DEPTH_TEST),n.depthMask(!0),n.depthFunc(n.ALWAYS),n.useProgram(r.ccCopy.program),l(r.ccCopy,0,`uC`,c),h(),n.depthFunc(n.LESS);let t=r.ccHook;n.useProgram(t.program),l(t,0,`uS`,e),l(t,1,`uC`,c),y(t),n.uniform4i(t.loc(`uRoi`),s.x0,s.y0,s.x1,s.y1),n.drawArrays(n.POINTS,0,(s.x1-s.x0+1)*(s.y1-s.y0+1)),n.disable(n.DEPTH_TEST)}if(d||(d=g(t,o),d))return d;u=c,c=o}let t=yield*m(u,c);if(typeof t==`string`)return t;if(t===0)return c}},ae=function*(t,i,a){let o=a.length,s=c(n.R32I,o,1,n.RED_INTEGER,n.INT,Int32Array.from(a)),u=c(n.RGBA32F,e.nTiles,o,n.RGBA,n.FLOAT,null),d=c(n.RGBA32F,1,o,n.RGBA,n.FLOAT,null),f=p(u,e.nTiles,o);if(f||(n.useProgram(r.count.program),l(r.count,0,`uS`,t),l(r.count,1,`uC`,i),l(r.count,2,`uRows`,s),y(r.count),n.uniform1i(r.count.loc(`uTile`),e.tile),n.uniform1i(r.count.loc(`uTilesX`),e.tilesX),h(),f=p(d,1,o),f))return f;n.useProgram(e.sumAll.program),l(e.sumAll,0,`uSrc`,u),n.uniform1i(e.sumAll.loc(`uTiles`),e.nTiles),h();let m=new Float32Array(4*o);return yield Ko(n,0,0,1,o,n.RGBA,n.FLOAT,m),n.isContextLost()?e.lostReason:Float32Array.from({length:o},(e,t)=>m[4*t])};if(x.length){let s=new Int32Array(8*O),u=Js(x,(e,t)=>Ys(e.pl).some(e=>Ys(t.pl).includes(e)));for(let e=0;e<b.length;e+=1)s.set([0,0,0,0,-1,0,0,0],8*e);x.forEach(({pl:e,pi:n},r)=>{let i=e.c,a=t.sideOf(e.top,i.lower.a.x,i.lower.a.y);s.set([e.top,i.under[0][0],i.under[1][0],a,u[r],0,0,0],8*n)});let d=v(2,O,s),f=()=>{n.bindTexture(n.TEXTURE_2D,d),n.texSubImage2D(n.TEXTURE_2D,0,0,0,2,O,n.RGBA_INTEGER,n.INT,s)},m=()=>{f();let t=H(V),o=p(t,i,a);if(o)return o;let s=r.restore;return n.useProgram(s.program),l(s,0,`uS`,V),l(s,1,`uTp`,R),l(s,2,`uProp`,e.propTex),l(s,3,`uPlan`,d),h(),V=t,null},_=[...new Set(x.flatMap(({pl:e})=>Ys(e)))].filter(e=>e>=0&&e<o),S=new Map;{let t=_.length,i=c(n.R32I,t,1,n.RED_INTEGER,n.INT,Int32Array.from(_)),a=p(c(n.RGBA32I,1,t,n.RGBA_INTEGER,n.INT,null),1,t);if(a)return a;let o=r.bbox;n.useProgram(o.program),l(o,0,`uTiles`,e.tileTex),l(o,1,`uRows`,i),y(o),n.uniform1i(o.loc(`uTile`),e.tile),n.uniform1i(o.loc(`uTilesX`),e.tilesX),n.uniform1i(o.loc(`uNTiles`),e.nTiles),h();let s=new Int32Array(4*t);if(yield Ko(n,0,0,1,t,n.RGBA_INTEGER,n.INT,s),n.isContextLost())return e.lostReason;_.forEach((e,t)=>{let n=x.filter(({pl:t})=>Ys(t).includes(e)).map(({pl:e})=>e.box);s[4*t+2]>=0&&n.push({x0:s[4*t],y0:s[4*t+1],x1:s[4*t+2],y1:s[4*t+3]}),S.set(e,G(n))})}let C=e=>G(e.map(e=>S.get(e))),w=new Map;{let e=yield*ie(V,_,C(_));if(typeof e==`string`)return e;let t=yield*ae(V,e,_);if(typeof t==`string`)return t;_.forEach((e,n)=>w.set(e,t[n]))}let T=new Int32Array(Math.max(1,o)),E=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,T),D=g(),k=Math.max(...u)+1;for(let t=0;t<k;t+=1){let c=x.filter((e,n)=>u[n]===t),f=e=>{l(e,7,`uPlan`,d),n.uniform1i(e.loc(`uWave`),t)},g=1;for(let{pl:e}of c)g=Math.max(g,e.box.x1-e.box.x0+e.box.y1-e.box.y0+2);let _=V,v=yield*te(U,e=>{let t=p(e,i,a);if(t)return t;let o=r.trimA;return n.useProgram(o.program),l(o,0,`uS`,_),l(o,1,`uTp`,R),f(o),h(),null},e=>{n.useProgram(r.move.program),l(r.move,0,`uT`,e),y(r.move),h()},Math.min(g,24),G(c.map(({pl:e})=>e.box)));if(typeof v==`string`)return v;let b=H(V);if(z=p(b,i,a),z)return z;n.useProgram(r.moved.program),l(r.moved,0,`uT`,v),h();let S=[...new Set(c.map(({pl:e})=>e.top))].filter(e=>e>=0&&e<o),O=yield*ie(b,S,C(S));if(typeof O==`string`)return O;T.fill(0);for(let{pl:e}of c)e.top>=0&&e.top<o&&(T[e.top]=1);if(n.bindTexture(n.TEXTURE_2D,E),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Math.max(1,o),1,n.RED_INTEGER,n.INT,T),z=p(D,i,a),z)return z;n.clearBufferiv(n.COLOR,0,new Int32Array([0,0,0,0]));{let t=r.reach;n.useProgram(t.program),l(t,0,`uPtI`,e.ptITex),l(t,1,`uS`,b),l(t,2,`uC`,O),l(t,3,`uRole`,E),n.uniform1i(t.loc(`uPW`),e.PW),y(t),n.drawArrays(n.POINTS,0,e.P)}let k=H(V,b);if(z=p(k,i,a),z)return z;{let e=r.island;n.useProgram(e.program),l(e,0,`uS`,b),l(e,1,`uC`,O),l(e,2,`uReach`,D),l(e,3,`uTp`,R),y(e),f(e),h()}let A=[...new Set(c.flatMap(({pl:e})=>Ys(e)))].filter(e=>e>=0&&e<o),j=yield*ie(k,A,C(A));if(typeof j==`string`)return j;let M=yield*ae(k,j,A);if(typeof M==`string`)return M;let N=new Map(A.map((e,t)=>[e,M[t]]));V=k;let P=!1;for(let{pl:e,pi:t}of c){let n=Ys(e).filter(e=>e>=0&&e<o);if(n.some(e=>N.get(e)>w.get(e)))e.c.trim=`split`,s[8*t+5]=1,P=!0;else for(let e of n)w.set(e,N.get(e))}if(P){let e=m();if(e)return e}}let A=new Set(b.filter(e=>e.c.trim===`split`).map(e=>e.c.over)),j=!1;for(let{pl:e,pi:t}of x)e.c.trim===`applied`&&A.has(e.c.over)&&(e.c.trim=`split`,s[8*t+5]=1,j=!0);if(j){let e=m();if(e)return e}}let oe=g();{let e=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,o?Int32Array.from(t.rep):new Int32Array(1));if(z=p(oe,i,a),z)return z;n.useProgram(r.relabel.program),l(r.relabel,0,`uS`,V),l(r.relabel,1,`uRep`,e),h()}let se=[g(),g()],K=se[0];if(z=p(K,i,a),z)return z;n.clearBufferiv(n.COLOR,0,new Int32Array([-1,-1,-1,-1]));let ce=c(n.RGBA32F,i,a,n.RGBA,n.FLOAT,null),le=c(n.RGBA32F,1,k,n.RGBA,n.FLOAT,null);if(S.length){let e=Js(S,(e,t)=>e.c.repOver===t.c.repOver&&e.box.x0<=t.box.x1&&t.box.x0<=e.box.x1&&e.box.y0<=t.box.y1&&t.box.y0<=e.box.y1),t=new Int32Array(8*k);S.forEach((n,r)=>{t.set([n.box.x0,n.box.y0,n.box.x1,n.box.y1],8*r),t.set([I[r],n.c.repOver,n.c.repUnder,e[r]],8*r+4)});let o=v(2,k,t),u=Math.max(...e)+1;for(let t=0;t<u;t+=1){let s=1;S.forEach((n,r)=>{e[r]===t&&(s=Math.max(s,n.box.x1-n.box.x0+n.box.y1-n.box.y0+2))});let c=K,u=yield*te(U,e=>{let s=p(e,i,a);if(s)return s;let u=r.claim;return n.useProgram(u.program),l(u,0,`uL`,oe),l(u,1,`uH`,c),l(u,2,`uPoly`,L),l(u,3,`uBand`,o),n.uniform1i(u.loc(`uPolyW`),E),n.uniform1i(u.loc(`uPolyN`),C),n.uniform1i(u.loc(`uNBand`),S.length),n.uniform1i(u.loc(`uWave`),t),h(),null},e=>{let t=r.ok;n.useProgram(t.program),l(t,0,`uT`,e),l(t,1,`uL`,oe),l(t,2,`uBand`,o),y(t),h()},Math.min(s,24),G(S.filter((n,r)=>e[r]===t).map(e=>e.box)));if(typeof u==`string`)return u;let d=K===se[0]?se[1]:se[0];if(z=p(d,i,a),z)return z;n.useProgram(r.take.program),l(r.take,0,`uT`,u),l(r.take,1,`uH`,K),h(),K=d}let d=S[0].edges.left.length,f=Math.min(1024,s),m=Math.ceil(Math.max(1,S.length*d)/f);if(m>s)return`隠れた層の段の帯が多すぎる`;let g=new Float32Array(4*f*m);S.forEach((e,t)=>{if(e.edges.left.length!==d)throw Error(`帯の中心線の点の数が揃わない`);for(let n=0;n<d;n+=1){let r=t*d+n;g[4*r]=(e.edges.left[n][0]+e.edges.right[n][0])/2,g[4*r+1]=(e.edges.left[n][1]+e.edges.right[n][1])/2}});let _=c(n.RGBA32F,f,m,n.RGBA,n.FLOAT,g);if(z=p(ce,i,a),z||(n.useProgram(r.u.program),l(r.u,0,`uH`,K),l(r.u,1,`uCl`,_),n.uniform1i(r.u.loc(`uClW`),f),n.uniform1i(r.u.loc(`uClN`),d),h(),z=p(le,1,S.length),z))return z;n.useProgram(r.urange.program),l(r.urange,0,`uH`,K),l(r.urange,1,`uU`,ce),l(r.urange,2,`uBand`,o),h()}let ue=U[0];if(z=p(ue,i,a),z)return z;{let t=r.final;n.useProgram(t.program),l(t,0,`uS`,V),l(t,1,`uL`,oe),l(t,2,`uH`,K),l(t,3,`uProp`,e.propTex),l(t,4,`uU`,ce),l(t,5,`uRange`,le),h()}return f(),{tex:ue,bands:S}}var Zs=4096;function Qs(e,t,n,r){let i=Math.max(n-e,r-t)+1,a=16;for(;a>1&&i*a>16384;)a/=2;return a}function $s(e){return e.map(e=>Int32Array.from(e.r,e=>Math.round(e*e)))}var ec=(e,t)=>{let n=e.x.length;return Math.hypot(e.x[0]-t.x,e.y[0]-t.y)<=Math.hypot(e.x[n-1]-t.x,e.y[n-1]-t.y)?0:1};function tc(e,t){let{mask:n,strokes:r,junctions:i,points:a}=e,o=n.width,s=n.height,c=Number.isFinite(t.strokeTBack)&&t.strokeTBack>0?t.strokeTBack:t.strokeTBack===1/0?1/0:0,l=t.strokeCornerMinSep,u=t.strokeOverlapBend,d=[],f=[],p={verts:new Int32Array,ends:[],k0:-1,k1:-1,jx:0,jy:0,nx:0,ny:0};return i.forEach((e,t)=>{if(e.kind!==`T`)return;let n={junction:t,kind:e.over.length>0?`T`:`corner`,fallback:null},i=d.length;if(d.push(n),n.kind===`T`){if(e.over.length>1){n.fallback=`over-many`;return}let t=e.over[0],l=r[t],d=a[t],m=[...new Set(e.ending)].filter(e=>e!==t&&e>=0&&e<r.length);if(!l||!d||m.length===0){n.fallback=`section`;return}let h=l.x.length,g=Eo(l),_=0,v=1/0;for(let t=0;t<h;t+=1){let n=(l.x[t]-e.x)**2+(l.y[t]-e.y)**2;n<v&&(v=n,_=t)}let y=e=>e>=d.lo&&e<d.hi;if(!y(_)){n.fallback=`section`;return}let b=[];for(let t of m){let i=r[t],o=a[t];if(o.hi<=o.lo){n.fallback=`swallow`;return}let s=ec(i,e)===0?o.lo:o.hi-1;b.push({x:i.x[s],y:i.y[s],tx:o.tx[s],ty:o.ty[s],w:i.r[s]})}let x=e=>b.some(t=>Math.abs(-(l.x[e]-t.x)*t.ty+(l.y[e]-t.y)*t.tx)<t.w),S=e=>{let t=_;for(;x(t);){if(!y(t+e))return-1;t+=e}let n=g[t],r=c*l.r[t];for(;Math.abs(g[t]-n)<r;){if(!y(t+e))return-1;t+=e}return t},C=S(-1),w=S(1);if(C<0||w<0||C>=w){n.fallback=`section`;return}let T=e=>({x:l.x[e],y:l.y[e],tx:d.tx[e],ty:d.ty[e],w:l.r[e]}),E=T(C),D=T(w);if(Vo(E.tx*D.tx+E.ty*D.ty)>=u){n.fallback=`bend`;return}let O=Io(Fo({a:E,b:D}));for(let e of m){let t=r[e],i=!1;for(let e=0;e<t.x.length&&!i;e+=1)!Lo(O,t.x[e],t.y[e])&&Ro(O,t.x[e],t.y[e])>=1&&(i=!0);if(!i){n.fallback=`swallow`;return}}let k=Uo([O],1,o,s);if(k.x0>k.x1||k.y0>k.y1){n.fallback=`section`;return}let A=Qs(k.x0,k.y0,k.x1,k.y1),j=new Int32Array(2*O.length);O.forEach(([e,t],n)=>{j[2*n]=Math.round((e-k.x0)*A),j[2*n+1]=Math.round((t-k.y0)*A)}),f.push({...p,ci:i,kind:`T`,...k,q:A,verts:j,ends:m});return}let m=e.ending;if(m.length!==2){n.fallback=`ending-many`;return}let[h,g]=m;if(h===g||!r[h]||!r[g]){n.fallback=`sep`;return}let _=[];for(let t of m){let i=r[t],o=a[t];if(o.hi<=o.lo){n.fallback=`sep`;return}let s=ec(i,e),c=s===0?o.lo:o.hi-1,l=s===0?1:-1,u=l*o.tx[c],d=l*o.ty[c],f=Math.hypot(u,d);if(!(f>0)){n.fallback=`sep`;return}_.push([u/f,d/f])}if(!(Vo(_[0][0]*_[1][0]+_[0][1]*_[1][1])/2>=l)){n.fallback=`sep`;return}let v=_[0][0]+_[1][0],y=_[0][1]+_[1][1],b=Math.hypot(v,y);b>1e-9||(v=-_[0][1],y=_[0][0],b=1);let x=-y/b,S=v/b,C=_[0][0]*x+_[0][1]*S>=0?1:-1,w=0;for(let e of m)for(let t of r[e].r)t>w&&(w=t);let T=2*w,E={x0:Math.max(0,Math.floor(e.x-T)),y0:Math.max(0,Math.floor(e.y-T)),x1:Math.min(o-1,Math.ceil(e.x+T)),y1:Math.min(s-1,Math.ceil(e.y+T))};if(E.x0>E.x1||E.y0>E.y1){n.fallback=`sep`;return}let D=Qs(E.x0,E.y0,E.x1,E.y1);f.push({...p,ci:i,kind:`corner`,...E,q:D,k0:h,k1:g,jx:Math.round((e.x-E.x0)*D),jy:Math.round((e.y-E.y0)*D),nx:Math.round(x*C*Zs),ny:Math.round(S*C*Zs)})}),{cuts:d,raster:f}}function nc(e,t,n){let r=[],i=[],a=new Map;for(let t of e.crosses){if(t.fallback!==null||!(t.repUnder>=0)||t.repOver===t.repUnder)continue;let e=`${t.repOver},${t.repUnder}`;a.has(e)||(a.set(e,r.length),r.push(t.repOver),i.push(t.repUnder))}let o=e.width*e.height,s=new Int32Array(o).fill(-1);if(r.length>0)for(let t=0;t<o;t+=1){let n=t<e.hidden.length?e.hidden[t]:-1;if(n<0)continue;let r=a.get(`${e.label[t]},${n}`);r!==void 0&&(s[t]=r)}return{strokeOf:Int32Array.from(n),over:Int32Array.from(r),under:Int32Array.from(i),width:e.width,height:e.height,scale:t,pair:s}}function rc(e){return Number.isFinite(e)&&e>=0?e:1}function ic(e){let{center:t,start:n,count:r}=e,i=e.candidates,a=r>0?n[r]:0,o=2*e.radius,s=new Int32Array(a),c=new Int32Array(a).fill(-1),l=new Int32Array(a),u=new Int32Array(a),d=new Int32Array(a).fill(-1),f=[];for(let e=0;e<r;e+=1){let r=e<i.strokeOf.length?i.strokeOf[e]:-1;for(let a=n[e];a<n[e+1];a+=1){if(s[a]=e,r<0)continue;let n=Math.floor(t[a*3]*i.scale),o=Math.floor(t[a*3+1]*i.scale);if(!(n>=0&&o>=0&&n<i.width&&o<i.height))continue;let p=i.pair[o*i.width+n];p>=0&&p<i.over.length&&i.under[p]===r&&i.over[p]!==r&&(c[a]=p,l[a]=n,u[a]=o,d[a]=i.over[p],f.push(a))}}let p=o*o,m=o>1?o:1,h=new Map;for(let e of f){let n=`${Math.floor(t[e*3]/m)},${Math.floor(t[e*3+1]/m)}`,r=h.get(n);r||h.set(n,r=[]),r.push(e)}let g=new Int32Array(a+1),_=[],v=Array.from({length:r},()=>[]),y=new Int32Array(r).fill(-1),b=new Set;for(let e=0;e<a;e+=1)d[e]>=0&&b.add(d[e]);let x=Number.isFinite(p)&&p>=0;for(let e=0;e<r;e+=1){let r=e<i.strokeOf.length?i.strokeOf[e]:-1,a=n[e],o=n[e+1]-1;for(let n=a;n<=o;n+=1){if(g[n]=_.length,r<0||!x||!b.has(r)||n===a||n===o)continue;let i=t[n*3],c=t[n*3+1];if(!Number.isFinite(i)||!Number.isFinite(c))continue;let l=Math.floor(i/m),u=Math.floor(c/m);for(let n=u-1;n<=u+1;n+=1)for(let a=l-1;a<=l+1;a+=1){let o=h.get(`${a},${n}`);if(o)for(let n of o){if(d[n]!==r)continue;let a=s[n];if(a===e)continue;let o=i-t[n*3],l=c-t[n*3+1];o*o+l*l>p||(_.push(n),y[a]!==e&&(y[a]=e,v[e].push(a)))}}}}g[a]=_.length;let S=new Int32Array(r),C=ac(r,v),w=0;for(let e=0;e<r;e+=1)C[e]&&(w+=1);let T=new Int32Array(r),E=Array.from({length:r},()=>[]);for(let e=0;e<r;e+=1)if(!C[e])for(let t of v[e])C[t]||(T[e]+=1,E[t].push(e));let D=[];for(let e=0;e<r;e+=1)!C[e]&&T[e]===0&&D.push(e);let O=0;for(let e=0;e<D.length;e+=1){let t=D[e];for(let e of E[t])S[t]+1>S[e]&&(S[e]=S[t]+1),--T[e],T[e]===0&&D.push(e);S[t]>O&&(O=S[t])}for(let e=0;e<r;e+=1)C[e]&&(S[e]=-1);let k=new Int32Array(a+1),A=[];for(let e=0;e<a;e+=1)if(k[e]=A.length,!C[s[e]])for(let t=g[e];t<g[e+1];t+=1){let e=_[t];C[s[e]]||A.push(e)}return k[a]=A.length,{P:a,q:rc(e.press),twoR:o,stitchOf:s,candPair:c,candPx:l,candPy:u,nbrStart:k,nbr:Int32Array.from(A),layer:S,undetermined:w,maxLayer:O}}function ac(e,t){let n=new Int32Array(e).fill(-1),r=new Int32Array(e),i=new Uint8Array(e),a=new Uint8Array(e),o=[],s=0;for(let c=0;c<e;c+=1){if(n[c]>=0)continue;let e=[[c,0]];for(n[c]=r[c]=s++,o.push(c),i[c]=1;e.length>0;){let c=e[e.length-1],l=c[0];if(c[1]<t[l].length){let a=t[l][c[1]];c[1]+=1,n[a]<0?(n[a]=r[a]=s++,o.push(a),i[a]=1,e.push([a,0])):i[a]&&n[a]<r[l]&&(r[l]=n[a])}else{if(e.pop(),e.length>0){let t=e[e.length-1][0];r[l]<r[t]&&(r[t]=r[l])}if(r[l]===n[l]){let e=[],t;do t=o.pop(),i[t]=0,e.push(t);while(t!==l);if(e.length>1)for(let t of e)a[t]=1}}}}return a}function oc(e,t){let n=Math.ceil(e*t)+1;return Number.isFinite(n)&&n>0?Math.min(n,4096):1}var sc=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
`,cc=`
uniform highp sampler2D uPts;
uniform highp sampler2D uInfo;
vec4 infoOf(int row) { return texelFetch(uInfo, ivec2(row, 0), 0); }
vec4 ptOf(int i, int row) { return texelFetch(uPts, ivec2(i, row), 0); }
`,lc=`${sc}${cc}${`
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
}`,uc=`${sc}${cc}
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
}`,dc=`${sc}${cc}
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
}`,fc=`${sc}${cc}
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
}`,pc=`
uniform int uTW;
uniform int uBase;
uniform int uTotal;
int linearIndex() {
  ivec2 q = ivec2(gl_FragCoord.xy);
  return uBase + q.y * uTW + q.x;
}
vec4 linAt(highp sampler2D t, int w, int k) { return texelFetch(t, ivec2(k % w, k / w), 0); }
`,mc=`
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
`,hc=`${sc}${pc}${mc}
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
}`,gc=`${sc}${pc}${mc}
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
}`,_c=[lc,uc,dc,fc,`${sc}${pc}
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
}`,hc,gc];function vc(e,t){let n=_c.map(e=>t(e)),r=e.createFramebuffer();if(n.some(e=>e===null)||!r){for(let t of n)t&&e.deleteProgram(t.program);return r&&e.deleteFramebuffer(r),null}let[i,a,o,s,c,l,u]=n;return{near:i,sum:a,search:o,smooth:s,seg:c,cover:l,dup:u,framebuffer:r}}var yc=64,bc=1024,xc=1024,Sc=1<<28,Cc=-1e6,wc=e=>Number.isFinite(e)?e:Cc,Tc=15,Ec=1024,Dc=2**-24,Oc=(e,t,n)=>{let r=Math.max(0,e-1),i=Math.max(0,t-1);return n?r>=2?(r-2)*(r-1)/2:0:r*i};function kc(e,t,n){let r={quality:{queries:0,cpu:0},dup:{queries:0,cpu:0},intersect:{segPairs:0,cpu:0}},i=e.getParameter(e.MAX_TEXTURE_SIZE),a=[],o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=null,h=null,g=null,_=1,v=1,y=1,b=new Float32Array,x=(t,n,r,a,o,s,c)=>{if(n<=0||r<=0||n>i||r>i)throw Error(`当てはめの texture が MAX_TEXTURE_SIZE(${i})を越える(${n}×${r})`);let l=e.createTexture();if(!l)throw Error(`当てはめの texture が作れない`);return c.push(l),e.activeTexture(e.TEXTURE0+Tc),e.bindTexture(e.TEXTURE_2D,l),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t,n,r,0,a,o,s),ms(l,t),l},S=(t,n,r,i)=>x(e.RGBA32F,t,n,e.RGBA,e.FLOAT,r,i),C=()=>{if(e.isContextLost())throw Error(`当てはめの WebGL の context を失った`)},w=(n,r,i)=>{e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0);let a=gs(e,n);if(a!==e.FRAMEBUFFER_COMPLETE)throw Error(`当てはめの framebuffer が COMPLETE でない(0x${a.toString(16)})`);e.viewport(0,0,r,i)},T=(t,n,r,i)=>{e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,i),e.uniform1i(t.loc(r),n)},E=()=>{e.bindVertexArray(n),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.drawArrays(e.TRIANGLES,0,3)},D=function*(t,n){let r=new Float32Array(t*n*4);yield Ko(e,0,0,t,n,e.RGBA,e.FLOAT,r),C();let i=yield Jo(e);if(i!==e.NO_ERROR)throw Error(`当てはめの WebGL の誤り(0x${i.toString(16)})`);return r},O=(e,t,n,r)=>{let i=1;for(let t of e)i=Math.max(i,t.length);let a=Math.max(1,e.length),o=new Float32Array(4*i*a);e.forEach((e,n)=>{let r=t?t[n]:null;for(let t=0;t<e.length;t+=1){let a=4*(n*i+t);o[a]=wc(e[t][0]),o[a+1]=wc(e[t][1]),r&&(o[a+2]=Number.isFinite(r[t][0])?r[t][0]:0,o[a+3]=Number.isFinite(r[t][1])?r[t][1]:0)}});let s=new Float32Array(4*a);return e.forEach((e,t)=>s.set(n(t),4*t)),{pts:S(i,a,o,r),inf:S(a,1,s,r),pw:i}},k=(t,n,r,i)=>{let a=Math.min(n,u+d);T(t,2,`uSk`,h),T(t,3,`uCell`,g),e.uniform1i(t.loc(`uSkW`),_),e.uniform2i(t.loc(`uGrid`),v,y),e.uniform2i(t.loc(`uCellO`),f,p),e.uniform1f(t.loc(`uMaxD`),a),e.uniform1i(t.loc(`uR`),Math.ceil(a/8)),e.uniform1i(t.loc(`uUseTan`),+!!r),e.uniform1f(t.loc(`uTanCos`),r?i:0)},A=(n,r,i,a,o,s,c,l)=>{let u=S(i,a,null,l);return w(u,i,a),e.useProgram(t.near.program),T(t.near,0,`uPts`,n),T(t.near,1,`uInfo`,r),k(t.near,o,s,c),E(),u},j=function*(t,n,r,i){let a=new Float32Array(4*n);if(n<=0)return a;let o=Math.min(xc,Math.ceil(n/bc)),s=S(bc,o,null,r),c=bc*o;for(let r=0;r<n;r+=c){w(s,bc,o),e.useProgram(t.program),i(),e.uniform1i(t.loc(`uTW`),bc),e.uniform1i(t.loc(`uTotal`),n),e.uniform1i(t.loc(`uBase`),r),E();let l=yield*D(bc,o),u=Math.min(c,n-r);a.set(l.subarray(0,4*u),4*r)}return a},M=(e,t,n)=>{let r=Math.max(1,Math.min(Ec,t)),i=Math.max(1,Math.ceil(t/r)),a=new Float32Array(4*r*i);return a.set(e.subarray(0,4*t)),S(r,i,a,n)},N=e=>Math.max(1,Math.min(Ec,e)),P=(t,n,r,a,o,s,c)=>{let l=0,u=0;for(let e=0;e<r;e+=1)l=Math.max(l,n[4*e]),u=Math.max(u,n[4*e+1]);let d=Math.max(1,a),f=Math.min(i,2048);for(;Math.floor(l/d)+1>f||Math.floor(u/d)+1>f;)d*=2;let p=Math.floor(l/d)+1,m=Math.floor(u/d)+1,h=new Int32Array(r),g=new Int32Array(p*m);for(let e=0;e<r;e+=1){let t=Math.min(p-1,Math.max(0,Math.floor(n[4*e]/d))),r=Math.min(m-1,Math.max(0,Math.floor(n[4*e+1]/d)));h[e]=r*p+t,g[h[e]]+=1}let _=new Int32Array(2*p*m),v=0;for(let e=0;e<g.length;e+=1)_[2*e]=v,_[2*e+1]=g[e],v+=g[e];let y=new Int32Array(p*m),b=new Float32Array(4*Math.max(1,r));for(let e=0;e<r;e+=1){let t=h[e];b.set(n.subarray(4*e,4*e+4),4*(_[2*t]+y[t])),y[t]+=1}T(t,o,`uGP`,M(b,Math.max(1,r),c)),T(t,s,`uGC`,x(e.RG32I,p,m,e.RG_INTEGER,e.INT,_,c)),e.uniform1i(t.loc(`uGPW`),N(Math.max(1,r))),e.uniform2i(t.loc(`uGN`),p,m),e.uniform1f(t.loc(`uGCell`),d)},F=function*(t){let n=[];try{return yield*t(n)}finally{if(!e.isContextLost())for(let t of n)e.deleteTexture(t)}},I={*begin(t,n,r,i,w){C(),o=t,s=n,c=w?w.ox:0,l=w?w.oy:0,u=w?w.width:t,d=w?w.height:n,f=Math.floor(c/8),p=Math.floor(l/8),e.pixelStorei(e.UNPACK_ALIGNMENT,1),b=i.slice(),m=x(e.R32F,o,s,e.RED,e.FLOAT,r,a),v=Math.ceil(o/8)+1,y=Math.ceil(s/8)+1;let T=i.length>>2,E=e=>{let t=Math.floor(i[4*e]/8)-f,n=Math.floor(i[4*e+1]/8)-p;return t>=0&&n>=0&&t<v&&n<y?n*v+t:-1},D=new Int32Array(v*y),O=new Int32Array(T);for(let e=0;e<T;e+=1)O[e]=E(e),O[e]>=0&&(D[O[e]]+=1);let k=new Int32Array(2*v*y),A=0;for(let e=0;e<D.length;e+=1)k[2*e]=A,k[2*e+1]=D[e],A+=D[e];_=Math.max(1,Math.min(1024,A));let j=Math.max(1,Math.ceil(A/_)),M=new Float32Array(4*_*j),N=new Int32Array(v*y);for(let e=0;e<T;e+=1){let t=O[e];if(t<0)continue;let n=k[2*t]+N[t];N[t]+=1,M.set(i.subarray(4*e,4*e+4),4*n)}h=S(_,j,M,a),g=x(e.RG32I,v,y,e.RG_INTEGER,e.INT,k,a)},*icpSums(n,r,i,a,o){let s=new Float64Array(12*n.length);return!n.length||!(i>0)?s:yield*F(function*(c){let l=r!==null&&!Number.isNaN(a),{pts:u,inf:d,pw:f}=O(n,r,e=>[n[e].length,o[e][0],o[e][1],0],c),p=A(u,d,f,n.length,i,l,a,c),m=Math.ceil(f/yc),h=3*m,g=S(h,n.length,null,c);w(g,h,n.length),e.useProgram(t.sum.program),T(t.sum,0,`uPts`,u),T(t.sum,1,`uInfo`,d),T(t.sum,2,`uNear`,p),e.uniform1i(t.sum.loc(`uChunk`),yc),E();let _=yield*D(h,n.length);for(let e=0;e<n.length;e+=1)for(let t=0;t<m;t+=1)for(let n=0;n<3;n+=1){let r=4*(e*h+t*3+n);for(let t=0;t<4;t+=1)s[12*e+4*n+t]+=_[r+t]}return s})},*search(n,r,i,a,u,d){let f=Math.floor(2*i/a)+1,p=1+f*f,h=n.length*p,g=new Float64Array(h);if(!n.length)return g;if(!(h<=Sc))throw Error(`探索の候補が多すぎる(${n.length} 画 × ${p})`);return yield*F(function*(_){let{pts:v,inf:y}=O(n,r,e=>[n[e].length,0,0,0],_),b=Math.min(xc,Math.ceil(h/bc)),x=S(bc,b,null,_),C=bc*b;for(let n=0;n<h;n+=C){w(x,bc,b),e.useProgram(t.search.program),T(t.search,0,`uPts`,v),T(t.search,1,`uInfo`,y),T(t.search,2,`uG`,m),e.uniform2i(t.search.loc(`uSize`),o,s),e.uniform2i(t.search.loc(`uOrigin`),c,l),e.uniform1i(t.search.loc(`uTW`),bc),e.uniform1i(t.search.loc(`uTotal`),h),e.uniform1i(t.search.loc(`uNC`),p),e.uniform1i(t.search.loc(`uSide`),f),e.uniform1i(t.search.loc(`uRad`),i),e.uniform1i(t.search.loc(`uStep`),a),e.uniform1f(t.search.loc(`uH`),u),e.uniform1f(t.search.loc(`uRmed`),d),e.uniform1i(t.search.loc(`uBase`),n),E();let r=yield*D(bc,b),_=Math.min(C,h-n);for(let e=0;e<_;e+=1)g[n+e]=r[4*e]}return g})},*snap(n,r,i,a,o){return!n.length||!(i>0)?{rows:n.map(e=>e.map(e=>[e[0],e[1]])),moved:0}:yield*F(function*(s){let c=!Number.isNaN(a),{pts:l,inf:u,pw:d}=O(n,r,e=>[n[e].length,0,0,o[e]],s),f=A(l,u,d,n.length,i,c,a,s),p=S(d,n.length,null,s);w(p,d,n.length),e.useProgram(t.smooth.program),T(t.smooth,0,`uPts`,l),T(t.smooth,1,`uInfo`,u),T(t.smooth,2,`uNear`,f),E();let m=yield*D(d,n.length),h=0;return{rows:n.map((e,t)=>e.map((e,n)=>{let r=4*(t*d+n);return m[r+2]>h&&(h=m[r+2]),[m[r],m[r+1]]})),moved:h}})},*quality(n,i,a,u,d){return C(),yield*F(function*(f){let p=[],m=6*a,h=n.length,g=null,_=1;if(h&&m>0){let e=O(n,null,e=>[n[e].length,0,0,0],f);_=e.pw,A(e.pts,e.inf,e.pw,h,m,!1,0,f),g=yield*D(e.pw,h)}n.forEach((e,t)=>{e.forEach((e,n)=>{let r=4*(t*_+n);p.push(g&&g[r+2]>.5?Math.hypot(g[r]-e[0],g[r+1]-e[1])/a:6)})});let v=[],y=[],x=[];n.forEach((e,t)=>{e.forEach((e,n)=>{Number.isFinite(e[0])&&Number.isFinite(e[1])&&(v.push(e[0]),y.push(e[1]),x.push(i[t][n]*fe+1))})});let S=v.length,[C,w,E,k]=d,F=(e,t)=>e>=C&&e<=E+1&&t>=w&&t<=k+1,I=[],L=[],R=0;for(let e=w;e<=k;e+=1)for(let t=C;t<=E;t+=1){let n=t-c,r=e-l;n<0||r<0||n>=o||r>=s||!u[r*o+n]||(R+=1,I.push(t+.5),L.push(e+.5))}let z=I.length,B=0;for(let e=0;e<b.length>>2;e+=1){let t=b[4*e],n=b[4*e+1];F(t,n)&&(B+=1,I.push(t),L.push(n))}let H=I.length;r.quality.queries+=H;let U=0,ee=0;if(S===0)ee=B;else if(H>0){let n=1/0,i=1/0,o=1;for(let e=0;e<S;e+=1)n=Math.min(n,v[e]),i=Math.min(i,y[e]),x[e]>o&&(o=x[e]);let s=1,c=new Float32Array(4*S);for(let e=0;e<S;e+=1)c[4*e]=v[e]-n,c[4*e+1]=y[e]-i,c[4*e+2]=Number.isFinite(x[e])?x[e]*x[e]:-1,s=Math.max(s,c[4*e],c[4*e+1]);let l=new Float32Array(4*H);for(let e=0;e<H;e+=1)l[4*e]=I[e]-n,l[4*e+1]=L[e]-i,l[4*e+2]=e<z?0:1,s=Math.max(s,Math.abs(l[4*e]),Math.abs(l[4*e+1]));let u=Math.max(o,a),d=8*(4*s*Dc*(u+1)+4*Dc*(u*u+1))+1e-9,p=yield*j(t.cover,H,f,()=>{P(t.cover,c,S,Math.max(8,o/2),1,2,f),T(t.cover,0,`uQ`,M(l,H,f)),e.uniform1i(t.cover.loc(`uQW`),N(H)),e.uniform1f(t.cover.loc(`uR0`),o+1),e.uniform1f(t.cover.loc(`uR1`),a+1),e.uniform1f(t.cover.loc(`uW1`),a*a),e.uniform1f(t.cover.loc(`uStop`),-d)}),m=(e,t,n)=>{for(let r=0;r<S;r+=1){let i=n?a:x[r];if((v[r]-e)**2+(y[r]-t)**2<=i*i)return!0}return!1};for(let e=0;e<H;e+=1){let t=p[4*e],n=e>=z,i;t<-d?i=!0:t>d?i=!1:(r.quality.cpu+=1,i=m(I[e],L[e],n)),n?i||(ee+=1):i&&(U+=1)}}return V(p,U,R,ee,B)})},*intersect(n,a,o,s){let c=o.map(()=>[]);if(!o.length)return c;C();for(let[e,t]of o)r.intersect.segPairs+=Oc(n[e].length,n[t].length,e===t);let l=n.map((e,t)=>{let n=a[t];if(e.length>i||!n||n.length<e.length)return!1;for(let t=0;t<e.length;t+=1)if(!Number.isFinite(e[t][0])||!Number.isFinite(e[t][1])||!Number.isFinite(n[t]))return!1;return!0}),u=!(s<1/0),d=[];if(o.forEach(([e,t],i)=>{let o=e===t;o&&u||(!l[e]||!l[t]?(r.intersect.cpu+=Oc(n[e].length,n[t].length,o),c[i]=U(n[e],a[e],n[t],a[t],o,s)):n[e].length>=2&&n[t].length>=2&&d.push(i))}),!d.length)return c;if(n.length>i)throw Error(`交わりの折れ線が多すぎる(${n.length})`);return yield*F(function*(i){let u=1/0,f=1/0,p=2,m=0;n.forEach((e,t)=>{if(l[t]){p=Math.max(p,e.length);for(let n=0;n<e.length;n+=1)u=Math.min(u,e[n][0]),f=Math.min(f,e[n][1]),m=Math.max(m,Math.abs(a[t][n]))}}),Number.isFinite(u)||(u=0),Number.isFinite(f)||(f=0);let h=n.length,g=new Float32Array(4*p*h),_=new Float32Array(4*h*2),v=1;n.forEach((e,t)=>{if(!l[t])return;let n=1/0,r=1/0,i=-1/0,o=-1/0;for(let s=0;s<e.length;s+=1){let c=4*(t*p+s);g[c]=e[s][0]-u,g[c+1]=e[s][1]-f,g[c+2]=a[t][s],n=Math.min(n,g[c]),r=Math.min(r,g[c+1]),i=Math.max(i,g[c]),o=Math.max(o,g[c+1])}v=Math.max(v,i,o),_.set([n,r,i,o],4*t),_[4*(h+t)]=e.length});let y=16*v*Dc+1e-6;for(let e=0;e<h;e+=1)_[4*e]-=y,_[4*e+1]-=y,_[4*e+2]+=y,_[4*e+3]+=y;let b=d.length,C=N(b),w=Math.max(1,Math.ceil(b/C)),E=new Int32Array(4*C*w),D=[],O=0;if(d.forEach((e,t)=>{let[r,i]=o[e];E[4*t]=r,E[4*t+1]=i,E[4*t+2]=O,D.push(O),O+=n[r].length-1}),!(O<2**31))throw Error(`交わりの線分が多すぎる(${O})`);let k=s===-1/0?-1e30:s-((m+Math.abs(s))*2**-18+1e-6),A=yield*j(t.seg,O,i,()=>{T(t.seg,0,`uPl`,S(p,h,g,i)),T(t.seg,1,`uPI`,S(h,2,_,i)),T(t.seg,2,`uPr`,x(e.RGBA32I,C,w,e.RGBA_INTEGER,e.INT,E,i)),e.uniform1i(t.seg.loc(`uPrW`),C),e.uniform1i(t.seg.loc(`uPrN`),b),e.uniform1f(t.seg.loc(`uGapLo`),k),e.uniform1f(t.seg.loc(`uEps`),4*v*Dc+1e-12),e.uniform1f(t.seg.loc(`uM`),y)});return d.forEach((e,t)=>{let[i,l]=o[e],u=i===l,d=n[i],f=n[l],p=[];for(let e=0;e+1<d.length;e+=1){let n=D[t]+e;if(!(A[4*n]>0))continue;let o=Math.max(u?e+2:0,A[4*n+1]),c=Math.min(f.length-2,A[4*n+2]);for(let t=o;t<=c;t+=1){r.intersect.cpu+=1;let n=q(d,a[i],f,a[l],e,t,u,s);n&&p.push(n)}}c[e]=p}),c})},*dup(n,i,a,o){C();let s=[],c=[],l=[];n.forEach((e,t)=>{for(let n of e)Number.isFinite(n[0])&&Number.isFinite(n[1])&&(s.push(n[0]),c.push(n[1]),l.push(i[t]))});let u=s.length;return r.dup.queries+=u,u?yield*F(function*(d){let f=1/0,p=1/0;for(let e=0;e<u;e+=1)f=Math.min(f,s[e]),p=Math.min(p,c[e]);let m=1,h=new Float32Array(4*u);for(let e=0;e<u;e+=1)h[4*e]=s[e]-f,h[4*e+1]=c[e]-p,h[4*e+2]=l[e],m=Math.max(m,h[4*e],h[4*e+1]);let g=a.filter(e=>Number.isFinite(e[0])&&Number.isFinite(e[1])),_=new Float32Array(4*Math.max(1,g.length));g.forEach((e,t)=>{_[4*t]=e[0]-f,_[4*t+1]=e[1]-p,m=Math.max(m,Math.abs(_[4*t]),Math.abs(_[4*t+1]))});let v=.5*o,y=v**2,b=2*o,x=b*b,S=8*(4*m*Dc*(b+1)+4*Dc*(x+1))+1e-9,C=yield*j(t.dup,u,d,()=>{P(t.dup,h,u,8,1,2,d),T(t.dup,0,`uQ`,M(h,u,d)),T(t.dup,3,`uJ`,M(_,Math.max(1,g.length),d)),e.uniform1i(t.dup.loc(`uQW`),N(u)),e.uniform1f(t.dup.loc(`uR`),Number.isFinite(v)?Math.max(0,v)+1:0),e.uniform1i(t.dup.loc(`uJW`),N(Math.max(1,g.length))),e.uniform1i(t.dup.loc(`uJN`),g.length)}),w=(e,t)=>a.some(n=>Math.hypot(n[0]-e,n[1]-t)<2*o),E=(e,t,r)=>{for(let a=0;a<n.length;a+=1)if(i[a]!==r){for(let r of n[a])if((r[0]-e)**2+(r[1]-t)**2<y)return!0}return!1},D=0;for(let e=0;e<u;e+=1){let t=C[4*e+1],n=!1,i;t<x-S?i=!0:t>x+S?i=!1:(n=!0,i=w(s[e],c[e]));let a=!1;if(!i){let t=C[4*e];t<y-S?a=!0:t>y+S?a=!1:(n=!0,a=E(s[e],c[e],l[e]))}n&&(r.dup.cpu+=1),a&&(D+=1)}return D}):0}};return{kernels:G(I,$o),steps:I,dispose:()=>{if(!e.isContextLost()){e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindVertexArray(null);for(let t of a)e.deleteTexture(t)}a.length=0},work:()=>({quality:{...r.quality},dup:{...r.dup},intersect:{...r.intersect}})}}function Ac(e,t,n,r,i){let a=new Uint8Array(n.length),o=[];if(!(r>0))return{runs:o,remove:a};let s=e.width,c=e.height,l=e.scale,u=r*l,d=(t,n)=>t>=0&&n>=0&&t<s&&n<c&&e.data[n*s+t]===1,f=Nc(s,c),p=(e,t,n)=>{let r=i[t*s+e];return r>=0?r:Number.isFinite(n)?2*n-1:1/0},m=(e,t,n,r)=>{let i=Math.floor(r),a=r*r;for(let r=-i;r<=i;r+=1){let o=n+r;if(!(o<0||o>=c))for(let n=-i;n<=i;n+=1){let i=t+n;i<0||i>=s||n*n+r*r>a||(e[o*s+i]=1)}}},h=new Uint8Array(s*c),g=(e,t)=>d(Math.floor(e*l),Math.floor(t*l)),_=(e,t,n,r)=>{let i=Math.hypot(n-e,r-t)*l,a=Math.max(1,Math.ceil(i/.25));for(let i=1;i<a;i+=1){let o=i/a;if(!g(e+(n-e)*o,t+(r-t)*o))return!1}return!0};if(t.forEach((e,t)=>{let n=e.x.length,r=t=>((e.x[t]|0)+.5)/l,i=t=>((e.y[t]|0)+.5)/l,a=new Uint8Array(n);for(let t=0;t<n;t+=1){let n=e.x[t]|0,r=e.y[t]|0;a[t]=d(n,r)&&p(n,r,e.r[t])<u?1:0}let s=(e,t)=>{let n=r(e),a=i(e),o=r(t),s=i(t),c=o-n,u=s-a,d=Math.hypot(c,u);if(!(d>0))return!1;let f=.5/l;for(let o=e+1;o<t;o+=1)if(Math.abs((r(o)-n)*u-(i(o)-a)*c)/d>f)return!1;return _(n,a,o,s)},c=t=>{if(n<2)return null;let r=t===0?0:n-1,i=t===0?Math.min(n-1,3):Math.max(0,n-1-3),a=(e.x[r]|0)+.5,o=(e.y[r]|0)+.5,s=a-((e.x[i]|0)+.5),c=o-((e.y[i]|0)+.5),m=Math.hypot(s,c);if(!(m>0)||!d(e.x[r]|0,e.y[r]|0))return null;let h=s/m,g=c/m,_=0;for(;_<f;){let e=(_+1)*Mc,t=Math.floor(a+h*e),n=Math.floor(o+g*e);if(!d(t,n))break;if(!(p(t,n,NaN)<u))return null;_+=1}let v=_*Mc;if(v<.5)return null;let y={x:a/l,y:o/l},b={x:(a+h*v)/l,y:(o+g*v)/l};return t===0?{a:b,b:y}:{a:y,b}},g=[c(0),c(1)],v=[!1,!1],y=0;for(;y<n;){if(!a[y]){y+=1;continue}let c=y;for(;c+1<n&&a[c+1];)c+=1;for(let t=y;t<=c;t+=1){let n=e.r[t];m(h,e.x[t]|0,e.y[t]|0,(Number.isFinite(n)?n:0)+1)}let l=[];y===0&&g[0]&&(l.push(g[0]),v[0]=!0);let u=y;for(;u<c;){let e=u+1;for(;e+1<=c&&s(u,e+1);)e+=1;(r(u)!==r(e)||i(u)!==i(e))&&l.push({a:{x:r(u),y:i(u)},b:{x:r(e),y:i(e)}}),u=e}c===n-1&&g[1]&&(l.push(g[1]),v[1]=!0),l.length>0&&o.push({stroke:t,stitches:l}),y=c+1}for(let e of[0,1]){let n=g[e];n&&!v[e]&&o.push({stroke:t,stitches:[n]})}}),o.length>0)for(let e=0;e<n.length;e+=1){let{a:t,b:i}=n[e];if(!(Math.hypot(i.x-t.x,i.y-t.y)<r))continue;let o=Math.floor((t.x+i.x)/2*l),u=Math.floor((t.y+i.y)/2*l);o<0||u<0||o>=s||u>=c||h[u*s+o]&&(a[e]=1)}return{runs:o,remove:a}}function jc(e,t){if(t.runs.length===0&&!t.remove.some(e=>e===1))return e;let n=e.stitches.length,r=new Int32Array(n).fill(-1),i=[],a=[];for(let o=0;o<n;o+=1)t.remove[o]||(r[o]=i.length,i.push(e.stitches[o]),e.strokeOf&&a.push(e.strokeOf[o]));let o=[],s=[0];for(let t=0;t+1<e.starts.length;t+=1){for(let n=e.starts[t];n<e.starts[t+1];n+=1){let t=r[e.order[n]];t>=0&&o.push(t)}o.length>s[s.length-1]&&s.push(o.length)}for(let n of t.runs){for(let t of n.stitches)o.push(i.length),i.push({a:{...t.a},b:{...t.b}}),e.strokeOf&&a.push(n.stroke);s.push(o.length)}return{stitches:i,order:Int32Array.from(o),starts:Int32Array.from(s),...e.strokeOf?{strokeOf:Int32Array.from(a)}:{}}}var Mc=.25,Nc=(e,t)=>Math.ceil((e+t)/Mc)+1,Pc=256/Mc;function Fc(e,t){let n=e.width*e.height,r=new Int32Array(2*n);for(let i=0;i<n;i+=1){if(e.data[i]===0)continue;let n=Number.isFinite(t[2*i])?t[2*i]:0,a=Number.isFinite(t[2*i+1])?t[2*i+1]:0,o=Math.hypot(n,a);o>0&&Number.isFinite(o)&&(r[2*i]=Math.round(n/o*256),r[2*i+1]=Math.round(a/o*256))}return r}function Ic(e,t){let n=e.width,r=e.height,i=Fc(e,t),a=new Float32Array(n*r).fill(-1),o=Nc(n,r),s=e=>e<0?-1:Math.floor(e/Pc),c=(t,i)=>t>=0&&i>=0&&t<n&&i<r&&e.data[i*n+t]!==0;for(let t=0;t<r;t+=1)for(let r=0;r<n;r+=1){let l=t*n+r,u=i[2*l],d=i[2*l+1];if(e.data[l]===0||u===0&&d===0)continue;let f=Pc*r+Pc/2,p=Pc*t+Pc/2,m=0;for(let e of[1,-1]){let t=0;for(;t<o&&c(s(f+e*u*(t+1)),s(p+e*d*(t+1)));)t+=1;m+=t*Mc+Mc/2}a[l]=m}return a}var Lc=16384,Rc=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,zc=[`#version 300 es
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
}`],Q=null;function Bc(){return typeof document<`u`?document.createElement(`canvas`):typeof OffscreenCanvas<`u`?new OffscreenCanvas(1,1):null}var Vc=(e,t)=>`${e}\u0000${t}`;function Hc(e,t,n){let r=Vc(t,n),i=e.gl,a=je(i)?Uc(e,t,n):Oe(i,t,n,e=>i.linkProgram(e)),o=e.started.get(r);return o?o.push(a):e.started.set(r,[a]),a}function Uc(e,t,n){let r=e.gl,i=e.stepVs.get(t);if(!i){let n=r.createShader(r.VERTEX_SHADER);if(!n)return null;r.shaderSource(n,t),r.compileShader(n),e.stepVs.set(t,n),i=n}let a=r.createShader(r.FRAGMENT_SHADER);if(!a)return null;r.shaderSource(a,n),r.compileShader(a);let o=r.createProgram();return o?(r.attachShader(o,i),r.attachShader(o,a),r.linkProgram(o),{program:o,shaders:[a]}):(r.deleteShader(a),null)}function Wc(e,t,n){let r=e.gl,i=Vc(t,n),a=e.started.get(i),o;if(a&&a.length>0){let t=a.shift();if(a.length===0&&e.started.delete(i),!t)return null;o=De(r,t).program}else a&&e.started.delete(i),o=e.sharedVs?qc(e,e.sharedVs,t,n):Gc(r,Oe(r,t,n,e=>r.linkProgram(e)));if(!o)return null;let s=new Map;return{program:o,loc:e=>(s.has(e)||s.set(e,r.getUniformLocation(o,e)),s.get(e)??null)}}function Gc(e,t){return t?De(e,t).program:null}function Kc(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function qc(e,t,n,r){let i=e.gl,a=t.get(n);if(a===void 0&&(a=Kc(i,i.VERTEX_SHADER,n),t.set(n,a)),!a)return null;let o=Kc(i,i.FRAGMENT_SHADER,r);if(!o)return null;let s=i.createProgram();return s?(i.attachShader(s,a),i.attachShader(s,o),i.linkProgram(s),i.deleteShader(o),i.getProgramParameter(s,i.LINK_STATUS)?s:(i.deleteProgram(s),null)):(i.deleteShader(o),null)}function Jc(e,t){if(e.sharedVs)return t();let n=new Map;e.sharedVs=n;try{return t()}finally{e.sharedVs=null;for(let t of n.values())t&&e.gl.deleteShader(t)}}function Yc(e){e.getExtension(`WEBGL_lose_context`)?.loseContext()}function Xc(){let e=Bc();if(!e)return`canvas が作れない`;let t=e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1});if(!t)return`WebGL2 の context が作れない`;if(!t.getExtension(`EXT_color_buffer_float`))return Yc(t),`EXT_color_buffer_float が無い`;let n=t.createFramebuffer(),r=t.createVertexArray();if(!n||!r)return Yc(t),`向きの場の shader が作れない`;let i={gl:t,lost:!1,flow:null,framebuffer:n,vao:r,skel:null,stroke:null,stack:null,fit:null,across:null,started:new Map,startedGroups:new Map,sharedVs:null,stepVs:new Map};return e.addEventListener(`webglcontextlost`,()=>{i.lost=!0,Q===i&&(Q=null)}),i}function Zc(e){let t=zc.map(t=>Wc(e,Rc,t));if(t.some(e=>e===null)){for(let n of t)n&&e.gl.deleteProgram(n.program);return null}let[n,r,i,a,o]=t;return{seed:n,jfa:r,angle:i,blurH:a,blurV:o}}function $(e,t,n,r,i,a,o){let s=e.createTexture();return s?(e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t,n,r,0,i,a,o),ms(s,t),s):null}function Qc(e,t){let n=e=>e.map(e=>[Rc,e]);switch(t){case`flow`:return e.flow?[]:n(zc);case`skeleton`:return e.skel?[]:n(fl);case`stroke`:return e.stroke?[]:[...n(Ul),[Sl,Cl]];case`hidden`:return e.stroke&&e.stroke.hidden!==void 0?[]:Ks.map(([,e,t])=>[e??Rc,t]);case`stack`:return e.stack?[]:n(Ql);case`fit`:return e.fit?[]:n(_c);case`across`:return e.across?[]:n([cu])}}function $c(){return new Promise(e=>{let t=globalThis.requestAnimationFrame,n=typeof document>`u`||document.visibilityState!==`hidden`;typeof t==`function`&&n?t.call(globalThis,()=>e()):setTimeout(e,16)})}async function el(e){let t;try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=Xc();if(typeof e==`string`)return;Q=e}if(t=Q,ke(t.gl),!Be(t.gl))return}catch{return}let n=[];try{let r=!1;for(let i of e){let e=t.startedGroups.get(i);if(!e){e=[];for(let[n,a]of Qc(t,i)){let i=Hc(t,n,a);i&&e.push(i),r=!0}t.startedGroups.set(i,e)}n.push(...e)}if(n.length===0)return;r&&t.gl.flush()}catch{return}for(;;){if(t.lost||t.gl.isContextLost())return;let e=new Set;for(let n of t.started.values())for(let t of n)e.add(t);if(n.every(n=>!e.has(n)||Te(t.gl,n)))return;await $c()}}function tl(e,t,n){return fs(()=>ls(nl(e,t),n),n)}function*nl(e,t){let{width:n,height:r}=e;if(n<=0||r<=0)return{ok:!0,field:{width:n,height:r,scale:e.scale,dir:new Float32Array,coherence:new Float32Array}};if(n>Lc||r>Lc)return{ok:!1,reason:`mask が大きすぎる(${n}×${r})`};try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=Xc();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let n=Q;if(!n.flow&&(n.flow=Jc(n,()=>Zc(n)),!n.flow))return{ok:!1,reason:`向きの場の shader が作れない`};let r=yield*rl(n,n.flow,e,t);return n.gl.isContextLost()?(n.lost=!0,Q===n&&(Q=null),{ok:!1,reason:`向きの場の WebGL の context を失った`}):r}catch(e){return{ok:!1,reason:`向きの場の計算に失敗した: ${String(e)}`}}}function*rl(e,t,n,r){let{gl:i}=e,{width:a,height:o}=n,s=i.getParameter(i.MAX_TEXTURE_SIZE);if(a>s||o>s)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${s})を越える`};let c=xo(r.sigma,n.scale),l=So(c,a,o),u=new Float32Array(l+1);for(let e=0;e<=l;e+=1)u[e]=Co(e,c);let d=[],f=e=>{if(!e)throw Error(`texture が作れない`);return d.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let s=f($(i,i.R8,a,o,i.RED,i.UNSIGNED_BYTE,il(n))),c=f($(i,i.R32F,l+1,1,i.RED,i.FLOAT,u)),d=f($(i,i.RG16I,a,o,i.RG_INTEGER,i.SHORT,null)),p=f($(i,i.RG16I,a,o,i.RG_INTEGER,i.SHORT,null)),m=f($(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null)),h=f($(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null)),g=f($(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,e.framebuffer),i.bindVertexArray(e.vao),i.viewport(0,0,a,o),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST);let _=e=>{i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e,0);let t=gs(i,e);return t===i.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${t.toString(16)})`},v=(e,t,n,r)=>{i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,r),i.uniform1i(e.loc(n),t)},y=()=>i.drawArrays(i.TRIANGLES,0,3),b=_(d);if(b)return{ok:!1,reason:b};i.useProgram(t.seed.program),v(t.seed,0,`uMask`,s),y();let x=d,S=p,C=1;for(;C*2<Math.max(a,o);)C*=2;let w=[];for(let e=C;e>=1;e=Math.floor(e/2))w.push(e);w.push(1),i.useProgram(t.jfa.program),i.uniform2i(t.jfa.loc(`uSize`),a,o);for(let e of w){if(b=_(S),b)return{ok:!1,reason:b};v(t.jfa,0,`uSeed`,x),i.uniform1i(t.jfa.loc(`uStep`),e),y();let n=x;x=S,S=n}if(b=_(m),b||(i.useProgram(t.angle.program),v(t.angle,0,`uMask`,s),v(t.angle,1,`uSeed`,x),i.uniform2i(t.angle.loc(`uSize`),a,o),y(),b=_(h),b)||(i.useProgram(t.blurH.program),v(t.blurH,0,`uSrc`,m),v(t.blurH,1,`uWeights`,c),i.uniform1i(t.blurH.loc(`uRadius`),l),i.uniform2i(t.blurH.loc(`uSize`),a,o),y(),b=_(g),b))return{ok:!1,reason:b};let T=wo(r.angle);i.useProgram(t.blurV.program),v(t.blurV,0,`uSrc`,h),v(t.blurV,1,`uWeights`,c),v(t.blurV,2,`uMask`,s),i.uniform1i(t.blurV.loc(`uRadius`),l),i.uniform2i(t.blurV.loc(`uSize`),a,o),i.uniform1f(t.blurV.loc(`uEpsilon`),To(r.epsilon)),i.uniform1f(t.blurV.loc(`uZero`),bo),i.uniform2f(t.blurV.loc(`uFallback`),T.x,T.y),y();let E=new Float32Array(a*o*4);if(yield Ko(i,0,0,a,o,i.RGBA,i.FLOAT,E),i.isContextLost())return{ok:!1,reason:`向きの場の WebGL の context を失った`};let D=yield Jo(i);if(D!==i.NO_ERROR)return{ok:!1,reason:`向きの場の WebGL の誤り(0x${D.toString(16)})`};let O=a*o,k=new Float32Array(2*O),A=new Float32Array(O);for(let e=0;e<O;e+=1){let t=E[4*e],n=E[4*e+1],r=E[4*e+2];if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(r))return{ok:!1,reason:`向きの場に有限でない値がある`};k[2*e]=t,k[2*e+1]=n,A[e]=r}return{ok:!0,field:{width:a,height:o,scale:n.scale,dir:k,coherence:A}}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of d)i.deleteTexture(e)}}}function il(e){let t=new Uint8Array(e.width*e.height),{data:n}=e;for(let e=0;e<t.length;e+=1)t[e]=n[e]===0?0:255;return t}var al=8,ol=`#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform usampler2D uMask;
uniform ivec2 uSize;
out ivec2 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  o = texelFetch(uMask, p, 0).r != 0u ? ivec2(-1, uSize.y) : ivec2(p.y, p.y);
}`,sl=`#version 300 es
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
}`,cl=`#version 300 es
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
}`,ll=`#version 300 es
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
}`,ul=`#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform usampler2D uA;
uniform usampler2D uB;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * ${al};
  int m = 0;
  for (int j = 0; j < ${al}; j++) {
    for (int i = 0; i < ${al}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y && texelFetch(uA, q, 0).r != texelFetch(uB, q, 0).r) m = 1;
    }
  }
  o = m;
}`,dl=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uSrc;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * ${al};
  int m = 0;
  for (int j = 0; j < ${al}; j++) {
    for (int i = 0; i < ${al}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y) m = max(m, texelFetch(uSrc, q, 0).r);
    }
  }
  o = m;
}`,fl=[ol,sl,cl,ll,ul,dl,`#version 300 es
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
}`];function pl(e){let t=e.gl,n=fl.map(t=>Wc(e,Rc,t));if(n.some(e=>e===null)){for(let e of n)e&&t.deleteProgram(e.program);return null}let[r,i,a,o,s,c,l]=n;return{colInit:r,colScan:i,row:a,zs:o,diff:s,reduce:c,pack:l}}function ml(e,t){return fs(()=>ls(hl(e),t),t)}function*hl(e){let{width:t,height:n}=e;if(t<=0||n<=0)return{ok:!0,field:{width:Math.max(0,t),height:Math.max(0,n),skeleton:new Uint8Array,d2:new Int32Array}};if(t>Lc||n>Lc)return{ok:!1,reason:`mask が大きすぎる(${t}×${n})`};try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=Xc();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let t=Q;if(!t.skel&&(t.skel=Jc(t,()=>pl(t)),!t.skel))return{ok:!1,reason:`骨格の shader が作れない`};let n=yield*gl(t,t.skel,e);return t.gl.isContextLost()?(t.lost=!0,Q===t&&(Q=null),{ok:!1,reason:`骨格の WebGL の context を失った`}):n}catch(e){return{ok:!1,reason:`骨格の計算に失敗した: ${String(e)}`}}}function*gl(e,t,n){let{gl:r}=e,{width:i,height:a}=n,o=r.getParameter(r.MAX_TEXTURE_SIZE);if(i>o||a>o)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${o})を越える`};let s=[],c=e=>{if(!e)throw Error(`texture が作れない`);return s.push(e),e},l=`骨格の WebGL の context を失った`;r.pixelStorei(r.UNPACK_ALIGNMENT,1);try{let o=new Uint8Array(i*a);for(let e=0;e<o.length;e+=1)o[e]=n.data[e]===0?0:1;let s=c($(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,o)),u=c($(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,null)),d=c($(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,null)),f=c($(r,r.RG32I,i,a,r.RG_INTEGER,r.INT,null)),p=c($(r,r.RG32I,i,a,r.RG_INTEGER,r.INT,null)),m=c($(r,r.R32I,i,a,r.RED_INTEGER,r.INT,null));r.bindFramebuffer(r.FRAMEBUFFER,e.framebuffer),r.bindVertexArray(e.vao),r.disable(r.BLEND),r.disable(r.DEPTH_TEST),r.disable(r.SCISSOR_TEST);let h=(e,t,n)=>{r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let i=gs(r,e);return r.viewport(0,0,t,n),i===r.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${i.toString(16)})`},g=(e,t,n,i)=>{r.activeTexture(r.TEXTURE0+t),r.bindTexture(r.TEXTURE_2D,i),r.uniform1i(e.loc(n),t)},_=()=>r.drawArrays(r.TRIANGLES,0,3),v=function*(e){let n=Math.ceil(i/al),o=Math.ceil(a/al),s=c($(r,r.R32I,n,o,r.RED_INTEGER,r.INT,null)),u=e(s,n,o);if(u)return u;for(;n>1||o>1;){let e=Math.ceil(n/al),i=Math.ceil(o/al),a=c($(r,r.R32I,e,i,r.RED_INTEGER,r.INT,null)),l=h(a,e,i);if(l)return l;r.useProgram(t.reduce.program),g(t.reduce,0,`uSrc`,s),r.uniform2i(t.reduce.loc(`uSize`),n,o),_(),s=a,n=e,o=i}let d=h(s,1,1);if(d)return d;let f=new Int32Array(4);return yield Ko(r,0,0,1,1,r.RGBA_INTEGER,r.INT,f),r.isContextLost()?l:f[0]},y=h(f,i,a);if(y)return{ok:!1,reason:y};r.useProgram(t.colInit.program),g(t.colInit,0,`uMask`,s),r.uniform2i(t.colInit.loc(`uSize`),i,a),_();let b=f,x=p;r.useProgram(t.colScan.program),r.uniform2i(t.colScan.loc(`uSize`),i,a);for(let e=1;e<a;e*=2){if(y=h(x,i,a),y)return{ok:!1,reason:y};g(t.colScan,0,`uSrc`,b),r.uniform1i(t.colScan.loc(`uStep`),e),_();let n=b;b=x,x=n}if(y=h(m,i,a),y)return{ok:!1,reason:y};r.useProgram(t.row.program),g(t.row,0,`uCol`,b),r.uniform2i(t.row.loc(`uSize`),i,a),_();let S=yield*v((e,n,o)=>h(e,n,o)||(r.useProgram(t.reduce.program),g(t.reduce,0,`uSrc`,m),r.uniform2i(t.reduce.loc(`uSize`),i,a),_(),null));if(typeof S==`string`)return{ok:!1,reason:S};let C=s,w=d,T=()=>{for(let e=0;e<2;e+=1){let n=h(e===0?u:w,i,a);if(n)return n;r.useProgram(t.zs.program),g(t.zs,0,`uSrc`,e===0?C:u),r.uniform1i(t.zs.loc(`uStep`),e),r.uniform2i(t.zs.loc(`uSize`),i,a),_()}return null},E=Math.ceil(Math.sqrt(S))+1,D=0,O=!0;for(;;){for(let e=0;e<E;e+=1){if(!O){let e=C;C=w,w=e}if(O=!1,y=T(),y)return{ok:!1,reason:y}}D+=E;let e=C,n=w,o=yield*v((o,s,c)=>h(o,s,c)||(r.useProgram(t.diff.program),g(t.diff,0,`uA`,e),g(t.diff,1,`uB`,n),r.uniform2i(t.diff.loc(`uSize`),i,a),_(),null));if(typeof o==`string`)return{ok:!1,reason:o};if(o===0)break;E=D}if(y=h(c($(r,r.RGBA32I,i,a,r.RGBA_INTEGER,r.INT,null)),i,a),y)return{ok:!1,reason:y};r.useProgram(t.pack.program),g(t.pack,0,`uD2`,m),g(t.pack,1,`uSkel`,w),_();let k=i*a,A=new Int32Array(4*k);if(yield Ko(r,0,0,i,a,r.RGBA_INTEGER,r.INT,A),r.isContextLost())return{ok:!1,reason:l};let j=yield Jo(r);if(j!==r.NO_ERROR)return{ok:!1,reason:`骨格の WebGL の誤り(0x${j.toString(16)})`};let M=new Uint8Array(k),N=new Int32Array(k);for(let e=0;e<k;e+=1)N[e]=A[4*e],M[e]=A[4*e+1];return{ok:!0,field:{width:i,height:a,skeleton:M,d2:N}}}finally{if(!r.isContextLost()){r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindVertexArray(null);for(let e of s)r.deleteTexture(e)}}}var _l=1024,vl=`
uniform highp isampler2D uPtI;
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
`,yl=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${vl}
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
}`,bl=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${vl}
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
}`,xl=`
uniform highp isampler2D uForbid;
uniform int uCut;
bool forbidden(ivec2 p, int k) {
  if (uCut == 0) return false;
  ivec4 f = texelFetch(uForbid, p, 0);
  return f.x == k || f.y == k || f.z == k || f.w == k;
}
`,Sl=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${vl}
${xl}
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
}`,Cl=`#version 300 es
precision highp float;
precision highp int;
flat in ivec4 vSeed;
out ivec4 o;
void main() {
  o = vSeed;
}`,wl=`
${vl}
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
`,Tl=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${wl}
out int o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  o = 0;
  if (texelFetch(uMask, p, 0).r <= 0.5) return;
  gS = ivec4(-1);
  gOver = false;
  for (int c = 0; c < uCutN; c++) cutApply(c, p);
  o = gOver ? 1 : 0;
}`,El=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${wl}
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
}`,Dl=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${wl}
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
}`,Ol=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${xl}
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
}`,kl=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uA;
uniform isampler2D uB;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * ${al};
  int m = 0;
  for (int j = 0; j < ${al}; j++) {
    for (int i = 0; i < ${al}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y && texelFetch(uA, q, 0) != texelFetch(uB, q, 0)) m = 1;
    }
  }
  o = m;
}`,Al=`#version 300 es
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
}`,jl=`#version 300 es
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
}`,Ml=`#version 300 es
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
}`,Nl=`#version 300 es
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
}`;function Pl(e){let t=new Float32Array([e]);if(t[0]>e){let e=new Uint32Array(t.buffer);t[0]>0?--e[0]:t[0]<0?e[0]+=1:t[0]=-14e-46}return t[0]}var Fl=`#version 300 es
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
}`,Il=`#version 300 es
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
}`,Ll=`#version 300 es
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
}`;function Rl(e){return{strokeOverlap:e.strokeOverlap===`stack`?`stack`:`exclusive`,strokeOverTrim:e.strokeOverTrim===!0,strokeOverlapBend:typeof e.strokeOverlapBend==`number`?e.strokeOverlapBend:NaN,strokeOverlapBack:typeof e.strokeOverlapBack==`number`?e.strokeOverlapBack:NaN}}var zl=e=>e.strokeTCut===!0;function Bl(e){return{strokeTBack:e.strokeTBack===void 0?2.5:e.strokeTBack,strokeCornerMinSep:e.strokeCornerMinSep===void 0?15:e.strokeCornerMinSep,strokeOverlapBend:typeof e.strokeOverlapBend==`number`?e.strokeOverlapBend:NaN}}var Vl=e=>e.strokeOverlap===`stack`||e.strokeOverTrim===!0;function Hl(e,t,n,r,i){let a=e.label.length,o=new Float32Array(r.buffer,r.byteOffset,r.length),s=new Int32Array(i).fill(-1);for(let t=0;t<a;t+=1){let n=e.label[t];n>=0&&n<i&&s[n]<0&&(s[n]=t)}let c=Array.from({length:i},(t,n)=>s[n]>=0?[e.dir[2*s[n]],e.dir[2*s[n]+1]]:null),l=n.bands.map(e=>Go(e.c,c)),u=n.bands.map(e=>e.c.repUnder),d=new Int32Array(a),f=new Int32Array(a),p=new Int32Array(a).fill(-1),m=new Float32Array(2*a),h=Float32Array.from(e.dir),g=Float32Array.from(e.coherence);for(let t=0;t<a;t+=1){let n=r[4*t],i=(n&65535)-1,a=(n>>>16)-1;if(d[t]=i,f[t]=r[4*t+2],a>=0){let{angA:e,delta:n}=l[a],r=e+n*o[4*t+3];p[t]=u[a],m[2*t]=Math.cos(r),m[2*t+1]=Math.sin(r)}i<0||i===e.label[t]||s[i]<0||(h[2*t]=e.dir[2*s[i]],h[2*t+1]=e.dir[2*s[i]+1],g[t]=e.coherence[s[i]])}return{width:e.width,height:e.height,scale:e.scale,label:f,dir:h,coherence:g,strokeCoherence:e.strokeCoherence,strokeDir:e.strokeDir,strokeOf:d,hidden:p,hiddenDir:m,crosses:t.crosses.map(e=>({junction:e.junction,fallback:e.fallback,trim:e.trim,repOver:e.repOver,repUnder:e.repUnder}))}}var Ul=[yl,bl,Ol,kl,dl,Al,jl,Ml,Nl,Fl,Il,Ll,Tl,El,Dl];function Wl(e){let t=e.gl,n=Ul.map(t=>Wc(e,Rc,t)),r=Wc(e,Sl,Cl),i=t.createFramebuffer();if(n.some(e=>e===null)||!r||!i){for(let e of n)e&&t.deleteProgram(e.program);return r&&t.deleteProgram(r.program),i&&t.deleteFramebuffer(i),null}let[a,o,s,c,l,u,d,f,p,m,h,g,_,v,y]=n;return{inside:a,tangent:o,seed:r,prop:s,diff:c,reduce:l,sumTile:u,sumAll:d,dirK:f,momTile:p,vec:m,blurH:h,blurV:g,cutOver:_,cutFlag:v,cutForbid:y,framebuffer:i}}function Gl(e,t,n){let r=Math.max(0,e.width|0),i=Math.max(0,e.height|0),a=r*i,o=wo(n),s=new Float32Array(2*a);for(let e=0;e<a;e+=1)s[2*e]=o.x,s[2*e+1]=o.y;let c=new Float32Array(2*t);for(let e=0;e<t;e+=1)c[2*e]=o.x,c[2*e+1]=o.y;return{width:r,height:i,scale:e.scale,label:new Int32Array(a).fill(-1),dir:s,coherence:new Float32Array(a),strokeCoherence:new Float32Array(t),strokeDir:c}}function Kl(e){let t=typeof e.strokePhaseAngle==`number`&&Number.isFinite(e.strokePhaseAngle)?e.strokePhaseAngle:20;return Math.cos(t*Math.PI/180)}function ql(e,t,n,r,i){return fs(()=>ls(Jl(e,t,n,r),i),i)}function*Jl(e,t,n,r){let{width:i,height:a}=e,o=t.length,s=0;for(let e of t)s+=e.x.length;if(i<=0||a<=0||s===0){let t=Gl(e,o,n.angle);if(t.strokeMoments=new Float32Array(7*o),Vl(n)){let e=t.label.length;t.strokeOf=new Int32Array(e).fill(-1),t.hidden=new Int32Array(e).fill(-1),t.hiddenDir=new Float32Array(2*e),t.crosses=[]}return zl(n)&&(t.cuts=(r??[]).flatMap((e,t)=>e.kind===`T`?[{junction:t,kind:e.over.length>0?`T`:`corner`,fallback:`section`}]:[])),{ok:!0,field:t}}if(i>Lc||a>Lc)return{ok:!1,reason:`mask が大きすぎる(${i}×${a})`};try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=Xc();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let i=Q;if(!i.stroke&&(i.stroke=Jc(i,()=>Wl(i)),!i.stroke))return{ok:!1,reason:`画の場の shader が作れない`};let a=null;if(Vl(n)&&(i.stroke.hidden===void 0&&(i.stroke.hidden=Jc(i,()=>qs((e,t)=>Wc(i,e??Rc,t)))),a=i.stroke.hidden,!a))return{ok:!1,reason:`隠れた層の段の shader が作れない`};let o=yield*Yl(i,i.stroke,e,t,s,n,a,r??[]);return i.gl.isContextLost()?(i.lost=!0,Q===i&&(Q=null),{ok:!1,reason:`画の場の WebGL の context を失った`}):o}catch(e){return{ok:!1,reason:`画の場の計算に失敗した: ${String(e)}`}}}function*Yl(e,t,n,r,i,a,o,s){let{gl:c}=e,{width:l,height:u}=n,d=r.length,f=c.getParameter(c.MAX_TEXTURE_SIZE);if(l>f||u>f)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${f})を越える`};let p=Math.min(_l,f),m=Math.ceil(i/p);if(m>f||d>f)return{ok:!1,reason:`画の点が多すぎる(${d} 画・${i} 点)`};let h=32,g=Math.min(f,4096);for(;Math.ceil(l/h)*Math.ceil(u/h)>g;)h*=2;let _=Math.ceil(l/h),v=_*Math.ceil(u/h),y=Do(a.strokeReach),b=new Float32Array(p*m*4),x=new Int32Array(p*m*4),S=new Int32Array(p*m*4),C=new Int32Array(p*m*2),w=new Int32Array(d),T=0,E=0;for(let e=0;e<d;e+=1){let t=r[e],n=t.x.length,i=Eo(t),{rc2:a}=Oo(t,i,y),o=E;w[e]=o;for(let r=0;r<n;r+=1,E+=1){let s=t.r[r];s>T&&(T=s),b[4*E]=t.x[r],b[4*E+1]=t.y[r],b[4*E+2]=s,b[4*E+3]=i[r],x[4*E]=t.x[r],x[4*E+1]=t.y[r],x[4*E+2]=a[r],x[4*E+3]=e,S[4*E]=r,S[4*E+1]=o,S[4*E+2]=n;let c=3*s,l=r;for(;l>0&&Math.abs(i[l-1]-i[r])<=c;)--l;let u=r;for(;u<n-1&&Math.abs(i[u+1]-i[r])<=c;)u+=1;C[2*E]=l,C[2*E+1]=u}}let D=[],O=e=>{if(!e)throw Error(`texture が作れない`);return D.push(e),e},k=null,A=[],j=`画の場の WebGL の context を失った`;c.pixelStorei(c.UNPACK_ALIGNMENT,1);try{let g=O($(c,c.R8,l,u,c.RED,c.UNSIGNED_BYTE,il(n))),y=O($(c,c.RGBA32F,p,m,c.RGBA,c.FLOAT,b)),E=O($(c,c.RGBA32I,p,m,c.RGBA_INTEGER,c.INT,x)),D=O($(c,c.RGBA32I,p,m,c.RGBA_INTEGER,c.INT,S)),M=O($(c,c.RG32I,p,m,c.RG_INTEGER,c.INT,C)),N=O($(c,c.R32I,p,m,c.RED_INTEGER,c.INT,null)),P=O($(c,c.RGBA32F,p,m,c.RGBA,c.FLOAT,null)),F=O($(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),I=O($(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),L=O($(c,c.RGBA32F,v,d,c.RGBA,c.FLOAT,null)),R=O($(c,c.RGBA32F,1,d,c.RGBA,c.FLOAT,null)),z=new Float32Array(2*d);for(let e=0;e<d;e+=1){let t=r[e],i=t.x.length-1>>1;z[2*e]=(t.x[i]+.5)/n.scale,z[2*e+1]=(t.y[i]+.5)/n.scale}let B=O($(c,c.RG32F,1,d,c.RG,c.FLOAT,z));c.bindFramebuffer(c.FRAMEBUFFER,t.framebuffer),c.bindVertexArray(e.vao),c.disable(c.BLEND),c.disable(c.DEPTH_TEST),c.disable(c.SCISSOR_TEST);let V=(e,t,n,r=``)=>{c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,e,0);let i=gs(c,e,r);return c.viewport(0,0,t,n),i===c.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${i.toString(16)})`},H=(e,t,n,r)=>{c.activeTexture(c.TEXTURE0+t),c.bindTexture(c.TEXTURE_2D,r),c.uniform1i(e.loc(n),t)},U=()=>c.drawArrays(c.TRIANGLES,0,3),ee=(e,n,i)=>{let a=e.raster,o=new Int32Array(4*n*4),s=(e,t)=>4*(t*n+e),h=0;for(let e of a)h+=e.kind===`T`?e.verts.length/2+e.ends.length:0;let _=Math.min(_l,f),v=Math.max(1,Math.ceil(h/_));if(v>f)return`切りの表が大きすぎる`;let y=new Int32Array(4*_*v),b=0;a.forEach((e,t)=>{if(o.set([e.kind===`T`?0:1,e.x0,e.y0,e.x1],s(t,0)),e.kind===`T`){let n=e.verts.length/2;o.set([e.y1,e.q,b,n],s(t,1));for(let t=0;t<n;t+=1,b+=1)y[4*b]=e.verts[2*t],y[4*b+1]=e.verts[2*t+1];o.set([b,e.ends.length,0,0],s(t,2));for(let t of e.ends)y[4*b++]=t}else o.set([e.y1,e.q,e.k0,e.k1],s(t,1)),o.set([e.jx,e.jy,e.nx,e.ny],s(t,2)),o.set([w[e.k0],r[e.k0].x.length,w[e.k1],r[e.k1].x.length],s(t,3))});let x=new Int32Array(p*m);$s(r).forEach((e,t)=>x.set(e,w[t]));let S=O($(c,c.RGBA32I,n,4,c.RGBA_INTEGER,c.INT,o)),C=O($(c,c.RGBA32I,_,v,c.RGBA_INTEGER,c.INT,y)),T=O($(c,c.R32I,p,m,c.RED_INTEGER,c.INT,x)),D=O($(c,c.R32I,l,u,c.RED_INTEGER,c.INT,null)),k=O($(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),A=e=>{c.useProgram(e.program),H(e,0,`uPtI`,E),H(e,1,`uCutH`,S),H(e,2,`uCutL`,C),H(e,3,`uPtR2`,T),H(e,4,`uMask`,g),c.uniform1i(e.loc(`uPW`),p),c.uniform1i(e.loc(`uCutN`),n),c.uniform1i(e.loc(`uLW`),_)},j=V(D,l,u);return j||(A(t.cutOver),U(),j=V(i,4,d+n),j)||(c.viewport(0,d,1,n),A(t.cutFlag),H(t.cutFlag,5,`uOver`,D),c.uniform1i(t.cutFlag.loc(`uFlagRow`),d),U(),j=V(k,l,u),j)?j:(A(t.cutForbid),H(t.cutForbid,5,`uFlags`,i),c.uniform1i(t.cutForbid.loc(`uFlagRow`),d),U(),k)},W=V(N,p,m);if(W||(c.useProgram(t.inside.program),H(t.inside,0,`uPtI`,E),H(t.inside,1,`uPtJ`,D),c.uniform1i(t.inside.loc(`uPW`),p),c.uniform1i(t.inside.loc(`uP`),i),U(),W=V(P,p,m),W))return{ok:!1,reason:W};c.useProgram(t.tangent.program),H(t.tangent,0,`uPtI`,E),H(t.tangent,1,`uPtF`,y),H(t.tangent,2,`uPtJ`,D),H(t.tangent,3,`uInside`,N),H(t.tangent,4,`uPtW`,M),c.uniform1i(t.tangent.loc(`uPW`),p),c.uniform1i(t.tangent.loc(`uP`),i),U();let G=null;if(o||zl(a)){let e=new Float32Array(4*p*m);if(yield Ko(c,0,0,p,m,c.RGBA,c.FLOAT,e),c.isContextLost())return{ok:!1,reason:j};G=r.map((t,n)=>{let r=t.x.length,i=new Float64Array(r),a=new Float64Array(r),o=-1,s=0;for(let t=0;t<r;t+=1){let r=4*(w[n]+t);i[t]=e[r],a[t]=e[r+1],e[r+2]>.5&&(o<0&&(o=t),s=t+1)}return{tx:i,ty:a,lo:Math.max(0,o),hi:s}})}let te=null,ne=null;zl(a)&&G&&(te=tc({mask:n,strokes:r,junctions:s,points:G},Bl(a)));let re=te?te.raster.length:0;if(d+re>f)return{ok:!1,reason:`画と切りの節が多すぎる(${d} 画・${re} 節)`};let ie=O($(c,c.RGBA32F,4,d+re,c.RGBA,c.FLOAT,null));if(te&&re>0){let e=ee(te,re,ie);if(typeof e==`string`)return{ok:!1,reason:e};ne=e}let ae=(e,t)=>{H(e,t,`uForbid`,ne??E),c.uniform1i(e.loc(`uCut`),+!!ne)};if(k=c.createRenderbuffer(),!k)throw Error(`renderbuffer が作れない`);if(c.bindRenderbuffer(c.RENDERBUFFER,k),c.renderbufferStorage(c.RENDERBUFFER,c.DEPTH_COMPONENT32F,l,u),c.bindRenderbuffer(c.RENDERBUFFER,null),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,k),W=V(F,l,u,`depth32f`),W)return c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,null),{ok:!1,reason:W};c.clearBufferiv(c.COLOR,0,new Int32Array([-1,-1,-1,-1])),c.depthMask(!0),c.clearBufferfv(c.DEPTH,0,new Float32Array([1])),c.enable(c.DEPTH_TEST),c.depthFunc(c.LESS),c.useProgram(t.seed.program),H(t.seed,0,`uPtI`,E),H(t.seed,1,`uTan`,P),H(t.seed,2,`uMask`,g),c.uniform1i(t.seed.loc(`uPW`),p),c.uniform2i(t.seed.loc(`uSize`),l,u),c.uniform1f(t.seed.loc(`uK`),d),ae(t.seed,3),c.drawArrays(c.POINTS,0,i),c.disable(c.DEPTH_TEST),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,null);let oe=function*(e){let n=Math.ceil(l/al),r=Math.ceil(u/al),i=O($(c,c.R32I,n,r,c.RED_INTEGER,c.INT,null)),a=e(i,n,r);if(a)return a;for(;n>1||r>1;){let e=Math.ceil(n/al),a=Math.ceil(r/al),o=O($(c,c.R32I,e,a,c.RED_INTEGER,c.INT,null)),s=V(o,e,a);if(s)return s;c.useProgram(t.reduce.program),H(t.reduce,0,`uSrc`,i),c.uniform2i(t.reduce.loc(`uSize`),n,r),U(),i=o,n=e,r=a}let o=V(i,1,1);if(o)return o;let s=new Int32Array(4);return yield Ko(c,0,0,1,1,c.RGBA_INTEGER,c.INT,s),c.isContextLost()?j:s[0]},se=F,K=I,ce=()=>V(K,l,u)||(c.useProgram(t.prop.program),H(t.prop,0,`uSrc`,se),H(t.prop,1,`uMask`,g),c.uniform2i(t.prop.loc(`uSize`),l,u),ae(t.prop,2),U(),null),le=Math.ceil(T*1.5)+2,ue=0,de=!0;for(;;){for(let e=0;e<le;e+=1){if(!de){let e=se;se=K,K=e}if(de=!1,W=ce(),W)return{ok:!1,reason:W}}ue+=le;let e=se,n=K,r=yield*oe((r,i,a)=>V(r,i,a)||(c.useProgram(t.diff.program),H(t.diff,0,`uA`,e),H(t.diff,1,`uB`,n),c.uniform2i(t.diff.loc(`uSize`),l,u),U(),null));if(typeof r==`string`)return{ok:!1,reason:r};if(r===0)break;le=ue}let fe=K;if(W=V(L,v,d),W||(c.useProgram(t.sumTile.program),H(t.sumTile,0,`uProp`,fe),H(t.sumTile,1,`uTan`,P),c.uniform2i(t.sumTile.loc(`uSize`),l,u),c.uniform1i(t.sumTile.loc(`uTile`),h),c.uniform1i(t.sumTile.loc(`uTilesX`),_),c.uniform1i(t.sumTile.loc(`uPW`),p),U(),W=V(R,1,d),W)||(c.useProgram(t.sumAll.program),H(t.sumAll,0,`uSrc`,L),c.uniform1i(t.sumAll.loc(`uTiles`),v),U(),W=V(ie,2,d),W))return{ok:!1,reason:W};c.useProgram(t.dirK.program),H(t.dirK,0,`uSum`,R),c.uniform1f(t.dirK.loc(`uFc`),To(a.flowCoherence)),c.uniform1f(t.dirK.loc(`uZero`),Pl(bo)),U();let pe=null,q=null,me=fe;if(o&&G){pe=Wo({mask:n,graph:{strokes:r,junctions:s},points:G},Rl(a));let e=yield*Xs({gl:c,passes:o,sumAll:t.sumAll,W:l,H:u,K:d,P:i,PW:p,maxTex:f,tile:h,tilesX:_,nTiles:v,starts:w,counts:Int32Array.from(r,e=>e.x.length),maskTex:g,propTex:fe,tanTex:P,ptITex:E,tileTex:L,texture:(e,t,n,r,i,a)=>O($(c,e,t,n,r,i,a)),target:V,bind:H,changed:(e,n)=>oe((r,i,a)=>V(r,i,a)||(c.useProgram(t.diff.program),H(t.diff,0,`uA`,e),H(t.diff,1,`uB`,n),c.uniform2i(t.diff.loc(`uSize`),l,u),U(),null)),lostReason:j,framebuffer:t.framebuffer,onRelease:e=>A.push(e)},pe);if(typeof e==`string`)return{ok:!1,reason:e};q=e,me=e.tex}let he=wo(a.angle),J=Kl(a);for(let[e,r]of[[-1,2],[1,3]]){if(W=V(L,v,d),W||(c.useProgram(t.momTile.program),H(t.momTile,0,`uLab`,me),H(t.momTile,1,`uMask`,g),H(t.momTile,2,`uDirK`,ie),H(t.momTile,3,`uMid`,B),c.uniform1i(t.momTile.loc(`uLabCh`),q?2:1),c.uniform1i(t.momTile.loc(`uK`),d),c.uniform2i(t.momTile.loc(`uSize`),l,u),c.uniform1i(t.momTile.loc(`uTile`),h),c.uniform1i(t.momTile.loc(`uTilesX`),_),c.uniform1f(t.momTile.loc(`uScale`),n.scale),c.uniform1f(t.momTile.loc(`uCosT`),J),c.uniform1f(t.momTile.loc(`uSide`),e),c.uniform2f(t.momTile.loc(`uFb`),he.x,he.y),U(),W=V(ie,4,d),W))return{ok:!1,reason:W};c.viewport(r,0,1,d),c.useProgram(t.sumAll.program),H(t.sumAll,0,`uSrc`,L),c.uniform1i(t.sumAll.loc(`uTiles`),v),U()}let ge=new Float32Array(16*(d+re));if(yield Ko(c,0,0,4,d+re,c.RGBA,c.FLOAT,ge),c.isContextLost())return{ok:!1,reason:j};if(W=V(me,l,u),W)return{ok:!1,reason:W};let _e=l*u,ve=new Int32Array(4*_e);if(yield Ko(c,0,0,l,u,c.RGBA_INTEGER,c.INT,ve),c.isContextLost())return{ok:!1,reason:j};let ye=yield Jo(c);if(ye!==c.NO_ERROR)return{ok:!1,reason:`画の場の WebGL の誤り(0x${ye.toString(16)})`};let be=wo(a.angle),xe=new Float32Array(d),Se=new Float32Array(2*d);for(let e=0;e<d;e+=1){let t=16*e;if(!Number.isFinite(ge[t])||!Number.isFinite(ge[t+1])||!Number.isFinite(ge[t+2]))return{ok:!1,reason:`画の場に有限でない値がある`};let n=ge[t+4];if(!Number.isFinite(n)||!Number.isFinite(ge[t+5])||!Number.isFinite(ge[t+6]))return{ok:!1,reason:`画の場に有限でない値がある`};xe[e]=n,ge[t+7]>.5?(Se[2*e]=be.x,Se[2*e+1]=be.y):(Se[2*e]=ge[t+5],Se[2*e+1]=ge[t+6])}let Y=new Int32Array(_e),Ce=new Float32Array(2*_e),we=new Float32Array(_e);for(let e=0;e<_e;e+=1){let t=ve[4*e+1];t>=0&&t<d?(Y[e]=t,Ce[2*e]=Se[2*t],Ce[2*e+1]=Se[2*t+1],we[e]=xe[t]):(Y[e]=-1,Ce[2*e]=be.x,Ce[2*e+1]=be.y)}if(a.strokeSigma!==1/0){let r=yield*Xl(c,t,e.vao,l,u,d,Y,fe,P,p,xo(a.strokeSigma,n.scale),O);if(typeof r==`string`)return{ok:!1,reason:r};for(let e=0;e<_e;e+=1){if(Y[e]<0)continue;let t=r[4*e],n=r[4*e+1],i=r[4*e+2];if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(i))return{ok:!1,reason:`画の場に有限でない値がある`};let o=Math.hypot(t,n),s=Math.fround(i>0&&Number.isFinite(o/i)?Math.min(1,o/i):0);if(we[e]=s,Mo(s,a.flowCoherence))Ce[2*e]=be.x,Ce[2*e+1]=be.y;else{let r=Math.atan2(n,t)/2;Ce[2*e]=Math.cos(r),Ce[2*e+1]=Math.sin(r)}}}let Te=new Float32Array(7*d);for(let e=0;e<d;e+=1){let t=16*e,n=Se[2*e],r=Se[2*e+1],i=Math.hypot(n,r),a=i>0?-r/i:0,o=i>0?n/i:0,s=z[2*e]*a+z[2*e+1]*o,c=Math.fround(s),l=s-c;Te[7*e]=c;for(let[n,r]of[[1,t+8],[4,t+12]]){let t=ge[r],i=ge[r+1],a=ge[r+2];if(!Number.isFinite(t)||!Number.isFinite(i)||!Number.isFinite(a))return{ok:!1,reason:`画の場に有限でない値がある`};Te[7*e+n]=t,Te[7*e+n+1]=i+t*l,Te[7*e+n+2]=a+2*l*i+t*l*l}}let Ee={width:l,height:u,scale:n.scale,label:Y,dir:Ce,coherence:we,strokeCoherence:xe,strokeDir:Se},X={...pe&&q?Hl(Ee,pe,q,ve,d):Ee,strokeMoments:Te};if(te){let e=te.cuts.map(e=>({...e}));te.raster.forEach((t,n)=>{ge[16*(d+n)]>.5&&(e[t.ci].fallback=`crowded`)}),X.cuts=e}if(te&&G&&a.strokeTCutProbe===!0){let e=new Int32Array(4*_e).fill(-1);if(ne){if(W=V(ne,l,u),W)return{ok:!1,reason:W};if(yield Ko(c,0,0,l,u,c.RGBA_INTEGER,c.INT,e),c.isContextLost())return{ok:!1,reason:j}}X.cutForbid=e,X.cutPoints=G.map(e=>({tx:Array.from(e.tx),ty:Array.from(e.ty),lo:e.lo,hi:e.hi}))}return{ok:!0,field:X}}finally{if(!c.isContextLost()){c.disable(c.DEPTH_TEST),c.bindFramebuffer(c.FRAMEBUFFER,null),c.bindVertexArray(null);for(let e of D)c.deleteTexture(e);k&&c.deleteRenderbuffer(k);for(let e of A)e()}}}function*Xl(e,t,n,r,i,a,o,s,c,l,u,d){let f=So(u,r,i),p=new Float32Array(f+1);for(let e=0;e<=f;e+=1)p[e]=Co(e,u);let m=new Int32Array(a).fill(r),h=new Int32Array(a).fill(i),g=new Int32Array(a).fill(-1),_=new Int32Array(a).fill(-1);for(let e=0;e<r*i;e+=1){let t=o[e];if(t<0)continue;let n=e%r,i=(e-n)/r;n<m[t]&&(m[t]=n),n>g[t]&&(g[t]=n),i<h[t]&&(h[t]=i),i>_[t]&&(_[t]=i)}let v=d($(e,e.R32F,f+1,1,e.RED,e.FLOAT,p)),y=d($(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null)),b=d($(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null)),x=d($(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null));e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.bindVertexArray(n);let S=t=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let n=gs(e,t);return n===e.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${n.toString(16)})`},C=(t,n,r,i)=>{e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,i),e.uniform1i(t.loc(r),n)},w=()=>e.drawArrays(e.TRIANGLES,0,3),T=S(y);if(T||(e.viewport(0,0,r,i),e.useProgram(t.vec.program),C(t.vec,0,`uProp`,s),C(t.vec,1,`uTan`,c),e.uniform1i(t.vec.loc(`uPW`),l),w(),T=S(x),T))return T;e.clearBufferfv(e.COLOR,0,new Float32Array([0,0,0,0]));for(let n=0;n<a;n+=1){let a=m[n],o=g[n],s=h[n],c=_[n];if(o<0)continue;let l=Math.max(0,a-f),u=Math.min(r-1,o+f);if(T=S(b),T||(e.viewport(l,s,u-l+1,c-s+1),e.useProgram(t.blurH.program),C(t.blurH,0,`uVec`,y),C(t.blurH,1,`uWeights`,v),e.uniform1i(t.blurH.loc(`uRadius`),f),e.uniform2i(t.blurH.loc(`uSize`),r,i),e.uniform1f(t.blurH.loc(`uK`),n),w(),T=S(x),T))return T;e.viewport(a,s,o-a+1,c-s+1),e.useProgram(t.blurV.program),C(t.blurV,0,`uVec`,y),C(t.blurV,1,`uH`,b),C(t.blurV,2,`uWeights`,v),e.uniform1i(t.blurV.loc(`uRadius`),f),e.uniform2i(t.blurV.loc(`uRows`),s,c),e.uniform1f(t.blurV.loc(`uK`),n),w()}e.viewport(0,0,r,i);let E=new Float32Array(4*r*i);if(yield Ko(e,0,0,r,i,e.RGBA,e.FLOAT,E),e.isContextLost())return`画の場の WebGL の context を失った`;let D=yield Jo(e);return D===e.NO_ERROR?E:`画の場の WebGL の誤り(0x${D.toString(16)})`}var Zl=`
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
`,Ql=[`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Zl}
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
${Zl}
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
${Zl}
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
}`];function $l(e){let t=e.gl,n=Ql.map(t=>Wc(e,Rc,t)),r=t.createFramebuffer();if(n.some(e=>e===null)||!r){for(let e of n)e&&t.deleteProgram(e.program);return r&&t.deleteFramebuffer(r),null}let[i,a,o]=n;return{squash:i,sample:a,hull:o,framebuffer:r}}function eu(e){return $o(nu(e))}function tu(e,t){let n={...e,center:Float64Array.from(e.center),start:Uint32Array.from(e.start)};return fs(()=>ls(nu(n),t),t)}function*nu(e){try{let t=e.count>0?e.start[e.count]:0;if(t===0)return{ok:!0,s:new Float32Array,lift:new Float32Array,layer:new Int32Array(Math.max(0,e.count)),undetermined:0};let{width:n,height:r}=e.candidates;if(!(n>0&&r>0)||n>Lc||r>Lc)return{ok:!1,reason:`候補の場の大きさが扱えない(${n}×${r})`};if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=Xc();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let i=Q;if(!i.stack&&(i.stack=Jc(i,()=>$l(i)),!i.stack))return{ok:!1,reason:`積みの shader が作れない`};let a=yield*ru(i,i.stack,e,t);return i.gl.isContextLost()?(i.lost=!0,Q===i&&(Q=null),{ok:!1,reason:`積みの WebGL の context を失った`}):a}catch(e){return{ok:!1,reason:`積みの計算に失敗した: ${String(e)}`}}}function*ru(e,t,n,r){let{gl:i}=e,a=n.candidates,{width:o,height:s}=a,c=i.getParameter(i.MAX_TEXTURE_SIZE);if(o>c||s>c)return{ok:!1,reason:`候補の場が MAX_TEXTURE_SIZE(${c})を越える`};let l=ic(n),u=Math.min(_l,c),d=Math.ceil(r/u),f=l.nbr.length,p=Math.max(1,Math.ceil(f/u));if(d>c||p>c)return{ok:!1,reason:`積みの点が多すぎる(${r} 点・近い点 ${f})`};let m=new Float32Array(u*d*4),h=new Int32Array(u*d*4),g=new Int32Array(u*d*4);for(let e=0;e<n.count;e+=1){let t=n.start[e],r=n.start[e+1]-t,i=l.layer[e];for(let e=t;e<t+r;e+=1){let a=n.center[e*3+2],o=Number.isFinite(a);m[4*e]=n.center[e*3],m[4*e+1]=n.center[e*3+1],m[4*e+2]=o?a:0,m[4*e+3]=+!!o,h[4*e]=l.candPair[e],h[4*e+1]=l.candPx[e],h[4*e+2]=l.candPy[e],h[4*e+3]=i,g[4*e]=t,g[4*e+1]=r,g[4*e+2]=l.nbrStart[e],g[4*e+3]=l.nbrStart[e+1]-l.nbrStart[e]}}let _=new Int32Array(u*p);_.set(l.nbr);let v=[],y=e=>{if(!e)throw Error(`texture が作れない`);return v.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let c=y($(i,i.R32I,o,s,i.RED_INTEGER,i.INT,a.pair)),f=y($(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,m)),v=y($(i,i.RGBA32I,u,d,i.RGBA_INTEGER,i.INT,h)),b=y($(i,i.RGBA32I,u,d,i.RGBA_INTEGER,i.INT,g)),x=y($(i,i.R32I,u,p,i.RED_INTEGER,i.INT,_)),S=y($(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null)),C=y($(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null)),w=y($(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,t.framebuffer),i.bindVertexArray(e.vao),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST);let T=e=>{i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e,0);let t=gs(i,e);return i.viewport(0,0,u,d),t===i.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${t.toString(16)})`},E=(e,t,n,r)=>{i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,r),i.uniform1i(e.loc(n),t)},D=()=>i.drawArrays(i.TRIANGLES,0,3),O=T(S);if(O)return{ok:!1,reason:O};if(i.useProgram(t.squash.program),E(t.squash,0,`uPtF`,f),E(t.squash,1,`uPtI`,v),E(t.squash,2,`uPair`,c),i.uniform1i(t.squash.loc(`uPW`),u),i.uniform1i(t.squash.loc(`uP`),r),i.uniform2i(t.squash.loc(`uSize`),o,s),i.uniform1f(t.squash.loc(`uScale`),a.scale),i.uniform1f(t.squash.loc(`uTwoR`),Number.isFinite(l.twoR)?l.twoR:0),i.uniform1f(t.squash.loc(`uQ`),l.q),i.uniform1i(t.squash.loc(`uWin`),oc(l.twoR,a.scale)),D(),Number.isFinite(n.clearance))for(let e=1;e<=l.maxLayer;e+=1){if(O=T(w),O||(i.useProgram(t.sample.program),E(t.sample,0,`uPtF`,f),E(t.sample,1,`uPtI`,v),E(t.sample,2,`uPtJ`,b),E(t.sample,3,`uNbr`,x),E(t.sample,4,`uSL`,S),i.uniform1i(t.sample.loc(`uPW`),u),i.uniform1i(t.sample.loc(`uP`),r),i.uniform1i(t.sample.loc(`uLayer`),e),i.uniform1f(t.sample.loc(`uClear`),n.clearance),D(),O=T(C),O))return{ok:!1,reason:O};i.useProgram(t.hull.program),E(t.hull,0,`uPtI`,v),E(t.hull,1,`uPtJ`,b),E(t.hull,2,`uSL`,S),E(t.hull,3,`uSample`,w),i.uniform1i(t.hull.loc(`uPW`),u),i.uniform1i(t.hull.loc(`uP`),r),i.uniform1i(t.hull.loc(`uLayer`),e),D();let a=S;S=C,C=a}if(O=T(S),O)return{ok:!1,reason:O};let k=new Float32Array(u*d*4);if(yield Ko(i,0,0,u,d,i.RGBA,i.FLOAT,k),i.isContextLost())return{ok:!1,reason:`積みの WebGL の context を失った`};let A=yield Jo(i);if(A!==i.NO_ERROR)return{ok:!1,reason:`積みの WebGL の誤り(0x${A.toString(16)})`};let j=new Float32Array(r),M=new Float32Array(r);for(let e=0;e<r;e+=1){let t=k[4*e],n=k[4*e+1];j[e]=Number.isFinite(t)?t:1,M[e]=Number.isFinite(n)&&n>0?n:0}for(let e=0;e<n.count;e+=1)n.start[e+1]<=n.start[e]||(M[n.start[e]]=0,M[n.start[e+1]-1]=0);return{ok:!0,s:j,lift:M,layer:l.layer,undetermined:l.undetermined}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of v)i.deleteTexture(e)}}}var iu=null;async function au(e){let t=[];try{for(let n of e){if(n.signal?.aborted){n.reject(new Xo);continue}let e=Math.max(0,Math.floor(n.input.width)||0),r=Math.max(0,Math.floor(n.input.height)||0);if(e>Lc||r>Lc){n.resolve({ok:!1,reason:`raster が大きすぎる(${e}×${r})`});continue}let i=su();i.ok?t.push({e:n,made:i}):n.resolve({ok:!1,reason:i.reason})}let n=await us(t.map(({e,made:t})=>({job:_e(e.input,e.opts,t.steps),signal:e.signal})));t.forEach(({e,made:t},r)=>{let i=n[r];i.ok?t.lost()?e.resolve({ok:!1,reason:`当てはめの WebGL の context を失った`}):e.resolve(i.value):e.reject(i.error)})}catch(e){for(let{e:n}of t)n.reject(e)}finally{for(let{made:e}of t)e.dispose()}}function ou(e,t,n){return new Promise((r,i)=>{let a=iu;if(!a){let e=[];a=e,iu=e,fs(async()=>{iu===e&&(iu=null),await au(e)}).catch(t=>{iu===e&&(iu=null);for(let n of e)n.reject(t)})}a.push({input:e,opts:t,signal:n,resolve:r,reject:i})})}function su(){let e;try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=Xc();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}if(e=Q,!e.fit){let t=e;if(e.fit=Jc(t,()=>vc(t.gl,e=>Wc(t,Rc,e))),!e.fit)return{ok:!1,reason:`当てはめの shader が作れない`}}}catch(e){return{ok:!1,reason:`当てはめの WebGL の用意に失敗した: ${String(e)}`}}let t=e,n=t.fit;if(!n)return{ok:!1,reason:`当てはめの shader が無い`};let r;try{r=kc(t.gl,n,t.vao)}catch(e){return{ok:!1,reason:`当てはめの kernels が作れない: ${String(e)}`}}return{ok:!0,kernels:r.kernels,steps:r.steps,dispose:r.dispose,lost:()=>t.gl.isContextLost()?(t.lost=!0,Q===t&&(Q=null),!0):!1,work:r.work}}var cu=`#version 300 es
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
  ivec2 i = v / ${Pc};
  return i.x < uSize.x && i.y < uSize.y && texelFetch(uMask, i, 0).r != 0u;
}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 k = texelFetch(uDirQ, p, 0).xy;
  if (texelFetch(uMask, p, 0).r == 0u || (k.x == 0 && k.y == 0)) { o = vec4(-1.0, 0.0, 0.0, 1.0); return; }
  ivec2 c = p * ${Pc} + ${Pc/2};
  float sum = 0.0;
  for (int side = 0; side < 2; side++) {
    int sg = side == 0 ? 1 : -1;
    int n = 0;
    for (int m = 0; m < uMaxSteps; m++) {
      if (!inCell(c + sg * k * (n + 1))) break;
      n++;
    }
    sum += float(n) * ${Mc.toFixed(2)} + ${(Mc/2).toFixed(3)};
  }
  o = vec4(sum, 0.0, 0.0, 1.0);
}`;function lu(e,t,n){return fs(()=>ls(uu(e,t),n),n)}function*uu(e,t){let{width:n,height:r}=e;if(n<=0||r<=0)return{ok:!0,across:new Float32Array};if(n>Lc||r>Lc)return{ok:!1,reason:`mask が大きすぎる(${n}×${r})`};if(t.length<2*n*r)return{ok:!1,reason:`向きの場の大きさが mask と合わない`};try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=Xc();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let n=Q;if(!n.across&&(n.across=Wc(n,Rc,cu),!n.across))return{ok:!1,reason:`横切る長さの shader が作れない`};let r=yield*du(n,n.across,e,t);return n.gl.isContextLost()?(n.lost=!0,Q===n&&(Q=null),{ok:!1,reason:`横切る長さの WebGL の context を失った`}):r}catch(e){return{ok:!1,reason:`横切る長さの計算に失敗した: ${String(e)}`}}}function*du(e,t,n,r){let{gl:i}=e,{width:a,height:o}=n,s=i.getParameter(i.MAX_TEXTURE_SIZE);if(a>s||o>s)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${s})を越える`};let c=[],l=e=>{if(!e)throw Error(`texture が作れない`);return c.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let s=a*o,c=new Uint8Array(s);for(let e=0;e<s;e+=1)c[e]=n.data[e]===0?0:1;let u=Fc(n,r),d=l($(i,i.R8UI,a,o,i.RED_INTEGER,i.UNSIGNED_BYTE,c)),f=l($(i,i.RG32I,a,o,i.RG_INTEGER,i.INT,u)),p=l($(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,e.framebuffer),i.bindVertexArray(e.vao),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,p,0);let m=gs(i,p);if(m!==i.FRAMEBUFFER_COMPLETE)return{ok:!1,reason:`framebuffer が COMPLETE でない(0x${m.toString(16)})`};i.viewport(0,0,a,o),i.useProgram(t.program),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,d),i.uniform1i(t.loc(`uMask`),0),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,f),i.uniform1i(t.loc(`uDirQ`),1),i.uniform2i(t.loc(`uSize`),a,o),i.uniform1i(t.loc(`uMaxSteps`),Nc(a,o)),i.drawArrays(i.TRIANGLES,0,3);let h=new Float32Array(4*s);if(yield Ko(i,0,0,a,o,i.RGBA,i.FLOAT,h),i.isContextLost())return{ok:!1,reason:`横切る長さの WebGL の context を失った`};let g=yield Jo(i);if(g!==i.NO_ERROR)return{ok:!1,reason:`横切る長さの WebGL の誤り(0x${g.toString(16)})`};let _=new Float32Array(s);for(let e=0;e<s;e+=1)_[e]=h[4*e];return{ok:!0,across:_}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of c)i.deleteTexture(e)}}}var fu=/^[0-9a-f]{5}$/,pu=/modif/i,mu=e=>({ok:!1,reason:e}),hu=e=>typeof e==`object`&&!!e&&!Array.isArray(e),gu=e=>{if(!hu(e))return mu(`not an object`);if(e.v!==1)return mu(`v is not 1`);if(typeof e.cp!=`string`||!fu.test(e.cp))return mu(`cp is not 5 lowercase hex digits`);if(e.form!==`base`&&e.form!==`Insatsu`)return mu(`bad form`);if(!Array.isArray(e.s)||e.s.length===0)return mu(`s is not a non-empty array`);if(e.n!==e.s.length)return mu(`n does not match s.length`);if(typeof e.license!=`string`)return mu(`license is not a string`);if(!e.license.includes(`https://creativecommons.org/licenses/by-sa/3.0/`))return mu(`license lacks the CC BY-SA 3.0 URI`);if(!e.license.includes(`KanjiVG, © Ulrich Apel, http://kanjivg.tagaini.net`))return mu(`license lacks the KanjiVG attribution`);if(!pu.test(e.license))return mu(`license lacks the notice of modification`);let t=[];for(let n=0;n<e.s.length;n++){let r=e.s[n];if(!hu(r))return mu(`s[${n}] is not an object`);if(typeof r.t!=`string`)return mu(`s[${n}].t is not a string`);let i=r.c;if(!Array.isArray(i))return mu(`s[${n}].c is not an array`);if(i.length<8||(i.length-2)%6!=0)return mu(`s[${n}].c length ${i.length} is not 2+6k (k>=1)`);if(!i.every(e=>typeof e==`number`&&Number.isInteger(e)))return mu(`s[${n}].c has a non-integer`);t.push({t:r.t,c:[...i]})}return{ok:!0,char:{v:1,cp:e.cp,form:e.form,n:t.length,s:t,license:e.license}}},_u=e=>{let t=[];for(let[n,r]of e)for(let e=n;e<=r;e++)t.push(e);return t},vu=`r20260714`,yu=e=>e>=65024&&e<=65039||e>=917760&&e<=917999,bu;function xu(e){bu??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let t=[];for(let{segment:n}of bu.segment(e)){let e=[...n].map(e=>e.codePointAt(0)).filter(e=>!yu(e));e.length!==0&&t.push(e.length===1?e[0]:null)}return t}var Su=e=>e.toString(16).padStart(5,`0`),Cu=(e,t)=>{try{return Promise.resolve(e(t))}catch(e){return Promise.reject(e)}};async function wu(e,t){try{let n=await Cu(e,`${t}index.json`);if(!n.ok)return null;let r=await n.json();if(typeof r!=`object`||!r)return null;let i=r.ranges;if(!Array.isArray(i))return null;for(let e of i)if(!Array.isArray(e)||e.length!==2||!e.every(e=>Number.isSafeInteger(e)))return null;return new Set(_u(i))}catch{return null}}async function Tu(e,t,n){try{let r=await Cu(e,`${t}${Su(n)}.json`);if(!r.ok)return`load-failed`;let i=gu(await r.json());return i.ok&&i.char.cp===Su(n)?i.char:`load-failed`}catch{return`load-failed`}}function Eu(e,t=`./kanjivg/`){let n,r=new Map;return async i=>{let a=new Map;try{let o=[...new Set(i)],s=n??=wu(e,t),c=await s;c===null&&n===s&&(n=void 0),await Promise.all(o.map(async n=>{if(c===null){a.set(n,`load-failed`);return}if(!c.has(n)){a.set(n,`no-data`);return}let i=r.get(n);if(!i){let a=Tu(e,t,n);i=a,r.set(n,a),a.then(e=>{e===`load-failed`&&r.get(n)===a&&r.delete(n)})}a.set(n,await i)}))}catch{}for(let e of i)a.has(e)||a.set(e,`load-failed`);return a}}var Du=127;function Ou(e){return{inside:()=>!1,bounds:{x:0,y:0,w:0,h:0},mask:{width:0,height:0,scale:e,data:new Uint8Array},alphaGrid:{width:0,height:0,scale:e,alpha:new Uint8Array}}}function ku(e,t){let n=e.canvas.width,r=e.canvas.height;if(n===0||r===0)return Ou(t);let i=e.getImageData(0,0,n,r).data,a=new Uint8Array(n*r),o=new Uint8Array(n*r),s=n,c=r,l=-1,u=-1;for(let e=0;e<r;e+=1)for(let t=0;t<n;t+=1){let r=e*n+t;o[r]=i[r*4+3],o[r]<=Du||(a[r]=1,s=Math.min(s,t),c=Math.min(c,e),l=Math.max(l,t),u=Math.max(u,e))}let d=(e,a)=>{let o=Math.floor(e*t),s=Math.floor(a*t);return o<0||o>=n||s<0||s>=r?!1:i[(s*n+o)*4+3]>Du},f={width:n,height:r,scale:t,data:a},p={width:n,height:r,scale:t,alpha:o};return l<s||u<c?{inside:d,bounds:{x:0,y:0,w:0,h:0},mask:f,alphaGrid:p}:{inside:d,mask:f,alphaGrid:p,bounds:{x:s/t,y:c/t,w:(l-s+1)/t,h:(u-c+1)/t}}}function Au(){let e=document.createElement(`canvas`),t=document.documentElement?.lang;return t&&(e.lang=t),e}var ju;async function Mu(e,t,n,r,i){ju??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let a=e.canvas.width,o=e.canvas.height,s=[],c=``;for(let{segment:l}of ju.segment(t)){await es();let t=new Uint8Array(a*o),u=e.measureText(c).width;e.save(),e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,a,o),e.restore(),e.fillText(l,n+u,r);let d=e.getImageData(0,0,a,o).data;for(let e=0;e<t.length;e+=1)d[e*4+3]>Du&&(t[e]=1);s.push({text:l,mask:{width:a,height:o,scale:i,data:t}}),c+=l}return s}async function Nu(e,t,n,r){await document.fonts.load(t);let i=Au(),a=i.getContext(`2d`,{willReadFrequently:!0});if(!a)throw Error(`2D canvas context is unavailable`);a.font=t,a.textAlign=`left`,a.textBaseline=`alphabetic`;let o=a.measureText(e),s=o.actualBoundingBoxLeft,c=o.actualBoundingBoxAscent,l=s+o.actualBoundingBoxRight,u=c+o.actualBoundingBoxDescent;if(l===0||u===0){let t=Ou(n);return r?.glyphs===!0&&(ju??=new Intl.Segmenter(void 0,{granularity:`grapheme`}),t.glyphs=[...ju.segment(e)].map(({segment:e})=>({text:e,mask:{width:0,height:0,scale:n,data:new Uint8Array}}))),t}i.width=Math.ceil(l*n),i.height=Math.ceil(u*n),a.font=t,a.textAlign=`left`,a.textBaseline=`alphabetic`,a.scale(n,n),a.fillText(e,s,c);let d=ku(a,n);return r?.glyphs===!0&&(d.glyphs=await Mu(a,e,s,c,n)),d}function Pu(e,t,n,r=`machine`){let i=e.length,a=()=>({order:Int32Array.from({length:i},(e,t)=>t),starts:Int32Array.from({length:i+1},(e,t)=>t)});if(i<=1||!Number.isFinite(t)||!Number.isFinite(n)||!(n>0))return a();let o=Math.sin(t),s=Math.cos(t),c=Math.cos(t),l=-Math.sin(t),u=new Float64Array(i),d=1/0;for(let t=0;t<i;t+=1){let{a:n}=e[t];u[t]=o*n.x+s*n.y,u[t]<d&&(d=u[t])}if(!Number.isFinite(d))return a();let f=new Float64Array(i),p=new Float64Array(i),m=new Map,h=new Int32Array(i);for(let t=0;t<i;t+=1){let{a:r,b:i}=e[t],a=c*r.x+l*r.y,o=c*i.x+l*i.y;f[t]=Math.min(a,o),p[t]=Math.max(a,o);let s=Math.round((u[t]-d)/n);h[t]=s;let g=m.get(s);g?g.push(t):m.set(s,[t])}let g=Int32Array.from({length:i},(e,t)=>t),_=e=>{for(;g[e]!==e;)g[e]=g[g[e]],e=g[e];return e},v=Array.from({length:i},()=>[]),y=Array.from({length:i},()=>[]);for(let[e,t]of m){let n=m.get(e+1);if(n){for(let e of t)for(let t of n)if(f[e]<p[t]&&f[t]<p[e]){v[e].push(t),y[t].push(e);let n=_(e),r=_(t);n!==r&&(g[n]=r)}}}let b=new Map,x=[];for(let t=0;t<i;t+=1){let n=_(t),r=b.get(n);r||(r={members:[],x0:1/0,x1:-1/0,y0:1/0},b.set(n,r),x.push(r));let{a:i,b:a}=e[t];r.members.push(t),r.x0=Math.min(r.x0,i.x,a.x),r.x1=Math.max(r.x1,i.x,a.x),r.y0=Math.min(r.y0,i.y,a.y)}let S=x.length,C=Int32Array.from({length:S},(e,t)=>t),w=e=>{for(;C[e]!==e;)C[e]=C[C[e]],e=C[e];return e};for(let e=0;e<S;e+=1)for(let t=e+1;t<S;t+=1){let n=x[e],r=x[t],[i,a]=n.x1-n.x0<=r.x1-r.x0?[n,r]:[r,n],o=(i.x0+i.x1)/2;if(o>=a.x0&&o<=a.x1){let n=w(e),r=w(t);n!==r&&(C[n]=r)}}let T=new Map;for(let e=0;e<S;e+=1){let t=w(e);T.set(t,Math.min(T.get(t)??1/0,x[e].x0))}let E=x.map((e,t)=>({c:e,p:t,g:w(t)}));E.sort((e,t)=>{if(e.g!==t.g){let n=T.get(e.g)-T.get(t.g);return n===0?e.g-t.g:n}return e.c.y0-t.c.y0||e.c.x0-t.c.x0||e.p-t.p});let D=Iu(i,v,y),O=new Int32Array(i),k=[0],A=0;for(let{c:e}of E)for(let t of Lu(e.members,D,h,v,y))A=Fu(t,r,O,A),k.push(A);return{order:O,starts:Int32Array.from(k)}}function Fu(e,t,n,r){let i=e.length;if(t===`hand`){let t=Math.floor((i-1)/2);for(let i=t;i>=0;--i)n[r++]=e[i];for(let a=t+1;a<i;a+=1)n[r++]=e[a]}else for(let t of e)n[r++]=t;return r}function Iu(e,t,n){let r=new Int32Array(e).fill(-1),i=[],a=e=>n[e].length===1&&t[n[e][0]].length===1;for(let o=0;o<e;o+=1){if(r[o]>=0)continue;let e=o;for(;a(e);)e=n[e][0];let s=i.length,c=[],l=e;for(;r[l]=s,c.push(l),t[l].length===1;){let e=t[l][0];if(n[e].length!==1)break;l=e}i.push(c)}return{of:r,lines:i}}function Lu(e,t,n,r,i){let a=[],o=new Set,s=[...new Set(e.map(e=>t.of[e]))],c=(e,n)=>i[e].some(e=>t.of[e]===n)||r[e].some(e=>t.of[e]===n),l=(e,n)=>{let r=t.lines[e];a.push(n===r[0]?r:[...r].reverse()),o.add(e)},u=e=>{let n=t.lines[e];return n.length===1?[n[0]]:[n[0],n[n.length-1]]},d=(e,t)=>{let r=e[0];for(let i of e){let e=Math.abs(n[i]-n[t]),a=Math.abs(n[r]-n[t]);(e<a||e===a&&i<r)&&(r=i)}return r},f=t.of[e[0]];for(l(f,e[0]);o.size<s.length;){let e=a[a.length-1],p=e[e.length-1],m=-1,h=-1;for(let e of t.lines[f])for(let n of[...i[e],...r[e]]){let e=t.of[n];if(e===f||o.has(e))continue;let r=d(u(e).filter(e=>c(e,f)),p);(m<0||r<h)&&(m=e,h=r)}if(m<0)for(let e of s){if(o.has(e))continue;let t=d(u(e),p);if(m<0){m=e,h=t;continue}let r=Math.abs(n[t]-n[p]),i=Math.abs(n[h]-n[p]);(r<i||r===i&&t<h)&&(m=e,h=t)}l(m,h),f=m}return a}var Ru=1.5,zu=1-1e-9,Bu=.5,Vu=.05,Hu=.02,Uu=.1,Wu=(e,t,n,r,i,a)=>(n-e)*(a-t)-(r-t)*(i-e);function Gu(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?((e-n)*o+(t-r)*s)/c:0;return l=Math.max(0,Math.min(1,l)),Math.hypot(e-(n+l*o),t-(r+l*s))}function Ku(e,t){let n=(e,t)=>e.x===t.x&&e.y===t.y;if(n(e.a,t.a)||n(e.a,t.b)||n(e.b,t.a)||n(e.b,t.b))return!1;let r=Wu(t.a.x,t.a.y,t.b.x,t.b.y,e.a.x,e.a.y),i=Wu(t.a.x,t.a.y,t.b.x,t.b.y,e.b.x,e.b.y),a=Wu(e.a.x,e.a.y,e.b.x,e.b.y,t.a.x,t.a.y),o=Wu(e.a.x,e.a.y,e.b.x,e.b.y,t.b.x,t.b.y);if((r>0&&i<0||r<0&&i>0)&&(a>0&&o<0||a<0&&o>0))return!0;let s=1e-9,c=(e,t,n,r)=>Math.abs(r)<=s&&Math.min(t.x,n.x)-s<=e.x&&e.x<=Math.max(t.x,n.x)+s&&Math.min(t.y,n.y)-s<=e.y&&e.y<=Math.max(t.y,n.y)+s;return c(e.a,t.a,t.b,r)||c(e.b,t.a,t.b,i)||c(t.a,e.a,e.b,a)||c(t.b,e.a,e.b,o)}function qu(e,t){return Ku(e,t)?0:Math.min(Gu(e.a.x,e.a.y,t.a.x,t.a.y,t.b.x,t.b.y),Gu(e.b.x,e.b.y,t.a.x,t.a.y,t.b.x,t.b.y),Gu(t.a.x,t.a.y,e.a.x,e.a.y,e.b.x,e.b.y),Gu(t.b.x,t.b.y,e.a.x,e.a.y,e.b.x,e.b.y))}var Ju=class{cell;gw;gh;cells;mark=[];stamp=0;constructor(e,t,n){this.cell=e,this.gw=t,this.gh=n,this.cells=Array.from({length:t*n},()=>[])}ix(e){let t=Math.floor(e/this.cell);return t<0?0:t>=this.gw?this.gw-1:t}iy(e){let t=Math.floor(e/this.cell);return t<0?0:t>=this.gh?this.gh-1:t}add(e,t,n,r,i){let a=this.ix(t),o=this.ix(r),s=this.iy(n),c=this.iy(i);for(let t=s;t<=c;t+=1)for(let n=a;n<=o;n+=1)this.cells[t*this.gw+n].push(e)}some(e,t,n,r,i){this.stamp+=1;let a=this.ix(e),o=this.ix(n),s=this.iy(t),c=this.iy(r);for(let e=s;e<=c;e+=1)for(let t=a;t<=o;t+=1)for(let n of this.cells[e*this.gw+t])if(this.mark[n]!==this.stamp&&(this.mark[n]=this.stamp,i(n)))return!0;return!1}};function Yu(e,t){let n=e.length,r=new Uint8Array(n);r[0]=1,r[n-1]=1;let i=[[0,n-1]];for(;i.length>0;){let[n,a]=i.pop(),o=-1,s=-1;for(let t=n+1;t<a;t+=1){let r=Gu(e[t].x,e[t].y,e[n].x,e[n].y,e[a].x,e[a].y);r>s&&(s=r,o=t)}o>=0&&s>t&&(r[o]=1,i.push([o,a],[n,o]))}let a=[];for(let e=0;e<n;e+=1)r[e]&&a.push(e);return a}var Xu=()=>({stitches:[],order:new Int32Array,starts:Int32Array.of(0)});function Zu(e,t,n){let{width:r,height:i,scale:a,data:o}=e,s=n.pitch;if(!(s>0)||!Number.isFinite(s)||!(r>0)||!(i>0)||!(a>0)||!Number.isFinite(a))return Xu();let c=n.strokes;return c===void 0?rd(e,t,n,e=>o[e]===1,{x0:0,y0:0,x1:r-1,y1:i-1},null,!1,null):ed((n.only?[n.only]:Qu(e,n)).map(r=>$u(e,t,n,c,r)),n.strokePhase!==void 0)}function Qu(e,t){let{width:n,height:r,data:i}=e,a=t.strokes;if(a===void 0)return[];let o=t.hidden,s=new Map,c=(e,t,n)=>{let r=s.get(e);r===void 0?s.set(e,{x0:t,y0:n,x1:t,y1:n}):(t<r.x0&&(r.x0=t),t>r.x1&&(r.x1=t),r.y1=n)};for(let e=0;e<r;e+=1)for(let t=0;t<n;t+=1){let r=e*n+t;if(i[r]!==1)continue;let s=a[r];if(s>=0&&c(s,t,e),o!==void 0){let n=o[r];n>=0&&n!==s&&c(n,t,e)}}return[...s.keys()].sort((e,t)=>e-t).map(e=>({stroke:e,box:s.get(e)}))}function $u(e,t,n,r,i){let{data:a}=e,o=n.hidden,s=n.hiddenDir,c=n.strokePhase,l=i.stroke,u=i.box,d=o===void 0?e=>a[e]===1&&r[e]===l:e=>a[e]===1&&(r[e]===l||o[e]===l),f=o!==void 0&&s!==void 0?e=>a[e]===1&&o[e]===l:null,p=c&&n.strokeDir?nd(e,t,n,c,n.strokeDir,r,o,l,u):null,m=rd(e,t,n,d,u,f===null?null:{dir:s,at:f},!0,p),h={...m,strokeOf:new Int32Array(m.stitches.length).fill(l)};return c&&(h.stitchKind=m.stitchKind??new Uint8Array(m.stitches.length),h.lattices=p?[p.lattice]:[]),h}function ed(e,t){if(e.length===0)return{...Xu(),strokeOf:new Int32Array,...t?{stitchKind:new Uint8Array,lattices:[]}:{}};let n=[],r=[],i=[0],a=[],o=[],s=[];for(let c of e){let e=n.length;for(let e=0;e<c.stitches.length;e+=1)n.push(c.stitches[e]),a.push(c.strokeOf?c.strokeOf[e]:-1);if(t){for(let e=0;e<c.stitches.length;e+=1)o.push(c.stitchKind?c.stitchKind[e]:0);c.lattices&&s.push(...c.lattices)}for(let t=0;t<c.order.length;t+=1)r.push(c.order[t]+e);for(let t=1;t<c.starts.length;t+=1)i.push(c.starts[t]+e)}let c={stitches:n,order:Int32Array.from(r),starts:Int32Array.from(i),strokeOf:Int32Array.from(a)};return t&&(c.stitchKind=Uint8Array.from(o),c.lattices=s),c}var td=e=>Number.isFinite(e)?e:NaN;function nd(e,t,n,r,i,a,o,s,c){let{width:l,scale:u,data:d}=e;if(2*s+1>=i.length)return null;let f=i[2*s],p=i[2*s+1],m=Math.hypot(f,p);if(!(m>0)||!Number.isFinite(m))return null;let h={x:f/m,y:p/m},g={x:-h.y,y:h.x},_=-1,v=NaN,y=NaN;for(let e=c.y0;e<=c.y1;e+=1)for(let n=c.x0;n<=c.x1;n+=1){let r=e*l+n;if(d[r]!==1)continue;if(o!==void 0&&o[r]===s)return null;if(a[r]!==s)continue;if(n>=t.width||e>=t.height)return null;let i=2*(e*t.width+n),c=t.dir[i],u=t.dir[i+1];if(_<0){_=r,v=c,y=u;let e=Math.hypot(c,u);if(!(e>0)||!Number.isFinite(e)||Math.abs(c/e*g.x+u/e*g.y)>1e-6)return null}else if(!Object.is(c,v)||!Object.is(u,y))return null}if(_<0)return null;let b=n.pitch,x=r.edgeInset,S=r.spread,C=r.moments,w=7*s,T=e=>{if(w+6>=C.length)return null;let t=td(C[w]),n=w+(e>0?4:1),r=td(C[n]),i=td(C[n+1]),a=td(C[n+2]);if(!(r>0))return null;let o=i/r;if(!(Math.sqrt(Math.max(0,a/r-o*o))<=S*b))return null;let s=t+o-e*.5/u+e*x*b;return Number.isFinite(s)?{N:r,c:s}:null},E=T(1),D=T(-1),O=NaN,k=b;if(E&&D){let e=D.c-E.c;if(e>0){let t=e/Math.ceil(e/b);t>0&&Number.isFinite(t)&&1-t/b<=r.stretch&&(O=E.c,k=t)}}if(!Number.isFinite(O)&&(E||D)&&(O=(E&&D?E.N>=D.N?E:D:E??D).c),!Number.isFinite(O)){let e=_%l,t=(_-e)/l;O=(e+.5)/u*g.x+(t+.5)/u*g.y}return{lattice:{stroke:s,nx:g.x,ny:g.y,c0:O,pitch:k},d:h,phase:r}}function rd(e,t,n,r,i,a,o,s){let{width:c,height:l,scale:u}=e,d=n.pitch,f=s?s.lattice.pitch:d,p=n.style??`machine`,m=n.step>0&&Number.isFinite(n.step)?n.step:.5,h=n.tol>0?n.tol:0,g=n.stop*d>0?n.stop*d:0,_=n.turn,v=n.split>=0?n.split*d:n.split<0?0:1/0,y=Number.isFinite(n.angle)?{x:Math.cos(n.angle),y:-Math.sin(n.angle)}:{x:1,y:0},b=(e,t)=>{let n=Math.floor(e*u),i=Math.floor(t*u);return n>=0&&n<c&&i>=0&&i<l&&r(i*c+n)},x=s?s.d:null,S=(e,n,i)=>{if(x!==null)return x;let s=Math.floor(e*u),d=Math.floor(n*u);if(o&&!(s>=0&&s<c&&d>=0&&d<l&&s<t.width&&d<t.height&&r(d*c+s)))return i;if(s>=0&&s<t.width&&d>=0&&d<t.height){let e=2*(d*t.width+s),n=a!==null&&s<c&&d<l&&a.at(d*c+s)?a.dir:t.dir,r=n[e],i=n[e+1],o=Math.hypot(r,i);if(o>0&&Number.isFinite(o))return{x:r/o,y:i/o}}return y},C=(e,t)=>e.x*t.x+e.y*t.y<0?{x:-e.x,y:-e.y}:e,w=c/u,T=l/u,E=f,D=Math.max(1,Math.min(4096,Math.ceil(w/E)+1)),O=Math.max(1,Math.min(4096,Math.ceil(T/E)+1)),k=new Ju(Math.max(E,w/D,T/O),D,O),A=[],j=[],M=[],N=+!!s,P=e=>{let t=A.length;return A.push(e),j.push(-1),M.push(N),k.add(t,Math.min(e.a.x,e.b.x),Math.min(e.a.y,e.b.y),Math.max(e.a.x,e.b.x),Math.max(e.a.y,e.b.y)),t},F=(e,t,n)=>k.some(e-n,t-n,e+n,t+n,r=>{let{a:i,b:a}=A[r];return Gu(e,t,i.x,i.y,a.x,a.y)<n}),I=(e,t)=>{let n=Math.hypot(t.x-e.x,t.y-e.y);if(!(n>0))return!1;let r=Math.ceil(n/m);for(let n=1;n<r;n+=1){let i=n/r;if(!b(e.x+(t.x-e.x)*i,e.y+(t.y-e.y)*i))return!1}let i={a:e,b:t},a=1e-9;return!k.some(Math.min(e.x,t.x)-a,Math.min(e.y,t.y)-a,Math.max(e.x,t.x)+a,Math.max(e.y,t.y)+a,e=>Ku(i,A[e]))},L=Math.ceil(4*(w+T)/m)+16,R=Math.PI/2*g+2*m,z=new Ju(k.cell,D,O),B=[],V=[],H=[],U=(e,t)=>{let n=V.length;V.push(e),H.push(t);let r=Math.min(D-1,Math.max(0,Math.floor(e.x/z.cell))),i=Math.min(O-1,Math.max(0,Math.floor(e.y/z.cell)));z.cells[i*D+r].push(n),B.push(i*D+r)},ee=()=>{for(let e of B)z.cells[e].length=0;B.length=0,V.length=0,H.length=0},W=(e,t)=>z.some(e.x-g,e.y-g,e.x+g,e.y+g,n=>{if(Math.abs(H[n]-t)<=R)return!1;let r=V[n];return Math.hypot(r.x-e.x,r.y-e.y)<g}),G=(e,t,n)=>{let r={x:n*t.x,y:n*t.y},i=[],a=e,o=r;for(let e=0;e<L;e+=1){let t=C(S(a.x,a.y,o),o),s=a.x+.5*m*t.x,c=a.y+.5*m*t.y,l=C(S(s,c,t),t),u=Math.max(-1,Math.min(1,l.x*r.x+l.y*r.y));if(Math.acos(u)>_)break;let d={x:a.x+m*l.x,y:a.y+m*l.y};if(!b(d.x,d.y)){let e=0,t=1;for(let n=0;n<64&&(t-e)*m>h;n+=1){let n=(e+t)/2;b(a.x+m*l.x*n,a.y+m*l.y*n)?e=n:t=n}e>0&&i.push({x:a.x+m*l.x*e,y:a.y+m*l.y*e});break}let f=n*(e+1)*m;if(g>0&&(F(d.x,d.y,g)||W(d,f)))break;i.push(d),U(d,f),a=d,o=l}return i},te=[],ne=(e,t)=>{let n=A[e],r=Ru*f;return k.some(Math.min(n.a.x,n.b.x)-r,Math.min(n.a.y,n.b.y)-r,Math.max(n.a.x,n.b.x)+r,Math.max(n.a.y,n.b.y)+r,i=>i!==e&&j[i]===t&&qu(n,A[i])<=r)},re=(e,t)=>{let n=te.length-1,r=e;t||n<0?n=-1:ne(e[0],n)||(ne(e[e.length-1],n)?r=[...e].reverse():n=-1),n<0&&(te.push([]),n=te.length-1);for(let e of r)j[e]=n,te[n].push(e)},ie=(e,t)=>{let r=S(e.x,e.y,y);U(e,0);let i=G(e,r,1),a=G(e,r,-1);ee();let o=[...a.reverse(),e,...i];if(o.length<2)return[];let s=o.length,c,l=I(o[0],o[s-1]);if(l)c=[[0,s-1]];else if(Number.isFinite(v)){let e=Yu(o,v);c=e.slice(1).map((t,n)=>[e[n],t])}else c=[];let u=[],d=[],f=t,p=()=>{d.length!==0&&(re(d,f),f=!1,d=[])};for(let[e,t]of c){let r=o[e],i=o[t];if(Math.hypot(i.x-r.x,i.y-r.y)<n.minLen||!(l||I(r,i))){p();continue}let a=P({a:r,b:i});u.push(a),d.push(a)}return p(),u};function*ae(e,t,n){let r=(e.length-1)/2,i=[...e.keys()].sort((e,t)=>Math.abs(e-r)-Math.abs(t-r)||e-t);for(let r of i){let{a:i,b:a}=A[e[r]],o=Math.hypot(a.x-i.x,a.y-i.y),s=-(a.y-i.y)/o,c=(a.x-i.x)/o,l=n?s*n.x+c*n.y<0?-1:1:t;s*=l,c*=l;let u=Math.max(m,o/64),d=Math.floor(o/2/u);for(let e=0;e<=2*d;e+=1){let t=.5+(e%2==1?1:-1)*Math.ceil(e/2)*u/o,n={x:i.x+(a.x-i.x)*t,y:i.y+(a.y-i.y)*t};yield{c:K({x:n.x+f*s,y:n.y+f*c}),base:n}}}}let oe=e=>b(e.x,e.y)&&!F(e.x,e.y,f*zu),se=s?s.lattice:null,K=e=>{if(se===null)return e;let t=e.x*se.nx+e.y*se.ny,n=se.c0+Math.round((t-se.c0)/se.pitch)*se.pitch-t;return{x:e.x+n*se.nx,y:e.y+n*se.ny}},ce=(e,t,n)=>{let r=e,i=null,a=0,o=n;for(;;){let e=[],n=null;for(let{c:a,base:s}of ae(r,t,i))if(oe(a)&&(e=ie(a,o),e.length>0)){n={x:a.x-s.x,y:a.y-s.y};break}if(e.length===0)return a;o=!1,a+=e.length,r=e,i=n}};function le(t){let n=t.lattice,a=n.nx,o=n.ny,s=1/0,f=-1/0;for(let e=0;e<A.length;e+=1){if(M[e]!==1)continue;let{a:t,b:n}=A[e],r=t.x*a+t.y*o,i=n.x*a+n.y*o;s=Math.min(s,r,i),f=Math.max(f,r,i)}if(!(f>=s))return;let p=t.phase.tipGap*d,m=t.phase.edgeInset*d,_=t.phase.tipStop*d;if(!(p>=0)||!Number.isFinite(m))return;let v=.5*d,y=Math.min(3*d,w+T),x=(t,n)=>{let r=Math.floor(t*u),i=Math.floor(n*u);return!(r>=0&&r<c&&i>=0&&i<l&&e.data[i*c+r]===1)},S=g;N=3;for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n=(t+.5)/u,i=(e+.5)/u,l=n*a+i*o,d=l>f+v?1:l<s-v?-1:0;if(d===0||F(n,i,p))continue;let C=NaN;for(let e=Vu;e<=y;e+=Vu){let t=n+d*e*a,r=i+d*e*o;if(!b(t,r)){x(t,r)&&(C=e);break}}if(!Number.isFinite(C))continue;let w=C-Vu,T=C;for(let e=0;e<64&&T-w>Math.max(h,1e-9);e+=1){let e=(w+T)/2;b(n+d*e*a,i+d*e*o)?w=e:T=e}let E=!1;for(let e=Vu;e<=y;e+=Vu){let t=n-d*e*a,r=i-d*e*o;if(!b(t,r))break;if(F(t,r,Hu)){E=!0;break}}if(!E)continue;let D=d>0?f:s,O=l+d*T;g=_>0?_:0;for(let e=0;;e+=1){let t=O-d*(m+e*Uu);if(!(d*(t-D)>=v))break;let r={x:n+(t-l)*a,y:i+(t-l)*o};if(b(r.x,r.y)&&ie(r,!0).length>0)break}g=S}}let ue=s?Bu:zu;for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n=K({x:(t+.5)/u,y:(e+.5)/u});if(s&&!b(n.x,n.y)||F(n.x,n.y,f*ue))continue;let i=ie(n,!0);i.length!==0&&ce(i,-1,ce(i,1,!1)>0)}if(s){N=2;for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n={x:(t+.5)/u,y:(e+.5)/u};F(n.x,n.y,d*zu)||ie(n,!0)}s.phase.tipFill&&le(s)}let de=new Int32Array(A.length),fe=[0],pe=0;for(let e of te)pe=Fu(e,p,de,pe),fe.push(pe);let q={stitches:A,order:de,starts:Int32Array.from(fe)};return s&&(q.stitchKind=Uint8Array.from(M)),q}function id(e,t,n,r,i,a,o){let s={x:e*n.x,y:e*n.y},c=-1/0,l=1/0;for(let[e,n,u,d]of[[s.x,t.x,r,a],[s.y,t.y,i,o]]){if(Math.abs(n)<1e-15){if(e<u||e>d)return;continue}let t=(u-e)/n,r=(d-e)/n;c=Math.max(c,Math.min(t,r)),l=Math.min(l,Math.max(t,r))}return l>c?{lo:c,hi:l}:void 0}function ad(e,t){let{bounds:n}=e;if(!(n.w>0)||!(n.h>0))return[];let r=t.angle,i=t.pitch,a=t.phase,o=t.step>0?t.step:.5,s=Math.max(0,t.tol),c={x:Math.cos(r),y:-Math.sin(r)},l={x:Math.sin(r),y:Math.cos(r)},u=n.x,d=n.y,f=u+n.w,p=d+n.h;if(!(i>0)||!Number.isFinite(i))return[];let m=[l.x*u+l.y*d,l.x*f+l.y*d,l.x*u+l.y*p,l.x*f+l.y*p],h=Math.min(...m),g=Math.max(...m),_=Math.ceil((h-a)/i),v=Math.floor((g-a)/i),y=[],b=(e,t)=>({x:e*l.x+t*c.x,y:e*l.y+t*c.y});for(let n=_;n<=v;n++){let r=a+n*i,m=id(r,c,l,u,d,f,p);if(!m)continue;let h=m.hi-m.lo,g=Math.max(1,Math.ceil(h/o)),_=h/g,v=[],x=m.lo,S=b(r,x),C=e.inside(S.x,S.y),w=C?m.lo:void 0;for(let t=1;t<=g;t++){let n=t===g?m.hi:m.lo+t*_,i=b(r,n),a=e.inside(i.x,i.y);if(a!==C){let t=x,i=n,o=C,c=s>0?2*s:2**-52*Math.max(1,Math.abs(t),Math.abs(i));for(;i-t>c;){let n=(t+i)/2;if(n===t||n===i)break;let a=b(r,n);e.inside(a.x,a.y)===o?t=n:i=n}let l=(t+i)/2;a?w=l:w!==void 0&&(l>w&&v.push({lo:w,hi:l}),w=void 0)}x=n,C=a}w!==void 0&&m.hi>w&&v.push({lo:w,hi:m.hi});let T=[];for(let e of v){let n=T[T.length-1];n&&e.lo-n.hi<t.mergeGap?n.hi=e.hi:T.push({...e})}for(let e of T)e.hi-e.lo<t.minLen||y.push({a:b(r,e.lo),b:b(r,e.hi)})}return y}var od=32768;function sd(e){return Math.floor(e.points.length/2)}function cd(e,t){let n=[];for(let t=0;t+1<e.length;t+=2){let r=e[t],i=e[t+1],a=n.length;a>=2&&n[a-2]===r&&n[a-1]===i||n.push(r,i)}if(t&&n.length>=4){let e=n.length;n[e-2]===n[0]&&n[e-1]===n[1]&&(n.length-=2)}if(!t||n.length===0)return n;let r=0,i=n.length/2;for(let e=0;e<i;e++){let t=(e+1)%i;r+=n[2*e]*n[2*t+1]-n[2*t]*n[2*e+1]}if(r<0){let e=[];for(let t=i-1;t>=0;t--)e.push(n[2*t],n[2*t+1]);n.splice(0,n.length,...e)}let a=0;for(let e=1;e<i;e++){let t=n[2*e+1],r=n[2*a+1];(t<r||t===r&&n[2*e]<n[2*a])&&(a=e)}if(a===0)return n;let o=[];for(let e=0;e<i;e++){let t=(a+e)%i;o.push(n[2*t],n[2*t+1])}return o}function ld(e){let t=1/0,n=1/0;for(let r=0;r+1<e.length;r+=2)t=Math.min(t,e[r]),n=Math.min(n,e[r+1]);return[t,n,e.length>=2?e[1]:1/0,e.length>=2?e[0]:1/0]}function ud(e,t){for(let n=0;n<e.key.length;n++){let r=e.key[n]-t.key[n];if(r!==0&&!Number.isNaN(r))return r}return e.inputIndex-t.inputIndex}function dd(e,t){let n=e.map((e,t)=>{let n=cd(e.points,e.closed);return{line:{points:n,closed:e.closed},inputIndex:t,hole:e.hole===!0,parent:e.parent,key:ld(n)}});if(t===`document`)return n.map(e=>e.line);let r=n.filter(e=>!e.hole).sort(ud),i=[],a=new Set;for(let e of r){i.push(e.line);let t=n.filter(t=>t.hole&&t.parent===e.inputIndex).sort(ud);for(let e of t)a.add(e.inputIndex),i.push(e.line)}let o=n.filter(e=>e.hole&&!a.has(e.inputIndex)).sort(ud);for(let e of o)i.push(e.line);return i}function fd(e){let t=[],n=[];for(let r=0;r+1<e.points.length;r+=2)t.push(e.points[r]),n.push(e.points[r+1]);e.closed&&t.length>0&&(t.push(t[0]),n.push(n[0]));let r=[0];for(let e=1;e<t.length;e++)r.push(r[e-1]+Math.hypot(t[e]-t[e-1],n[e]-n[e-1]));return{xs:t,ys:n,cumulative:r,length:r[r.length-1]??0}}function pd(e,t,n){if(t<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=e.length){let t=e.xs.length-1;return{x:e.xs[t],y:e.ys[t]}}let r=n.segment;for(;r<e.cumulative.length-1&&e.cumulative[r]<t;)r++;n.segment=r;let i=e.cumulative[r]-e.cumulative[r-1],a=i>0?(t-e.cumulative[r-1])/i:0;return{x:e.xs[r-1]+a*(e.xs[r]-e.xs[r-1]),y:e.ys[r-1]+a*(e.ys[r]-e.ys[r-1])}}function md(e,t,n=e.length){let r=0,i=n;for(;r<i;){let n=r+Math.floor((i-r)/2);e[n]<t?r=n+1:i=n}return r}function hd(e,t,n=e.length){let r=0,i=n;for(;r<i;){let n=r+Math.floor((i-r)/2);e[n]<=t?r=n+1:i=n}return r}function gd(e,t){if(t<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=e.length){let t=e.xs.length-1;return{x:e.xs[t],y:e.ys[t]}}let n=Math.max(1,md(e.cumulative,t)),r=e.cumulative[n]-e.cumulative[n-1],i=r>0?(t-e.cumulative[n-1])/r:0;return{x:e.xs[n-1]+i*(e.xs[n]-e.xs[n-1]),y:e.ys[n-1]+i*(e.ys[n]-e.ys[n-1])}}function _d(e,t,n,r){let i=sd(e),a={x:t.xs[n],y:t.ys[n]},o,s;if(r===0){let r=e.closed?(n-1+i)%i:n-1,a=e.closed?(n+1)%i:n+1;o={x:t.xs[r],y:t.ys[r]},s={x:t.xs[a],y:t.ys[a]}}else if(e.closed){let e=e=>(e%t.length+t.length)%t.length,i=t.cumulative[n];o=gd(t,e(i-r)),s=gd(t,e(i+r))}else{let e=t.cumulative[n];o=gd(t,Math.max(0,e-r)),s=gd(t,Math.min(t.length,e+r))}let c=a.x-o.x,l=a.y-o.y,u=s.x-a.x,d=s.y-a.y;return c===0&&l===0||u===0&&d===0?0:Math.atan2(Math.abs(c*d-l*u),c*u+l*d)*180/Math.PI}function vd(e,t,n){if(Number.isNaN(t)||t>=180)return[];let r=fd(e),i=sd(e),a=Number.isNaN(n)||n<0?0:n,o=+!e.closed,s=e.closed?i:Math.max(1,i-1),c=[];for(let n=o;n<s;n++){let i=_d(e,r,n,a);i>t&&c.push({vertex:n,angle:i})}c.sort((e,t)=>t.angle-e.angle||e.vertex-t.vertex);let l=new Int32Array(i+1),u=e=>{for(let t=e+1;t<l.length;t+=t&-t)l[t]++},d=e=>{let t=0;for(let n=e;n>0;n-=n&-n)t+=l[n];return t},f=(e,t)=>e<t&&d(t)>d(e),p=r.cumulative,m=[];for(let t of c){let n=p[t.vertex],o=f(hd(p,n-a,i),md(p,n+a,i));if(!o&&e.closed){let e=r.length-a,t=md(p,n-e,i),s=hd(p,n+e,i);o=f(0,t)||f(s,i)}o||(m.push(t.vertex),u(t.vertex))}return m.sort((e,t)=>e-t)}function yd(e,t,n,r,i,a){if(a.left<=0){a.capped=!0;return}--a.left;let o=pd(t,r,n),s=pd(t,i,n);(s.x!==o.x||s.y!==o.y)&&[o.x,o.y,s.x,s.y].every(Number.isFinite)&&e.push({a:o,b:s})}function bd(e,t,n,r){let i=sd(e),a=[t.xs[n]],o=[t.ys[n]],s=n;do s=e.closed?(s+1)%i:s+1,a.push(t.xs[s]),o.push(t.ys[s]);while(s!==r);let c=[0];for(let e=1;e<a.length;e++)c.push(c[e-1]+Math.hypot(a[e]-a[e-1],o[e]-o[e-1]));return{xs:a,ys:o,cumulative:c,length:c[c.length-1]??0}}function xd(e){let t=e.length;for(let n=0;n<e.xs.length;n+=1)t=Math.max(t,Math.abs(e.xs[n]),Math.abs(e.ys[n]));return Number.isFinite(t)?t*2**-40:0}function Sd(e,t,n,r,i,a){if(!(n>0))return;let o={segment:1},s=t.length,c=n<1/0?xd(t):0;n<c&&s>0&&(a.widened=!0);let l=Math.max(n,c);if(l!==1/0||r!==1/0){if(l===1/0){if(!i)yd(e,t,o,0,s,a);else if(r===0)for(let n=0;n<3&&!a.capped;n++)yd(e,t,o,n*s/3,n===2?s:(n+1)*s/3,a)}else if(r===1/0)i||yd(e,t,o,0,s,a);else if(i){let n=Math.max(r===0?3:1,Math.round(s/(l+r)));for(let i=0;i<n&&!a.capped;i++){let c=i*s/n;yd(e,t,o,c,r===0?i===n-1?s:(i+1)*s/n:c+l*s/(n*(l+r)),a)}}else{let n=Math.max(1,Math.round((s+r)/(l+r)));if(r===0)for(let r=0;r<n&&!a.capped;r++)yd(e,t,o,r*s/n,r===n-1?s:(r+1)*s/n,a);else{let i=s/(n*l+(n-1)*r);for(let c=0;c<n&&!a.capped;c++){let u=c===0?0:c*(l+r)*i;yd(e,t,o,u,c===n-1?s:u+l*i,a)}}}}}function Cd(e,t,n,r,i){let a=[],o=[0],s=Number.isNaN(n)||n<0?0:n,c=Number.isNaN(r)||r<0?0:r,l={left:od,capped:!1,widened:!1};for(let n of e){if(l.capped)break;let e=fd(n),r=e.length,u=a.length;if(i!==void 0&&r>0&&r>=c&&t>0){let r=vd(n,i.threshold,i.window);if(n.closed&&r.length===0)Sd(a,e,t,s,!0,l);else if(n.closed&&r.length===1){let i=r[0];Sd(a,bd(n,e,i,i),t,s,!0,l)}else{let i=n.closed?[...r,r[0]]:[0,...r,sd(n)-1];for(let r=0;r+1<i.length;r++)Sd(a,bd(n,e,i[r],i[r+1]),t,s,!1,l)}}else r>0&&r>=c&&t>0&&Sd(a,e,t,s,n.closed,l);a.length>u&&o.push(a.length)}let u={stitches:a,order:Array.from({length:a.length},(e,t)=>t),starts:o};return l.capped&&(u.capped=!0),l.widened&&(u.widened=!0),u}var wd=127.5;function Td(e){try{return Ed(e)}catch{return[]}}function Ed(e){let t=e.width,n=e.height,r=e.scale,i=e.alpha;if(!Number.isSafeInteger(t)||!Number.isSafeInteger(n)||t<=0||n<=0||!Number.isFinite(r)||r<=0||!(i instanceof Uint8Array)||i.length!==t*n)return[];let a=(e,r)=>e<0||r<0||e>=t||r>=n?0:i[r*t+e],o=t+1,s=o*(n+2),c=t+2,l=s+c*(n+1),u=new Int32Array(l),d=new Float64Array(l),f=new Float64Array(l);u.fill(-1);let p=(e,t)=>(t+1)*o+e+1,m=(e,t)=>s+(t+1)*c+e+1,h=(e,t,n,i,a)=>{let o=(wd-i)/(a-i);d[e]=(t+o+.5)/r,f[e]=(n+.5)/r},g=(e,t,n,i,a)=>{let o=(wd-i)/(a-i);d[e]=(t+.5)/r,f[e]=(n+o+.5)/r};for(let e=-1;e<n;e+=1)for(let n=-1;n<t;n+=1){let t=a(n,e),r=a(n+1,e),i=a(n+1,e+1),o=a(n,e+1),s=(t>=128?8:0)|(r>=128?4:0)|(i>=128?2:0)|o>=128;if(s===0||s===15)continue;let c=p(n,e),l=m(n+1,e),d=p(n,e+1),f=m(n,e);t>=128!=r>=128&&h(c,n,e,t,r),r>=128!=i>=128&&g(l,n+1,e,r,i),o>=128!=i>=128&&h(d,n,e+1,o,i),t>=128!=o>=128&&g(f,n,e,t,o);let _=(e,t)=>{u[e]=t};switch(s){case 1:_(f,d);break;case 2:_(d,l);break;case 3:_(f,l);break;case 4:_(l,c);break;case 5:t+r+i+o>=510?(_(f,c),_(l,d)):(_(f,d),_(l,c));break;case 6:_(d,c);break;case 7:_(f,c);break;case 8:_(c,f);break;case 9:_(c,d);break;case 10:t+r+i+o>=510?(_(c,l),_(d,f)):(_(c,f),_(d,l));break;case 11:_(c,l);break;case 12:_(l,f);break;case 13:_(l,d);break;case 14:_(d,f)}}let _=new Uint8Array(l),v=[];for(let e=0;e<l;e+=1){if(u[e]<0||_[e]!==0)continue;let t=[],n=e;for(;n>=0&&_[n]===0;)_[n]=1,t.push(n),n=u[n];if(n!==e||t.length<3)continue;let r=new Float64Array(t.length*2),i=0;for(let e=0;e<t.length;e+=1){let n=t[e],a=t[(e+1)%t.length];r[e*2]=d[n],r[e*2+1]=f[n],i+=d[n]*f[a]-d[a]*f[n]}let a=i/2;a!==0&&Number.isFinite(a)&&v.push({points:r,closed:!0,hole:a<0,parent:-1,area:a})}for(let e=0;e<v.length;e+=1){let t=v[e];if(!t.hole)continue;let n=t.points[0],r=t.points[1],i=-1;for(let e=0;e<v.length;e+=1){let t=v[e];!t.hole&&Dd(t.points,n,r)&&(i<0||Math.abs(t.area)<Math.abs(v[i].area))&&(i=e)}t.parent=i}return v.map(({points:e,closed:t,hole:n,parent:r})=>({points:e,closed:t,hole:n,parent:r}))}function Dd(e,t,n){let r=!1,i=e.length/2;for(let a=0,o=i-1;a<i;o=a,a+=1){let i=e[a*2],s=e[a*2+1],c=e[o*2],l=e[o*2+1];s>n!=l>n&&t<(c-i)*(n-s)/(l-s)+i&&(r=!r)}return r}var Od=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];function kd(e,t){let n=Math.max(0,Math.floor(e.width)||0),r=Math.max(0,Math.floor(e.height)||0),i=n*r,a=e.r,o=e.skeleton;if(i===0)return{strokes:[],junctions:[]};let s=new Uint8Array(i),c=[];for(let e=0;e<i;e+=1)o[e]!==0&&a[e]>0&&(s[e]=1,c.push(e));if(c.length===0)return{strokes:[],junctions:[]};let l=(e,t)=>e>=0&&t>=0&&e<n&&t<r&&s[t*n+e]===1,u=new Map;for(let e of c){let t=e%n,r=(e-t)/n,i=[];for(let[e,a]of Od)l(t+a,r+e)&&(e===0||a===0||!l(t,r+e)&&!l(t+a,r))&&i.push((r+e)*n+t+a);u.set(e,i)}let d=e=>u.get(e).length,f=new Map,p=[];for(let e of c){if(d(e)===2||f.has(e))continue;let t=p.length,n=[],r=[e];for(f.set(e,t);r.length;){let e=r.pop();if(n.push(e),d(e)>=3)for(let n of u.get(e))d(n)>=3&&!f.has(n)&&(f.set(n,t),r.push(n))}p.push(n)}let m=[],h=new Uint8Array(i),g=new Set;for(let e=0;e<p.length;e+=1)for(let t of p[e])for(let n of u.get(t)){if(f.get(n)===e||g.has(`${t},${n}`))continue;let r=[t,n],i=t,a=n,o=!0;for(;!f.has(a);){let e=u.get(a).filter(e=>e!==i);if(e.length===0){o=!1;break}i=a,a=e[0],r.push(a)}if(g.add(`${t},${n}`),g.add(`${r[r.length-1]},${r[r.length-2]}`),o){for(let e of r)h[e]=1;m.push({a:e,b:f.get(a),path:r})}}let _=e=>{let t=0;for(let r=0;r+1<e.length;r+=1){let i=e[r]%n,a=e[r+1]%n,o=(e[r]-i)/n,s=(e[r+1]-a)/n;t+=Math.hypot(a-i,s-o)}return t},v=p.map(e=>{let t=0;for(let n of e)a[n]>t&&(t=a[n]);return t}),y=m.map(e=>_(e.path)),b=m.map(()=>!0),x=Array(p.length).fill(0);for(let e of m)x[e.a]+=1,x[e.b]+=1;let S=t.strokePrune;for(;;){let e=-1,t=1/0;for(let n=0;n<m.length;n+=1){let r=m[n];if(!b[n]||r.a===r.b)continue;let i=y[n];for(let[a,o]of[[r.a,r.b],[r.b,r.a]])x[a]===1&&x[o]>=3&&i<S*v[o]&&(e<0||i<t)&&(e=n,t=i)}if(e<0)break;b[e]=!1,--x[m[e].a],--x[m[e].b]}let C=p.map((e,t)=>t),w=e=>{for(;C[e]!==e;)C[e]=C[C[e]],e=C[e];return e},T=t.strokeMerge;for(let e=0;e<m.length;e+=1){let t=m[e];!b[e]||t.a===t.b||x[t.a]<3||x[t.b]<3||y[e]<T*(v[t.a]+v[t.b])&&(b[e]=!1,--x[t.a],--x[t.b],C[w(t.a)]=w(t.b))}let E=[];for(let e=0;e<m.length;e+=1)b[e]&&E.push({a:w(m[e].a),b:w(m[e].b),path:m[e].path});let D=new Map,O=new Map;for(let e=0;e<p.length;e+=1){let t=w(e);D.set(t,Math.max(D.get(t)??0,v[e]));let n=O.get(t)??[];for(let t of p[e])n.push(t);O.set(t,n)}let k=new Map;E.forEach((e,t)=>{k.has(e.a)||k.set(e.a,[]),k.get(e.a).push([t,0]),k.has(e.b)||k.set(e.b,[]),k.get(e.b).push([t,1])});let A=t.strokeReach,j=t.strokeJoin,M=(e,t)=>{let r=e[0]%n,i=(e[0]-r)/n,a=0,o=1;for(;o<e.length;o+=1){let r=e[o-1]%n,i=e[o]%n;if(a+=Math.hypot(i-r,(e[o]-i)/n-(e[o-1]-r)/n),a>=A*t)break}o>=e.length&&(o=e.length-1);let s=e[o]%n,c=s-r,l=(e[o]-s)/n-i,u=Math.hypot(c,l);return u>0?[c/u,l/u]:[0,0]},N=(e,t)=>t===0?E[e].path:E[e].path.slice().reverse(),P=(e,t)=>e*2+t,F=new Map,I=new Set,L=new Map;for(let[e,n]of k){if(n.length<2)continue;let r=D.get(e)??0,i=n.map(([e,t])=>M(N(e,t),r)),a=[];for(let e=0;e<n.length;e+=1)for(let t=e+1;t<n.length;t+=1){if(n[e][0]===n[t][0])continue;let r=i[e][0]*i[t][0]+i[e][1]*i[t][1],o=Math.acos(Math.max(-1,Math.min(1,-r)))*180/Math.PI;a.push([o,e,t])}a.sort((e,t)=>e[0]-t[0]||e[1]-t[1]||e[2]-t[2]);let o=new Set,s=[];for(let e of a){let[t,n,r]=e;t<j&&!o.has(n)&&!o.has(r)&&(o.add(n),o.add(r),s.push(e))}if(s.length>=2){I.add(e);let r=t.strokeOver?s[s.length-1]:s[0];if(s.length===2){let[,t,i]=s[0]===r?s[1]:s[0];L.set(e,{arms:[P(n[t][0],n[t][1]),P(n[i][0],n[i][1])],many:!1})}else L.set(e,{arms:null,many:!0});s=[r]}for(let[,e,t]of s)F.set(P(n[e][0],n[e][1]),n[t]),F.set(P(n[t][0],n[t][1]),n[e])}let R=(e,t)=>t===0?E[e].a:E[e].b,z=(e,t)=>{let n=R(e,t);return(k.get(n)?.length??0)<2?`tip`:I.has(n)?`cross`:`joint`},B=[],V=new Uint8Array(E.length),H=(e,t)=>{if(e.length===0){for(let n of t)e.push(n);return}let r=e[e.length-1],i=0;if(t[0]===r)i=1;else if(!Ad(r,t[0],n))for(let n of U(r,t[0]))e.push(n);for(let n=i;n<t.length;n+=1)e.push(t[n])},U=(e,t)=>{let r=e%n,i=(e-r)/n,o=t%n,c=(t-o)/n,l=Math.max(Math.abs(o-r),Math.abs(c-i)),u=[],d=!0;for(let e=1;e<l;e+=1){let t=Math.round(r+(o-r)*e/l),s=Math.round(i+(c-i)*e/l)*n+t;a[s]>0||(d=!1),u.push(s)}return d?u:ee(e,t,e=>a[e]>0)??ee(e,t,e=>s[e]===1)??u},ee=(e,t,i)=>{let a=new Map;a.set(e,-1);let o=[e];for(let e=0;e<o.length;e+=1){let s=o[e];if(s===t)break;let c=s%n,l=(s-c)/n;for(let[e,t]of Od){let u=c+t,d=l+e;if(u<0||d<0||u>=n||d>=r)continue;let f=d*n+u;!a.has(f)&&i(f)&&(a.set(f,s),o.push(f))}}if(!a.has(t))return null;let s=[];for(let n=a.get(t);n!==e&&n!==-1;n=a.get(n))s.push(n);return s.reverse()};for(let e=0;e<E.length;e+=1){if(V[e])continue;let t=e,n=0,r=!1;for(let i=0;i<=E.length;i+=1){let i=F.get(P(t,n));if(!i)break;if(i[0]===e){r=!0;break}t=i[0],n=1-i[1]}r&&(t=e,n=0);let i=[],a=[],o=[],s=[],c=r?`closed`:z(t,n);!r&&c!==`tip`&&(a.push([R(t,n),0]),s.push([P(t,n),0]));let l=`closed`;for(;;){V[t]=1,H(i,N(t,n));let e=1-n,r=F.get(P(t,e));if(!r){l=z(t,e),l!==`tip`&&(a.push([R(t,e),1]),s.push([P(t,e),1]));break}if(o.push(R(t,e)),V[r[0]]){H(i,[i[0]]);break}t=r[0],n=r[1]}B.push({seq:i,ends:[c,r?`closed`:l],endAt:a,passes:o,endKey:s})}let W=new Uint8Array(i);for(let e of c){if(h[e]||f.has(e)||W[e])continue;let t=[e];W[e]=1;let n=e,r=u.get(e)[0];for(;r!==void 0&&r!==e&&!W[r];){W[r]=1,t.push(r);let e=u.get(r).filter(e=>e!==n);n=r,r=e[0]}B.push({seq:t,ends:[`closed`,`closed`],endAt:[],passes:[],endKey:[]})}let G=[];for(let e of B){let t=jd(e.seq,n),r=e.ends;if(t.length<2)continue;r[0]===`closed`&&!Ad(t[0],t[t.length-1],n)&&(r=[`tip`,`tip`]);let i=e.endAt,a=e.endKey;if(r[0]!==`closed`){let e=t[0],o=t[t.length-1],s=e%n,c=o%n;c+(o-c)/n<s+(e-s)/n&&(t=t.slice().reverse(),r=[r[1],r[0]],i=i.map(([e,t])=>[e,1-t]),a=a.map(([e,t])=>[e,1-t]))}G.push({seq:t,ends:r,endAt:i,passes:e.passes,endKey:a})}let te=t.strokeRow,ne=e=>{let t=1/0,r=1/0;for(let i of e){let e=i%n,a=(i-e)/n;a<t&&(t=a),e<r&&(r=e)}return[te>0?Math.floor(t/te):t,r]},re=G.map(e=>ne(e.seq)),ie=[],ae=new Map,oe=e=>{let t=ae.get(e);return t||(t={cls:e,over:[],ending:[]},ae.set(e,t)),t};G.forEach((e,t)=>{for(let[n]of e.endAt)oe(n).ending.push(t)}),G.forEach((e,t)=>{for(let n of e.passes){let e=ae.get(n);e&&!e.over.includes(t)&&e.over.push(t)}});for(let e of[...ae.keys()].sort((e,t)=>e-t)){let t=ae.get(e);t.ending.length>0&&ie.push(t)}let se=e=>I.has(e.cls)&&e.over.length===1?`X`:`T`,K=G.length,ce=Md(K,re,ie.filter(e=>se(e)===`X`)),le=Array(K);ce.forEach((e,t)=>{le[e]=t});let ue=ce.map(e=>{let t=G[e],r=t.seq.length,i=new Int32Array(r),o=new Int32Array(r),s=new Float32Array(r);for(let e=0;e<r;e+=1){let r=t.seq[e];i[e]=r%n,o[e]=(r-i[e])/n,s[e]=a[r]}return{x:i,y:o,r:s,ends:[t.ends[0],t.ends[1]]}}),de=new Map;return G.forEach((e,t)=>{for(let[n,r]of e.endKey)de.set(n,[t,r])}),{strokes:ue,junctions:ie.map(e=>{let t=O.get(e.cls)??[],r=0,i=0;for(let e of t){let t=e%n;r+=t,i+=(e-t)/n}let a=se(e),o=(a===`T`&&e.over.length>1?e.over.slice(0,1):e.over).map(e=>le[e]),s=[],c=!1,l=!1,u=a===`X`?L.get(e.cls):void 0;if(u){l=u.many;let e=u.arms?de.get(u.arms[0]):void 0,t=u.arms?de.get(u.arms[1]):void 0;e&&t&&(s=[[le[e[0]],e[1]],[le[t[0]],t[1]]],c=s[0][0]===o[0]||s[1][0]===o[0]||s[0][0]===s[1][0])}return{x:t.length?r/t.length:0,y:t.length?i/t.length:0,kind:a,over:o,ending:e.ending.map(e=>le[e]),under:s,underSelf:c,underMany:l}})}}function Ad(e,t,n){let r=e%n,i=t%n;return Math.max(Math.abs(r-i),Math.abs((e-r)/n-(t-i)/n))===1}function jd(e,t){let n=e.slice();for(;;){if(n.length<2)return n;let e=n[n.length-1];if(n.indexOf(e)<n.length-1)n.pop();else break}for(;;){if(n.length<2)return n;if(n.lastIndexOf(n[0])>0)n.shift();else break}for(let t=0;t<e.length+2;t+=1){let e=new Map,t=null;for(let r=0;r<n.length;r+=1){let i=e.get(n[r]);if(i!==void 0){t=[i,r];break}e.set(n[r],r)}if(!t)break;n=n.slice(0,t[0]+1).concat(n.slice(t[1]+1))}for(let r=0;r<e.length+2;r+=1){let e=new Map,r=null;for(let i=0;i+1<n.length;i+=1){let a=n[i]%t,o=(n[i]-a)/t,s=n[i+1]%t,c=(n[i+1]-s)/t,l=s-a,u=c-o;if(Math.abs(l)!==1||Math.abs(u)!==1)continue;let d=l===u?0:1,f=`${Math.min(a,s)},${Math.min(o,c)}`,p=e.get(`${f},${1-d}`);if(p!==void 0){r=[p,i];break}e.set(`${f},${d}`,i)}if(!r)break;n=n.slice(0,r[0]+1).concat(n.slice(r[1]+1))}return n}function Md(e,t,n){let r=r=>{let i=Array.from({length:e},()=>[]),a=Array(e).fill(0);for(let e of n){let t=e.over[0];for(let n of new Set(e.ending))n!==t&&(i[n].push(t),a[t]+=1)}let o=(e,n)=>t[e][0]===t[n][0]?t[e][1]===t[n][1]?r[e]<r[n]:t[e][1]<t[n][1]:t[e][0]<t[n][0],s=[];for(let t=0;t<e;t+=1)a[t]===0&&s.push(t);let c=[];for(;s.length;){let e=0;for(let t=1;t<s.length;t+=1)o(s[t],s[e])&&(e=t);let t=s.splice(e,1)[0];c.push(t);for(let e of i[t])--a[e],a[e]===0&&s.push(e)}return c.length===e?c:null},i=Array.from({length:e},(e,t)=>t).sort((e,n)=>t[e][0]-t[n][0]||t[e][1]-t[n][1]||e-n),a=Array(e);i.forEach((e,t)=>{a[e]=t});let o=r(a);if(!o)return i;for(let t=0;t<8;t+=1){let t=Array(e);o.forEach((e,n)=>{t[e]=n});let n=r(t);if(!n)return i;if(n.every((e,t)=>e===o[t]))break;a=t,o=n}return o}var Nd=2;function Pd(e){if(e.line)return[];let t=e.stroke;if(t){let e=[`skeleton`,`stroke`];return(t.overlap===`stack`||t.trim)&&e.push(`hidden`),t.runLen>0&&e.push(`across`),t.source===`kanjivg`&&e.push(`fit`),t.overlap===`stack`&&e.push(`stack`),e}return e.flow?[`flow`]:[]}var Fd=Object.keys(he),Id=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.sigma,t.sigma)&&Object.is(e.epsilon,t.epsilon)&&Object.is(e.stop,t.stop)&&Object.is(e.turn,t.turn)&&Object.is(e.split,t.split),Ld=e=>typeof e==`number`&&Number.isFinite(e)&&e>0?e:200,Rd=e=>typeof e==`number`&&e>0?e:0,zd=(e,t)=>{if(e===t)return!0;if(e===null||t===null||!Object.is(e.width,t.width)||!Object.is(e.height,t.height)||e.lines.length!==t.lines.length)return!1;for(let n=0;n<e.lines.length;n+=1){let r=e.lines[n],i=t.lines[n];if(r!==i){if(r.closed!==i.closed||r.ops!==i.ops||r.pts.length!==i.pts.length)return!1;for(let e=0;e<r.pts.length;e+=1)if(!Object.is(r.pts[e],i.pts[e]))return!1}}return!0},Bd=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.size,t.size)&&Object.is(e.flatten,t.flatten)&&Object.is(e.closeGap,t.closeGap)&&zd(e.q,t.q),Vd=(e,t)=>e===void 0||t===void 0?e===t:e.source===t.source&&Bd(e.svg,t.svg)&&Object.is(e.stitch,t.stitch)&&Object.is(e.gap,t.gap)&&Object.is(e.minLength,t.minLength)&&e.place===t.place&&(e.place===`even`||Object.is(e.cornerAngle,t.cornerAngle)&&Object.is(e.cornerWindow,t.cornerWindow)),Hd=(e,t)=>e===void 0||t===void 0?e===t:Fd.every(n=>Object.is(e[n],t[n]));function Ud(e){let t={...he};for(let n of Fd){let r=e[n];typeof r==`number`&&!Number.isNaN(r)&&(t[n]=r)}return t}var Wd=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.prune,t.prune)&&Object.is(e.merge,t.merge)&&Object.is(e.join,t.join)&&Object.is(e.reach,t.reach)&&e.over===t.over&&Object.is(e.row,t.row)&&Object.is(e.sigma,t.sigma)&&Object.is(e.epsilon,t.epsilon)&&Object.is(e.stop,t.stop)&&Object.is(e.turn,t.turn)&&Object.is(e.split,t.split)&&e.overlap===t.overlap&&e.trim===t.trim&&Object.is(e.bend,t.bend)&&Object.is(e.back,t.back)&&e.phase===t.phase&&Object.is(e.phaseAngle,t.phaseAngle)&&Object.is(e.edgeInset,t.edgeInset)&&Object.is(e.spread,t.spread)&&Object.is(e.stretch,t.stretch)&&e.tipFill===t.tipFill&&Object.is(e.tipGap,t.tipGap)&&Object.is(e.tipStop,t.tipStop)&&e.tCut===t.tCut&&Object.is(e.tBack,t.tBack)&&Object.is(e.cornerMinSep,t.cornerMinSep)&&Object.is(e.runLen,t.runLen)&&e.source===t.source&&e.dataVersion===t.dataVersion&&Hd(e.fit,t.fit),Gd=(e,t)=>e.text===t.text&&e.font===t.font&&Vd(e.line,t.line)&&e.options.angle===t.options.angle&&e.options.pitch===t.options.pitch&&e.options.phase===t.options.phase&&e.options.step===t.options.step&&e.options.tol===t.options.tol&&e.options.mergeGap===t.options.mergeGap&&e.options.minLen===t.options.minLen&&Id(e.flow,t.flow)&&Wd(e.stroke,t.stroke),Kd=e=>({text:e.text,font:e.font,options:{angle:e.stitchLayout===`line`?0:e.angle,pitch:e.stitchLayout===`line`?0:e.pitch,phase:0,step:e.stitchLayout===`line`?0:Math.min(e.step,1/Nd),tol:.05,mergeGap:e.stitchLayout===`line`?0:e.mergeGap,minLen:e.stitchLayout===`line`?0:e.minLen},...e.stitchLayout===`line`?{line:{...e.lineSource===`svg`?{source:`svg`,svg:{q:e.lineSvg??null,size:Ld(e.lineSvgSize),flatten:e.lineFlatten??NaN,closeGap:Rd(e.lineCloseGap)}}:{source:`text`},stitch:e.lineStitch,gap:e.lineGap,minLength:e.lineMinLength,...e.linePlace===`corner`?{place:`corner`,cornerAngle:e.lineCornerAngle,cornerWindow:e.lineCornerWindow}:{place:`even`}}}:{},...e.stitchLayout===`flow`?{flow:{sigma:e.flowSigma,epsilon:e.flowCoherence,stop:e.flowStop,turn:e.flowTurn,split:e.flowSplit}}:{},...e.stitchLayout===`stroke`?{stroke:{prune:e.strokePrune,merge:e.strokeMerge,join:e.strokeJoin,reach:e.strokeReach,over:e.strokeOver===`on`,row:e.strokeRow,sigma:e.strokeSigma,epsilon:e.flowCoherence,stop:e.flowStop,turn:e.flowTurn,split:e.flowSplit,overlap:e.strokeOverlap===`stack`?`stack`:`exclusive`,trim:e.strokeOverTrim!==`off`,bend:e.strokeOverlapBend,back:e.strokeOverlapBack,phase:e.strokePhase!==`off`,phaseAngle:e.strokePhaseAngle,edgeInset:e.strokeEdgeInset,spread:e.strokePhaseSpread,stretch:e.strokePhaseStretch,tipFill:e.strokeTipFill!==`off`,tipGap:e.strokeTipGap,tipStop:e.strokeTipStop,tCut:e.strokeTCut===`on`,tBack:e.strokeTBack,cornerMinSep:e.strokeCornerMinSep,runLen:e.strokeRunLen,...e.strokeSource===`kanjivg`?{source:`kanjivg`,dataVersion:e.strokeDataVersion,fit:Ud(e)}:{source:`outline`}}}:{}}),qd=e=>e.stitchStyle===`hand`?`hand`:`machine`,Jd=e=>e.map(({a:e,b:t})=>({a:{...e},b:{...t}}));function Yd(e,t){return ad(e,t).filter(({a:e,b:t})=>Math.hypot(t.x-e.x,t.y-e.y)>0)}function Xd(e,t,n,r,i,a,o,s,c){return Zu(n,r,Qd(e,t,i,a,o,s,c))}async function Zd(e,t,n,r,i,a,o,s,c,l){let u=Qd(e,t,i,a,o,s,c),d=u.pitch>0&&Number.isFinite(u.pitch)&&n.width>0&&n.height>0&&n.scale>0&&Number.isFinite(n.scale);if(!a||!d)return Zu(n,r,u);let f=Qu(n,u),p=[];for(let e of f)await es(),Qo(l),p.push(Zu(n,r,{...u,only:e}));return ed(p,u.strokePhase!==void 0)}function Qd(e,t,n,r,i,a,o){return{angle:e.options.angle,pitch:e.options.pitch,step:e.options.step,tol:e.options.tol,minLen:e.options.minLen,stop:t.stop,turn:t.turn,split:t.split,style:n,...r?{strokes:r}:{},...r&&i?{hidden:i.hidden,hiddenDir:i.hiddenDir}:{},...r&&a?{strokeDir:a}:{},...r&&a&&o?{strokePhase:o}:{}}}function $d(e,t){if(e.phase&&e.overlap!==`stack`&&e.sigma===1/0&&t.strokeMoments&&t.strokeDir)return{moments:t.strokeMoments,edgeInset:e.edgeInset,spread:e.spread,stretch:e.stretch,tipFill:e.tipFill,tipGap:e.tipGap,tipStop:e.tipStop}}async function ef(e,t,n,r,i){if(!r)return{ok:!1,reason:`向きの場を計算できない`};let a=e.mask;if(!a)return{ok:!1,reason:`字の mask が無い`};try{let e=await r(a,{sigma:n.sigma,epsilon:n.epsilon,angle:t.options.angle},i);return e.ok?{ok:!0,mask:a,field:e.field}:{ok:!1,reason:e.reason}}catch(e){if(Zo(e))throw e;return{ok:!1,reason:`向きの場の計算に失敗した: ${String(e)}`}}}var tf=e=>`向きの場を作れないので平行で敷いた(${e||`理由は不明`})`,nf=e=>({strokePrune:e.prune,strokeMerge:e.merge,strokeJoin:e.join,strokeReach:e.reach,strokeOver:e.over,strokeRow:e.row*Nd}),rf=(e,t)=>({strokeReach:t.reach,strokeSigma:t.sigma,flowCoherence:t.epsilon,angle:e.options.angle,strokeOverlap:t.overlap,strokeOverTrim:t.trim,strokeOverlapBend:t.bend,strokeOverlapBack:t.back,strokePhaseAngle:t.phaseAngle,strokeTCut:t.tCut,strokeTBack:t.tBack,strokeCornerMinSep:t.cornerMinSep});async function af(e,t,n,r,i){if(!r)return{ok:!1,reason:`画の場を計算できない`};let a=e.mask;if(!a)return{ok:!1,reason:`字の mask が無い`};try{let e=await r.skeleton(a,i);if(Qo(i),!e.ok)return{ok:!1,reason:e.reason};let{width:o,height:s,skeleton:c,d2:l}=e.field,u=new Float32Array(l.length);for(let e=0;e<u.length;e+=1)u[e]=Math.sqrt(l[e]);let d=kd({width:o,height:s,skeleton:c,r:u},nf(n));if(d.strokes.length===0)return{ok:!1,reason:`画が 0 本`};let f=await r.field(a,d.strokes,rf(t,n),d.junctions,i);return Qo(i),f.ok?{ok:!0,mask:a,field:f.field,strokes:f.field.label,graph:d.strokes}:{ok:!1,reason:f.reason}}catch(e){if(Zo(e))throw e;return{ok:!1,reason:`画の場の計算に失敗した: ${String(e)}`}}}var of=e=>`画に分けられないので平行で敷いた(${e||`理由は不明`})`,sf=/^\s+$/u,cf;function lf(e){cf??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let t=[];for(let{segment:n}of cf.segment(e)){let e=xu(n);if(e.length===0)t.push({cp:null,blank:!0});else{let n=e[0];t.push({cp:n,blank:n!==null&&sf.test(String.fromCodePoint(n))})}}return t}async function uf(e,t){let n=[...new Set(e.filter(e=>!e.blank&&e.cp!==null).map(e=>e.cp))],r;if(t&&n.length>0)try{r=await t(n)}catch{r=void 0}return e.map(e=>{if(e.blank)return null;if(e.cp===null)return{reason:`noData`};let t=r?.get(e.cp);return t===`no-data`?{reason:`noData`}:t===void 0||t===`load-failed`?{reason:`loadFailed`}:{char:t}})}var df=e=>{let t={};for(let n of e)n!==void 0&&(t[n]=(t[n]??0)+1);return t};function ff(e,t,n){let r=new Uint8Array(t*n),i=new Map,a=[];for(let o=0;o<t*n;o+=1){let s=e[o];if(!(s<0||r[o]))for(i.set(s,(i.get(s)??0)+1),r[o]=1,a.push(o);a.length;){let i=a.pop(),o=i%t,c=(i-o)/t;for(let i=-1;i<=1;i+=1){let l=c+i;if(!(l<0||l>=n))for(let n=-1;n<=1;n+=1){let i=o+n;if(i<0||i>=t)continue;let c=l*t+i;e[c]===s&&!r[c]&&(r[c]=1,a.push(c))}}}}return i}var pf=(e,t)=>jo(e,t).reduce((t,n,r)=>t+e[r].x.length-(n.hi-n.lo),0),mf=(e,t)=>({...e,over:e.over.map(e=>e+t),ending:e.ending.map(e=>e+t),under:e.under.map(([e,n])=>[e+t,n])}),hf=16,gf=(e,t,n)=>t===0&&n===0?e:{strokes:e.strokes.map(e=>({x:Int32Array.from(e.x,e=>e+t),y:Int32Array.from(e.y,e=>e+n),r:e.r,ends:e.ends})),junctions:e.junctions.map(e=>({...e,x:e.x+t,y:e.y+n}))},_f=(e,t)=>t(),vf=e=>e?(t,n)=>e.measure(t,n):_f,yf=e=>(t,n)=>e?e.measureAsync(t,n):n();function bf(e,t){return t.place===`corner`?Cd(e,t.stitch,t.gap,t.minLength,{threshold:t.cornerAngle,window:t.cornerWindow}):Cd(e,t.stitch,t.gap,t.minLength)}var xf=`縫い目の数が上限 ${od} を越えたので、先の線を縫わない`,Sf=`縫い目の長さが座標の細かさより短いので、表せる最短の長さで縫う`;function Cf(e){return[...e.widened?[Sf]:[],...e.capped?[xf]:[]]}function wf(e,t,n=_f){let r=t.q;if(!r)return{ok:!1,note:`SVG が無いので、字の輪郭で縫う`};let i=r.height>0?t.size/r.height:t.size/r.width;if(r.lines.length===0||!Number.isFinite(i)||!(i>0))return{ok:!1,note:`SVG に縫える線が無いので、字の輪郭で縫う`};if(!Number.isFinite(r.width*i)||!Number.isFinite(r.height*i))return{ok:!1,note:`SVG の線が大きすぎて表せないので、字の輪郭で縫う`};let a=n(`source`,()=>{let e=me(r,i,t.flatten);return e.lines.every(e=>e.points.every(Number.isFinite))?{flattened:e,lines:dd(e.lines.map(e=>{let n=e.points.length/2;return e.closed||!(t.closeGap>0)||n<3?e:Math.hypot(e.points[2*n-2]-e.points[0],e.points[2*n-1]-e.points[1])<=t.closeGap?{points:e.points,closed:!0}:e}),`document`)}:null});if(a===null)return{ok:!1,note:`SVG の線が大きすぎて表せないので、字の輪郭で縫う`};let{flattened:o,lines:s}=a,c=n(`place`,()=>bf(s,e));if(c.stitches.length===0)return{ok:!1,note:`SVG の線から縫い目ができないので、字の輪郭で縫う`};let l=[...o.note===null?[]:[o.note],...Cf(c)];return{ok:!0,built:{stitches:c.stitches,bounds:{x:0,y:0,w:r.width*i,h:r.height*i},line:{order:Int32Array.from(c.order),starts:Int32Array.from(c.starts)},printLines:s,...l.length>0?{lineSvgNote:l.join(`。`)}:{}}}}async function Tf(e,t,n){let r=t.flow??t.stroke;if(e.line||!e.flow||!r||e.flow.sections[n])return;let i=e.flow,{hidden:a,hiddenDir:o,strokeDir:s,strokePhase:c}=i,l=await Zd(t,r,i.mask,i.field,n,i.strokes,a&&o?{hidden:a,hiddenDir:o}:void 0,s,c);if(i.sections[n])return;let{order:u,starts:d}=i.run?jc(l,i.run):l;i.sections[n]={order:u,starts:d}}function Ef(e,t,n,r){let i={build:t,stitches:Jd(e.stitches),bounds:{...e.bounds}};e.fallback!==void 0&&(i.fallback=e.fallback),e.lineSourceFallback!==void 0&&(i.lineSourceFallback=e.lineSourceFallback),e.lineSvgNote!==void 0&&(i.lineSvgNote=e.lineSvgNote),e.lineStitchNote!==void 0&&(i.lineStitchNote=e.lineStitchNote),e.printLines&&(i.printLines=e.printLines),e.line&&(i.flow={order:Int32Array.from(e.line.order),starts:Int32Array.from(e.line.starts)});let a=n.flow??n.stroke;if(!e.line&&e.flow&&a){let t=e.flow.sections[r];if(!t){let{hidden:i,hiddenDir:o,strokeDir:s,strokePhase:c}=e.flow,l=Xd(n,a,e.flow.mask,e.flow.field,r,e.flow.strokes,i&&o?{hidden:i,hiddenDir:o}:void 0,s,c),{order:u,starts:d}=e.flow.run?jc(l,e.flow.run):l;t={order:u,starts:d},e.flow.sections[r]=t}i.flow={order:Int32Array.from(t.order),starts:Int32Array.from(t.starts)}}if(e.stack){let t=e.stack;i.stack={strokeOf:Int32Array.from(t.strokeOf),over:Int32Array.from(t.over),under:Int32Array.from(t.under),width:t.width,height:t.height,scale:t.scale,pair:Int32Array.from(t.pair)}}return e.crossFallbacks&&(i.crossFallbacks={...e.crossFallbacks}),e.dataFallbacks&&(i.dataFallbacks={...e.dataFallbacks}),e.dataChars!==void 0&&(i.dataChars=e.dataChars),e.dataGlyphs&&(i.dataGlyphs=e.dataGlyphs.map(e=>({...e,strokes:[e.strokes[0],e.strokes[1]]}))),e.dataObs&&(i.dataObs={...e.dataObs}),i}async function Df(e,t,n,r){if(n?.across)try{let i=await n.across(e,t,r);if(Qo(r),i.ok&&i.across.length===e.width*e.height)return i.across}catch(e){if(Zo(e))throw e}return Ic(e,t)}async function Of(e,t,n,r,i,a,o,s,c){let l=a.label,u=a.hidden&&a.hiddenDir?{hidden:a.hidden,hiddenDir:a.hiddenDir}:void 0,d=$d(t,a),f=await Zd(e,t,i,a,n,l,u,a.strokeDir,d,c),p=Ac(i,o,f.stitches,t.runLen,t.runLen>0?await Df(i,a.dir,s,c):[]),m=p.runs.length>0||p.remove.some(e=>e===1),h=m?jc(f,p):f,g={stitches:h.stitches,bounds:r,flow:{mask:i,field:a,strokes:l,sections:{[n]:{order:h.order,starts:h.starts}},...u??{},...a.strokeDir?{strokeDir:a.strokeDir}:{},...d?{strokePhase:d}:{},...m?{run:p}:{}}};if(t.overlap===`stack`&&a.hidden&&a.crosses){g.stack=nc({width:a.width,height:a.height,label:a.label,hidden:a.hidden,crosses:a.crosses},i.scale,h.strokeOf??new Int32Array(h.stitches.length).fill(-1));let e={};for(let t of a.crosses)t.fallback!==null&&(e[t.fallback]=(e[t.fallback]??0)+1);g.crossFallbacks=e}return g}async function kf(e,t,n,r,i,a,o){let s={...e.bounds},c=lf(t.text),l=await uf(c,a),u=l.filter(e=>e!==null&&`char`in e).length,d=e.mask,f=e.glyphs;if(!(d&&f&&f.length===c.length&&f.every(e=>e.mask.width===d.width&&e.mask.height===d.height&&e.mask.data.length===d.data.length))||!i||!d){let a=df(l.map(e=>e===null?void 0:`char`in e?`fitFailed`:e.reason)),c=await af(e,t,n,i,o);return c.ok?{...await Of(t,n,r,s,c.mask,c.field,c.graph,i,o),dataFallbacks:a,dataChars:u}:{stitches:Yd(e,t.options),bounds:s,fallback:of(c.reason),dataFallbacks:a,dataChars:u}}let p=d.width,m=d.height,h=p*m,g=i.fit??le,_={...n.fit??he},v=new Uint8Array(h);for(let e of f){await es(),Qo(o);let t=e.mask.data;for(let e=0;e<h;e+=1)t[e]&&(v[e]=1)}let y=0;for(let e=0;e<h;e+=1)v[e]!==+!!d.data[e]&&(y+=1);let b=[],x=(n,r={})=>({stitches:Yd(e,t.options),bounds:s,fallback:of(n),dataChars:u,...r}),S=(e,t)=>{let n=0,r=b.map(e=>{let t=e.graph.strokes.length,r={cp:e.cp,source:e.source,strokes:[n,n+t]};return e.reason!==void 0&&(r.reason=e.reason),e.detail!==void 0&&(r.detail=e.detail),n+=t,r});return{dataFallbacks:df(b.map(e=>e.reason)),dataGlyphs:r,dataObs:{maskMismatch:y,crossTrim:t,finalSplit:e}}};try{let e=await i.skeleton(d,o);if(Qo(o),!e.ok)return x(e.reason,{dataFallbacks:df(l.map(e=>e===null?void 0:`char`in e?`fitFailed`:e.reason))});let{skeleton:a,d2:v}=e.field,y=new Float32Array(v.length);for(let e=0;e<y.length;e+=1)y[e]=Math.sqrt(v[e]);let C=nf(n),w=e=>{let t=new Uint8Array(h);for(let n=0;n<h;n+=1)a[n]&&e[n]&&(t[n]=1);return t},T=e=>kd({width:p,height:m,skeleton:w(e),r:y},C),E=[];for(let e=0;e<c.length;e+=1){let t=c[e],r=l[e];if(r===null)continue;await es(),Qo(o);let i=f[e].mask.data;if(!(`char`in r)){E.push({kind:`plan`,plan:{at:e,cp:t.cp,source:`outline`,reason:r.reason,graph:T(i)}});continue}let s=p,u=m,d=-1,h=-1;for(let e=0;e<m;e+=1){let t=e*p,n=!1;for(let e=0;e<p;e+=1)i[t+e]&&(n=!0,e<s&&(s=e),e>d&&(d=e));n&&(e<u&&(u=e),h=e)}let v=0,b=0,x=p,S=m;d>=0&&(v=Math.max(0,Math.floor((s-hf)/8)*8),b=Math.max(0,Math.floor((u-hf)/8)*8),x=Math.min(p,d+1+hf)-v,S=Math.min(m,h+1+hf)-b);let C=d<0?{x0:0,y0:0,x1:0,y1:0}:{x0:s-v,y0:u-b,x1:d+1-v,y1:h+1-b},w=new Uint8Array(x*S),D=new Uint8Array(x*S),O=new Float32Array(x*S);for(let e=0;e<S;e+=1){let t=(e+b)*p+v,n=e*x;w.set(i.subarray(t,t+x),n),O.set(y.subarray(t,t+x),n);for(let e=0;e<x;e+=1)a[t+e]&&i[t+e]&&(D[n+e]=1)}let k={width:x,height:S,mask:w,skeleton:D,r:O,char:r.char,box:C,origin:{x:v,y:b},whole:{width:p,height:m}};n.over&&(k.strokeOver=!0);let A;try{A=Promise.resolve(g(k,_,o)).then(e=>({ok:!0,res:e}),e=>({ok:!1,error:e}))}catch(e){A=Promise.resolve({ok:!1,error:e})}E.push({kind:`fit`,at:e,cp:t.cp,gm:i,ox:v,oy:b,got:A})}b=[];let D=null;for(let e of E){if(e.kind===`plan`){b.push(e.plan);continue}let t=await e.got;if(D)continue;let n;if(t.ok)n=t.res;else if(Zo(t.error)){D=t.error;continue}else{let e=t.error;n={ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}n.ok?b.push({at:e.at,cp:e.cp,source:`kanjivg`,graph:gf(n.graph,e.ox,e.oy)}):(await es(),Qo(o),b.push({at:e.at,cp:e.cp,source:`outline`,reason:`fitFailed`,detail:n.reason,graph:T(e.gm)}))}if(D)throw D;Qo(o);let O=rf(t,n);for(;;){let e=[],a=[],c=[];for(let t of b){let n=e.length;e.push(...t.graph.strokes);for(let e of t.graph.junctions)a.push(mf(e,n));c.push([n,e.length])}if(e.length===0)return x(`画が 0 本`,S(0,0));let l=await i.field(d,e,O,a,o);if(Qo(o),!l.ok)return x(l.reason,S(0,0));let p=l.field,m=ff(p.strokeOf??p.label,p.width,p.height),h=0,g=[];if(b.forEach((e,t)=>{if(e.source!==`kanjivg`)return;let n=0;for(let e=c[t][0];e<c[t][1];e+=1)(m.get(e)??0)>=2&&(n+=1);n>0&&(h+=n,g.push(t))}),g.length>0){for(let e of g){await es(),Qo(o);let t=b[e];b[e]={at:t.at,cp:t.cp,source:`outline`,reason:`fieldSplit`,graph:T(f[t.at].mask.data)}}continue}let _=0;for(let[t,r]of c)_+=pf(e.slice(t,r),n.reach);let v=pf(e,n.reach)-_;return{...await Of(t,n,r,s,d,p,e,i,o),...S(h,v),dataChars:u}}}catch(e){if(Zo(e))throw e;return x(`画の場の計算に失敗した: ${String(e)}`,S(0,0))}}function Af(e,t,n,r,i){let a=0,o=0,s,c,l=[],u=[],d=(t,n)=>{let r=u.findIndex(e=>e.text===t&&e.font===n);if(r>=0){let[e]=u.splice(r,1);return u.push(e),e.promise}o+=1;let i,a=Promise.resolve().then(()=>e(t,n,Nd)).then(e=>({contours:Td(e.alphaGrid),bounds:{...e.bounds}})).catch(e=>{let t=u.indexOf(i);throw t>=0&&u.splice(t,1),e});return i={text:t,font:n,promise:a},u.push(i),u.length>4&&u.shift(),a};return{get builds(){return a},get outlineBuilds(){return o},outline:d,async get(o,u){let f=Kd(o),p=qd(o);s=f;let m=vf(u),h=yf(u);for(let e of l)Gd(e.key,f)||e.controller.abort();if(c&&Gd(c.key,f)){let e=c;return h(`place`,async()=>(await Tf(e.built,e.key,p),Ef(e.built,e.build,e.key,p)))}let g=l.find(e=>Gd(e.key,f)&&!e.controller.signal.aborted);if(g){let e=await g.promise;return h(`place`,async()=>(await Tf(e,g.key,p),Ef(e,g.build,g.key,p)))}a+=1;let _=a,v=new AbortController,y=v.signal,b=(async()=>{let a=f.line;if(a){let e;if(a.svg){let t=wf(a,a.svg,m);if(t.ok)return t.built;e=t.note}let{contours:t,bounds:n}=await h(`source`,()=>d(f.text,f.font)),r=m(`source`,()=>dd(t,`outline`)),i=m(`place`,()=>bf(r,a));return{stitches:i.stitches,bounds:{...n},line:{order:Int32Array.from(i.order),starts:Int32Array.from(i.starts)},...e===void 0?{}:{lineSourceFallback:e},...Cf(i).length>0?{lineStitchNote:Cf(i).join(`。`)}:{}}}let o=Pd(f);i&&o.length>0&&await i(o),Qo(o.length>0?y:void 0);let s=f.stroke;if(s&&s.source===`kanjivg`){let t=await h(`source`,()=>e(f.text,f.font,Nd,{glyphs:!0}));return h(`place`,()=>kf(t,f,s,p,n,r,y))}let c=await h(`source`,()=>e(f.text,f.font,Nd));if(s)return h(`place`,async()=>{let e={...c.bounds},t=await af(c,f,s,n,y);return t.ok?Of(f,s,p,e,t.mask,t.field,t.graph,n,y):{stitches:Yd(c,f.options),bounds:e,fallback:of(t.reason)}});let l=f.flow;return l?h(`place`,async()=>{let e={...c.bounds},n=await ef(c,f,l,t,y);if(!n.ok)return{stitches:Yd(c,f.options),bounds:e,fallback:tf(n.reason)};let r=Xd(f,l,n.mask,n.field,p);return{stitches:r.stitches,bounds:e,flow:{mask:n.mask,field:n.field,sections:{[p]:{order:r.order,starts:r.starts}}}}}):m(`place`,()=>({stitches:Yd(c,f.options),bounds:{...c.bounds}}))})(),x={key:f,promise:b,controller:v,build:_};l.push(x);try{let e=await b;return s&&Gd(s,f)&&(c={key:f,built:e,build:_}),h(`place`,async()=>(await Tf(e,f,p),Ef(e,_,f,p)))}finally{let e=l.indexOf(x);e>=0&&l.splice(e,1)}}}}function jf(e){let t=Math.round(e.a.x*10),n=Math.round(e.a.y*10),r=Math.round(e.b.x*10),i=Math.round(e.b.y*10),a=Math.sin(t*12.9898+n*78.233+r*37.719+i*19.913)*43758.5453123;return 2*(a-Math.floor(a))-1}var Mf=1e-12;function Nf(e,t,n,r,i,a){let o=r.b.x-r.a.x,s=r.b.y-r.a.y,c=Math.hypot(o,s),l=c>0?-s/c:0,u=c>0?o/c:1,d=l,f=u,p=0;for(let r=0;r<n;r+=1){let a=t+(r===0?0:r-1),o=t+(r===n-1?r:r+1),s=e[o*3]-e[a*3],c=e[o*3+1]-e[a*3+1],m=Math.hypot(s,c),h=d,g=f;m>Mf*Math.max(1,Math.abs(e[o*3+2]-e[a*3+2]))&&(h=-c/m,g=s/m,r>0&&h*d+g*f<0&&(h=-h,g=-g)),d=h,f=g,p+=h*l+g*u;let _=(t+r)*3;i[_]=h,i[_+1]=g,i[_+2]=0}let m=p<0?-1:1;for(let r=0;r<n;r+=1){let o=t+(r===0?0:r-1),s=t+(r===n-1?r:r+1),c=e[s*3]-e[o*3],l=e[s*3+1]-e[o*3+1],u=e[s*3+2]-e[o*3+2],d=(t+r)*3,f=m*i[d],p=m*i[d+1];i[d]=f,i[d+1]=p;let h=-u*p,g=u*f,_=c*p-l*f,v=Math.hypot(h,g,_);v>0?(h/=v,g/=v,_/=v):(h=0,g=0,_=1),a[d]=h,a[d+1]=g,a[d+2]=_}}var Pf=[`source`,`place`,`items`,`upload`,`draw`],Ff=e=>Pf.includes(e),If=()=>performance.now();function Lf(e=If){let t=NaN,n=null,r=[],i=t=>{if(!Ff(t))throw Error(`段の名が無い: ${String(t)}`);if(n!==null)throw Error(`段 ${n} の中で段 ${t} を始めた(区間は重ならない)`);n=t;let i=e(),a=!1;return()=>{a||(a=!0,r.push({stage:t,start:i,end:e()}),n=null)}};return{begin(){t=e(),r.length=0,n=null},measure:(e,t)=>{let n=i(e);try{return t()}finally{n()}},measureAsync:(e,t)=>{let n=i(e),r;try{r=t()}catch(e){return n(),Promise.reject(e)}return Promise.resolve(r).finally(n)},enter:i,finish(n){let i=e(),a=Number.isFinite(t)?t:i,o=Object.fromEntries(Pf.map(e=>[e,0]));for(let e of r)o[e.stage]+=e.end-e.start;return{start:a,end:i,total:i-a,stages:o,spans:r.map(e=>({...e})),stitches:n}}}}function Rf(e){let t=e.threadPoints;return typeof t==`number`&&Number.isInteger(t)&&t>=2?t:33}var zf=.02,Bf=Af(Nu,tl,{skeleton:ml,field:ql,fit:ou,across:lu},Eu(e=>fetch(e)),el),Vf=null,Hf=0,Uf=null;function Wf(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function Gf(e,t){return e.width===t.width&&e.height===t.height&&Object.is(e.scale,t.scale)&&Wf(e.strokeOf,t.strokeOf)&&Wf(e.over,t.over)&&Wf(e.under,t.under)&&Wf(e.pair,t.pair)}function Kf(e,t){return e===null||t===null?e===t:Object.is(e[1],t[1])&&(e[0]===t[0]||Gf(e[0],t[0]))}var qf={"no-pair":`下の対が無い`,many:`下の対が多い`,self:`同じ画の交わり`,section:`断面が取れない`,bend:`折れが上限以上`,band:`帯が取れない`,transitive:`併せが自身と交わる`,component:`併せの成分が割れる`};function Jf(e){if(!e)return null;let t=0,n=[];for(let r of Object.keys(qf)){let i=e[r]??0;i>0&&(t+=i,n.push(`${qf[r]} ${i}`))}return t>0?`重ねられず、重ねないで縫った交わりが ${t} 個(${n.join(`・`)})`:null}var Yf={noData:`データが無い`,loadFailed:`データを読めない`,fitFailed:`当てはめられない`,fieldSplit:`場で画が割れる`};function Xf(e,t){let n=[...e===void 0?[]:[e],...t];return n.length>0?n.join(`。`):null}function Zf(e){if(!e)return null;let t=0,n=[];for(let r of Object.keys(Yf)){let i=e[r]??0;i>0&&(t+=i,n.push(`${Yf[r]} ${i}`))}return t>0?`書き順のデータを使えず、字の輪郭で分けた字が ${t} 個(${n.join(`・`)})`:null}function Qf(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1){let r=e[n],i=t[n];if(!Object.is(r.a.x,i.a.x)||!Object.is(r.a.y,i.a.y)||!Object.is(r.b.x,i.b.x)||!Object.is(r.b.y,i.b.y))return!1}return!0}function $f(e,t){if(e===void 0||t===void 0)return e===t;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(!Object.is(e[n],t[n]))return!1;return!0}var ep=null,tp=new Map;function np(e){ep=e}function rp(){return ep}function ip(e){if(ep===null||ep===J.material)return J;let t=tp.get(ep);return t||(t={...J,material:ep},tp.set(ep,t)),t}function ap(e,t){let n=e.view?{...t,view:e.view}:t;if(!e.mesh)return n;let{cameraFov:r,threadWiden:i,threadMinRadius:a,tuckRatio:o}=e.resolved;return{...n,...e.printLines?{print:{contours:op,lines:e.printLines,width:e.resolved.printWidth,color:e.resolved.printColor,opacity:e.resolved.printOpacity,offsetX:e.offsetX,offsetY:e.offsetY}}:e.printContours?{print:{contours:e.printContours,color:e.resolved.printColor,opacity:e.resolved.printOpacity,offsetX:e.offsetX,offsetY:e.offsetY}}:{},mesh:{cameraFov:r,threadWiden:i,threadMinRadius:a,tuckRatio:o}}}var op=Object.freeze([]),sp=null;function cp(e){sp=e}function lp(e,t){return t===`off`?{count:0,start:new Uint32Array(1),center:new Float64Array,shadow:new Float64Array,normal:new Float64Array,lightSide:new Float64Array,...e.band===void 0?{}:{band:new Float64Array,bandNormal:new Float64Array}}:e}var up=new WeakMap,dp;function fp(){return dp??=new Promise(e=>{let t=globalThis.requestAnimationFrame;typeof t==`function`?t.call(globalThis,()=>e()):e()}),dp}function pp(){return new Promise(e=>{if(typeof MessageChannel==`function`){let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),e()},t.port2.postMessage(null)}else typeof setTimeout==`function`?setTimeout(e,0):e()})}function mp(e,t){let n=t/2,r={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0};for(let t of e)for(let e of[...t.center,...t.shadow])r.minX=Math.min(r.minX,e.x-n),r.minY=Math.min(r.minY,e.y-n),r.maxX=Math.max(r.maxX,e.x+n),r.maxY=Math.max(r.maxY,e.y+n);if(Number.isFinite(r.minX+r.minY+r.maxX+r.maxY))return{x:(r.minX+r.maxX)/2,y:(r.minY+r.maxY)/2}}function hp(e){let t=e.getContext(`webgl2`);if(t){let e=t.getParameter(t.READ_FRAMEBUFFER_BINDING);t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.bindFramebuffer(t.READ_FRAMEBUFFER,e)}else e.getContext(`2d`)?.getImageData(0,0,1,1)}var gp;function _p(e){gp=e,window.__textweaving&&(window.__textweaving.setCamera=e)}var vp=(e,t,n)=>({x:e.x+t,y:e.y+n});function yp(e){return Number.isFinite(e)&&e>0?Math.min(e,2):1}function bp(e,t){return typeof e!=`number`||Number.isNaN(e)?0:Math.min(t,Math.max(0,e))}function xp(e){return typeof e!=`number`||!Number.isFinite(e)||e<=0?1:Math.min(e,2)}function Sp(e,t){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:t}function Cp(e,t,n){return typeof e!=`number`||!Number.isFinite(e)?n:Math.min(t,Math.max(0,e))}function wp(e){return{smax:Cp(e.wireSmax,1,Ce),lref:Sp(e.wireLref,80),alignScale:Sp(e.alignScale,60)}}var Tp=/^#[0-9a-f]{6}$/i;function Ep(e){return Sp(e.bandWidth,J.bandWidth)}function Dp(e){return e.section===`band`}function Op(e){return Dp(e)?0:e.width}function kp(e){return Dp(e)?Ep(e):e.width}function Ap(e){return e.stretchMode!==`absolute`}function jp(e){return typeof e.stretchUnit==`number`&&Number.isFinite(e.stretchUnit)?e.stretchUnit:J.stretchUnit}function Mp(e,t,n,r){if(Ap(r)||e===0)return e;let i=a(t,n),o=e*jp(r)/i;return Number.isFinite(o)&&o>0?o:0}function Np(e,t,n){return Math.max(2,Mp(2,e,t,n))}function Pp(e){return Math.max(0,s(e.pitch,Op(e),e.elevation,e.shadowRatio))}function Fp(e,t,n){if(t.stitchLayout!==`line`&&t.heightMode!==`free`)return f(e,n,t.k);let r=t.k*e;if(!Number.isFinite(r)||!(r>0))return 0;let i=t.heightMax;return typeof i!=`number`||Number.isNaN(i)?r:Math.max(0,Math.min(r,i))}function Ip(e,t){let n=new Float64Array(e.length);if(!Ap(t)){let e=jp(t);return n.fill(e>0?e:0)}let r=Pp(t);for(let i=0;i<e.length;i+=1){let o=e[i],s=Math.hypot(o.b.x-o.a.x,o.b.y-o.a.y);n[i]=a(o,Fp(s,t,r))}return n}function Lp(e){return e.stretchTiming===`section`?{...e,stretchTiming:`smooth`,stretchGroup:`section`,stretchOrder:`together`}:e}function Rp(e){let t=d(e.material)?e.material:`standard`,n=zp(e,t);for(let e of Object.keys(n)){let r=h(e);r!==null&&r!==t&&delete n[e]}let r=e,i=(t===`standard`?void 0:v(t)?.ui)?.normalize(r);return i?Object.assign(n,i):n}function zp(e,t){let n=r(e.model)===r(`bezier`)?`bezier`:e.model,i=Number.isFinite(e.gravityAlpha)?e.gravityAlpha:J.gravityAlpha,a=Number.isFinite(e.gravityBeta)?e.gravityBeta:J.gravityBeta,o=2*Math.PI,s=wp(e);return{...e,linePlace:e.linePlace===`corner`?`corner`:`even`,printShow:e.printShow===`on`?`on`:`off`,threadShow:e.threadShow===`off`?`off`:`on`,printColor:Tp.test(e.printColor)?e.printColor:J.printColor,printOpacity:Number.isFinite(e.printOpacity)?e.printOpacity:J.printOpacity,printWidth:Number.isFinite(e.printWidth)?e.printWidth:J.printWidth,stretch:bp(e.stretch,2),stretchMode:Ap(e)?`ratio`:`absolute`,stretchUnit:jp(e),twist:bp(e.twist,A),cameraTilt:bp(e.cameraTilt,A),cameraTurn:Number.isFinite(e.cameraTurn)?e.cameraTurn:J.cameraTurn,cameraZoom:Sp(e.cameraZoom,J.cameraZoom),cameraDragTilt:Number.isFinite(e.cameraDragTilt)?e.cameraDragTilt:J.cameraDragTilt,cameraDragTurn:Number.isFinite(e.cameraDragTurn)?e.cameraDragTurn:J.cameraDragTurn,cameraWheelZoom:Number.isFinite(e.cameraWheelZoom)?e.cameraWheelZoom:J.cameraWheelZoom,cameraPanX:Number.isFinite(e.cameraPanX)?e.cameraPanX:J.cameraPanX,cameraPanY:Number.isFinite(e.cameraPanY)?e.cameraPanY:J.cameraPanY,cameraFov:Number.isFinite(e.cameraFov)?e.cameraFov:J.cameraFov,threadWiden:Number.isFinite(e.threadWiden)?e.threadWiden:J.threadWiden,threadMinRadius:Number.isFinite(e.threadMinRadius)?e.threadMinRadius:J.threadMinRadius,tuckRatio:Number.isFinite(e.tuckRatio)?e.tuckRatio:J.tuckRatio,gravityAlpha:(i%o+o)%o,gravityBeta:Math.min(Math.PI/2,Math.max(0,a)),align:bp(e.align,1),phiMax:bp(e.phiMax,be),phiRef:xp(e.phiRef),model:n,lightAzimuth:Number.isFinite(e.lightAzimuth)?e.lightAzimuth:J.lightAzimuth,stretchDuration:Sp(e.stretchDuration,J.stretchDuration),stretchTiming:e.stretchTiming===`duration`||e.stretchTiming===`smooth`?e.stretchTiming:`speed`,stretchGroup:e.stretchGroup===`section`?`section`:`all`,stretchSpeed:Sp(e.stretchSpeed,J.stretchSpeed),stretchSmoothAccel:Number.isFinite(e.stretchSmoothAccel)?e.stretchSmoothAccel:J.stretchSmoothAccel,stretchSmoothDecay:Number.isFinite(e.stretchSmoothDecay)?e.stretchSmoothDecay:J.stretchSmoothDecay,stretchSmoothSnap:Number.isFinite(e.stretchSmoothSnap)?e.stretchSmoothSnap:J.stretchSmoothSnap,stretchSectionLag:Number.isFinite(e.stretchSectionLag)?e.stretchSectionLag:J.stretchSectionLag,stretchOrder:e.stretchOrder===`together`?`together`:`sequence`,stretchLineDuration:Sp(e.stretchLineDuration,J.stretchLineDuration),stitchStyle:e.stitchStyle===`hand`?`hand`:`machine`,stretchPull:Number.isFinite(e.stretchPull)?e.stretchPull:J.stretchPull,stretchPullDelay:Number.isFinite(e.stretchPullDelay)?e.stretchPullDelay:J.stretchPullDelay,wireSmax:s.smax,wireLref:s.lref,alignScale:s.alignScale,section:Dp(e)?`band`:`round`,bandWidth:Ep(e),bandFront:Tp.test(e.bandFront)?e.bandFront:J.bandFront,bandBack:Tp.test(e.bandBack)?e.bandBack:J.bandBack,bandThickness:Number.isFinite(e.bandThickness)?e.bandThickness:J.bandThickness,material:t,fuzzAmount:Number.isFinite(e.fuzzAmount)?e.fuzzAmount:J.fuzzAmount,fuzzLength:Number.isFinite(e.fuzzLength)?e.fuzzLength:J.fuzzLength,fuzzCurl:Number.isFinite(e.fuzzCurl)?e.fuzzCurl:J.fuzzCurl,fuzzLean:Number.isFinite(e.fuzzLean)?e.fuzzLean:J.fuzzLean,fuzzWidth:Number.isFinite(e.fuzzWidth)?e.fuzzWidth:J.fuzzWidth,fuzzOpacity:Number.isFinite(e.fuzzOpacity)?e.fuzzOpacity:J.fuzzOpacity,fuzzRootDark:Number.isFinite(e.fuzzRootDark)?e.fuzzRootDark:J.fuzzRootDark,fuzzTolerance:Number.isFinite(e.fuzzTolerance)?e.fuzzTolerance:J.fuzzTolerance,shadowPenumbraDownscale:Number.isFinite(e.shadowPenumbraDownscale)?e.shadowPenumbraDownscale:J.shadowPenumbraDownscale,shadowCoreDownscale:Number.isFinite(e.shadowCoreDownscale)?e.shadowCoreDownscale:J.shadowCoreDownscale,fuzzShadow:Number.isFinite(e.fuzzShadow)?e.fuzzShadow:J.fuzzShadow,fuzzShadowDownscale:Number.isFinite(e.fuzzShadowDownscale)?e.fuzzShadowDownscale:J.fuzzShadowDownscale,fuzzShadowTolerance:Number.isFinite(e.fuzzShadowTolerance)?e.fuzzShadowTolerance:J.fuzzShadowTolerance,fuzzShadowTaps:Number.isFinite(e.fuzzShadowTaps)?e.fuzzShadowTaps:J.fuzzShadowTaps,fuzzFlowReach:Number.isFinite(e.fuzzFlowReach)?e.fuzzFlowReach:J.fuzzFlowReach,fuzzHoleWindow:Number.isFinite(e.fuzzHoleWindow)?e.fuzzHoleWindow:J.fuzzHoleWindow,plyMode:e.plyMode===`normal`?`normal`:`shade`,plyProfile:e.plyProfile===`notch`||e.plyProfile===`scallop`?e.plyProfile:`wave`,plyGain:Number.isFinite(e.plyGain)?e.plyGain:J.plyGain,plyNotch:Number.isFinite(e.plyNotch)?e.plyNotch:J.plyNotch,light:{dir:S(e.lightAzimuth),elevation:e.elevation}}}function Bp(e,t,n,r,i,a,o,s=0,c=1/0){let l={dir:n.light.dir,elevation:n.elevation},u=Pp(n),d=bp(n.phiMax,be),f=bp(n.twist,A),p=bp(n.align,1),m=wp(n),h=2*Math.PI,g={alpha:(n.gravityAlpha%h+h)%h,beta:Math.min(Math.PI/2,Math.max(0,n.gravityBeta))};s===0&&r.reserve?.(t.length);let _=0;for(let h=s;h<t.length;h+=1){let s=t[h],v=bp(i===void 0?n.stretch:i[h],2);if(o){let e=h*4;if(o.valid[h]===1&&Object.is(o.e[h],v)&&Object.is(o.ends[e],s.a.x)&&Object.is(o.ends[e+1],s.a.y)&&Object.is(o.ends[e+2],s.b.x)&&Object.is(o.ends[e+3],s.b.y))continue}if(_>=c)return h;if(_+=1,o){let e=h*4;o.valid[h]=1,o.e[h]=v,o.ends[e]=s.a.x,o.ends[e+1]=s.a.y,o.ends[e+2]=s.b.x,o.ends[e+3]=s.b.y}let y=Math.hypot(s.b.x-s.a.x,s.b.y-s.a.y),b=e.start[h],x=e.start[h+1]-b,S=Fp(y,n,u),C=Mp(v,s,S,n),w=Ap(n)?void 0:Np(s,S,n);r.shapeInto(s,{e:C,H:S,p:n.p,n:x,phiMax:d,eRef:xp(n.phiRef),tau:a===void 0?f*jf(s):a,twist:f,gravity:g,align:p,...m,...w===void 0?{}:{eMax:w}},e.center,b*3);let T=Math.tan(l.elevation);for(let t=0;t<x;t+=1){let n=b+t,r=b+(t===0?0:t-1),i=b+(t===x-1?t:t+1),a=e.center[i*3]-e.center[r*3],o=e.center[i*3+1]-e.center[r*3+1],s=Math.hypot(a,o),c=-o/s,u=a/s;e.normal[n*2]=c,e.normal[n*2+1]=u,Up(e,n,l.dir,T),e.lightSide[n]=l.dir.x*c+l.dir.y*u}e.band&&e.bandNormal&&Nf(e.center,b,x,s,e.band,e.bandNormal)}return t.length}var Vp=32;async function Hp(e,t,n,r,i,a,o,s=()=>!0){let c=0;for(;;){if(c=Bp(e,t,n,r,i,a,o,c,Vp),c>=t.length)return!0;if(await pp(),!s())return!1}}function Up(e,t,n,r){let i=e.center[t*3],a=e.center[t*3+1],o=e.center[t*3+2];if(o===0)e.shadow[t*2]=i,e.shadow[t*2+1]=a;else{let s=o/r;e.shadow[t*2]=i-n.x*s,e.shadow[t*2+1]=a-n.y*s}}function Wp(e,t,n){let r=Dp(t),i=(r?Ep(t):t.width)/2,a=r?Math.max(0,Number.isFinite(t.bandThickness)?t.bandThickness:0)+zf:2*i;return{center:e.center,start:e.start,count:e.count,candidates:n.candidates,press:n.press,radius:i,clearance:a}}function Gp(e,t,n,r,i,a){let o=a(Wp(e,r,i));if(!o.ok)return;let s=e.start[e.count];if(o.s.length<s||o.lift.length<s)return;let{s:c,lift:l}=o,u=Math.tan(r.elevation),d=r.light.dir;for(let n=0;n<s;n+=1){let r=c[n],i=l[n];if(r===1&&i===0)continue;let a=e.center[n*3+2]*r+i;t.center[n*3+2]=a,Up(t,n,d,u)}if(t.band&&t.bandNormal)for(let e=0;e<t.count;e+=1){let r=t.start[e];Nf(t.center,r,t.start[e+1]-r,n[e],t.band,t.bandNormal)}}function Kp(e,t,n){let r=e.start[e.count];for(let i=0;i<r;i+=1)e.center[i*3]+=t,e.center[i*3+1]+=n,e.shadow[i*2]+=t,e.shadow[i*2+1]+=n;e.offsetX=t,e.offsetY=n}function qp(e){return[Rf(e),e.model,e.section,e.bandWidth,e.light.dir.x,e.light.dir.y,e.lightAzimuth,e.elevation,e.pitch,Op(e),e.shadowRatio,e.k,e.stitchLayout,e.heightMode,e.heightMax,e.p,e.phiMax,e.phiRef,e.twist,e.align,e.wireSmax,e.wireLref,e.alignScale,e.gravityAlpha,e.gravityBeta,e.stretchMode,e.stretchUnit]}function Jp(e,t){if(!e||e.length!==t.length)return!1;for(let n=0;n<t.length;n+=1)if(!Object.is(e[n],t[n]))return!1;return!0}var Yp=6,Xp=[],Zp=[];function Qp(e,t){if(e.candidates!==t.candidates||!Object.is(e.press,t.press)||!Object.is(e.radius,t.radius)||!Object.is(e.clearance,t.clearance)||e.count!==t.count)return!1;let n=e.count>0?e.start[e.count]:0;if((t.count>0?t.start[t.count]:0)!==n)return!1;for(let n=0;n<=e.count;n+=1)if(e.start[n]!==t.start[n])return!1;for(let r=0;r<n*3;r+=1)if(!Object.is(e.center[r],t.center[r]))return!1;return!0}function $p(e,t){if(!t.ok)return;let n=Xp.findIndex(t=>Qp(t.job,e));n>=0&&Xp.splice(n,1),Xp.push({job:e,result:t}),Xp.length>Yp&&Xp.shift()}function em(e){for(let t=Xp.length-1;t>=0;--t)if(Qp(Xp[t].job,e))return Xp[t].result}function tm(e){let t=e.count>0?e.start[e.count]:0;for(let n=Xp.length-1;n>=0;--n){let{job:r,result:i}=Xp[n];if(r.candidates===e.candidates&&r.count===e.count&&!((r.count>0?r.start[r.count]:0)!==t||i.s.length<t||i.lift.length<t))return i}}function nm(e=eu,t=e===eu?e=>tu(e):async t=>e(t)){let n={},i={},a=0,o=(e,t)=>{let n=e*t;return a+=5,{count:e,start:new Uint32Array(e+1),center:new Float64Array(n*3),shadow:new Float64Array(n*2),normal:new Float64Array(n*2),lightSide:new Float64Array(n)}},s=(e,t)=>{t?e.band&&e.bandNormal&&e.band.length===e.center.length||(e.band=new Float64Array(e.center.length),e.bandNormal=new Float64Array(e.center.length),a+=2):(e.band=void 0,e.bandNormal=void 0)},c=(e,t,n)=>e!==void 0&&e.count===t&&e.lightSide.length===t*n,l=(e,t,n,r,i=!0)=>{i&&!c(e.out,t,n)&&(e.out=o(t,n)),c(e.base,t,n)&&e.memo||(e.base=o(t,n),e.memo={e:new Float64Array(t),ends:new Float64Array(t*4),valid:new Uint8Array(t)},e.key=void 0);let{base:l,memo:u}=e;r?l.band&&l.bandNormal&&l.band.length===l.center.length||(l.band=new Float64Array(l.center.length),l.bandNormal=new Float64Array(l.center.length),a+=2,u.valid.fill(0)):(l.band=void 0,l.bandNormal=void 0),i&&s(e.out,r)},u=(e,t,n)=>{let r=Rf(n);l(e,t.length,r,Dp(n));let i=e.base,a=e.out,o=e.memo,s=qp(n);Jp(e.key,s)||o.valid.fill(0),e.key=s;for(let e=0;e<=t.length;e+=1)i.start[e]=e*r;return{base:i,out:a,memo:o}},d=(e,t,n,r,i,a)=>(t.start.set(e.start),t.center.set(e.center),t.shadow.set(e.shadow),t.normal.set(e.normal),t.lightSide.set(e.lightSide),t.band&&t.bandNormal&&e.band&&e.bandNormal&&(t.band.set(e.band),t.bandNormal.set(e.bandNormal)),i&&i.overlap===`stack`&&Gp(e,t,n,r,i,a),t),f=(e,t,i,a,o)=>{let s=u(n,e,t);return Bp(s.base,e,t,r(t.model),i,void 0,s.memo),d(s.base,s.out,e,t,a,o)},p=(e,t,r)=>{let a=n.base,o=n.memo;if(!c(a,e,t)||!o||a.band!==void 0!==r)return;l(i,e,t,r,!1);let s=i.base,u=i.memo;s.start.set(a.start),s.center.set(a.center),s.shadow.set(a.shadow),s.normal.set(a.normal),s.lightSide.set(a.lightSide),r&&a.band&&a.bandNormal&&s.band&&s.bandNormal&&(s.band.set(a.band),s.bandNormal.set(a.bandNormal)),u.e.set(o.e),u.ends.set(o.ends),u.valid.set(o.valid),i.key=n.key},m=async(e,t,n)=>{p(e.length,Rf(t),Dp(t));let a=u(i,e,t);return await Hp(a.base,e,t,r(t.model),n,void 0,a.memo),a},h=(e,t,r)=>{let a=n;n=i,i=a,l(i,e,t,r,!1),c(i.out,e,t)||(i.out=o(e,t),s(i.out,r))},g=Promise.resolve(),_=0,v=async(n,r,i,a)=>{let o=await m(n,r,i),s=e;if(a&&a.overlap===`stack`){let e;if(d(o.base,o.out,n,r,a,t=>(e=t,{ok:!1,reason:`積みは後で求める`})),e){let n=e,r=Float64Array.from(n.center),i=await t(n);$p({...n,center:r,start:Uint32Array.from(n.start)},i),s=()=>i}}let c=d(o.base,o.out,n,r,a,s);return h(n.length,Rf(r),Dp(r)),c};return{build(t,n,r,i){return f(t,n,r,i,e)},buildAsync(e,t,n,r){let i=_>0;_+=1;let a=g.then(async()=>(i&&await pp(),v(e,t,n,r)));return g=a.then(()=>{--_},()=>{--_}),a},buildCached(n,r,i,a,o){return!a||a.overlap!==`stack`?f(n,r,i,a,e):f(n,r,i,a,e=>{let n=em(e);if(n)return n;let r={...e,center:Float64Array.from(e.center),start:Uint32Array.from(e.start)};return Zp.some(e=>Qp(e,r))||(Zp.push(r),Promise.resolve().then(()=>t(r)).then(e=>{$p(r,e),o?.()}).catch(e=>console.error(e)).finally(()=>{let e=Zp.indexOf(r);e>=0&&Zp.splice(e,1)})),tm(e)??{ok:!1,reason:`積みの持ち上げはまだ求まっていない`}})},get allocations(){return a}}}function rm(e){return e.map(e=>({center:e.center.map(e=>({x:e.x,y:e.y,z:e.z})),shadow:e.shadow.map(e=>({x:e.x,y:e.y})),normal:e.normal.map(e=>({x:e.x,y:e.y})),lightSide:e.lightSide.slice()}))}function im(e){let t=[];for(let n=0;n<e.count;n+=1){let r=[],i=[],a=[],o=[];for(let t=e.start[n];t<e.start[n+1];t+=1)r.push({x:e.center[t*3],y:e.center[t*3+1],z:e.center[t*3+2]}),i.push({x:e.shadow[t*2],y:e.shadow[t*2+1]}),a.push({x:e.normal[t*2],y:e.normal[t*2+1]}),o.push(e.lightSide[t]);t.push({center:r,shadow:i,normal:a,lightSide:o})}return t}function am(e,t){let n=e*t,r={count:e,start:new Uint32Array(e+1),center:new Float64Array(n*3),shadow:new Float64Array(n*2),normal:new Float64Array(n*2),lightSide:new Float64Array(n)};for(let n=0;n<=e;n+=1)r.start[n]=n*t;return r}async function om(e,t,n,r,i){let a=am(e.length,Rf(t));return await Hp(a,e,t,n,r,i),im(a)}var sm=0,cm,lm=new WeakMap;function um(){return Promise.resolve()}function dm(e,t){let n=lm.get(t);return n&&n.seq!==e?n.promise:void 0}function fm(e,t){let n=0,r=!1,i=!1,a=!1;e.addEventListener(`webglcontextlost`,()=>{a=!0}),e.addEventListener(`webglcontextrestored`,()=>{a=!1});let o=yo({marks:{cameraPending:()=>t.cameraFallback===!0&&(i||t.renderer.cameraLinkPending?.()===!0),warmPending:()=>t.renderer.warmPending?.()===!0},redraw:()=>pm(t.resolved,e,t.stretches).catch(e=>console.error(e))}),s=()=>{r||a||!o.armed()||typeof requestAnimationFrame!=`function`||(r=!0,requestAnimationFrame(c))},c=()=>{r=!1,!o.armed()||a||e.isConnected===!1||dm(n,e)||(!yh()&&!t.snapshot?.playing&&o.tick(),s())};return e=>{n=e,i=!0,o.afterDraw(),i=!1,s()}}function pm(e,t,n){sm+=1;let r=sm,i=t??(typeof document<`u`?document.querySelector(`canvas`):null),a=mm(r,e,t,n);return cm={seq:r,promise:a},i&&lm.set(i,{seq:r,promise:a}),a}async function mm(e,t,n,i){if(typeof document>`u`||typeof window>`u`)throw Error(`drawTextWeaving requires a browser DOM`);let a=n??document.querySelector(`canvas`);if(!a)throw Error(`The page needs a canvas element`);let o=!up.has(a);o&&await fp();let s=Lf();s.begin();let c=Rp(t),{light:u,...d}=c,f=sp?.q??null,p;try{p=await Bf.get({...c,strokeDataVersion:vu,lineSvg:f},s)}catch(t){let n=cm;if(Zo(t)&&n&&n.seq!==e)return n.promise;throw t}let m=dm(e,a);if(m)return m;let{build:h,stitches:g,bounds:_,flow:v,fallback:y,stack:b,crossFallbacks:x,dataFallbacks:S,dataChars:C,lineSourceFallback:w,lineSvgNote:T,lineStitchNote:E,printLines:D}=p;o&&await pp();let k=c.printShow===`on`?D:void 0,A=c.printShow===`on`&&!D?await s.measureAsync(`source`,()=>Bf.outline(c.text,c.font)):void 0,j=A?dm(e,a):void 0;if(j)return j;let M=c.stitchLayout===`line`&&c.lineSource===`svg`,N=b;N&&(Uf&&Gf(Uf,N)?N=Uf:Uf=N);let P=N&&c.strokeOverlap===`stack`?{overlap:`stack`,press:c.strokeOverlapPress,candidates:N}:void 0,F=P?[P.candidates,P.press]:null,I=v;if(!I){Vf?.builds!==h&&(Vf={builds:h,orders:{}});let e=c.stitchStyle===`hand`?`hand`:`machine`;I=Vf.orders[e],I||(I=s.measure(`items`,()=>Pu(g,c.angle,c.pitch,e)),Vf.orders[e]=I,Hf+=1)}let L=I.order,R=up.get(a),z=R?.itemsStage??nm(),B=i!==void 0&&i.length===g.length?Float64Array.from(i,e=>bp(e,2)):void 0,V=qp(c),H=kp(c),U=[...V,H],ee=R?.zeroCache,W;if(ee&&Qf(ee.stitches,g)&&Jp(ee.key,U))W=ee;else{W=await s.measureAsync(`items`,async()=>{let e=await om(g,c,r(c.model),g.map(()=>0),0);return{stitches:g,key:U,center:mp(e,H)}});let t=dm(e,a);if(t)return t;R=up.get(a)}o&&await pp();let G=yp(window.devicePixelRatio),te=window.innerWidth,ne=window.innerHeight,re={cssW:te,cssH:ne,dpr:G,scale:1},ie=c.cameraTilt,ae=c.cameraTurn,oe=c.cameraZoom,se=W.center,{offsetX:K,offsetY:ce,center:le}=eo({zeroCenter:se,viewportWidth:te,viewportHeight:ne,panX:c.cameraPanX,panY:c.cameraPanY,devicePixelRatio:G}),ue=R?.itemsCache,de;if(ue&&Qf(ue.stitches,g)&&Jp(ue.key,V)&&Object.is(ue.stretch,c.stretch)&&$f(ue.stretches,B)&&Object.is(ue.offsetX,K)&&Object.is(ue.offsetY,ce)&&Kf(ue.stackKey,F))de=ue;else{let t=await s.measureAsync(`items`,async()=>{let e=await z.buildAsync(g,c,B,P);return Kp(e,K,ce),e}),n=dm(e,a);if(n){let e=up.get(a);return e&&e.itemsStage===z&&e.itemsCache&&e.itemsCache.typed!==t&&(e.itemsCache=void 0),n}R=up.get(a),de={stitches:g,key:V,stretch:c.stretch,stretches:B,offsetX:K,offsetY:ce,stackKey:F,typed:t,items:s.measure(`items`,()=>im(t))}}let fe=de.typed,pe=de.items,q=R;!q&&o&&(await pp(),q=up.get(a));let me=!1;if(!q){me=!0;let e,t=!0,n=!1;try{let t=a;e=Qa(a,{...re,nonBlockingPrograms:!0,onProgramsRedrawn:()=>t.dispatchEvent(new Event(Cm)),inputPending:Eh,drawRequested:()=>_h,inputSign:Th,playing:()=>up.get(t)?.snapshot?.playing===!0}),n=!0}catch{e=vo(a,re),t=!1}q={renderer:e,webgl:t,viewportWidth:te,viewportHeight:ne,dpr:G,rendererBuilds:1,stretchFrameSeq:0,itemsStage:z,localStitches:g,resolved:c,typedItems:fe,offsetX:0,offsetY:0,printContours:A?.contours,printLines:k,...n?{mesh:!0}:{}},up.set(a,q)}me&&await pp();let he=q.webgl?ie:0,J=q.webgl?ae:0,ge=q.webgl?oe:1,_e=he!==0||J!==0||ge!==1,ve=q.mesh!==void 0;q.renderer.resize(re),R&&(q.viewportWidth=te,q.viewportHeight=ne,q.dpr=G);let ye=_e||ve?{tilt:he,turn:J,zoom:ge,center:le}:void 0,be={x:_.x+K,y:_.y+ce,w:_.w,h:_.h},xe=q.stitchesCache,Se=xe&&xe.local===de.stitches&&Object.is(xe.offsetX,K)&&Object.is(xe.offsetY,ce)?xe.stitches:s.measure(`items`,()=>g.map(({a:e,b:t})=>({a:vp(e,K,ce),b:vp(t,K,ce)})));q.stitchesCache={local:de.stitches,offsetX:K,offsetY:ce,stitches:Se},a.style.position=`fixed`,a.style.left=`0px`,a.style.top=`0px`,a.style.transform=`none`;let Y=v&&c.stitchLayout===`stroke`&&c.strokeSource===`kanjivg`,Ce={bounds:be,offsetX:K,offsetY:ce,params:d,stitches:Se,items:pe,display:{scale:1,dpr:G,cssW:te,cssH:ne},view:{tilt:he,turn:J,zoom:ge,center:le},stitchBuilds:h,printShow:c.printShow,threadShow:c.threadShow,outlineBuilds:Bf.outlineBuilds,stitchOrder:L,stitchSectionStarts:I.starts,stitchOrderBuilds:Hf,stitchLayout:v?c.stitchLayout===`stroke`?`stroke`:c.stitchLayout===`line`?`line`:`flow`:`flat`,stitchLayoutNote:y??null,lineSource:v&&c.stitchLayout===`line`&&D?`svg`:`text`,lineSourceNote:c.stitchLayout===`line`?Xf(M?w:void 0,[...T===void 0?[]:[T],...E===void 0?[]:[E],...M?sp?.notes??[]:[]]):null,strokeOverlapNote:P?Jf(x):null,strokeSourceNote:Y?Zf(S):null,strokeSourceDataChars:Y?C??null:null,rendererBuilds:q.rendererBuilds,animFrames:window.__textweaving?.animFrames??0,playing:window.__textweaving?.playing??!1,typedAllocations:z.allocations,wireClamps:O().clamps,wireUnconverged:O().unconverged,peek:()=>rm(pe),stretches:()=>lh(q),...gp?{setCamera:gp}:{},stageTimes:void 0};q.stretches=B,q.stretchFrameSeq+=1,q.stack=P,q.localStitches=g,q.resolved=c,q.typedItems=fe,q.zeroCache=W,q.itemsCache=de,q.offsetX=K,q.offsetY=ce,q.printContours=A?.contours,q.printLines=k,q.view=ye,q.snapshot=Ce,q.lineSvgRead=f!==null;let we=ap(q,l(c)),Te=Nm(q,Ce.stitchLayout),Ee=Te&&q.renderer.drawCamera?.(sh(q,fe,de,B,L,I.starts),we,de,s)===!0;if(q.cameraFallback=Te&&!Ee&&q.renderer.cameraPending?.()===!0,!Ee){let e=oh(q,fe,B,L,I.starts);q.renderer.drawTyped(lp(e,c.threadShow),we,s)}if((q.watchAfterDraw??=fm(a,q))(e),window.__textweavingStageSync===!0&&s.measure(`draw`,()=>hp(a)),Ce.stageTimes=s.finish(Se.length),window.__textweaving=Ce,dh(q)){let e=zm(q);e.gpu&&Hm(q,e)}return kh(q),Ce}function hm(e){let t=e??document.querySelector(`canvas`);if(t)return up.get(t)?.webgl}function gm(e){let t=e??document.querySelector(`canvas`);return t?up.get(t)?.snapshot?.strokeOverlapNote??null:null}function _m(e){let t=e??document.querySelector(`canvas`);return t?up.get(t)?.snapshot?.strokeSourceNote??null:null}function vm(e){let t=e??document.querySelector(`canvas`);return t?up.get(t)?.snapshot?.strokeSourceDataChars??null:null}function ym(e){let t=e??(typeof document>`u`?null:document.querySelector(`canvas`));if(t)return up.get(t)?.snapshot?.lineSource}function bm(e){let t=e??(typeof document>`u`?null:document.querySelector(`canvas`));if(t)return up.get(t)?.lineSvgRead}function xm(e){let t=e??(typeof document>`u`?null:document.querySelector(`canvas`));return t?up.get(t)?.snapshot?.lineSourceNote??null:null}function Sm(e){let t=e??document.querySelector(`canvas`);return t?up.get(t)?.snapshot?.stitchLayoutNote??null:null}var Cm=`textweaving:programs-redrawn`;function wm(e){let t=e??document.querySelector(`canvas`);return(t?up.get(t):void 0)?.renderer.whenProgramsSettled?.()??Promise.resolve()}var Tm=()=>{let e=document.querySelector(`canvas`);return e?up.get(e)?.renderer:void 0};typeof window<`u`&&typeof document<`u`&&(window.__textweavingProbe={whenProgramsSettled:()=>wm(),warmPending:()=>Tm()?.warmPending?.()===!0,firstImageAt:()=>{let e=Tm()?.firstImageAt?.();return typeof e==`number`?e:null},setPassProbe:e=>{let t=Tm();return t?.setPassProbe?(t.setPassProbe(e),!0):!1}});function Em(e){let t=e??document.querySelector(`canvas`);return t?up.get(t)?.renderer.hairNote?.()??null:null}function Dm(e){let t=e??document.querySelector(`canvas`);return t?up.get(t)?.renderer.hairLayerNote?.()??null:null}function Om(e){let t=e??document.querySelector(`canvas`);return t?up.get(t)?.renderer.materialNote?.()??null:null}function km(e,t){let n=t??document.querySelector(`canvas`);if(!n)return;let r=up.get(n);r?.snapshot&&(r.snapshot.playing=e)}var Am=Float64Array.from({length:9},(e,t)=>t===8?2:2*(t/8)**2);function jm(e){if(!Ap(e))return Am;let t=xp(e.phiRef);return!(t>0&&t<2)||Am.some(e=>Math.abs(e-t)<=1e-9)?Am:Float64Array.from([...Am,t].sort((e,t)=>e-t))}function Mm(e){return e.mesh===!0&&e.renderer.drawStretch!==void 0&&e.snapshot!==void 0&&e.resolved.threadShow!==`off`}function Nm(e,t){return e.mesh===!0&&e.renderer.drawCamera!==void 0&&t===`line`&&e.stack===void 0&&e.resolved.threadShow!==`off`}var Pm=64,Fm=0;function Im(e){if(e.stack!==void 0)return!1;let t=Lm(e.resolved);return t!==void 0&&e.renderer.stretchGpuUsable?.(t)===!0}function Lm(e){let t=e.model;return t===`wire`||t===`bezier`||t===`catenary`||t===`arch`?t:void 0}function Rm(e){return Number.isFinite(e.p)&&e.p>0?e.p:1}function zm(e){let t=e.stack,n=[...qp(e.resolved),t?.candidates??null,t?.press??null,Im(e)],r=e.stretchJob;if(r&&Jp(r.key,n)&&Object.is(r.offsetX,e.offsetX)&&Object.is(r.offsetY,e.offsetY)&&Qf(r.stitches,e.localStitches))return r.stitches=e.localStitches,r;r?.controller.abort();let i={stitches:e.localStitches,key:n,offsetX:e.offsetX,offsetY:e.offsetY,steps:(function*(){})(),controller:new AbortController};if(n[n.length-1]===!0)for(i.steps=Um(i,e.resolved);!i.steps.next().done;);else i.steps=Wm(i,e.resolved,t);return e.stretchJob=i,i}var Bm=8;function Vm(e,t){let n=e.stitches,r=n.length,i=Pp(t),o=bp(t.align,1),{alignScale:s}=wp(t),c=t.model===`wire`,l=bp(t.twist,A),u=new Float32Array(r*Bm);for(let d=0;d<r;d+=1){let r=n[d],f=Fp(Math.hypot(r.b.x-r.a.x,r.b.y-r.a.y),t,i),p=d*Bm;u[p]=r.a.x+e.offsetX,u[p+1]=r.a.y+e.offsetY,u[p+2]=r.b.x-r.a.x,u[p+3]=r.b.y-r.a.y,u[p+4]=c?z(r,{align:o,alignScale:s}):l*jf(r),u[p+5]=c&&Se(r)?1:0,u[p+6]=f,u[p+7]=a(r,f)}return u}function Hm(e,t){t.gpu&&t.inputsSent!==e.renderer&&e.renderer.stretchInputs?.(t.gpu.inputs,Vm(t,e.resolved),t.stitches.length)===!0&&(t.inputsSent=e.renderer)}function*Um(e,t){let n=e.stitches,r=n.length,i=Rf(t),a=jm(t),o=new Float64Array(r*i*3);for(let t=0;t<r;t+=1){let{a:r,b:a}=n[t];o[t*i*3]=r.x+e.offsetX,o[t*i*3+1]=r.y+e.offsetY,o[(t*i+i-1)*3]=a.x+e.offsetX,o[(t*i+i-1)*3+1]=a.y+e.offsetY}let s={count:r,start:Uint32Array.from({length:r+1},(e,t)=>t*i),center:o,shadow:new Float64Array,normal:new Float64Array,lightSide:new Float64Array,offsetX:e.offsetX,offsetY:e.offsetY},c=2*Math.PI,l=wp(t),u=Lm(t)??`wire`,d={model:u,inputs:e,count:r,wire:{model:u,phiMax:bp(t.phiMax,be),p:u===`arch`?Rm(t):t.p,...u===`arch`?{archTable:Float32Array.from(N(Rm(t)))}:{},eRef:xp(t.phiRef),twist:bp(t.twist,A),alpha:(t.gravityAlpha%c+c)%c,beta:Math.min(Math.PI/2,Math.max(0,t.gravityBeta)),smax:l.smax,lref:l.lref,ratio:Ap(t),unit:jp(t),points:i},light:{x:t.light.dir.x,y:t.light.dir.y,tanElevation:Math.tan(t.elevation)},knots:!0};e.gpu=d;let f=Array.from(a,()=>s);e.grid=a,e.levels={levels:f,stretches:a,gpu:{...d,knots:!1}},e.table={levels:f,stretches:a,gpu:d}}function*Wm(e,t,n){let i=e.stitches,a=i.length,o=jm(t),s=o.length,c=Rf(t),{reserve:l,...u}=r(t.model),d=Array.from(o,()=>({count:a,start:Uint32Array.from({length:a+1},(e,t)=>t*c),center:new Float64Array(a*c*3),shadow:new Float64Array(a*c*2),normal:new Float64Array(a*c*2),lightSide:new Float64Array(a*c),offsetX:e.offsetX,offsetY:e.offsetY})),f=Math.min(Pm,Math.max(1,a)),p={count:f,start:Uint32Array.from({length:f+1},(e,t)=>t*c),center:new Float64Array(f*c*3),shadow:new Float64Array(f*c*2),normal:new Float64Array(f*c*2),lightSide:new Float64Array(f*c)};for(let n=0;n<s;n+=1){let r={...t,stretch:o[n]},s=d[n];for(let t=0;t<a;t+=f){let n=Math.min(f,a-t),o={...p,count:n,start:p.start.subarray(0,n+1)};Bp(o,i.slice(t,t+n),r,u),Fm+=n,Kp(o,e.offsetX,e.offsetY),s.center.set(o.center.subarray(0,n*c*3),t*c*3),s.shadow.set(o.shadow.subarray(0,n*c*2),t*c*2),s.normal.set(o.normal.subarray(0,n*c*2),t*c*2),s.lightSide.set(o.lightSide.subarray(0,n*c),t*c),yield}}let m=n?yield*Km(e,t,n,d):void 0;m||(e.grid=o,e.tops=yield*Gm(d,a),e.levels={levels:d,stretches:o},yield);let h=yield*$m(e,t,d,o);if(m){for(let e=0;e<s;e+=1)yield*Ym(d[e],t,m,()=>[e,e,0]);if(h){let e=h.items.length;for(let n=0;n<e;n+=1)yield*Ym(h.items[n],t,m,t=>Jm(o,h.knots[t*e+n]))}e.grid=o,e.tops=yield*Gm(d,a),e.levels={levels:d,stretches:o},yield}if(h){let t=h.items.length,n=new Float64Array(t*a);for(let e=0;e<t;e+=1){let t=h.items[e];for(let r=0;r<a;r+=1){let i=0;for(let e=t.start[r];e<t.start[r+1];e+=1)t.center[e*3+2]>i&&(i=t.center[e*3+2]);n[e*a+r]=i,(r+1)%Pm===0&&(yield)}yield}e.layerTops=n}e.table=h?{levels:d,stretches:o,layers:h}:e.levels,m?.fix&&e.table&&(e.table.stackLift=m.fix)}function*Gm(e,t){let n=new Float64Array(e.length*t);for(let r=0;r<e.length;r+=1){let i=e[r];for(let e=0;e<t;e+=1){let a=0;for(let t=i.start[e];t<i.start[e+1];t+=1)i.center[t*3+2]>a&&(a=i.center[t*3+2]);n[r*t+e]=a,(e+1)%Pm===0&&(yield)}}return n}function*Km(e,t,n,r){let i=[];for(let a of r){let r=a.start[a.count],o=Float64Array.from(a.center.subarray(0,r*3));for(let t=0;t<r;t+=1)o[t*3]-=e.offsetX,o[t*3+1]-=e.offsetY;let s={...a,center:o},c,l=!1,u=e.controller.signal;for(tu(Wp(s,t,n),u).then(e=>{c=e},e=>{Zo(e)||console.error(e),l=!0}),yield;c===void 0&&!l;)yield`wait`;let d=c;i.push(d&&d.ok&&d.s.length>=r&&d.lift.length>=r?{s:d.s,lift:d.lift}:void 0)}return i.fix=yield*qm(e,t,n,r,i),i}function*qm(e,t,n,r,i){let a=r.length;if(a<2)return;let o=Math.floor(a/2),s=r[o],c=s.start[s.count],l=Float64Array.from(s.center.subarray(0,c*3));for(let t=0;t<c;t+=1)l[t*3]-=e.offsetX,l[t*3+1]-=e.offsetY;let u=ic(Wp({...s,center:l},t,n));yield;let d=i[o],f=new Int32Array(c).fill(-1);for(let e=0;e<c;e+=1){let t=-1/0;for(let n=u.nbrStart[e];n<u.nbrStart[e+1];n+=1){let r=u.nbr[n],i=l[r*3+2]*(d?d.s[r]:1)+(d?d.lift[r]:0);i>t&&(t=i,f[e]=u.stitchOf[r])}}yield;let p=new Int32Array(c).fill(-1),m=new Int32Array(c).fill(-1),h=new Float32Array(c);for(let e=0;e<s.count;e+=1){let t=s.start[e],n=s.start[e+1],r=new Int32Array(n-t).fill(-1),i=-1;for(let e=t;e<n;e+=1)f[e]>=0&&(i=e),r[e-t]=i;i=-1;for(let e=n-1;e>=t;--e){f[e]>=0&&(i=e);let n=r[e-t],a=i;n>=0&&a>=0?(p[e]=f[n],m[e]=f[a],h[e]=a>n?(e-n)/(a-n):0):(n>=0||a>=0)&&(p[e]=m[e]=f[n>=0?n:a])}(e+1)%Pm===0&&(yield)}let g=new Float32Array(c*a);for(let e=0;e<a;e+=1){let t=i[e];if(t)for(let n=0;n<c;n+=1)g[n*a+e]=t.lift[n]}let _=Math.tan(t.elevation),v=t.light.dir,y=_!==0&&Number.isFinite(_)?[-v.x/_,-v.y/_]:[0,0],b=new Float64Array(s.count);for(let e=0;e<s.count;e+=1){let t=0;for(let n=s.start[e];n<s.start[e+1];n+=1){let e=1/0,r=-1/0;for(let t=0;t<a;t+=1){let i=g[n*a+t];i<e&&(e=i),i>r&&(r=i)}p[n]>=0&&r-e>t&&(t=r-e)}b[e]=t}return{depL:p,depR:m,weight:h,lift:g,grid:Float64Array.from(jm(t)),shadowShift:y,range:b}}function Jm(e,t){let n=e.length,r=Math.min(e[n-1],Math.max(e[0],Number.isFinite(t)?t:e[0])),i=0;for(let t=1;t<n-1;t+=1)r>=e[t]&&(i=t);let a=Math.min(n-1,i+1),o=e[a]-e[i];return[i,a,o>0?Math.min(1,Math.max(0,(r-e[i])/o)):0]}function*Ym(e,t,n,r){let i=Math.tan(t.elevation),a=t.light.dir;for(let t=0;t<e.count;t+=1){let[o,s,c]=r(t),l=n[o],u=n[s];for(let n=e.start[t];n<e.start[t+1];n+=1){let t=l?l.s[n]:1,r=l?l.lift[n]:0,o=t+((u?u.s[n]:1)-t)*c,s=r+((u?u.lift[n]:0)-r)*c;(o!==1||s!==0)&&(e.center[n*3+2]=e.center[n*3+2]*o+s,Up(e,n,a,i))}(t+1)%Pm===0&&(yield)}}var Xm=32,Zm=.1;function Qm(e,t){return e<=0?t/4:(e+t)/2}function*$m(e,t,n,i){let a=e.stitches,o=a.length,s=i.length;if(o===0||s<2||s>Xm||Dp(t)||n.some(e=>e.count!==o))return;let c=Rf(t);if(n.some(e=>e.start[o]!==o*c))return;let l,{reserve:u,...d}=r(t.model),f=(n,r)=>{let i=n.length;if(i===0)return[];(!l||l.count<i)&&(l={count:i,start:Uint32Array.from({length:i+1},(e,t)=>t*c),center:new Float64Array(i*c*3),shadow:new Float64Array(i*c*2),normal:new Float64Array(i*c*2),lightSide:new Float64Array(i*c)});let o={...l,count:i,start:l.start.subarray(0,i+1)};if(Bp(o,n.map(e=>a[e]),t,d,r),Fm+=i,o.start[i]!==i*c)throw Error(`stretchLayersSteps: 線の点の数が threadPoints でない`);return Kp(o,e.offsetX,e.offsetY),n.map((e,t)=>({e:r[t],center:o.center.slice(t*c*3,(t+1)*c*3),shadow:o.shadow.slice(t*c*2,(t+1)*c*2),normal:o.normal.slice(t*c*2,(t+1)*c*2),lightSide:o.lightSide.slice(t*c,(t+1)*c)}))},p=(e,t)=>{let r=n[e],a=t*c;return{e:i[e],center:r.center.slice(a*3,(a+c)*3),shadow:r.shadow.slice(a*2,(a+c)*2),normal:r.normal.slice(a*2,(a+c)*2),lightSide:r.lightSide.slice(a,a+c)}},m=(e,t,n)=>{let r=0;for(let i=0;i<e.center.length;i+=1){let a=Math.abs((e.center[i]+t.center[i])/2-n.center[i]);a<=r||(r=Number.isFinite(a)?a:1/0)}return r},h=[],g=[];for(let e=0;e<o;e+=1){h.push(Array.from({length:s},(t,n)=>p(n,e)));for(let t=0;t+1<s;t+=1)g.push({line:e,left:h[e][t],right:h[e][t+1]});(e+1)%Pm===0&&(yield)}for(;g.length>0;){let e=new Map;for(let t=0;t<g.length;t+=Pm){let n=g.slice(t,t+Pm),r=f(n.map(e=>e.line),n.map(e=>Qm(e.left.e,e.right.e)));n.forEach((t,n)=>{let i=m(t.left,t.right,r[n]);if(!(i>Zm))return;let a=e.get(t.line)??[];a.push({q:t,mid:r[n],error:i}),e.set(t.line,a)}),yield}let t=[],n=0;for(let[r,i]of e){let e=h[r];i.sort((e,t)=>t.error-e.error);for(let{q:n,mid:a}of i){if(e.length>=Xm)break;e.splice(e.indexOf(n.left)+1,0,a),t.push({line:r,left:n.left,right:a},{line:r,left:a,right:n.right})}n+=1,n%Pm===0&&(yield)}g=t}let _=s;for(let e of h)e.length>_&&(_=e.length);let v=_,y=new Float32Array(o*v),b=[];for(let t=0;t<v;t+=1){let r={count:o,start:n[0].start.slice(),center:new Float64Array(o*c*3),shadow:new Float64Array(o*c*2),normal:new Float64Array(o*c*2),lightSide:new Float64Array(o*c),offsetX:e.offsetX,offsetY:e.offsetY};for(let e=0;e<o;e+=1){let n=h[e],i=n[Math.min(t,n.length-1)],a=e*c;r.center.set(i.center,a*3),r.shadow.set(i.shadow,a*2),r.normal.set(i.normal,a*2),r.lightSide.set(i.lightSide,a),y[e*v+t]=i.e,(e+1)%Pm===0&&(yield)}b.push(r),yield}return{items:b,knots:y}}var eh=4,th;function nh(e,t,n){let i=e.stretchJob,a=e.localStitches,o=a.length;if(!i||i.stitches!==a||o===0||n===i.levels&&i.table!==i.levels)return;if(n.gpu)return e.renderer.stretchTop?.(n,t,bp(e.resolved.stretch,2));let s=n.layers;if(s&&n===i.table&&i.layerTops)return rh(s,i.layerTops,o,t,bp(e.resolved.stretch,2),n.stackLift);let c=i.grid,l=i.tops;if(!c||!l||l.length!==c.length*o)return;let u=c.length,d=bp(e.resolved.stretch,2),f=Math.min(eh,o),p=new Int32Array(f).fill(-1),m=new Float64Array(f).fill(-1/0);for(let e=0;e<o;e+=1){let n=t!==void 0&&t.length===o?t[e]:d,r=Math.min(c[u-1],Math.max(c[0],Number.isFinite(n)?n:c[0])),i=0;for(let e=1;e<u-1;e+=1)r>=c[e]&&(i=e);let a=c[i+1]-c[i],s=a>0?Math.min(1,Math.max(0,(r-c[i])/a)):0,h=l[i*o+e],g=h+(l[(i+1)*o+e]-h)*s;if(!(g>m[f-1]))continue;let _=f-1;for(;_>0&&g>m[_-1];)m[_]=m[_-1],p[_]=p[_-1],--_;m[_]=g,p[_]=e}let h=Rf(e.resolved);th&&th.start[1]===h||(th={count:1,start:Uint32Array.from([0,h]),center:new Float64Array(h*3),shadow:new Float64Array(h*2),normal:new Float64Array(h*2),lightSide:new Float64Array(h)});let g=th,{reserve:_,...v}=r(e.resolved.model),y=0;for(let n of p){if(n<0)continue;let r=t!==void 0&&t.length===o?t[n]:d;Bp(g,[a[n]],e.resolved,v,[r]);for(let e=0;e<h;e+=1)g.center[e*3+2]>y&&(y=g.center[e*3+2])}return y}function rh(e,t,n,r,i,a){let o=e.items.length,s=e.knots,c=r!==void 0&&r.length===n,l=a&&c?(e,t)=>ih(a,r,e,r[t]):void 0,u=Math.min(eh,n),d=new Int32Array(u).fill(-1),f=new Float64Array(u).fill(-1/0),p=new Int32Array(u),m=new Float64Array(u);for(let e=0;e<n;e+=1){let c=r!==void 0&&r.length===n?r[e]:i,h=e*o,g=Math.min(s[h+o-1],Math.max(s[h],Number.isFinite(c)?c:s[h])),_=0;for(let e=1;e<o-1;e+=1)g>=s[h+e]&&s[h+e+1]>s[h+e]&&(_=e);let v=s[h+_],y=s[h+_+1],b=v<=0,x=b?Math.sqrt(Math.max(g,0)):g-v,S=b?Math.sqrt(Math.max(y,0)):y-v,C=S>0?Math.min(1,Math.max(0,x/S)):0,w=t[_*n+e],T=w+(t[(_+1)*n+e]-w)*C+(l&&a?.range?a.range[e]:0);if(!(T>f[u-1]))continue;let E=u-1;for(;E>0&&T>f[E-1];)f[E]=f[E-1],d[E]=d[E-1],p[E]=p[E-1],m[E]=m[E-1],--E;f[E]=T,d[E]=e,p[E]=_,m[E]=C}let h=0;for(let t=0;t<u;t+=1){let n=d[t];if(n<0)continue;let r=e.items[p[t]],i=e.items[p[t]+1],a=m[t];for(let e=r.start[n];e<r.start[n+1];e+=1){let t=r.center[e*3+2]+(i.center[e*3+2]-r.center[e*3+2])*a+(l?l(e,n):0);t>h&&(h=t)}}return h}function ih(e,t,n,r){let i=e.grid.length,a=t=>{let[r,a,o]=Jm(e.grid,t),s=e.lift[n*i+r];return s+(e.lift[n*i+a]-s)*o},o=e.depL[n];if(o<0)return 0;let s=a(r),c=a(t[o])-s,l=e.depR[n];return c+((l<0?c:a(t[l])-s)-c)*e.weight[n]}function ah(e){let t=e.resolved,n=Pp(t),r=[n,t.k,t.heightMode,t.heightMax,t.stitchLayout],i=e.flowL0;if(i&&Qf(i.stitches,e.localStitches)&&Jp(i.key,r))return i.l0;let o=Float64Array.from(e.localStitches,e=>a(e,Fp(Math.hypot(e.b.x-e.a.x,e.b.y-e.a.y),t,n)));return e.flowL0={stitches:e.localStitches,key:r,l0:o},o}function oh(e,t,n,r,i){if(t.count!==e.localStitches.length)return t;let a=ch(e,n,r,i);return a?{...t,flow:a}:t}function sh(e,t,n,r,i,a){let o=e.resolved,s=[r,i,a,o.stretchGroup,o.stretch,o.stretchMode,jp(o),o.material,o.fuzzAmount],c=e.cameraFlow;if(c&&c.key===n&&c.source===t&&Jp(c.inputs,s))return c.items;let l=oh(e,t,r,i,a);return e.cameraFlow={key:n,source:t,inputs:s,items:l},l}function ch(e,t,n,r){let i=e.resolved;if(!(Number.isFinite(i.fuzzAmount)&&i.fuzzAmount>0)&&v(i.material)?.traits?.flow!==!0)return;let a=e.localStitches.length;return{stretches:t!==void 0&&t.length===a?t:new Float64Array(a).fill(bp(i.stretch,2)),l0:ah(e),mode:Ap(i)?`ratio`:`absolute`,unit:jp(i),order:n,starts:r,group:i.stretchGroup}}function lh(e){return e.stretches?Array.from(e.stretches):e.localStitches.map(()=>e.resolved.stretch)}function uh(e){let t=e.resolved.fuzzAmount;return e.snapshot?.stitchLayout===`line`&&!(Number.isFinite(t)&&t>0)}function dh(e){if(!Mm(e)||Dp(e.resolved)||e.renderer.prepareStretch===void 0)return!1;let t=e.renderer.stretchStyleUsable;return t===void 0||t(ap(e,l(e.resolved)))}function fh(e){if(!dh(e))return!1;let t=zm(e);return t.table!==void 0&&e.renderer.stretchReady?.(t.table,ap(e,l(e.resolved)))===!0}function ph(e,t){let n=e.renderer;if(!dh(e)||!n.prepareStretch)return`refused`;let r=zm(e),i=ap(e,l(e.resolved)),a=uh(e);if(Hm(e,r),r.gpu&&r.table)return n.prepareStretch(r.table,i,t);for(;!r.table&&t();){if(a&&r.levels&&n.stretchReady?.(r.levels,i)!==!0){if(n.prepareStretch(r.levels,i,t)===`refused`)return`refused`;continue}let e=r.steps.next();if(e.done&&!r.table)return`refused`;if(e.value===`wait`)break}return r.table?n.prepareStretch(r.table,i,t):`pending`}var mh=!1,hh=!1;function gh(){if(hh||typeof window>`u`||typeof window.addEventListener!=`function`)return;hh=!0;let e=()=>{mh=!0};for(let t of[`pointerdown`,`keydown`,`input`])window.addEventListener(t,e,{capture:!0,passive:!0})}var _h=!1;function vh(e){_h=e}function yh(){return _h||Eh()}var bh=180,xh=`body > details`,Sh=0;function Ch(){--Sh,Sh>0&&requestAnimationFrame(Ch)}function wh(e){e.target instanceof Element&&e.target.closest(xh)&&(Sh===0&&requestAnimationFrame(Ch),Sh=bh)}if(typeof window<`u`&&typeof window.addEventListener==`function`)for(let e of[`pointermove`,`pointerdown`])window.addEventListener(e,wh,{capture:!0,passive:!0});function Th(){let e=globalThis.document?.querySelector(xh);if(!e)return!1;try{if(e.querySelector(`select:open`))return!0}catch{}return Sh>0&&e.matches(`:hover`)}function Eh(){let e=globalThis.navigator?.scheduling;return typeof e?.isInputPending==`function`&&e.isInputPending()===!0}var Dh=12,Oh=4;function kh(e){if(e.stretchIdle||!dh(e))return;e.stretchIdle=!0,gh();let t=t=>{if(e.stretchIdle=!1,mh){mh=!1,kh(e);return}let n=performance.now(),r=Fm,i=t&&!t.didTimeout?Dh:Oh,a=()=>{if(mh||Eh()||Fm-r+Pm>512)return!1;let e=performance.now()-n;return e>=i?!1:!t||t.didTimeout||t.timeRemaining()>1||e===0},o;try{o=ph(e,a)}catch(e){console.error(e),o=`refused`}if(o===`pending`){kh(e);return}let s=e.stretchWaiters;e.stretchWaiters=void 0;for(let t of s??[])t(o===`ready`&&fh(e))},n=globalThis.requestIdleCallback;typeof n==`function`?n.call(globalThis,t,{timeout:200}):setTimeout(()=>t(),16)}var Ah=new WeakMap,jh=new WeakMap;function Mh(e,t,n,r){let i=n??document.querySelector(`canvas`);if(!i)return;let a=up.get(i);if(!a?.snapshot)return;a.stretchFrameSeq+=1,a.resolved={...a.resolved,stretch:bp(e,2)},a.stretches=!t&&r!==void 0&&r.length===a.localStitches.length?Float64Array.from(r,e=>bp(e,2)):void 0,a.itemsCache=void 0;let o=ap(a,l(a.resolved)),s=a.snapshot,c=!1,u;if(!t&&Mm(a)&&dh(a)){let e=zm(a);if(e.table&&a.renderer.stretchReady?.(e.table,o)===!0)u=e.table;else if(uh(a)&&!e.gpu&&!a.stack){for(;!e.levels&&!e.steps.next().done;);e.levels&&a.renderer.prepareStretch?.(e.levels,o,()=>!0,!0)===`ready`&&(u=e.levels)}(u===void 0||u!==e.table)&&kh(a)}if(Ah.get(i)===`cpu`&&(u=void 0),u){let e=a.stretches?Float32Array.from(a.stretches):void 0,t=ch(a,a.stretches,s.stitchOrder,s.stitchSectionStarts),n=nh(a,a.stretches,u);c=a.renderer.drawStretch?.(u,{e:a.resolved.stretch,lines:e,...t?{flow:t}:{},...n===void 0?{}:{zLimit:n}},o)===!0}if(c){let e=a.resolved,t=a.stretches,n=a.localStitches,r=a.stack,i=a.offsetX,o=a.offsetY;s.peek=()=>{let s=(a.levelStage??=nm()).buildCached(n,e,t,r);return Kp(s,i,o),im(s)}}else{let e=a.stretchFrameSeq,n=()=>{a.typedItems=a.itemsStage.buildCached(a.localStitches,a.resolved,a.stretches,a.stack,()=>{a.stretchFrameSeq===e&&up.get(i)===a&&a.snapshot===s&&n()}),Kp(a.typedItems,a.offsetX,a.offsetY);let r=oh(a,a.typedItems,a.stretches,s.stitchOrder,s.stitchSectionStarts);a.renderer.drawTyped(lp(r,a.resolved.threadShow),ap(a,l(a.resolved)));let o=a.localStitches,c=a.resolved,u=a.stretches,d=a.stack,f=a.offsetX,p=a.offsetY;s.peek=()=>{let e=(a.levelStage??=nm()).buildCached(o,c,u,d);return Kp(e,f,p),im(e)},t&&(s.items=im(a.typedItems))};n()}return jh.set(i,c?`table`:`cpu`),s.params.stretch=a.resolved.stretch,s.animFrames+=1,s.playing=!t,s.typedAllocations=a.itemsStage.allocations,s}var Nh=3e3;function Ph(e,{from:t,to:n,duration:r}){if(e<0)return t;if(r<=0||e>=r)return n;if(t===n)return t;let i=e/r,a=i*i*(3-2*i);return t+(n-t)*a}function Fh(e){let t=null,n=()=>{let t=e.duration?.();return typeof t==`number`&&Number.isFinite(t)&&t>0?t:Nh},r=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},i=n=>{let r=t;if(!r)return;r.startedAt===null&&(r.startedAt=n);let a=n-r.startedAt,o=a>=r.duration,s=Ph(a,{from:r.from,to:r.to,duration:r.duration});e.draw(s,o),o?(t=null,e.finish(r.to)):r.frame=requestAnimationFrame(i)};return{play(r){if(t?.to===r)return;let a=e.value();if(!t&&a===r)return;let o=t;o?.frame!==null&&o?.frame!==void 0&&cancelAnimationFrame(o.frame),t={from:a,to:r,duration:n(),startedAt:null,frame:null},e.playing(!0),e.reducedMotion()?(e.draw(r,!0),t=null,e.finish(r)):t.frame=requestAnimationFrame(i)},stop:r}}var Ih=4,Lh=2**-53;function Rh(e,t,n,r,i,a){let o=e.length;if(o===0)return;let s=(n,r)=>{let i=t[n];return i>0?Math.min(1,Math.max(0,(r-e[n])/i)):+(r>=e[n])},c=new Float64Array(o);for(let t=1;t<o;t+=1)c[t]=Math.min(e[t],c[t-1]+i);let l=1;for(;l<o;)l*=2;let u=null,d=(t,n)=>{if(t<0)return-1;if(!u){u=new Float64Array(2*l).fill(1/0);for(let t=0;t<o;t+=1)u[l+t]=e[t]-t*i;for(let e=l-1;e>=1;--e)u[e]=Math.min(u[2*e],u[2*e+1])}let r=l+t;if(u[r]<=n)return t;for(;;){if(r===1)return-1;if(r%2==1&&u[r-1]<=n){--r;break}r=Math.floor(r/2)}for(;r<l;)r=u[2*r+1]<=n?2*r+1:2*r;return r-l},f=[];for(let t=0;t<o&&!(n<c[t]);t+=1){let o=n-t*i;f.length=0;let l=t,u;for(;;){let e=n-(t-l)*i;if(e<0||e<c[l]){u=0;break}let r=s(l,e);if(l===0){u=r;break}if(r>=1){u=1;break}if(r>0){f.push(l),--l;continue}let a=n-(t-l+1)*i;if(a<0||a<c[l-1]){u=0;break}let p=d(l-1,o);for(;p>=0&&s(p,n-(t-p)*i)<=0;)p=d(p-1,o);if(p<0){u=0;break}f.push(-(l-p)),l=p}let p=u;for(let e=f.length-1;e>=0;--e){let a=f[e];if(a>=0)p=Math.min(1,1-(1-r*p)*(1-s(a,n-(t-a)*i)));else if(-a<=Ih)for(let e=0;e<-a;e+=1)p=Math.min(1,1-(1-r*p));else p=Math.min(1,p*r**+-a),p<Lh&&(p=0)}if(p>0)a(t,p);else if(n<=e[t])break}}function zh(e,t,n,r,i,a=0,o=0){let s=Float64Array.from(t),c=Number.isFinite(r)&&r>0;if(c&&a>0&&o>0)return Vh(s,e,t,n,r,i,a,o);if(c&&a>0)return Bh(s,e,t,n,r,i,a);let l=c?Math.floor(Math.max(0,i)/r):1/0,u=0;for(let a=0;a<e.length;a+=1){let o=e[a],c=t[o];if(c===n)s[o]=n;else{if(u<l)s[o]=n;else if(u===l)s[o]=Ph(i-u*r,{from:c,to:n,duration:r});else break;u+=1}}return s}function Bh(e,t,n,r,i,a,o){let s=Math.max(0,a),c=Math.floor(s/i),l=0,u=0;for(let a=0;a<t.length;a+=1){let d=t[a],f=n[d];if(f===r){e[d]=r;continue}let p=Math.min(1,Math.max(0,(s-u*i)/i)),m=u===0?p:Math.min(1,1-(1-o*l)*(1-p));if(m<=0&&u>c)break;m>=1?e[d]=r:m>0&&(e[d]=f+(r-f)*(m*m*(3-2*m))),l=m,u+=1}return e}function Vh(e,t,n,r,i,a,o,s){let c=[];for(let i=0;i<t.length;i+=1){let a=t[i];n[a]===r?e[a]=r:c.push(a)}let l=c.length,u=new Float64Array(l);for(let e=0;e<l;e+=1)u[e]=e*i;return Rh(u,new Float64Array(l).fill(i),Math.max(0,a),o,s,(t,i)=>{let a=c[t],o=n[a];e[a]=i>=1?r:o+(r-o)*(i*i*(3-2*i))}),e}function Hh(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function Uh(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=n=>{let i=t;if(!i)return;i.startedAt===null&&(i.startedAt=n);let a=n-i.startedAt;if(a>=i.total){let n=new Float64Array(i.from.length).fill(i.to);i.current=n,t=null,e.draw(n,i.to,!0),e.finish(i.to);return}let o=zh(i.order,i.from,i.to,i.lineMs,a,i.pull,i.delay);i.current=o,e.draw(o,Hh(o),!1),i.frame=requestAnimationFrame(r)};return{play(n){if(t?.to===n)return;let i=Array.from(e.order()),a=i.length,o=t?Float64Array.from(t.current):new Float64Array(a).fill(e.value());if(!t&&o.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let s=n<Hh(o)?i:i.reverse(),c=0;for(let e=0;e<o.length;e+=1)o[e]!==n&&(c+=1);let l=e.lineDuration(),u=e.pull?.()??0,d=e.pullDelay?.()??0,f=Number.isFinite(l)&&l>0?c*l:0,p=t!==null;if(t={order:s,from:o,to:n,lineMs:l,pull:u,delay:d,total:f,startedAt:null,frame:null,current:o},p||e.playing(!0),e.reducedMotion()){let r=new Float64Array(a).fill(n);t=null,e.draw(r,n,!0),e.finish(n)}else t.frame=requestAnimationFrame(r)},stop:n}}var Wh=class e extends EventTarget{static fps=60;snap;_accel=0;_decay=0;_brake=0;scalar;n;pos;tgt;vel;dir;perp;active=!1;_phase=`idle`;d0=0;constructor(e,t,n,r={}){super();let i=r.value??0;this.scalar=typeof i==`number`;let a=this.scalar?1:Array.isArray(i)?i.length:0;if(!(a>=1))throw RangeError(`SmoothInOut: value must be a number or a non-empty number[]`);if(this.n=a,this.pos=new Float64Array(a),this.tgt=new Float64Array(a),this.vel=new Float64Array(a),this.dir=new Float64Array(a),this.perp=new Float64Array(a),this.read(i,this.pos,`value`),this.tgt.set(this.pos),this.accel=e,this.decay=t,!(n>=0)||!Number.isFinite(n))throw RangeError(`SmoothInOut: snap must be >= 0 (got ${n})`);this.snap=n,this.brake=r.brake??2}get axes(){return this.n}get accel(){return this._accel}set accel(e){if(!(e>0)||!Number.isFinite(e))throw RangeError(`SmoothInOut: accel must be > 0 (got ${e})`);this._accel=e}get decay(){return this._decay}set decay(e){if(!(e>0&&e<1))throw RangeError(`SmoothInOut: decay must be in (0, 1) (got ${e})`);this._decay=e}get brake(){return this._brake}set brake(e){if(!(e>0)||!Number.isFinite(e))throw RangeError(`SmoothInOut: brake must be > 0 (got ${e})`);this._brake=e}get value(){return this.out(this.pos,1)}get target(){return this.out(this.tgt,1)}get velocity(){return this.out(this.vel,1/e.fps)}get speed(){let t=0;for(let e=0;e<this.n;e++)t+=this.vel[e]*this.vel[e];return Math.sqrt(t)/e.fps}get idle(){return!this.active}get phase(){return this._phase}get progress(){return!this.active||!(this.d0>0)?1:Math.min(1,Math.max(0,1-this.dist()/this.d0))}get eta(){if(!this.active)return 0;if(!(this.snap>0))return 1/0;let t=e.fps,n=this._accel*t*t,r=-Math.log(1-this._decay)*t,i=this._brake*n,a=0;for(let e=0;e<this.n;e++)a+=(this.tgt[e]-this.pos[e])**2;a=Math.sqrt(a);let o=0;if(a>0)for(let e=0;e<this.n;e++)o+=this.vel[e]*(this.tgt[e]-this.pos[e])/a;let s=0;if(o<0){let e=-o/i;s+=e,a+=-o*e/2,o=0}if(a<=this.snap)return s*1e3;let c=0,l=o-r*a;if(l<0){let e=.5*r*n,t=n+r*o;c=-2*l/(t+Math.sqrt(t*t-4*e*l))}let u=a-o*c-.5*n*c*c;return u<=this.snap?(s+c)*1e3:(s+c+Math.log(u/this.snap)/r)*1e3}to(e){return this.read(e,this.tgt,`target`),this.active=!0,this.d0=this.dist(),this}jump(e){return this.read(e,this.pos,`value`),this.tgt.set(this.pos),this.vel.fill(0),this.active=!1,this._phase=`idle`,this}stop(){return this.active&&(this.jump(this.value),this.dispatchEvent(new Event(`stop`))),this}step(t){if(!this.active)return this.value;let n=t/1e3;if(!(n>0))return this.value;let r=e.fps,i=this._accel*r*r,a=-Math.log(1-this._decay)*r,o=this._brake*i,s=this.n,c=this.pos,l=this.tgt,u=this.vel,d=this.dir,f=this.perp,p=0;for(let e=0;e<s;e++){let t=l[e]-c[e];d[e]=t,p+=t*t}p=Math.sqrt(p);let m=0;if(p>0){for(let e=0;e<s;e++)d[e]/=p;for(let e=0;e<s;e++)m+=u[e]*d[e]}else d.fill(0);let h=0;for(let e=0;e<s;e++)f[e]=u[e]-m*d[e],h+=f[e]*f[e];h=Math.sqrt(h);let g=0,_=0;if(h>0){let e=h/o;e>=n?(_=(h-.5*o*n)*n,g=h-o*n):_=.5*h*e}let v=n,y=0,b=`brake`;if(m<0){let e=-m/o;e>=n?(y=m*n+.5*o*n*n,m+=o*n,v=0):(y=.5*m*e,m=0,v-=e),p-=y}if(v>0&&p>0){let e=0,t=m-a*p;if(t<0){let n=.5*a*i,r=i+a*m;e=-2*t/(r+Math.sqrt(r*r-4*n*t))}let n,r;e>=v?(n=p-m*v-.5*i*v*v,r=m+i*v,n<0&&(n=0),b=`in`):(n=Math.max(0,p-m*e-.5*i*e*e)*Math.exp(-a*(v-e)),r=a*n,b=`out`),y+=p-n,m=r}let x=h>0?_/h:0,S=h>0?g/h:0;for(let e=0;e<s;e++)c[e]+=y*d[e]+x*f[e],u[e]=m*d[e]+S*f[e];this._phase=b;let C=0;for(let e=0;e<s;e++){let t=l[e]-c[e];C+=t*t}return Math.sqrt(C)<=this.snap&&g===0&&m>=0&&(c.set(l),u.fill(0),this.active=!1,this._phase=`idle`,this.dispatchEvent(new Event(`done`))),this.value}dist(){let e=0;for(let t=0;t<this.n;t++)e+=(this.tgt[t]-this.pos[t])**2;return Math.sqrt(e)}out(e,t){return this.scalar?e[0]*t:Array.from(e,e=>e*t)}read(e,t,n){if(this.scalar){if(typeof e!=`number`||!Number.isFinite(e))throw TypeError(`SmoothInOut: ${n} must be a finite number`);t[0]=e}else{if(!Array.isArray(e)||e.length!==this.n)throw RangeError(`SmoothInOut: ${n} must be a number[] of length ${this.n}`);for(let r=0;r<this.n;r++){let i=e[r];if(typeof i!=`number`||!Number.isFinite(i))throw TypeError(`SmoothInOut: ${n}[${r}] must be a finite number`);t[r]=i}}}};function Gh(e,t,n,r){let i=new Float64Array(e.length);for(let a=0;a<e.length;a+=1)i[a]=e[a]===t?0:1e3*Math.abs(t-e[a])*n[a]/r;return i}function Kh(e,t){let n=0,r=0;for(let t=0;t<e.length;t+=1)n=Math.max(n,e[t]),r+=e[t];return t?n:r}var qh=e=>Math.min(1,Math.max(0,e)),Jh=(e,t,n)=>n>=1?t:n<=0?e:e+(t-e)*n;function Yh(e,t,n,r,i,a,o=0,s=0){let c=Float64Array.from(t);if(i>=Kh(r,a))return c.fill(n);let l=Math.max(0,i);if(a){for(let e=0;e<t.length;e+=1){let i=t[e];if(i===n)continue;let a=r[e];c[e]=Jh(i,n,a>0?qh(l/a):1)}return c}let u=o>0;if(u&&s>0)return Xh(c,e,t,n,r,l,o,s);let d=0,f=0,p=0;for(let i=0;i<e.length;i+=1){let a=e[i],s=t[a];if(s===n)continue;let m=r[a],h=m>0?qh((l-d)/m):+(l>=d),g=p===0||!u?h:Math.min(1,1-(1-o*f)*(1-h));if(g<=0)break;c[a]=Jh(s,n,g),f=g,d+=m,p+=1}return c}function Xh(e,t,n,r,i,a,o,s){let c=[];for(let e=0;e<t.length;e+=1)n[t[e]]!==r&&c.push(t[e]);let l=c.length,u=new Float64Array(l),d=new Float64Array(l),f=0;for(let e=0;e<l;e+=1)u[e]=f,d[e]=i[c[e]],f+=d[e];return Rh(u,d,a,o,s,(t,i)=>{let a=c[t];e[a]=Jh(n[a],r,i)}),e}function Zh(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function Qh(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let a=t;if(!a)return;a.startedAt===null&&(a.startedAt=n);let o=n-a.startedAt;if(o>=a.total){r(a.from.length,a.to);return}let s=Yh(a.order,a.from,a.to,a.durations,o,a.together,a.pull,a.delay);a.current=s,e.draw(s,Zh(s),!1),a.frame=requestAnimationFrame(i)};return{play(n){if(t?.to===n)return;let a=Array.from(e.order()),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=n<Zh(c)?a:a.reverse(),u=e.together(),d=u?0:e.pull?.()??0,f=u?0:e.pullDelay?.()??0,p=Gh(c,n,o,e.speed()),m=Kh(p,u),h=t!==null;t={order:l,from:c,to:n,durations:p,together:u,pull:d,delay:f,total:m,startedAt:null,frame:null,current:c},h||e.playing(!0),e.reducedMotion()||!(Number.isFinite(m)&&m>0)?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}var $h=e=>Number.isFinite(e)&&e>0?e:J.stretchSmoothAccel,eg=e=>e>0&&e<1?e:J.stretchSmoothDecay,tg=e=>Number.isFinite(e)&&e>0?e:J.stretchSmoothSnap;function ng(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function rg(e,t,n,r,i){let a=Float64Array.from(t),o=0;for(let s=0;s<e.length;s+=1){let c=e[s];if(i<=o)break;let l=r[c];a[c]=i>=o+l?n:t[c]+(n-t[c])*(i-o)/l,o+=l}return a}var ig=1024,ag=1e-13,og=0;function sg(e,t,n,r){let i=0;for(let a=0;a<e.length;a+=1){let o=e[a];i+=Math.abs(t[o]-n)*r[o]}return i}function cg(e,t,n,r,i,a,o,s){let c=ig,l=Kh(r,!1),u=e=>e/c*l,d=a=>(og+=1,sg(e,Yh(e,t,n,r,a,!1,o,s),n,i)),f=new Float64Array(1025).fill(NaN);f[0]=a,f[c]=0;let p=e=>{let t=f[e];return Number.isNaN(t)&&(t=d(u(e)),f[e]=t),t},m=ag*a,h=0;return{stretches(i){for(;h>0&&p(h)<=i;)--h;let a=h+1;if(!(p(a)<=i)&&a<c){let e=!Number.isNaN(f[h+1]),t=c;for(let n=1;;n=e?n*2:1){let e=Math.min(a+n,c);if(p(e)<=i||e===c){t=e;break}a=e}for(;t-a>1;){let e=a+Math.floor((t-a)/2);p(e)<=i?t=e:a=e}h=t-1}else a>=c&&(h=1023);let l=u(h),g=u(h+1),_=p(h)-i,v=p(h+1)-i,y;if(!(_>0))y=l;else if(!(v<0))y=g;else{let e=0,t=_,n=v,r=l,a=_,o=p(h+1)===0?l:g,s=p(h+1)===0?_:v,c=p(h+1)===0;for(let u=0;u<12;u+=1){let u=s===a?NaN:o-s*(o-r)/(s-a);if(u>l&&u<g||(u=c?l+(g-l)/2:(l*v-g*_)/(v-_)),u>l&&u<g||(u=l+(g-l)/2),u<=l||u>=g)break;let f=d(u),p=f-i;if(f!==0&&(r=o,a=s,o=u,s=p),p<0?(g=u,v=p,n=p,c=f===0,e===-1&&(_/=2),e=-1):(l=u,_=p,t=p,e===1&&(v/=2),e=1),Math.abs(p)<=m)break}if(Math.min(t,-n)<=m)y=t<-n?l:g;else{for(;;){let e=l+(g-l)/2;if(e<=l||e>=g)break;d(e)-i>0?l=e:g=e}y=g}}return Yh(e,t,n,r,y,!1,o,s)}}}function lg(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let s=t;if(!s)return;if(s.together){o(s,s.together,n);return}if(s.warp){a(s,s.warp,n);return}if(s.last!==null&&(s.driver.step(n-s.last),s.driver.idle)){r(s.from.length,s.to);return}s.last=n;let c=rg(s.seq,s.from,s.to,s.ex,s.L0-s.driver.value);s.current=c,e.draw(c,ng(c),!1),s.frame=requestAnimationFrame(i)},a=(t,n,a)=>{n.startedAt===null&&(n.startedAt=a);let o=a-n.startedAt,s;if(o>0){let e=n.probe;if(e.jump(t.L0),e.to(0),e.step(o),e.idle){r(t.from.length,t.to);return}s=n.solver.stretches(e.value)}else s=Float64Array.from(t.from);t.current=s,e.draw(s,ng(s),!1),t.frame=requestAnimationFrame(i)},o=(t,n,a)=>{n.startedAt===null&&(n.startedAt=a);let o=a-n.startedAt,s=Float64Array.from(t.from);if(o>0){let e=n.probe;if(e.jump(t.L0),e.to(0),e.step(o),e.idle){r(t.from.length,t.to);return}let i=1-e.value/t.L0;if(i>=1)s.fill(t.to);else if(i>0)for(let e=0;e<s.length;e+=1)s[e]=t.from[e]+(t.to-t.from[e])*i}t.current=s,e.draw(s,ng(s),!1),t.frame=requestAnimationFrame(i)};return{play(n){if(t?.to===n)return;let a=Array.from(e.order()),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=(n<ng(c)?a:a.reverse()).filter(e=>e>=0&&e<s&&c[e]!==n),u=new Float64Array(s),d=0;for(let e of l)u[e]=Math.abs(c[e]-n)*o[e],d+=u[e];let f=$h(e.accel()),p=eg(e.decay()),m=tg(e.snap());if(e.together?.()===!0){let a=0;for(let e=0;e<s;e+=1)a+=Math.abs(c[e]-n)*o[e];let l=t!==null;if(t={seq:[],from:c,to:n,ex:new Float64Array(s),L0:a,driver:new Wh(f,p,m,{value:0}),last:null,frame:null,current:c,warp:null,together:{probe:new Wh(f,p,m,{value:0}),startedAt:null}},l||e.playing(!0),e.reducedMotion()||!(Number.isFinite(a)&&a>0)){r(s,n);return}t.frame=requestAnimationFrame(i);return}let h=new Wh(f,p,m,{value:Number.isFinite(d)?d:0});h.to(0);let g=e.pull?.()??0,_=e.pullDelay?.()??0,v=(e.speed?.()??J.stretchSpeed)*_/1e3,y=null;if(g>0&&v!==1/0){let e=Float64Array.from(c);for(let t of l)u[t]>0||(e[t]=n);y={solver:cg(l,e,n,u,Float64Array.from(o),d,g,v>0?v:0),probe:new Wh(f,p,m,{value:Number.isFinite(d)?d:0}),startedAt:null}}let b=t!==null;t={seq:l,from:c,to:n,ex:u,L0:d,driver:h,last:null,frame:null,current:c,warp:y,together:null},b||e.playing(!0),e.reducedMotion()||!(Number.isFinite(d)&&d>0)?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}var ug=e=>Number.isFinite(e)&&e>0?e:J.stretchSmoothAccel,dg=e=>e>0&&e<1?e:J.stretchSmoothDecay,fg=e=>Number.isFinite(e)&&e>0?e:J.stretchSmoothSnap,pg=e=>Number.isFinite(e)?e>0?e:0:J.stretchSectionLag,mg=e=>typeof e==`number`&&Number.isFinite(e)&&e>0?e:Nh;function hg(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function gg(e,t){if(e.length<1||e[0]!==0||e[e.length-1]!==t)return!1;for(let t=1;t<e.length;t+=1){let n=e[t];if(!Number.isInteger(n)||!(n>e[t-1]))return!1}return!0}function _g(e,t,n){for(let r=0;r<e.length;r+=1)n[e[r]]=t[r]}function vg(e,t,n){for(let r of e)n[r]=t}function yg(e,t,n,r,i,a,o){let s=e.length;if(o.timing===`speed`){let s=Gh(n,i,r,o.speed),c=Kh(s,o.together),l=Number.isFinite(c)&&c>0,u=o.together?0:o.pull,d=o.together?0:o.pullDelay;return{lines:e,start:a,frame(r,a){return!l||r>=c?(vg(e,i,a),!0):(_g(e,Yh(t,n,i,s,r,o.together,u,d),a),!1)}}}if(o.timing===`duration`&&!o.together){let r=o.lineDuration,c=0;for(let e=0;e<s;e+=1)n[e]!==i&&(c+=1);let l=Number.isFinite(r)&&r>0?c*r:0;return{lines:e,start:a,frame(a,s){return a>=l?(vg(e,i,s),!0):(_g(e,zh(t,n,i,r,a,o.pull,o.pullDelay),s),!1)}}}if(o.timing===`duration`){let t=mg(o.duration);return{lines:e,start:a,frame(r,a){if(r>=t)return vg(e,i,a),!0;for(let o=0;o<s;o+=1)a[e[o]]=Ph(r,{from:n[o],to:i,duration:t});return!1}}}if(o.together){let t=0;for(let e=0;e<s;e+=1)t+=Math.abs(n[e]-i)*r[e];let c=new Wh(o.accel,o.decay,o.snap,{value:0});return{lines:e,start:a,frame(r,a){if(!(r>0))return _g(e,n,a),!1;if(c.jump(t),c.to(0),c.step(r),c.idle)return vg(e,i,a),!0;let o=1-c.value/t;for(let t=0;t<s;t+=1){let r=e[t],s=n[t];a[r]=o>=1?i:o>0?s+(i-s)*o:s}return!1}}}let c=t.filter(e=>n[e]!==i),l=new Float64Array(s),u=0;for(let e of c)l[e]=Math.abs(n[e]-i)*r[e],u+=l[e];let d=o.speed*o.pullDelay/1e3;if(o.pull>0&&d!==1/0){let t=Float64Array.from(n);for(let e of c)l[e]>0||(t[e]=i);let s=null,f=new Wh(o.accel,o.decay,o.snap,{value:Number.isFinite(u)?u:0});return{lines:e,start:a,frame(a,p){return a>0?(f.jump(u),f.to(0),f.step(a),f.idle?(vg(e,i,p),!0):(s??=cg(c,t,i,l,r,u,o.pull,d>0?d:0),_g(e,s.stretches(f.value),p),!1)):(_g(e,n,p),!1)}}}let f=new Wh(o.accel,o.decay,o.snap,{value:Number.isFinite(u)?u:0});f.to(0);let p=0,m=!1;return{lines:e,start:a,frame(t,r){return m?(vg(e,i,r),!0):t>p&&(f.step(t-p),p=t,f.idle)?(m=!0,vg(e,i,r),!0):(_g(e,rg(c,n,i,l,u-f.value),r),!1)}}}function bg(e,t,n,r,i,a){let o=t.length,s=Array.from(e.order),c=gg(e.starts,s.length)?Array.from(e.starts):Array.from({length:s.length+1},(e,t)=>t),l=n<hg(t),u=[];for(let e=0;e+1<c.length;e+=1)u.push(s.slice(c[e],c[e+1]).filter(e=>Number.isInteger(e)&&e>=0&&e<o));l||u.reverse();let d=[],f=[];for(let e of u){let o=[...e].sort((e,t)=>e-t),s=new Float64Array(o.length),c=new Float64Array(o.length),u=new Map,p=0;for(let e=0;e<o.length;e+=1){let i=o[e];u.set(i,e),s[e]=t[i],c[e]=r[i],p+=Math.abs(t[i]-n)*r[i]}if(!(Number.isFinite(p)&&p>0)){f.push(...e);continue}let m=(l?e:[...e].reverse()).map(e=>u.get(e));d.push(yg(o,m,s,c,n,d.length*i,a))}return{runners:d,still:f}}function xg(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let a=t;if(!a)return;a.startedAt===null&&(a.startedAt=n);let o=n-a.startedAt,s=Float64Array.from(a.from);o>0&&vg(a.plan.still,a.to,s);let c=!0;for(let e of a.plan.runners){let t=o-e.start;t<0?c=!1:e.frame(t,s)||(c=!1)}c?r(a.from.length,a.to):(a.current=s,e.draw(s,hg(s),!1),a.frame=requestAnimationFrame(i))};return{play(n){if(t?.to===n)return;let a=e.sections(),o=e.rates(),s=o.length,c=t&&t.current.length===s?Float64Array.from(t.current):new Float64Array(s).fill(e.value());if(!t&&c.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let l=e.timing(),u={timing:l===`duration`||l===`smooth`?l:`speed`,together:e.together(),speed:e.speed(),duration:e.duration(),lineDuration:e.lineDuration(),pull:e.pull(),pullDelay:e.pullDelay(),accel:ug(e.accel()),decay:dg(e.decay()),snap:fg(e.snap())},d=bg(a,c,n,o,pg(e.lag()),u),f=t!==null;t={plan:d,from:c,to:n,startedAt:null,frame:null,current:c},f||e.playing(!0),e.reducedMotion()||d.runners.length===0?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}function Sg(e,t){return{together:{value:()=>e().stretch,duration:()=>e().stretchDuration},sequence:{value:()=>e().stretch,order:()=>t()?.stitchOrder??[],lineDuration:()=>Number.isFinite(e().stretchLineDuration)&&e().stretchLineDuration>0?e().stretchLineDuration:J.stretchLineDuration,pull:()=>x(e()),pullDelay:()=>Number.isFinite(e().stretchPullDelay)?e().stretchPullDelay:J.stretchPullDelay},speed:{value:()=>e().stretch,order:()=>t()?.stitchOrder??[],rates:()=>{let n=t()?.stitches;return n?Ip(n,Rp(e())):[]},speed:()=>Rp(e()).stretchSpeed,together:()=>!F(e()),pull:()=>x(e()),pullDelay:()=>Number.isFinite(e().stretchPullDelay)?e().stretchPullDelay:J.stretchPullDelay},smooth:{value:()=>e().stretch,order:()=>t()?.stitchOrder??[],rates:()=>{let n=t()?.stitches;return n?Ip(n,Rp(e())):[]},accel:()=>Rp(e()).stretchSmoothAccel,decay:()=>Rp(e()).stretchSmoothDecay,snap:()=>Rp(e()).stretchSmoothSnap,pull:()=>x(e()),pullDelay:()=>o(e()),speed:()=>Rp(e()).stretchSpeed,together:()=>!F(e())},section:{value:()=>e().stretch,sections:()=>{let e=t();return{order:e?.stitchOrder??[],starts:e?.stitchSectionStarts??[0]}},rates:()=>{let n=t()?.stitches;return n?Ip(n,Rp(e())):[]},timing:()=>we(e()),together:()=>!F(e()),speed:()=>Rp(e()).stretchSpeed,duration:()=>e().stretchDuration,lineDuration:()=>Number.isFinite(e().stretchLineDuration)&&e().stretchLineDuration>0?e().stretchLineDuration:J.stretchLineDuration,pull:()=>x(e()),pullDelay:()=>o(e()),accel:()=>Rp(e()).stretchSmoothAccel,decay:()=>Rp(e()).stretchSmoothDecay,snap:()=>Rp(e()).stretchSmoothSnap,lag:()=>Rp(e()).stretchSectionLag}}}function Cg(e){return te(e)?`section`:ve(e)?`smooth`:Y(e)?`speed`:F(e)?`sequence`:`together`}function wg(e){let t={};for(let n of Array.from(e.attributes))t[n.name]=n.value;return{tag:e.localName,attrs:t,children:Array.from(e.children,wg)}}function Tg(e){if(typeof e!=`string`||e.trim()===``)return null;let t;try{t=new DOMParser().parseFromString(e,`image/svg+xml`)}catch{return null}if(t.getElementsByTagName(`parsererror`).length>0)return null;let n=t.documentElement;return!n||n.localName!==`svg`?null:wg(n)}function Eg(e){let t=Tg(e);return t?{q:L(t),notes:ae(t)}:{q:null,notes:[`SVG として読めなかった`]}}var Dg=1,Og=2,kg=class{bytes=[];unsigned(e){let t=e;for(;t>=128;)this.bytes.push(t%128|128),t=Math.floor(t/128);this.bytes.push(t)}signed(e){let t=e<0,n=Math.abs(e),r=n%64;n=Math.floor(n/64),this.bytes.push(r|(t?64:0)|(n>0?128:0)),n>0&&this.unsigned(n)}byte(e){this.bytes.push(e)}result(){return Uint8Array.from(this.bytes)}},Ag=class extends Error{},jg=class{bytes;at=0;constructor(e){this.bytes=e}get remaining(){return this.bytes.length-this.at}byte(){if(this.at>=this.bytes.length)throw new Ag;return this.bytes[this.at++]}more(e,t){let n=e,r=t;for(;;){let e=this.byte();if(n+=(e&127)*r,!Number.isSafeInteger(n))throw new Ag;if(!(e&128))return n;if(r*=128,r>2**53-1)throw new Ag}}unsigned(){return this.more(0,1)}signed(){let e=this.byte(),t=e&128?this.more(e&63,64):e&63;return e&64?t===0?0:-t:t}done(){return this.at===this.bytes.length}};function Mg(e,t){let n=new kg;n.byte(t.length>0?Og:Dg),n.unsigned(e.width),n.unsigned(e.height),n.unsigned(e.lines.length);for(let t of e.lines){n.byte(+!!t.closed),n.unsigned(t.ops.length);for(let e of t.ops)n.byte(+(e===`C`));for(let e=0;e<t.pts.length;e+=1)n.signed(t.pts[e])}if(t.length>0){n.unsigned(t.length);for(let e of t)n.byte(e)}return n.result()}function Ng(e){let t=new jg(e),n=t.byte();if(n!==Dg&&n!==Og)throw new Ag;let r=t.unsigned(),i=t.unsigned(),a=t.unsigned();if(a*4>t.remaining)throw new Ag;let o=[];for(let e=0;e<a;e+=1){let e=t.byte();if(e!==0&&e!==1)throw new Ag;let n=t.unsigned();if(n>t.remaining)throw new Ag;let r=``,i=2;for(let e=0;e<n;e+=1){let e=t.byte();if(e===0)r+=`L`,i+=2;else if(e===1)r+=`C`,i+=6;else throw new Ag}if(i>t.remaining)throw new Ag;let a=Array(i);for(let e=0;e<i;e+=1)a[e]=t.signed();o.push({closed:e===1,ops:r,pts:a})}let s=[];if(n===Og){let e=t.unsigned();if(e===0||e>de.length)throw new Ag;let n=new Set;for(let r=0;r<e;r+=1){let e=t.byte();if(e>=de.length||n.has(e))throw new Ag;n.add(e),s.push(de[e])}}if(!t.done())throw new Ag;return{q:{width:r,height:i,lines:o},notes:s}}var Pg=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`,Fg=new Map(Array.from(Pg,(e,t)=>[e,t]));function Ig(e){let t=``;for(let n=0;n<e.length;n+=3){let r=e[n],i=n+1<e.length?e[n+1]:0,a=n+2<e.length?e[n+2]:0,o=r<<16|i<<8|a;t+=Pg[o>>18&63]+Pg[o>>12&63],n+1<e.length&&(t+=Pg[o>>6&63]),n+2<e.length&&(t+=Pg[o&63])}return t}function Lg(e){if(e.length%4==1)return null;let t=new Uint8Array(Math.floor(e.length*3/4)),n=0,r=0,i=0;for(let a of e){let e=Fg.get(a);if(e===void 0)return null;r=(r<<6|e)&16777215,n+=6,n>=8&&(n-=8,t[i++]=r>>n&255)}return i===t.length?t:null}async function Rg(e,t){let n=new Blob([e]).stream().pipeThrough(t);return new Uint8Array(await new Response(n).arrayBuffer())}async function zg(e,t=[]){let n=[];for(let e of t){let t=de.indexOf(e);t>=0&&!n.includes(t)&&n.push(t)}return Ig(await Rg(Mg(e,n),new CompressionStream(`deflate-raw`)))}async function Bg(e){try{if(typeof e!=`string`||e===``)return null;let t=Lg(e);return!t||t.length===0?null:Ng(await Rg(t,new DecompressionStream(`deflate-raw`)))}catch{return null}}var Vg=e=>d(e)?e:`standard`;function Hg(e){let t={};for(let[n,r]of Object.entries(e))h(n)===null&&(t[n]=r);return t}function Ug(e,t=J){let n={};if(!d(e))return n;for(let[r,i]of Object.entries(t))h(r)===e&&(n[r]=i);let r=v(e)?.ui;if(r)for(let e of r.keys)e in n||(n[e]=r.defaults[e]);return n}function Wg(e,t=J){let n=h(e);return n===null?t[e]:Ug(n,t)[e]}function Gg(e,t){let n=new URLSearchParams(e.startsWith(`?`)?e.slice(1):e),r=n.get(`material`),i=Vg(r===null?t.material:r),a={...lt(e,Hg(t)),...lt(e,Ug(i,t)),material:i},o=new Map;for(let[e,t]of n){if(o.has(e)||ot.has(e))continue;let n=h(e);n!==null&&n!==i&&o.set(e,t)}return{params:a,carry:o}}function Kg(e,t,n=J){let r=Vg(e.params.material),i=Vg(t),a={...e.params},o=new Map(e.carry);if(r!==i){if(r!==`standard`){let e=Ug(r,n);for(let t of Object.keys(a))h(t)===r&&(a[t]===e[t]?o.delete(t):o.set(t,String(a[t])),delete a[t])}if(i!==`standard`){let e=new URLSearchParams;for(let[t,n]of[...o])h(t)===i&&(e.set(t,n),o.delete(t));Object.assign(a,lt(e.toString(),Ug(i,n)))}}return a.material=i,{params:a,carry:o}}function qg(e,t){let{params:n}=e,r=Vg(n.material),i=Ug(r,t),a={};for(let[e,n]of Object.entries(t)){let t=h(e);(t===null||t===r)&&(a[e]=n)}for(let[e,t]of Object.entries(i))e in a||(a[e]=t);let o=new URLSearchParams;for(let[e,t]of Object.entries(a))!ot.has(e)&&e in n&&(typeof t!=`string`&&typeof t!=`number`||n[e]===t||o.set(e,String(n[e])));let s=e=>b.findIndex(t=>t.name===h(e)),c=[...e.carry.keys()].filter(e=>h(e)!==r).sort((e,t)=>s(e)-s(t)||(e<t?-1:+(e>t)));for(let t of c)o.set(t,e.carry.get(t));return o.toString()}function Jg(e,t,n){if(t in e.params)return e.params[t];let r=Wg(t,n),i=e.carry.get(t);return i===void 0?r:lt(new URLSearchParams([[t,i]]).toString(),{[t]:r})[t]}var Yg=e=>e===`standard`?`index.html`:`${e}.html`;function Xg(e){return new URLSearchParams(e.startsWith(`?`)?e.slice(1):e).get(`material`)}function Zg(e,t){let n=Xg(e);return n===null?t:d(n)?n:`standard`}function Qg(e){let t=e.startsWith(`?`)?e.slice(1):e;if(t===``)return``;let n=t.split(`&`).filter(e=>{if(e===``)return!1;let t=e.indexOf(`=`),n=t<0?e:e.slice(0,t),r;try{r=decodeURIComponent(n.replace(/\+/g,` `))}catch{r=n}return r!==`material`});return n.length>0?`?${n.join(`&`)}`:``}function $g(e,t,n){let r=Zg(e,n);return r===n?null:`./${Yg(r)}${Qg(e)}${t}`}var e_=`lineSvg`,t_=`text.font.background.pitch.width.angle.stitchLayout.flowSigma.flowCoherence.flowStop.flowTurn.flowSplit.strokePrune.strokeMerge.strokeJoin.strokeReach.strokeOver.strokeRow.strokeSigma.strokeOverlap.strokeOverlapBend.strokeOverlapBack.strokeOverlapPress.strokeOverTrim.strokePhase.strokePhaseAngle.strokeEdgeInset.strokePhaseSpread.strokePhaseStretch.strokeTipFill.strokeTipGap.strokeTipStop.strokeTCut.strokeTBack.strokeCornerMinSep.strokeRunLen.lineStitch.lineGap.lineMinLength.linePlace.lineCornerAngle.lineCornerWindow.lineSource.lineSvgSize.lineFlatten.lineCloseGap.threadShow.printShow.printColor.printOpacity.printWidth.strokeSource.strokeFoldBend.strokeTurnMax.strokeFoldWindow.strokeFoldMinBox.strokeFitGlobalIter.strokeFitGlobalReach.strokeFitSearch.strokeFitSearchCost.strokeFitStrokeIter.strokeFitStrokeReach.strokeFitAngle.strokeFitSnapIter.strokeFitSnapReach.strokeFitSmooth.strokeFitTip.strokeFitJoinReach.strokeFitJoinBand.strokeFitCrossTol.threadColor.model.stretch.stretchMode.stretchUnit.stretchTiming.stretchSpeed.stretchSmoothAccel.stretchSmoothDecay.stretchSmoothSnap.stretchGroup.stretchSectionLag.stretchDuration.stretchOrder.stretchLineDuration.stitchStyle.stretchPull.stretchPullDelay.twist.align.p.phiMax.phiRef.gravityBeta.gravityAlpha.wireSmax.wireLref.lightAzimuth.elevation.shadowStrength.lightSize.shadowPenumbraDownscale.shadowCoreDownscale.heightMode.shadowRatio.k.heightMax.shade.ply.plyPitch.plySlope.plyContrast.plyMode.plyProfile.plyGain.plyNotch.step.mergeGap.minLen.alignScale.section.bandWidth.bandFront.bandBack.bandThickness.material.fuzzAmount.fuzzLength.fuzzCurl.fuzzLean.fuzzWidth.fuzzOpacity.fuzzRootDark.fuzzTolerance.fuzzShadow.fuzzShadowDownscale.fuzzShadowTolerance.fuzzShadowTaps.fuzzFlowReach.fuzzHoleWindow.cameraDragTilt.cameraDragTurn.cameraWheelZoom.cameraFov.threadWiden.threadMinRadius.tuckRatio.threadPoints`.split(`.`).filter(e=>h(e)===null),n_=[[`together`,`同時`],[`sequence`,`順番`]],r_=[[`on`,`見せる`],[`off`,`隠す`]],i_=[[`absolute`,`絶対値`],[`ratio`,`割合`]],a_=[[`speed`,`同じ速さ`],[`duration`,`一定の時間`],[`smooth`,`なめらか`]],o_=[[`all`,`全体`],[`section`,`区画ごと`]],s_=[[`machine`,`端から`],[`hand`,`中ほどから`]],c_=[[`flat`,`平行`],[`flow`,`流れ`],[`stroke`,`画`],[`line`,`線に沿う`]],l_=[[`even`,`等間隔`],[`corner`,`角に合わせる`]],u_=[[`text`,`字の輪郭`],[`svg`,`SVG の線`]],d_=[[`off`,`折れの小さい方が上`],[`on`,`折れの大きい方が上`]],f_=[[`exclusive`,`重ねない`],[`stack`,`重ねる`]],p_=[[`on`,`削る`],[`off`,`削らない`]],m_=[[`on`,`揃える`],[`off`,`揃えない`]],h_=[[`on`,`足す`],[`off`,`足さない`]],g_=[[`on`,`切る`],[`off`,`切らない`]],__=[[`outline`,`字の輪郭`],[`kanjivg`,`書き順のデータ`]],v_=[[`gap`,`隙間で抑える`],[`free`,`上限で抑える`]],y_=[[`round`,`丸`],[`band`,`帯`]],b_=[[`standard`,`標準`],...b.map(e=>[e.name,e.label])],x_=[[`shade`,`明るさの縞`],[`normal`,`溝の凹凸`]],S_=[[`wave`,`なだらか`],[`notch`,`切れ込み`],[`scallop`,`丸い膨らみ`]],C_=r(``),w_={model:ue.filter(([e])=>e===`bezier`||r(e)!==C_),section:y_,material:b_,plyMode:x_,plyProfile:S_,stretchOrder:n_,stretchMode:i_,stretchTiming:a_,stretchGroup:o_,stitchLayout:c_,linePlace:l_,lineSource:u_,threadShow:r_,printShow:r_,strokeOver:d_,strokeOverlap:f_,strokeOverTrim:p_,strokePhase:m_,strokeTipFill:h_,strokeTCut:g_,strokeSource:__,heightMode:v_,stitchStyle:s_},T_=new Set([`gravityBeta`,`angle`,`lightAzimuth`,`elevation`,`phiMax`,`gravityAlpha`,`twist`,`cameraDragTilt`,`cameraDragTurn`,`lightSize`,`fuzzLean`,`flowTurn`]),E_={width:`px`,bandWidth:`px`,bandThickness:`px`,threadWiden:`画素`,threadMinRadius:`画素`,tuckRatio:`× 糸の半径`,threadPoints:`個`,pitch:`px`,angle:`度`,step:`px`,mergeGap:`px`,minLen:`px`,flowSigma:`px`,flowStop:`× 糸の間隔`,flowTurn:`度`,flowSplit:`× 糸の間隔`,strokePrune:`× 画の半幅`,strokeMerge:`× 画の半幅`,strokeJoin:`度`,strokeReach:`× 画の半幅`,strokeRow:`px`,strokeSigma:`px`,strokeOverlapBend:`度`,strokeOverlapBack:`× 画の半幅`,strokeOverlapPress:`倍`,strokeTBack:`× 画の半幅`,strokeCornerMinSep:`度`,strokePhaseAngle:`度`,strokeEdgeInset:`× 糸の間隔`,strokePhaseSpread:`× 糸の間隔`,strokePhaseStretch:`割合`,strokeTipGap:`× 糸の間隔`,strokeTipStop:`× 糸の間隔`,strokeRunLen:`px`,strokeFoldBend:`度`,strokeTurnMax:`度`,strokeFoldWindow:`データの単位`,strokeFoldMinBox:`データの単位`,strokeFitGlobalIter:`回`,strokeFitGlobalReach:`× 半幅の中央値`,strokeFitSearch:`× 半幅の中央値`,strokeFitStrokeIter:`回`,strokeFitStrokeReach:`× 半幅の中央値`,strokeFitAngle:`度`,strokeFitSnapIter:`回`,strokeFitSnapReach:`× 半幅の中央値`,strokeFitSmooth:`× 半幅の中央値`,strokeFitTip:`× 半幅の中央値`,strokeFitJoinReach:`× 画の半幅`,strokeFitJoinBand:`× 相手の画の半幅`,strokeFitCrossTol:`個`,lineStitch:`px`,lineGap:`px`,lineMinLength:`px`,lineCornerAngle:`度`,lineCornerWindow:`px`,lineSvgSize:`px`,lineFlatten:`px`,lineCloseGap:`px`,printOpacity:`割合`,printWidth:`px`,lightAzimuth:`度`,elevation:`度`,lightSize:`度`,shadowPenumbraDownscale:`分の 1`,shadowCoreDownscale:`分の 1`,plyPitch:`× 糸の太さ`,plyNotch:`割合`,fuzzAmount:`本 / 糸の太さ`,fuzzLength:`× 糸の太さ`,fuzzLean:`度`,fuzzWidth:`× 糸の太さ`,fuzzOpacity:`割合`,fuzzRootDark:`割合`,fuzzTolerance:`画素`,fuzzShadow:`× 糸の影`,fuzzShadowDownscale:`分の 1`,fuzzShadowTolerance:`影の画素`,fuzzShadowTaps:`個`,fuzzFlowReach:`縫い目`,fuzzHoleWindow:`× 糸の太さ`,stretchUnit:`px`,stretchPullDelay:`ms`,stretchSpeed:`px/秒`,stretchDuration:`ms`,stretchLineDuration:`ms`,stretchSmoothAccel:`px/コマ²`,stretchSmoothDecay:`割合/コマ`,stretchSmoothSnap:`px`,stretchSectionLag:`ms`,shadowRatio:`倍`,k:`× 縫い目の長さ`,heightMax:`px`,phiMax:`度`,twist:`度`,gravityBeta:`度`,gravityAlpha:`度`,wireLref:`px`,alignScale:`px`,phiRef:`伸びと同じ`,cameraDragTilt:`度/px`,cameraDragTurn:`度/px`,cameraWheelZoom:`1/px`,cameraFov:`度`},D_={stretch:e=>e.stretchMode===`absolute`?`× 伸びの単位`:`割合`},O_=2*Math.PI,k_=5,A_=1e3,j_=e=>Math.min(Math.PI/2,Math.max(0,e)),M_=e=>{let t=(e%O_+O_)%O_;return t<O_?t:0},N_=e=>{let t=h(e);return t===null?void 0:v(t)?.ui},P_=e=>T_.has(e)||(N_(e)?.degreeKeys?.includes(e)??!1);function F_(e,t){return P_(e)?String(Math.round(t*180/Math.PI*1e9)/1e9):String(t)}function I_(e,t,n){let r=Wg(e);if(typeof r!=`number`)return t;if(t.trim()===``)return;let i=Number(t);return P_(e)&&(i=typeof n==`number`&&t===F_(e,n)?n:t===F_(e,r)?r:i*Math.PI/180),ct(e,i)?i:void 0}function L_(e){let t=e.trim(),n=/e-(\d+)$/i.exec(t);if(n)return Number(n[1]);let r=t.indexOf(`.`);return r<0?0:t.length-r-1}function R_(e,t=e.value){return Number(t).toFixed(L_(e.step))}function z_(e,t){let n=Math.max(R_(e,e.min).length,R_(e,e.max).length);t.style.setProperty(`--output-characters`,String(n))}function B_(e,t,n=e.value){t&&(t.textContent=R_(e,n))}var V_=e=>d(e)&&!K(e);function H_(e){if(!V_(e))return null;let t=it(e);return t?t.then(()=>void 0):um()}function U_(e){return e.trim()?`${e} を糸で刺繍した図`:`糸で刺繍した図(空)`}function W_(e){let t=document.documentElement;t.style.backgroundColor=e,t.style.setProperty(`--page-bg`,getComputedStyle(t).backgroundColor),document.body.style.backgroundColor=`transparent`}function G_(e,t){let n=null,r=!1,i=()=>{n&&=(typeof n.removeEventListener==`function`?n.removeEventListener(`change`,o):n.removeListener(o),null)},a=()=>{n=e.matchMedia(`(resolution: ${e.devicePixelRatio}dppx)`),typeof n.addEventListener==`function`?n.addEventListener(`change`,o):n.addListener(o)},o=()=>{i(),r||(t(e.devicePixelRatio),r||a())};return a(),()=>{r=!0,i()}}function K_(){let e=new Map;for(let t of document.querySelectorAll(`form fieldset > legend > button[aria-expanded]`)){let n=t.closest(`fieldset`);if(!n)continue;let r=e=>{t.setAttribute(`aria-expanded`,String(e)),n.toggleAttribute(`data-collapsed`,!e)},i=t.getAttribute(`aria-expanded`)!==`false`;r(i),t.addEventListener(`click`,()=>r(t.getAttribute(`aria-expanded`)!==`true`)),e.set(n,()=>r(i))}return{resetAll:()=>{for(let t of e.values())t()},reset:t=>e.get(t)?.()}}function q_(){for(let e of document.querySelectorAll(`[data-build-version]`))e.textContent=`版 2af2472 2026-12-12 19:36`}async function J_(e){let n=K_();q_();let r=e??document.querySelector(`canvas`)??void 0,a=ip(window.location.search),o=rp(),s=window.location.pathname,l=e=>{if(o===null)return;let t=Vg(e);np(t),a=ip(window.location.search);let n=t===o?s:new URL(Yg(t),window.location.href).pathname;n!==window.location.pathname&&(history.replaceState(null,``,`${n}${window.location.search}${window.location.hash}`),X=null)},d=Gg(window.location.search,a),f=new Map(d.carry),p=d.params,b=Lp(p),x=b!==p,S=0,w=()=>({params:b,carry:f}),T=()=>{let e={...b};for(let t of fe)t in e||(e[t]=Jg(w(),t,a));return e},O=null,A=async()=>{let e=new URLSearchParams(window.location.search).get(e_);if(e===null)return;let t=await Bg(e);t&&(cp({q:t.q,notes:t.notes}),O=await zg(t.q,t.notes).catch(()=>null))};await A();let j=null,M=!1,N=!1;for(let[e,t]of Object.entries(w_)){let n=document.querySelector(`select[data-param="${e}"]`);if(!n)throw Error(`Missing control for ${e}`);for(let[e,r]of t)n.add(new Option(r,e))}let P=document.querySelector(`input[data-param="stretch"]`);if(!P)throw Error(`Missing control for stretch`);P.max=`2`;let I=document.querySelector(`input[data-param="cameraFov"]`);if(!I)throw Error(`Missing control for cameraFov`);I.max=`60`;let L=new Map,z=new Map,V=new Map,U=()=>{for(let[e,t]of V.values()){let n=t(b);e.textContent!==n&&(e.textContent=n),e.hidden=n===``}},ee=new Map,G=new Map,ne=new Map,ie=new Map,ae=e=>{let t=e.summary.getAttribute(`aria-expanded`)===`true`,n=t?JSON.stringify(e.bundles):``;n!==e.shown&&(e.shown=n,t?e.list.replaceChildren(...e.bundles.map(e=>{let t=document.createElement(`div`);t.className=`hidden-bundle`;let n=document.createElement(`p`);n.className=`hidden-bundle-text`,n.textContent=e.text;let r=document.createElement(`ul`);for(let t of e.keys){let e=document.createElement(`li`);e.textContent=ve(t),r.append(e)}return t.append(n,r),t})):e.list.replaceChildren())},K=e=>{if(ie.has(e))return;let t=document.createElement(`div`);t.className=`hidden-controls`,t.hidden=!0;let n=document.createElement(`button`);n.type=`button`,n.className=`hidden-summary`,n.setAttribute(`aria-expanded`,`false`);let r=document.createElement(`div`);r.className=`hidden-list`,r.id=`hidden-list-${ie.size}`,r.hidden=!0,n.setAttribute(`aria-controls`,r.id);let i={row:t,summary:n,list:r,bundles:[],shown:``};n.addEventListener(`click`,()=>{let e=n.getAttribute(`aria-expanded`)!==`true`;n.setAttribute(`aria-expanded`,e?`true`:`false`),r.hidden=!e,ae(i)}),t.append(n,r),e.append(t),ie.set(e,i)},le=(e,t,n)=>{let r=document.createElement(`button`);r.type=`button`,r.className=`note`,r.id=`${t.id}-note`,r.hidden=!0,r.setAttribute(`aria-expanded`,`false`),n&&(r.dataset.reserve=``),r.addEventListener(`click`,()=>{r.setAttribute(`aria-expanded`,r.getAttribute(`aria-expanded`)===`true`?`false`:`true`)}),(t.closest(`.control`)??t.parentElement)?.append(r),t.setAttribute(`aria-describedby`,[t.getAttribute(`aria-describedby`),r.id].filter(Boolean).join(` `)),ee.set(e,r)},ue=e=>{let t=document.querySelector(`[data-param="${e}"]`);if(!t)throw Error(`Missing control for ${e}`);L.set(e,t);let n=document.querySelector(`output[for~="${t.id}"]`);n&&(z.set(e,n),t instanceof HTMLInputElement&&t.type===`range`&&z_(t,n));let r=N_(e),i=r?.selects?.[e];if(i&&t instanceof HTMLSelectElement)for(let[e,n]of i)t.add(new Option(n,e));let a=r?.units?.[e]??E_[e],o=r?.dynamicUnits?.[e],s=o?e=>o(e):D_[e];if(a!==void 0||s){let n=document.createElement(`span`);n.className=`unit`,n.id=`${t.id}-unit`,a!==void 0&&(n.textContent=a),(z.get(e)??t).after(n),t.setAttribute(`aria-describedby`,n.id),s&&V.set(e,[n,s])}let c=k(e),l=H(e);if((c||l)&&le(e,t,l||(c??[]).some(e=>e.kind!==`config`)),(c??[]).some(e=>e.kind!==`dim`)){let n=t.closest(`.control`)??t.parentElement,r=n.closest(`fieldset`);G.set(e,n),ne.set(e,r),r&&K(r)}},de=e=>{L.delete(e),z.delete(e),V.delete(e),ee.delete(e),G.delete(e),ne.delete(e)},fe=[...t_];for(let e of t_)ue(e);let q=new Map,me=e=>Array.from(e.querySelectorAll(`[data-param]`),e=>e.dataset.param),he=new Map;for(let e of document.querySelectorAll(`form fieldset`)){q.set(e,me(e));for(let t of e.querySelectorAll(`:scope > h3.group-heading`)){let e=[];for(let n=t.nextElementSibling;n&&!n.matches(`h3.group-heading`);n=n.nextElementSibling)n.matches(`.control`)&&e.push(n);he.set(t,e)}}let J=document.querySelector(`[data-stroke-source-credit]`),_e=[`#line-svg-file-control`,`#line-svg-paste-control`].map(e=>{let t=document.querySelector(e);return t.closest(`.control`)??t.parentElement}),ve=e=>{let t=L.get(e);return(document.querySelector(`label[for="${t.id}"]`)?.textContent??e).trim()},ye=new Set,be=e=>ye.has(e),Se=e=>{ye=D(b,ye,e,fe);for(let[e,t]of G)t.hidden=be(e);for(let e of _e)e.hidden=ye.has(`lineSvgSize`);for(let[e,t]of he)e.hidden=t.length>0&&t.every(e=>e.hidden);J&&(J.hidden=ye.has(`strokeSource`));for(let[e,t]of q){let n=0,r=ie.get(e);if(r){let t=pe(b,new Set([...ye].filter(t=>ne.get(t)===e)),fe);n=t.reduce((e,t)=>e+t.keys.length,0),r.bundles=t,r.row.hidden=n===0,n===0&&(r.summary.setAttribute(`aria-expanded`,`false`),r.list.hidden=!0);let i=`隠れているつまみ ${n} 個`;r.summary.textContent!==i&&(r.summary.textContent=i),ae(r)}e.hidden=!ge(t,ye,n)}},Y=(e={kind:`input`})=>{Se(e),U();let t={params:b,webgl:hm(r),materialNote:Om(r),stitchLayoutNote:Sm(r),strokeOverlapNote:gm(r),strokeSourceNote:_m(r),strokeSourceDataChars:vm(r),hairNote:Em(r),hairLayerNote:Dm(r),lineSourceNote:xm(r),lineSourceDrawn:ym(r),lineSvgRead:bm(r)};for(let[e,n]of ee){let r=B(e,t),a=L.get(e);a.disabled=r!==null,a.closest(`.control`)?.classList.toggle(`is-off`,r!==null);let o=r??i(e,t);n.hidden=o===null,o===null&&n.setAttribute(`aria-expanded`,`false`),n.textContent!==(o??``)&&(n.textContent=o??``)}},Ce=e=>{let n=T();for(let r of fe){if(e&&!e.has(r))continue;let i=r===`threadShow`?E(n):r===`printShow`?c(n):r===`stretchOrder`?F(n)?`sequence`:`together`:r===`stretchMode`?re(n)?`ratio`:`absolute`:r===`stretchTiming`?we(n):r===`stretchGroup`?te(n)?`section`:`all`:r===`material`?se(n):r===`heightMode`?W(n):r===`stitchLayout`?t(n):r===`linePlace`?R(n):r===`lineSource`?xe(n):r===`strokeOver`?oe(n):r===`strokeOverlap`?y(n):r===`strokeOverTrim`?_(n):r===`strokePhase`?C(n):r===`strokeTipFill`?g(n):r===`strokeTCut`?m(n):r===`strokeSource`?u(n):F_(r,n[r]),a=L.get(r);a.value=i,a instanceof HTMLSelectElement&&a.selectedIndex===-1&&N_(r)?.selects?.[r]?.length&&(a.selectedIndex=0);let o=z.get(r);a instanceof HTMLInputElement&&a.type===`range`?B_(a,o):o&&(o.textContent=a.value)}},Te=null,Ee=[],X=null,De=()=>{let e=qg(w(),a),t=O===null?``:`${e_}=${O}`,n=e&&t?`${e}&${t}`:e||t,r=`${location.pathname}${n?`?${n}`:``}${location.hash}`;if(r===X)return;let i=performance.now(),o=Ee.length<k_?i:Ee[0]+A_;if(o>i)Te===null&&(Te=setTimeout(()=>{Te=null,De()},o-i));else{Te!==null&&(clearTimeout(Te),Te=null),Ee.push(i),Ee.length>k_&&Ee.shift();try{history.replaceState(null,``,r),X=r}catch{}}},Oe=e=>{P.value=String(e),B_(P,z.get(`stretch`),e)},ke=null,Ae=Sg(()=>b,()=>window.__textweaving),je=Fh({...Ae.together,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>km(e,r),draw:(e,t)=>{b={...b,stretch:e},Oe(e),Y(),Mh(e,t,r)},finish:e=>{b={...b,stretch:e},De()}}),Me=Uh({...Ae.sequence,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(ke=null),km(e,r)},draw:(e,t,n)=>{ke=n?null:e,b={...b,stretch:t},Oe(t),Y(),Mh(t,n,r,n?void 0:e)},finish:e=>{ke=null,b={...b,stretch:e},De()}}),Ne=Qh({...Ae.speed,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(ke=null),km(e,r)},draw:(e,t,n)=>{ke=n?null:e,b={...b,stretch:t},Oe(t),Y(),Mh(t,n,r,n?void 0:e)},finish:e=>{ke=null,b={...b,stretch:e},De()}}),Pe=lg({...Ae.smooth,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(ke=null),km(e,r)},draw:(e,t,n)=>{ke=n?null:e,b={...b,stretch:t},Oe(t),Y(),Mh(t,n,r,n?void 0:e)},finish:e=>{ke=null,b={...b,stretch:e},De()}}),Fe=xg({...Ae.section,reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>{e||(ke=null),km(e,r)},draw:(e,t,n)=>{ke=n?null:e,b={...b,stretch:t},Oe(t),Y(),Mh(t,n,r,n?void 0:e)},finish:e=>{ke=null,b={...b,stretch:e},De()}}),Ie={together:je,sequence:Me,speed:Ne,smooth:Pe,section:Fe},Le={play(e){Ie[Cg(b)].play(e)},stop(){je.stop(),Me.stop(),Ne.stop(),Pe.stop(),Fe.stop(),ke=null}},Re=e=>{Le.stop(),b={...b,...e},Ge(!1)},Z=[],ze=[];_p(e=>new Promise(t=>{let n={};for(let t of[`cameraTilt`,`cameraTurn`,`cameraZoom`,`cameraPanX`,`cameraPanY`])e[t]!==void 0&&(n[t]=e[t]);Z.push(t),Re(n)}));let Be=()=>{let e=hm(r);return e===!0&&ce(`cameraDragTilt`,{params:b,webgl:e})===null},Ve=e=>{Number.isFinite(e)&&e>0&&Re({cameraZoom:e})},He=e=>{let t=new Map,n=null,r=null,i=null,a=()=>{let[e,n]=[...t.values()];return Math.hypot(n.x-e.x,n.y-e.y)},o=()=>{let[e,n]=[...t.values()];return{x:(e.x+n.x)/2,y:(e.y+n.y)/2}},s=t=>{try{e.setPointerCapture(t.pointerId)}catch{}t.preventDefault()};e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,e=>{let c=e.pointerType===`mouse`;if(c&&(e.button===2||e.button===0&&e.shiftKey)){if(i||t.size>0)return;i={id:e.pointerId,x:e.clientX,y:e.clientY,panX:b.cameraPanX,panY:b.cameraPanY},s(e)}else(!c||e.button===0&&Be())&&(i||t.size>=2||(t.set(e.pointerId,{x:e.clientX,y:e.clientY}),s(e),t.size===1?(n=Be()?{x:e.clientX,y:e.clientY,tilt:b.cameraTilt,turn:b.cameraTurn}:null,r=null):(n=null,r={distance:a(),zoom:b.cameraZoom,mid:o(),panX:b.cameraPanX,panY:b.cameraPanY})))}),e.addEventListener(`pointermove`,e=>{if(i&&e.pointerId===i.id){Re({cameraPanX:i.panX+(e.clientX-i.x),cameraPanY:i.panY+(e.clientY-i.y)});return}let s=t.get(e.pointerId);if(s){if(s.x=e.clientX,s.y=e.clientY,n&&t.size===1){if(!Be())return;Re({cameraTilt:j_(n.tilt+b.cameraDragTilt*(e.clientY-n.y)),cameraTurn:M_(n.turn+b.cameraDragTurn*(e.clientX-n.x))})}else if(r&&t.size===2){let e=o(),t={cameraPanX:r.panX+(e.x-r.mid.x),cameraPanY:r.panY+(e.y-r.mid.y)};if(Be()){let e=r.zoom*Math.exp(b.cameraWheelZoom*(a()-r.distance));Number.isFinite(e)&&e>0&&(t.cameraZoom=e)}Re(t)}}});let c=e=>{i&&e.pointerId===i.id?i=null:t.delete(e.pointerId)&&(t.size<2&&(r=null),t.size===0&&(n=null))};e.addEventListener(`pointerup`,c),e.addEventListener(`pointercancel`,c),e.addEventListener(`wheel`,e=>{if(!Be())return;e.preventDefault();let t=e.deltaMode===WheelEvent.DOM_DELTA_LINE?16:e.deltaMode===WheelEvent.DOM_DELTA_PAGE?window.innerHeight:1;Ve(b.cameraZoom*Math.exp(-b.cameraWheelZoom*e.deltaY*t))},{passive:!1})},Ue=!1,We=async e=>{N=!1,Ue=!1,M=!0;let t=b,n=Z;Z=[];try{e&&De(),await pm(t,r,ke??void 0),r?.setAttribute(`aria-label`,U_(t.text)),Y()}finally{M=!1,vh(N);for(let e of n)e();let e=ze;ze=[];for(let t of e)t();N&&Ge(Ue)}},Ge=(e=!0)=>{N=!0,e&&(Ue=!0),vh(!0),j!==null||M||(j=requestAnimationFrame(async()=>{j=null,await We(Ue)}))},Ke=e=>{L.get(e).addEventListener(`input`,t=>{Le.stop();let n=t.currentTarget,r=Jg(w(),e,a),i=I_(e,n.value,r);if(i===void 0)return;if(e===`material`){let e=S+=1;vh(!0);let t=()=>{if(e!==S)return;if(V_(i)){vh(N||M);return}let t=Kg(w(),i,a);b=t.params,f=new Map(t.carry),l(i);let n=Ze();Ce(new Set(n)),Y(),Ge()},n=H_(i);n?n.then(t):t();return}let o=h(e);o!==null&&o!==se(b)?(f=new Map(f),i===Wg(e,a)?f.delete(e):f.set(e,String(i))):b={...b,[e]:i},e===`background`&&W_(b.background);let s=z.get(e);n instanceof HTMLInputElement&&n.type===`range`?B_(n,s):s&&(s.textContent=n.value),Y(),Ge()}),L.get(e).addEventListener(`change`,t=>{let n=t.currentTarget,r=Jg(w(),e,a);if(I_(e,n.value,r)===void 0){n.value=F_(e,r);let t=z.get(e);n instanceof HTMLInputElement&&n.type===`range`?B_(n,t):t&&(t.textContent=n.value)}n instanceof HTMLSelectElement&&Y({kind:`select`,key:e}),De()})};for(let e of t_)Ke(e);let qe=new Map;for(let e of document.querySelectorAll(`form [data-slot]`))qe.set(e.dataset.slot,e);let Je=null,Ye=[],Xe=e=>{let t=new Set;for(let e of qe.values()){if(!e.firstChild)continue;let n=e.closest(`fieldset`);n&&t.add(n),e.replaceChildren()}for(let e of Ye)de(e);let r=new Set(ne.values());for(let e of t){let t=ie.get(e);t&&!r.has(e)&&(t.row.remove(),ie.delete(e))}let i=v(e)?.ui;for(let e of i?.panels??[]){let n=qe.get(e.slot);if(!n)throw Error(`Missing panel slot ${e.slot}`);n.insertAdjacentHTML(`beforeend`,e.html);let r=n.closest(`fieldset`);r&&t.add(r)}Je=e,Ye=[...qe.values()].flatMap(e=>[...e.querySelectorAll(`[data-param]`)].map(e=>e.dataset.param)),fe=[...t_,...Ye];for(let e of Ye)ue(e),Ke(e);for(let e of Object.keys(i?.notices??{})){let t=L.get(e);t&&!ee.has(e)&&le(e,t,!0)}let a=D(b,ye,{kind:`all`},fe),o=new Set([...ye].filter(e=>!Ye.includes(e)));for(let e of Ye)a.has(e)&&o.add(e);ye=o;for(let e of t){q.set(e,me(e)),n.reset(e);let t=ie.get(e);t&&(t.summary.setAttribute(`aria-expanded`,`false`),t.list.hidden=!0,ae(t))}return Ye},Ze=()=>{let e=se(b);return e===Je?[]:Xe(e)},Qe=0,$e=e=>{Le.stop();let t=Eg(e);cp(t),O=null;let n=Qe+=1;t.q&&zg(t.q,t.notes).then(e=>{n===Qe&&(O=e,De())},()=>void 0),b={...b,stitchLayout:`line`,lineSource:`svg`},Ce(),Y({kind:`select`,key:`stitchLayout`}),Ge()},et=document.querySelector(`#line-svg-file-control`),tt=document.querySelector(`#line-svg-paste-control`);if(!et||!tt)throw Error(`Missing SVG controls`);et.addEventListener(`change`,()=>{let e=et.files?.[0];e&&e.text().then(e=>$e(e),()=>$e(``))}),tt.addEventListener(`input`,()=>$e(tt.value));let nt=document.querySelector(`[data-stretch-to="max"]`),rt=document.querySelector(`[data-stretch-to="min"]`);if(!nt||!rt)throw Error(`Missing stretch animation buttons`);nt.addEventListener(`click`,()=>Le.play(2)),rt.addEventListener(`click`,()=>Le.play(0));let it=document.querySelector(`[data-reset]`);if(!it)throw Error(`Missing reset button`);it.addEventListener(`click`,()=>{Le.stop(),S+=1,b=Gg(``,ip(window.location.search)).params,f=new Map,W_(b.background),Ze(),Ce(),Y({kind:`all`}),Ge()}),r?.addEventListener(Cm,()=>Y()),r&&He(r),window.addEventListener(`resize`,()=>Ge()),G_(window,()=>Ge());let at=async e=>{W_(b.background),Xe(se(b)),Ce(),Y({kind:`all`});try{await We(e)}finally{let e=document.querySelector(`details`);e&&(e.open=window.innerWidth>=640)}},ot=async e=>{for(Le.stop();M||j!==null;)j!==null&&(cancelAnimationFrame(j),j=null),M&&await new Promise(e=>ze.push(e));N=!1,Ue=!1,Te!==null&&(clearTimeout(Te),Te=null),Ee.length=0,X=null;let t=e===``||e.startsWith(`?`)?e:`?${e}`;if(history.replaceState(null,``,`${location.pathname}${t}${location.hash}`),S+=1,o!==null){let e=Zg(window.location.search,o);history.replaceState(null,``,`${location.pathname}${Qg(location.search)}${location.hash}`),l(e)}a=ip(window.location.search);let i=H_(Gg(window.location.search,a).params.material);i&&await i;let s=Gg(window.location.search,a);f=new Map(s.carry);let c=s.params;b=Lp(c),Qe+=1,O=null,cp(null),et.value=``,tt.value=``,await A(),ke=null,km(!1,r),n.resetAll();for(let e of ee.values())e.setAttribute(`aria-expanded`,`false`);for(let e of ie.values())e.summary.setAttribute(`aria-expanded`,`false`),e.list.hidden=!0;ye=new Set,document.activeElement instanceof HTMLElement&&document.activeElement.blur();let u=document.createElement(`span`);u.tabIndex=-1,document.body.prepend(u),u.focus({preventScroll:!0}),u.blur(),u.remove(),window.getSelection()?.removeAllRanges();let d=document.querySelector(`details`);d&&(d.open=!1,d.scrollTop=0),window.scrollTo(0,0),await at(b!==c)},st=Promise.resolve();window.__textweavingReopen=e=>{let t=st.then(()=>ot(e));return st=t.catch(()=>void 0),t};let ct=H_(b.material);if(ct){let e=S;if(await ct,e===S){let e=Gg(window.location.search,a);f=new Map(e.carry),b=Lp(e.params)}}await at(x)}var Y_=`modulepreload`,X_=function(e,t){return new URL(e,t).href},Z_={},Q_=function(e){return e.pathname.endsWith(`.css`)},$_=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},ev=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=X_(t,n);let r=s(t),i=Q_(r);return $_(Z_,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Y_,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},tv={irid:()=>ev(()=>import(`./irid-Dp7_jnIF.js`),__vite__mapDeps([0,1,2]),import.meta.url),silk:()=>ev(()=>import(`./silk-CP0EV9bK.js`),__vite__mapDeps([3,4,2]),import.meta.url),rubber:()=>ev(()=>import(`./rubber-BA_0Aphx.js`),__vite__mapDeps([5,6,2]),import.meta.url),neon:()=>ev(()=>import(`./neon-CXDKI6q6.js`),__vite__mapDeps([7,8,2]),import.meta.url),glass:()=>ev(()=>import(`./glass-DmdP2cOq.js`),__vite__mapDeps([9,10,2,11]),import.meta.url)},nv=600,rv=()=>new Promise(e=>requestAnimationFrame(()=>e()));async function iv(){let e=()=>new Promise(e=>{typeof requestIdleCallback==`function`?requestIdleCallback(()=>e(),{timeout:500}):setTimeout(e,50)});do await e();while(yh())}async function av(){let e=window.__textweavingProbe;for(let t=0;t<nv&&e&&e.firstImageAt()===null;t+=1)await rv();for(let e of w)!K(e)&&tv[e]&&(await iv(),await it(e))}async function ov(e){let t=$g(location.search,location.hash,e);t===null?(np(e),tt(tv),await J_(),av()):location.replace(t)}export{ov as t};