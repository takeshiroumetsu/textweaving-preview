const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./irid-DZAU8w_N.js","./irid-Cm71mfIm.js","./dependencies-ubRfBYx7.js","./sheen-CJ3xrtGi.js","./silk-D-YIK0Rs.js","./silk-Cm0q6Un6.js","./rubber-BrWNhQ-Y.js","./rubber-CIOc94Da.js","./neon-Bx4cuDcB.js","./neon-CbJCHI-E.js","./glass-CeISDYPR.js","./glass-CssTQVVB.js","./stages-CqTdBrJQ.js","./invert4-DkzV8seK.js","./bandGl-BkDaRtGH.js","./thinfilm-UoWlKFZz.js","./thinfilm-PSbCIcLj.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,At as n,B as r,C as i,Ct as a,D as o,Dt as s,E as c,Et as l,F as u,G as d,H as f,I as p,J as m,K as h,L as g,M as _,N as v,O as y,Ot as b,P as x,Q as S,R as C,S as w,St as T,T as E,U as D,V as O,W as k,X as A,Y as j,Z as M,_ as N,_t as P,at as F,b as I,bt as L,c as R,d as z,dt as ee,et as B,f as te,ft as V,g as H,gt as U,h as W,ht as ne,it as re,j as ie,k as G,kt as ae,l as oe,lt as K,mt as se,n as ce,nt as le,ot as q,p as ue,pt as de,q as fe,rt as pe,st as me,tt as he,u as J,ut as ge,v as _e,vt as ve,wt as ye,x as be,xt as xe,y as Se,yt as Ce,z as we}from"./dependencies-ubRfBYx7.js";import{A as Te,B as Ee,C as De,D as Oe,E as ke,F as Ae,G as je,H as Me,I as Ne,J as Pe,K as Y,L as Fe,M as Ie,N as Le,O as Re,P as ze,Q as X,R as Be,S as Ve,T as He,U as Ue,V as We,W as Ge,X as Ke,Y as qe,Z as Je,_ as Ye,a as Xe,b as Ze,c as Qe,f as $e,g as et,i as tt,j as nt,k as rt,l as it,m as at,o as ot,p as st,q as ct,r as lt,s as ut,v as dt,w as ft,x as pt,y as mt,z as ht}from"./bandGl-BkDaRtGH.js";import{a as gt,i as Z,n as _t,o as vt,r as yt,t as bt}from"./invert4-DkzV8seK.js";import{c as xt,l as St,o as Ct,s as wt}from"./sheen-CJ3xrtGi.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var Tt={},Et=new Map,Dt=new Set;function Ot(e){Tt=e}function kt(e){return typeof Tt[e]==`function`}function At(e){return Dt.has(e)&&!Et.has(e)&&!a(e)}function jt(e){if(a(e))return Promise.resolve(!0);let t=Tt[e];if(typeof t!=`function`)return null;let n=Et.get(e);if(n)return n;Dt.delete(e);let r=t().then(()=>a(e),()=>!1);return Et.set(e,r),r.then(t=>{!t&&Et.get(e)===r&&(Et.delete(e),Dt.add(e))}),r}function Mt(e){return Array.isArray(e)?e.map(Mt):typeof e==`object`&&e?Object.fromEntries(Object.entries(e).map(([e,t])=>[e,Mt(t)])):e}var Nt=new Set([`cameraTilt`,`cameraTurn`,`cameraZoom`,`cameraPanX`,`cameraPanY`]),Pt=new Set([`heightMax`,`flowTurn`,`flowSplit`,`lineStitch`,`lineGap`,`lineFlatten`,`lineCloseGap`,`strokeSigma`,`strokePrune`,`strokeRow`,`strokeOverlapBend`,`strokeTurnMax`,`strokeFitCrossTol`]);function Ft(e,t){return Number.isFinite(t)||t===1/0&&(Pt.has(e)||l(n(e)??void 0)?.ui?.infinityKeys?.includes(e)===!0)}function It(e,t){let n=Mt(t),r=new URLSearchParams(e.startsWith(`?`)?e.slice(1):e);for(let e of Object.keys(t)){if(Nt.has(String(e))||!r.has(String(e)))continue;let i=r.get(String(e));if(i===null)continue;let a=t[e];if(typeof a==`string`)n[e]=i;else if(typeof a==`number`&&i.trim()!==``){let t=Number(i);Ft(String(e),t)&&(n[e]=t)}}return n}function Lt(e){return e.mesh===!0&&e.drawCamera&&!e.stacked&&e.threadShow!==`off`}function Rt(e){return!e.band&&l(e.material?.name)?.traits?.cameraFast!==!1}var zt=.2;function Bt(e,t,n,r){return Math.min(n,Math.max(t,typeof e==`number`&&Number.isFinite(e)?e:r))}function Vt(e,t){let{k:n}=gt(e),r=Bt(e.plyPitch,1,1/0,6),i=typeof e.width==`number`&&Number.isFinite(e.width)?Math.max(2**-52,e.width):1,a=t??{ambient:0,diffuse:0,specular:0,ply:0,plyPitch:0,plyContrast:0,plySlope:0};return a.ambient=1-n,a.diffuse=n,a.specular=0,a.ply=Bt(e.ply,0,1,0),a.plyPitch=r*i,a.plyContrast=Bt(e.plyContrast,0,1,zt),a.plySlope=Bt(e.plySlope,-1,1,.35),a}var Ht=`この端末では素材の描き方を作れなかったので、標準で描いている`,Ut=3*Math.PI,Wt=.6,Gt=65536;function Kt(e,t,n){if(!(Number.isFinite(e)&&e>0)||!(Number.isFinite(t)&&t>0)||!(Number.isFinite(n)&&n>0))return 0;let r=e*t/n;return Number.isFinite(r)&&r>0?r:0}function qt(e){if(!(Number.isFinite(e)&&e>0))return{count:0,fade:0};let t=Math.ceil(e);return{count:t,fade:e-(t-1)}}function Jt(e,t){let n=0;for(let r=0;r<e.length;r+=1)t[e[r]]>0&&(n+=1);let r=new Int32Array(n*4),i=0,a=0;for(let n=0;n<e.length;n+=1){let o=e[n],s=t[o];s>0&&(r[a*4]=i,r[a*4+1]=o,r[a*4+2]=s,r[a*4+3]=0,i+=s,a+=1)}return{table:r,total:i}}function Yt(e,t){let n=e.count,r=new Int32Array(n),i=new Float32Array(n),a=new Float64Array(n),o=new Float32Array(n*4),{offsetX:s,offsetY:c,amount:l,threadWidth:u}=t;for(let t=0;t<n;t+=1){let n=e.start[t],d=e.start[t+1]-1;o[t*4]=e.center[n*3]-s,o[t*4+1]=e.center[n*3+1]-c,o[t*4+2]=e.center[d*3]-s,o[t*4+3]=e.center[d*3+1]-c;let f=Kt(l,Math.hypot(o[t*4+2]-o[t*4],o[t*4+3]-o[t*4+1]),u),p=qt(f);a[t]=f,r[t]=p.count,i[t]=p.fade}let{table:d,total:f}=Jt(t.order,r);return{count:r,fade:i,expect:a,needles:o,table:d,total:f}}function Xt(e,t,n,r){let i=[],a=n.threadWidth/n.amount,o=new Int32Array(t.count),s=0;if(Number.isFinite(a)&&a>0)for(let c=0;c<n.order.length&&s<r;c+=1){let l=n.order[c];if(t.start[l+1]-t.start[l]<2)continue;let u=e.visible[l],d=-(t.arcOrigin?.[l]??0),f=Math.max(0,d-u),p=Math.floor(f/a),m=Math.ceil(d/a);if(!Number.isSafeInteger(p)||!Number.isSafeInteger(m))continue;let h=Math.min(m-p,r-s);h<=0||(i.push(s,l,p,h),o[l]+=h,s+=h)}return{count:o,fade:new Float32Array(t.count),expect:new Float64Array(t.count),needles:e.needles,table:Int32Array.from(i),total:s}}var Zt=`
bool fuzzSewnHair(uint seed, int kFirst, int offset, float pitch, float low, float high, float visible, out int k, out float t) {
  k = kFirst + offset;
  float m = (float(k) + fuzzRand(seed, k, 0u)) * pitch;
  t = (high - m) / visible;
  return low <= m && m < high;
}
`;function Qt(e,t){let n=Wt*Math.max(0,e.curl)*3*Math.max(0,e.length)*t;return Number.isFinite(n)?n:0}function $t(e,t){return 2*Qt(e,t)}function en(e,t,n,r){let i=Qt(e,t);if(!(i>0))return 0;let a=Math.min(i*Ut*Ut/(8*r*r),4*i)*n;return Number.isNaN(a)?1/0:a}function tn(e,t,n){let r=Qt(e,t);if(!(r>0))return 1;let i=e.tolerance;if(en(e,t,n,1)<=i)return 1;if(!(i>0)||!Number.isFinite(n))return Gt;let a=Math.sqrt(r*Ut*Ut*n/(8*i));if(!Number.isFinite(a))return Gt;let o=Math.max(2,Math.min(Gt,Math.ceil(a)));for(;o>1&&en(e,t,n,o-1)<=i;)--o;for(;o<Gt&&!(en(e,t,n,o)<=i);)o+=1;return o}var nn=`
const float FUZZ_LENGTH_TAIL = ${3 .toFixed(1)};
const float FUZZ_CURL_OMEGA = ${Ut.toPrecision(9)};
const float FUZZ_CURL_GAIN = ${Wt.toFixed(2)};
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
`;function rn(e){let t=e.getExtension(`WEBGL_provoking_vertex`);return typeof t?.provokingVertexWEBGL==`function`&&(t.provokingVertexWEBGL(t.FIRST_VERTEX_CONVENTION_WEBGL),!0)}function an(e){let t,n,r,i,a=()=>{let e=globalThis.requestAnimationFrame;return typeof e==`function`?e:void 0},o=()=>{let t=e.checkFramebufferStatus(e.FRAMEBUFFER),n=t===e.FRAMEBUFFER_COMPLETE;return i=n?void 0:t,n};return{made:i=>{let s=a();if(rt(e)||!s||!Oe(e)||Ne(e))return r=void 0,n=o(),n;if(t!==void 0)return r=void 0,n=t,n;let c={framebuffer:i,armed:!1};r=c,n=void 0,s.call(globalThis,()=>{c.armed=!0})},status:()=>n,failureStatus:()=>i,pending:()=>r!==void 0,settle:()=>{let i=r;return i?i.armed?(r=void 0,e.bindFramebuffer(e.FRAMEBUFFER,i.framebuffer),t=o(),e.bindFramebuffer(e.FRAMEBUFFER,null),n=t,!0):!1:!0},reset:()=>{t=void 0,n=void 0,r=void 0,i=void 0}}}var on=Math.PI/180,sn=16,cn=8;function ln(e,t,n){return Math.max(0,e)+2*Math.max(0,t)+2*Math.max(0,n)+sn}function un(e,t,n){let r=Math.max(0,e),i=Math.max(0,t),a=Math.max(0,n);if(!(r>0))return 0;let o=i+a+sn+cn;return Math.min(60,2*Math.atan(r/(r+i+a+o))/on)}function dn(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a=0;a<e.count;a+=1){let o=e.start[a],s=e.start[a+1];if(!(s<=o))for(let a of[o,s-1]){let o=e.center[a*3],s=e.center[a*3+1];o<t&&(t=o),o>r&&(r=o),s<n&&(n=s),s>i&&(i=s)}}return{minX:t,minY:n,maxX:r,maxY:i}}function fn(e,t){let{minX:n,minY:r,maxX:i,maxY:a}=e;if(!Number.isFinite(n+r+i+a))return 0;let o=Math.max(Math.abs(n-t.x),Math.abs(i-t.x)),s=Math.max(Math.abs(r-t.y),Math.abs(a-t.y));return Math.hypot(o,s)}function pn(e,t){return fn(dn(e),t)}function mn(e){let{cssW:t,cssH:n,center:r}=e,i=Number.isFinite(e.zoom)&&e.zoom>0?e.zoom:1,a=ot(e.tilt,e.turn),o=r.x,s=r.y,c=new Float64Array(16);for(let e=0;e<3;e+=1)c[e]=a[e*3],c[4+e]=a[e*3+1],c[8+e]=a[e*3+2],c[12+e]=-(a[e*3]*o+a[e*3+1]*s);c[15]=1;let l=un(e.rScene,e.zLimit,e.width),u=Number.isFinite(e.fov)?Math.max(0,e.fov):0,d=Math.min(u,l),f=ln(e.rScene,e.zLimit,e.width),p=new Float64Array(16),m=2*o/t-1,h=1-2*s/n;if(d>0){let r=e.rScene/Math.tan(d*on/2),a=Math.max(cn,r-f),o=r+f,s=(o+a)/(o-a),l=2*o*a/(o-a);return p[0]=2*i*r/t,p[5]=-2*i*r/n,p[8]=-m,p[9]=-h,p[10]=-s,p[11]=-1,p[12]=m*r,p[13]=h*r,p[14]=s*r-l,p[15]=r,{view:c,proj:p,fov:d,eye:r,near:a,far:o,depthExtent:f}}return p[0]=2*i/t,p[5]=-2*i/n,p[10]=-1/f,p[12]=m,p[13]=h,p[15]=1,{view:c,proj:p,fov:0,eye:0,near:-f,far:f,depthExtent:f}}var hn=1e-12;function gn(e,t,n,r,i){let a=Math.abs(e),o=Math.abs(t),s=Math.abs(n),c=0;o<a&&(c=1),s<(c===0?a:o)&&(c=2);let l=c===0?e:c===1?t:n,u=+(c===0)-l*e,d=+(c===1)-l*t,f=+(c===2)-l*n,p=Math.hypot(u,d,f);u/=p,d/=p,f/=p,r[i]=u,r[i+1]=d,r[i+2]=f}var _n=new Float64Array,vn=new Uint8Array;function yn(e,t,n,r,i,a,o){if(n<=0)return;let s=Math.max(0,n-1);_n.length<s*3&&(_n=new Float64Array(s*3),vn=new Uint8Array(s));let c=_n,l=vn,u=-1,d=0;a[o]=0;for(let n=0;n<s;n+=1){let r=(t+n)*3,i=e[r+3]-e[r],s=e[r+4]-e[r+1],f=e[r+5]-e[r+2],p=Math.hypot(i,s,f);d+=p,a[o+n+1]=d,p>hn?(c[n*3]=i/p,c[n*3+1]=s/p,c[n*3+2]=f/p,l[n]=1,u<0&&(u=n)):l[n]=0}let f=u;for(let e=0;e<s;e+=1)l[e]?f=e:f>=0?(c[e*3]=c[f*3],c[e*3+1]=c[f*3+1],c[e*3+2]=c[f*3+2]):(c[e*3]=1,c[e*3+1]=0,c[e*3+2]=0);for(let e=0;e<n;e+=1){let t=(o+e)*3,a,l,u;if(s===0)a=1,l=0,u=0;else if(e===0||e===n-1){let t=(e===0?0:s-1)*3;a=c[t],l=c[t+1],u=c[t+2]}else{let t=(e-1)*3,n=e*3;a=c[t]+c[n],l=c[t+1]+c[n+1],u=c[t+2]+c[n+2];let r=Math.hypot(a,l,u);r>1e-9?(a/=r,l/=r,u/=r):(a=c[n],l=c[n+1],u=c[n+2])}if(r[t]=a,r[t+1]=l,r[t+2]=u,e===0){gn(a,l,u,i,t);continue}let d=t-3,f=i[d]*a+i[d+1]*l+i[d+2]*u,p=i[d]-f*a,m=i[d+1]-f*l,h=i[d+2]-f*u,g=Math.hypot(p,m,h);g>1e-6?(i[t]=p/g,i[t+1]=m/g,i[t+2]=h/g):gn(a,l,u,i,t)}}function bn(e){if(!(e<0))return 2;let t=Math.sqrt(Math.max(0,1-e*e))/-e;return Math.min(2,t)}function xn(e,t,n){return!(t>0)||!(e>0)||!(n>0)?0:Math.min(t*e,.5*n)}function Sn(e,t,n){if(!(n>0)||!(t>0)||!(e<n))return 0;let r=Math.max(0,e)/n;return t*(1-r*r*(3-2*r))**4}var Cn=`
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
`;function wn(e,t,n){if(!(n>0)||!(t>0)||!(e<n)||!Number.isFinite(n))return 0;let r=Math.max(0,e)/n,i=t*4*(1-r*r*(3-2*r))**3*6*r*(1-r)/n;return i/Math.hypot(1,i)}function Tn(e,t,n,r,i,a){let o=Math.sqrt(Math.max(0,1-r*r)),s=o*e,c=o*t,l=o*n+i*r,u=Math.hypot(s,c,l);u>1e-12?(s/=u,c/=u,l/=u):(s=e,c=t,l=n),a[0]=s,a[1]=c,a[2]=l}var En=new Float64Array(3);function Dn(e,t,n,r,i){return Tn(e,t,n,r,i,En),En}function On(e,t,n,r,i,a,o,s,c,l){let u=e[t]??0;for(let e=0;e<u*3;e+=1)s[e]=n[e],c[e]=r[e],l[e]=i[e];if(!(o>0)||!(a>0))return 0;let d=0;for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];if(i-t<3)continue;kn.length<i-t&&(kn=new Float64Array(i-t));let u=0;kn[0]=0;for(let e=t+1;e<i;e+=1)u+=Math.hypot(n[e*3]-n[e*3-3],n[e*3+1]-n[e*3-2],n[e*3+2]-n[e*3-1]),kn[e-t]=u;let f=xn(a,o,u);if(f>0)for(let e=t;e<i;e+=1){let r=kn[e-t],o=u-r,p=r<=o?r:o,m=r<=o?1:-1,h=Sn(p,a,f);if(!(h>0))continue;d+=1,s[e*3+2]=n[e*3+2]-h;let g=e>t?e-1:e,_=e+1<i?e+1:e,v=n[_*3]-n[g*3],y=n[_*3+1]-n[g*3+1],b=n[_*3+2]-n[g*3+2],x=Math.hypot(v,y,b);if(x>0){Tn(v/x,y/x,b/x,wn(p,a,f),m,En),v=En[0],y=En[1],b=En[2];for(let t of[c,l]){let n=t[e*3]*v+t[e*3+1]*y+t[e*3+2]*b,r=t[e*3]-n*v,i=t[e*3+1]-n*y,a=t[e*3+2]-n*b,o=Math.hypot(r,i,a);o>1e-9&&(t[e*3]=r/o,t[e*3+1]=i/o,t[e*3+2]=a/o)}}}}return d}var kn=new Float64Array,An=new Float64Array,jn=new Float64Array,Mn=new Float64Array;function Nn(e,t){let n=e.start[e.count],r=t??new Float32Array(12*n);Mn.length<n&&(An=new Float64Array(n*3),jn=new Float64Array(n*3),Mn=new Float64Array(n));let i=e.center;for(let t=0;t<e.count;t+=1){let n=e.start[t],a=e.start[t+1],o=a-n;yn(i,n,o,An,jn,Mn,n);for(let e=n;e<a;e+=1){let s=e*12;r[s]=i[e*3],r[s+1]=i[e*3+1],r[s+2]=i[e*3+2],r[s+3]=Mn[e],r[s+4]=An[e*3],r[s+5]=An[e*3+1],r[s+6]=An[e*3+2],r[s+7]=t,r[s+8]=jn[e*3],r[s+9]=jn[e*3+1],r[s+10]=jn[e*3+2];let c=0;o>=2&&e===n?c=-(1+bn(-An[e*3+2])):o>=2&&e===a-1&&(c=1+bn(An[e*3+2])),r[s+11]=c}}return r}var Pn=0,Fn=1,In=2,Ln=3,Rn=4,zn=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function Bn(e,t,n,r,i){return`#version 300 es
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
${i?`uniform int uSewLineBase;
uniform int uScanStep;
`:``}out vec4 outValue;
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
  if (uKind == ${Pn}) {
    // markEdges の S・R: 端を沈めた軸の点の画面の位置と、画面の半径(r は沈める前の点の実効の半径)+ 帯の幅。
    vec3 at = fetchPoint(t * 3).xyz;
    float r = effectiveRadius(at);
    vec3 axis = axisAt(t);
    outValue = vec4(screenOf(axis), r * pixelsAt(axis) + uFringe, 0.0);
    return;
  }
${i?`  if (uKind == ${Ln} || uKind == ${Rn}) {
    int line = int(fetchPoint(t * 3 + 1).w + 0.5) >> 1;
    vec4 info = lineAt(${r} * line + 2);
    int first = int(info.y + 0.5);
    int last = int(info.z + 0.5);
    if (t > last || !(last > first)) {
      outValue = vec4(0.0, -3.0e38, 0.0, -3.0e38);
      return;
    }
    if (uKind == ${Ln}) {
      vec4 s = screenAt(t);
      vec2 a = screenAt(max(t - 1, first)).xy;
      vec2 b = screenAt(min(t + 1, last)).xy;
      float reach = tightAt(a, s.xy, b, s.z, t == first, t == last) ? s.z : -3.0e38;
      outValue = vec4(length(s.xy - a), reach, length(b - s.xy), reach);
      return;
    }
    // xy は頭から、zw は尾からの累積(区間の長さ、今の点まで届く量)。
    // 隣の区画の届きを、今ある区画を通る距離だけ減らしてから合わせる。
    vec4 sums = screenAt(t);
    if (t - uScanStep >= first) {
      vec2 prev = screenAt(t - uScanStep).xy;
      sums.xy = vec2(prev.x + sums.x, max(sums.y, prev.y - sums.x));
    }
    if (t + uScanStep <= last) {
      vec2 next = screenAt(t + uScanStep).zw;
      sums.zw = vec2(sums.z + next.x, max(sums.w, next.y - sums.z));
    }
    outValue = sums;
    return;
  }
`:``}  if (uKind == ${Fn}) {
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
    ${i?`if (uSewLineBase > 0) {
      if (p <= last && last > first) {
        tight = screenAt(p).y >= 0.0 || screenAt(min(p + 1, last)).w >= 0.0 ? 1.0 : 0.0;
      }
    } else `:``}if (last > first) {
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
${i?`  if (uSewLineBase > 0 && t >= uSewLineBase) {
    outValue = lineAt(t);
    return;
  }
`:``}  int line = t / ${r};
  int k = t - line * ${r};
  vec4 base = lineAt(t);
  if (${i?`k == 2 || (k >= 3 && uSewLineBase == 0)`:`k >= 2`}) {
    outValue = base;
    return;
  }
  vec4 info = lineAt(${r} * line + 2);
  int first = int(info.y + 0.5);
  int last = int(info.z + 0.5);
${i?`  if (k >= 3) {
    // 切りの後の頭と尾から、潜りの針の面を取り直す。
    int end = k == 3 ? first : last;
    int nearEnd = k == 3 ? first + 1 : last - 1;
    vec2 at = fetchPoint(end * 3).xy;
    vec2 outward = last > first ? at - fetchPoint(nearEnd * 3).xy : vec2(0.0);
    float len = length(outward);
    outValue = uTuck > 0.0 && len > 0.0 ? vec4(at, outward / len) : vec4(0.0);
    return;
  }
`:``}  if (!(last > first)) {
    outValue = vec4(0.0);
    return;
  }
  outValue = k == 0
    ? vec4(screenAt(first).xy, screenAt(first + 1).xy)
    : vec4(screenAt(last).xy, screenAt(last - 1).xy);
}`}function Vn(e,t,n){let r=e.createProgram();if(!r)return null;let i=[];for(let[a,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=pt(e,a,o);if(!t)break;i.push(t),e.attachShader(r,t)}if(i.length!==2){for(let t of i)Ie(e,t);return e.deleteProgram(r),null}return e.linkProgram(r),{program:r,shaders:i}}function Hn(e,t){let{program:n,shaders:r}=t,i=e.getProgramParameter(n,e.LINK_STATUS)===!0;i||nt(e,n,`edgePass`,r);for(let t of r)Ie(e,t);return i?n:(e.deleteProgram(n),null)}function Un(e,t,n,r,i=!1){let a=Math.log2(t),o=e.getExtension(`EXT_color_buffer_float`)!==null&&Number.isInteger(a),s=e.getExtension(`KHR_parallel_shader_compile`)!==null||Ne(e),c=o?Vn(e,zn,Bn(r,t-1,a,n,i)):null,l=null,u=c===null,d=()=>{if(u||!c)return;let r=Hn(e,c);c=null,u=!0,l=r?Wn(e,r,t,n,i):null};return{ready:()=>u?!0:c&&s&&!ke(e,c.program)?!1:(d(),!0),pass:()=>(d(),l)}}function Wn(e,t,n,r,i){let a=e.createFramebuffer(),o=e.createVertexArray(),s=e.createTexture(),c=e.createTexture(),l=e.createTexture();if(!a||!o||!s||!c||!l)return e.deleteProgram(t),null;let[u,d,f]=yt.edgePass,p=[u,d,f].map(t=>Z(e,t)),m=n=>e.getUniformLocation(t,n),h={points:m(`uPoints`),lines:m(`uLines`),screen:m(`uScreen`),viewProj:m(`uViewProj`),pixelScale:m(`uPixelScale`),radius:m(`uRadius`),widen:m(`uWiden`),minRadius:m(`uMinRadius`),tuck:m(`uTuck`),fringe:m(`uFringe`),viewport:m(`uViewport`),kind:m(`uKind`),count:m(`uCount`),...i?{sewLineBase:m(`uSewLineBase`),scanStep:m(`uScanStep`)}:{}};for(let t of[s,c,l])e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);e.bindTexture(e.TEXTURE_2D,null);let g=0,_,v=new WeakSet,y=t=>{g=t,e.bindTexture(e.TEXTURE_2D,l),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,t,0,e.RGBA,e.FLOAT,null),v.delete(l)};return{setBase:(t,r,i,a,o,l)=>{e.activeTexture(p[0]),e.bindTexture(e.TEXTURE_2D,s),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,r,0,e.RGBA,e.FLOAT,t),e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,a,0,e.RGBA,e.FLOAT,i);let u=Math.max(1,Math.ceil(o/n));return u>g&&y(u),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),{points:s,lines:c,pointCount:o,lineCount:l}},run:(s,c,m,b=!1)=>{let{pointCount:x,lineCount:S}=s,C=Math.max(1,Math.ceil(x/n));C>g&&(e.activeTexture(p[2]),y(C),e.bindTexture(e.TEXTURE_2D,null)),e.useProgram(t),e.uniform1i(h.points,u),e.uniform1i(h.lines,d),e.uniform1i(h.screen,f);let w=i?s.sewnPoints:void 0;i&&e.uniform1i(h.sewLineBase??null,w===void 0?0:S*r),e.uniformMatrix4fv(h.viewProj,!1,c.viewProj),e.uniform1f(h.pixelScale,c.pixelScale),e.uniform1f(h.radius,c.radius),e.uniform1f(h.widen,c.widen),e.uniform1f(h.minRadius,c.minRadius),e.uniform1f(h.tuck,c.tuck),e.uniform1f(h.fringe,c.fringe),e.uniform2f(h.viewport,c.viewportW,c.viewportH),e.activeTexture(p[0]),e.bindTexture(e.TEXTURE_2D,s.points),e.activeTexture(p[1]),e.bindTexture(e.TEXTURE_2D,s.lines),e.activeTexture(p[2]),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindVertexArray(o),e.bindFramebuffer(e.FRAMEBUFFER,a),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0);let T=[[Pn,l,C,x,void 0],[Fn,m.points,m.pointRows,x*3,m.pointLayer],[In,m.lines,m.lineRows,S*(r+(w===void 0?0:1)),m.lineLayer]];for(let[t,r,i,a,o]of T){if(t===In&&w!==void 0&&(e.activeTexture(p[2]),e.bindTexture(e.TEXTURE_2D,l),e.activeTexture(e.TEXTURE0)),o===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,r,0,o),b&&!v.has(r)){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error(`edgePass: framebuffer が COMPLETE でない`);v.add(r)}if(e.viewport(0,0,n,i),e.uniform1i(h.kind,t),e.uniform1i(h.count,a),e.drawArrays(e.TRIANGLES,0,3),o!==void 0&&e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,null,0,0),t===Pn){if(e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.activeTexture(p[2]),w!==void 0){if(!_){let t=e.createTexture(),n=e.createTexture();if(!t||!n)throw Error(`edgePass: 縁の累積の texture を作れない`);_={textures:[t,n],rows:0}}if(C>_.rows){for(let t of _.textures)e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,C,0,e.RGBA,e.FLOAT,null);_.rows=C}let[t,r]=_.textures;e.bindTexture(e.TEXTURE_2D,l);let i=(n,i)=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.uniform1i(h.kind,n),e.uniform1i(h.scanStep??null,i),e.drawArrays(e.TRIANGLES,0,3),e.bindTexture(e.TEXTURE_2D,t),[t,r]=[r,t]};i(Ln,0);for(let e=1;e<w;e*=2)i(Rn,e)}else e.bindTexture(e.TEXTURE_2D,l);e.activeTexture(e.TEXTURE0)}}e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.bindVertexArray(null);for(let t of p)e.activeTexture(t),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)}}}var Gn=`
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
  float w = tanBeta > 0.0 && !isinf(tanBeta) ? ${et(st)} * tStar * tanBeta : 0.0;
  if (w == 0.0) return x < r ? 1.0 : 0.0;
  return max(0.0, min(min(1.0, r / w), 0.5 + 0.5 * ((r - x) / w)));
}

float hairShadowedShade(float shade, float ambient, float occ) {
  return ambient + (shade - ambient) * (1.0 - clamp(occ, 0.0, 1.0));
}
`;function Kn(e){let t=new Float64Array(e.count*6).fill(NaN);for(let n=0;n<e.count;n+=1){let r=e.start[n],i=e.start[n+1];if(!(i>r))continue;let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=!0;for(let t=r;t<i;t+=1){let n=e.center[t*3],r=e.center[t*3+1],i=e.center[t*3+2];if(!(Number.isFinite(n)&&Number.isFinite(r)&&Number.isFinite(i))){d=!1;break}n<a&&(a=n),r<o&&(o=r),i<s&&(s=i),n>c&&(c=n),r>l&&(l=r),i>u&&(u=i)}d&&t.set([a,o,s,c,l,u],n*6)}return t}function qn(e){let{items:t,slots:n}=e,r=e.boxes&&e.boxes.length===t.count*6?e.boxes:Kn(t),i=e.viewProj,a=Number.isFinite(e.pad)&&e.pad>0?e.pad:0,o=1+2*Math.max(0,e.marginPx)/Math.max(1,e.viewport[0]),s=1+2*Math.max(0,e.marginPx)/Math.max(1,e.viewport[1]),c=e.sections??null,l=new Uint8Array(t.count),u=!1;for(let e=0;e<t.count;e+=1){if(!c&&!(n[e]>0))continue;let t=e*6;if(!Number.isFinite(r[t]))continue;let d=0,f=0,p=0,m=0,h=0,g=!0;for(let e=0;e<8;e+=1){let n=e&1?r[t+3]+a:r[t]-a,c=e&2?r[t+4]+a:r[t+1]-a,l=e&4?r[t+5]+a:r[t+2]-a,u=i[0]*n+i[4]*c+i[8]*l+i[12],_=i[1]*n+i[5]*c+i[9]*l+i[13],v=i[3]*n+i[7]*c+i[11]*l+i[15];if(!(Number.isFinite(u)&&Number.isFinite(_)&&Number.isFinite(v))){g=!1;break}u<-o*v&&(d+=1),u>o*v&&(f+=1),_<-s*v&&(p+=1),_>s*v&&(m+=1),v>0||(h+=1)}!g||d<8&&f<8&&p<8&&m<8&&h<8||(l[e]=1,u=!0)}if(!u)return null;if(c){let e=c.starts;for(let n=0;n+1<e.length;n+=1){let r=Math.max(0,Math.floor(e[n])),i=Math.min(c.order.length,Math.floor(e[n+1])),a=!1;for(let e=r;e<i&&!a;e+=1){let n=c.order[e];n>=0&&n<t.count&&l[n]===0&&(a=!0)}if(a)for(let e=r;e<i;e+=1){let n=c.order[e];n>=0&&n<t.count&&(l[n]=0)}}}let d=null;for(let e=0;e<t.count;e+=1)l[e]!==0&&n[e]>0&&(d??=Int32Array.from(n),d[e]=0);return d}var Jn=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,Yn=(e,t)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp isampler2D;
ivec2 texAt(int i) {
  return ivec2(i & ${e}, i >> ${t});
}
`,Xn=e=>`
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
`,Zn=(e,t)=>`${Yn(e,t)}${Xn(t)}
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
}`,Qn=(e,t)=>`${Yn(e,t)}${Xn(t)}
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
}`,$n=(e,t,n)=>`${Yn(e,t)}${Xn(t)}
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
}`;function er(e,t,n,r,i){let a=t=>{let n=new Map;return{program:t,loc:r=>(n.has(r)||n.set(r,e.getUniformLocation(t,r)),n.get(r)??null)}},o=(t,n)=>{let r=ze(e,Jn,t,t=>e.linkProgram(t),n);if(!r)return null;let i=!0;for(let t of r.shaders)e.getShaderParameter(t,e.COMPILE_STATUS)||(Te(e,t,n),i=!1);i&&!e.getProgramParameter(r.program,e.LINK_STATUS)&&(nt(e,r.program,n),i=!1),i||console.error(`hairOrderGpu: shader の compile に失敗`,e.getShaderInfoLog(r.shaders[1])??e.getProgramInfoLog(r.program));for(let t of r.shaders)Ie(e,t);return i?a(r.program):(e.deleteProgram(r.program),null)},s=(t,n)=>ft(e,{start:()=>ze(e,Jn,t,t=>e.linkProgram(t),n),adopt:a,sync:()=>o(t,n),failed:e=>console.error(`hairOrderGpu: shader の compile に失敗`,e)}),c={init:s(Zn(n,r),`hairOrderGpu/init`),scan:s(Qn(n,r),`hairOrderGpu/scan`),table:s($n(n,r,i),`hairOrderGpu/table`)},l=[c.init,c.scan,c.table],u=()=>{let e=l.map(e=>e.poll());if(e.some(e=>e===null))return!1;if(!e.some(e=>e===void 0))return!0},d=null,f=[null,null],p=0,m=()=>yt.hairPrecompute.map(t=>Z(e,t)),h=n=>{let r=e.createTexture();return r?(e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32I,t,n,0,e.RGBA_INTEGER,e.INT,null),r):null},g=(n,r)=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.viewport(0,0,t,r),e.drawArrays(e.TRIANGLES,0,3)},_=()=>{for(let t of m().slice(0,2))e.activeTexture(t),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)};return{ready:u,pending:()=>l.some(e=>e.pending()),settle:()=>l.map(e=>e.settle()).every(Boolean),build:(n,r,a,o,s,l,v,y)=>{if(u()!==!0||s<=0||r<=0)return!1;let b=c.init.peek(),x=c.scan.peek(),S=c.table.peek(),[C,w]=m(),T=n.blockRows*r;if(!f[0]||!f[1]||T>p){for(let t of f)t&&e.deleteTexture(t);if(e.activeTexture(C),f=[h(T),h(T)],p=T,e.bindTexture(e.TEXTURE_2D,null),!f[0]||!f[1])return!1}if(d??=e.createFramebuffer(),!d)return!1;e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,d),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0);try{e.useProgram(b.program),e.uniform1i(b.loc(`uBlockRows`),n.blockRows),e.uniform1i(b.loc(`uCount`),s),e.uniform1i(b.loc(`uLineTexels`),o),e.uniform1i(b.loc(`uOrders`),yt.hairPrecompute[0]),e.uniform1i(b.loc(`uLines`),yt.hairPrecompute[1]),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,n.texture),e.activeTexture(w),e.bindTexture(e.TEXTURE_2D,a),g(f[0],T),_();let c=0;e.useProgram(x.program),e.uniform1i(x.loc(`uBlockRows`),n.blockRows),e.uniform1i(x.loc(`uCount`),s),e.uniform1i(x.loc(`uIn`),yt.hairPrecompute[0]);for(let t=1;t<s;t*=2)e.uniform1i(x.loc(`uStep`),t),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,f[c]),g(f[1-c],T),e.bindTexture(e.TEXTURE_2D,null),c=1-c;let u=l+Math.ceil(v/(1<<i)),d=Math.max(1,Math.ceil(Math.max(1,u)/t));e.useProgram(S.program),e.uniform1i(S.loc(`uBlockRows`),n.blockRows),e.uniform1i(S.loc(`uCount`),s),e.uniform1i(S.loc(`uEntries`),l),e.uniform1i(S.loc(`uTotal`),v),e.uniform1i(S.loc(`uScan`),yt.hairPrecompute[0]);for(let t=0;t<r;t+=1){let n=y[t];if((!n.tex||d>n.rows)&&(n.tex&&e.deleteTexture(n.tex),e.activeTexture(w),n.tex=h(d),n.rows=d,e.bindTexture(e.TEXTURE_2D,null),!n.tex))return!1;e.uniform1i(S.loc(`uLevel`),t),e.activeTexture(C),e.bindTexture(e.TEXTURE_2D,f[c]),g(n.tex,n.rows)}return _(),!0}finally{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),_()}}}}var tr=Math.SQRT1_2,nr=`この端末では毛羽の描き方を作れなかったので、毛羽を描いていない`,rr=`この端末は層ごとの混ぜ(OES_draw_buffers_indexed)を持たないので、ガラスの毛は量に依らず 2 回の描きで描いている`;function ir(e,t){return`${e===`rgba16f`?`毛の影の層は 16F`:`毛の影の層は RGBA8 の退き`}、${t===`precompute`?`毛の本体は前計算の路`:`毛の本体は vertex の路`}で描いている`}var ar=yt.hairTable[0],or=yt.hairTable[1],sr=1024,{mask:cr,shift:lr}=tt(sr),ur=2,dr=5,fr=32,pr=e=>Math.floor(e.getParameter(e.MAX_TEXTURE_SIZE)*sr/1.03125),mr=.4,hr=4,gr=(e,t,n)=>`${n?`${Zt}\nuniform float uSewnPitch;`:``}
uniform sampler2D uPoints;
${n?`uniform sampler2D uGeometryLines;
uniform int uGeometryLineStride;
`:``}uniform isampler2D uHairTable;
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

${n?`// 点の表を GPU が切ったときは、実際の尾の点を描き手の線の表から取る。
ivec2 hairPointRange(int line, vec4 info) {
  if (uGeometryLineStride > 0) {
    int at = uGeometryLineStride * line + 2;
    vec4 range = texelFetch(uGeometryLines, ivec2(at & ${e}, at >> ${t}), 0);
    return ivec2(int(range.y), int(range.z - range.y) + 1);
  }
  return ivec2(int(info.z + 0.5), max(int(info.w + 0.5), 1));
}

`:``}${Cn}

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
  return texelFetch(uHairTable, ivec2(e & ${cr}, e >> ${lr}), 0);
}

vec4 hairLine(int texel) {
  return texelFetch(uHairLines, ivec2(texel & ${cr}, texel >> ${lr}), 0);
}

${_r}

vec4 flowLineOf(int line) {
  return texelFetch(uFlowLine, ivec2(line & ${cr}, line >> ${lr}), 0);
}

vec4 flowMatAt(int x) {
  return texelFetch(uFlowMat, ivec2(x & ${cr}, x >> ${lr}), 0);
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
  // 探す範囲は、毛 ${fr} 本ごとの区画の索引(表の entry の後ろ、1 区画 1 texel = (区画の頭の毛の entry, 尾の毛の entry))で狭める。
  ivec4 bucket = hairEntry(uEntries + (hair >> ${dr}));
  int lo = bucket.x;
  int hi = bucket.y;
  while (lo < hi) {
    int mid = (lo + hi + 1) / 2;
    if (hairEntry(mid).x <= hair) lo = mid;
    else hi = mid - 1;
  }
  ivec4 entry = hairEntry(lo);
  int base = entry.y;
  int k${n?``:` = hair - entry.x`};
  vec4 needles = hairLine(${ur} * base);
  vec4 info = hairLine(${ur} * base + 1);
  float c = info.x;
  // P237: 毛の素性(種・長さ・向きの乱数・端数の薄め)は静止の基準 (base, k) のまま。根元・接線・弧の法線は今の縫い目 line の素材の割合 t の点。
  int line;
  float t;
  float w;
${n?`  line = base;
  float visible = info.x;
  float high = info.y;
  float low = max(0.0, high - visible);
  bool inside = fuzzSewnHair(fuzzLineSeed(needles), entry.z, hair - entry.x, uSewnPitch, low, high, visible, k, t);
  t = inside ? clamp(t, 0.0, 1.0) : 0.0;
  w = inside ? 1.0 : 0.0;`:`  hairPlace(base, fuzzHairT(needles, c, k), line, t, w);`}
  vec4 now = line == base ? info : hairLine(${ur} * line + 1);
${n?`  ivec2 range = hairPointRange(line, now);
  int first = range.x;
  int count = range.y;`:`  int first = int(now.z + 0.5);
  int count = max(int(now.w + 0.5), 1);`}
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
  fade = ${n?`1.0`:`k == entry.z - 1 ? info.y : 1.0`};
  hairValuesLine = line;
}
`,_r=`
vec4 flowIn(int texel) {
  return texelFetch(uFlowIn, ivec2(texel & ${cr}, texel >> ${lr}), 0);
}`,vr=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,yr=`
uniform float uOne;
void flowAdd(inout vec2 acc, float v) {
  float y = v - acc.y;
  float t = acc.x + y;
  acc.y = (t * uOne - acc.x) - y;
  acc.x = t;
}
float flowSum(vec2 acc) {
  return acc.x - acc.y;
}`,br=`${vr}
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
${_r}
${yr}

// 位置の texel v(v.z = 線)の線の e。
float flowEOf(vec4 v) {
  if (uEUniform == 1) return uE;
  int line = int(v.z + 0.5);
  return texelFetch(uFlowE, ivec2(line & ${cr}, line >> ${lr}), 0).r;
}

// 線の歪み s(main の lineStretchOf と同じ式。割合 s = e、絶対値 s = e·U/L0、有限の正でなければ 0)。
float flowStrain(vec4 v) {
  float e = flowEOf(v);
  if (uRatio == 1 || e == 0.0) return e;
  float s = v.x > 0.0 ? e * uUnit / v.x : 0.0;
  return s > 0.0 && s < 3.0e38 ? s : 0.0;
}

void main() {
  int x = (int(gl_FragCoord.y) << ${lr}) + int(gl_FragCoord.x);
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
}`,xr=`${vr}
uniform sampler2D uFlowIn;
uniform sampler2D uFlowGain;
uniform int uCount;
uniform int uFlowMode;
out vec4 outColor;
${_r}
${yr}

vec4 flowGainAt(int x) {
  return texelFetch(uFlowGain, ivec2(x & ${cr}, x >> ${lr}), 0);
}

void main() {
  int x = (int(gl_FragCoord.y) << ${lr}) + int(gl_FragCoord.x);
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
}`,Sr=`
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
  float widthPx = uHairWidth.x / max(clip.w, 1e-6) * mix(1.0, ${mr.toFixed(2)}, q);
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
`,Cr=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp isampler2D;
`,wr=(e,t,n)=>`${Cr}
${nn}
${gr(e,t,n)}
${Sr}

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
}`,Tr=`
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
`,Er=`${Cr}
uniform sampler2D uHairA;
uniform sampler2D uHairB;
uniform sampler2D uHairC;
uniform sampler2D uHairD;

${nn}
${Tr}
${Sr}

void main() {
  ivec3 hv = hairInstanceVertex();
  ivec2 at = ivec2(hv.x & ${cr}, hv.x >> ${lr});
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
}`,Dr=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,Or=(e,t,n)=>`${Cr}
uniform int uTotal;

layout(location = 0) out vec4 outA;
layout(location = 1) out vec4 outB;
layout(location = 2) out vec4 outC;
layout(location = 3) out vec4 outD;

${nn}
${Tr}
${gr(e,t,n)}

void main() {
  int hair = (int(gl_FragCoord.y) << ${lr}) + int(gl_FragCoord.x);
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
}`,kr=`
uniform int uNodes;
uniform mat4 uViewProj;
// 光の向きの比 L.xy / L.z と、光が布より上にあるか(0/1)。
uniform vec3 uShadowShift;
// (描き先の幅 px, 高さ px, 倍率 s, 余白 texel)。
uniform vec4 uLayerMap;
// P266: 格子の寄せ(texel、hairShadowLayer.ts の hairShadowLayerShift)。texel の座標 = device px / s + 余白 − 寄せ(格子を世界の錨に合わせる)。
uniform vec2 uLayerShift;
// (毛の半径(世界、根元), 不透明)。
uniform vec2 uHairRadius;
// 光の水平の向き(世界。法線の最後の退き)。
uniform vec2 uLightDir;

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

float hairLayerHalfWidth(float q, vec2 sEnd, vec2 tEnd, vec2 nW, vec2 axis) {
  float r = uHairRadius.x * mix(1.0, ${mr.toFixed(2)}, q);
  vec2 off = hairLayerTexel(sEnd + r * nW).xy - tEnd;
  return abs(off.x * axis.y - off.y * axis.x);
}

const int HAIR_LAYER_ARC = 8;

float hairLayerRatio(vec3 root, vec3 lenDir, vec3 curlU, vec3 curlV) {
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
  return ratio;
}
`,Ar=`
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
  // 毛の半径を層へ写した、軸に直交する幅(世界の法線 nW の ±r を写した点の、軸からの距離)。
  vec2 sw = s1 - s0;
  float swl = length(sw);
  vec2 nW = swl > 0.0 ? vec2(-sw.y, sw.x) / swl : vec2(-lenDir.y, lenDir.x);
  if (!(length(nW) > 0.0)) nW = vec2(-uLightDir.y, uLightDir.x);
  nW = length(nW) > 0.0 ? normalize(nW) : vec2(0.0, 1.0);
`,jr=`
uniform vec2 uLayerSize;
out float vAlong;
out float vAcross;
out float vHalf;
out float vShadowZ;
flat out float vLength;
flat out vec2 vBox;
flat out float vWeight;
flat out float vRatio;
`,Mr=`
  // P261(issue #494): 1 毛 = 1 instance(毛 = gl_InstanceID、毛の内の頂点 = gl_VertexID の 6·N_s)。区間ごとの四角は今のまま。
  int hair = gl_InstanceID;
  int rest = gl_VertexID;
  int seg = rest / 6;
  int corner = rest - seg * 6;
  // 2 つの三角: (0,−)(1,−)(0,+) と (0,+)(1,−)(1,+)。
  int end = corner == 1 || corner == 4 || corner == 5 ? 1 : 0;
  float side = corner == 2 || corner == 3 || corner == 5 ? 1.0 : -1.0;
`,Nr=`
  vec2 n = vec2(-axis.y, axis.x);
  float a = max(abs(axis.x), abs(axis.y));
  float b = min(abs(axis.x), abs(axis.y));
  float reach = 0.5 * (a + b) + 1e-3;
  float along = end == 0 ? -reach : len + reach;
  float across = side * (halfWidth + reach);
  vec2 t = origin + along * axis + across * n;
  gl_Position = dead ? vec4(-2.0, -2.0, 0.0, 1.0) : vec4(t / uLayerSize * 2.0 - 1.0, 0.0, 1.0);
  vAlong = along;
  vAcross = across;
  vHalf = halfWidth;
  vShadowZ = shadowZ;
  vLength = len;
  vBox = vec2(a, b);
  vWeight = weight;
`,Pr=(e,t,n)=>`${Cr}
${nn}
${gr(e,t,n)}
${kr}
${jr}

void main() {
${Mr}
${Ar}
  float q = end == 0 ? q0 : q1;
  vec2 sEnd = end == 0 ? s0 : s1;
  vec2 tEnd = end == 0 ? t0.xy : t1.xy;
  float halfWidth = hairLayerHalfWidth(q, sEnd, tEnd, nW, axis);
  vec2 origin = t0.xy;
  float shadowZ = end == 0 ? p0.z : p1.z;
  float weight = clamp(uHairRadius.y, 0.0, 1.0) * fade;
${Nr}
  vRatio = hairLayerRatio(root, lenDir, curlU, curlV);
}`,Fr=(e,t,n)=>`${Cr}
${nn}
${gr(e,t,n)}
${kr}

uniform int uTotal;
layout(location = 0) out vec4 outAxis;
layout(location = 1) out vec4 outWidth;
layout(location = 2) out vec4 outHeight;

void main() {
  int index = (int(gl_FragCoord.y) << ${lr}) + int(gl_FragCoord.x);
  int hair = index / uNodes;
  if (hair >= uTotal) discard;
  int seg = index - hair * uNodes;
${Ar}
  float half0 = hairLayerHalfWidth(q0, s0, t0.xy, nW, axis);
  float half1 = hairLayerHalfWidth(q1, s1, t1.xy, nW, axis);
  // P321 の層が A.w から読んでいた薄め。帯では 2·線を足し引きするときの丸めも保つ。
  float packedFade = uBandRoot.x > 0.5 ? 2.0 * float(hairValuesLine) + fade : fade;
  float layerFade = packedFade - 2.0 * floor((packedFade + 0.5) * 0.5);
  float weight = clamp(uHairRadius.y, 0.0, 1.0) * layerFade;
  float ratio = seg == 0 ? hairLayerRatio(root, lenDir, curlU, curlV) : 1.0;
  outAxis = vec4(t0.xy, axis);
  outWidth = vec4(len, half0, half1, weight);
  outHeight = vec4(p0.z, p1.z, ratio, dead ? 1.0 : 0.0);
}`,Ir=`${Cr}
${nn}
${jr}
uniform int uNodes;
uniform sampler2D uSegmentAxis;
uniform sampler2D uSegmentWidth;
uniform sampler2D uSegmentHeight;

ivec2 hairSegmentTexel(int index) {
  return ivec2(index & ${cr}, index >> ${lr});
}

void main() {
${Mr}
  int first = hair * uNodes;
  ivec2 at = hairSegmentTexel(first + seg);
  vec4 axisData = texelFetch(uSegmentAxis, at, 0);
  vec4 widthData = texelFetch(uSegmentWidth, at, 0);
  vec4 heightData = texelFetch(uSegmentHeight, at, 0);
  vec2 origin = axisData.xy;
  vec2 axis = axisData.zw;
  float len = widthData.x;
  float halfWidth = end == 0 ? widthData.y : widthData.z;
  float weight = widthData.w;
  float shadowZ = end == 0 ? heightData.x : heightData.y;
  bool dead = heightData.w > 0.5;
${Nr}
  vRatio = seg == 0 ? heightData.z : texelFetch(uSegmentHeight, hairSegmentTexel(first), 0).z;
}`,Lr=`#version 300 es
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

${at}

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
}`,Rr=(e,t)=>`#version 300 es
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

${Ct(e)}
${Gn}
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
}`,zr=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Br=`#version 300 es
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
}`,Vr=`#version 300 es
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
}`,Hr=new WeakMap,Ur=e=>e.sheen?.material??`standard`,Wr=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function Gr(e,t,n,r){let i=pt(e,t,n);return i?e.getShaderParameter(i,e.COMPILE_STATUS)?i:(Te(e,i,r),Ie(e,i),null):null}var Kr=[`uLight`,`uColor`,`uShading`,`uHairLook`,`uEye`,`uTransmitPass`,`uTransmitOptics`,`uHairSelfShadow`],qr=[`uNodes`,`uViewProj`,`uViewProjInv`,`uViewport`,`uHairWidth`,`uBandDepth`,`uBandSlot`,`uBandEye`],Jr=[`uEntries`,`uShape`,`uThreadWidth`,`uRadius`,`uFlowOn`,`uHoleWindow`,`uTuck`,`uTuckClipW`,`uTuckRadius`,`uBandRoot`],Yr=[`uGeometryLines`,`uGeometryLineStride`,`uSewnPitch`],Xr=e=>e?[...Jr,...Yr]:Jr,Zr=[`uCount`,`uFlowMode`,`uReach`,`uCut`,`uRatio`,`uUnit`,`uOne`,`uEUniform`,`uE`],Qr=[],$r=[`uNodes`,`uViewProj`,`uShadowShift`,`uLayerMap`,`uLayerShift`,`uLayerSize`,`uHairRadius`,`uLightDir`,`uBand`,`uTauInv`],ei=yt.hairPrecompute[0],ti=yt.hairPrecompute.length,ni=yt.hairPrecompute[0],ri=yt.hairPrecompute[1],ii=yt.hairPrecompute[2],ai=17,oi=1<<30;function si(e,t,n,r){let i=new Map,a=new Map,o=new Map,s=new Map,c=new Map,l=new Map,u=new Map,d,f=[],p=!1,m={tex:null,rows:0},h={tex:null,rows:0},g=null,_=null,v=0,y=new Int32Array,b=new Float32Array,x=null,S=an(e),C=an(e),w=[],T=0,E=()=>yt.hairPrecompute.map(t=>Z(e,t)),D=()=>Z(e,ar),O=()=>Z(e,or),k=(t,n,r)=>{let i={};for(let r of n)i[r]=e.getUniformLocation(t,r);e.useProgram(t);for(let[n,i]of r)e.uniform1i(e.getUniformLocation(t,n),i);return{program:t,u:i}},A=(t,n,r,i,a)=>{let o=Gr(e,e.VERTEX_SHADER,n,t),s=o?Gr(e,e.FRAGMENT_SHADER,r,t):null,c=o&&s?e.createProgram():null;if(c&&o&&s){if(e.attachShader(c,o),e.attachShader(c,s),e.linkProgram(c),e.getProgramParameter(c,e.LINK_STATUS))return k(c,i,a);nt(e,c,t)}return o&&Ie(e,o),s&&Ie(e,s),c&&e.deleteProgram(c),null},j=(t,n,r,i,a)=>{let o=ft(e,{start:()=>ze(e,n,r,t=>e.linkProgram(t),t),adopt:e=>k(e,i,a),sync:()=>A(t,n,r,i,a)});return f.push(o),o},M=[[`uPoints`,0],[`uHairTable`,ar],[`uHairLines`,or],[`uFlowIn`,ni],[`uFlowLine`,ri],[`uFlowMat`,ii]],N=(t,n)=>(!t||t.sheen||(t.sheen=new Map(wt(n).map(n=>[n,e.getUniformLocation(t.program,n)]))),t),P=(e,t=!1,a=!1)=>{let s=t?o:i,c=a?`sew/${e}`:e,l=s.get(c);return l||(l=j(`hair/vertex/${c}${t?`/emission`:``}`,wr(n,r,a),Rr(e,t),[...Xr(a),...qr,...Kr],M),s.set(c,l)),N(l.poll(),e)},F=(e,t=!1)=>{let n=t?s:a,r=n.get(e);return r||(r=j(`hair/pre/${e}${t?`/emission`:``}`,Er,Rr(e,t),[...qr,...Kr],I()),n.set(e,r)),N(r.poll(),e)},I=()=>[`uHairA`,`uHairB`,`uHairC`,`uHairD`].map((e,t)=>[e,ei+t]),L=e=>{let t=l.get(e);return t||(t=j(`hair/layer`,Pr(n,r,e),Lr,[...Xr(e),...$r],M),l.set(e,t)),t.poll()},R=()=>(d??=j(`hair/layerPre`,Ir,Lr,$r,[[`uSegmentAxis`,ei],[`uSegmentWidth`,ei+1],[`uSegmentHeight`,ei+2]]),d.poll()),z=e=>{let t=u.get(e);return t||(t=j(`hair/segmentFill`,Dr,Fr(n,r,e),[...Xr(e),...$r,`uTotal`],M),u.set(e,t)),t.poll()},ee=(e=!1)=>{let t=c.get(e);return t||(t=j(`hair/fill`,Dr,Or(n,r,e),[...Xr(e),`uTotal`],M),c.set(e,t)),t.poll()},B=(e,t)=>{let n=F(e,t);return t&&n===null?F(e):n},te=(e,t,n)=>{let r=P(e,t,n);return t&&r===null?P(e,!1,n):r},V=e=>(e.path??`precompute`)===`precompute`&&!p,H=null,U=!1,W=!1,ne=null,re=!1,ie=!1,G=()=>{re||(re=!0,ne=e.getExtension(`OES_draw_buffers_indexed`),ne||ue())},ae,oe,K=an(e),se=yt.hairPrecompute,ce=()=>[e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1,e.COLOR_ATTACHMENT2],le=()=>(ae??=j(`hair/compose`,zr,Br,Qr,[[`uLayerMul`,se[0]],[`uLayerAdd`,se[1]],[`uLayerSat`,se[2]]]),ae.poll()),q=()=>(oe??=j(`hair/init`,zr,Vr,[],[[`uLayerDepth`,se[0]],[`uLayerDst`,se[1]]]),oe.poll()),ue=()=>{if(U=!0,H){for(let t of new Set([H.draw,H.resolve,H.screenCopy]))e.deleteFramebuffer(t);for(let t of[...H.targets,H.depthTex,H.dstTex])e.deleteTexture(t);for(let t of H.buffers)e.deleteRenderbuffer(t);H=null}},de=()=>e.getContextAttributes()?.stencil!==!1,fe=()=>e.getContextAttributes()?.alpha!==!1,pe=(t,n,r,i,a,o)=>{e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,i,n,r,0,a,o,null)},me=(t,n,r)=>{e.activeTexture(Z(e,se[0]));for(let i of t.targets)pe(i,n,r,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE);fe()?pe(t.dstTex,n,r,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE):pe(t.dstTex,n,r,e.RGB8,e.RGB,e.UNSIGNED_BYTE),de()?pe(t.depthTex,n,r,e.DEPTH24_STENCIL8,e.DEPTH_STENCIL,e.UNSIGNED_INT_24_8):pe(t.depthTex,n,r,e.DEPTH_COMPONENT24,e.DEPTH_COMPONENT,e.UNSIGNED_INT),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0);let[i,...a]=t.buffers;e.bindRenderbuffer(e.RENDERBUFFER,i),t.samples>0?e.renderbufferStorageMultisample(e.RENDERBUFFER,t.samples,e.DEPTH_COMPONENT24,n,r):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,n,r);for(let i of a)e.bindRenderbuffer(e.RENDERBUFFER,i),e.renderbufferStorageMultisample(e.RENDERBUFFER,t.samples,e.RGBA8,n,r);e.bindRenderbuffer(e.RENDERBUFFER,null),t.width=n,t.height=r},he=()=>{e.bindFramebuffer(e.FRAMEBUFFER,null);let t=Number(e.getParameter(e.SAMPLES))||0;if(t<=0)return 0;let n=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA8,e.SAMPLES);return Math.max(0,n?Math.min(t,n[0]??0):t)},J=()=>{if(U)return null;if(G(),!ne)return ue(),null;let t=le(),n=q();if(t===null||n===null)return ue(),null;if(t===void 0||n===void 0)return null;let r=e.drawingBufferWidth,i=e.drawingBufferHeight,a;if(H)a=K.status(),a&&(H.width!==r||H.height!==i)&&me(H,r,i);else{let t=he(),n=e.createFramebuffer(),o=t>0?e.createFramebuffer():n,s=e.createFramebuffer(),c=Array.from({length:3},()=>e.createTexture()),l=e.createTexture(),u=e.createTexture(),d=Array.from({length:t>0?4:1},()=>e.createRenderbuffer());if(!n||!o||!s||!l||!u||c.some(e=>!e)||d.some(e=>!e))return U=!0,null;let f={draw:n,resolve:o,screenCopy:s,targets:c,depthTex:l,dstTex:u,buffers:d,samples:t,width:0,height:0};H=f,me(f,r,i);let p=ce();if(e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,u,0),e.framebufferTexture2D(e.FRAMEBUFFER,de()?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,e.TEXTURE_2D,l,0),t>0){e.bindFramebuffer(e.FRAMEBUFFER,o);for(let[t,n]of f.targets.entries())e.framebufferTexture2D(e.FRAMEBUFFER,p[t],e.TEXTURE_2D,n,0)}e.bindFramebuffer(e.FRAMEBUFFER,n),e.drawBuffers(p);for(let n=0;n<3;n+=1)t>0?e.framebufferRenderbuffer(e.FRAMEBUFFER,p[n],e.RENDERBUFFER,f.buffers[1+n]):e.framebufferTexture2D(e.FRAMEBUFFER,p[n],e.TEXTURE_2D,f.targets[n],0);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,f.buffers[0]),a=K.made(n),e.bindFramebuffer(e.FRAMEBUFFER,null)}return a===!1?(ue(),null):a?H:null},ge=t=>{let n=q();if(!n)return!1;let r=t.width,i=t.height;if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,t.screenCopy),!W)for(let t=0;t<16&&e.getError()!==0;t+=1);return e.blitFramebuffer(0,0,r,i,0,0,r,i,e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT,e.NEAREST),!W&&(W=!0,e.getError()!==0)?(e.bindFramebuffer(e.FRAMEBUFFER,null),!1):(e.bindFramebuffer(e.FRAMEBUFFER,t.draw),e.useProgram(n.program),e.activeTexture(Z(e,se[0])),e.bindTexture(e.TEXTURE_2D,t.depthTex),e.activeTexture(Z(e,se[1])),e.bindTexture(e.TEXTURE_2D,t.dstTex),e.activeTexture(e.TEXTURE0),e.bindVertexArray(null),e.disable(e.BLEND),e.colorMask(!0,!0,!0,!0),e.enable(e.DEPTH_TEST),e.depthFunc(e.ALWAYS),e.depthMask(!0),e.drawArrays(e.TRIANGLES,0,3),e.depthFunc(e.LESS),e.disable(e.DEPTH_TEST),_e(),e.bindFramebuffer(e.FRAMEBUFFER,null),!0)},_e=()=>{for(let t of se)e.activeTexture(Z(e,t)),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},ve=t=>{if(t.samples<=0)return;let n=ce();e.bindFramebuffer(e.READ_FRAMEBUFFER,t.draw),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,t.resolve);for(let r=0;r<3;r+=1)e.readBuffer(n[r]),e.drawBuffers(n.map((t,n)=>n===r?t:e.NONE)),e.blitFramebuffer(0,0,t.width,t.height,0,0,t.width,t.height,e.COLOR_BUFFER_BIT,e.NEAREST);e.bindFramebuffer(e.FRAMEBUFFER,null)},ye=t=>{let n=le();if(n){e.useProgram(n.program);for(let[n,r]of t.targets.entries())e.activeTexture(Z(e,se[n])),e.bindTexture(e.TEXTURE_2D,r);e.activeTexture(e.TEXTURE0),e.disable(e.BLEND),e.drawArrays(e.TRIANGLES,0,3),_e()}},be=t=>{if(x&&t<=T)return S.status();if(!e.getExtension(`EXT_color_buffer_float`))return!1;for(let t of w)e.deleteTexture(t);w=[],T=t,e.activeTexture(E()[0]);for(let n=0;n<ti;n+=1){let n=e.createTexture();if(!n)break;w.push(n),e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,sr,t,0,e.RGBA,e.FLOAT,null)}if(e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),w.length<ti||(x??=e.createFramebuffer(),!x))return!1;e.bindFramebuffer(e.FRAMEBUFFER,x);let n=[e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1,e.COLOR_ATTACHMENT2,e.COLOR_ATTACHMENT3];for(let t=0;t<ti;t+=1)e.framebufferTexture2D(e.FRAMEBUFFER,n[t],e.TEXTURE_2D,w[t],0);e.drawBuffers(n);let r=S.made(x);return e.bindFramebuffer(e.FRAMEBUFFER,null),r},xe=()=>{p=!0;for(let t of w)e.deleteTexture(t);w=[],T=0,x&&e.deleteFramebuffer(x),x=null},Se=(t,n,r,i)=>{let a=Math.ceil(i/fr),o=r+a,s=Math.max(1,Math.ceil(o/sr));e.activeTexture(D()),y.length<sr*s*4&&(y=new Int32Array(sr*s*4)),!t.tex||s>t.rows?(t.tex&&e.deleteTexture(t.tex),t.tex=e.createTexture(),t.rows=s,e.bindTexture(e.TEXTURE_2D,t.tex),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32I,sr,s,0,e.RGBA_INTEGER,e.INT,null)):e.bindTexture(e.TEXTURE_2D,t.tex),y.fill(0,0,sr*s*4),y.set(n.subarray(0,r*4));let c=0,l=e=>{for(;c+1<r&&n[(c+1)*4]<=e;)c+=1;return c};for(let e=0;e<a;e+=1){let t=(r+e)*4;y[t]=l(e*fr),y[t+1]=l(Math.min((e+1)*fr,i)-1)}e.texSubImage2D(e.TEXTURE_2D,0,0,0,sr,s,e.RGBA_INTEGER,e.INT,y.subarray(0,sr*s*4))},Ce=t=>{let n=Math.max(1,Math.ceil(t/sr));e.activeTexture(O()),!_||n>v?(_&&e.deleteTexture(_),_=e.createTexture(),v=n,e.bindTexture(e.TEXTURE_2D,_),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,sr,n,0,e.RGBA,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,_),e.texSubImage2D(e.TEXTURE_2D,0,0,0,sr,n,e.RGBA,e.FLOAT,b.subarray(0,sr*n*4))},we=(t,n,r,i,a)=>{let o=i.threadWidth;if(t.uGeometryLineStride!=null){let n=i.geometryLineStride??0;e.uniform1i(t.uGeometryLines??null,n>0?_t.lines:_t.points),e.uniform1i(t.uGeometryLineStride,n)}e.uniform1i(t.uEntries??null,Math.max(1,n)),e.uniform3f(t.uShape??null,r.length,r.curl,r.lean),e.uniform1f(t.uThreadWidth??null,o),t.uSewnPitch!=null&&e.uniform1f(t.uSewnPitch,o/r.amount),e.uniform1f(t.uRadius??null,o/2),e.uniform1i(t.uFlowOn??null,+!!a.on),e.uniform1f(t.uHoleWindow??null,a.on?a.window:0);let s=i.tuck,c=s&&typeof s.ratio==`number`&&Number.isFinite(s.ratio)&&s.ratio>0?s.ratio:0;if(e.uniform1f(t.uTuck??null,c),c>0&&s){let n=i.viewProj;e.uniform4f(t.uTuckClipW??null,n[3],n[7],n[11],n[15]),e.uniform3f(t.uTuckRadius??null,Wr(i.pixelScale,i.transform),Wr(s.widen,0),Wr(s.minRadius,0))}let l=i.band;e.uniform3f(t.uBandRoot??null,+!!l,l?Wr(l.halfWidth,0):0,l?Wr(l.thickness,0):0)},Te={on:!1,window:0},Ee=!1,De,Oe,ke=null,Ae=null,je=null,Me=null,Ne=0,Pe=0,Y=0,Fe=null,Le=new Float32Array,Re=new Float32Array,X=null,Be=new Float32Array,Ve=null,He=null,Ue=0,We=null,Ge=(t,n,r,i,a)=>{e.activeTexture(Z(e,t));let o=n,s=r;return!o||a>s?(o&&e.deleteTexture(o),o=e.createTexture(),s=a,e.bindTexture(e.TEXTURE_2D,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,sr,a,0,e.RGBA,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,o),i&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,sr,a,e.RGBA,e.FLOAT,i.subarray(0,sr*a*4)),e.bindTexture(e.TEXTURE_2D,null),[o,s]},Ke=(e,t)=>{if(!e||t<=0||e.stretches.length!==t||e.l0.length!==t)return!1;let n=e.order.length;if(n<=0||e.starts.length<2)return!1;for(let r=0;r<n;r+=1){let n=e.order[r];if(!Number.isInteger(n)||n<0||n>=t)return!1}for(let t=0;t<e.starts.length;t+=1){let r=e.starts[t];if(!Number.isInteger(r)||r<0||r>n||t>0&&r<e.starts[t-1])return!1}return!0},qe=(t,n)=>{let r=X;if(r!==null&&r.n===n&&lt(r.l0,t.l0,n)&&lt(r.order,t.order,t.order.length)&&lt(r.starts,t.starts,t.starts.length))return!1;let i=t.order.length,a=Float64Array.from(t.l0),o=Int32Array.from(t.order),s=Int32Array.from(t.starts);X={n,l0:a,order:o,starts:s};let c=Math.max(1,Math.ceil(2*i/sr));Le.length<sr*c*4&&(Le=new Float32Array(sr*c*4)),Le.fill(0);let l=Math.max(1,Math.ceil(n/sr));Re.length<sr*l*4&&(Re=new Float32Array(sr*l*4)),Re.fill(0);for(let e=0;e<n;e+=1)Re[e*4]=-1,Re[e*4+3]=a[e];for(let e=0;e<i;e+=1){let t=e*8;Le[t]=a[o[e]],Le[t+2]=o[e],Le[t+5]=e,Le[t+6]=e+1}for(let e=0;e+1<s.length;e+=1){let t=s[e],n=s[e+1],r=t;for(;r<n&&!(a[o[r]]>0);)r+=1;let i=n-1;for(;i>=r&&!(a[o[i]]>0);)--i;let c=0;for(let e=t;e<n;e+=1){let s=o[e],l=Math.fround(c),u=e*8;Le[u+3]=l,Le[u+4]=c-l,Le[u+5]=t,Le[u+6]=n,Re[s*4]=e,Re[s*4+1]=r,Re[s*4+2]=i+1,c+=a[s]}}return[Ae,Pe]=Ge(ri,Ae,Pe,Re,l),[ke,Ne]=Ge(ni,ke,Ne,Le,c),e.activeTexture(e.TEXTURE0),Be=new Float32Array,Ve=null,!0},Je=(t,n,r)=>{let i=Math.fround(t.stretches[0]),a=!0;for(let e=1;e<n;e+=1)if(!Object.is(Math.fround(t.stretches[e]),i)){a=!1;break}if(a){let e=r||Ve===null||!Object.is(Ve,i);return Ve=i,Be=new Float32Array,e}let o=r||Ve!==null||Be.length!==n;Ve=null,Be.length!==n&&(Be=new Float32Array(n));for(let e=0;e<n;e+=1){let n=Math.fround(t.stretches[e]);Object.is(Be[e],n)||(Be[e]=n,o=!0)}if(!o)return!1;let s=Math.max(1,Math.ceil(n/sr));e.activeTexture(Z(e,ri)),!He||s>Ue?(He&&e.deleteTexture(He),He=e.createTexture(),Ue=s,e.bindTexture(e.TEXTURE_2D,He),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texImage2D(e.TEXTURE_2D,0,e.R32F,sr,s,0,e.RED,e.FLOAT,null)):e.bindTexture(e.TEXTURE_2D,He);let c=Math.floor(n/sr),l=n-c*sr;return c>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,sr,c,e.RED,e.FLOAT,Be,0),l>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,c,l,1,e.RED,e.FLOAT,Be,c*sr),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),!0},Ye=t=>{if(Fe&&je&&Me&&t<=Y)return C.status();if(!e.getExtension(`EXT_color_buffer_float`)||([je]=Ge(ii,je,0,null,t),[Me]=Ge(ii,Me,0,null,t),e.activeTexture(e.TEXTURE0),Y=t,Fe??=e.createFramebuffer(),!je||!Me||!Fe))return!1;e.bindFramebuffer(e.FRAMEBUFFER,Fe),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Me,0),e.drawBuffers([e.COLOR_ATTACHMENT0]);let n=C.made(Fe);return e.bindFramebuffer(e.FRAMEBUFFER,null),n},Xe=()=>{De??=j(`hair/flowGain`,Dr,br,Zr,[[`uFlowIn`,ni],[`uFlowE`,ri]]);let e=De.poll();Oe??=j(`hair/flowMat`,Dr,xr,Zr,[[`uFlowIn`,ni],[`uFlowGain`,ri]]);let t=Oe.poll();if(e!==void 0&&t!==void 0)return e&&t?{gain:e,mat:t}:null},Ze=(t,n)=>{let r=t.flow,i=t.items.count;if(Ee||!Ke(r,i))return Te;let a=Xe();if(a===void 0)return Te;let o=r.order.length,s=Math.max(1,Math.ceil(o/sr)),c=a?Ye(s):!1;if(c===void 0)return e.activeTexture(e.TEXTURE0),Te;if(!a||!c)return Ee=!0,e.activeTexture(e.TEXTURE0),Te;let l=qe(r,i),u=Je(r,i,l),d=typeof t.flowReach==`number`?t.flowReach:NaN,f=d>0?d===1/0?2:1:0,p=f===1?Math.min(oi,Math.floor(ai*d)):0,m=r.mode===`ratio`,h=r.unit,g={mode:f,reach:f===1?d:0,cut:p,ratio:m,unit:m?0:h},_=We;if(!(!u&&_!==null&&_.mode===g.mode&&Object.is(_.reach,g.reach)&&_.cut===g.cut&&_.ratio===g.ratio&&Object.is(_.unit,g.unit))){We=null,e.bindFramebuffer(e.FRAMEBUFFER,Fe),e.viewport(0,0,sr,s),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0),e.activeTexture(Z(e,ni)),e.bindTexture(e.TEXTURE_2D,ke);let t=Ve!==null;e.activeTexture(Z(e,ri)),e.bindTexture(e.TEXTURE_2D,t?null:He),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,je,0),e.useProgram(a.gain.program);let r=a.gain.u;e.uniform1i(r.uEUniform??null,+!!t),e.uniform1f(r.uE??null,t?Ve:0),e.uniform1i(r.uCount??null,o),e.uniform1i(r.uFlowMode??null,f),e.uniform1f(r.uReach??null,f===1?d:1),e.uniform1i(r.uCut??null,p),e.uniform1i(r.uRatio??null,+!!m),e.uniform1f(r.uUnit??null,Number.isFinite(h)?h:0),e.uniform1f(r.uOne??null,1),n||e.drawArrays(e.TRIANGLES,0,3),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Me,0),e.activeTexture(Z(e,ri)),e.bindTexture(e.TEXTURE_2D,je),e.useProgram(a.mat.program);let i=a.mat.u;e.uniform1i(i.uCount??null,o),e.uniform1i(i.uFlowMode??null,f),e.uniform1f(i.uOne??null,1),n||e.drawArrays(e.TRIANGLES,0,3),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(Z(e,ni)),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),n||(We=g)}return e.activeTexture(e.TEXTURE0),{on:!0,window:typeof t.holeWindow==`number`&&Number.isFinite(t.holeWindow)&&t.holeWindow>0?t.holeWindow:0}},Qe=t=>{t.on&&(e.activeTexture(Z(e,ni)),e.bindTexture(e.TEXTURE_2D,ke),e.activeTexture(Z(e,ri)),e.bindTexture(e.TEXTURE_2D,Ae),e.activeTexture(Z(e,ii)),e.bindTexture(e.TEXTURE_2D,Me),e.activeTexture(e.TEXTURE0))},$e=t=>{if(t.on){for(let t of[ni,ri,ii])e.activeTexture(Z(e,t)),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)}},et=null,tt=null,rt=!!e.getExtension(`EXT_color_buffer_float`),it=null,at=null,ot=null,st=null,ct=new Float32Array,lt=(e,t,n)=>{if(e.length!==n||t.length<n)return!1;for(let r=0;r<n;r+=1)if(!Object.is(e[r],t[r]))return!1;return!0},ut=(e,t,n)=>{if(e.length!==n||t.length<n)return!1;let r=new Uint32Array(e.buffer,e.byteOffset,n),i=new Uint32Array(t.buffer,t.byteOffset,n);for(let e=0;e<n;e+=1)if(r[e]!==i[e])return!1;return!0},dt=(e,t)=>{let{items:n,fuzz:r}=e,i=n.count;ct.length<i*4&&(ct=new Float32Array(i*4));for(let t=0;t<i;t+=1){let r=n.start[t],i=n.start[t+1]-1;ct[t*4]=n.center[r*3]-e.offsetX,ct[t*4+1]=n.center[r*3+1]-e.offsetY,ct[t*4+2]=n.center[i*3]-e.offsetX,ct[t*4+3]=n.center[i*3+1]-e.offsetY}let a=it;return a!==null&&a.count===i&&Object.is(a.amount,r.amount)&&Object.is(a.threadWidth,t)&&lt(a.start,n.start,i+1)&&ut(a.needles,ct,i*4)},pt=new Float32Array(16),mt=()=>{for(let t=0;t<ti;t+=1)e.activeTexture(E()[t]),e.bindTexture(e.TEXTURE_2D,w[t])},ht=t=>{if(e.activeTexture(D()),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(O()),e.bindTexture(e.TEXTURE_2D,null),t)for(let t=0;t<ti;t+=1)e.activeTexture(E()[t]),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},gt=null,vt=null,xt,St=()=>(xt===void 0&&(xt=e.getExtension(`EXT_color_buffer_float`)?er(e,sr,n,r,dr):null),xt),Ct=!1,Tt=(t,n,r,i)=>{let{orders:a,index:o}=t;if(!(Number.isInteger(o)&&o>=0&&o<a.length)||a.some(e=>e.length<r))return null;let s=gt;if(!(s!==null&&s.n===r&&s.orders.length===a.length&&s.orders.every((e,t)=>e===a[t])&&lt(s.slots,n,n.length))){let t=s?.tables??[];for(let n=a.length;n<t.length;n+=1)t[n].tex&&e.deleteTexture(t[n].tex);t.length=Math.min(t.length,a.length);for(let e=0;e<a.length;e+=1)t[e]??={tex:null,rows:0,entries:0,total:0};let o=`cpu`,c=vt!==null&&vt.orders===a&&vt.orders.length===a.length?vt.source:null,l=c&&i&&Ct&&_&&r>0?St():null;if(l){let e=l.ready();if(e===void 0)return`pending`;if(e){let e=0,i=0;for(let t=0;t<r;t+=1)n[t]>0&&(e+=1,i+=n[t]);if(l.build(c,a.length,_,ur,r,e,i,t)){for(let n of t)n.entries=e,n.total=i;o=`gpu`}}}if(o===`cpu`)for(let e=0;e<a.length;e+=1){let i=Jt(a[e].length===r?a[e]:Array.prototype.slice.call(a[e],0,r),n),o=i.table.length/4,s=t[e];Se(s,i.table,Math.max(1,o),i.total),s.entries=o,s.total=i.total}e.activeTexture(D()),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),gt={orders:a.slice(),n:r,slots:Int32Array.from(n),tables:t,built:o}}return gt.tables[o]},Et=(t,n)=>{let{items:r,fuzz:i}=t,a=t.threadWidth,o=a/2+3*Math.max(0,Wr(i.length,0))*a+$t({amount:i.amount,length:Wr(i.length,0),curl:Wr(i.curl,0),lean:Wr(i.lean,0),width:Wr(i.width,0),tolerance:Wr(i.tolerance,0)},a)+Math.max(0,Wr(i.width,0))*a,s=Ke(t.flow,r.count)?t.flow:null,c=e.drawingBufferWidth,l=e.drawingBufferHeight,u=t.lineBoxes&&t.lineBoxes.length===r.count*6?t.lineBoxes:Kn(r),d=st;if(d&&lt(d.boxes,u,u.length)&&lt(d.slots,n,n.length)&&(s?d.order!==null&&d.starts!==null&&lt(d.order,s.order,s.order.length)&&lt(d.starts,s.starts,s.starts.length):d.order===null)&&d.width===c&&d.height===l&&Object.is(d.pad,o)&&lt(d.viewProj,t.viewProj,16))return d.result;let f=qn({sections:s?{order:s.order,starts:s.starts}:null,items:r,slots:n,viewProj:t.viewProj,pad:o,viewport:[c,l],marginPx:4,boxes:u});return st={boxes:Float64Array.from(u),slots:Int32Array.from(n),order:s?Float64Array.from(s.order):null,starts:s?Float64Array.from(s.starts):null,viewProj:Float32Array.from(t.viewProj),width:c,height:l,pad:o,result:f},f},Dt=(n,r,i=!1,a=!1,o)=>{et=null;let{items:s,fuzz:c}=n,l=n.threadWidth,u={offsetX:n.offsetX,offsetY:n.offsetY,amount:c.amount,threadWidth:l,order:n.order},d=s.sew&&s.arcOrigin?Xt(s.sew,s,u,pr(e)):null;if(d?.total===0)return null;let f=d??(dt(n,l)?null:Yt(s,u)),v=f?f.count:it.slots,y=!d&&n.orderSet?Tt(n.orderSet,v,s.count,f===null):null;if(y===`pending`)return null;let S=y,C=!d&&i&&!n.exact&&S===null&&!n.orderSet?Et(n,v):null,w=C??v,T=C?h:m,E=C?ot:at,k=!d&&(S!==null||E!==null&&lt(E.slots,w,w.length)&&lt(E.order,n.order,n.order.length))?null:f&&!C?{table:f.table,total:f.total}:Jt(n.order,w),A=S?S.entries:k?k.table.length/4:E.entries,j=S?S.total:k?k.total:E.total,M=null,N=null;if(!o&&V(n)){let e=B(Ur(n),a),t=e===null?null:ee(d!==null);if(e===void 0||t===void 0)return null;M=e,N=t,M&&N||(M=null,N=null,p=!0)}let P=Math.max(1,Math.ceil(Math.max(1,j)/sr)),F=!M||be(P);if(F===void 0)return null;M&&!F&&(xe(),M=null,N=null);let I=o??M??te(Ur(n),a,d!==null);if(!I)return null;let L={amount:c.amount,length:Wr(c.length,0),curl:Wr(c.curl,0),lean:Wr(c.lean,0),width:Wr(c.width,0),tolerance:Wr(c.tolerance,0)},R=n.probe?.nodes,z=typeof R==`number`&&Number.isInteger(R)&&R>0?R:Math.min(tn(L,l,n.nearScale),hr*tn(L,l,1)),H=2*z+2,U=s.count,W=Math.max(1,ur*U);if(e.bindVertexArray(t),S)g=S.tex,e.activeTexture(D()),e.bindTexture(e.TEXTURE_2D,g);else if(k){Se(T,k.table,Math.max(1,A),j);let e={order:Float64Array.from(n.order),slots:Int32Array.from(w),entries:A,total:j};C?ot=e:at=d?null:e,g=T.tex}else g=T.tex,e.activeTexture(D()),e.bindTexture(e.TEXTURE_2D,g);if(f){let e=Math.max(1,Math.ceil(W/sr));b.length<sr*e*4&&(b=new Float32Array(sr*e*4)),b.fill(0,0,sr*e*4);for(let e=0;e<U;e+=1){let t=e*ur*4;b[t]=f.needles[e*4],b[t+1]=f.needles[e*4+1],b[t+2]=f.needles[e*4+2],b[t+3]=f.needles[e*4+3],b[t+4]=d?s.sew.visible[e]:f.expect[e],b[t+5]=d?-s.arcOrigin[e]:f.fade[e],b[t+6]=s.start[e],b[t+7]=s.start[e+1]-s.start[e]}Ce(W),Ct=!0;for(let e=0;e<U;e+=1){let t=Math.fround(f.expect[e]);if((t>0&&Number.isFinite(t)?Math.ceil(t):0)!==f.count[e]){Ct=!1;break}}it=d?null:{count:U,start:Float64Array.from({length:U+1},(e,t)=>s.start[t]),needles:ct.slice(0,U*4),amount:c.amount,threadWidth:l,slots:Int32Array.from(f.count)}}else e.activeTexture(O()),e.bindTexture(e.TEXTURE_2D,_);e.activeTexture(e.TEXTURE0);let ne=Ze(n,r);if(Qe(ne),M&&N&&x){e.useProgram(N.program),we(N.u,A,L,n,ne),e.uniform1i(N.u.uTotal??null,j),e.bindFramebuffer(e.FRAMEBUFFER,x),e.viewport(0,0,sr,P),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0);let t=!r&&j>0&&n.probe?.precompute!==!1;t&&e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),$e(ne),mt(),e.activeTexture(e.TEXTURE0),t&&n.onPrecompute&&n.onPrecompute({framebuffer:x,width:sr,rows:P,total:j,order:n.order})}return et={frame:n,hair:I,pre:M!==null,entries:A,total:j,shape:L,nodes:z,perHair:H,flow:ne},et},Ot=(e,t)=>{let n=Wr(e.pixelScale,e.transform);return Math.max(0,t.width)*e.threadWidth*n},kt=n=>{e.bindVertexArray(t),e.activeTexture(D()),e.bindTexture(e.TEXTURE_2D,g),e.activeTexture(O()),e.bindTexture(e.TEXTURE_2D,_),n.pre?mt():Qe(n.flow),e.activeTexture(e.TEXTURE0)},At=(t,n,r)=>{let i=r?.emissionTarget,a=t.transmission!==void 0&&!n;a&&G(),n||(ie=a&&ne===null);let o;if(et&&et.frame===t?(o=et,kt(o)):o=Dt(t,n,!0,i!==void 0),et=r?.keep&&o?o:null,tt=null,!o)return;let{hair:s,pre:c,shape:l,nodes:u,perHair:d,total:f}=o,p=null;a&&ne&&!U&&f>0&&d*f>(t.layerAbove??NaN)&&(p=J(),p&&!ge(p)&&(ue(),p=null),kt(o)),tt=c?`precompute`:`vertex`;let{fuzz:m}=t,h=s.u;e.useProgram(s.program),c||we(h,o.entries,l,t,o.flow),e.uniform1i(h.uNodes??null,u),e.uniformMatrix4fv(h.uViewProj??null,!1,t.viewProj),bt(t.viewProj,pt),e.uniformMatrix4fv(h.uViewProjInv??null,!1,pt);let g=e.drawingBufferWidth,_=e.drawingBufferHeight,v=Ot(t,l),y=Math.min(1,Math.max(0,Wr(m.opacity,1)));e.uniform2f(h.uViewport??null,g,_),e.uniform2f(h.uHairWidth??null,v,y),e.uniform3f(h.uLight??null,t.light[0],t.light[1],t.light[2]),e.uniform2f(h.uHairSelfShadow??null,t.band||t.transmission?0:t.threadWidth/2,t.lightSizeTangent??0),e.uniform3f(h.uColor??null,t.color[0],t.color[1],t.color[2]),e.uniform2f(h.uShading??null,t.ambient,t.diffuse),e.uniform2f(h.uHairLook??null,Wr(m.rootDark,0),+!!t.seam);for(let[n,r]of Object.entries(t.sheen?.uniforms??{})){let t=s.sheen?.get(n);t&&(r.length===1?e.uniform1f(t,r[0]):r.length===2?e.uniform2f(t,r[0],r[1]):r.length===3?e.uniform3f(t,r[0],r[1],r[2]):r.length===4&&e.uniform4f(t,r[0],r[1],r[2],r[3]))}e.uniform4f(h.uEye??null,t.eye[0],t.eye[1],t.eye[2],t.eye[3]);let b=t.transmission,x=Math.max(0,Wr(l.width,0)),S=+(b?.form===`band`),C=b?Wr(b.tint,0):0;if(b){let t=Number.isNaN(b.haze)||!(b.haze>0)?0:Math.min(b.haze,3e38);e.uniform4f(h.uTransmitOptics??null,Wr(b.eta,1),Wr(b.edge,1),t,0)}let w=t=>{let n=t>0?[t,S,x,C]:[0,0,0,0],r=n.join(`,`);(Hr.get(s.program)??`0,0,0,0`)!==r&&(Hr.set(s.program,r),e.uniform4f(h.uTransmitPass??null,n[0],n[1],n[2],n[3]))},T=t.band?.depth;e.uniform4f(h.uBandDepth??null,T?T.top?1:2:0,T?T.zMax:0,T?T.hi:0,T?T.lo:0),e.uniform1f(h.uBandSlot??null,T?T.slot:0),e.uniform4f(h.uBandEye??null,T?T.row[0]:0,T?T.row[1]:0,T?T.row[2]:0,T?T.row[3]:0);let E=t=>{e.enable(e.DEPTH_TEST),e.depthFunc(t?e.GREATER:e.LESS),e.depthMask(!1),e.colorMask(!0,!0,!0,!0),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD)},D=()=>{if(n||f<=0)return;let r=t.probe?.raster;r===`discard`&&e.enable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,1,1),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,d,f),r===`discard`&&e.disable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,g,_)},O=t=>{e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),t&&e.depthFunc(e.LESS),e.depthMask(!0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),ht(c),c||$e(o.flow),e.bindVertexArray(null)};e.bindFramebuffer(e.FRAMEBUFFER,i??null),E(r?.behind);let k=null;if(p&&ne&&f>0){let t=ne;e.bindFramebuffer(e.FRAMEBUFFER,p.draw),w(3),t.blendFuncSeparateiOES(0,e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA),t.blendFuncSeparateiOES(1,e.ONE,e.ONE,e.ONE,e.ONE),t.blendFuncSeparateiOES(2,e.ONE,e.ONE,e.ONE,e.ONE),D(),e.bindFramebuffer(e.FRAMEBUFFER,null),k=p}k||(b?(w(1),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ONE,e.ONE_MINUS_SRC_ALPHA),D(),w(2),e.blendFuncSeparate(e.ONE,e.ONE,e.ONE,e.ONE),D()):(w(0),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA),i&&e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),D(),i&&e.drawBuffers([e.COLOR_ATTACHMENT0]))),O(r?.behind),k&&(ve(k),ye(k))},jt=an(e),Mt=null,Nt,Pt=!1,Ft=null,It=()=>{if(Mt){for(let t of Mt.textures)e.deleteTexture(t);e.deleteFramebuffer(Mt.framebuffer),Mt=null,Ft=null}},Lt=t=>{if(Nt??=e.getParameter(e.MAX_TEXTURE_SIZE),t>Nt)return!1;let n=jt.status();if(Mt&&n===!1)return It(),Pt=!0,!1;if(jt.pending())return;if(Mt&&t<=Mt.rows)return n;It();let r=e.createFramebuffer();if(!r)return Pt=!0,!1;let i=[],a=[e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1,e.COLOR_ATTACHMENT2];e.bindFramebuffer(e.FRAMEBUFFER,r),e.activeTexture(Z(e,ei+3));for(let n of a){let r=e.createTexture();if(!r)break;i.push(r),e.bindTexture(e.TEXTURE_2D,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA32F,sr,t),e.framebufferTexture2D(e.FRAMEBUFFER,n,e.TEXTURE_2D,r,0)}e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0);let o=i.length===a.length;o&&e.drawBuffers(a);let s=o&&jt.made(r);if(e.bindFramebuffer(e.FRAMEBUFFER,null),s===!1){for(let t of i)e.deleteTexture(t);return e.deleteFramebuffer(r),Pt=!0,!1}return Mt={framebuffer:r,textures:i,rows:t},s},Rt=e=>(e.path??`precompute`)===`precompute`&&e.probe?.precompute!==!1&&!e.exact&&rt&&!Pt;return{draw:At,drawLayer:(t,n)=>{let r=Rt(t),i=t.items.sew!==void 0&&t.items.arcOrigin!==void 0,a=r?z(i):null,o=r?R():null;if(a===void 0||o===void 0)return!1;let s=a&&o?o:L(i);if(!s)return!1;let c=Dt(t,!1,!1,!1,s);if(et=null,!c)return!1;let l=Math.max(1,Math.floor(Wr(n.segments,1))),u=Math.ceil(c.total*l/sr),[d,f,p]=t.light,m=Number.isFinite(p)&&p>0,h=[m?d/p:0,m?f/p:0,+!!m],g=[Wr(n.shift?.[0],0),Wr(n.shift?.[1],0)],_=[.5*Math.max(0,c.shape.width)*t.threadWidth,Math.min(1,Math.max(0,Wr(t.fuzz.opacity,1)))],v=Math.hypot(d,f),y=[v>0?d/v:1,v>0?f/v:0],b=[n.viewport[0],n.viewport[1],n.scale,n.margin],x=n=>{e.uniform1i(n.uNodes??null,l),e.uniformMatrix4fv(n.uViewProj??null,!1,t.viewProj),e.uniform3f(n.uShadowShift??null,...h),e.uniform4f(n.uLayerMap??null,...b),e.uniform2f(n.uLayerShift??null,...g),e.uniform2f(n.uHairRadius??null,..._),e.uniform2f(n.uLightDir??null,...y)},S=!1;if(a&&o&&u>0){let n=Lt(u),r=Mt;if(n&&r){let n=[c.total,l,...h,...y,...b,...g,..._,...t.viewProj,c.flow.on?c.flow.window:-1];Ft?.frame===t&&lt(Ft.values,n,n.length)||(e.useProgram(a.program),we(a.u,c.entries,c.shape,t,c.flow),x(a.u),e.uniform1i(a.u.uTotal??null,c.total),e.bindFramebuffer(e.FRAMEBUFFER,r.framebuffer),e.viewport(0,0,sr,u),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),Ft={frame:t,values:n}),$e(c.flow);for(let t=0;t<r.textures.length;t+=1)e.activeTexture(Z(e,ei+t)),e.bindTexture(e.TEXTURE_2D,r.textures[t]);e.activeTexture(e.TEXTURE0),S=!0}else s=n===void 0?void 0:L(i)}if(!s)return ht(!1),$e(c.flow),e.bindVertexArray(null),!1;let C=s.u;if(e.useProgram(s.program),S?e.uniform1i(C.uNodes??null,l):c.total>0&&(we(C,c.entries,c.shape,t,c.flow),x(C)),e.uniform2f(C.uLayerSize??null,n.width,n.height),e.uniform2f(C.uBand??null,Wr(n.z0,0),Wr(n.logRho,0)),e.uniform1f(C.uTauInv??null,n.tauScale>0?1/n.tauScale:1),e.bindFramebuffer(e.FRAMEBUFFER,n.framebuffer),e.viewport(0,0,n.width,n.height),e.disable(e.DEPTH_TEST),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0),e.clearBufferfv(e.COLOR,0,[0,0,0,0]),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ONE),c.total>0){let r=t.probe?.shadowRaster;r===`discard`&&e.enable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,1,1),e.drawArraysInstanced(e.TRIANGLES,0,6*l,c.total),r===`discard`&&e.disable(e.RASTERIZER_DISCARD),r===`pixel`&&e.viewport(0,0,n.width,n.height)}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE),e.disable(e.BLEND),ht(S),S||$e(c.flow),e.bindVertexArray(null),!0},sewProgramsReady:(e,t,n,r)=>{let i=V(e)?B(t,!1):null,a=r&&V(e)?B(t,!0):null,o=i!==null||a!==null?ee(!0):null,s=te(t,!1,!0),c=r?te(t,!0,!0):null,l=n?L(!0):null,u=n&&Rt(e);return[i,a,o,s,c,l,u?R():null,u?z(!0):null].every(e=>e!==void 0)},failed:()=>[...i.values()].some(e=>e.peek()===null),hairLayerMissing:()=>ie,pending:()=>f.some(e=>e.pending())||(xt?.pending()??!1)||S.pending()||C.pending()||K.pending()||jt.pending(),settle:()=>[...f.map(e=>e.settle()),xt?.settle()??!0,S.settle(),C.settle(),K.settle(),jt.settle()].every(Boolean),warm:(e,t)=>{let n=t??`standard`;(e??`precompute`)===`precompute`&&!p?F(n)!==null&&ee():P(n)},bodyPath:()=>tt,layerFormat:()=>rt?`rgba16f`:`rgba8`,prepareOrderSet:(t,n,r)=>{r&&(vt={orders:t,source:r});let i=it;if(i===null||i.count!==n||t.length===0)return!1;let a=gt,o=Tt({orders:t,index:0},i.slots,n,!0);return gt!==a&&gt?.built===`gpu`&&e.flush(),o!==null&&o!==`pending`},warmOrderSet:()=>{St()?.ready()},orderTables:()=>{let t=gt;if(t===null)return null;let n=t=>{let n=new Int32Array(sr*t.rows*4);if(!t.tex)return n;let r=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.tex,0),e.readPixels(0,0,sr,t.rows,e.RGBA_INTEGER,e.INT,n),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(r),n};return{built:t.built,slots:Int32Array.from(t.slots),orders:t.orders.map(e=>Int32Array.from(Array.prototype.slice.call(e,0,t.n))),tables:t.tables.map(e=>({entries:Math.max(1,e.entries),total:e.total,texels:n(e)})),bucketShift:dr}}}}var ci=1,li=65536,ui=`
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
`;function di(e,t){if(!(Number.isFinite(e)&&e>0&&Number.isFinite(t)&&t>e))return 0;let n=t/e;return(Number.isFinite(n)?Math.log(n):Math.log(t)-Math.log(e))/3}function fi(e){let t=st*e.tanBeta*e.scale,n=e.downscale*e.sinElevation;if(!(t>0)||!(n>0))return 1/0;let r=n/t;return Number.isFinite(r)&&r>0?r:1/0}function pi(e){return e.zLimit+e.radius+3*e.length*(1+1.2*e.curl)}function mi(e){let{lo:t,hi:n}=e.bounds,[r,i,a]=[e.light[0],e.light[1],e.light[2]],o=Math.max(0,e.zTop,n[2]),s=Number.isFinite(a)&&a>0,c=s?r/a*o:0,l=s?i/a*o:0,u=e.sinElevation,d=e.tanBeta>0?u>0?st*o*e.tanBeta/(u*u):1/0:0,f=Math.min(t[0],t[0]-c)-d,p=Math.max(n[0],n[0]-c)+d,m=Math.min(t[1],t[1]-l)-d,h=Math.max(n[1],n[1]-l)+d;if(![f,p,m,h,c,l].every(Number.isFinite))return null;let g=e.viewProj,[_,v]=e.viewport,y=[1/0,1/0,-1/0,-1/0];for(let e of[f,p])for(let t of[m,h]){let n=g[3]*e+g[7]*t+g[15];if(!(n>0))return null;let r=((g[0]*e+g[4]*t+g[12])/n+1)*.5*_,i=((g[1]*e+g[5]*t+g[13])/n+1)*.5*v;if(!Number.isFinite(r)||!Number.isFinite(i))return null;y[0]=Math.min(y[0],r),y[1]=Math.min(y[1],i),y[2]=Math.max(y[2],r),y[3]=Math.max(y[3],i)}return[y[0],y[1],y[2],y[3]]}function hi(e,t,n,r,i,a=[0,0]){let[o,s]=[a[0],a[1]],c=e[3]*o+e[7]*s+e[15],l=Number.isFinite(i)&&i>=1?i:1;if(!(c>0)||!(n>0)||!Number.isFinite(n))return[0,0];let u=e[0]*o+e[4]*s+e[12],d=e[1]*o+e[5]*s+e[13];return[(u/c+1)/2*t[0],(d/c+1)/2*t[1]].map(e=>{let t=e/n+r+l-1;if(!Number.isFinite(t))return 0;let i=t-l*Math.floor(t/l);return i>=0&&i<l?i-(l-1):0})}function gi(e){let t=e.sinElevation,n=t>0&&t<1?1/t:1,r=e.nearScale>0&&Number.isFinite(e.nearScale)&&e.scale>0?e.nearScale/e.scale:0,i=2*(Math.max(0,...e.halfWidths.filter(e=>Number.isFinite(e)))*n*r)/Math.max(1,e.taps),a=1,o=Math.min(e.maxTextureSize-Math.max(e.width,e.height),Math.min(e.width,e.height)/2)+2;for(;a<i&&4*a<=o&&a<1<<30;)a*=2;return a}var _i=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,vi=`#version 300 es
precision highp float;
uniform highp sampler2D uSource;
uniform float uTauScale;
out vec4 outColor;
${ui}
void main() {
  vec4 tau = texelFetch(uSource, ivec2(gl_FragCoord.xy), 0) * uTauScale;
  outColor = hairShadowOpacity(tau);
}
`,yi=256,bi=256;function xi(e){let t=e.viewProj,[n,r]=e.viewport,i=Math.max(1,Math.floor(e.taps)),a=new Float32Array(i),o=(e,i)=>{let a=t[3]*e+t[7]*i+t[15];return[((t[0]*e+t[4]*i+t[12])/a*.5+.5)*n,((t[1]*e+t[5]*i+t[13])/a*.5+.5)*r,a]},s=Math.max(0,e.halfWorld),[c,l]=e.anchor,[u,d]=e.axis,f=u*(2*s/i),p=d*(2*s/i),m=c-u*s,h=l-d*s,g=o(c,l),_=o(c+.5*f,l+.5*p),v=o(c-.5*f,l-.5*p),y=Math.hypot(_[0]-v[0],_[1]-v[1]);for(let t=0;t<i;t+=1){let n=o(m+f*t,h+p*t),r=o(m+f*(t+1),h+p*(t+1)),i=o(m+f*(t+.5),h+p*(t+.5));if(!(g[2]>0&&n[2]>0&&r[2]>0&&i[2]>0)){a[t]=-1;continue}let s=Math.hypot(r[0]-n[0],r[1]-n[1]),c=g[2]/i[2],l=y>1e-6?s/y:1,u=l>1e-6?c*c*c/l:1,d=Math.log2(Math.max(Math.max(s/e.scale,1),Math.max(l,u)));a[t]=Number.isFinite(d)?d:-1}return a}var Si=`#version 300 es
precision highp float;
#define LOD_MASK 255
#define LOD_SHIFT ${Math.log2(yi)}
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
`,Ci=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function wi(e){let t=e.frame.fuzz,n=e.frame.threadWidth,r=e.frame.nearScale,i=Ci(t.shadowDownscale,4),a=Ci(e.zoom,1),o=Math.max(1,(i>=1?i:1)*(a>0?a:1)),[s,c]=e.viewport,l=Math.max(1,Math.ceil(s/o)),u=Math.max(1,Math.ceil(c/o)),d=Math.max(0,Ci(t.length,0)),f=Math.max(0,Ci(t.curl,0)),p=pi({zLimit:e.zLimit,radius:n/2,length:d*n,curl:f}),m=fi({downscale:o,tanBeta:e.tanBeta,sinElevation:e.sinElevation,scale:e.bandScale}),h=e.sinElevation,g=h>0&&e.tanBeta>0?st*p*e.tanBeta*r/(h*h*o):h>0&&e.tanBeta===0?0:1/0,_=Math.max(1,Math.min(Math.floor((e.maxTextureSize-l)/2),Math.floor((e.maxTextureSize-u)/2),Math.ceil(Math.max(l,u)/2))),v=g>=0&&Number.isFinite(g)?Math.ceil(g)+1:1/0,y=Math.min(v,_),b=Math.min(e.maxTextureSize,l+2*y),x=Math.min(e.maxTextureSize,u+2*y),S=Ci(t.shadowTolerance,1),C=tn({amount:t.amount,length:Ci(t.length,0),curl:Ci(t.curl,0),lean:Ci(t.lean,0),width:Ci(t.width,0),tolerance:Math.max(Ci(t.tolerance,0),S*o)},n,r),w=.5*Math.max(0,Ci(t.width,0))*n,T=r>0&&Number.isFinite(r)?o*tr/r:0,E=3*d*n*(1+1.2*f),D=Math.floor(E/(2*(w+T))),O=D>=1?Math.min(D,li):1;return{scale:o,margin:y,width:b,height:x,z0:m,zTop:p,toleranceSegments:C,nofoldSegments:O,segments:Math.min(C,O)}}function Ti(e){let t=!!e.getExtension(`EXT_color_buffer_float`),n=Math.max(1,Number(e.getParameter(e.MAX_TEXTURE_SIZE))||4096),r=t?1:ci,i=null,a=[],o,s,c=[`uViewProj`,`uViewProjInv`,`uViewport`,`uGrid`,`uShift`,`uAxis`,`uHalfWorld`,`uTaps`,`uAnchor`,`uLodRow`,`uLodTable`],l={},u=new Float32Array(16),d=yt.hairTable[0],f=yt.hairTable[1],p=null,m=0,h=new Float32Array,g=t=>{e.useProgram(t),e.uniform1i(e.getUniformLocation(t,`uSource`),d);let n=e.getUniformLocation(t,`uTauScale`);n!==null&&e.uniform1f(n,r);let i=e.getUniformLocation(t,`uLods`);return i&&e.uniform1i(i,f),t},_=(t,n)=>{let r=(t,r)=>{let i=pt(e,t,r);return i?e.getShaderParameter(i,e.COMPILE_STATUS)?i:(Te(e,i,n),Ie(e,i),null):null},i=r(e.VERTEX_SHADER,_i),a=i?r(e.FRAGMENT_SHADER,t):null,o=i&&a?e.createProgram():null;if(o&&i&&a){if(e.attachShader(o,i),e.attachShader(o,a),e.linkProgram(o),e.getProgramParameter(o,e.LINK_STATUS))return g(o);nt(e,o,n)}return i&&Ie(e,i),a&&Ie(e,a),o&&e.deleteProgram(o),null},v=(t,n)=>ft(e,{start:()=>ze(e,_i,t,t=>e.linkProgram(t),n),adopt:g,sync:()=>_(t,n)}),y=v(vi,`hairShadowLayer/copy`),b=v(Si,`hairShadowLayer/blur`),x=()=>{if(o===void 0){let e=y.poll();e!==void 0&&(o=e)}if(s===void 0){let t=b.poll();if(t!==void 0&&(s=t,t))for(let n of c)l[n]=e.getUniformLocation(t,n)}return o&&s?{copy:o,blur:s}:null},S=an(e),C=[an(e),an(e),an(e)],w=()=>S.pending()||C.some(e=>e.pending()),T=()=>y.pending()||b.pending()||w(),E=()=>{if(!T())return!0;(y.pending()||b.pending())&&x(),S.settle();for(let e of C)e.settle();return!T()},D=(n,r)=>{if(i&&i.width===n&&i.height===r){let t=S.status();return t===!0?i:(t===void 0||(e.deleteTexture(i.texture),e.deleteFramebuffer(i.framebuffer),i=null),null)}i&&=(e.deleteTexture(i.texture),e.deleteFramebuffer(i.framebuffer),null);let a=e.createTexture(),o=e.createFramebuffer();if(!a||!o)return null;e.activeTexture(Z(e,yt.hairTable[0])),e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texStorage2D(e.TEXTURE_2D,1,t?e.RGBA16F:e.RGBA8,n,r),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,o),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0);let s=S.made(o);return e.bindFramebuffer(e.FRAMEBUFFER,null),s===!1?(e.deleteTexture(a),e.deleteFramebuffer(o),null):(i={texture:a,framebuffer:o,width:n,height:r},s?i:null)},O=(n,r)=>{if(a.length===3&&a.every(e=>e.width===n&&e.height===r)){let e=C.map(e=>e.status());if(e.every(e=>e===!0))return a;if(e.some(e=>e===void 0))return null}for(let t of a)e.deleteTexture(t.texture),e.deleteFramebuffer(t.framebuffer);a=[];let i=Math.floor(Math.log2(Math.max(n,r)))+1;for(let o=0;o<3;o+=1){let s=e.createTexture(),c=e.createFramebuffer();if(!s||!c)return null;let l=o<2?i:1;e.activeTexture(Z(e,d)),e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,l>1?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texStorage2D(e.TEXTURE_2D,l,t?e.RGBA16F:e.RGBA8,n,r),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0);let u=C[o].made(c);if(e.bindFramebuffer(e.FRAMEBUFFER,null),u===!1)return e.deleteTexture(s),e.deleteFramebuffer(c),null;a.push({texture:s,framebuffer:c,width:n,height:r,levels:l})}return C.every(e=>e.status()===!0)?a:null},k=t=>{e.activeTexture(Z(e,d)),e.bindTexture(e.TEXTURE_2D,t),e.activeTexture(e.TEXTURE0)},A=t=>{e.activeTexture(Z(e,d)),e.bindTexture(e.TEXTURE_2D,t),e.generateMipmap(e.TEXTURE_2D),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)};return{draw:(i,a)=>{let o=[e.drawingBufferWidth,e.drawingBufferHeight],s=wi({...a,viewport:o,maxTextureSize:n}),c=di(s.z0,s.zTop),g=Math.exp(c),_=a.sinElevation,v=[],y=[],b=c>0?s.z0:0;for(let e=0;e<=3;e+=1){let[e,t]=Ye(b,a.tanBeta,_);v.push(Math.min(e,0x56bc75e2d63100000)),y.push(Math.min(t,0x56bc75e2d63100000)),b*=g}let S=Ci(a.frame.fuzz.shadowTaps,8),C=Math.max(1,Math.floor(S)),w=a.bounds?.lo,T=a.bounds?.hi,E=w&&T?[.5*(w[0]+T[0]),.5*(w[1]+T[1])]:[0,0],j=E.every(Number.isFinite)?[E[0],E[1]]:[0,0],M=a.frame.viewProj,N=M[3]*j[0]+M[7]*j[1]+M[15],P=N>0?Ci(a.frame.pixelScale,Ci(a.frame.transform,1))/N:0,F=gi({halfWidths:v,sinElevation:_,nearScale:Number.isFinite(a.frame.nearScale)&&a.frame.nearScale>0?a.frame.nearScale:P,scale:s.scale,taps:C,width:s.width,height:s.height,maxTextureSize:n}),I=e=>Math.min(n,Math.ceil((e+F-1)/F)*F),L=D(I(s.width),I(s.height));if(!L)return null;let R=O(L.width,L.height),z=hi(a.frame.viewProj,o,s.scale,s.margin,F,j);if(!i.drawLayer(a.frame,{framebuffer:L.framebuffer,width:L.width,height:L.height,scale:s.scale,margin:s.margin,shift:z,viewport:o,segments:s.segments,z0:s.z0,logRho:c,tauScale:r}))return null;let ee=x();if(!ee||!R)return null;let[B,te,V]=R;e.disable(e.DEPTH_TEST),e.disable(e.BLEND),e.colorMask(!0,!0,!0,!0);let H=a.bounds?mi({bounds:a.bounds,light:a.frame.light,zTop:s.zTop,tanBeta:a.tanBeta,sinElevation:a.sinElevation,viewProj:a.frame.viewProj,viewport:o}):null,U=(()=>{if(!H)return[0,0,L.width,L.height];let e=(e,t)=>Math.min(t,Math.max(0,e)),t=e(Math.floor(H[0]/s.scale+s.margin-z[0])-1,L.width),n=e(Math.floor(H[1]/s.scale+s.margin-z[1])-1,L.height),r=e(Math.ceil(H[2]/s.scale+s.margin-z[0])+1,L.width),i=e(Math.ceil(H[3]/s.scale+s.margin-z[1])+1,L.height);return[t,n,Math.max(1,r-t),Math.max(1,i-n)]})();e.disable(e.SCISSOR_TEST);for(let t of R)e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.clearBufferfv(e.COLOR,0,[0,0,0,0]);e.enable(e.SCISSOR_TEST),e.scissor(U[0],U[1],U[2],U[3]),e.useProgram(ee.copy),k(L.texture),e.bindFramebuffer(e.FRAMEBUFFER,B.framebuffer),e.viewport(0,0,L.width,L.height),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(Z(e,d)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),A(B.texture),bt(a.frame.viewProj,u);let[W,ne]=a.frame.light,re=Math.hypot(W,ne),ie=re>0?[W/re,ne/re]:[1,0],G=[-ie[1],ie[0]],ae=Math.max(1,Math.ceil(8*C/yi)),oe=!a.exact&&ae<=Math.min(bi,n);oe&&(h.length<ae*yi&&(h=new Float32Array(ae*yi)),[G,ie].forEach((e,t)=>{let n=t===0?v:y;for(let r=0;r<4;r+=1)h.set(xi({viewProj:a.frame.viewProj,viewport:o,scale:s.scale,anchor:j,axis:e,halfWorld:n[r],taps:C}),(t*4+r)*C)})),e.activeTexture(Z(e,f)),oe?!p||ae>m?(p&&e.deleteTexture(p),p=e.createTexture(),m=ae,e.bindTexture(e.TEXTURE_2D,p),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texStorage2D(e.TEXTURE_2D,1,e.R32F,yi,m)):e.bindTexture(e.TEXTURE_2D,p):e.bindTexture(e.TEXTURE_2D,null),oe&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,yi,ae,e.RED,e.FLOAT,h,0),e.activeTexture(e.TEXTURE0);let K=(t,n,r,i,c)=>{e.useProgram(ee.blur),e.uniform1i(l.uLodRow??null,c),e.uniform1i(l.uLodTable??null,+!!oe),k(t),e.uniformMatrix4fv(l.uViewProj??null,!1,a.frame.viewProj),e.uniformMatrix4fv(l.uViewProjInv??null,!1,u),e.uniform2f(l.uViewport??null,o[0],o[1]),e.uniform4f(l.uGrid??null,s.scale,s.margin,L.width,L.height),e.uniform2f(l.uShift??null,z[0],z[1]),e.uniform2f(l.uAxis??null,r[0],r[1]),e.uniform4f(l.uHalfWorld??null,i[0],i[1],i[2],i[3]),e.uniform1i(l.uTaps??null,C),e.uniform2f(l.uAnchor??null,j[0],j[1]),e.bindFramebuffer(e.FRAMEBUFFER,n.framebuffer),e.viewport(0,0,n.width,n.height),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(Z(e,d)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0)};if(K(B.texture,te,G,v,0),A(te.texture),!a.exact){let t=(e,t)=>Math.min(t,Math.max(0,e)),n=t(Math.floor(s.margin-z[0])-1,L.width),r=t(Math.floor(s.margin-z[1])-1,L.height),i=t(Math.ceil(o[0]/s.scale+s.margin-z[0])+1,L.width),a=t(Math.ceil(o[1]/s.scale+s.margin-z[1])+1,L.height),c=Math.max(U[0],n),l=Math.max(U[1],r),u=Math.min(U[0]+U[2],i),d=Math.min(U[1]+U[3],a);e.scissor(c,l,Math.max(1,u-c),Math.max(1,d-l))}K(te.texture,V,ie,y,1),e.activeTexture(Z(e,f)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,o[0],o[1]),e.scissor(0,0,o[0],o[1]),e.disable(e.SCISSOR_TEST);let se={framebuffer:L.framebuffer,width:L.width,height:L.height,scale:s.scale,margin:s.margin,shift:[z[0],z[1]],format:t?`rgba16f`:`rgba8`,tauScale:r,segments:s.segments,toleranceSegments:s.toleranceSegments,nofoldSegments:s.nofoldSegments,nearScale:a.frame.nearScale,z0:s.z0,zTop:s.zTop,viewProj:new Float32Array(a.frame.viewProj),viewport:o,blur:{framebuffer:V.framebuffer,width:V.width,height:V.height,scale:s.scale,margin:s.margin,shift:[z[0],z[1]],format:t?`rgba16f`:`rgba8`,tauScale:1},taps:C};return a.hook?.(se),{texture:V.texture,width:V.width,height:V.height,scale:s.scale,margin:s.margin,shift:z,tauScale:1,box:H}},pending:T,settle:E}}function Ei(e){return typeof e==`number`&&Number.isFinite(e)&&e>1?e:1}function Di(e,t,n){let r=Ei(e),i=n?Ei(t):1;return i>1?[{scale:r,cut:!0,shrink:i,weight:!1},{scale:i,cut:!1,shrink:0,weight:!0}]:r>1?[{scale:r,cut:!1,shrink:0,weight:!1}]:null}var Oi=`
float hairShadowF(vec4 q, float a, float fuzzShadow) {
  vec4 t = vec4(1.0) - min(vec4(1.0), q);
  float transmission = t.x * t.y * t.z * t.w;
  return min(1.0, a * fuzzShadow * (1.0 - transmission));
}
`,ki=`#version 300 es
void main() {
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`,Ai=`#version 300 es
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

${Oi}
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
}`,ji=yt.hairTable[0],Mi=yt.hairTable[1],Ni=yt.hairPrecompute[0];function Pi(e,t){let n=[],r=[],i,a={};e.canvas?.addEventListener?.(`webglcontextrestored`,()=>{n=[],r=[],i=void 0,a={},c.reset()},{signal:t});let o=(t,n)=>{let r=pt(e,t,n);return r?e.getShaderParameter(r,e.COMPILE_STATUS)?r:(Te(e,r,`shadowSplit/compose`),Ie(e,r),null):null},s=t=>{for(let n of[`uShadowLowScale`,`uShadowLowUse`,`uHairUse`,`uHairMap`,`uCloth`,`uShadowColor`])a[n]=e.getUniformLocation(t,n);return e.useProgram(t),e.uniform1i(e.getUniformLocation(t,`uShadowLowA`),ji),e.uniform1i(e.getUniformLocation(t,`uShadowLowB`),Mi),e.uniform1i(e.getUniformLocation(t,`uHairShadow`),Ni),t},c=ft(e,{start:()=>ze(e,ki,Ai,t=>e.linkProgram(t),`shadowSplit/compose`),adopt:s,sync:()=>{let t=o(e.VERTEX_SHADER,ki),n=t?o(e.FRAGMENT_SHADER,Ai):null,r=t&&n?e.createProgram():null;if(r&&t&&n){if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.getProgramParameter(r,e.LINK_STATUS))return s(r);nt(e,r,`shadowSplit/compose`)}return t&&Ie(e,t),n&&Ie(e,n),r&&e.deleteProgram(r),null}}),l=()=>{if(i!==void 0)return i;let e=c.poll();return e===void 0?null:(i=e,e)},u=(t,i,a)=>{let o=Math.max(1,Math.ceil(i/t)),s=Math.max(1,Math.ceil(a/t)),c=n.find(e=>e.scale===t);return c&&c.texture&&c.framebuffer&&c.width===o&&c.height===s?(c.complete||(c.complete=c.check.status()===!0),c.complete?c:null):(c||(n=n.filter(t=>{let n=r.includes(t);return n||(t.texture&&e.deleteTexture(t.texture),t.framebuffer&&e.deleteFramebuffer(t.framebuffer)),n}),c={scale:t,texture:null,framebuffer:null,width:0,height:0,complete:!1,check:an(e)},n.push(c)),c.texture&&e.deleteTexture(c.texture),c.texture=e.createTexture(),c.framebuffer??=e.createFramebuffer(),c.width=o,c.height=s,c.complete=!1,!c.texture||!c.framebuffer?null:(e.activeTexture(Z(e,ji)),e.bindTexture(e.TEXTURE_2D,c.texture),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,s,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,c.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,c.texture,0),c.complete=c.check.made(c.framebuffer)===!0,e.bindFramebuffer(e.FRAMEBUFFER,null),c.complete?c:null))};return{pending:()=>c.pending()||n.some(e=>e.check.pending()),settle:()=>[c.settle(),...n.map(e=>e.check.settle())].every(Boolean),targets(t){if(r=[],!l())return null;let n=e.drawingBufferWidth,i=e.drawingBufferHeight,a=[];for(let e of t){let t=Ei(e.scale);if(t<=1){a.push({...e,scale:1,framebuffer:null,width:n,height:i,kx:1,ky:1});continue}let o=u(t,n,i);if(!o)return r=[],null;r.includes(o)||r.push(o),a.push({...e,scale:t,framebuffer:o.framebuffer,width:o.width,height:o.height,kx:n/t/o.width,ky:i/t/o.height})}return a},clear(t){for(let n of r)e.bindFramebuffer(e.FRAMEBUFFER,n.framebuffer),e.viewport(0,0,n.width,n.height),e.colorMask(!0,!0,!0,!0),t||e.clearBufferfv(e.COLOR,0,[0,0,0,0]);e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight)},compose(t,n,i,o,s,c){let u=l();if(!u||r.length===0&&!s)return;let[d,f]=r;e.useProgram(u),d&&(e.activeTexture(Z(e,ji)),e.bindTexture(e.TEXTURE_2D,d.texture)),f&&(e.activeTexture(Z(e,Mi)),e.bindTexture(e.TEXTURE_2D,f.texture)),s&&(e.activeTexture(Z(e,Ni)),e.bindTexture(e.TEXTURE_2D,s.texture)),e.activeTexture(e.TEXTURE0);let p=f??d;e.uniform4f(a.uShadowLowScale??null,d?1/(d.scale*d.width):0,d?1/(d.scale*d.height):0,p?1/(p.scale*p.width):0,p?1/(p.scale*p.height):0),e.uniform2f(a.uShadowLowUse??null,f?2:+!!d,+!!t),e.uniform4f(a.uHairUse??null,+!!s,s?.strength??0,s?.tauScale??1,s?.margin??0),e.uniform4f(a.uHairMap??null,s?1/(s.scale*s.width):0,s?1/(s.scale*s.height):0,s?(s.margin-(s.shift?.[0]??0))/s.width:0,s?(s.margin-(s.shift?.[1]??0))/s.height:0),e.uniform3f(a.uCloth??null,n[0],n[1],n[2]),e.uniform4f(a.uShadowColor??null,i[0],i[1],i[2],i[3]),e.enable(e.SCISSOR_TEST),c?e.scissor(c[0],c[1],c[2],c[3]):e.scissor(0,0,e.drawingBufferWidth,e.drawingBufferHeight),o||e.drawArrays(e.TRIANGLES,0,3),d&&(e.activeTexture(Z(e,ji)),e.bindTexture(e.TEXTURE_2D,null)),f&&(e.activeTexture(Z(e,Mi)),e.bindTexture(e.TEXTURE_2D,null)),s&&(e.activeTexture(Z(e,Ni)),e.bindTexture(e.TEXTURE_2D,null)),e.activeTexture(e.TEXTURE0),e.scissor(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.disable(e.SCISSOR_TEST)}}}function Fi(e,t,n){let r=0,i=0;for(let n=0;n<t;n+=1){let t=e[n+1]-e[n];t>=2&&(r+=t-1,i+=2)}let a=r*n*6,o=i*(n-2)*3,s=r*6,c=new Uint32Array(a+o+s),l=0;for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];for(let e=t;e+1<i;e+=1)for(let t=0;t<n;t+=1){let r=t+1===n?0:t+1,i=e*n+t,a=e*n+r,o=(e+1)*n+t,s=(e+1)*n+r;c[l++]=i,c[l++]=o,c[l++]=a,c[l++]=a,c[l++]=o,c[l++]=s}}for(let r=0;r<t;r+=1){let t=e[r],i=e[r+1];if(!(i-t<2))for(let e of[t,i-1])for(let t=1;t+1<n;t+=1)c[l++]=e*n,c[l++]=e*n+t,c[l++]=e*n+t+1}for(let n=0;n<t;n+=1){let t=e[n],r=e[n+1];for(let e=t;e+1<r;e+=1){let t=2*e;c[l++]=t,c[l++]=t+1,c[l++]=t+2,c[l++]=t+1,c[l++]=t+3,c[l++]=t+2}}return{index:c,tubeCount:a,capCount:o,shadowCount:s}}function Ii(e){if(!(e>.25))return 6;if(e===1/0)return 24;let t=Math.acos(1-.5/e);return t>0?Math.min(24,Math.max(6,Math.ceil(Math.PI/t))):24}var Li=3,Ri=1<<20,zi=0,Bi=1,Vi=2,Hi=3,Ui=4,Wi=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function Gi(e,t=!1){return`#version 300 es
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
${t?`uniform sampler2DArray uLineTable;
uniform sampler2D uSew;
uniform int uSewLineBase;
uniform int uSewStretchBase;
uniform sampler2D uSewArc;
uniform int uSewArcStep;
uniform mat4 uViewProj;
uniform vec4 uRadiusParams; // pixelScale, radius, widen, minRadius
uniform float uTuck;
uniform vec2 uViewport;
`:``}uniform int uKind;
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

${t?`vec4 pointAt(int i, int k) {
  return texelFetch(uPoints, ivec3(at(i), k), 0);
}

`:``}// P283: 線 line の節 k の e(線の e の表の後ろの行)。
float knotAt(int line, int k) {
  return texelFetch(uLineE, at(uKnotBase + line * uLayers + k), 0).r;
}

${t?`float stretchAt(int line) {
  if (uSewStretchBase >= 0) return texelFetch(uSew, at(uSewStretchBase + line), 0).r;
  return texelFetch(uLineE, at(line), 0).r;
}

`:``}// P316: 点 p の段の持ち上げを e で線形に補間する(段の外は端の段)。
float liftAt(int base, float e) {
  float x = clamp(e, uGrid[0], uGrid[uLiftK - 1]);
  int k0 = 0;
  for (int k = 1; k < 16; k += 1) {
    if (k < uLiftK - 1 && x >= uGrid[k]) k0 = k;
  }
  int k1 = min(uLiftK - 1, k0 + 1);
  float span = uGrid[k1] - uGrid[k0];
  float f = span > 0.0 ? clamp((x - uGrid[k0]) / span, 0.0, 1.0) : 0.0;
  float a = texelFetch(uLineE, at(base + ${Li} + k0), 0).r;
  float b = texelFetch(uLineE, at(base + ${Li} + k1), 0).r;
  return a + (b - a) * f;
}

// P316: 点 p の持ち上げの補正 L_p(e_dep) − L_p(e_自分)(線ごとの e のコマだけ。他は 0)。
float liftFix(int p, float eOwn) {
  if (uLiftK < 2 || uPerLine != 1) return 0.0;
  int base = uLiftBase + p * (uLiftK + ${Li});
  float depL = texelFetch(uLineE, at(base), 0).r;
  if (depL < 0.0) return 0.0;
  float depR = texelFetch(uLineE, at(base + 1), 0).r;
  float w = texelFetch(uLineE, at(base + 2), 0).r;
  float own = liftAt(base, eOwn);
  float fixL = liftAt(base, ${t?`stretchAt(int(depL + 0.5))`:`texelFetch(uLineE, at(int(depL + 0.5)), 0).r`}) - own;
  float fixR = depR < 0.0 ? fixL : liftAt(base, ${t?`stretchAt(int(depR + 0.5))`:`texelFetch(uLineE, at(int(depR + 0.5)), 0).r`}) - own;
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
  vec3 cq = mix(${t?`pointAt`:`tableAt`}(q * 3, k0).xyz, ${t?`pointAt`:`tableAt`}(q * 3, k0 + 1).xyz, f);
  for (int i = 0; i < ${Ri}; i += 1) {
    if (q <= 0 || lineOf(q - 1) != line) break;
    vec3 cp = mix(${t?`pointAt`:`tableAt`}((q - 1) * 3, k0).xyz, ${t?`pointAt`:`tableAt`}((q - 1) * 3, k0 + 1).xyz, f);
    float fixPrev = liftFix(q - 1, eOwn);
    vec3 d = cq - cp;
    sum += length(vec3(d.xy, d.z + fixQ - fixPrev)) - length(d);
    q -= 1;
    cq = cp;
    fixQ = fixPrev;
  }
  return sum;
}

${t?`// P477: 切りと線の表で同じ中心線・弧長を使う。持ち上げの補正も点の表と揃える。
vec4 blendedPoint(int t, int k0, float f) {
  vec4 a = pointAt(t, k0);
  vec4 b = pointAt(t, k0 + 1);
  return a + (b - a) * f;
}

vec4 centerArc(int p, int line, int k0, float f, float eOwn) {
  vec4 v = blendedPoint(p * 3, k0, f);
  float fixP = liftFix(p, eOwn);
  float arc = v.w;
  if (uSewArcStep > 0) {
    float sum = texelFetch(uSewArc, at(p), 0).r;
    arc = uSewStretchBase >= 0 ? sum : arc + sum;
  }
  return vec4(v.xy, v.z + fixP, arc);
}

struct SewCut {
  int tip;
  float arc;
  float fraction;
};

SewCut findCut(int first, int last, float arc, int line, int k0, float f, float eOwn) {
  if (!(arc > 0.0) || first >= last) return SewCut(first, 0.0, 0.0);
  int lo = first;
  int hi = last;
  while (hi - lo > 1) {
    int mid = lo + (hi - lo) / 2;
    if (centerArc(mid, line, k0, f, eOwn).w < arc) lo = mid;
    else hi = mid;
  }
  float a = centerArc(lo, line, k0, f, eOwn).w;
  float b = centerArc(hi, line, k0, f, eOwn).w;
  return SewCut(hi, arc, b > a ? clamp((arc - a) / (b - a), 0.0, 1.0) : 0.0);
}

vec3 unitVector(vec3 v, vec3 fallback) {
  float l = length(v);
  return l > 1e-12 ? v / l : fallback;
}

float tailMark(float z) {
  float limit = 2.0;
  return 1.0 + (z < -1e-6 ? min(limit, sqrt(max(0.0, 1.0 - z * z)) / -z) : limit);
}

${Cn}

// markEdges の S。潜りでは端の沈めが消えるので、軸の投影には下ろしだけを使う。fringe は R にだけ効く。
vec2 cutScreen(vec4 center, vec3 tangent, float mark, float arc, bool tuckSpanEnabled) {
  vec4 clip = uViewProj * vec4(center.xyz, 1.0);
  float px = uRadiusParams.x / max(clip.w, 1e-6);
  float r = px > 0.0 ? max(uRadiusParams.y * px + uRadiusParams.z, uRadiusParams.w) / px : uRadiusParams.y;
  if (uTuck > 0.0 && arc > 0.0) {
    float span = tuckSpan(r, uTuck, tuckSpanEnabled ? arc : 0.0);
    center.z -= tuckDrop(min(center.w, arc - center.w), r, span);
  } else {
    center.xyz += (mark - sign(mark)) * r * tangent;
  }
  clip = uViewProj * vec4(center.xyz, 1.0);
  return (clip.xy / max(clip.w, 1e-6) + 1.0) * (0.5 * uViewport);
}

// markEdges の針の面。補間・切りの後の端と隣の xy の差を、ここで一度だけ正規化する。
vec4 needlePlane(vec2 end, vec2 neighbor) {
  vec2 outward = end - neighbor;
  float l = length(outward);
  return uTuck > 0.0 && l > 0.0 ? vec4(end, outward / l) : vec4(0.0);
}

vec4 cutLineEnd(int slot, int first, SewCut cut, vec4 tip, vec3 tipTangent, int line, int k0, float f, float eOwn) {
  if (cut.tip == first) return vec4(0.0);
  bool head = slot == 0;
  int neighbor = head ? first + 1 : cut.tip - 1;
  vec4 end = head ? centerArc(first, line, k0, f, eOwn) : tip;
  vec4 next = neighbor == cut.tip ? tip : centerArc(neighbor, line, k0, f, eOwn);
  if (slot == 4) return needlePlane(end.xy, next.xy);
  bool twoPoints = cut.tip == first + 1;
  vec3 tangent = head && !twoPoints ? unitVector(next.xyz - end.xyz, tipTangent) : tipTangent;
  float mark = head ? -tailMark(-tangent.z) : tailMark(tangent.z);
  float nextMark = twoPoints ? (head ? tailMark(tangent.z) : -tailMark(-tangent.z)) : 0.0;
  return vec4(cutScreen(end, tangent, mark, cut.arc, !twoPoints),
              cutScreen(next, tangent, nextMark, cut.arc, !twoPoints));
}

vec4 cutShadow(int prev, SewCut cut, int k0, float f, float eOwn) {
  vec4 a = tableAt(prev, k0);
  vec4 b = tableAt(cut.tip, k0);
  a += (tableAt(prev, k0 + 1) - a) * f;
  b += (tableAt(cut.tip, k0 + 1) - b) * f;
  a.xy += uShadowShift * liftFix(prev, eOwn);
  b.xy += uShadowShift * liftFix(cut.tip, eOwn);
  vec4 v = a + (b - a) * cut.fraction;
  float l = length(v.zw);
  return vec4(v.xy, l > 0.0 ? v.zw / l : vec2(1.0, 0.0));
}

vec4 cutTexel(int t, int p, int line, int first, SewCut cut, int k0, float f, float eOwn) {
  int prev = max(first, cut.tip - 1);
  if (uKind == ${Bi}) return cutShadow(prev, cut, k0, f, eOwn);

  vec3 start = centerArc(prev, line, k0, f, eOwn).xyz;
  vec3 delta = centerArc(cut.tip, line, k0, f, eOwn).xyz - start;
  vec4 tip = vec4(cut.tip == first ? start : start + delta * cut.fraction, cut.arc);
  if (uKind == ${zi} && t % 3 == 0) return tip;

  vec3 fallback = unitVector(blendedPoint(prev * 3 + 1, k0, f).xyz, vec3(1.0, 0.0, 0.0));
  vec3 tangent = unitVector(delta, fallback);
  if (uKind == ${Vi}) return cutLineEnd(t - line * LINE_TEXELS, first, cut, tip, tangent, line, k0, f, eOwn);
  if (t % 3 == 1) return vec4(tangent, pointAt(t, f < 0.5 ? k0 : k0 + 1).w);

  vec3 uPrev = blendedPoint(prev * 3 + 2, k0, f).xyz;
  vec3 axis = abs(tangent.x) < 0.8 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
  vec3 uFallback = normalize(axis - dot(axis, tangent) * tangent);
  vec3 uTip = unitVector(uPrev - dot(uPrev, tangent) * tangent, uFallback);
  return vec4(uTip, p == cut.tip && cut.tip > first ? tailMark(tangent.z) : 0.0);
}

`:``}void main() {
  int t = int(gl_FragCoord.y) * uWidth + int(gl_FragCoord.x);
  if (t >= uCount) {
    outValue = vec4(0.0);
    return;
  }
${t?`  bool ply = uKind == ${Vi} && t >= uSewLineBase;
`:``}  int line;
  int p = 0;
  if (uKind == ${Vi}) {
    line = ${t?`ply ? t - uSewLineBase : `:``}t / LINE_TEXELS;
  } else {
    p = uKind == ${zi} ? t / 3 : t;
    // 点の線の番号: 段 0 の LINE_SLOT(= 2 × 線の番号 + きつく曲がる印)。
    float slot = texelFetch(uPoints, ivec3(at(p * 3 + 1), 0), 0)[3];
    line = int(floor(slot * 0.5));
  }
${t?`  if (uKind == ${Ui}) {
    float sum = texelFetch(uSewArc, at(p), 0).r;
    if (p >= uSewArcStep && lineOf(p - uSewArcStep) == line) {
      sum += texelFetch(uSewArc, at(p - uSewArcStep), 0).r;
    }
    outValue = vec4(sum, 0.0, 0.0, 0.0);
    return;
  }
`:``}  float e = uPerLine == 1 ? ${t?`stretchAt(line)`:`texelFetch(uLineE, at(line), 0).r`} : uE;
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
${t?`  if (uKind == ${Hi}) {
    float correction = 0.0;
    if (p > 0 && lineOf(p - 1) == line) {
      vec3 d = blendedPoint(p * 3, k0, f).xyz - blendedPoint((p - 1) * 3, k0, f).xyz;
      float stepLength = length(vec3(d.xy, d.z + liftFix(p, eOwn) - liftFix(p - 1, eOwn)));
      correction = uSewStretchBase >= 0 ? stepLength : stepLength - length(d);
    }
    outValue = vec4(correction, 0.0, 0.0, 0.0);
    return;
  }
  {
    vec3 sew = texelFetch(uSew, at(line), 0).xyz;
    bool clipped = sew.z <= 0.0 || sew.z < sew.y;
    int slot = t - line * LINE_TEXELS;
    bool lineOutput = uKind == ${Vi};
    // 頭の針の面(texel 3)は、切った線でも通常の補間結果を使う。
    if (ply || (clipped && !(lineOutput && slot == 3))) {
      int infoIndex = line * LINE_TEXELS + 2;
      // 頭・尾の番号と潜りの印は層に共通。
      vec4 info = texelFetch(uLineTable, ivec3(at(infoIndex), k0), 0);
      int first = int(info.y);
      int last = int(info.z);
      float sewRef = (info.w > 0.0 ? 1.0 : -1.0) * float(uSewLineBase + line + 2);
      float total = sew.z > 0.0 && last > first ? centerArc(last, line, k0, f, eOwn).w : 0.0;
      if (ply) {
        outValue = vec4(sew.x, total > 0.0 ? sew.y / total : 0.0, 0.0, 0.0);
        return;
      }
      float arc = sew.z > 0.0 && sew.y > 0.0 ? max(0.0, (sew.z / sew.y) * total) : 0.0;
      bool atOrAfterCut = last > first && (arc <= 0.0 || (p > first && centerArc(p, line, k0, f, eOwn).w >= arc));
      if (lineOutput || atOrAfterCut) {
        SewCut cut = findCut(first, last, arc, line, k0, f, eOwn);
        outValue = lineOutput && slot == 2
          ? vec4(cut.arc, info.y, float(cut.tip), sewRef)
          : cutTexel(t, p, line, first, cut, k0, f, eOwn);
        return;
      }
    }
  }
`:``}  vec4 a = tableAt(t, k0);
  vec4 b = tableAt(t, k0 + 1);
  vec4 v = a + (b - a) * f;
  if (uKind == ${zi}) {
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
${t?``:`      float fixP = liftFix(p, eOwn);
`}      outValue = ${t?`centerArc(p, line, k0, f, eOwn)`:`vec4(v.xy, v.z + fixP, v.w + bentArc(p, line, fixP, k0, f, eOwn))`};
    }
  } else if (uKind == ${Bi}) {
    float l = length(v.zw);
    outValue = vec4(v.xy + uShadowShift * liftFix(p, eOwn), l > 0.0 ? v.zw / l : v.zw);
  } else {
    int s = t - line * LINE_TEXELS;
    if (s >= 3) {
      // 針の点の面 (端の点の xy, 外へ向く向き o の xy): o を長さ 1 へ戻す(0 の線は 0 のまま)。
      float l = length(v.zw);
      outValue = vec4(v.xy, l > 0.0 ? v.zw / l : v.zw);
    } else {
${t?`      if (s == 2) {
        if (uSewArcStep > 0) v.x = centerArc(int(v.z), line, k0, f, eOwn).w;
        v.w = (v.w > 0.0 ? 1.0 : -1.0) * float(uSewLineBase + line + 2);
      }
`:``}      outValue = v;
    }
  }
}`}function Ki(e,t,n,r){let i=e.createProgram();if(!i)return null;let a=[];for(let[r,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=pt(e,r,o);if(!t)break;a.push(t),e.attachShader(i,t)}a.length===2&&e.linkProgram(i);let o=a.length===2&&e.getProgramParameter(i,e.LINK_STATUS)===!0;!o&&a.length===2&&nt(e,i,r,a);for(let t of a)Ie(e,t);return o?i:(e.deleteProgram(i),null)}function qi(e,t,n,r=Xi(e,n),i){if(!e.getExtension(`EXT_color_buffer_float`))return null;let a=Ki(e,Wi,Gi(n),`stretchPlay`);return a?Zi(e,a,t,n,r,i):null}function Ji(e,t,n,r=Xi(e,n),i){let a=e.getExtension(`EXT_color_buffer_float`)!==null;return ft(e,{start:()=>a?ze(e,Wi,Gi(n),t=>e.linkProgram(t),`stretchPlay`):null,adopt:a=>Zi(e,a,t,n,r,i),sync:()=>qi(e,t,n,r,i)})}function Yi(e,t){let n=n=>e.getUniformLocation(t,n);return{table:n(`uTable`),points:n(`uPoints`),lineE:n(`uLineE`),kind:n(`uKind`),width:n(`uWidth`),count:n(`uCount`),perLine:n(`uPerLine`),layers:n(`uLayers`),knotBase:n(`uKnotBase`),e:n(`uE`),liftK:n(`uLiftK`),liftBase:n(`uLiftBase`),grid:n(`uGrid`),shadowShift:n(`uShadowShift`)}}function Xi(e,t){let n=t=>{let n=n=>e.getUniformLocation(t,n);return{program:t,locations:Yi(e,t),lineTable:n(`uLineTable`),texture:n(`uSew`),lineBase:n(`uSewLineBase`),stretchBase:n(`uSewStretchBase`),arc:n(`uSewArc`),arcStep:n(`uSewArcStep`),viewProj:n(`uViewProj`),radiusParams:n(`uRadiusParams`),tuck:n(`uTuck`),viewport:n(`uViewport`)}};return ft(e,{start:()=>ze(e,Wi,Gi(t,!0),t=>e.linkProgram(t),`stretchPlay/sew`),adopt:n,sync:()=>{let r=Ki(e,Wi,Gi(t,!0),`stretchPlay/sew`);return r?n(r):null}})}function Zi(e,t,n,r,i,a){let o=e.createFramebuffer(),s=e.createVertexArray();if(!o||!s)return e.deleteProgram(t),null;let[c,l,u,d]=yt.hairPrecompute,f=[c,l,u,d].map(t=>Z(e,t)),[p,m]=yt.edgePass,h=Z(e,p),g=Z(e,m),_=Yi(e,t),v,y=0,b=t=>{e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(t,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)},x=new WeakSet;return{createSet:(t,r,i,a,o,s)=>{if(r<2||r>32)throw Error(`stretchPlay: 層の数 ${r}`);if(t.length!==r*o)throw Error(`stretchPlay: 節の数 ${t.length} ≠ 層 ${r} × 線 ${o}`);let c=()=>{let t=e.createTexture();if(!t)throw Error(`stretchPlay: texture を作れない`);return t},l=c(),u=c(),d=c(),p=c();e.activeTexture(f[0]);for(let[t,a]of[[l,i.points],[u,i.shadow],[d,i.lines]])e.bindTexture(e.TEXTURE_2D_ARRAY,t),b(e.TEXTURE_2D_ARRAY),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA32F,n,a,r);e.bindTexture(e.TEXTURE_2D_ARRAY,null);let m=Math.max(1,Math.ceil(o/n)),h=Math.max(1,Math.ceil(t.length/n)),g=s&&s.grid.length>=2&&s.grid.length<=16&&s.depL.length===a&&s.depR.length===a&&s.weight.length===a&&s.lift.length===a*s.grid.length?s.grid.length:0,_=g>0?Math.ceil(a*(g+Li)/n):0,v=new Float32Array(n*(m+h+_));v.set(t,m*n);let y=(m+h)*n;if(s&&g>0)for(let e=0;e<a;e+=1){let t=y+e*(g+Li);v[t]=s.depL[e],v[t+1]=s.depR[e],v[t+2]=s.weight[e];for(let n=0;n<g;n+=1)v[t+Li+n]=s.lift[e*g+n]}e.bindTexture(e.TEXTURE_2D,p),b(e.TEXTURE_2D),e.texImage2D(e.TEXTURE_2D,0,e.R32F,n,m+h+_,0,e.RED,e.FLOAT,v),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0);let x=new Float32Array(16);return s&&g>0&&x.set(s.grid),{layers:r,pointCount:a,lineCount:o,rows:i,pointTable:l,shadowTable:u,lineTable:d,lineE:p,eRows:m,liftBase:y,liftK:g,liftGrid:x,shadowShift:s&&g>0?s.shadowShift:[0,0]}},createEmptySet:(t,r,i,a)=>{if(t<2||t>32)throw Error(`stretchPlay: 層の数 ${t}`);let o=()=>{let t=e.createTexture();if(!t)throw Error(`stretchPlay: texture を作れない`);return t},s=o(),c=o(),l=o(),u=o();e.activeTexture(f[0]);for(let[i,a]of[[s,r.points],[c,r.shadow],[l,r.lines]])e.bindTexture(e.TEXTURE_2D_ARRAY,i),b(e.TEXTURE_2D_ARRAY),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA32F,n,a,t);e.bindTexture(e.TEXTURE_2D_ARRAY,null);let d=Math.max(1,Math.ceil(a/n)),p=Math.max(1,Math.ceil(t*a/n));return e.bindTexture(e.TEXTURE_2D,u),b(e.TEXTURE_2D),e.texImage2D(e.TEXTURE_2D,0,e.R32F,n,d+p,0,e.RED,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),{layers:t,pointCount:i,lineCount:a,rows:r,pointTable:s,shadowTable:c,lineTable:l,lineE:u,eRows:d,liftBase:0,liftK:0,liftGrid:new Float32Array(16),shadowShift:[0,0]}},textures:e=>{let t=e;return{points:t.pointTable,shadow:t.shadowTable,lines:t.lineTable,lineE:t.lineE,eRows:t.eRows}},uploadRows:(t,r,i,a,o,s)=>{let c=t,l=r===`points`?c.pointTable:r===`shadow`?c.shadowTable:c.lineTable;e.activeTexture(f[0]),e.bindTexture(e.TEXTURE_2D_ARRAY,l),e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,a,i,n,o,1,e.RGBA,e.FLOAT,s,a*n*4),e.bindTexture(e.TEXTURE_2D_ARRAY,null),e.activeTexture(e.TEXTURE0)},deleteSet:t=>{let n=t;for(let t of[n.pointTable,n.shadowTable,n.lineTable,n.lineE])e.deleteTexture(t)},checkSewTargets:t=>{if(typeof globalThis.requestAnimationFrame!=`function`)return()=>!1;let n=[];for(let r of t){let t=e.createFramebuffer();if(!t)break;n.push(t),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,t),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0)}if(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),n.length!==t.length){for(let t of n)e.deleteFramebuffer(t);return()=>!1}let r,i=()=>{if(a?.aborted||e.isContextLost?.()){r=!1;return}if(a&&Ke(()=>globalThis.requestAnimationFrame(i)))return;let t=!0;for(let r of n)e.bindFramebuffer(e.DRAW_FRAMEBUFFER,r),e.checkFramebufferStatus(e.DRAW_FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE&&(t=!1);e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null);for(let t of n)e.deleteFramebuffer(t);r=t};return globalThis.requestAnimationFrame(i),()=>r},interpolate:(a,S,C,w,T)=>{let E=T?i.poll():void 0;if(T&&!E)throw Error(`stretchPlay: 縫いの program が揃っていない`);let D=E?.locations??_,O=a,{pointTable:k,shadowTable:A,lineTable:j,lineE:M,pointCount:N,lineCount:P}=O,F=C!==void 0&&C.length===P,I=F||T?.stretchBase!==void 0;if(F){e.activeTexture(f[3]),e.bindTexture(e.TEXTURE_2D,M);let t=Math.floor(P/n),r=P-t*n;t>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,n,t,e.RED,e.FLOAT,C,0),r>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,t,r,1,e.RED,e.FLOAT,C,t*n)}if(e.activeTexture(f[0]),e.bindTexture(e.TEXTURE_2D_ARRAY,k),e.activeTexture(f[1]),e.bindTexture(e.TEXTURE_2D_ARRAY,A),e.activeTexture(f[2]),e.bindTexture(e.TEXTURE_2D_ARRAY,j),e.activeTexture(f[3]),e.bindTexture(e.TEXTURE_2D,M),T&&(e.activeTexture(h),e.bindTexture(e.TEXTURE_2D,T.texture),e.activeTexture(g),e.bindTexture(e.TEXTURE_2D,T.texture)),e.activeTexture(e.TEXTURE0),e.useProgram(E?.program??t),e.uniform1i(D.layers,O.layers),e.uniform1i(D.knotBase,O.eRows*n),e.uniform1i(D.width,n),e.uniform1i(D.points,c),e.uniform1i(D.lineE,d),T&&E){let t=T.edge;e.uniform1i(E.lineTable,u),e.uniform1i(E.texture,p),e.uniform1i(E.lineBase,P*r),e.uniform1i(E.stretchBase,T.stretchBase??-1),e.uniform1i(E.arc,m),e.uniform1i(E.arcStep,0),e.uniformMatrix4fv(E.viewProj,!1,t.viewProj),e.uniform4f(E.radiusParams,t.pixelScale,t.radius,t.widen,t.minRadius),e.uniform1f(E.tuck,t.tuck),e.uniform2f(E.viewport,t.viewportW,t.viewportH)}if(e.uniform1f(D.e,S),e.uniform1i(D.perLine,+!!I),e.uniform1i(D.liftK,O.liftK),e.uniform1i(D.liftBase,O.liftBase),e.uniform1fv(D.grid,O.liftGrid),e.uniform2f(D.shadowShift,O.shadowShift[0],O.shadowShift[1]),e.bindVertexArray(s),e.bindFramebuffer(e.FRAMEBUFFER,o),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0),T&&E&&(T.stretchBase!==void 0||O.liftK>=2&&I)){if(e.activeTexture(g),!v){let t=e.createTexture(),n=e.createTexture();if(!t||!n)throw Error(`stretchPlay: 弧長の texture を作れない`);v=[t,n]}let t=w.shadowRows;if(t>y){for(let r of v)e.bindTexture(e.TEXTURE_2D,r),b(e.TEXTURE_2D),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,n,t,0,e.RGBA,e.FLOAT,null);y=t}let r=v[1],i=v[0],a=(t,n)=>{e.bindTexture(e.TEXTURE_2D,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),e.uniform1i(D.kind,t),e.uniform1i(E.arcStep,n),e.drawArrays(e.TRIANGLES,0,3),[r,i]=[i,r]};e.viewport(0,0,n,t),e.uniform1i(D.table,c),e.uniform1i(D.count,N),a(Hi,0);for(let e=1;e<(T.maxLinePoints??N);e*=2)a(Ui,e);e.bindTexture(e.TEXTURE_2D,r),e.uniform1i(E.arcStep,1)}let L=[[zi,c,w.points,w.pointRows,N*3],[Bi,l,w.shadow,w.shadowRows,N],[Vi,u,w.lines,w.lineRows,P*(r+ +!!T)]];for(let[t,r,i,a,o]of L){if(e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),!T&&!x.has(i)){if(e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error(`stretchPlay: framebuffer が COMPLETE でない`);x.add(i)}e.viewport(0,0,n,a),e.uniform1i(D.kind,t),e.uniform1i(D.table,r),e.uniform1i(D.count,o),e.drawArrays(e.TRIANGLES,0,3)}e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.bindVertexArray(null);for(let t=0;t<3;t+=1)e.activeTexture(f[t]),e.bindTexture(e.TEXTURE_2D_ARRAY,null);e.activeTexture(f[3]),e.bindTexture(e.TEXTURE_2D,null),T&&(e.activeTexture(h),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(g),e.bindTexture(e.TEXTURE_2D,null)),e.activeTexture(e.TEXTURE0)}}}var Qi=e=>{let t=String(e);return/[.eE]/.test(t)?t:`${t}.0`},$i=[.09501250983763744,.2816035507792589,.45801677765722737,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499],ea=[.1894506104550685,.18260341504492358,.16915651939500254,.14959598881657674,.12462897125553388,.09515851168249279,.06225352393864789,.027152459411754096],ta=e=>`
const float STRETCH_MAX_F = ${Qi(e)};
const float TWIST_MAX_F = ${Qi(Ce)};
const float GX[8] = float[8](${$i.map(Qi).join(`, `)});
const float GW[8] = float[8](${ea.map(Qi).join(`, `)});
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

`,na=ta(2),ra=(e,t)=>`${e}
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
    float keep = 1.0 - abs(theta) / ${Qi(ee)};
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
  float side = clamp(L.sigma / ${Qi(V)}, -1.0, 1.0);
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
  float thetaStep = thetaMax == 0.0 ? 0.0 : 2.0 * thetaMax / ${Qi(t)};
  float betaStep = 1.5707963267948966 / ${Qi(6)};
  float ghx = cos(uAlpha);
  float ghy = sin(uAlpha);
  // 段 ti(0 〜 T/2。後ろの段は鏡)の寄り d = radius·(w·u + c·h·g) の x・y の最小・最大。
  const int HALF = 16;
  vec4 range[HALF + 1];
  for (int ti = 0; ti <= HALF; ti += 1) range[ti] = vec4(3.0e38, 3.0e38, -3.0e38, -3.0e38);
  int perTheta = cMax == 0.0 ? 1 : 2 + 2 * 6;
  for (int ai = 0; ai <= ${t}; ai += 1) {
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
        float t = float(ti) / ${Qi(32)};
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
    float t = float(ti) / ${Qi(32)};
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
  float pad = cMax == 0.0 ? 0.0 : ${Qi(ge)} * max(1.0, target);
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
`,ia=ra(na,30),aa=ra(ta(3),60),oa=`
const float PHI_LIMIT_F = ${Qi(ve)};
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
`,sa=`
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
`,ca=`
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
`,la=64,ua=`
#define AN ${f.length}
#define AT 256
const float AX[AN] = float[AN](${Array.from(f).map(Qi).join(`, `)});
const float AW[AN] = float[AN](${Array.from(O).map(Qi).join(`, `)});
uniform vec4 uArchTable[${la}];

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
  return ${Qi(4)} * t * t;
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
  float verticalFraction = min(1.0, abs(ny) / ${Qi(D)});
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
`,da=la;function fa(e){return e===`wire`?ia:`${na}${oa}${e===`bezier`?sa:e===`catenary`?ca:ua}`}var pa=.1,ma=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`;function ha(e,t){return`#version 300 es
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
`}var ga=(e,t)=>`${e}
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
}`,_a=`
uniform highp sampler2D uBoxes;
uniform highp sampler2D uBoxZ;
vec4 boxOf(int line) {
  return texelFetch(uBoxes, texAt(line), 0);
}
float maxZOf(int line) {
  return texelFetch(uBoxZ, texAt(line), 0).x;
}
`,va=`
#define KMAX 32
float knotMid(float a, float b) {
  return a <= 0.0 ? b / 4.0 : (a + b) / 2.0;
}
`,ya=e=>`${e}
${va}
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
}`,ba=(e,t)=>`${e}
${t}
${_a}
${va}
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
}`,xa=e=>`${e}
${va}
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
    if (er[i] > ${pa.toFixed(1)}) candidates += 1;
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
    if (er[t] > ${pa.toFixed(1)} && m == candidates) {
      chosen = true;
    } else if (er[t] > ${pa.toFixed(1)}) {
      int rank = 0;
      for (int i = 0; i < KMAX; i += 1) {
        if (er[i] > ${pa.toFixed(1)} && (er[i] > er[t] || (er[i] == er[t] && i < t))) rank += 1;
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
}`,Sa=e=>`${e}
${va}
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
}`,Ca=(e,t)=>`${e}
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
}`,wa=(e,t)=>`${e}
${t}
${_a}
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
}`,Ta=(e,t)=>`${e}
${t}
${_a}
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
}`,Ea=e=>`${e}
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
}`,Da=(e,t)=>`${e}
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
}`,Oa=e=>`${e}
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
}`,ka=(e,t)=>`${e}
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
}`,Aa=(e,t)=>`${e}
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
}`,ja=e=>`${e}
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
}`,Ma=e=>`${e}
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
}`,Na=e=>`${e}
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
}`,Pa=(e,t)=>`${e}
uniform highp sampler2D uPerm;
uniform int uRow0;
out vec4 outValue;
void main() {
  int i = ((int(gl_FragCoord.y) - uRow0) << ${t}) + int(gl_FragCoord.x);
  outValue = i >= 0 && i < uCount ? texelFetch(uPerm, texAt(i), 0) : vec4(0.0);
}`,Fa=(e,t)=>`${e}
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
}`,Ia=e=>`${e}
uniform highp sampler2D uSrc;
out vec4 outValue;
void main() {
  int i = texelIndex();
  outValue = i < uCount ? texelFetch(uSrc, texAt(i), 0) : vec4(0.0);
}`,La=[`bound`,`knotErr`,`solve`,`shape`,`probe`];function Ra(e,t){let n=e.createProgram();if(!n)return null;let r=[];for(let[i,a]of[[e.VERTEX_SHADER,ma],[e.FRAGMENT_SHADER,t]]){let t=pt(e,i,a);if(!t)break;r.push(t),e.attachShader(n,t)}if(r.length!==2){for(let t of r)Ie(e,t);return e.deleteProgram(n),null}return e.linkProgram(n),{program:n,shaders:r}}function za(e,t,n){let{program:r,shaders:i}=t,a=e.getProgramParameter(r,e.LINK_STATUS)===!0;if(!a){nt(e,r,`stretchGpu/${n}`,i);let t=e.getShaderInfoLog(i[1])??e.getProgramInfoLog(r);console.error(`stretchGpu: shader の compile に失敗`,t)}for(let t of i)Ie(e,t);if(!a)return e.deleteProgram(r),null;let o=new Map;return{program:r,loc:t=>(o.has(t)||o.set(t,e.getUniformLocation(r,t)),o.get(t)??null)}}function Ba(e,t,n){if(!e.getExtension(`EXT_color_buffer_float`)||e.getParameter(e.MAX_DRAW_BUFFERS)<8||e.getParameter(e.MAX_COLOR_ATTACHMENTS)<8)return null;let r=Math.log2(t);if(!Number.isInteger(r))return null;let i=ha(t-1,r),a=e=>{let t=fa(e);return{bound:ga(i,e===`wire`?aa:t),knotErr:ba(i,t),solve:Ca(i,t),shape:wa(i,t),probe:Ta(i,t)}},o={knotInit:ya(i),knotSplit:xa(i),knotFinal:Sa(i),pack:Ea(i),baseLines:Da(i,n),shadow:Oa(i),zpack:ka(i,r),tops:Aa(i,r),reduce:ja(i),keys:Ma(i),sort:Na(i),copy:Pa(i,r),knotWrite:Fa(i,r),copyInput:Ia(i)},s=e.getExtension(`KHR_parallel_shader_compile`)!==null||Ne(e),c=new Map,l=!1,u=()=>{if(!l){l=!0;for(let t of Object.keys(o))c.set(t,Ra(e,o[t]))}},d=new Map,f=new Set,p=t=>{if(u(),f.has(t))return;f.add(t);let n=a(t);for(let r of La)c.set(`${r}:${t}`,Ra(e,n[r]))},m=t=>{let n=c.get(t);c.delete(t),d.set(t,n?za(e,n,t):null)},h=(e,t)=>!e.includes(`:`)||e.endsWith(`:${t}`),g=t=>{p(t);let n=!1;for(let[r,i]of[...c])h(r,t)&&(i&&s&&!ke(e,i.program)?n=!0:m(r));return!n},_=`wire`,v=(e,t=_)=>{u();let n=La.includes(e)?`${e}:${t}`:e;n!==e&&p(t),c.has(n)&&m(n);let r=d.get(n);if(!r)throw Error(`stretchGpu: program ${n} を作れない`);return r},y=e.createFramebuffer(),b=e.createVertexArray();if(!y||!b)return null;let x=[...yt.edgeStats,...yt.hairPrecompute],S=x.map(t=>Z(e,t)),C=(e,n=t)=>Math.max(1,Math.ceil(e/n)),w=()=>{let t=e.createTexture();if(!t)throw Error(`stretchGpu: texture を作れない`);return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),t},T=(n,r)=>{if(n&&n.rows>=r)return n;let i=n?.texture??w();return e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,t,r,0,e.RGBA,e.FLOAT,null),e.bindTexture(e.TEXTURE_2D,null),{texture:i,rows:r}},E,D,O=0,k={},A=0,j,M=null,N,P=(t,n)=>{n.forEach(([n,r],i)=>{e.activeTexture(S[i]),e.bindTexture(e.TEXTURE_2D,r),e.uniform1i(t.loc(n),x[i])}),e.activeTexture(e.TEXTURE0)},F=t=>{for(let n=0;n<t;n+=1)e.activeTexture(S[n]),e.bindTexture(e.TEXTURE_2D,null);e.activeTexture(e.TEXTURE0)},I=new WeakMap,L=(t,n)=>{if(e.uniform1f(t.loc(`uPhiMax`),n.phiMax),e.uniform1f(t.loc(`uP`),n.p),n.model===`arch`&&n.archTable&&I.get(t)!==n.archTable){if(n.archTable.length!==da*4)throw Error(`stretchGpu: アーチの長さの表の大きさが違う`);e.uniform4fv(t.loc(`uArchTable`),n.archTable),I.set(t,n.archTable)}e.uniform1f(t.loc(`uERef`),n.eRef),e.uniform1f(t.loc(`uTwist`),n.twist),e.uniform1f(t.loc(`uAlpha`),n.alpha),e.uniform1f(t.loc(`uBeta`),n.beta),e.uniform1f(t.loc(`uSmax`),n.smax),e.uniform1f(t.loc(`uLref`),n.lref),e.uniform1f(t.loc(`uUnit`),n.unit),e.uniform1i(t.loc(`uRatio`),+!!n.ratio)},R=(n,r,i=0,a,o=t)=>{e.bindFramebuffer(e.FRAMEBUFFER,y),n.forEach((t,n)=>{`layer`in t?e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,t.texture,0,t.layer):e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.TEXTURE_2D,t,0)}),e.drawBuffers(n.map((t,n)=>e.COLOR_ATTACHMENT0+n)),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.colorMask(!0,!0,!0,!0);let s=C(r,o);if(e.viewport(0,i,o,s),a){let t=Math.floor(a[0]/o),n=Math.ceil(a[1]/o);e.enable(e.SCISSOR_TEST),e.scissor(0,i+t,o,Math.max(1,n-t))}else e.disable(e.SCISSOR_TEST);e.bindVertexArray(b),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.disable(e.SCISSOR_TEST),n.forEach((t,n)=>{`layer`in t?e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,null,0,0):e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.TEXTURE_2D,null,0)}),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight)},z={bound:[`box`,`boxZ`],knotFinal:[`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`],solve:[`sol0`,`sol1`,`sol2`]},ee={bound:[`uIn`],knotFinal:[`uKv`],solve:[`uIn`,`uKnots`]},B=new WeakSet,te=t=>{let n=E?.texture;if(!n)throw Error(`stretchGpu: 線ごとの入力が無い`);let r=[];for(let i of Object.keys(z)){let a=v(i,t);B.has(a)||r.push(()=>{let t=[],r=ee[i];try{for(let n of z[i]){let n=w();t.push(n),e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,1,1,0,e.RGBA,e.FLOAT,null)}e.bindTexture(e.TEXTURE_2D,null),e.useProgram(a.program),e.uniform1i(a.loc(`uCount`),0),P(a,r.map(e=>[e,n])),R(t,1,0,void 0,1),e.flush(),B.add(a)}finally{F(r.length),e.useProgram(null);for(let n of t)e.deleteTexture(n)}})}return r},V=e=>{let t=k[e];if(!t)throw Error(`stretchGpu: ${e} が無い`);return t.texture},H=(n,r,i)=>{let a=new Float32Array(t*i*4);return e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.readBuffer(e.COLOR_ATTACHMENT0),e.readPixels(0,r,t,i,e.RGBA,e.FLOAT,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),a},U=new Map,W=new Map,ne=()=>{for(let{buffer:t}of U.values())e.deleteBuffer(t);U.clear(),W.clear()},re=(n,r,i,a)=>{let o=U.get(n);o&&e.deleteBuffer(o.buffer),U.delete(n),W.delete(n);let s=e.createBuffer();if(!s)throw Error(`stretchGpu: buffer を作れない`);let c=t*a*4;e.bindBuffer(e.PIXEL_PACK_BUFFER,s),e.bufferData(e.PIXEL_PACK_BUFFER,c*4,e.STREAM_READ),e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0),e.readBuffer(e.COLOR_ATTACHMENT0),e.readPixels(0,i,t,a,e.RGBA,e.FLOAT,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),U.set(n,{buffer:s,floats:c})},ie=t=>{let n=W.get(t);if(n)return W.delete(t),n;let r=U.get(t);if(!r)throw Error(`stretchGpu: ${t} の写しを投げていない`);if(M)throw Error(`stretchGpu: ${t} の写しの終わりを見ていない`);let i=new Float32Array(r.floats);return e.bindBuffer(e.PIXEL_PACK_BUFFER,r.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,i),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.deleteBuffer(r.buffer),U.delete(t),i},G=()=>{let e=U.keys().next();return!e.done&&(W.set(e.value,ie(e.value)),!0)},ae=(n,r,i)=>{let a=C(i*2);E=T(E,a),e.bindTexture(e.TEXTURE_2D,E.texture);let o=Math.floor(i*2/t),s=i*2-o*t;o>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,0,t,o,e.RGBA,e.FLOAT,r,0),s>0&&e.texSubImage2D(e.TEXTURE_2D,0,0,o,s,1,e.RGBA,e.FLOAT,r,o*t*4),e.bindTexture(e.TEXTURE_2D,null),D=n,O=i},oe=()=>C(A),K=0,se=e=>{if(!Number.isInteger(e.points)||e.points<2)throw Error(`stretchGpu: 糸 1 本の点の数 ${e.points} は 2 以上の整数でない`);return e.points},ce=()=>A*K,le=(t,r)=>{if(!E||O!==t)throw Error(`stretchGpu: 線ごとの入力が無い`);A=t,j=r,K=se(r),_=r.model;let i=oe();k.in=T(k.in,C(t*2));for(let e of[`box`,`boxZ`,`sol0`,`sol1`,`sol2`,`keys`,`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`])k[e]=T(k[e],i);for(let e of[`kvA`,`kvB`,`kerr`])k[e]=T(k[e],C(t*32));k.center=T(k.center,C(ce())),k.packed=T(k.packed,C(ce()*3)),k.lines=T(k.lines,C(t*n));let a=v(`copyInput`);q(a),e.uniform1i(a.loc(`uCount`),t*2),P(a,[[`uSrc`,E.texture]]),R([V(`in`)],t*2),F(1)},q=t=>{e.useProgram(t.program),e.uniform1i(t.loc(`uNP`),K)},ue=e=>{let t=v(e);return q(t),j&&L(t,j),t},de=(t,n)=>{let r=ue(`bound`);e.uniform1i(r.loc(`uCount`),A),P(r,[[`uIn`,V(`in`)]]),R(z.bound.map(V),A,0,[t,n]),F(1)},fe=(t,n,r,i)=>{let a=A*32,o=[n*32,r*32],s=v(`knotInit`);q(s),e.uniform1i(s.loc(`uCount`),a),e.uniform1i(s.loc(`uSplit`),+!!i);let c=new Float32Array(16);c.set(Array.from(t).slice(0,16)),e.uniform1fv(s.loc(`uGrid`),c),e.uniform1i(s.loc(`uK`),Math.min(16,t.length));let l=`kvA`,u=`kvB`;if(R([V(l)],a,0,o),i)for(let t=0;t<32;t+=1){let t=ue(`knotErr`);e.uniform1i(t.loc(`uCount`),a),P(t,[[`uIn`,V(`in`)],[`uBoxes`,V(`box`)],[`uBoxZ`,V(`boxZ`)],[`uKv`,V(l)]]),R([V(`kerr`)],a,0,o),F(4);let n=v(`knotSplit`);q(n),e.uniform1i(n.loc(`uCount`),a),P(n,[[`uKv`,V(l)],[`uErr`,V(`kerr`)]]),R([V(u)],a,0,o),F(2),[l,u]=[u,l]}let d=v(`knotFinal`);q(d),e.uniform1i(d.loc(`uCount`),A),P(d,[[`uKv`,V(l)]]),R(z.knotFinal.map(V),A,0,[n,r]),F(1)},pe=(t,n)=>{let r=ue(`solve`);e.uniform1i(r.loc(`uCount`),A),e.uniform1f(r.loc(`uE`),t),e.uniform1i(r.loc(`uKnot`),n),P(r,[[`uIn`,V(`in`)],[`uKnots`,V(`k${Math.max(0,n)>>2}`)]]),R(z.solve.map(V),A),F(2)},me=()=>{let t=ue(`shape`);e.uniform1i(t.loc(`uCount`),ce()),P(t,[[`uIn`,V(`in`)],[`uBoxes`,V(`box`)],[`uBoxZ`,V(`boxZ`)],[`uSol0`,V(`sol0`)],[`uSol1`,V(`sol1`)],[`uSol2`,V(`sol2`)]]),R([V(`center`)],ce()),F(6)},he=n=>{let r=v(`reduce`);k.boxes=T(k.boxes,1);for(let i of[0,1]){let a=V(`center`),o=ce(),s=0;for(;;){let c=Math.ceil(o/16);if(q(r),e.uniform1i(r.loc(`uSrcCount`),o),e.uniform1i(r.loc(`uMax`),i),P(r,[[`uSrc`,a]]),c>1){let t=`red${i}${s}`;k[t]=T(k[t],C(c)),e.uniform1i(r.loc(`uCount`),c),e.uniform1i(r.loc(`uOutBase`),0),R([V(t)],c),F(1),a=V(t),o=c,s=1-s;continue}let l=2*n+i;e.uniform1i(r.loc(`uCount`),1),e.uniform1i(r.loc(`uOutBase`),l),e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,V(`boxes`),0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.colorMask(!0,!0,!0,!0),e.viewport(0,0,t,1),e.enable(e.SCISSOR_TEST),e.scissor(l,0,1,1),e.bindVertexArray(b),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.disable(e.SCISSOR_TEST),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),F(1);break}}},J=()=>{let e=1;for(;e<A;)e*=2;return e},ge=()=>C(A),_e=(n,r,i)=>{let a=v(`keys`);q(a),e.uniform1i(a.loc(`uCount`),A),e.uniform3f(a.loc(`uViewRow`),i[2],i[6],i[10]),P(a,[[`uCenter`,V(`center`)]]),R([V(`keys`)],A),F(1);let o=J();k.permA=T(k.permA,C(o)),k.permB=T(k.permB,C(o));let s=v(`sort`);q(s),e.uniform1i(s.loc(`uCount`),o),e.uniform1i(s.loc(`uLines`),A),e.uniform1i(s.loc(`uInit`),1),R([V(`permA`)],o),e.uniform1i(s.loc(`uInit`),0);let c=`permA`,l=`permB`;for(let t=2;t<=o;t*=2)for(let n=t/2;n>=1;n/=2)q(s),e.uniform1i(s.loc(`uStage`),t),e.uniform1i(s.loc(`uStep`),n),P(s,[[`uPerm`,V(c)],[`uKeys`,V(`keys`)],[`uIn`,V(`in`)]]),R([V(l)],o),F(3),[c,l]=[l,c];let u=ge();k.orders=T(k.orders,u*r);let d=v(`copy`);q(d),e.uniform1i(d.loc(`uCount`),A),e.uniform1i(d.loc(`uRow0`),n*u),P(d,[[`uPerm`,V(c)]]),e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,V(`orders`),0),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SCISSOR_TEST),e.viewport(0,n*u,t,u),e.bindVertexArray(b),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),F(1)},ve=()=>C(Math.ceil(ce()/4));return{setInputs:ae,inputsOwner:()=>D,programsReady:g,warm:p,mrtPrimes:te,begin:le,bound:de,knots:fe,solve:pe,shape:me,reduceBox:he,sort:_e,pack:(t,r,i,a,o)=>{let s=v(`pack`);q(s),e.uniform1i(s.loc(`uCount`),ce()*3),P(s,[[`uCenter`,V(`center`)]]),R([V(`packed`)],ce()*3),F(1);let c=v(`baseLines`);q(c),e.uniform1i(c.loc(`uCount`),A*n),e.uniform1f(c.loc(`uTuck`),t),P(c,[[`uPacked`,V(`packed`)]]),R([V(`lines`)],A*n),F(1);let l=v(`shadow`);q(l),e.uniform1i(l.loc(`uCount`),ce()),e.uniform2f(l.loc(`uLightDir`),r.x,r.y),e.uniform1f(l.loc(`uTanElevation`),r.tanElevation),P(l,[[`uCenter`,V(`center`)]]),R([{texture:i.texture,layer:i.layer}],ce()),F(1);let u=ve(),d=oe();k.z=T(k.z,u*o),k.tops=T(k.tops,d*o);let f=v(`zpack`);q(f),e.uniform1i(f.loc(`uCount`),Math.ceil(ce()/4)),e.uniform1i(f.loc(`uPoints`),ce()),e.uniform1i(f.loc(`uRow0`),a*u),P(f,[[`uCenter`,V(`center`)]]),R([V(`z`)],Math.ceil(ce()/4),a*u),F(1);let p=v(`tops`);q(p),e.uniform1i(p.loc(`uCount`),A),e.uniform1i(p.loc(`uRow0`),a*d),P(p,[[`uCenter`,V(`center`)]]),R([V(`tops`)],A,a*d),F(1)},basePoints:()=>V(`packed`),baseLines:()=>V(`lines`),writeKnots:(t,n,r)=>{let i=v(`knotWrite`);q(i);let a=A*r;e.uniform1i(i.loc(`uCount`),a),e.uniform1i(i.loc(`uRow0`),n),e.uniform1i(i.loc(`uLayers`),r),P(i,[`k0`,`k1`,`k2`,`k3`,`k4`,`k5`,`k6`,`k7`].map((e,t)=>[`uKnot${t}`,V(e)])),R([t],a,n),F(8)},fence:()=>{M&&e.deleteSync(M),M=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()},fenceDone:()=>{if(!M)return!0;let t=e.getSyncParameter(M,e.SYNC_STATUS)===e.SIGNALED;return t&&(e.deleteSync(M),M=null),t},pullNext:G,stageBoxes:()=>re(`boxes`,V(`boxes`),0,1),stageKnots:()=>{let e=oe();for(let t=0;t<8;t+=1)re(`k${t}`,V(`k${t}`),0,e)},stageOrders:e=>re(`orders`,V(`orders`),0,ge()*e),stageZ:e=>{re(`z`,V(`z`),0,ve()*e),re(`tops`,V(`tops`),0,oe()*e)},readBoxes:e=>{let t=ie(`boxes`),n=new Float32Array(6*e);for(let r=0;r<e;r+=1)for(let e=0;e<3;e+=1)n[6*r+e]=t[2*r*4+e],n[6*r+3+e]=t[(2*r+1)*4+e];return n},readKnots:()=>{let e=new Float32Array(A*32);for(let t=0;t<8;t+=1){let n=ie(`k${t}`);for(let r=0;r<A;r+=1)for(let i=0;i<4;i+=1)e[r*32+4*t+i]=n[r*4+i]}return e},readOrders:e=>{let n=ge(),r=ie(`orders`),i=[];for(let a=0;a<e;a+=1){let e=new Int32Array(A),o=a*n*t;for(let t=0;t<A;t+=1)e[t]=Math.round(r[(o+t)*4]);i.push(e)}return i},readZ:e=>{let n=ve(),r=oe(),i=ce(),a=ie(`z`),o=new Float32Array(i*e);for(let r=0;r<e;r+=1)o.set(a.subarray(r*n*t*4,r*n*t*4+i),r*i);let s=ie(`tops`),c=new Float32Array(A*e);for(let n=0;n<e;n+=1){let e=n*r*t;for(let t=0;t<A;t+=1)c[n*A+t]=s[(e+t)*4]}return{z:o,tops:c}},takeOrders:()=>{let e=V(`orders`);return k.orders=void 0,e},orderRows:ge,probe:(n,r,i,a)=>{if(!E||O!==a)throw Error(`stretchGpu: 線ごとの入力が無い`);let o={count:A,wire:j,points:K,model:_,in:k.in,box:k.box,boxZ:k.boxZ};A=a,j=i,K=se(i),_=i.model,k.in=T(k.probeIn,C(a*2)),k.box=T(k.probeBox,oe()),k.boxZ=T(k.probeBoxZ,oe());try{let i=v(`copyInput`);q(i),e.uniform1i(i.loc(`uCount`),a*2),P(i,[[`uSrc`,E.texture]]),R([V(`in`)],a*2),F(1),de(0,a);let o=n.length;N=T(N,C(o));let s=new Float32Array(t*C(o)*4);n.forEach((e,t)=>{s[t*4]=e,s[t*4+1]=r[t]}),e.bindTexture(e.TEXTURE_2D,N.texture),e.texSubImage2D(e.TEXTURE_2D,0,0,0,t,C(o),e.RGBA,e.FLOAT,s),e.bindTexture(e.TEXTURE_2D,null);let c=o*K;k.probeOut=T(k.probeOut,C(c));let l=ue(`probe`);e.uniform1i(l.loc(`uCount`),c),P(l,[[`uIn`,V(`in`)],[`uBoxes`,V(`box`)],[`uBoxZ`,V(`boxZ`)],[`uProbe`,N.texture]]),R([V(`probeOut`)],c),F(4);let u=H(V(`probeOut`),0,C(c)),d=new Float32Array(c*3);for(let e=0;e<c;e+=1)for(let t=0;t<3;t+=1)d[e*3+t]=u[e*4+t];return d}finally{k.probeIn=k.in,k.probeBox=k.box,k.probeBoxZ=k.boxZ,k.in=o.in,k.box=o.box,k.boxZ=o.boxZ,A=o.count,j=o.wire,K=o.points,_=o.model}},end:()=>{for(let t of Object.keys(k)){if(t===`orders`)continue;let n=k[t];n&&e.deleteTexture(n.texture),k[t]=void 0}M&&=(e.deleteSync(M),null),ne()}}}var Va=1.5,Ha=.1,Ua=Math.SQRT1_2;function Wa(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:0}var Ga=5,Ka=4294967295,qa=1024,{mask:Ja,shift:Ya}=tt(qa),Xa=4,Za=1.5,Qa=e=>Number.isInteger(e)?`${e}.0`:String(e),$a=1.0001,eo=`
vec4 sewLineOf(int line) {
  int info = ${Ga} * line + 2;
  return texelFetch(uLines, ivec2(info & ${Ja}, info >> ${Ya}), 0);
}
// 線の表の 3 texel 目の w は潜りの印。縫うコマではその符号を保ち、絶対値に素材座標の番地 + 2 を置く。
vec3 sewArcOf(int line) {
  float ref = abs(sewLineOf(line).w);
  if (ref < 2.0) return vec3(0.0, 1.0, 0.0);
  int at = int(ref) - 2;
  return vec3(texelFetch(uLines, ivec2(at & ${Ja}, at >> ${Ya}), 0).xy, 1.0);
}
`,to=`
bool needleGateOfLine(int line, int k, vec3 c, float reach, out vec4 plane) {
  plane = vec4(0.0);
  if (!(reach > 0.0)) return false;
  int lt = ${Ga} * line + 2;
  vec4 info = texelFetch(uLines, ivec2(lt & ${Ja}, lt >> ${Ya}), 0);
  if (!(info.w > 0.5) || !(info.x > 0.0)) return false;
  int pt = lt + 1 + k;
  plane = texelFetch(uLines, ivec2(pt & ${Ja}, pt >> ${Ya}), 0);
  if (!(dot(plane.zw, plane.zw) > 0.5)) return false;
  vec2 rel = c.xy - plane.xy;
  float h = -dot(rel, plane.zw);
  return h < reach && h > -2.0 * reach && abs(rel.x * plane.w - rel.y * plane.z) < 2.0 * reach;
}

// 点の実効の半径 r からの門の届き(管・帯・ガラスで同じ)。
float needleReach(float r) {
  return r * ${Qa($a)};
}

// 世界の点が面の外(端の外の向き)へ出た量(> 0 なら針の点の外)。
float beyondFace(vec4 plane, vec3 world) {
  return dot(world.xy - plane.xy, plane.zw);
}
`,no=0,ro=1,io=2,ao=3,oo=4,so=5,co=7,lo=`
vec4 fetchPoint(int texel) {
  return texelFetch(uPoints, ivec2(texel & ${Ja}, texel >> ${Ya}), 0);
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
  int lt = ${Ga} * tuckLineOf(q) + 2;
  vec4 lineEnds = texelFetch(uLines, ivec2(lt & ${Ja}, lt >> ${Ya}), 0);
  float total = lineEnds.z - lineEnds.y >= 1.5 ? lineEnds.x : 0.0;
  float back = total - arc;
  return arc <= back ? vec3(arc, 1.0, total) : vec3(back, -1.0, total);
}

// P212・P239: 潜りの区間の長さ tuckSpan と量 tuckDrop(1 か所の GLSL。毛の値の GLSL と共有)。
${Cn}
// P212: 潜りの区間の接線の傾きの sin(|drop′| = r·p(1 − s)^(p−1)·6t(1 − t) / span)。frames.ts の tuckSine と同じ式。
float tuckSine(float d, float r, float len) {
  if (!(len > 0.0) || !(r > 0.0) || !(d < len)) return 0.0;
  float t = max(d, 0.0) / len;
  float slope = r * ${Qa(4)} * pow(1.0 - t * t * (3.0 - 2.0 * t), ${Qa(3)}) * 6.0 * t * (1.0 - t) / len;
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
      int lt = ${Ga} * tuckLineOf(q) + 2;
      if (texelFetch(uLines, ivec2(lt & ${Ja}, lt >> ${Ya}), 0).x > 0.0) mq = mq < 0.0 ? -1.0 : 1.0;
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
`,uo=(e=!1)=>`#version 300 es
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
// abs(uRemapP) は線の点の数。線の位置 j の線を並びの表(uOrderTex の行 uOrderRow0 から)で引く。
// 0 は index の頂点番号をそのまま使う。負なら縁の帯の三角形を FIRST 用に回す。
uniform sampler2D uOrderTex;
uniform int uOrderRow0;
uniform int uRemapP;
${e?`uniform bool uSewTable;
`:``}
out vec3 vNormal;
out vec3 vTangent;
out vec3 vWorld;
// P223(issue #434): 世界の高さ z を、三角形が覆う標本の内の点(centroid)で補間した値。画素の中心で補間する vWorld は、三角形が
// 画素の一部しか覆わないとき三角形の外へ外挿され、布の面より上の管の画素でも負になる(alpha-to-coverage は画素の全標本に効く)。
centroid out float vHeight;
out float vArc;
${e?`flat out float vArcScale;
`:``}\
// P87: 画素の中心の、管の軸からの画面の上の符号付きの距離(device px)と、管の画面の半径(device px)。
out float vAcrossPx;
out float vRadiusPx;
// P125: 影の帯の、光源の像の箱の半幅 w(device px。0 で今の硬い影)。
out float vBlurPx;
// P104: 縁の帯の、管の半径(世界の単位)と、帯の区間の軸の両端(世界)。flat の値は区間の後の点から渡す。
out float vRadiusWorld;
flat out vec3 vSegment0;
flat out vec3 vSegment1;
// P104: 帯の区間の両端の環の面の向き(点の接線)。区間の管は、この 2 つの面の間にある(管の三角形と同じ切り分け)。
flat out vec3 vSegmentTangent0;
flat out vec3 vSegmentTangent1;
// P104: 管・蓋の三角形の区間の 2 点の画面の画素の座標と、きつく曲がる印。管は区間の前の環、蓋は端の環から渡す。
flat out vec2 vAxis1;
flat out vec2 vAxis2;
// P106: 2 × 線の番号 + きつく曲がる印(点の texel 1 の w)。線の頭・尾の画面の位置は、FS が内の外の画素でだけ線の表から読む
// (頂点ごとに flat で出すと、細かい三角形の多い管で 1 frame の GPU の時間が増え、再生の頭でコマが落ちた)。
flat out int vLineCode;
flat out float vReach;
// P220(issue #429): 縁の帯の区間の、交点を線の内に限る面の印(1 頭の環の面・2 尾の環の面・4 頭の針の点の面・8 尾の針の点の面)と、
// 針の点の面(xy = 端の点、zw = 端の外へ向く単位の向き)。区間の後の点から渡す。
flat out int vEndBits;
flat out vec4 vEndFace0;
flat out vec4 vEndFace1;
// P220: 縁の帯の区間の、軸の上の位置 τ(世界)の画面の勾配(世界 / device px)を区間の始点・終点で測った値と、端の面の距離 s_k の
// τ あたりの変化 c_k(∇s_k = c_k·∇τ。印の無い面は 0)。頭の側の面(印 1・4)は始点、尾の側の面(印 2・8)は終点の勾配を使う。
flat out vec2 vAxisGrad0;
flat out vec2 vAxisGrad1;
flat out vec4 vEndScale;
// P220: 管の区間 (p, p + 1) の両端の中心のどちらかが針の点の面の門の内か(1 / 0。潜りの区間。区間の前の環から渡す)。
flat out int vTuckGate;

${lo}
// P289: strip の頂点の番号(点 = v / 2、側 = v % 2)。uRemapP が 0 以外なら id は三角形の列の番号。
int stripVertex(int id) {
  if (uRemapP == 0) return id;
  int tri = id / 3;
  int c = id - tri * 3;
  // P547: (t, t+1, t+2) を (t+2, t, t+1) へ回し、区間の後の点を先頭に置く。
  if (uRemapP < 0 && uMode == ${oo}) c = c == 0 ? 2 : c - 1;
  int points = abs(uRemapP);
  int per = 2 * points - 2;
  int j = tri / per;
  int local = tri - j * per + c;
  int line = int(texelFetch(uOrderTex, ivec2(j & ${Ja}, (j >> ${Ya}) + uOrderRow0), 0).r + 0.5);
  return 2 * (line * points + (local >> 1)) + (local & 1);
}

// P125・P234: 影の帯の式(光源の像の半幅・半影の箱の半幅・帯の半幅と曲がりの内側の抑え)。src/render/shadowBand.ts の
// SHADOW_BAND_GLSL をそのまま埋める(毛の影の VS と 1 か所の式)。
${ut}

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
${e?eo:``}${to}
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
${e?`  vArcScale = 1.0;
`:``}\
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
  if (uMode == ${ro}) {
    int k = gl_VertexID;
    vec2 corner = vec2((k == 0 || k == 2) ? -1.0 : 1.0, k < 2 ? -1.0 : 1.0);
    gl_Position = clipOf(vec3(uPlane.xy + corner * uPlane.z, 0.0));
    return;
  }
  if (uMode == ${io} || uMode == ${co}) {
    int sv = stripVertex(gl_VertexID);
    int p = sv >> 1;
${e?`    if (uSewTable) {
      vec4 sewLine = sewLineOf(tuckLineOf(p));
      if (!(sewLine.x > 0.0)) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        return;
      }
      p = min(p, int(sewLine.z));
    }
`:``}    float side = (sv & 1) == 0 ? 1.0 : -1.0;
    vec4 s = texelFetch(uShadowPoints, ivec2(p & ${Ja}, p >> ${Ya}), 0);
    float r = effectiveRadius(vec3(s.xy, 0.0));
    float shadowZ = fetchPoint(p * 3).z;
    // P125・P130: 帯の前後の点(線の端では自分。CPU の packShadow の法線と、集光の縁の均しと同じ選び)。
    float shadowMark = fetchPoint(p * 3 + 2).w;
    int shadowPrev = shadowMark < 0.0 ? p : p - 1;
    int shadowNext = shadowMark > 0.0 ? p : p + 1;
    vec2 shadowA = texelFetch(uShadowPoints, ivec2(shadowPrev & ${Ja}, shadowPrev >> ${Ya}), 0).xy;
    vec2 shadowC = texelFetch(uShadowPoints, ivec2(shadowNext & ${Ja}, shadowNext >> ${Ya}), 0).xy;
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
  if (uMode == ${so}) {
    // P87: 画面いっぱいの三角形(影の被覆の最大で、影の色を 1 度だけ混ぜる)。
    int k = gl_VertexID;
    gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
    return;
  }
  bool ribbon = uMode == ${oo};
  // 管・蓋は (点, 角) = (id / N, id % N)。P87 の縁の帯は (点, 側) = (id / 2, id % 2)(影と同じ index)。
  int sv = ribbon ? stripVertex(gl_VertexID) : gl_VertexID;
  int p = ribbon ? sv >> 1 : gl_VertexID / uSides;
  int j = ribbon ? sv & 1 : gl_VertexID - p * uSides;
${e?`  if (uSewTable) {
    vec4 sewLine = sewLineOf(tuckLineOf(p));
    if (!(sewLine.x > 0.0)) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    // 固定の index の尾を切った点へ寄せる。先端の後ろの三角形は退化する。
    p = min(p, int(sewLine.z));
  }
`:``}  vec4 c = fetchPoint(p * 3);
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
${e?`  vec3 sewArc = sewArcOf(tuckLineOf(p));
  vArc = sewArc.z > 0.5 ? sewArc.x + sewArc.y * c.w : arc;
  vArcScale = sewArc.y;`:`  vArc = arc;`}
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
      // P220(issue #429): 線の端の点の帯の 2 頂点を、軸の外向きに画面で ${Qa(Va)} px 延ばす(断片が生まれるのは画素の中心が
      // strip の内の画素だけなので、端の面が画素の中を通る画素にも断片を作る。延ばした分は FS の端の面の被覆が 0 にする)。
      // 交点の判定・端の面(vSegment・vEndFace)は延ばす前のまま。延ばす向きは軸の画面の写しの長さで割り、画面で一定の幅にする。
      vec2 alongScreen = screenOf(world + t / px) - screenOf(world);
      float alongPx = length(alongScreen);
      world += outward * (${Qa(Va)} / max(alongPx, ${Qa(Ha)})) * (t / px);
    }
    gl_Position = clipOf(world);
    vNormal = across;
    vWorld = world;
    vHeight = world.z;
    vRadiusWorld = r;
    // 帯の三角形は、どちらも区間の後の点から区間 (p − 1, p) の軸の両端と環の面の向きを渡す。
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
      // 差分の刻みも、測る点の 1 device px(その点の px)にする。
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
  // P104: 縁の帯が覆い切らない所の印(FS は、そこでは内の外も捨てずに不透明に描く)。描き手が index を回して、
  // 区間 (p, p + 1) の 2 枚の三角形がどちらも前の環 p の値で判定するよう揃える。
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
  vNormal = uMode == ${ao} ? outward * t : n;
  vWorld = world;
  vHeight = world.z;
}`,fo=`  float plyWave = 0.5 + 0.5 * sin(6.28318530718 * (vArc / max(uPly.y, 1e-6) + uPly.w * acrossN));
  float ply = 1.0 - uPly.x * uPly.z * plyWave;
  outColor = vec4(shadeThread(N, T, V, ply) * alpha, alpha);`,po={wave:0,notch:1,scallop:2},mo=`// P110: 溝の凹凸: (溝の深さ plyGain, 溝の形 0 なだらか・1 切れ込み・2 丸い膨らみ, 切れ込みの幅, 未使用)。
uniform vec4 uPlyNormal;
// P208: 継ぎ目からの位置 t ≤ x(1 周 = 1)のうち、周の中の区間 [start, start + width) に入る長さ(x について単調・連続)。
// 区間 [a, b] に入る長さは plyRun(b, …) − plyRun(a, …)。
float plyRun(float x, float start, float width) {
  return floor(x) * width + clamp(fract(x) - start, 0.0, width);
}
`,ho=`0.001`,go=`  float plyStep = 6.28318530718 * (fwidth(vArc) / max(uPly.y, 1e-6) + abs(uPly.w) * fwidth(vAcrossPx) / max(vRadiusPx, 1e-6));
`,_o=`2.0`,vo=e=>`  float plyPhase = 6.28318530718 * (vArc / max(uPly.y, 1e-6) + uPly.w * acrossN);
  vec3 sideUnit = sideLength > 1e-6 ? side / sideLength : vec3(0.0);
  vec3 aroundDir = sideUnit - dot(sideUnit, N) * N;
  float aroundLength = length(aroundDir);
  aroundDir = aroundLength > 1e-6 ? aroundDir / aroundLength : vec3(0.0);
  float cosAround = sqrt(max(0.0, 1.0 - acrossN * acrossN));
  vec3 phaseGrad = ${e?`vArcScale * (T / max(uPly.y, 1e-6))`:`T / max(uPly.y, 1e-6)`} + aroundDir * (uPly.w * cosAround / max(vRadiusWorld, 1e-6));
  float phaseGradLength = length(phaseGrad);
  vec3 grooveDir = phaseGradLength > 1e-9 ? phaseGrad / phaseGradLength : vec3(0.0);
  float plyAmp = uPly.x * uPly.z * uPlyNormal.x;
  if (uPlyNormal.y > 0.5 && uPlyNormal.y < 1.5) {
    // P208: 切れ込みの傾きは 3 値の階段(+s・−s・0)。画素が覆う位相の幅 [u0 − h, u0 + h] に占める各値の割合で陰影を重み平均する
    // (点で拾うと、引いて幅が切れ込みを越えたとき画素ごとに溝に当たるか外れるかで跳ぶ)。割合が 0 の値の陰影は求めない。
    float plyHalf = max(0.5 * uPlyNormal.z, 1e-6);
    float plyRise = 1.0 / (plyHalf * 6.28318530718);
    float plyWidth = min(plyHalf, 0.5);
    float plyHalfU = 0.5 * max(plyStep, ${ho}) / 6.28318530718;
    float plyU0 = fract(plyPhase / 6.28318530718 - 0.25);
    float plyA = plyU0 - plyHalfU;
    float plyB = plyU0 + plyHalfU;
    float plyUp = clamp((plyRun(plyB, 0.0, plyWidth) - plyRun(plyA, 0.0, plyWidth)) / (2.0 * plyHalfU), 0.0, 1.0);
    float plyDown = clamp((plyRun(plyB, 1.0 - plyWidth, plyWidth) - plyRun(plyA, 1.0 - plyWidth, plyWidth)) / (2.0 * plyHalfU), 0.0, 1.0 - plyUp);
    float plyFlat = 1.0 - plyUp - plyDown;
    float plyTilt = clamp(plyAmp * plyRise, -${_o}, ${_o});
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
  float plyTilt = clamp(plyAmp * plySlopeH, -${_o}, ${_o});
  N = normalize(N - plyTilt * grooveDir);
  outColor = vec4(shadeThread(N, T, V, 1.0) * alpha, alpha);`,yo=`uniform int uGlowEmit;
`,bo=`  if (uGlowEmit == 1) alpha = vHeight >= 0.0 ? 1.0 : 0.0;
`,xo=(e,t=!1,n=!1,r=!1,i=!1)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${t?`#define RIBBON_DEPTH 1`:``}
uniform int uMode;
${r?yo:``}uniform vec3 uLight;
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
${n?mo:``}uniform vec4 uEye;
uniform int uSides;
// P104・P106: 線ごとの 2 texel((頭, 頭の隣)・(尾, 尾の隣) の画面の位置。xy = 端、zw = 隣)。P212: 線ごとに 3 texel(3 つ目は VS の潜りの弧長)。
uniform sampler2D uLines;
uniform int uTexWidth;

in vec3 vNormal;
in vec3 vTangent;
in vec3 vWorld;
centroid in float vHeight;
in float vArc;
${i?`flat in float vArcScale;
`:``}\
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
${at}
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

${Qe}

void main() {
#ifdef RIBBON_DEPTH
  gl_FragDepth = gl_FragCoord.z;
#endif
${n?go:``}  if (uMode == ${ro}) {
    outColor = vec4(0.0);
    return;
  }
  // P106: 被覆(edgeCoverage)は、使う所(影の帯・縁の帯)でだけ求める(管・蓋は使わない)。uMode は uniform なので、
  // 分岐の中の dFdx も画素の組でそろう。
  if (uMode == ${io}) {
    float coverage = shadowCoverage();
    if (uShadowPiece.z > 0.5) coverage *= min(1.0, vBlurPx);
    // 影の暗さ × 被覆を alpha だけに出す(MAX で、画素ごとに被覆の最大を残す)。
    // P104: discard しない(被覆 0 は MAX で効かない。管・蓋と同じ program の深さの検査を後回しにしない)。
    outColor = vec4(0.0, 0.0, 0.0, uShadowColor.a * max(coverage, 0.0));
    return;
  }
  if (uMode == ${co}) {
    float coverage = shadowCoverage();
    // 布の色の上で、影の色を「濃さ × 被覆」の割合で混ぜた色。被覆が大きいほど影の色へ単調に寄るので、重なる帯を MIN(影が布より
    // 暗いとき)か MAX(明るいとき)で合わせると、画素ごとに被覆の最大の 1 度だけの混ぜになる(重なっても 2 度は暗くならない)。
    outColor = vec4(mix(uCloth, uShadowColor.rgb, uShadowColor.a * max(coverage, 0.0)), 1.0);
    return;
  }
  if (uMode == ${so}) {
    outColor = vec4(uShadowColor.rgb, uFillAlpha);
    return;
  }
  bool ribbon = uMode == ${oo};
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
    vec4 head = texelFetch(uLines, ivec2((${Ga} * line) & ${Ja}, (${Ga} * line) >> ${Ya}), 0);
    vec4 tail = texelFetch(uLines, ivec2((${Ga} * line + 1) & ${Ja}, (${Ga} * line + 1) >> ${Ya}), 0);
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
${r?bo:``}#endif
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
        (endBitsF & 1) != 0 ? -dot(axisNear - vSegment0, vSegmentTangent0) : ${Qa(-1e6)},
        (endBitsF & 2) != 0 ? dot(axisNear - vSegment1, vSegmentTangent1) : ${Qa(-1e6)},
        (endBitsF & 4) != 0 ? dot(axisNear.xy - vEndFace0.xy, vEndFace0.zw) : ${Qa(-1e6)},
        (endBitsF & 8) != 0 ? dot(axisNear.xy - vEndFace1.xy, vEndFace1.zw) : ${Qa(-1e6)}) / max(endLength, vec4(1e-9));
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
          (endBitsF & 1) != 0 ? -dot(surface - vSegment0, vSegmentTangent0) : ${Qa(-1e6)},
          (endBitsF & 2) != 0 ? dot(surface - vSegment1, vSegmentTangent1) : ${Qa(-1e6)},
          (endBitsF & 4) != 0 ? dot(surface.xy - vEndFace0.xy, vEndFace0.zw) : ${Qa(-1e6)},
          (endBitsF & 8) != 0 ? dot(surface.xy - vEndFace1.xy, vEndFace1.zw) : ${Qa(-1e6)}) / max(endLength, vec4(1e-9));
        if (any(greaterThanEqual(endPx, vec4(${Qa(Ua)})))) discard;
        if (any(greaterThan(endPx, vec4(${Qa(-Ua)})))) {
          vec2 acrossDir = length(acrossGrad) > 1e-6 ? normalize(acrossGrad) : vec2(1.0, 0.0);
          vec2 axisDir0 = axisGradLength0 > 1e-12 ? vAxisGrad0 / axisGradLength0 : vec2(1.0, 0.0);
          vec2 axisDir1 = axisGradLength1 > 1e-12 ? vAxisGrad1 / axisGradLength1 : vec2(1.0, 0.0);
          vec4 dirSign = sign(vEndScale);
          float nearFace = ${Qa(-Ua)};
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
${n?vo(i):fo}
}`,So=`vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  float diffuse = max(0.0, dot(N, uLight));
  float brightness = uShading.x + uShading.y * diffuse;
  return uColor * brightness * ply;
}`,Co=uo(),wo=uo(!0),To=xo(So),Eo=`#version 300 es
precision highp float;
out vec4 outColor;
void main() {
  outColor = vec4(0.0);
}`,Do=xo(So,!0),Oo={x:-Math.SQRT1_2,y:-Math.SQRT1_2},ko=new Map;function Ao(e){return{material:St(e),uniforms:xt(e)}}function jo(e){let t=ko.get(e);if(t)return t;let n,r=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(r)n=[Number.parseInt(r[1],16)/255,Number.parseInt(r[2],16)/255,Number.parseInt(r[3],16)/255,1];else{let t=/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*(\d*\.?\d+)\s*)?\)$/i.exec(e);if(t)n=[Number(t[1])/255,Number(t[2])/255,Number(t[3])/255,t[4]===void 0?1:Number(t[4])];else if(typeof document<`u`){let t=document.createElement(`canvas`).getContext(`2d`);if(t){t.fillStyle=`#000000`,t.fillStyle=e;let r=String(t.fillStyle);r!==e&&(n=jo(r))}}}let i=n??[0,0,0,1];return ko.set(e,i),i}function Mo(e,t,n,r){let i=pt(e,t,n);if(!i)throw Error(`Unable to create a WebGL shader`);if(!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=Ze(e,i,r);throw Ie(e,i),Error(`mesh shader: ${t??``}`)}return i}function No(e,t,n,r=Co,i=`mesh`){Me(e,`shader`,i);let a=e.createProgram();if(!a)throw Error(`Unable to create a WebGL program`);let o=[];try{if(o.push(Mo(e,e.VERTEX_SHADER,r,i)),e.attachShader(a,o[0]),o.push(Mo(e,e.FRAGMENT_SHADER,t,i)),e.attachShader(a,o[1]),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error(`mesh program: ${He(e,a,i)??``}`);n?.push(...o.filter(e=>!De(e)))}catch(t){for(let t of o)Ie(e,t);throw e.deleteProgram(a),t}return a}function Po(e,t,n,r=Co){let i=[],a=[];try{for(let[o,s]of t.entries())i.push(No(e,s,a,r,`${n}/${o+1}`));return i}catch{for(let t of a)e.deleteShader(t);for(let t of i)e.deleteProgram(t);return null}}function Fo(e,t,n,r=Co){return ze(e,r,t,t=>e.linkProgram(t),n)}function Io(e,t,n,r,i){let a,o,s=``,c=()=>a===void 0&&o!==void 0,l=()=>{if(a!==void 0)return a;if(!Oe(e))return a=i(),a;o??=n.map(([n,r],i)=>ft(e,{start:()=>Fo(e,n,`${t}/${i+1}`,r),adopt:e=>e,sync:()=>null,failed:e=>{s||=e}}));let c=o.map(e=>e.poll());if(!c.some(e=>e===void 0)){if(c.some(e=>e===null)){for(let t of c)t&&e.deleteProgram(t);return a=null,a}return a=r(c),a}};return{poll:l,pending:c,settle:()=>(c()&&l(),!c()),error:()=>s}}var Lo={points:`uPoints`,shadowPoints:`uShadowPoints`,lines:`uLines`,texWidth:`uTexWidth`,sides:`uSides`,mode:`uMode`,viewProj:`uViewProj`,pixelScale:`uPixelScale`,radius:`uRadius`,widen:`uWiden`,minRadius:`uMinRadius`,plane:`uPlane`,light:`uLight`,color:`uColor`,shading:`uShading`,shadowColor:`uShadowColor`,fillAlpha:`uFillAlpha`,ply:`uPly`,eye:`uEye`,fringe:`uFringe`,viewport:`uViewport`,ribbonPass:`uRibbonPass`,cloth:`uCloth`,penumbra:`uPenumbra`,tuck:`uTuck`,shadowSplit:`uShadowSplit`,shadowPiece:`uShadowPiece`,orderTex:`uOrderTex`,orderRow0:`uOrderRow0`,remapP:`uRemapP`};function Ro(e,t){let n={};for(let r of Object.keys(Lo))n[r]=e.getUniformLocation(t,Lo[r]);return{program:t,u:n}}function zo(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function Bo(e){let t=new Uint32Array(e.length+1);for(let n=0;n<e.length;n+=1)t[n+1]=t[n]+e[n].center.length;let n=t[e.length],r=new Float64Array(n*3),i=new Float64Array(n*2),a=new Float64Array(n*2),o=new Float64Array(n);return e.forEach((e,n)=>{e.center.forEach((s,c)=>{let l=t[n]+c;r[l*3]=s.x,r[l*3+1]=s.y,r[l*3+2]=s.z,i[l*2]=e.shadow[c].x,i[l*2+1]=e.shadow[c].y,a[l*2]=e.normal[c].x,a[l*2+1]=e.normal[c].y,o[l]=e.lightSide[c]})}),{count:e.length,start:t,center:r,shadow:i,normal:a,lightSide:o}}function Vo(e,t,n,r,i,a){let o=e.fov>0?e.eye/e.near:1;return Ii(Math.max(n/2*t*o*r+i,a))}var Ho=new Float64Array;function Uo(e,t,n){let r=e.center;Ho.length<e.count&&(Ho=new Float64Array(e.count));for(let i=0;i<e.count;i+=1){let a=e.start[i],o=e.start[i+1],s=0;for(let e=a;e<o;e+=1)s+=t[2]*r[e*3]+t[6]*r[e*3+1]+t[10]*r[e*3+2];Ho[i]=o>a?s/(o-a):0,n[i]=i}let i=(t,n)=>{let i=e.start[t],a=e.start[t+1]-1;return n<3?r[i*3+n]:n<6?r[a*3+n-3]:a-i};n.subarray(0,e.count).sort((t,n)=>{let r=e.start[t]===e.start[t+1],a=e.start[n]===e.start[n+1];if(r||a)return Number(r)-Number(a)||t-n;let o=Ho[t]-Ho[n];if(o!==0)return o;for(let e=0;e<7;e+=1){let r=i(t,e)-i(n,e);if(r!==0)return r}return 0})}var Wo=new Float64Array,Go=new Float64Array,Ko=new Float64Array,qo=new Uint8Array,Jo=new Uint8Array,Yo=new Float64Array(16);function Xo(e,t,n,r,i,a,o,s,c){let l=n-e,u=r-t,d=i-n,f=a-r,p=Math.sqrt(l*l+u*u),m=Math.sqrt(d*d+f*f);if(s||c)return(s?m:p)<.5;if(p<.5||m<.5)return!0;let h=Math.abs(l*f-u*d)/(p*m);return(l*d+u*f)/(p*m)<0||o*h>.5*Math.min(p,m)}function Zo(e,t,n,r,i,a){let o=e.start[e.count]??0;Go.length<o&&(Wo=new Float64Array(o*2),Go=new Float64Array(o),Ko=new Float64Array(o),qo=new Uint8Array(o),Jo=new Uint8Array(o));let s=r.view,c=r.proj,l=Yo;for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=c[r*4+t]*s[e*4+r];l[e*4+t]=n}let u=l[0],d=l[1],f=l[3],p=l[4],m=l[5],h=l[7],g=l[8],_=l[9],v=l[11],y=l[12],b=l[13],x=l[15],S=i.pixelScale,C=i.radius,w=i.widen,T=i.minRadius,E=i.fringe,D=.5*i.viewportW,O=.5*i.viewportH,k=Wo,A=Go,j=i.tuck!==void 0&&i.tuck>0?i.tuck:0;for(let n=0,r=0;n<o;n+=1,r+=12){let i=t[r],o=t[r+1],s=t[r+2],c=f*i+h*o+v*s+x,l=S/(c>1e-6?c:1e-6),M=l>0?Math.max(C*l+w,T)/l:C,N=t[r+11],P=t[r+4],F=t[r+5],I=t[r+6];if(j>0){let n=t[r+7],i=t[r+3],a=e.start[n+1],o=a-e.start[n]>=3?t[(a-1)*12+3]:0,c=o-i,l=i<=c?i:c,u=i<=c?1:-1,d=xn(M,j,o),f=Sn(l,M,d);if(f>0){s-=f;let e=Dn(P,F,I,wn(l,M,d),u);P=e[0],F=e[1],I=e[2],N!==0&&(N=N<0?-1:1)}else N!==0&&t[(a-1)*12+3]>0&&(N=N<0?-1:1)}if(N!==0){let e=(N<0?1-Math.abs(N):Math.abs(N)-1)*M;i+=e*P,o+=e*F,s+=e*I}a&&(a[n*4]=i,a[n*4+1]=o,a[n*4+2]=s,a[n*4+3]=M);let L=f*i+h*o+v*s+x,R=L>1e-6?L:1e-6;k[n*2]=((u*i+p*o+g*s+y)/R+1)*D,k[n*2+1]=((d*i+m*o+_*s+b)/R+1)*O,A[n]=S/R*M+E}let M=Ko,N=qo,P=Jo;for(let r=0;r<e.count;r+=1){let i=e.start[r],a=e.start[r+1],o=a-i>=2;for(let e=i;e<a;e+=1){let t=e===i,n=e===a-1,r=t?e:e-1,s=n?e:e+1;N[e]=o&&Xo(k[r*2],k[r*2+1],k[e*2],k[e*2+1],k[s*2],k[s*2+1],A[e],t,n)?1:0,M[e]=t?0:M[e-1]+Math.hypot(k[e*2]-k[r*2],k[e*2+1]-k[r*2+1])}let s=-1/0;for(let e=i;e<a;e+=1)N[e]&&(s=Math.max(s,M[e]+A[e])),P[e]=+(M[e]<=s);let c=1/0;for(let e=a-1;e>=i;--e){let n=e===a-1?e:e+1;N[n]&&(c=Math.min(c,M[n]-A[n]));let i=P[e]===1||M[n]>=c;t[e*12+7]=2*r+ +!!i}let l=r*4*Ga;if(o){n[l]=k[i*2],n[l+1]=k[i*2+1],n[l+2]=k[(i+1)*2],n[l+3]=k[(i+1)*2+1],n[l+4]=k[(a-1)*2],n[l+5]=k[(a-1)*2+1],n[l+6]=k[(a-2)*2],n[l+7]=k[(a-2)*2+1],n[l+8]=t[(a-1)*12+3],n[l+9]=i,n[l+10]=a-1,n[l+11]=+(j>0);for(let e=0;e<2;e+=1){let r=e===0?i:a-1,o=e===0?i+1:a-2,s=t[r*12],c=t[r*12+1],u=s-t[o*12],d=c-t[o*12+1],f=Math.hypot(u,d),p=l+12+4*e;j>0&&f>0?(n[p]=s,n[p+1]=c,n[p+2]=u/f,n[p+3]=d/f):n.fill(0,p,p+4)}}else n.fill(0,l,l+20)}}function Qo(e,t){let n=typeof t==`number`&&Number.isFinite(t)&&t>0?t/2:0;if(n===0)return new Float32Array;let r=Math.max(8,Math.min(64,Math.ceil(Math.PI/Math.acos(Math.max(-1,1-.05/n))))),i=[],a=[];for(let e=0;e<=r;e+=1)a.push(Math.cos(2*Math.PI*e/r),Math.sin(2*Math.PI*e/r));for(let t of e){let e=t.points,o=Math.floor(e.length/2);for(let t=0;t<o;t+=1){let o=e[2*t],s=e[2*t+1];if(Number.isFinite(o)&&Number.isFinite(s))for(let e=0;e<r;e+=1)i.push(o,s,o+n*a[2*e],s+n*a[2*e+1],o+n*a[2*e+2],s+n*a[2*e+3])}let s=t.closed&&o>2?o:o-1;for(let t=0;t<s;t+=1){let r=(t+1)%o,a=e[2*t],s=e[2*t+1],c=e[2*r],l=e[2*r+1],u=Math.hypot(c-a,l-s);if(!(u>0)||!Number.isFinite(u))continue;let d=-(l-s)/u*n,f=(c-a)/u*n;i.push(a+d,s+f,c+d,l+f,c-d,l-f,a+d,s+f,c-d,l-f,a-d,s-f)}}return Float32Array.from(i)}var $o=[`KHR_parallel_shader_compile`,`EXT_color_buffer_float`,`EXT_color_buffer_half_float`,`EXT_depth_clamp`];function es(e){return e.getContext(`webgl2`,{antialias:!0,depth:!0,stencil:!0,preserveDrawingBuffer:!0})}function ts(e,t,n=es(e),r){if(!n||r&&n.isContextLost?.())throw Error(`WebGL2 context is unavailable`);let i=rn(n),o=i?n.TRIANGLES:n.TRIANGLE_STRIP,s=()=>r?.aborted===!0||n.isContextLost?.()===!0,c=(e,t)=>{r?e.call(globalThis,()=>{Ke(()=>c(e,t))||t()}):e.call(globalThis,t)},u=Z(n,_t.points),d=Z(n,_t.shadow),f=Z(n,_t.lines),p=Z(n,_t.transmitWindow),m=Z(n,_t.transmitAbsorb),h=Z(n,_t.transmitReflect),g=t.nonBlockingPrograms===!0;if(g?(Ae(n),Le(n,r)):mt(n),g)for(let e of $o)n.getExtension(e);let _=[],v=e=>{let t=!1;return _.push({pending:()=>t&&e.pending(),settle:()=>!t||e.settle()}),{want:()=>{t=!0}}},y=!g,x=!1,S=(e,t)=>{if(e?.hairTarget){if(!y)x=!0;else return e.hairTarget(t)}},C=null,w=t.warmClock??(()=>performance.now()),T=-1/0,E=()=>t.drawRequested?.()!==!0&&t.inputPending?.()!==!0?!1:(T=w(),!0),D,O=!1,k,A=!1,j=!g,M=()=>y||j,N=(e,t,r,i)=>{let a=Io(n,e,t,r,i),o=v(a);return{...a,poll:()=>(o.want(),a.poll()),warm:()=>a.poll()}},P=N(`mesh/core`,[[To],[Do],[Eo]],e=>e.map(e=>Ro(n,e)),()=>[Ro(n,No(n,To,void 0,Co,`mesh/core/1`)),Ro(n,No(n,Do,void 0,Co,`mesh/core/2`)),Ro(n,No(n,Eo,void 0,Co,`mesh/core/3`))]),F,I,L,R=!1,z=()=>{if(R)return!0;let e=P.poll();if(e===void 0)return!1;if(e===null)throw Error(`mesh ${P.error()}`);return[F,I,L]=e,R=!0,!0};g||z();let ee,B=`#version 300 es
precision highp float;
uniform vec4 uColor;
out vec4 outColor;
void main() {
  outColor = vec4(uColor.rgb * uColor.a, uColor.a);
}`,te=`#version 300 es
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
}`,V=N(`mesh/print`,[[B,te]],e=>e[0],()=>No(n,B,void 0,te,`mesh/print/1`)),H=()=>{if(ee)return ee;let e=V.poll();if(e===void 0)return;if(e===null)throw Error(`mesh ${V.error()}`);let t=n.createVertexArray(),r=n.createBuffer();if(!t||!r)throw Error(`Unable to create print buffers`);return n.bindVertexArray(t),n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.bindVertexArray(null),ee={program:e,vao:t,buffer:r,viewProj:n.getUniformLocation(e,`uViewProj`),offset:n.getUniformLocation(e,`uOffset`),clampZ:n.getUniformLocation(e,`uClampZ`),depthClamp:(()=>{let e=n.getExtension(`EXT_depth_clamp`);return typeof e?.DEPTH_CLAMP_EXT==`number`?e.DEPTH_CLAMP_EXT:void 0})(),cover:n.getUniformLocation(e,`uCover`),color:n.getUniformLocation(e,`uColor`)},ee};n.STATIC_DRAW,n.ARRAY_BUFFER,n.FLOAT,n.FRAMEBUFFER,n.DEPTH_TEST,n.CULL_FACE,n.SAMPLE_ALPHA_TO_COVERAGE,n.TRIANGLE_FAN,n.TRIANGLES,n.STENCIL_TEST,n.ALWAYS,n.NOTEQUAL,n.EQUAL,n.KEEP,n.REPLACE,n.INVERT,n.STENCIL_BUFFER_BIT,n.BLEND,n.FUNC_ADD,n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE_MINUS_DST_ALPHA,n.DST_ALPHA,n.ZERO;let U,W=[],ne,re,ie={first:0,count:0},G=new Float32Array(16),ae=(e,t)=>{for(let n=0;n<4;n+=1)for(let r=0;r<4;r+=1){let i=0;for(let t=0;t<4;t+=1)i+=e.proj[t*4+r]*e.view[n*4+t];t[n*4+r]=i}return t},oe=(e,t,r,i=!1,a)=>{let o=e.print;if(!o)return;let s=H();if(!s)return;if(Be(`print`),U!==o.contours||ne!==o.lines||!Object.is(re,o.width)){U=o.contours,ne=o.lines,re=o.width;let e=0;W=[];for(let t of o.contours){let n=Math.floor(t.points.length/2);n<3||(W.push({first:e/2,count:n}),e+=n*2)}let t=o.lines?Qo(o.lines,o.width):new Float32Array;ie={first:e/2,count:t.length/2};let r=new Float32Array(e+t.length),i=0;for(let e of o.contours){let t=Math.floor(e.points.length/2);if(!(t<3))for(let n=0;n<t*2;n+=1)r[i++]=e.points[n]}r.set(t,i),n.bindBuffer(n.ARRAY_BUFFER,s.buffer),n.bufferData(n.ARRAY_BUFFER,r,n.STATIC_DRAW)}let c=Number.isFinite(o.opacity)?Math.min(1,Math.max(0,o.opacity)):0,l=jo(o.color);n.bindFramebuffer(n.FRAMEBUFFER,a??null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.disable(n.DEPTH_TEST),n.depthMask(!1),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.useProgram(s.program),n.bindVertexArray(s.vao),n.uniformMatrix4fv(s.viewProj,!1,t),n.uniform2f(s.offset,zo(o.offsetX,0),zo(o.offsetY,0)),n.enable(n.STENCIL_TEST),n.stencilMask(1),n.stencilFunc(n.ALWAYS,0,1),n.stencilOp(n.KEEP,n.KEEP,n.INVERT),n.colorMask(!1,!1,!1,!1),n.uniform1i(s.cover,0),n.uniform1i(s.clampZ,+(s.depthClamp===void 0)),s.depthClamp!==void 0&&n.enable(s.depthClamp);for(let e of W)X||n.drawArrays(n.TRIANGLE_FAN,e.first,e.count);if(ie.count>0&&(n.stencilFunc(n.ALWAYS,1,1),n.stencilOp(n.KEEP,n.KEEP,n.REPLACE),X||n.drawArrays(n.TRIANGLES,ie.first,ie.count)),s.depthClamp!==void 0&&n.disable(s.depthClamp),n.colorMask(!0,!0,!0,!0),n.stencilMask(0),n.stencilFunc(n.NOTEQUAL,0,1),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.uniform1i(s.cover,1),n.uniform4f(s.color,l[0],l[1],l[2],c),n.enable(n.BLEND),n.blendEquation(n.FUNC_ADD),i)c>=1?(n.blendFuncSeparate(n.ONE,n.ZERO,n.ZERO,n.ONE),X||n.drawArrays(n.TRIANGLES,0,3),r?.(c,s)):r?.(c,s)||(n.uniform4f(s.color,l[0],l[1],l[2],c),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),X||n.drawArrays(n.TRIANGLES,0,3));else{n.blendFuncSeparate(n.ONE_MINUS_DST_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),X||n.drawArrays(n.TRIANGLES,0,3);let t=1-gt(e).kappaDark;n.uniform4f(s.color,l[0]*t,l[1]*t,l[2]*t,c),n.blendFuncSeparate(n.DST_ALPHA,n.ONE,n.ZERO,n.ONE),X||n.drawArrays(n.TRIANGLES,0,3)}n.stencilMask(255),n.disable(n.STENCIL_TEST),n.disable(n.BLEND),n.colorMask(!1,!1,!1,!0),n.uniform4f(s.color,0,0,0,jo(e.background)[3]),X||n.drawArrays(n.TRIANGLES,0,3),n.colorMask(!0,!0,!0,!0),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.depthMask(!0),n.enable(n.DEPTH_TEST),n.bindVertexArray(qe),Ve(`print`)},se=!1,ce=new Map,le=e=>{if(e===void 0)return;let t=ce.get(e);if(t)return t;let r=l(e)?.mesh?.light;if(!r)return;let i=[xo(r.glsl,!1,!1,r.emit===!0),xo(r.glsl,!0)],a={name:e,light:r,set:N(`mesh/light/${e}`,i.map(e=>[e]),e=>e,()=>Po(n,i,`mesh/light/${e}`)),failed:!1};return ce.set(e,a),a};for(let e of b)le(e);let q=e=>{let t=It;return t?t.opaqueUnavailable(e):!1},ue=(e,t,r)=>({...Ro(n,t),lit:e.light.uniforms.map(e=>n.getUniformLocation(t,e)),...r&&e.light.emit?{glowEmit:n.getUniformLocation(t,`uGlowEmit`)}:{}}),de=e=>{if(e.tube||e.failed)return e.tube;let t=e.set.poll();if(t!==void 0){if(!t)e.failed=!0;else return e.tube=ue(e,t[0],!0),e.ribbon=ue(e,t[1],!1),e.tube}},fe=new Map,pe=new Map,me=e=>{let t=pe.get(e);if(!t){let r=le(e)?.light,i=r?.glsl??So,a=[xo(i,!1,!0,r?.emit===!0),xo(i,!0,!0)];t=N(`mesh/plyNormal/${e}`,a.map(e=>[e]),e=>e,()=>Po(n,a,`mesh/plyNormal/${e}`)),pe.set(e,t)}return t},he=e=>{let t=fe.get(e);if(t!==void 0)return t;let r=me(e).poll();if(r===void 0)return null;let i=le(e)?.light,a=r?r.map((e,t)=>({...Ro(n,e),lit:i?i.uniforms.map(t=>n.getUniformLocation(e,t)):void 0,glowEmit:i?.emit&&t===0?n.getUniformLocation(e,`uGlowEmit`):void 0,plyNormal:n.getUniformLocation(e,`uPlyNormal`)})):null;return fe.set(e,a),a},J=new Map,ge=(e,t,r=!1)=>{let i=`${e?.name??`standard`}/${t}`,a=J.get(i);if(!a){let r=e?.light.glsl??So,o=[xo(r,!1,t,e?.light.emit===!0,!0),xo(r,!0,t,!1,!0)],s=r=>r.map((r,i)=>({...e?ue(e,r,i===0):Ro(n,r),sewTable:n.getUniformLocation(r,`uSewTable`),...t?{plyNormal:n.getUniformLocation(r,`uPlyNormal`)}:{}}));a=N(`mesh/sewn/${i}`,o.map(e=>[e,wo]),s,()=>{let e=Po(n,o,`mesh/sewn/${i}`,wo);return e?s(e):null}),J.set(i,a)}return r?a.warm():a.poll()},_e=t.reverseSegments===!0,ve=t.causticZero===!0,be=t.causticExact===!0,xe={gl:n,get vao(){return qe},tubeMode:no,capMode:ao,clothMode:ro,shadowMode:io,get edgeScreen(){return Wo},get edgeReach(){return Go},edgeFringe:Za,needleGateGlsl:to,sewArcGlsl:eo,plyMaxTilt:_o,plyProfileCode:e=>po[e]??po.wave,get reverseSegments(){return _e},get causticZero(){return ve},get causticExact(){return be},segmentExact:t.segmentExact===!0,inputActive:()=>t.inputSign?.()===!0,lastStep:e=>Jn(e),colorChannels:jo,drawStrips:()=>Qn(),drawReverseStrip:()=>{$n(),X||n.drawElements(o,bt,n.UNSIGNED_INT,0),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ye)},drawHairAtTubeDepth:(e,t)=>cr(e,t),drawHairShadowAfterCompose:e=>sr(e),vertexShader:Co,texels:{width:qa,mask:Ja,shift:Ya,perLine:Ga},passOf:e=>Ro(n,e),useWithUniforms:e=>Zn(e),clothStage:()=>or(),isBandFrame:()=>se,unit:{index:[_t.transmitWindow,_t.transmitAbsorb,_t.transmitReflect],texture:[p,m,h]},lazySet:(e,t,n)=>N(`mesh/material`,e,t,n),wantedWaiter:v,framebufferCheck:()=>an(n),createProgram:(e,t,r)=>No(n,e,t,r),passBegin:e=>Be(e),passEnd:e=>Ve(e),skipping:()=>X},Se=new Map,Ce=e=>{if(e===void 0)return;let t=Se.get(e);if(t)return t;let n=(l(e)?.mesh)?.stages?.(xe);return n&&Se.set(e,n),n},we=t.passProbe,Te=t.hairSeam===!0,Ee=t.hairPath,De=t.hairProbe,ke=t.shadowLowRes!==!1,je=t.workExact===!0,Ne=new Float64Array,Pe,Y,Fe,Ie=t.hairShadowLayer,Re=t.hairPrecompute,ze=!1,X=!1,Be=e=>{we&&(X=we.begin(e)===!1&&e!==`prepare`)},Ve=e=>{we&&(X=!1,we.end(e))},He,Ue,We=(e,t)=>{if(!e||He)return t();He=e,Ue=e.enter(`draw`);try{return t()}finally{Ue?.(),Ue=void 0,He=void 0}},Ge=(e,t)=>{let n=He;if(!n)return t();Ue?.(),Ue=void 0;try{return n.measure(e,t)}finally{Ue=n.enter(`draw`)}},qe=n.createVertexArray(),Ye=n.createBuffer(),Ze=n.createTexture(),Qe=n.createTexture(),et=n.createTexture();if(!qe||!Ye||!Ze||!Qe||!et)throw Error(`Unable to create WebGL mesh buffers`);n.bindVertexArray(qe),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ye),n.bindVertexArray(null);for(let e of[Ze,Qe,et])n.bindTexture(n.TEXTURE_2D,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);n.bindTexture(n.TEXTURE_2D,null);let tt,nt=new Float32Array,rt=0,at=new Float32Array,ot=0,st=new Float32Array,ct=0,ut,ft=0,pt=0,ht=0,yt=0,bt=0,xt=new Int32Array,Ct=new Int32Array,wt=0,Tt=new Uint32Array,Et=0,Dt=null,Ot=-1,jt=e=>{let t=0;for(let n=0;n<e.count;n+=1){let r=e.start[n+1]-e.start[n];r>=2&&(t+=i?6*(r-1):+(t>0)+2*r)}return t},Mt=(e,t,n,r)=>{let a=r;for(let o=0;o<e.count;o+=1){let s=t[o],c=e.start[s],l=e.start[s+1];if(!(l-c<2)){if(i)for(let e=2*c;e<2*(l-1);e+=2)n[a++]=e+2,n[a++]=e,n[a++]=e+1,n[a++]=e+3,n[a++]=e+2,n[a++]=e+1;else{a>r&&(n[a++]=Ka);for(let e=2*c;e<2*l;e+=1)n[a++]=e}}}},Nt=(e,t)=>{Uo(e,t,Ct);let r=!1;for(let t=0;t<e.count;t+=1)if(Ct[t]!==xt[t]){r=!0;break}r&&(xt.set(Ct.subarray(0,e.count)),Mt(e,xt,Tt,0),n.bindVertexArray(qe),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ye),n.bufferSubData(n.ELEMENT_ARRAY_BUFFER,wt*Uint32Array.BYTES_PER_ELEMENT,Tt),n.bindVertexArray(null),Et+=1)},Pt,Ft,It,Lt={ambient:0,diffuse:0,specular:0,ply:0,plyPitch:0,plyContrast:0,plySlope:0},zt=new Float32Array(16),Bt,Ut=t=>{let r=t.scale??1,i=Math.max(1,Math.round(t.cssW*r*t.dpr)),a=Math.max(1,Math.round(t.cssH*r*t.dpr)),o=t.cssW*r,s=t.cssH*r,c=t.dpr*r;tt&&tt.bitmapW===i&&tt.bitmapH===a&&tt.cssW===o&&tt.cssH===s&&tt.transform===c&&e.width===i&&e.height===a||(Bt=void 0,e.width=i,e.height=a,e.style.width=`${o}px`,e.style.height=`${s}px`,n.scissor(0,0,i,a),tt={bitmapW:i,bitmapH:a,cssW:o,cssH:s,transform:c})},Wt=e=>{e.reverseSegments!==void 0&&(_e=e.reverseSegments===!0),e.causticZero!==void 0&&(ve=e.causticZero===!0),e.causticExact!==void 0&&(be=e.causticExact===!0),e.passProbe!==void 0&&(we=e.passProbe),e.hairSeam!==void 0&&(Te=e.hairSeam===!0),e.hairPath!==void 0&&(Ee=e.hairPath),e.hairProbe!==void 0&&(De=e.hairProbe),e.hairShadowLayer!==void 0&&(Ie=e.hairShadowLayer),e.hairPrecompute!==void 0&&(Re=e.hairPrecompute),e.shadowLowRes!==void 0&&(ke=e.shadowLowRes!==!1),e.workExact!==void 0&&(je=e.workExact===!0),Ut(e)},Gt=(e,t,n,r)=>{let i=n.count;if(!e||t!==r||e.length!==i+1)return!1;for(let t=0;t<=i;t+=1)if(e[t]!==n.start[t])return!1;return!0},Kt=(e,t)=>{if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0},qt=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],Jt,Yt=()=>{if(!Jt){let e=n.createBuffer();if(!e)throw Error(`Unable to create WebGL mesh buffers`);Jt={buffer:e,start:void 0,sides:0,tubeCount:0,capCount:0,shadowCount:0,ribbonCount:0,lineOrder:new Int32Array,nextOrder:new Int32Array,stripBase:0,stripIndex:new Uint32Array}}let e=Jt,t={buffer:e.buffer,start:e.start,sides:e.sides,tubeCount:e.tubeCount,capCount:e.capCount,shadowCount:e.shadowCount,ribbonCount:e.ribbonCount,lineOrder:e.lineOrder,nextOrder:e.nextOrder,stripBase:e.stripBase,stripIndex:e.stripIndex};Jt={buffer:Ye,start:ut,sides:ft,tubeCount:pt,capCount:ht,shadowCount:yt,ribbonCount:bt,lineOrder:xt,nextOrder:Ct,stripBase:wt,stripIndex:Tt},Ye=t.buffer,ut=t.start,ft=t.sides,pt=t.tubeCount,ht=t.capCount,yt=t.shadowCount,bt=t.ribbonCount,xt=t.lineOrder,Ct=t.nextOrder,wt=t.stripBase,Tt=t.stripIndex,Et+=1,Ft=void 0,n.bindVertexArray(qe),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ye),n.bindVertexArray(null)},Xt,Zt=0,Qt=(e,t,n)=>{for(let e=0;e<16;e+=1)qt[e]=n[e];Gt(ut,ft,e,t)||(Jt&&Gt(Jt.start,Jt.sides,e,t)?Yt():(Xt&&ut&&ft===Zt&&Kt(ut,Xt)&&Yt(),tn(e,t,n)))},en=(e,t,n)=>{let r=Xt!==void 0&&ut!==void 0&&ft===Zt&&Kt(ut,Xt);Xt=e.start.slice(0,e.count+1),Zt=t,Gt(ut,ft,e,t)||Jt&&Gt(Jt.start,Jt.sides,e,t)||(r?(tn(e,t,n),Bt&&(Bt.geometryValid=!1)):(Yt(),tn(e,t,n),Yt()))},tn=(e,t,r)=>{let a=e.count;Ft=void 0;let o=Fi(e.start,a,t);pt=o.tubeCount,ht=o.capCount,yt=o.shadowCount,bt=jt(e);let s=new Uint32Array(o.index.length+bt);s.set(o.index);for(let e=0;e<o.tubeCount;e+=3){let n=Math.floor(s[e]/t),r=Math.floor(s[e+1]/t),a=Math.floor(s[e+2]/t),o=Math.min(n,r,a),c=((a===o?2:n===o?0:1)+ +!i)%3;if(c===0)continue;let[l,u,d]=[s[e],s[e+1],s[e+2]];c===1?(s[e]=u,s[e+1]=d,s[e+2]=l):(s[e]=d,s[e+1]=l,s[e+2]=u)}xt.length<a&&(xt=new Int32Array(a),Ct=new Int32Array(a)),Uo(e,r,xt),wt=o.index.length,Mt(e,xt,s,wt),Tt=new Uint32Array(bt),Tt.set(s.subarray(wt)),Et+=1,n.bindVertexArray(qe),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ye),n.bufferData(n.ELEMENT_ARRAY_BUFFER,s,n.STATIC_DRAW),n.bindVertexArray(null),ut=e.start.slice(0,a+1),ft=t},nn=(e,t)=>{let n=e.shadow;for(let r=0;r<e.count;r+=1){let i=e.start[r],a=e.start[r+1];for(let e=i;e<a;e+=1){let r=e>i?e-1:e,o=e+1<a?e+1:e,s=n[o*2]-n[r*2],c=n[o*2+1]-n[r*2+1],l=Math.hypot(s,c),u=e*Xa;t[u]=n[e*2],t[u+1]=n[e*2+1],t[u+2]=l>0?-c/l:0,t[u+3]=l>0?s/l:0}}},on=(e,t,r,i)=>{n.bindTexture(n.TEXTURE_2D,e),i&&n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,qa,r,0,n.RGBA,n.FLOAT,null),n.texSubImage2D(n.TEXTURE_2D,0,0,0,qa,r,n.RGBA,n.FLOAT,t)},sn=(e,t=!1,r)=>{let i=jo(e.background);n.bindFramebuffer(n.FRAMEBUFFER,r??null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.disable(n.SCISSOR_TEST),r&&(n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.clearBufferfv(n.COLOR,1,[0,0,0,0]),n.drawBuffers([n.COLOR_ATTACHMENT0])),n.clearColor(i[0],i[1],i[2],t?0:i[3]),n.clearDepth(1),X||n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT|(e.print?n.STENCIL_BUFFER_BIT:0))},cn=(e,t,n,r,i,a)=>{let o=zo((t.mesh??{}).cameraFov,45),s=t.view,c=zo(s?.tilt,0),l=zo(s?.turn,0),u=zo(s?.zoom,1)>0?zo(s?.zoom,1):1,d=s?.center??{x:n/2,y:r/2},f=Math.max(0,zo(t.width,1)),p=0;if(i!==void 0)p=i;else for(let t=2;t<e.center.length;t+=3)e.center[t]>p&&(p=e.center[t]);return{camera:mn({tilt:c,turn:l,zoom:u,center:d,cssW:n,cssH:r,fov:o,rScene:a?fn(a,d):pn(e,d),zLimit:p,width:f}),zoom:u,center:d,width:f,zLimit:p}},ln=new Float64Array,un=new Float64Array,hn=new Float64Array,gn=(e,t)=>{let n=Wa(t.mesh?.tuckRatio),r=e.band,i=e.bandNormal,a=Math.max(0,zo(t.band?.width,0))/2;if(!(n>0)||!(a>0)||!r||!i)return e;let o=(e.start[e.count]??0)*3;ln.length<o&&(ln=new Float64Array(o),un=new Float64Array(o),hn=new Float64Array(o));let s=ln.subarray(0,o),c=un.subarray(0,o),l=hn.subarray(0,o);return On(e.start,e.count,e.center,r,i,a,n,s,c,l)===0?e:{...e,center:s,band:c,bandNormal:l}},_n=null,vn=0,yn=new Float32Array,bn=new Int32Array,xn=new Float32Array(16),Sn=(e,t)=>{let n=t.fuzz?.amount;return typeof n==`number`&&Number.isFinite(n)&&n>0&&!!t.band&&!!e.band&&e.count>0&&(e.start[e.count]??0)>0},Cn=null,wn=(e,t,{camera:r,zoom:i,center:a,width:o,transform:s})=>{let c=t.fuzz,d=t.band,f=e.start[e.count]??0,p=Math.max(1,Math.ceil(f*3/qa)),m=p>vn||!_n;m&&(vn=Math.max(p,vn),yn=new Float32Array(qa*vn*4)),Nn(e,yn);let h=e.band,g=e.bandNormal;for(let e=0;e<f;e+=1){let t=e*12,n=h[e*3],r=h[e*3+1],i=h[e*3+2],a=yn[t+4],o=yn[t+5],s=yn[t+6],c=g&&(o*i-s*r)*g[e*3]+(s*n-a*i)*g[e*3+1]+(a*r-o*n)*g[e*3+2]<0?-1:1;yn[t+8]=c*n,yn[t+9]=c*r,yn[t+10]=c*i}n.activeTexture(u),_n||(_n=n.createTexture(),n.bindTexture(n.TEXTURE_2D,_n),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)),_n&&on(_n,yn,vn,m),n.activeTexture(n.TEXTURE0),bn.length<e.count&&(bn=new Int32Array(e.count)),Uo(e,r.view,bn),ae(r,xn);let _=i*(r.fov>0?r.eye:1)*s,v=Cr(e,c,o,xn,_),y=Vt(t,Lt),b=t.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},x=t.light?.elevation??Math.PI/4,S=r.view,C=l(t.material?.name)?.hair,w=C?.transmit?.(t,`band`);return{frame:{items:e,order:bn.subarray(0,e.count),fuzz:c,threadWidth:o,offsetX:zo(e.offsetX,0),offsetY:zo(e.offsetY,0),viewProj:xn,nearScale:v.scale,pixelScale:_,transform:s,eye:r.fov>0?[a.x+S[2]*r.eye,a.y+S[6]*r.eye,S[10]*r.eye,1]:[S[2],S[6],S[10],0],light:[b.x*Math.cos(x),b.y*Math.cos(x),Math.sin(x)],color:jo(C?.bandColor?.(t)??d.front),ambient:y.ambient,diffuse:y.diffuse,...w?{transmission:w}:{},layerAbove:w?C?.layerAbove?.(t):void 0,sheen:Ao(t),seam:Te,path:Ee??`precompute`,probe:De,flow:e.flow,flowReach:typeof c.flowReach==`number`?c.flowReach:NaN,holeWindow:(typeof c.holeWindow==`number`?c.holeWindow:NaN)*o,onPrecompute:Re,exact:je,lineBoxes:An(e.count,t),band:{halfWidth:Math.max(0,zo(d.width,0))/2,thickness:$e(d.thickness),depth:kn(e,t,r.view)}},bounds:v.bounds}},Tn=(e,t,r,i)=>{let a=Cn;if(Cn=null,!t.fuzz||!t.band||!e.band||!Sn(e,t))return;ze=!0,Be(`hair`);let o;a?(o=a.frame,n.activeTexture(u),n.bindTexture(n.TEXTURE_2D,_n),n.activeTexture(n.TEXTURE0)):o=wn(e,t,r).frame,Y??=si(n,qe,Ja,Ya),Y.draw(o,X,i?{emissionTarget:i}:void 0),n.enable(n.BLEND),n.activeTexture(u),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),Ve(`hair`)},En=(e,t,r)=>{ze=!0,Be(`hair`);let i=Cn??wn(e,t,r);Cn=i,n.activeTexture(u),n.bindTexture(n.TEXTURE_2D,_n),n.activeTexture(n.TEXTURE0),Y??=si(n,qe,Ja,Ya),Y.draw(i.frame,X,{behind:!0,keep:!0}),n.activeTexture(u),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),Ve(`hair`)},Dn,kn=(e,t,n)=>{let r=e.band,i=e.bandNormal,a=Math.max(0,zo(t.band?.width,0))/2,o=$e(t.band?.thickness),s=e.start[e.count]??0,c=o>0&&i?(Dn=it(e,a,o,Dn)).thickness:void 0,l=0,u=-1/0,d=1/0;for(let t=0;t<s;t+=1){let o=c?c[t]:0;for(let s=0;s<4&&!(s>=2&&!c);s+=1){let c=s&1?-1:1,f=e.center[t*3]+c*r[t*3]*a+(s>=2?o*i[t*3]:0),p=e.center[t*3+1]+c*r[t*3+1]*a+(s>=2?o*i[t*3+1]:0),m=Math.max(0,e.center[t*3+2]+c*r[t*3+2]*a+(s>=2?o*i[t*3+2]:0));m>l&&(l=m);let h=n[2]*f+n[6]*p+n[10]*m+n[14];h>u&&(u=h),h<d&&(d=h)}}return{top:Xe(t.view)||t.view===void 0,slot:1/(e.count+1),zMax:l,hi:u,lo:d,row:[n[2],n[6],n[10],n[14]]}},An=(e,t)=>{let n=Ne.subarray(0,e*6),r=Math.hypot(Math.max(0,zo(t.band?.width,0))/2,$e(t.band?.thickness))-Math.max(0,zo(t.width,0))/2;if(r>0&&Number.isFinite(r))for(let t=0;t<e*6;t+=1)n[t]+=t%6<3?-r:r;return n},jn=(e,t)=>{let n=t.fuzz?.shadow;return Sn(e,t)&&typeof n==`number`&&Number.isFinite(n)&&n>0&&gt(t).kappaDark>0},Mn=(e,t,i,a,o,s)=>{ze=!0;let c=wn(t,i,a);Cn=c,Y??=si(n,qe,Ja,Ya),Fe??=Ti(n),Pe??=Pi(n,r);let l=Pe.targets([]),d=i.light?.elevation??Math.PI/4,f=X?null:Fe.draw(Y,{frame:c.frame,zLimit:o,tanBeta:dt(zo(i.light?.size,0)),sinElevation:zo(Math.sin(d),0),bandScale:a.zoom*a.transform,zoom:a.zoom,bounds:c.bounds,hook:Ie,exact:je});if(n.activeTexture(u),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),!f||!l)return;s&&n.bindFramebuffer(n.FRAMEBUFFER,s),n.enable(n.BLEND),n.blendEquation(e.equation),n.colorMask(!e.alphaOnly,!e.alphaOnly,!e.alphaOnly,!0);let p=Pn(e.cloth,e.shadow,gt(i),e.alphaOnly,i.fuzz.shadow);Pe.compose(e.alphaOnly,e.cloth,p.color,X,{...f,strength:p.strength},Fn(f,[]))},Pn=(e,t,n,r,i)=>{if(r)return{color:t,strength:i};let a=1-n.kappaDark;return{color:[e[0]*a,e[1]*a,e[2]*a,1],strength:i}},Fn=(e,t)=>{let r=e?.box;if(!r)return null;let i=2.5*Math.max(e.scale,...t.map(e=>e.scale))+1,a=n.drawingBufferWidth,o=n.drawingBufferHeight,s=Math.min(a,Math.max(0,Math.floor(r[0]-i))),c=Math.min(o,Math.max(0,Math.floor(r[1]-i))),l=Math.min(a,Math.max(0,Math.ceil(r[2]+i))),u=Math.min(o,Math.max(0,Math.ceil(r[3]+i)));return[s,c,Math.max(1,l-s),Math.max(1,u-c)]},In=(e,t)=>{Cn=null,It??=lt(n,g&&Oe(n));let r=It.ready(t,t.material,{color:jo,forceAlphaShadow:t.print!==void 0}),i=Ce(Xn(t)),a=i?.bandAfter?.(t),o=!a||!g||i?.ready(t,`band`)!==!1;if(!r||!o){Sn(e,t)&&(ze=!0,Y??=si(n,qe,Ja,Ya),Y.warm(Ee??`precompute`,St(t)));return}Me(n,`first-draw`);let s=a&&!X&&Sn(e,t)?S(i,t):void 0;sn(t,t.print!==void 0,s);let c=tt?.transform??1,u=n.drawingBufferWidth/c,d=n.drawingBufferHeight/c,{camera:f,zoom:p,center:m,width:h,zLimit:_}=cn(e,t,u,d),v={camera:f,zoom:p,center:m,width:h,transform:c},y=gn(e,t),b=It.draw(y,t,jo,Vt(t,Lt),f,t.material,{causticZero:ve,forceAlphaShadow:t.print!==void 0,replayFace:a!==void 0,target:s,afterShadow:t.print?()=>oe(t,ae(f,G),void 0,!1,s):void 0,...jn(y,t)?{joinShadow:e=>Mn(e,y,t,v,_,s)}:{},...y.band&&Sn(y,t)&&l(t.material?.name)?.hair?.transmit?.(t,`band`)?{behind:()=>En(y,t,v)}:{}});O=!0,Tn(y,t,v,s),a&&(b||s)&&a(t,c,p,b,s),Gn(t),It.provisional()&&(Ln=e,Rn=t,Bn())},Ln,Rn,zn=!1,Bn=()=>{if(zn)return;let e=globalThis.requestAnimationFrame;typeof e==`function`&&(zn=!0,c(e,Vn))},Vn=()=>{zn=!1;let e=Ln,t=Rn;!e||!t||!It?.provisional()||s()?(Ln=void 0,Rn=void 0):It.linkSettled()?(Ln=void 0,Rn=void 0,Lr(e,t)):Bn()},Hn=``,Wn=!1,Gn=e=>{let t=e.material,n=Xn(e),i=l(n)?.band?.warmScatter?.(e)===!0,a=`${n??`standard`}|${i}`;if(a===Hn||Wn)return;let o=globalThis.requestIdleCallback;if(typeof o!=`function`)return;Hn=a,Wn=!0;let c=()=>{o.call(globalThis,()=>{r&&Ke(c)||(Wn=!1,r&&s()||It?.warm(t,i))},{timeout:100})};c()},Kn={},qn=new WeakSet,Jn=e=>(qn.add(e),e),Yn=Uint32Array.BYTES_PER_ELEMENT,Xn=e=>e.material?.name,Zn=({program:e,u:t,sewTable:r,lit:a,plyNormal:o,applyMaterial:s})=>{let{style:c,play:l,camera:u,center:d,sides:f,pixelScale:p,width:m,widen:h,minRadius:g,plane:_,values:v,dir:y,elevation:b,thread:x,shadowRgb:S,penumbraTangent:C,penumbraSine:w,tuckRatio:T,clothColor:E,litLight:D}=Kn,O=c.plyNormal,k=c.material,A=u.view;return n.useProgram(e),n.uniform1i(t.points,_t.points),n.uniform1i(t.shadowPoints,_t.shadow),n.uniform1i(t.lines,_t.lines),n.uniform1i(t.texWidth,qa),n.uniform1i(t.sides,f),n.uniformMatrix4fv(t.viewProj,!1,zt),n.uniform1f(t.pixelScale,p),n.uniform1f(t.radius,m/2),n.uniform1f(t.widen,h),n.uniform1f(t.minRadius,g),n.uniform3f(t.plane,d.x,d.y,_),n.uniform4f(t.shading,v.ambient,v.diffuse,v.specular,0),n.uniform3f(t.light,y.x*Math.cos(b),y.y*Math.cos(b),Math.sin(b)),n.uniform3f(t.color,x[0],x[1],x[2]),n.uniform4f(t.ply,v.ply,v.plyPitch,v.plyContrast,v.plySlope),u.fov>0?n.uniform4f(t.eye,d.x+A[2]*u.eye,d.y+A[6]*u.eye,A[10]*u.eye,1):n.uniform4f(t.eye,A[2],A[6],A[10],0),O&&o&&n.uniform4f(o,zo(O.gain,0),po[O.profile]??po.wave,zo(O.notch,0),0),D&&k&&a&&D.apply(n,a,k),k&&s?.(k),n.uniform4f(t.shadowColor,S[0],S[1],S[2],S[3]),n.uniform1f(t.fringe,Za),n.uniform4f(t.penumbra,C,w,y.x,y.y),n.uniform1f(t.tuck,T),n.uniform3f(t.cloth,E[0],E[1],E[2]),n.uniform2f(t.viewport,n.drawingBufferWidth,n.drawingBufferHeight),n.uniform1i(t.orderTex,_t.transmitWindow),n.uniform1i(t.remapP,l?.remap?i?-l.remap.points:l.remap.points:0),r!=null&&n.uniform1i(r,+!!l?.sewn),n.uniform1i(t.orderRow0,l?.remap?l.remap.row0:0),t},Qn=()=>{Kn.play?.remap?n.drawArrays(n.TRIANGLES,0,Kn.remapVertices):n.drawElements(o,bt,n.UNSIGNED_INT,Kn.stripOffset)},$n=()=>{if(Dt??=n.createBuffer(),!Dt)throw Error(`Unable to create reverse strip buffer`);if(n.bindVertexArray(qe),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Dt),Ot!==Et){let e=new Uint32Array(bt);if(i)for(let t=0;t<bt;t+=3){let n=bt-t-3;e[t]=Tt[n],e[t+1]=Tt[n+1],e[t+2]=Tt[n+2]}else for(let t=0;t<bt;t+=1)e[t]=Tt[bt-1-t];n.bufferData(n.ELEMENT_ARRAY_BUFFER,e,n.STATIC_DRAW),Ot=Et}},er=e=>{let{center:t,plane:r,mainPass:i,u:a}=Kn;n.bindVertexArray(qe),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),n.depthMask(!0),n.colorMask(!1,!1,!1,!1),X||n.clear(n.DEPTH_BUFFER_BIT),e&&(n.useProgram(L.program),n.uniform1i(L.u.mode,ro),n.uniformMatrix4fv(L.u.viewProj,!1,zt),n.uniform3f(L.u.plane,t.x,t.y,r),X||n.drawArrays(n.TRIANGLE_STRIP,0,4)),n.useProgram(i.program),n.enable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.CULL_FACE),n.cullFace(n.BACK),n.uniform1i(a.mode,no),X||n.drawElements(n.TRIANGLES,pt,n.UNSIGNED_INT,0),n.disable(n.CULL_FACE),ht>0&&(n.uniform1i(a.mode,ao),X||n.drawElements(n.TRIANGLES,ht,n.UNSIGNED_INT,pt*Yn)),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.colorMask(!0,!0,!0,!0),n.disable(n.DEPTH_TEST),n.bindVertexArray(null)},tr=e=>{let t=Kn.u;n.uniform4f(t.shadowSplit,e.scale,e.kx,e.ky,0),n.uniform4f(t.shadowPiece,+!!e.cut,e.shrink,+!!e.weight,0),n.uniform1f(t.fringe,Za*e.scale),X||Qn()},ar=(e,t)=>{n.depthFunc(e),n.colorMask(t,t,t,t),n.depthMask(!t),X||Qn()},or=()=>{let{center:e,plane:t}=Kn;Be(`cloth`),n.useProgram(L.program),n.uniform1i(L.u.mode,ro),n.uniformMatrix4fv(L.u.viewProj,!1,zt),n.uniform3f(L.u.plane,e.x,e.y,t),n.depthMask(!0),n.depthFunc(n.LESS),X||n.clear(n.DEPTH_BUFFER_BIT),n.colorMask(!1,!1,!1,!1),X||n.drawArrays(n.TRIANGLE_STRIP,0,4),n.colorMask(!0,!0,!0,!0),Ve(`cloth`)},sr=e=>{let t=Kn;if(!t.hairFrame||!(t.hairShadowStrength>0)||X)return;ze=!0,Y??=si(n,qe,Ja,Ya),Fe??=Ti(n),Pe??=Pi(n,r),Be(`shadow`);let i=Pe.targets([]),a=Fe.draw(Y,{frame:t.hairFrame,zLimit:t.zLimit,tanBeta:t.penumbraTangent,sinElevation:t.penumbraSine,bandScale:t.zoom*t.transform,zoom:t.zoom,bounds:t.hairBounds,hook:Ie,exact:je});if(a&&i){n.enable(n.BLEND),n.blendEquation(t.lightShadow&&!t.darkShadow?n.MAX:n.MIN),n.colorMask(!0,!0,!0,!0);let e=Pn(t.clothColor,t.shadowRgb,t.light,!1,t.hairShadowStrength);Pe.compose(!1,t.clothColor,e.color,X,{...a,strength:e.strength},Fn(a,[]))}e(),Ve(`shadow`)},cr=(e,t)=>{ze=!0,Be(`hair`),t&&(Y??=si(n,qe,Ja,Ya)),er(!t),Y??=si(n,qe,Ja,Ya),t?(Y.draw(e,X,{behind:!0,keep:!0}),n.bindVertexArray(qe)):Y.draw(e,X),Ve(`hair`)};for(let e of b)Ce(e);let lr,ur=e=>{if(!g)return!0;let t=e=>e!==void 0,n=z(),r=Xn(e),i=le(r),a=e.plyNormal?me(i?i.name:`standard`).poll():null;(a===void 0||a===null&&i&&!t(i.set.poll()))&&(n=!1);let o=Ce(r);return o&&!o.ready(e)&&(n=!1),e.print&&!t(V.poll())&&(n=!1),n},dr=(e,t)=>{let n=e.fuzz?.amount;return typeof n==`number`&&Number.isFinite(n)&&n>0&&!e.band&&t?.traits?.roundHair!==!1},fr=(e,t)=>{let n=e.fuzz?.shadow;return t.kappaDark>0&&typeof n==`number`&&Number.isFinite(n)&&n>0?n:0},mr=(e,t,r=!1)=>{if(!e.count||!e.start[e.count]||n.isContextLost?.())return!0;let i=Xn(t),a=Ce(i),o=!!(t.band&&e.band&&e.bandNormal),s=!0;if(!o){let e=r||ur(t);e||br(!1);let n=le(i),o=n?.name??`standard`,c=t.plyNormal?me(o).poll():null,l=c===void 0?void 0:ge(n,c!==null,r),u=a?.sewProgramsReady?.(r,t)??!0;s=e&&l!==void 0&&u}if(o?Sn(e,t):dr(t,ye(i))){Y??=si(n,qe,Ja,Ya);let e=Y.sewProgramsReady({path:Ee,probe:De,exact:je},St(t),fr(t,gt(t))>0,a?.hairTarget!==void 0);s&&=e}return s},hr,gr=!1,_r=!1,vr=()=>x||_.some(e=>e.pending())||(Y?.pending()??!1)||(Fe?.pending()??!1)||(Pe?.pending()??!1)||(It?.pending()??!1),yr=()=>(x=!1,[..._.map(e=>e.settle()),Y?.settle()??!0,Fe?.settle()??!0,Pe?.settle()??!0,It?.settle()??!0].every(Boolean)),br=(e=!0)=>{if(!g||!vr()||(_r||=e,gr))return;let t=globalThis.requestAnimationFrame;typeof t==`function`&&(gr=!0,c(t,xr))},xr=()=>{if(gr=!1,s())return;if(t.inputPending?.()===!0||!yr()){br(!1);return}if(!_r)return;_r=!1;let e=hr?.()===!0;t.onProgramsRedrawn?.(e)},Sr=()=>new Promise(e=>{if(!g){e();return}let n=globalThis.MessageChannel,i=typeof n==`function`?new n:void 0,a=()=>{i?i.port2.postMessage(0):setTimeout(c,0)},o=()=>{i?.port1.close(),e()},c=()=>{try{if(r&&!Je()||s()){o();return}if(vr()){if(yr()){_r=!1;let e=hr?.()===!0;t.onProgramsRedrawn?.(e)}a();return}if(Ln&&Rn&&It?.provisional()){It.linkSettled()&&Vn(),a();return}o()}catch(t){i?.port1.close(),console.error(t),e()}};i&&(i.port1.onmessage=c),c()}),Cr=(e,t,n,r,i,a)=>{let o=null,s=1,c={amount:t.amount,length:zo(t.length,0),curl:zo(t.curl,0),lean:zo(t.lean,0),width:zo(t.width,0),tolerance:zo(t.tolerance,0)},l=n/2+3*Math.max(0,c.length)*n+$t(c,n),u=a?Array.from(a.lo):[1/0,1/0,1/0],d=a?Array.from(a.hi):[-1/0,-1/0,-1/0];a||(Ne.length<e.count*6&&(Ne=new Float64Array(e.count*6)),Ne.fill(NaN,0,e.count*6));for(let t=0;!a&&t<e.count;t+=1){let n=e.start[t],r=e.start[t+1],i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0,f=r>n;for(let t=n;t<r;t+=1){let n=e.center[t*3],r=e.center[t*3+1],p=e.center[t*3+2];Number.isFinite(n)?(u[0]=Math.min(u[0],n),d[0]=Math.max(d[0],n),n<i&&(i=n),n>s&&(s=n)):f=!1,Number.isFinite(r)?(u[1]=Math.min(u[1],r),d[1]=Math.max(d[1],r),r<a&&(a=r),r>c&&(c=r)):f=!1,Number.isFinite(p)?(u[2]=Math.min(u[2],p),d[2]=Math.max(d[2],p),p<o&&(o=p),p>l&&(l=p)):f=!1}if(f){let e=t*6;Ne[e]=i,Ne[e+1]=a,Ne[e+2]=o,Ne[e+3]=s,Ne[e+4]=c,Ne[e+5]=l}}[...u,...d,l].every(Number.isFinite)&&(o={lo:u.map(e=>e-l),hi:d.map(e=>e+l)}),s=0;for(let e of[u[0]-l,d[0]+l])for(let t of[u[1]-l,d[1]+l])for(let n of[u[2]-l,d[2]+l]){let a=i/(r[3]*e+r[7]*t+r[11]*n+r[15]);!(a>=0)||!Number.isFinite(a)?s=1/0:s!==1/0&&(s=Math.max(s,a))}return{scale:s,bounds:o}},wr=!1,Tr=()=>{wr||typeof globalThis.requestAnimationFrame!=`function`||(wr=!0,c(globalThis.requestAnimationFrame,Er))},Er=()=>{wr=!1;let n=Bt;n&&e.isConnected!==!1&&!s()&&(t.playing?.()!==!0&&t.drawRequested?.()!==!0&&(n.geometryValid?Ir(n.items,n.style,void 0,!0):hr?.()),Tr())},Dr=e=>!e.band&&Ce(Xn(e))?.animate?.(e)===!0,Or,kr=!1,Ar=(e,t,i,a)=>{if(Bt=void 0,O=!1,Ir(e,t,i,!1,a),Or&&={items:e,style:t,drawn:O},O&&C===null){if(r&&n.isContextLost?.()){O=!1;return}Me(n,`drawn`),C=performance.now()}O&&!y&&(y=!0,T=w(),Nr(),Mr(e,t)),O&&(!i||i.cameraOnly)&&e.count>0&&(e.start[e.count]??0)>0&&Dr(t)&&(Bt={items:e,style:t,geometryValid:!0},Tr())},jr,Mr=(e,r)=>{if(!g||r.band&&!Sn(e,r)||n.getExtension(`KHR_parallel_shader_compile`)===null||n.isContextLost?.())return;let i=globalThis.requestAnimationFrame;if(typeof i!=`function`)return;T=w();let o=Xn(r),l=e=>le(e)===void 0?`standard`:e,u=[],d=()=>{let e=Or;if(!e)return!0;if(!e.drawn)return!1;let t=mr(e.items,e.style,!0),n=e.items.start[e.items.count]&&ri(e.style)?di():null;return!t||n===`pending`?!1:(kr=n!==null,kr&&Rr&&Jr&&yi(Rr,Jr),Or=void 0,br(!1),!0)};e.count&&e.start[e.count]&&!e.sew&&(Or={items:e,style:r,drawn:!0},u.push(d));let f=e=>e!==void 0,p=[],m=e=>{(qn.has(e)?p:u).push(e)},h=new Set,_=[],v=e=>{let t=l(e);if(r.plyNormal){if(!h.has(t)&&t!==l(o)){h.add(t);let e=me(t);m(()=>f(e.warm()))}}else{let t=le(e)?.set;t&&m(()=>f(t.warm()))}let n=Ce(e);if(n)for(let e of n.warm())m(e)};for(let e of r.band?[]:[`standard`,...b])e!==(o??`standard`)&&(e!==`standard`&&!a(e)&&kt(e)?_.push(e):v(e));if(u.length===0&&_.length===0&&p.length===0)return;jr=u;let y=0,x=()=>{u.length===0&&_.length===0&&p.length>0&&u.push(...p.splice(0))},S=()=>{if(jr!==u||s())return;let e=w();if(t.drawRequested?.()===!0||t.inputPending?.()===!0){T=e,c(i,S);return}for(let e=0;e<_.length;e+=1){if(a(_[e]))v(_[e]);else if(!At(_[e]))continue;_.splice(e,1),--e}x();let n=y>0&&u[0]===d;if(e-T<3e3||!n&&vr()){c(i,S);return}let r=!1;for(let e=0;e<u.length&&!(qn.has(u[e])&&t.playing?.()===!0);e+=1){if(e>=y){if(r||y>0)break;y=e+1,r=!0}u[e]()&&(u.splice(e,1),--y,--e,x())}u.length>0||_.length>0||p.length>0||kr&&(t.stretchPreparationPending?.()===!0||Rr&&Jr&&yi(Rr,Jr)===`pending`)?c(i,S):jr=void 0};c(i,S)},Nr=()=>{let e=D;D=void 0,e&&(Pe??=Pi(n,r),Pe.targets(e),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight)),Fr()},Pr=(e,t)=>{e.warm(t),Wr()},Fr=()=>{let e=k;k=void 0;let t=A;if(A=!1,!(e===void 0&&!t||!Oe(n)||n.isContextLost?.())){if(e!==void 0){let t=qr();t&&Pr(t,e)}Vr()}},Ir=(e,t,i,a=!1,o)=>{let s=Xn(t),c=ye(s);if(ze=!1,Ln=void 0,Rn=void 0,t.band&&e.band&&e.bandNormal){lr=s,se=!0,In(e,t);return}j||(j=!0,Fr());let l=e.start[e.count]??0,m=l>0&&e.sew!==void 0&&e.arcOrigin!==void 0;if(!(m?mr(e,t):ur(t))){o?.(m?`programs`:`other`);return}Me(n,`first-draw`),O=!0,lr=s,se=!1;let h=Ce(s);if(e.count===0||l===0){if(Be(`clear`),sn(t,t.print!==void 0),Ve(`clear`),t.print){let r=tt?.transform??1,{camera:i}=cn(e,t,n.drawingBufferWidth/r,n.drawingBufferHeight/r);oe(t,ae(i,G))}return}let g=gt(t),_=Kn;_.items=e,_.style=t,_.play=i,_.reuseGeometry=a,_.light=g;let v=h?.begin(_),b=t.fuzz,x=dr(t,c),C=v?.after&&x&&!X?S(h,t):void 0,w=g.kappaDark>0,T=jo(t.background),E=vt(T,g),k=!0,A=!0;for(let e=0;e<3;e+=1)E[e]<=T[e]||(k=!1),E[e]>=T[e]||(A=!1);_.clothColor=T,_.shadowRgb=E,_.darkShadow=k,_.lightShadow=A;let M=t.print===void 0&&T[3]>=1&&(k||A);Be(`clear`),sn(t,t.print!==void 0||!v?.keepAlpha&&w&&!M,C),Ve(`clear`),Be(`prepare`);let N=tt?.transform??1,P=n.drawingBufferWidth/N,R=n.drawingBufferHeight/N,z=t.mesh??{},ee=zo(z.threadWiden,0),B=zo(z.threadMinRadius,K),te=Wa(z.tuckRatio),V=Vt(t,Lt),H=e.sew?.cameraBox??(i?.sewn?i.box:void 0),{camera:U,zoom:W,center:ne,width:re,zLimit:ie}=a?_:cn(e,t,P,R,i?.zLimit??e.sew?.cameraZLimit,i?.box??H),ce=W*(U.fov>0?U.eye:1)*N,q=e.sew?.cameraTable,ue=q&&Jr?.key[0]===q?Jr.sides:void 0,fe=a?_.sides:i?.sides??ue??Vo(U,W,re,N,ee,B);_.camera=U,_.zoom=W,_.center=ne,_.width=re,_.zLimit=ie,_.transform=N,_.pixelScale=ce,_.sides=fe,_.widen=ee,_.minRadius=B,_.tuckRatio=te;let pe=!1,me=!1,J=!1;i?(i.prepare(U.view,{camera:U,sides:fe,pixelScale:ce,width:re,widen:ee,minRadius:B,tuck:te}),C&&n.bindFramebuffer(n.FRAMEBUFFER,C)):a||Ge(`items`,()=>{let t=Math.max(1,Math.ceil(l*3/qa));pe=t>rt,pe&&(rt=t,nt=new Float32Array(qa*t*4)),Nn(e,nt);let r=Math.max(1,Math.ceil(l/qa));me=r>ot,me&&(ot=r,at=new Float32Array(qa*r*Xa)),nn(e,at);let i=Math.max(1,Math.ceil((Ga+ +!!e.sew)*e.count/qa));J=i>ct,J&&(ct=i,st=new Float32Array(qa*i*4));let a=v?.axis?v.axis(l):void 0;if(Zo(e,nt,st,U,{pixelScale:ce,radius:re/2,widen:ee,minRadius:B,fringe:Za,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight,tuck:te},a),e.sew&&e.arcOrigin){let t=Math.max(Math.fround(V.plyPitch),Math.fround(1e-6));for(let n=0;n<e.count;n+=1){let r=n*Ga*4+8,i=st[r];if(!(i>0))continue;let a=Ga*e.count+n,o=a*4;st[o]=e.arcOrigin[n]%t,st[o+1]=e.sew.visible[n]/i,st[r+3]=(st[r+3]>0?1:-1)*(a+2)}}Qt(e,fe,U.view),Nt(e,U.view)});let _e=t.plyNormal,ve=h?.pass?h.pass(_):void 0,be=le(s),xe=_e&&ve?.plyNormal!==!1?he(be?be.name:`standard`):null,Se=xe||!be?void 0:de(be),we=i?.sewn||e.arcOrigin!==void 0?ge(be,!!xe):null,Oe=we?.[0]??xe?.[0]??Se??F,Ae=we?.[1]??xe?.[1]??(Se?be?.ribbon:void 0)??I;_.litLight=we||xe!==null||Se?be?.light:void 0,_.mainPass=Oe,_.clothPass=L,_.tubeCount=pt,_.capCount=ht,_.indexBytes=Yn,n.bindVertexArray(qe),i||a?(n.activeTexture(u),n.bindTexture(n.TEXTURE_2D,Ze),n.activeTexture(d),n.bindTexture(n.TEXTURE_2D,Qe),n.activeTexture(f),n.bindTexture(n.TEXTURE_2D,et)):(Ge(`upload`,()=>{n.activeTexture(u),on(Ze,nt,rt,pe),n.activeTexture(d),on(Qe,at,ot,me),n.activeTexture(f),on(et,st,ct,J)}),Pt=void 0),n.activeTexture(n.TEXTURE0),ae(U,zt);let Le=t.light?.dir??Oo,He=t.light?.elevation??Math.PI/4;_.plane=2*U.depthExtent,_.values=V,_.dir=Le,_.elevation=He,_.thread=jo(t.layers[0]?.color??`#ffffff`);let Ue=U.view,We=dt(zo(t.light?.size,0)),Ke=zo(Math.sin(He),0);_.penumbraTangent=We,_.penumbraSine=Ke,i?.remap&&(n.activeTexture(p),n.bindTexture(n.TEXTURE_2D,i.remap.texture),n.activeTexture(n.TEXTURE0));let Je=Zn(Ae),Ye=Zn(Oe);_.u=Ye,n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),_.stripOffset=(pt+ht+yt)*Yn,_.remapVertices=i?.remap?e.count*(2*i.remap.points-2)*3:0;let Xe=H?{lo:[H.minX-ie,H.minY-ie,0],hi:[H.maxX+ie,H.maxY+ie,ie]}:i?.centerBox,$e=b&&x?Cr(e,b,re,zt,ce,Xe):null,it=$e?$e.scale:1,lt=$e?$e.bounds:null,ut=v?.transmit,ft=b&&x?{items:e,...i?.sewn?{geometryLineStride:Ga}:{},order:xt.subarray(0,e.count),fuzz:b,threadWidth:re,offsetX:zo(e.offsetX,0),offsetY:zo(e.offsetY,0),viewProj:zt,nearScale:it,pixelScale:ce,transform:N,eye:U.fov>0?[ne.x+Ue[2]*U.eye,ne.y+Ue[6]*U.eye,Ue[10]*U.eye,1]:[Ue[2],Ue[6],Ue[10],0],light:[Le.x*Math.cos(He),Le.y*Math.cos(He),Math.sin(He)],lightSizeTangent:We,color:_.thread,ambient:V.ambient,diffuse:V.diffuse,...ut?{transmission:ut}:{},layerAbove:ut?c?.hair?.layerAbove?.(t):void 0,sheen:Ao(t),seam:Te,path:Ee??`precompute`,probe:De,flow:i?.flow??e.flow,flowReach:typeof b.flowReach==`number`?b.flowReach:NaN,holeWindow:(typeof b.holeWindow==`number`?b.holeWindow:NaN)*re,onPrecompute:Re,tuck:{ratio:te,widen:ee,minRadius:B},...i?.orderSet?{orderSet:i.orderSet}:{},exact:je,...Xe?{}:{lineBoxes:Ne.subarray(0,e.count*6)}}:null,mt=ft?fr(t,g):0;if(_.hairFrame=ft,_.hairBounds=lt,_.hairShadowStrength=mt,Ve(`prepare`),!(v?.shadow&&v.shadow())&&w){let e=ke&&!v?.noShadowSplit?Di(t.shadow?.coreDownscale,t.shadow?.penumbraDownscale,We>0&&Ke>0):null,i=!!ft&&mt>0&&!X,a=!!(e||i);a&&!y&&(D=e??[]);let o=a&&y;o&&(Pe??=Pi(n,r));let s=!!Pe&&o,c=s?Pe.targets(e??[]):null,l=c&&c.length>0?c:null;s&&(C&&n.bindFramebuffer(n.FRAMEBUFFER,C),n.useProgram(Oe.program));let u=!M,d=M&&k?n.MIN:n.MAX;Be(`shadow`),n.disable(n.DEPTH_TEST),u&&n.colorMask(!1,!1,!1,!0),n.blendEquation(d);let f=M?co:io;if(!l)n.uniform1i(Ye.mode,f),X||Qn();else{n.uniform1i(Ye.mode,f);for(let e of l)e.framebuffer===null&&tr(e);Pe.clear(X),n.uniform1i(Ye.mode,io),n.blendEquation(n.MAX);for(let e of l)e.framebuffer!==null&&(n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),n.viewport(0,0,e.width,e.height),n.colorMask(!0,!0,!0,!0),tr(e));n.bindFramebuffer(n.FRAMEBUFFER,C??null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.uniform4f(Ye.shadowSplit,0,0,0,0),n.uniform4f(Ye.shadowPiece,0,0,0,0),n.uniform1f(Ye.fringe,Za)}let p=null;if(i&&ft&&!X&&(ze=!0,Y??=si(n,qe,Ja,Ya),Fe??=Ti(n),p=Fe.draw(Y,{frame:ft,zLimit:ie,tanBeta:We,sinElevation:Ke,bandScale:W*N,zoom:W,bounds:lt,hook:Ie,exact:je}),C&&n.bindFramebuffer(n.FRAMEBUFFER,C),n.useProgram(Oe.program),n.bindVertexArray(qe),n.enable(n.BLEND),n.blendEquation(d),n.colorMask(!u,!u,!u,!0)),(l||p)&&Pe){n.enable(n.BLEND),n.blendEquation(d),n.colorMask(!u,!u,!u,!0);let e=Fn(p,l??[]),t=Pn(T,E,g,u,mt);Pe.compose(u,T,p?t.color:E,X,p?{...p,strength:t.strength}:void 0,e),n.useProgram(Oe.program),n.bindVertexArray(qe)}n.blendEquation(n.FUNC_ADD),u&&(n.colorMask(!0,!0,!0,!0),n.blendFuncSeparate(n.DST_ALPHA,n.ONE_MINUS_DST_ALPHA,t.print?n.ZERO:n.ONE,t.print?n.ONE:n.ZERO),n.uniform1f(Ye.fillAlpha,T[3]),n.uniform1i(Ye.mode,so),X||n.drawArrays(n.TRIANGLES,0,3),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE)),n.enable(n.DEPTH_TEST),Ve(`shadow`)}let Z=v?.print;oe(t,zt,Z,Z!==void 0,C),v?.body?v.body():(or(),Be(`tube`),n.useProgram(Oe.program),n.enable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.CULL_FACE),n.cullFace(n.BACK),n.uniform1i(Ye.mode,no),X||n.drawElements(n.TRIANGLES,pt,n.UNSIGNED_INT,0),n.disable(n.CULL_FACE),ht>0&&(n.uniform1i(Ye.mode,ao),X||n.drawElements(n.TRIANGLES,ht,n.UNSIGNED_INT,pt*Yn)),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),Ve(`tube`),Be(`ribbon`),n.useProgram(Ae.program),n.uniform1i(Je.mode,oo),n.uniform1i(Je.ribbonPass,0),n.depthFunc(n.LESS),n.depthMask(!0),n.colorMask(!0,!0,!0,!0),X||Qn(),n.uniform1i(Je.ribbonPass,3),ar(n.LESS,!0),n.depthMask(!0),n.depthFunc(n.LESS),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.bindVertexArray(null),Ve(`ribbon`),ft&&(ze=!0,Be(`hair`),Y??=si(n,qe,Ja,Ya),Y.draw(ft,X,C?{emissionTarget:C}:void 0),Ve(`hair`)),v?.after&&v.after(C))},Lr=(e,t,n,r)=>(hr=()=>Lr(e,t),We(n,()=>Ar(e,t,void 0,r)),g&&(T=w()),br(),O),Rr,zr=Xi(n,Ga),Br,Vr=()=>{if(Rr!==void 0)return Rr;if(!M())return A=!0,`wait`;Br??=Ji(n,qa,Ga,zr,r);let e=Br.poll();return e===void 0?`wait`:(Rr=e,e)},Hr,Ur,Wr=()=>Ur??=Un(n,qa,Ga,lo),Gr,Kr=()=>Gr??=Un(n,qa,Ga,lo,!0),qr=()=>{if(Hr===void 0)try{Hr=Ba(n,qa,Ga)}catch(e){console.error(e),Hr=null}return Hr},Jr,Yr,Xr=(e,t,r)=>{let i=(e,t)=>{Bt&&(Bt.geometryValid=!1),n.bindTexture(n.TEXTURE_2D,e),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,qa,t,0,n.RGBA,n.FLOAT,null),n.bindTexture(n.TEXTURE_2D,null)};e>rt&&(rt=e,nt=new Float32Array(qa*e*4),i(Ze,e)),t>ot&&(ot=t,at=new Float32Array(qa*t*Xa),i(Qe,t),Pt=void 0),r>ct&&(ct=r,st=new Float32Array(qa*r*4),i(et,r))},Zr=(e,t,r)=>{let i=t.mesh??{},a=t.view;return[e,n.drawingBufferWidth,n.drawingBufferHeight,r,a?.tilt,a?.turn,a?.zoom,a?.center?.x,a?.center?.y,i.cameraFov,i.threadWiden,i.threadMinRadius,i.tuckRatio,t.width]},Qr=function*(e,t,r,i,a){let o=e.levels,s=o.length,c=o[0],l=c.start[c.count]??0,u=c.count,d=n.drawingBufferWidth/i,f=n.drawingBufferHeight/i,p=t.mesh??{},m=zo(p.threadWiden,0),h=zo(p.threadMinRadius,K),g=Wa(p.tuckRatio),_=[];for(let e of o)_.push(cn(e,t,d,f)),yield;let v=Float64Array.from(_,e=>e.zLimit),y=0;for(let e=1;e<s;e+=1)v[e]>v[y]&&(y=e);let b=Vo(_[y].camera,_[y].zoom,_[y].width,i,m,h),x=jt(c),S=Math.max(1,Math.ceil(l*3/qa)),C=Math.max(1,Math.ceil(l/qa)),w=Math.max(1,Math.ceil(Ga*u/qa)),T=qa*S*4,E=qa*C*Xa,D=qa*w*4,O=new Uint32Array(x*s),k=[],A=new Float64Array(6*s);for(let e=0;e<s;e+=1){let t=o[e];A.fill(1/0,6*e,6*e+3),A.fill(-1/0,6*e+3,6*e+6);for(let n=0;n<l;n+=1)for(let r=0;r<3;r+=1){let i=t.center[n*3+r];Number.isFinite(i)&&(i<A[6*e+r]&&(A[6*e+r]=i),i>A[6*e+3+r]&&(A[6*e+3+r]=i))}let n=new Int32Array(t.count);Uo(t,_[e].camera.view,n),k.push(n),Mt(t,n,O,e*x),yield}let j=e.layers?.items??o,M=j.length,N=e.layers?.knots;if(!N){N=new Float32Array(M*u);for(let t=0;t<u;t+=1)for(let n=0;n<M;n+=1)N[t*M+n]=e.stretches[n]}let P=new Int32Array(u);for(let e=0;e<u;e+=1){let t=1;for(;t<M&&N[e*M+t]>N[e*M+t-1];)t+=1;P[e]=t}let F=u>0?c.start[1]-c.start[0]:0,I=F>0;for(let e=0;I&&e<u;e+=1)c.start[e]!==e*F&&(I=!1);I&&c.start[u]!==u*F&&(I=!1);let L=a.createSet(N,M,{points:S,shadow:C,lines:w},l,u,e.stackLift),R=!1;try{let t=new Float32Array(T),o=new Float32Array(E),c=new Float32Array(D);for(let e=0;e<M;e+=1){yield;let r=j[e],{camera:l,zoom:d,width:f}=_[Math.min(e,s-1)],p={pixelScale:d*(l.fov>0?l.eye:1)*i,radius:f/2,widen:m,minRadius:h,fringe:Za,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight,tuck:g};if(t.fill(0),o.fill(0),c.fill(0),!I)Nn(r,t),nn(r,o),Zo(r,t,c,l,p);else{let n=[];for(let t=0;t<u;t+=1)P[t]>e&&n.push(t);for(let e=0;e<n.length;e+=128){let i=n.slice(e,e+128),a=i.length,s={count:a,start:Uint32Array.from({length:a+1},(e,t)=>t*F),center:new Float64Array(a*F*3),shadow:new Float64Array(a*F*2),normal:new Float64Array(a*F*2),lightSide:new Float64Array(a*F)};i.forEach((e,t)=>{let n=e*F;s.center.set(r.center.subarray(n*3,(n+F)*3),t*F*3),s.shadow.set(r.shadow.subarray(n*2,(n+F)*2),t*F*2),s.normal.set(r.normal.subarray(n*2,(n+F)*2),t*F*2),s.lightSide.set(r.lightSide.subarray(n,n+F),t*F)});let u=new Float32Array(a*F*12),d=new Float32Array(a*F*Xa),f=new Float32Array(a*Ga*4);Nn(s,u),nn(s,d),Zo(s,u,f,l,p),i.forEach((e,n)=>{let r=(e-n)*F;t.set(u.subarray(n*F*12,(n+1)*F*12),e*F*12);for(let r=0;r<F;r+=1)t[(e*F+r)*12+7]+=2*(e-n);o.set(d.subarray(n*F*Xa,(n+1)*F*Xa),e*F*Xa);let i=e*Ga*4;c.set(f.subarray(n*Ga*4,(n+1)*Ga*4),i),c[i+9]+=r,c[i+10]+=r}),yield}}for(let[n,r,i]of[[`points`,S,t],[`shadow`,C,o],[`lines`,w,c]])for(let t=0;t<r;t+=16)a.uploadRows(L,n,e,t,Math.min(16,r-t),i),yield}yield;let l=n.createBuffer();if(!l)throw Error(`Unable to create stretch strip buffer`);let d=n.getParameter(n.VERTEX_ARRAY_BINDING);n.bindVertexArray(null);let f=n.getParameter(n.ELEMENT_ARRAY_BUFFER_BINDING);return n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,l),n.bufferData(n.ELEMENT_ARRAY_BUFFER,O,n.STATIC_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,f),n.bindVertexArray(d),R=!0,{key:r,levels:e.stretches,zLimits:v,sides:b,orders:k,boxes:A,strips:O,ribbon:x,stripBuffer:l,set:L,pointRows:S,shadowRows:C,lineRows:w,orderLevel:-1,generation:-1}}finally{R||a.deleteSet(L)}},$r=qa,ei=function*(e,r,i,a,o,s,c){let l=e.gpu,u=l.count,d=l.wire.points,f=u*d,p=e.stretches,m=p.length,h=e.levels[0],_=n.drawingBufferWidth/a,v=n.drawingBufferHeight/a,b=r.mesh??{},x=zo(b.threadWiden,0),S=zo(b.threadMinRadius,K),C=Wa(b.tuckRatio),D=dn(h),O=function*(){let e=globalThis.requestAnimationFrame;if(typeof e!=`function`)return;let t=!1;for(e.call(globalThis,()=>{t=!0});!t;)yield`wait`},k=function*(){for(s.fence();!s.fenceDone();)yield`wait`;for(yield*O();s.pullNext();)yield`wait`},A=function*(){for(;g&&!c.urgent&&(E()||w()-T<3e3);)yield`wait`};if(s.inputsOwner()!==l.inputs)throw Error(`stretchGpu: 線ごとの入力がこの表のものでない`);for(;!M();)yield`wait`;let j=Wr();for(;;){let e=s.programsReady(l.wire.model),t=j.ready();if(e&&t)break;yield`wait`}for(;!y;)yield`wait`;let N=s.mrtPrimes(l.wire.model);if(N.length>0){yield*O();for(let e of N){for(;yield*A(),t.playing?.()===!0;)yield`wait`;e(),yield*O()}}if(yield*A(),s.inputsOwner()!==l.inputs)throw Error(`stretchGpu: 線ごとの入力がこの表のものでない`);s.begin(u,l.wire);let P,F=!1;try{for(let e=0;e<u;e+=$r)s.bound(e,Math.min(u,e+$r));n.flush(),yield;for(let e=0;e<u;e+=$r)yield*A(),s.knots(p,e,Math.min(u,e+$r),l.knots),n.flush(),yield;let e=cn(h,r,_,v,0,D).camera.view;for(let t=0;t<m;t+=1)yield*A(),s.solve(p[t],-1),s.shape(),s.reduceBox(t),s.sort(t,m,e),n.flush(),yield;s.stageBoxes(),s.stageKnots(),yield*k();let t=Float64Array.from(s.readBoxes(m)),c=[];for(let e=0;e<m;e+=1){let n=t[6*e+5];c.push(cn(h,r,_,v,Number.isFinite(n)&&n>0?n:0,D))}let g=Float64Array.from(c,e=>e.zLimit),y=0;for(let e=1;e<m;e+=1)g[e]>g[y]&&(y=e);let b=Vo(c[y].camera,c[y].zoom,c[y].width,a,x,S),w=s.readKnots(),T=m;for(let e=0;e<u;e+=1){let t=1;for(;t<32&&w[e*32+t]>w[e*32+t-1];)t+=1;t>T&&(T=t)}T=Math.min(T,32);let E=new Float32Array(u*T);for(let e=0;e<u;e+=1)for(let t=0;t<T;t+=1)E[e*T+t]=w[e*32+Math.min(t,31)];let O=Math.max(1,Math.ceil(f*3/qa)),M=Math.max(1,Math.ceil(f/qa)),N=Math.max(1,Math.ceil(Ga*u/qa));P=o.createEmptySet(T,{points:O,shadow:M,lines:N},f,u);let I=o.textures(P),L=j.pass();if(!L)throw Error(`stretchGpu: 縁の印の pass を作れない`);let R=new Float32Array(16);for(let e=0;e<T;e+=1){yield*A();let{camera:t,zoom:r,width:i}=c[Math.min(e,m-1)];s.solve(0,e),s.shape(),s.pack(C,l.light,{texture:I.shadow,layer:e,rows:M},e,T),L.run({points:s.basePoints(),lines:s.baseLines(),pointCount:f,lineCount:u},{viewProj:ae(t,R),pixelScale:r*(t.fov>0?t.eye:1)*a,radius:i/2,widen:x,minRadius:S,tuck:C,fringe:Za,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight},{points:I.points,pointRows:O,lines:I.lines,lineRows:N,pointLayer:e,lineLayer:e}),n.flush(),yield}yield*A(),s.writeKnots(I.lineE,I.eRows,T),s.stageOrders(m),s.stageZ(T),yield*k(),yield*A();let z=s.readOrders(m),{z:ee,tops:B}=s.readZ(T),te=s.orderRows(),V=s.takeOrders();return s.end(),F=!0,{key:i,levels:p,zLimits:g,sides:b,orders:z,boxes:t,strips:new Uint32Array,ribbon:0,stripBuffer:null,set:P,pointRows:O,shadowRows:M,lineRows:N,orderLevel:-1,generation:-1,gpu:{orders:V,orderRows:te,knots:E,layers:T,count:u,points:d,z:ee,tops:B}}}finally{F||(P&&o.deleteSet(P),s.end())}},ti=e=>{let t=Jr;t&&t!==e&&(Rr?.deleteSet(t.set),t.stripBuffer&&n.deleteBuffer(t.stripBuffer),t.gpu&&n.deleteTexture(t.gpu.orders)),Xr(e.pointRows,e.shadowRows,e.lineRows),Jr=e,kr&&Rr&&yi(Rr,e)},ni=()=>{let e=Yr;Yr=void 0,e&&e.steps.return(void 0)},ri=e=>!e.band&&l(Xn(e))?.traits?.tablePlay!==!1,ii=(e,t)=>{if(!ri(t))return;let n=e.levels,r=n.length;if(r<2||r>16||e.stretches.length!==r)return;if(e.gpu){let r=qr(),i=n[0];if(!r||e.gpu.count!==i.count||i.count===0||i.start[i.count]!==i.count*e.gpu.wire.points)return;let a=Vr();if(a===`wait`)return`wait`;if(!a)return;let o=tt?.transform??1;return{pass:a,key:Zr(e,t,o),transform:o,gpu:r}}let i=e.layers;if(i&&(i.items.length<2||i.items.length>32||i.knots.length!==i.items.length*n[0].count||i.items.some(e=>e.count!==n[0].count))||!i&&r>32)return;let a=n[0];if(a.count===0||(a.start[a.count]??0)===0)return;let o=Vr();if(o===`wait`)return`wait`;if(!o)return;let s=tt?.transform??1;return{pass:o,key:Zr(e,t,s),transform:s}},ai=(e,t)=>e.length===t.length&&e.every((e,n)=>Object.is(e,t[n])),oi=(e,t,r,i=!1,a=!1)=>{if(n.isContextLost?.())return`refused`;g&&e.gpu&&E();let o=ii(e,t);if(!o)return`refused`;if(o===`wait`)return`pending`;let{pass:s,key:c,transform:l,gpu:u}=o;if(Jr&&ai(Jr.key,c))return ci(Jr,e,t),`ready`;if(Yr&&!ai(Yr.key,c)&&ni(),!Yr){if(u&&u.inputsOwner()!==e.gpu?.inputs)return`refused`;u&&Y&&t.fuzz!==void 0&&t.fuzz.amount>0&&(Y.warmOrderSet(),br(!1));let n={urgent:i||a};Yr={key:c,mode:n,steps:u?ei(e,t,c,l,s,u,n):Qr(e,t,c,l,s)}}let d=Yr;for(d.mode.urgent=i||a;r();){let n;try{n=d.steps.next()}catch(e){throw Yr=void 0,e}if(n.done)return Yr=void 0,ti(n.value),ci(n.value,e,t),en(e.levels[0],n.value.sides,qt),`ready`;if(n.value===`wait`)return`pending`}return`pending`},ci=(e,t,n)=>{let r=n.fuzz;if(!Y||r===void 0||!(Number.isFinite(r.amount)&&r.amount>0))return;let i=e.gpu;Y.prepareOrderSet(e.orders,t.levels[0].count,i?{texture:i.orders,blockRows:i.orderRows}:void 0),i&&br(!1)},li=(e,t)=>{let n=ii(e,t);return n!==void 0&&n!==`wait`&&Jr!==void 0&&ai(Jr.key,n.key)},ui=(e,t)=>{let n=e.length,r=Math.min(e[n-1],Math.max(e[0],Number.isFinite(t)?t:e[0])),i=0;for(let t=1;t<n-1;t+=1)r>=e[t]&&(i=t);let a=e[i+1]-e[i];return{k0:i,f:a>0?Math.min(1,Math.max(0,(r-e[i])/a)):0}},di=()=>{let e=Kr(),t=g&&!e.ready()?`pending`:e.pass();if(t===null)return null;let n=zr.poll();return n===null?null:t===`pending`||n===void 0?`pending`:t},fi=e=>Math.ceil(e*6/qa),pi=(e,t,r)=>{if(n.isContextLost?.()||!li(e,t)||!Rr||!Jr)return!1;let i=di();if(i===`pending`)return r?.(`programs`),`pending`;if(!i)return!1;let a=yi(Rr,Jr);return a===`pending`&&r?.(`targets`),a===`pending`?`pending`:a!==null},mi,hi,gi=(e,t)=>{if(e&&e.rows>=t)return e;let r=e?.texture??n.createTexture();if(r)return n.bindTexture(n.TEXTURE_2D,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,qa,t,0,n.RGBA,n.FLOAT,null),n.bindTexture(n.TEXTURE_2D,null),{texture:r,rows:t}},_i,vi,yi=(e,t)=>{let r=fi(t.set.lineCount);if(_i??=n.getParameter(n.MAX_TEXTURE_SIZE),Math.max(t.pointRows,t.shadowRows,r)>_i||((t.pointRows>rt||t.shadowRows>ot||r>ct||!mi||t.pointRows>mi.rows||!hi||r>hi.rows)&&(n.activeTexture(n.TEXTURE0),Xr(t.pointRows,t.shadowRows,r),mi=gi(mi,t.pointRows),hi=gi(hi,r)),!mi||!hi))return null;let i=mi.texture,a=hi.texture,o=[i,mi.rows,Qe,ot,a,hi.rows,Ze,rt,et,ct];vi&&ai(vi.key,o)||(vi={key:o,status:e.checkSewTargets([i,Qe,a,Ze,et])});let s=vi.status();return s===void 0?`pending`:s?{points:Ze,pointRows:t.pointRows,shadow:Qe,shadowRows:t.shadowRows,lines:et,lineRows:r,basePoints:i,baseLines:a}:null},bi,xi=0,Si=new Float32Array,Ci=(e,t)=>{let r=e.visible.length,i=Math.ceil(2*r/qa),a=i>xi;if(n.activeTexture(n.TEXTURE0),!bi){if(bi=n.createTexture()??void 0,!bi)throw Error(`Unable to create sewing texture`);n.bindTexture(n.TEXTURE_2D,bi),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)}a&&(xi=i,Si=new Float32Array(qa*xi*4));let o=Math.max(Math.fround(Vt(t).plyPitch),Math.fround(1e-6));for(let t=0;t<r;t+=1){let n=t*4;Si[n]=-e.material[t]%o,Si[n+1]=e.length[t],Si[n+2]=e.visible[t],Si[n+3]=0,Si[(r+t)*4]=e.stretch[t]}return on(bi,Si.subarray(0,qa*i*4),i,a),n.bindTexture(n.TEXTURE_2D,null),bi},wi=(e,t,n)=>{if(!ur(n))return!1;hr=()=>wi(e,t,n);try{return Oi(e,t,n)===`drawn`}finally{br()}},Ei=(e,t,r,i,a)=>{if(n.isContextLost?.()||Jr?.key[0]!==e)return`refused`;let o=Oi(e,t,r,i,a);return o===`drawn`&&(hr=()=>Ei(e,t,r,!0)===`drawn`,br()),o},Oi=(e,t,r,i=!0,a)=>{let o=ii(e,r);if(o===`wait`)return a?.(`other`),`pending`;if(!o||!Jr||!ai(Jr.key,o.key))return`refused`;let s=o.pass,c=e.levels[0],l=Jr,u=t.sew,d=u?di():null;if(d===`pending`)return a?.(`programs`),`pending`;if(u){if(!d)return`refused`;if(!i)return`pending`;if(!ur(r))return a?.(`other`),`pending`;let e=le(Xn(r)),t=r.plyNormal?he(e?.name??`standard`):null,n=ge(e,t!==null);if(n===void 0)return a?.(`programs`),`pending`;if(n===null)return`refused`}let f=u?yi(s,l):null;if(f===`pending`)return a?.(`targets`),`pending`;if(u&&!f)return`refused`;let p=u?.frame.stretch??t.lines,m=t.e;if(p){m=-1/0;for(let e=0;e<p.length;e+=1)p[e]>m&&(m=p[e])}let h=ui(l.levels,m),g=l.zLimits[h.k0]+(l.zLimits[h.k0+1]-l.zLimits[h.k0])*h.f;typeof t.zLimit==`number`&&Number.isFinite(t.zLimit)&&(g=t.zLimit);let _,v=r.fuzz;if(!u&&v!==void 0&&Number.isFinite(v.amount)&&v.amount>0){let e=t.e;if(p){e=1/0;for(let t=0;t<p.length;t+=1)p[t]<e&&(e=p[t])}let n=ui(l.levels,e),r=ui(l.levels,m),i=n.k0,a=r.f>0?r.k0+1:r.k0,o=[1/0,1/0,1/0],s=[-1/0,-1/0,-1/0];for(let e=i;e<=a;e+=1)for(let t=0;t<3;t+=1)o[t]=Math.min(o[t],l.boxes[6*e+t]),s[t]=Math.max(s[t],l.boxes[6*e+3+t]);typeof t.zLimit==`number`&&Number.isFinite(t.zLimit)&&(s[2]=t.zLimit),_={lo:o,hi:s}}let y=ui(l.levels,t.e),b=y.f<.5?y.k0:y.k0+1,x=l.gpu,S=c;if(u){if(l.maxLinePoints===void 0){let e=0;for(let t=0;t<c.count;t+=1)e=Math.max(e,c.start[t+1]-c.start[t]);l.maxLinePoints=e}u.needles&&(S={...c,arcOrigin:Float64Array.from(u.frame.material,e=>-e),sew:{visible:u.frame.visible,needles:u.needles}})}return Ar(S,r,{...u?{sewn:!0,box:u.cameraBox}:{},zLimit:g,sides:l.sides,..._?{centerBox:_,orderSet:{orders:l.orders,index:b}}:{},...t.flow?{flow:t.flow}:{},...x?{remap:{texture:x.orders,row0:b*x.orderRows,points:x.points}}:{},prepare:(e,i)=>{if(Qt(c,i.sides,e),!x&&l.stripBuffer&&l.ribbon===bt&&(l.orderLevel!==b||l.generation!==Et)){n.bindVertexArray(qe),n.bindBuffer(n.COPY_READ_BUFFER,l.stripBuffer);let e=Uint32Array.BYTES_PER_ELEMENT;n.copyBufferSubData(n.COPY_READ_BUFFER,n.ELEMENT_ARRAY_BUFFER,b*bt*e,wt*e,bt*e),n.bindBuffer(n.COPY_READ_BUFFER,null),n.bindVertexArray(null),xt.set(l.orders[b]),Tt.set(l.strips.subarray(b*bt,(b+1)*bt)),Et+=1,l.orderLevel=b,l.generation=Et}Pt=void 0;let a=f??{points:Ze,pointRows:l.pointRows,shadow:Qe,shadowRows:l.shadowRows,lines:et,lineRows:l.lineRows};if(u&&d&&f){let e={viewProj:ae(i.camera,Ni),pixelScale:i.pixelScale,radius:i.width/2,widen:i.widen,minRadius:i.minRadius,fringe:Za,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight,tuck:i.tuck},{basePoints:o,baseLines:p}=f;s.interpolate(l.set,t.e,void 0,{...a,points:o,lines:p},{texture:Ci(u.frame,r),stretchBase:c.count,...l.maxLinePoints===void 0?{}:{maxLinePoints:l.maxLinePoints},edge:e}),d.run({points:o,lines:p,pointCount:l.set.pointCount,lineCount:c.count,sewnPoints:l.maxLinePoints??l.set.pointCount},e,a)}else s.interpolate(l.set,t.e,t.lines,a)}}),`drawn`},ki=(e,t,r)=>{if(n.isContextLost?.())return!1;let i=qr();if(!i)return!1;if(t.length<r*2*4)throw Error(`stretchInputs: 入力が短い`);return i.setInputs(e,t,r),!0},Ai=(e,t,n)=>{let r=Jr,i=r?.gpu;if(!r||!i||r.key[0]!==e)return;let a=i.layers,o=i.count,s=i.points,c=i.knots,l=Math.min(4,o),u=new Int32Array(l).fill(-1),d=new Float64Array(l).fill(-1/0),f=new Int32Array(l),p=new Float64Array(l);for(let e=0;e<o;e+=1){let r=t!==void 0&&t.length===o?t[e]:n,s=e*a,m=Math.min(c[s+a-1],Math.max(c[s],Number.isFinite(r)?r:c[s])),h=0;for(let e=1;e<a-1;e+=1)m>=c[s+e]&&c[s+e+1]>c[s+e]&&(h=e);let g=c[s+h],_=c[s+h+1],v=g<=0,y=v?Math.sqrt(Math.max(m,0)):m-g,b=v?Math.sqrt(Math.max(_,0)):_-g,x=b>0?Math.min(1,Math.max(0,y/b)):0,S=i.tops[h*o+e],C=S+(i.tops[(h+1)*o+e]-S)*x;if(!(C>d[l-1]))continue;let w=l-1;for(;w>0&&C>d[w-1];)d[w]=d[w-1],u[w]=u[w-1],f[w]=f[w-1],p[w]=p[w-1],--w;d[w]=C,u[w]=e,f[w]=h,p[w]=x}let m=0;for(let e=0;e<l;e+=1){let t=u[e];if(t<0)continue;let n=f[e]*o*s+t*s,r=n+o*s,a=p[e];for(let e=0;e<s;e+=1){let t=i.z[n+e]+(i.z[r+e]-i.z[n+e])*a;t>m&&(m=t)}}return m},ji=(e,t,n)=>{let r=qr();if(r&&r.inputsOwner()===e.inputs)return r.probe(t,n,e.wire,e.count)},Mi,Ni=new Float32Array(16),Ii=(e,t,r,i,a)=>{let o=e.start[e.count]??0,s=tt?.transform??1,c=n.drawingBufferWidth/s,l=n.drawingBufferHeight/s,u=t.mesh??{},d=zo(u.threadWiden,0),f=zo(u.threadMinRadius,K),{camera:p,zoom:m,width:h,zLimit:g}=cn(e,t,c,l),_=Math.max(1,Math.ceil(o*3/qa)),v=Math.max(1,Math.ceil(o/qa)),y=Math.max(1,Math.ceil(Ga*e.count/qa)),b=new Float32Array(qa*_*4),x=new Float32Array(qa*y*4),S=new Float32Array(qa*v*Xa);Ge(`items`,()=>{Nn(e,b),nn(e,S),Zo(e,b,x,p,{pixelScale:m*(p.fov>0?p.eye:1)*s,radius:h/2,widen:d,minRadius:f,fringe:Za,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight,tuck:i});for(let e=0,t=7;e<o;e+=1,t+=12)b[t]=2*Math.floor(b[t]/2)});let C=Ge(`upload`,()=>{let t=a.setBase(b,_,x,y,o,e.count);return Xr(_,v,y),t});return{key:r,items:e,tuck:i,zLimit:g,box:dn(e),shadow:S,edgeBase:C,pointRows:_,shadowRows:v,lineRows:y,orderView:void 0,orderGeneration:-1}},Li,Ri=(e,t,n,r)=>{if(Li=void 0,!Rt(t))return!1;if(!ur(t))return Li=`frame`,!1;let i=We(r,()=>zi(e,t,n));return i&&(hr=()=>Ri(e,t,n)),br(),i},zi=(e,t,r)=>{if(e.count===0||(e.start[e.count]??0)===0)return!1;let i=Wr();if(g&&!i.ready())return Li=`edge`,!1;let a=i.pass();if(!a)return!1;let o=Wa(t.mesh?.tuckRatio),s=Mi;s&&s.key===r&&s.items===e&&Object.is(s.tuck,o)||(s=Ii(e,t,r,o,a),Mi=s);let c=s;return Ar(e,t,{cameraOnly:!0,zLimit:c.zLimit,box:c.box,prepare:(t,r)=>{Ge(`items`,()=>{(Ft!==c||ft!==r.sides)&&(Qt(e,r.sides,t),Ft=c);let n=c.orderView;n&&c.orderGeneration===Et&&Object.is(n[0],t[2])&&Object.is(n[1],t[6])&&Object.is(n[2],t[10])||(Nt(e,t),c.orderView=[t[2],t[6],t[10]],c.orderGeneration=Et)}),Pt!==c&&(Ge(`upload`,()=>{n.activeTexture(d),n.bindTexture(n.TEXTURE_2D,Qe),n.texSubImage2D(n.TEXTURE_2D,0,0,0,qa,c.shadowRows,n.RGBA,n.FLOAT,c.shadow),n.activeTexture(n.TEXTURE0)}),Pt=c),a.run(c.edgeBase,{viewProj:ae(r.camera,Ni),pixelScale:r.pixelScale,radius:r.width/2,widen:r.widen,minRadius:r.minRadius,tuck:r.tuck,fringe:Za,viewportW:n.drawingBufferWidth,viewportH:n.drawingBufferHeight},{points:Ze,pointRows:c.pointRows,lines:et,lineRows:c.lineRows},!g)}}),!0};return Ut(t),{draw(e,t){Lr(Bo(e),t)},drawTyped(e,t,n,r){return T=w(),Lr(e,t,n,r)},sewProgramsReady:mr,sewHairLimit:e=>dr(e,ye(Xn(e)))?pr(n):1/0,sewTableReady:pi,drawStretch:wi,drawSewStretch:Ei,prepareStretch:oi,whenProgramsSettled:Sr,warmPending:()=>jr!==void 0,cameraPending:()=>Li!==void 0,cameraLinkPending:()=>Li?Li===`frame`?vr():Ur?.ready()===!1:!1,firstImageAt:()=>C,setPassProbe:e=>{we=e,X=!1},stretchReady:li,stretchInputs:ki,stretchGpuUsable:e=>{let t=qr();return t&&e&&M()?(Pr(t,e),Oe(n)&&!n.isContextLost?.()&&Vr()):t&&e&&(k=e),t!==null},stretchTop:Ai,stretchShapeProbe:ji,hairOrderTables:()=>Y?.orderTables()??null,stretchKnots:()=>{let e=Jr,t=e?.gpu;return e&&t?{grid:e.levels,layers:t.layers,count:t.count,knots:t.knots}:void 0},stretchStyleUsable:ri,drawCamera:Ri,resize:Wt,materialNote:()=>{let e=le(lr),t=lr===void 0?void 0:Se.get(lr);return(ze?t?.hairMaterialNote?.():void 0)||(e!==void 0&&(se?q(e.name):e.failed)||(se?It?.strategyUnavailable(lr)??!1:t?.failed()??!1)||se&&(It?.boxWallUnavailable()??!1)?Ht:null)},hairNote:()=>ze&&(Y?.failed()??!1)?nr:null,hairLayerNote:()=>ze&&(Y?.hairLayerMissing()??!1)?rr:null,hairPathNote:()=>{let e=ze&&Y?Y.bodyPath():null;return Y&&e?ir(Y.layerFormat(),e):null}}}function ns(e,t){let n=Number.isFinite(t)&&t>0?t:1;return Number.isInteger(n)?Math.round(e):Math.round(e*n)/n}function rs(e){let{zeroCenter:t,viewportWidth:n,viewportHeight:r,panX:i,panY:a,devicePixelRatio:o}=e,s=t!==void 0&&Number.isFinite(t.x)&&Number.isFinite(t.y),c=s?t.x:n/2,l=s?t.y:r/2,u=ns(n/2+i-c,o),d=ns(r/2+a-l,o);return{offsetX:u,offsetY:d,center:{x:u+c,y:d+l}}}var is=[[`createProgram`,`deleteProgram`],[`createShader`,`deleteShader`],[`createVertexArray`,`deleteVertexArray`],[`createFramebuffer`,`deleteFramebuffer`],[`createRenderbuffer`,`deleteRenderbuffer`],[`createBuffer`,`deleteBuffer`],[`createTexture`,`deleteTexture`],[`fenceSync`,`deleteSync`]];function as(e){let t=new Map,n=is.map(([n,r])=>{let i=new Set,a=e[n],o=e[r];return t.set(n,(...t)=>{let n=a.apply(e,t);return n&&i.add(n),n}),t.set(r,t=>{t&&i.delete(t),o.call(e,t)}),()=>{if(!e.isContextLost())for(let t of i)o.call(e,t);i.clear()}});return{context:new Proxy(e,{get(e,n){if(t.has(n))return t.get(n);let r=Reflect.get(e,n,e);if(typeof r!=`function`)return r;let i=r.bind(e);return t.set(n,i),i}}),release(){e.isContextLost()||e.useProgram(null);for(let e of n)e()}}}var os=5e3,ss=6e4,cs=`textweaving.contextReload`;function ls(){try{return sessionStorage.getItem(cs)===null&&(sessionStorage.setItem(cs,`1`),sessionStorage.getItem(cs)===`1`)}catch{return!1}}function us(){try{sessionStorage.removeItem(cs)}catch{}}function ds(){let e=document.createElement(`canvas`);e.width=e.height=1;try{let t=e.getContext(`webgl2`);if(!t||t.isContextLost())return!1;let n=t.getExtension(`WEBGL_lose_context`);return n?(n.loseContext(),!0):!1}catch{return!1}}function fs(e){let t,n=!1,r=!1,i,a=()=>{n&&e()&&(n=!1,ds()&&ls()?window.location.reload():je(!0))};return{lost(){i!==void 0&&performance.now()-i>=ss&&us(),i=void 0,r||(r=!0,t=window.setTimeout(()=>{t=void 0,n=!0,a()},os))},restored(){window.clearTimeout(t),t=void 0,n=r=!1,je(!1)},check:a,drawn(){i??=performance.now()}}}function ps({marks:e,redraw:t}){let n=!1,r=()=>e.warmPending?.()===!0||e.cameraPending?.()===!0;return{afterDraw(){n=r()},tick(){n&&!r()&&(n=!1,t())},armed:()=>n}}var ms=1e-6;function hs(e,t){let n=e*t;return n>0?n:0}function gs(e,t,n){if(!(e>0))return 0;let r=Math.max(t,n),i=Math.ceil(3*e);return Number.isFinite(i)?Math.min(i,r):r}function _s(e,t){return e===0||t===1/0?1:Math.exp(-(e*e)/(2*t*t))}function vs(e){let t=Number.isFinite(e)?e:0;return{x:Math.cos(t),y:-Math.sin(t)}}function ys(e){let t=Number.isFinite(e)?e:e>0?34e37:0,n=new Float32Array([t]);if(n[0]<t){let e=new Uint32Array(n.buffer);n[0]>0?e[0]+=1:n[0]<0?--e[0]:e[0]=1}return n[0]}function bs(e){let t=e.x.length,n=new Float64Array(t);for(let r=1;r<t;r+=1)n[r]=n[r-1]+Math.hypot(e.x[r]-e.x[r-1],e.y[r]-e.y[r-1]);return n}function xs(e){return Number.isNaN(e)||e<0?0:e}function Ss(e,t,n){let r=e.x.length,i=new Float64Array(r),a=new Int32Array(r);for(let o=0;o<r;o+=1){let s=e.r[o],c=t[o]-n*s,l=t[o]+n*s,u=0,d=r;for(;u<d;){let e=u+d>>1;t[e]<=c?u=e+1:d=e}let f=u-1;for(u=0,d=r;u<d;){let e=u+d>>1;t[e]>=l?d=e:u=e+1}let p=u<r&&t[u]>=l?u:-1;i[o]=f>=0&&p>=0?Math.min(s,Math.max(e.r[f],e.r[p])):s,a[o]=Math.round(i[o]*i[o])}return{rc:i,rc2:a}}function Cs(e,t){let n=e.x.length,r=new Float64Array(n),i=new Float64Array(n);if(n>=2)for(let t=0;t<n;t+=1)t===0?(r[t]=e.x[1]-e.x[0],i[t]=e.y[1]-e.y[0]):t===n-1?(r[t]=e.x[n-1]-e.x[n-2],i[t]=e.y[n-1]-e.y[n-2]):(r[t]=(e.x[t+1]-e.x[t-1])/2,i[t]=(e.y[t+1]-e.y[t-1])/2);let a=new Float64Array(n),o=new Float64Array(n);for(let s=0;s<n;s+=1){let c=e.r[s],l=0,u=0;for(let e=0;e<n;e+=1){let n=t[e]-t[s];if(Math.abs(n)>3*c)continue;let a=Math.exp(-(n*n)/(2*c*c));l+=a*r[e],u+=a*i[e]}let d=Math.hypot(l,u);d>0||(l=r[s],u=i[s],d=Math.hypot(l,u)),a[s]=d>0?l/d:1,o[s]=d>0?u/d:0}return{tx:a,ty:o}}function ws(e,t){let n=Math.floor((e-1)/2),r=0;for(;r<e&&t(r);)r+=1;let i=0;for(;i<e&&t(e-1-i);)i+=1;return{lo:Math.min(r,n),hi:e-Math.min(i,e-1-n),trimHit:r>n||i>e-1-n}}function Ts(e,t){let n=xs(t),r=e.map(e=>{let t=bs(e);return{...Cs(e,t),...Ss(e,t,n)}});return e.map((t,n)=>{let i=t.x.length,a=i=>{let a=t.x[i],o=t.y[i];for(let t=0;t<e.length;t+=1){if(t===n)continue;let i=e[t],s=r[t].rc2;for(let e=0;e<i.x.length;e+=1){let t=a-i.x[e],n=o-i.y[e];if(t*t+n*n<s[e])return!0}}return!1};return{...r[n],...ws(i,a)}})}function Es(e,t){return e<t||e<=1e-6}var Ds=64;function Os(e,t,n,r,i=Ds){let a=[];for(let o=0;o<=i;o+=1){let s=o/i,c=s*s,l=c*s,u=2*l-3*c+1,d=l-2*c+s,f=-2*l+3*c,p=l-c;a.push([u*e[0]+d*t[0]+f*n[0]+p*r[0],u*e[1]+d*t[1]+f*n[1]+p*r[1]])}return a}function ks(e){let{a:t,b:n}=e,r=Math.hypot(n.x-t.x,n.y-t.y),i=[t.tx*r,t.ty*r],a=[n.tx*r,n.ty*r];return{left:Os([t.x-t.ty*t.w,t.y+t.tx*t.w],i,[n.x-n.ty*n.w,n.y+n.tx*n.w],a),right:Os([t.x+t.ty*t.w,t.y-t.tx*t.w],i,[n.x+n.ty*n.w,n.y-n.tx*n.w],a)}}var As=e=>e.left.concat(e.right.slice().reverse());function js(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}function Ms(e,t,n){let r=1/0;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[a],[c,l]=e[i],u=c-o,d=l-s,f=u*u+d*d,p=f>0?((t-o)*u+(n-s)*d)/f:0;p=Math.max(0,Math.min(1,p)),r=Math.min(r,Math.hypot(t-o-p*u,n-s-p*d))}return r}function Ns(e,t){let n=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);for(let r=0;r+1<e.length;r+=1)for(let i=0;i+1<t.length;i+=1){let a=n(t[i],t[i+1],e[r]),o=n(t[i],t[i+1],e[r+1]),s=n(e[r],e[r+1],t[i]),c=n(e[r],e[r+1],t[i+1]);if((a>0&&o<0||a<0&&o>0)&&(s>0&&c<0||s<0&&c>0))return!0}return!1}function Ps(e){if(!Number.isFinite(e))return 0;let t=e;for(;t>=Math.PI/2;)t-=Math.PI;for(;t<-Math.PI/2;)t+=Math.PI;return t}var Fs=e=>Math.acos(Math.max(-1,Math.min(1,e)))*180/Math.PI;function Is(e,t){let n=Int32Array.from({length:e},(e,t)=>t),r=e=>{for(;n[e]!==e;)e=n[e];return e};for(let[e,i]of t){let t=r(e),a=r(i);t!==a&&(t<a?n[a]=t:n[t]=a)}return Int32Array.from({length:e},(e,t)=>r(t))}function Ls(e,t,n,r){let i=1/0,a=1/0,o=-1/0,s=-1/0;for(let t of e)for(let[e,n]of t)e<i&&(i=e),e>o&&(o=e),n<a&&(a=n),n>s&&(s=n);return{x0:Math.max(0,Math.floor(i-t)),y0:Math.max(0,Math.floor(a-t)),x1:Math.min(n-1,Math.ceil(o+t)),y1:Math.min(r-1,Math.ceil(s+t))}}function Rs(e,t){let{mask:n,graph:r,points:i}=e,a=Math.max(0,n.width|0),o=Math.max(0,n.height|0),s=a*o,c=n.data,l=r.strokes,u=l.length,d=t.strokeOverlap===`stack`,f=t.strokeOverlapBack,p=t.strokeOverlapBend,m=e=>{let[t,n]=e,r=l[t],a=i[t];if(!r||!a||r.x.length===0)return null;let o=r.x.length,s=bs(r),c=n===0?a.lo:a.hi-1;if(c<0||c>o-1)return null;let u=n===0?1:-1,d=f*r.r[c],p=c;for(;p>=0&&p<=o-1&&Math.abs(s[p]-s[c])<d;)p+=u;if(p<0||p>o-1)return null;let m=n===0?-1:1;return{x:r.x[p],y:r.y[p],tx:m*a.tx[p],ty:m*a.ty[p],w:r.r[p]}},h=[];r.junctions.forEach((e,t)=>{if(e.kind!==`X`)return;let n=e.under.map(([e,t])=>[e,t]),r={junction:t,over:e.over[0],under:n,fallback:null,bend:null,lower:null,upper:null,trim:`off`,repOver:e.over[0],repUnder:-1};if(h.push(r),e.underMany?r.fallback=`many`:n.length===2?e.underSelf&&(r.fallback=`self`):r.fallback=`no-pair`,r.fallback!==null)return;let i=m(n[0]),a=m(n[1]);if(!i||!a){r.fallback=`section`;return}if(r.lower={a:i,b:{x:a.x,y:a.y,tx:-a.tx,ty:-a.ty,w:a.w}},r.bend=Fs(-(i.tx*a.tx+i.ty*a.ty)),r.bend>=p){r.fallback=`bend`;return}let o=ks(r.lower);Ns(o.left,o.right)&&(r.fallback=`band`)});let g=Int32Array.from({length:u},(e,t)=>t);if(d){let e=h.map((e,t)=>t).filter(e=>h[e].fallback===null),t=e=>[h[e].under[0][0],h[e].under[1][0]],n=Is(u,e.map(t)),r=new Set(e.filter(e=>n[h[e].over]===n[h[e].under[0][0]])),i=e.filter(e=>!r.has(e)),a=Is(u,i.map(t)),o=new Set;for(let e of r){let t=h[e];(a[t.over]===a[t.under[0][0]]||a[t.over]===a[t.under[1][0]])&&o.add(a[t.over])}let s=new Set(i.filter(e=>o.has(a[h[e].under[0][0]])));g=Is(u,i.filter(e=>!s.has(e)).map(t));for(let e of r)h[e].fallback=`transitive`;for(let e of s)h[e].fallback=`component`}for(let e of h)e.repOver=g[e.over],e.repUnder=e.under.length===2?g[e.under[0][0]]:-1;let _=(e,t,n)=>{let r=l[e],a=i[e],o=r.x.length,s=0,c=1/0;for(let e=0;e<o;e+=1){let i=(r.x[e]-t)**2+(r.y[e]-n)**2;i<c&&(c=i,s=e)}return Math.sign(-(t-r.x[s])*a.ty[s]+(n-r.y[s])*a.tx[s])},v=[];for(let e of h){if(!t.strokeOverTrim){e.trim=`off`;continue}if(e.fallback!==null||!e.lower){e.trim=`skip`;continue}let n=As(ks(e.lower)),s=l[e.over],c=i[e.over],u=s.x.length,d=bs(s),m=r.junctions[e.junction],h=0,g=1/0;for(let e=0;e<u;e+=1){let t=(s.x[e]-m.x)**2+(s.y[e]-m.y)**2;t<g&&(g=t,h=e)}let _=e=>{let t=h;for(;js(n,s.x[t],s.y[t]);){if(t+e<0||t+e>u-1)return-1;t+=e}let r=d[t],i=f*s.r[t];for(;t+e>=0&&t+e<=u-1&&Math.abs(d[t]-r)<i;)t+=e;return t},y=_(-1),b=_(1);if(y<0||b<0||y>=b){e.trim=`section`;continue}let x=e=>({x:s.x[e],y:s.y[e],tx:c.tx[e],ty:c.ty[e],w:s.r[e]});if(e.upper={a:x(y),b:x(b)},Fs(e.upper.a.tx*e.upper.b.tx+e.upper.a.ty*e.upper.b.ty)>=p){e.trim=`bend`;continue}let S=As(ks(e.upper)),C=e.upper,w=1.5*Math.max(C.a.w,C.b.w,e.lower.a.w,e.lower.b.w),T=Ls([n,S],w,a,o);e.trim=`applied`,v.push({c:e,top:e.over,lowerPoly:n,upperPoly:S,box:T,inWin:(e,t)=>(e-C.a.x)*C.a.tx+(t-C.a.y)*C.a.ty>=0&&(e-C.b.x)*C.b.tx+(t-C.b.y)*C.b.ty<=0,overlapped:!1})}if(v.length>1){let e=new Int32Array(s).fill(-1);v.forEach((t,n)=>{for(let r=t.box.y0;r<=t.box.y1;r+=1)for(let i=t.box.x0;i<=t.box.x1;i+=1){let o=r*a+i;c[o]&&t.inWin(i,r)&&(e[o]>=0&&e[o]!==n?(t.overlapped=!0,v[e[o]].overlapped=!0):e[o]=n)}})}let y=[];return d&&h.forEach((e,t)=>{if(e.fallback!==null||!e.lower)return;let n=ks(e.lower),r=As(n);y.push({ci:t,c:e,edges:n,poly:r,box:Ls([r],1,a,o)})}),{W:a,H:o,crosses:h,rep:g,plans:v,bands:y,sideOf:_}}function zs(e,t){let n=t[e.under[0][0]]??t[e.under[1][0]]??[1,0],r=t[e.under[1][0]]??n,i=Math.atan2(n[1],n[0]);return{angA:i,delta:Ps(Math.atan2(r[1],r[0])-i)}}function Bs(e,t,n,r,i,a,o,s,c){return{gl:e,x:t,y:n,w:r,h:i,format:a,type:o,out:s,framebuffer:c}}function Vs(e,t){let{gl:n,x:r,y:i,w:a,h:o,format:s,type:c,framebuffer:l}=e,u=l?n.getParameter(n.READ_FRAMEBUFFER_BINDING):null;l&&n.bindFramebuffer(n.READ_FRAMEBUFFER,l);try{n.readPixels(r,i,a,o,s,c,t)}finally{l&&n.bindFramebuffer(n.READ_FRAMEBUFFER,u)}}var Hs=e=>typeof e==`object`&&!!e&&`gl`in e&&`out`in e;function Us(e){if(Array.isArray(e)){for(let t of e)if(!Hs(t)||typeof t.gl?.readPixels!=`function`||typeof t.x!=`number`||typeof t.y!=`number`||typeof t.w!=`number`||typeof t.h!=`number`||typeof t.format!=`number`||typeof t.type!=`number`||!ArrayBuffer.isView(t.out)||![`[object Float32Array]`,`[object Int32Array]`,`[object Uint8Array]`].includes(Object.prototype.toString.call(t.out)))throw Error(`場の計算の読みの求めでない`);return e}if(Hs(e))return[e];throw Error(`場の計算の読みの求めでない`)}function Ws(e){return{gl:e,error:!0}}var Gs=e=>typeof e==`object`&&!!e&&`gl`in e&&`error`in e,Ks=class extends Error{constructor(){super(`場の計算を取り消した`),this.name=`CancelledError`}};function qs(e){return e instanceof Ks||e instanceof Error&&e.name===`CancelledError`}function Js(e){if(e?.aborted)throw new Ks}function Ys(e){let t=e.next();for(;!t.done;){let n=t.value;if(Gs(n)){t=e.next(n.gl.getError());continue}let r=Us(n);try{for(let e of r)Vs(e,e.out)}catch(n){t=e.throw(n);continue}t=e.next(Array.isArray(n)?r.map(e=>e.out):void 0)}return t.value}function Xs(){let e=globalThis.MessageChannel;return typeof e==`function`?new Promise(t=>{let n=new e;n.port1.onmessage=()=>{n.port1.close(),t()},n.port2.postMessage(0)}):new Promise(e=>setTimeout(e,0))}var Zs=new WeakMap;function Qs(e,t,n){if(n&&n.bytes>=t)return n;let r=e.createBuffer();if(!r)throw Error(`読み戻しの buffer が作れない`);let i=Math.max(4,t);e.bindBuffer(e.PIXEL_PACK_BUFFER,r);try{e.bufferData(e.PIXEL_PACK_BUFFER,i,e.STREAM_READ)}catch(t){throw e.deleteBuffer(r),t}finally{e.bindBuffer(e.PIXEL_PACK_BUFFER,null)}return n&&e.deleteBuffer(n.buffer),{buffer:r,bytes:i}}var $s=16;function ec(e){let t=e.getParameter(e.ACTIVE_TEXTURE),n=[];for(let t=0;t<$s;t+=1)e.activeTexture(e.TEXTURE0+t),n.push(e.getParameter(e.TEXTURE_BINDING_2D));return e.activeTexture(t),{fb:e.getParameter(e.FRAMEBUFFER_BINDING),readFb:e.READ_FRAMEBUFFER_BINDING===void 0?void 0:e.getParameter(e.READ_FRAMEBUFFER_BINDING),vao:e.getParameter(e.VERTEX_ARRAY_BINDING),program:e.getParameter(e.CURRENT_PROGRAM),viewport:e.getParameter(e.VIEWPORT),active:t,units:n}}function tc(e,t){e.bindFramebuffer(e.FRAMEBUFFER,t.fb),t.readFb!==void 0&&t.readFb!==t.fb&&e.bindFramebuffer(e.READ_FRAMEBUFFER,t.readFb),e.bindVertexArray(t.vao),e.useProgram(t.program),e.viewport(t.viewport[0],t.viewport[1],t.viewport[2],t.viewport[3]);for(let n=0;n<$s;n+=1)e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,t.units[n]);e.activeTexture(t.active)}async function nc(e,t){for(;;)if(await Xs(),Je()||await X(),e.isContextLost()||e.getSyncParameter(t,e.SYNC_STATUS)===e.SIGNALED)return}async function rc(e){let t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(!t)throw Error(`読み戻しの fence が作れない`);try{e.flush(),await nc(e,t)}finally{e.isContextLost()||e.deleteSync(t)}}function ic(e,t){let n=new Map,r=e.map(e=>{let t=n.get(e.gl);t||(t={bytes:0},n.set(e.gl,t));let r=Math.ceil(t.bytes/4)*4;return t.bytes=r+e.out.byteLength,{req:e,offset:r}});for(let{req:e,offset:i}of r){let{gl:r}=e;if(r.isContextLost())continue;let a=n.get(r),o=a.buffer??=t(r,a.bytes);r.bindBuffer(r.PIXEL_PACK_BUFFER,o);try{Vs(e,i)}finally{r.bindBuffer(r.PIXEL_PACK_BUFFER,null)}}for(let[e,t]of n)t.buffer&&!e.isContextLost()&&(t.saved=ec(e));return{reads:r,contexts:n}}function ac(e){for(let{req:{gl:t,out:n},offset:r}of e.reads){let i=e.contexts.get(t)?.buffer;if(i&&!t.isContextLost()&&n.length!==0){t.bindBuffer(t.PIXEL_PACK_BUFFER,i);try{t.getBufferSubData(t.PIXEL_PACK_BUFFER,r,n,0,n.length)}finally{t.bindBuffer(t.PIXEL_PACK_BUFFER,null)}}}}function oc(e){for(let[t,{saved:n}]of e.contexts)n&&!t.isContextLost()&&tc(t,n)}async function sc(e){let t=new Map;try{let n=ic(e,(e,n)=>{let r=Qs(e,n,Zs.get(e));return Zs.delete(e),t.set(e,r),r.buffer});try{let e=await Promise.allSettled(Array.from(n.contexts,async([e,{buffer:t}])=>{t&&!e.isContextLost()&&await rc(e)}));for(let t of e)if(t.status===`rejected`)throw t.reason;ac(n)}finally{oc(n)}return e.map(e=>e.out)}finally{for(let[e,n]of t){if(e.isContextLost())continue;let t=Zs.get(e);t&&t.bytes>=n.bytes?e.deleteBuffer(n.buffer):(t&&e.deleteBuffer(t.buffer),Zs.set(e,n))}}}function cc(e){try{e.return(void 0)}catch{}throw new Ks}async function lc(e,t){Je()||await X(),t?.aborted&&cc(e);let n=e.next();for(;!n.done;){let r=n.value;if(Gs(r)){n=e.next(r.gl.NO_ERROR);continue}let i=Us(r),a;try{a=i.length===0?[]:await sc(i)}catch(r){t?.aborted&&cc(e),n=e.throw(r);continue}t?.aborted&&cc(e),n=e.next(Array.isArray(r)?a:void 0)}return n.value}async function uc(e){let t=e.length,n=Array(t),r=e.map(()=>new Map),i=t=>{try{cc(e[t].job)}catch(e){n[t]={ok:!1,error:e}}},a=(t,a)=>{let o=e[t].job;try{let s=a();for(;;){if(s.done)return n[t]={ok:!0,value:s.value},null;let a=s.value;if(Gs(a)){s=o.next(a.gl.NO_ERROR);continue}let c=Us(a);if(c.length===0){if(e[t].signal?.aborted)return i(t),null;s=o.next([])}else try{let e=r[t];return{i:t,batch:ic(c,(t,n)=>{let r=Qs(t,n,e.get(t));return e.set(t,r),r.buffer}),returnOutputs:Array.isArray(a)}}catch(n){if(e[t].signal?.aborted)return i(t),null;s=o.throw(n)}}}catch(e){return n[t]={ok:!1,error:e},null}},o=async()=>{let n=[];for(let r=0;r<t;r+=1){if(r>0&&await Xs(),Je()||await X(),e[r].signal?.aborted){i(r);continue}let t=a(r,()=>e[r].job.next());t&&n.push(t)}for(;n.length>0;){let t=new Set;for(let{batch:e}of n)for(let[n,{buffer:r}]of e.contexts)r&&t.add(n);let r=new Map;await Promise.all(Array.from(t,async e=>{if(!e.isContextLost())try{await rc(e)}catch(t){r.set(e,t)}}));let o=[];for(let[t,s]of n.entries()){t>0&&await Xs(),Je()||await X();let n=e[s.i].job,c;try{try{for(let e of s.batch.contexts.keys())if(r.has(e))throw r.get(e);ac(s.batch)}finally{oc(s.batch)}c=()=>n.next(s.returnOutputs?s.batch.reads.map(({req:e})=>e.out):void 0)}catch(e){c=()=>n.throw(e)}if(e[s.i].signal?.aborted){i(s.i);continue}let l=a(s.i,c);l&&o.push(l)}n=o}};try{await o()}finally{for(let e of r)for(let[t,{buffer:n}]of e)t.isContextLost()||t.deleteBuffer(n)}return n.map(e=>e??{ok:!1,error:Error(`場の計算が終わらなかった`)})}var dc=Promise.resolve();function fc(e,t){let n=()=>(Js(t),Je()?e():X().then(()=>(Js(t),e()))),r=dc.then(n,n);return dc=r.catch(()=>void 0),r}var pc=new WeakMap;function mc(e,t){e&&pc.set(e,t)}var hc=new WeakMap;function gc(e,t,n=``){let r=pc.get(t);if(r===void 0)return e.checkFramebufferStatus(e.FRAMEBUFFER);let i=`${r}|${n}`,a=hc.get(e);if(a?.has(i))return e.FRAMEBUFFER_COMPLETE;let o=e.checkFramebufferStatus(e.FRAMEBUFFER);return o===e.FRAMEBUFFER_COMPLETE&&(a||hc.set(e,a=new Set),a.add(i)),o}var _c=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
`,vc=`
const ivec2 NB[8] = ivec2[8](ivec2(-1, -1), ivec2(0, -1), ivec2(1, -1), ivec2(-1, 0), ivec2(1, 0), ivec2(-1, 1), ivec2(0, 1), ivec2(1, 1));
bool inImg(ivec2 q) { return q.x >= 0 && q.y >= 0 && q.x < uSize.x && q.y < uSize.y; }
ivec2 pxAt(int i) { return ivec2(i % uSize.x, i / uSize.x); }
`,yc=`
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
`,bc=`${_c}
uniform highp isampler2D uPtI;
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
${yc}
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
}`,xc=`${_c}
uniform isampler2D uProp;
out int o;
void main() { o = texelFetch(uProp, ivec2(gl_FragCoord.xy), 0).y; }`,Sc=`
uniform isampler2D uPlan;
uniform int uWave;
`,Cc=`${_c}
uniform isampler2D uS;
uniform isampler2D uTp;
${Sc}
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
}`,wc=`${_c}
uniform isampler2D uT;
uniform ivec2 uSize;
${vc}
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
}`,Tc=`${_c}
uniform isampler2D uT;
out int o;
void main() {
  ivec4 v = texelFetch(uT, ivec2(gl_FragCoord.xy), 0);
  o = v.z != 0 ? v.y : v.x;
}`,Ec=`${_c}
uniform isampler2D uS;
uniform isampler2D uFlag;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int s = texelFetch(uS, c, 0).r;
  o = s >= 0 && texelFetch(uFlag, ivec2(s, 0), 0).r != 0 ? c.y * uSize.x + c.x : -1;
}`,Dc=`float depthOf(int v) { return float(v) * (1.0 / 16777216.0); }`,Oc=`${_c}
uniform isampler2D uC;
${Dc}
out int o;
void main() {
  int v = texelFetch(uC, ivec2(gl_FragCoord.xy), 0).r;
  o = v;
  gl_FragDepth = v >= 0 ? depthOf(v) : 1.0;
}`,kc=`${_c}
uniform isampler2D uS;
uniform isampler2D uC;
uniform ivec2 uSize;
uniform ivec4 uRoi;
${vc}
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
}`,Ac=`${_c}
${Dc}
flat in int vVal;
out int o;
void main() {
  o = vVal;
  gl_FragDepth = depthOf(vVal);
}`,jc=`${_c}
uniform isampler2D uC;
uniform ivec2 uSize;
${vc}
out int o;
void main() {
  int v = texelFetch(uC, ivec2(gl_FragCoord.xy), 0).r;
  for (int i = 0; i < 1024 && v >= 0; i++) {
    int w = texelFetch(uC, pxAt(v), 0).r;
    if (w == v) break;
    v = w;
  }
  o = v;
}`,Mc=`${_c}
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
}`,Nc=`${_c}
out int o;
void main() { o = 1; }`,Pc=`${_c}
uniform isampler2D uS;
uniform isampler2D uC;
uniform isampler2D uReach;
uniform isampler2D uTp;
uniform ivec2 uSize;
${Sc}
${vc}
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
}`,Fc=`${_c}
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
}`,Ic=`${_c}
uniform isampler2D uS;
uniform isampler2D uTp;
uniform isampler2D uProp;
${Sc}
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  int s = texelFetch(uS, c, 0).r;
  int tp = texelFetch(uTp, c, 0).r;
  if (tp >= 0 && texelFetch(uPlan, ivec2(1, tp >> 5), 0).y != 0) s = texelFetch(uProp, c, 0).y;
  o = s;
}`,Lc=`${_c}
uniform isampler2D uS;
uniform isampler2D uRep;
out int o;
void main() {
  int s = texelFetch(uS, ivec2(gl_FragCoord.xy), 0).r;
  o = s >= 0 ? texelFetch(uRep, ivec2(s, 0), 0).r : -1;
}`,Rc=`
uniform isampler2D uBand;
uniform int uNBand;
`,zc=`${_c}
uniform isampler2D uL;
uniform isampler2D uH;
uniform int uWave;
${yc}
${Rc}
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
}`,Bc=`${_c}
uniform isampler2D uT;
uniform isampler2D uL;
uniform ivec2 uSize;
${Rc}
${vc}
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
}`,Vc=`${_c}
uniform isampler2D uT;
uniform isampler2D uH;
out int o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  ivec4 v = texelFetch(uT, c, 0);
  o = v.y != 0 ? v.x : texelFetch(uH, c, 0).r;
}`,Hc=`${_c}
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
}`,Uc=`${_c}
uniform isampler2D uH;
uniform highp sampler2D uU;
${Rc}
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
}`,Wc=`${_c}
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
}`,Gc=[[`pred`,null,bc],[`init`,null,xc],[`trimA`,null,Cc],[`move`,null,wc],[`moved`,null,Tc],[`ccInit`,null,Ec],[`ccCopy`,null,Oc],[`ccHook`,kc,Ac],[`ccJump`,null,jc],[`reach`,Mc,Nc],[`island`,null,Pc],[`count`,null,Fc],[`restore`,null,Ic],[`relabel`,null,Lc],[`claim`,null,zc],[`ok`,null,Bc],[`take`,null,Vc],[`u`,null,Hc],[`urange`,null,Uc],[`final`,null,Wc]];function Kc(e){let t=Gc,n={};for(let[r,i,a]of t){let t=e(i,a);if(!t)return null;n[r]=t}return n}function qc(e,t){let n=[];return e.forEach((r,i)=>{let a=0;for(let o=0;o<i;o+=1)t(e[o],r)&&(a=Math.max(a,n[o]+1));n.push(a)}),n}var Jc=e=>[e.c.over,e.c.under[0][0],e.c.under[1][0]];function*Yc(e,t){let{gl:n,passes:r,W:i,H:a,K:o,maxTex:s}=e;if(i*a>1<<24)return`隠れた層の段には mask が大きすぎる(${i}×${a})`;let{texture:c,bind:l}=e,u=n.createRenderbuffer();if(!u)return`renderbuffer が作れない`;e.onRelease(()=>n.deleteRenderbuffer(u)),n.bindRenderbuffer(n.RENDERBUFFER,u),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT32F,i,a),n.bindRenderbuffer(n.RENDERBUFFER,null);let d=new Map,f=()=>n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),p=(t,r,o)=>{if(r!==i||o!==a)return f(),e.target(t,r,o);let s=d.get(t);if(s)n.bindFramebuffer(n.FRAMEBUFFER,s);else{let r=n.createFramebuffer();if(!r)return`framebuffer が作れない`;s=r,e.onRelease(()=>n.deleteFramebuffer(r)),d.set(t,s),n.bindFramebuffer(n.FRAMEBUFFER,s),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,u);let i=gc(n,t,`depth32f`);if(i!==n.FRAMEBUFFER_COMPLETE)return`framebuffer が COMPLETE でない(0x${i.toString(16)})`}return n.viewport(0,0,i,a),null},m=(t,n,r,i)=>(f(),e.drawChanged(t,n,r,i)),h=()=>n.drawArrays(n.TRIANGLES,0,3),g=()=>c(n.R32I,i,a,n.RED_INTEGER,n.INT,null),_=()=>c(n.RGBA32I,i,a,n.RGBA_INTEGER,n.INT,null),v=(e,t,r)=>c(n.RGBA32I,e,t,n.RGBA_INTEGER,n.INT,r),y=e=>n.uniform2i(e.loc(`uSize`),i,a),b=t.plans;for(let e of b)e.overlapped&&(e.c.trim=`split`);let x=b.map((e,t)=>({pl:e,pi:t})).filter(({pl:e})=>!e.overlapped),S=t.bands,C=x.length?x[0].pl.lowerPoly.length:S.length?S[0].poly.length:1,w=2*x.length+S.length,T=Math.max(1,w*C),E=Math.min(1024,s),D=Math.ceil(T/E),O=Math.max(1,b.length),k=Math.max(1,S.length);if(D>s||O>s||k>s)return`隠れた層の段の帯が多すぎる`;let A=new Float32Array(4*E*D),j=0,M=e=>{if(e.length!==C)throw Error(`帯の多角形の頂点の数が揃わない`);let t=j;for(let[t,n]of e)A[4*j]=t,A[4*j+1]=n,j+=1;return t},N=Math.max(1,x.length),P=new Int32Array(12*N),F=new Float32Array(8*N);x.forEach(({pl:t,pi:n},r)=>{let i=M(t.upperPoly),a=M(t.lowerPoly),o=t.c.upper;P.set([t.box.x0,t.box.y0,t.box.x1,t.box.y1],12*r),P.set([i,a,e.starts[t.top],e.counts[t.top]],12*r+4),P.set([n,0,0,0],12*r+8),F.set([o.a.x,o.a.y,o.a.tx,o.a.ty],8*r),F.set([o.b.x,o.b.y,o.b.tx,o.b.ty],8*r+4)});let I=S.map(e=>M(e.poly)),L=c(n.RGBA32F,E,D,n.RGBA,n.FLOAT,A),R=g(),z=p(R,i,a);if(z)return z;{let t=r.pred,i=v(3,N,P),a=c(n.RGBA32F,2,N,n.RGBA,n.FLOAT,F);n.useProgram(t.program),l(t,0,`uPtI`,e.ptITex),l(t,1,`uPoly`,L),l(t,2,`uMask`,e.maskTex),l(t,3,`uTan`,e.tanTex),l(t,4,`uPlanI`,i),l(t,5,`uPlanF`,a),n.uniform1i(t.loc(`uPW`),e.PW),n.uniform1i(t.loc(`uPolyW`),E),n.uniform1i(t.loc(`uPolyN`),C),n.uniform1i(t.loc(`uNPlan`),x.length),h()}let ee=[g(),g(),g()],B=ee[0],te=(...e)=>ee.find(t=>!e.includes(t));if(z=p(B,i,a),z)return z;n.useProgram(r.init.program),l(r.init,0,`uProp`,e.propTex),h();let V=[_(),_()],H=[g(),g(),g(),g()],U={x0:0,y0:0,x1:i-1,y1:a-1},W=e=>{let t={x0:i-1,y0:a-1,x1:0,y1:0};for(let n of e)t.x0=Math.min(t.x0,n.x0),t.y0=Math.min(t.y0,n.y0),t.x1=Math.max(t.x1,n.x1),t.y1=Math.max(t.y1,n.y1);return t.x0<=t.x1&&t.y0<=t.y1?t:U},ne=function*(t,r,o,s,c,l){let u=t[0],d=t[1];for(let e of t){let t=r(e);if(t)return t}let f=Math.max(1,s),h=new Int32Array(4);for(;;){for(let e=0;e<f;e+=1){let e=p(d,i,a);if(e)return e;n.viewport(c.x0,c.y0,c.x1-c.x0+1,c.y1-c.y0+1),o(u);let t=u;u=d,d=t}if(l){let e=yield*l(u,d,h);if(e!==null)return e}else{let t=m(u,d,h);if(typeof t==`string`)return t;if(yield t,n.isContextLost())return e.lostReason;if(h[0]===0)return u}f*=2}},re=new Int32Array(Math.max(1,o)),ie=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,re),G=function*(t,s,c,u){re.fill(0);for(let e of s)re[e]=1;n.bindTexture(n.TEXTURE_2D,ie),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Math.max(1,o),1,n.RED_INTEGER,n.INT,re);let d=H[0],f=null,g=null;for(let e of H){if(g=p(e,i,a),g)return g;n.useProgram(r.ccInit.program),l(r.ccInit,0,`uS`,t),l(r.ccInit,1,`uFlag`,ie),y(r.ccInit),h()}let _=()=>n.viewport(c.x0,c.y0,c.x1-c.x0+1,c.y1-c.y0+1),v=(e,t)=>p(t,i,a)||(_(),n.useProgram(r.ccJump.program),l(r.ccJump,0,`uC`,e),y(r.ccJump),h(),null),b=new Int32Array(4),x=u?.firstCheck;for(;;){for(let e=0;e<6;e+=1){let[e,o]=H.filter(e=>e!==d&&e!==f);if(g=p(e,i,a),!g){_(),n.enable(n.DEPTH_TEST),n.depthMask(!0),n.depthFunc(n.ALWAYS),n.useProgram(r.ccCopy.program),l(r.ccCopy,0,`uC`,d),h(),n.depthFunc(n.LESS);let e=r.ccHook;n.useProgram(e.program),l(e,0,`uS`,t),l(e,1,`uC`,d),y(e),n.uniform4i(e.loc(`uRoi`),c.x0,c.y0,c.x1,c.y1),n.drawArrays(n.POINTS,0,(c.x1-c.x0+1)*(c.y1-c.y0+1)),n.disable(n.DEPTH_TEST)}if(g||(g=v(e,o),g))return g;f=d,d=o}let o=u?.drawCount?.(d);if(typeof o==`string`)return o;let s=m(f,d,b);if(typeof s==`string`)return s;let S=[s];if(o&&S.push(o),x&&S.push(x),yield S.length===1?s:S,n.isContextLost())return e.lostReason;if(x&&x.out[0]!==0)return null;if(x=void 0,b[0]===0)return d}};if(x.length){let s=n.createFramebuffer();if(!s)return`framebuffer が作れない`;e.onRelease(()=>n.deleteFramebuffer(s));let u=n.createFramebuffer();if(!u)return`framebuffer が作れない`;e.onRelease(()=>n.deleteFramebuffer(u));let d=function*(t,i,a){let o=i.length,u=c(n.R32I,o,1,n.RED_INTEGER,n.INT,Int32Array.from(i)),d=c(n.RGBA32F,e.nTiles,o,n.RGBA,n.FLOAT,null),f=c(n.RGBA32F,1,o,n.RGBA,n.FLOAT,null),p=new Float32Array(4*o),m=yield*G(t,i,a,{drawCount:i=>{n.bindFramebuffer(n.FRAMEBUFFER,s);let a=e.target(d,e.nTiles,o);return a||(n.useProgram(r.count.program),l(r.count,0,`uS`,t),l(r.count,1,`uC`,i),l(r.count,2,`uRows`,u),y(r.count),n.uniform1i(r.count.loc(`uTile`),e.tile),n.uniform1i(r.count.loc(`uTilesX`),e.tilesX),h(),a=e.target(f,1,o),a)?a:(n.useProgram(e.sumAll.program),l(e.sumAll,0,`uSrc`,d),n.uniform1i(e.sumAll.loc(`uTiles`),e.nTiles),h(),Bs(n,0,0,1,o,n.RGBA,n.FLOAT,p,s))}});return typeof m==`string`?m:Float32Array.from({length:o},(e,t)=>p[4*t])},f=new Int32Array(8*O),_=qc(x,(e,t)=>Jc(e.pl).some(e=>Jc(t.pl).includes(e)));for(let e=0;e<b.length;e+=1)f.set([0,0,0,0,-1,0,0,0],8*e);x.forEach(({pl:e,pi:n},r)=>{let i=e.c,a=t.sideOf(e.top,i.lower.a.x,i.lower.a.y);f.set([e.top,i.under[0][0],i.under[1][0],a,_[r],0,0,0],8*n)});let S=v(2,O,f),C=()=>{n.bindTexture(n.TEXTURE_2D,S),n.texSubImage2D(n.TEXTURE_2D,0,0,0,2,O,n.RGBA_INTEGER,n.INT,f)},w=()=>{C();let t=te(B),o=p(t,i,a);if(o)return o;let s=r.restore;return n.useProgram(s.program),l(s,0,`uS`,B),l(s,1,`uTp`,R),l(s,2,`uProp`,e.propTex),l(s,3,`uPlan`,S),h(),B=t,null},T=[...new Set(x.flatMap(({pl:e})=>Jc(e)))].filter(e=>e>=0&&e<o),E=new Map;for(let t of T){let n=x.filter(({pl:e})=>Jc(e).includes(t)).map(({pl:e})=>e.box),r=e.strokeBoxes[t];if(r){let t=e.propSteps;n.push({x0:Math.max(0,r[0]-t),y0:Math.max(0,r[1]-t),x1:Math.min(i-1,r[2]+t),y1:Math.min(a-1,r[3]+t)})}E.set(t,W(n))}let D=e=>W(e.map(e=>E.get(e))),k=new Map;{let e=yield*d(B,T,D(T));if(typeof e==`string`)return e;T.forEach((t,n)=>k.set(t,e[n]))}let A=new Int32Array(Math.max(1,o)),j=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,A),M=g(),N=Math.max(..._)+1;for(let t=0;t<N;t+=1){let s=x.filter((e,n)=>_[n]===t),c=e=>{l(e,7,`uPlan`,S),n.uniform1i(e.loc(`uWave`),t)},g=1;for(let{pl:e}of s)g=Math.max(g,e.box.x1-e.box.x0+e.box.y1-e.box.y0+2);let v=B,b=te(B),C=[...new Set(s.map(({pl:e})=>e.top))].filter(e=>e>=0&&e<o),T=D(C),E=yield*ne(V,e=>{let t=p(e,i,a);if(t)return t;let o=r.trimA;return n.useProgram(o.program),l(o,0,`uS`,v),l(o,1,`uTp`,R),c(o),h(),null},e=>{n.useProgram(r.move.program),l(r.move,0,`uT`,e),y(r.move),h()},Math.min(g,24),W(s.map(({pl:e})=>e.box)),function*(e,t,o){let s=m(e,t,o,u);return typeof s==`string`?s:p(b,i,a)||(n.useProgram(r.moved.program),l(r.moved,0,`uT`,e),h(),yield*G(b,C,T,{firstCheck:s}))});if(typeof E==`string`)return E;A.fill(0);for(let{pl:e}of s)e.top>=0&&e.top<o&&(A[e.top]=1);if(n.bindTexture(n.TEXTURE_2D,j),n.texSubImage2D(n.TEXTURE_2D,0,0,0,Math.max(1,o),1,n.RED_INTEGER,n.INT,A),z=p(M,i,a),z)return z;n.clearBufferiv(n.COLOR,0,new Int32Array([0,0,0,0]));{let t=r.reach;n.useProgram(t.program),l(t,0,`uPtI`,e.ptITex),l(t,1,`uS`,b),l(t,2,`uC`,E),l(t,3,`uRole`,j),n.uniform1i(t.loc(`uPW`),e.PW),y(t),n.drawArrays(n.POINTS,0,e.P)}let O=te(B,b);if(z=p(O,i,a),z)return z;{let e=r.island;n.useProgram(e.program),l(e,0,`uS`,b),l(e,1,`uC`,E),l(e,2,`uReach`,M),l(e,3,`uTp`,R),y(e),c(e),h()}let N=[...new Set(s.flatMap(({pl:e})=>Jc(e)))].filter(e=>e>=0&&e<o),P=yield*d(O,N,D(N));if(typeof P==`string`)return P;let F=new Map(N.map((e,t)=>[e,P[t]]));B=O;let I=!1;for(let{pl:e,pi:t}of s){let n=Jc(e).filter(e=>e>=0&&e<o);if(n.some(e=>F.get(e)>k.get(e)))e.c.trim=`split`,f[8*t+5]=1,I=!0;else for(let e of n)k.set(e,F.get(e))}if(I){let e=w();if(e)return e}}let P=new Set(b.filter(e=>e.c.trim===`split`).map(e=>e.c.over)),F=!1;for(let{pl:e,pi:t}of x)e.c.trim===`applied`&&P.has(e.c.over)&&(e.c.trim=`split`,f[8*t+5]=1,F=!0);if(F){let e=w();if(e)return e}}let ae=g();{let e=c(n.R32I,Math.max(1,o),1,n.RED_INTEGER,n.INT,o?Int32Array.from(t.rep):new Int32Array(1));if(z=p(ae,i,a),z)return z;n.useProgram(r.relabel.program),l(r.relabel,0,`uS`,B),l(r.relabel,1,`uRep`,e),h()}let oe=[g(),g()],K=oe[0];if(z=p(K,i,a),z)return z;n.clearBufferiv(n.COLOR,0,new Int32Array([-1,-1,-1,-1]));let se=c(n.RGBA32F,i,a,n.RGBA,n.FLOAT,null),ce=c(n.RGBA32F,1,k,n.RGBA,n.FLOAT,null);if(S.length){let e=qc(S,(e,t)=>e.c.repOver===t.c.repOver&&e.box.x0<=t.box.x1&&t.box.x0<=e.box.x1&&e.box.y0<=t.box.y1&&t.box.y0<=e.box.y1),t=new Int32Array(8*k);S.forEach((n,r)=>{t.set([n.box.x0,n.box.y0,n.box.x1,n.box.y1],8*r),t.set([I[r],n.c.repOver,n.c.repUnder,e[r]],8*r+4)});let o=v(2,k,t),u=Math.max(...e)+1;for(let t=0;t<u;t+=1){let s=1;S.forEach((n,r)=>{e[r]===t&&(s=Math.max(s,n.box.x1-n.box.x0+n.box.y1-n.box.y0+2))});let c=K,u=yield*ne(V,e=>{let s=p(e,i,a);if(s)return s;let u=r.claim;return n.useProgram(u.program),l(u,0,`uL`,ae),l(u,1,`uH`,c),l(u,2,`uPoly`,L),l(u,3,`uBand`,o),n.uniform1i(u.loc(`uPolyW`),E),n.uniform1i(u.loc(`uPolyN`),C),n.uniform1i(u.loc(`uNBand`),S.length),n.uniform1i(u.loc(`uWave`),t),h(),null},e=>{let t=r.ok;n.useProgram(t.program),l(t,0,`uT`,e),l(t,1,`uL`,ae),l(t,2,`uBand`,o),y(t),h()},Math.min(s,24),W(S.filter((n,r)=>e[r]===t).map(e=>e.box)));if(typeof u==`string`)return u;let d=K===oe[0]?oe[1]:oe[0];if(z=p(d,i,a),z)return z;n.useProgram(r.take.program),l(r.take,0,`uT`,u),l(r.take,1,`uH`,K),h(),K=d}let d=S[0].edges.left.length,f=Math.min(1024,s),m=Math.ceil(Math.max(1,S.length*d)/f);if(m>s)return`隠れた層の段の帯が多すぎる`;let g=new Float32Array(4*f*m);S.forEach((e,t)=>{if(e.edges.left.length!==d)throw Error(`帯の中心線の点の数が揃わない`);for(let n=0;n<d;n+=1){let r=t*d+n;g[4*r]=(e.edges.left[n][0]+e.edges.right[n][0])/2,g[4*r+1]=(e.edges.left[n][1]+e.edges.right[n][1])/2}});let _=c(n.RGBA32F,f,m,n.RGBA,n.FLOAT,g);if(z=p(se,i,a),z||(n.useProgram(r.u.program),l(r.u,0,`uH`,K),l(r.u,1,`uCl`,_),n.uniform1i(r.u.loc(`uClW`),f),n.uniform1i(r.u.loc(`uClN`),d),h(),z=p(ce,1,S.length),z))return z;n.useProgram(r.urange.program),l(r.urange,0,`uH`,K),l(r.urange,1,`uU`,se),l(r.urange,2,`uBand`,o),h()}let le=V[0];if(z=p(le,i,a),z)return z;{let t=r.final;n.useProgram(t.program),l(t,0,`uS`,B),l(t,1,`uL`,ae),l(t,2,`uH`,K),l(t,3,`uProp`,e.propTex),l(t,4,`uU`,se),l(t,5,`uRange`,ce),h()}return f(),{tex:le,bands:S}}var Xc=4096;function Zc(e,t,n,r){let i=Math.max(n-e,r-t)+1,a=16;for(;a>1&&i*a>16384;)a/=2;return a}function Qc(e){return e.map(e=>Int32Array.from(e.r,e=>Math.round(e*e)))}var $c=(e,t)=>{let n=e.x.length;return Math.hypot(e.x[0]-t.x,e.y[0]-t.y)<=Math.hypot(e.x[n-1]-t.x,e.y[n-1]-t.y)?0:1};function el(e,t){let{mask:n,strokes:r,junctions:i,points:a}=e,o=n.width,s=n.height,c=Number.isFinite(t.strokeTBack)&&t.strokeTBack>0?t.strokeTBack:t.strokeTBack===1/0?1/0:0,l=t.strokeCornerMinSep,u=t.strokeOverlapBend,d=[],f=[],p={verts:new Int32Array,ends:[],k0:-1,k1:-1,jx:0,jy:0,nx:0,ny:0};return i.forEach((e,t)=>{if(e.kind!==`T`)return;let n={junction:t,kind:e.over.length>0?`T`:`corner`,fallback:null},i=d.length;if(d.push(n),n.kind===`T`){if(e.over.length>1){n.fallback=`over-many`;return}let t=e.over[0],l=r[t],d=a[t],m=[...new Set(e.ending)].filter(e=>e!==t&&e>=0&&e<r.length);if(!l||!d||m.length===0){n.fallback=`section`;return}let h=l.x.length,g=bs(l),_=0,v=1/0;for(let t=0;t<h;t+=1){let n=(l.x[t]-e.x)**2+(l.y[t]-e.y)**2;n<v&&(v=n,_=t)}let y=e=>e>=d.lo&&e<d.hi;if(!y(_)){n.fallback=`section`;return}let b=[];for(let t of m){let i=r[t],o=a[t];if(o.hi<=o.lo){n.fallback=`swallow`;return}let s=$c(i,e)===0?o.lo:o.hi-1;b.push({x:i.x[s],y:i.y[s],tx:o.tx[s],ty:o.ty[s],w:i.r[s]})}let x=e=>b.some(t=>Math.abs(-(l.x[e]-t.x)*t.ty+(l.y[e]-t.y)*t.tx)<t.w),S=e=>{let t=_;for(;x(t);){if(!y(t+e))return-1;t+=e}let n=g[t],r=c*l.r[t];for(;Math.abs(g[t]-n)<r;){if(!y(t+e))return-1;t+=e}return t},C=S(-1),w=S(1);if(C<0||w<0||C>=w){n.fallback=`section`;return}let T=e=>({x:l.x[e],y:l.y[e],tx:d.tx[e],ty:d.ty[e],w:l.r[e]}),E=T(C),D=T(w);if(Fs(E.tx*D.tx+E.ty*D.ty)>=u){n.fallback=`bend`;return}let O=As(ks({a:E,b:D}));for(let e of m){let t=r[e],i=!1;for(let e=0;e<t.x.length&&!i;e+=1)!js(O,t.x[e],t.y[e])&&Ms(O,t.x[e],t.y[e])>=1&&(i=!0);if(!i){n.fallback=`swallow`;return}}let k=Ls([O],1,o,s);if(k.x0>k.x1||k.y0>k.y1){n.fallback=`section`;return}let A=Zc(k.x0,k.y0,k.x1,k.y1),j=new Int32Array(2*O.length);O.forEach(([e,t],n)=>{j[2*n]=Math.round((e-k.x0)*A),j[2*n+1]=Math.round((t-k.y0)*A)}),f.push({...p,ci:i,kind:`T`,...k,q:A,verts:j,ends:m});return}let m=e.ending;if(m.length!==2){n.fallback=`ending-many`;return}let[h,g]=m;if(h===g||!r[h]||!r[g]){n.fallback=`sep`;return}let _=[];for(let t of m){let i=r[t],o=a[t];if(o.hi<=o.lo){n.fallback=`sep`;return}let s=$c(i,e),c=s===0?o.lo:o.hi-1,l=s===0?1:-1,u=l*o.tx[c],d=l*o.ty[c],f=Math.hypot(u,d);if(!(f>0)){n.fallback=`sep`;return}_.push([u/f,d/f])}if(!(Fs(_[0][0]*_[1][0]+_[0][1]*_[1][1])/2>=l)){n.fallback=`sep`;return}let v=_[0][0]+_[1][0],y=_[0][1]+_[1][1],b=Math.hypot(v,y);b>1e-9||(v=-_[0][1],y=_[0][0],b=1);let x=-y/b,S=v/b,C=_[0][0]*x+_[0][1]*S>=0?1:-1,w=0;for(let e of m)for(let t of r[e].r)t>w&&(w=t);let T=2*w,E={x0:Math.max(0,Math.floor(e.x-T)),y0:Math.max(0,Math.floor(e.y-T)),x1:Math.min(o-1,Math.ceil(e.x+T)),y1:Math.min(s-1,Math.ceil(e.y+T))};if(E.x0>E.x1||E.y0>E.y1){n.fallback=`sep`;return}let D=Zc(E.x0,E.y0,E.x1,E.y1);f.push({...p,ci:i,kind:`corner`,...E,q:D,k0:h,k1:g,jx:Math.round((e.x-E.x0)*D),jy:Math.round((e.y-E.y0)*D),nx:Math.round(x*C*Xc),ny:Math.round(S*C*Xc)})}),{cuts:d,raster:f}}function tl(e,t,n){let r=[],i=[],a=new Map;for(let t of e.crosses){if(t.fallback!==null||!(t.repUnder>=0)||t.repOver===t.repUnder)continue;let e=`${t.repOver},${t.repUnder}`;a.has(e)||(a.set(e,r.length),r.push(t.repOver),i.push(t.repUnder))}let o=e.width*e.height,s=new Int32Array(o).fill(-1);if(r.length>0)for(let t=0;t<o;t+=1){let n=t<e.hidden.length?e.hidden[t]:-1;if(n<0)continue;let r=a.get(`${e.label[t]},${n}`);r!==void 0&&(s[t]=r)}return{strokeOf:Int32Array.from(n),over:Int32Array.from(r),under:Int32Array.from(i),width:e.width,height:e.height,scale:t,pair:s}}function nl(e){return Number.isFinite(e)&&e>=0?e:1}function rl(e){let{center:t,start:n,count:r}=e,i=e.candidates,a=r>0?n[r]:0,o=2*e.radius,s=new Int32Array(a),c=new Int32Array(a).fill(-1),l=new Int32Array(a),u=new Int32Array(a),d=new Int32Array(a).fill(-1),f=[];for(let e=0;e<r;e+=1){let r=e<i.strokeOf.length?i.strokeOf[e]:-1;for(let a=n[e];a<n[e+1];a+=1){if(s[a]=e,r<0)continue;let n=Math.floor(t[a*3]*i.scale),o=Math.floor(t[a*3+1]*i.scale);if(!(n>=0&&o>=0&&n<i.width&&o<i.height))continue;let p=i.pair[o*i.width+n];p>=0&&p<i.over.length&&i.under[p]===r&&i.over[p]!==r&&(c[a]=p,l[a]=n,u[a]=o,d[a]=i.over[p],f.push(a))}}let p=o*o,m=o>1?o:1,h=new Map;for(let e of f){let n=`${Math.floor(t[e*3]/m)},${Math.floor(t[e*3+1]/m)}`,r=h.get(n);r||h.set(n,r=[]),r.push(e)}let g=new Int32Array(a+1),_=[],v=Array.from({length:r},()=>[]),y=new Int32Array(r).fill(-1),b=new Set;for(let e=0;e<a;e+=1)d[e]>=0&&b.add(d[e]);let x=Number.isFinite(p)&&p>=0;for(let e=0;e<r;e+=1){let r=e<i.strokeOf.length?i.strokeOf[e]:-1,a=n[e],o=n[e+1]-1;for(let n=a;n<=o;n+=1){if(g[n]=_.length,r<0||!x||!b.has(r)||n===a||n===o)continue;let i=t[n*3],c=t[n*3+1];if(!Number.isFinite(i)||!Number.isFinite(c))continue;let l=Math.floor(i/m),u=Math.floor(c/m);for(let n=u-1;n<=u+1;n+=1)for(let a=l-1;a<=l+1;a+=1){let o=h.get(`${a},${n}`);if(o)for(let n of o){if(d[n]!==r)continue;let a=s[n];if(a===e)continue;let o=i-t[n*3],l=c-t[n*3+1];o*o+l*l>p||(_.push(n),y[a]!==e&&(y[a]=e,v[e].push(a)))}}}}g[a]=_.length;let S=new Int32Array(r),C=il(r,v),w=0;for(let e=0;e<r;e+=1)C[e]&&(w+=1);let T=new Int32Array(r),E=Array.from({length:r},()=>[]);for(let e=0;e<r;e+=1)if(!C[e])for(let t of v[e])C[t]||(T[e]+=1,E[t].push(e));let D=[];for(let e=0;e<r;e+=1)!C[e]&&T[e]===0&&D.push(e);let O=0;for(let e=0;e<D.length;e+=1){let t=D[e];for(let e of E[t])S[t]+1>S[e]&&(S[e]=S[t]+1),--T[e],T[e]===0&&D.push(e);S[t]>O&&(O=S[t])}for(let e=0;e<r;e+=1)C[e]&&(S[e]=-1);let k=new Int32Array(a+1),A=[];for(let e=0;e<a;e+=1)if(k[e]=A.length,!C[s[e]])for(let t=g[e];t<g[e+1];t+=1){let e=_[t];C[s[e]]||A.push(e)}return k[a]=A.length,{P:a,q:nl(e.press),twoR:o,stitchOf:s,candPair:c,candPx:l,candPy:u,nbrStart:k,nbr:Int32Array.from(A),layer:S,undetermined:w,maxLayer:O}}function il(e,t){let n=new Int32Array(e).fill(-1),r=new Int32Array(e),i=new Uint8Array(e),a=new Uint8Array(e),o=[],s=0;for(let c=0;c<e;c+=1){if(n[c]>=0)continue;let e=[[c,0]];for(n[c]=r[c]=s++,o.push(c),i[c]=1;e.length>0;){let c=e[e.length-1],l=c[0];if(c[1]<t[l].length){let a=t[l][c[1]];c[1]+=1,n[a]<0?(n[a]=r[a]=s++,o.push(a),i[a]=1,e.push([a,0])):i[a]&&n[a]<r[l]&&(r[l]=n[a])}else{if(e.pop(),e.length>0){let t=e[e.length-1][0];r[l]<r[t]&&(r[t]=r[l])}if(r[l]===n[l]){let e=[],t;do t=o.pop(),i[t]=0,e.push(t);while(t!==l);if(e.length>1)for(let t of e)a[t]=1}}}}return a}function al(e,t){let n=Math.ceil(e*t)+1;return Number.isFinite(n)&&n>0?Math.min(n,4096):1}var ol=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
`,sl=`
uniform highp sampler2D uPts;
uniform highp sampler2D uInfo;
vec4 infoOf(int row) { return texelFetch(uInfo, ivec2(row, 0), 0); }
vec4 ptOf(int i, int row) { return texelFetch(uPts, ivec2(i, row), 0); }
`,cl=`${ol}${sl}${`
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
}`,ll=`${ol}${sl}
uniform highp sampler2D uNear;
uniform int uChunk;
uniform int uAffineDelta;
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
    // 変位を直接足し、収束付近で二つの大きな和を引く誤差を抑える。
    vec2 b = uAffineDelta == 1 ? m.xy - ptOf(i, q.y).xy : m.xy - c;
    if (g == 0) acc += vec4(1.0, a.x, a.y, a.x * a.x);
    else if (g == 1) acc += vec4(a.x * a.y, a.y * a.y, b.x, b.y);
    else acc += vec4(a.x * b.x, a.y * b.x, a.x * b.y, a.y * b.y);
  }
  o = acc;
}`,ul={similarity:0,affine:1,affineInfo:2},dl=`${ol}${sl}
uniform highp sampler2D uCenterOrState;
uniform int uMode;
out vec4 o;
void similarityCenter() {
  int row = int(gl_FragCoord.x);
  int n = int(infoOf(row).x);
  if (n < 5 || texelFetch(uCenterOrState, ivec2(row, 0), 0).y > 0.5) {
    o = vec4(0.0);
    return;
  }
  // 先頭の点を原点にして、点の順に補償和を取る。遠い座標でも中心の丸めを抑える。
  vec2 origin = ptOf(0, row).xy;
  vec2 sum = vec2(0.0);
  vec2 err = vec2(0.0);
  for (int i = 1; i < n; i++) {
    vec2 d = (ptOf(i, row).xy - origin) - err;
    vec2 next = sum + d;
    err = (next - sum) - d;
    sum = next;
  }
  o = vec4(float(n), origin + sum / float(n), 0.0);
}

// 字全体の中心。空行は足し算に参加しない。
void affineCenter() {
  o = vec4(0.0);
  if (int(texelFetch(uCenterOrState, ivec2(0), 0).w) % 4 != 0) return;
  int rows = textureSize(uInfo, 0).x;
  vec2 origin = vec2(0.0), sum = vec2(0.0), err = vec2(0.0);
  int count = 0;
  for (int row = 0; row < rows; row++) {
    int n = int(infoOf(row).x);
    if (n == 0) continue;
    if (count == 0) origin = ptOf(0, row).xy;
    count += n;
    for (int i = 0; i < n; i++) {
      vec2 d = (ptOf(i, row).xy - origin) - err;
      vec2 next = sum + d;
      err = (next - sum) - d;
      sum = next;
    }
  }
  if (count > 0) o = vec4(float(count), origin + sum / float(count), 0.0);
}

void main() {
  if (uMode == ${ul.similarity}) similarityCenter();
  else if (uMode == ${ul.affine}) affineCenter();
  else {
    vec4 c = texelFetch(uCenterOrState, ivec2(0), 0);
    o = vec4(c.x > 0.0 ? infoOf(int(gl_FragCoord.x)).x : 0.0, c.yz, 0.0);
  }
}`,fl=`${ol}${sl}
uniform int uNormal;
out vec4 o;
void main() {
  ivec2 q = ivec2(gl_FragCoord.xy);
  int n = int(infoOf(q.y).x);
  if (q.x >= n) {
    o = vec4(0.0);
    return;
  }
  vec2 d = ptOf(min(n - 1, q.x + 3), q.y).xy - ptOf(max(0, q.x - 3), q.y).xy;
  float len = length(d);
  vec2 t = len > 0.0 ? d / len : vec2(0.0);
  o = vec4(ptOf(q.x, q.y).xy, uNormal == 1 ? vec2(-t.y, t.x) : t);
}`,pl=`
vec2 icpLinear(vec2 ab, vec2 p) {
  return vec2(ab.x * p.x - ab.y * p.y, ab.y * p.x + ab.x * p.y);
}
vec2 icpMove(vec4 delta, vec2 p, vec2 center) {
  return icpLinear(delta.xy, p - center) + delta.zw;
}
`,ml=`${ol}${sl}${pl}
uniform highp sampler2D uSums;
uniform highp sampler2D uState;
uniform int uChunk;
layout(location = 0) out vec4 oDelta;
layout(location = 1) out vec4 oState;
void main() {
  int row = int(gl_FragCoord.x);
  vec4 info = infoOf(row);
  int n = int(info.x);
  float applied = texelFetch(uState, ivec2(row, 0), 0).x;
  // 変位 0 は恒等変換。対応不足・解なし・停止済みの行は適用回数を進めない。
  oDelta = vec4(0.0);
  oState = vec4(applied, 1.0, 0.0, 0.0);
  if (n == 0) return;

  vec4 s0 = vec4(0.0), s1 = vec4(0.0), s2 = vec4(0.0);
  int chunks = (n + uChunk - 1) / uChunk;
  for (int ch = 0; ch < chunks; ch++) {
    s0 += texelFetch(uSums, ivec2(3 * ch, row), 0);
    s1 += texelFetch(uSums, ivec2(3 * ch + 1, row), 0);
    s2 += texelFetch(uSums, ivec2(3 * ch + 2, row), 0);
  }
  float count = s0.x;
  if (10 * int(count) < max(50, 3 * n)) return;
  vec2 aMean = s0.yz / count;
  vec2 bMean = s1.zw / count;
  float saa = s0.w + s1.y - count * dot(aMean, aMean);
  if (!(saa >= 1e-9)) return;
  float sxx = s2.x + s2.w - count * dot(aMean, bMean);
  float sxy = s2.z - s2.y - count * (aMean.x * bMean.y - aMean.y * bMean.x);
  // a - 1 を直接求め、絶対座標で変換前後の点を引かずに move を測る。
  vec2 ab = vec2(sxx - saa, sxy) / saa;
  vec4 delta = vec4(ab, (bMean - aMean) - icpLinear(ab, aMean));
  if (any(isnan(delta)) || any(isinf(delta))) return;
  float move2 = 0.0;
  for (int i = 0; i < n; i++) {
    vec2 d = icpMove(delta, ptOf(i, row).xy, info.yz);
    move2 = max(move2, dot(d, d));
  }
  oDelta = delta;
  oState = vec4(applied + 1.0, move2 < 1e-8 ? 1.0 : 0.0, 0.0, 0.0);
}`,hl=`
uniform highp sampler2D uAffineState;
int affineState() { return int(texelFetch(uAffineState, ivec2(0), 0).w); }
`,gl=`${ol}${sl}
uniform highp sampler2D uSums;
uniform int uChunk;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
layout(location = 2) out vec4 o2;
void main() {
  o0 = vec4(0.0); o1 = vec4(0.0); o2 = vec4(0.0);
  for (int row = 0; row < textureSize(uInfo, 0).x; row++) {
    int chunks = (int(infoOf(row).x) + uChunk - 1) / uChunk;
    if (chunks == 0) continue;
    vec4 s0 = vec4(0.0), s1 = vec4(0.0), s2 = vec4(0.0);
    for (int ch = 0; ch < chunks; ch++) {
      s0 += texelFetch(uSums, ivec2(3 * ch, row), 0);
      s1 += texelFetch(uSums, ivec2(3 * ch + 1, row), 0);
      s2 += texelFetch(uSums, ivec2(3 * ch + 2, row), 0);
    }
    o0 += s0; o1 += s1; o2 += s2;
  }
}`,_l=`
vec2 affineMove(vec3 x, vec3 y, vec2 p, vec2 center) {
  vec3 a = vec3(p - center, 1.0);
  return vec2(dot(x, a), dot(y, a));
}
`,vl=`${ol}${sl}${hl}${_l}
uniform highp sampler2D uCenter;
uniform highp sampler2D uSum0;
uniform highp sampler2D uSum1;
uniform highp sampler2D uSum2;
uniform float uReach;
layout(location = 0) out vec4 oX;
layout(location = 1) out vec4 oY;
void main() {
  int state = affineState();
  int applied = state / 4;
  oX = vec4(0.0);
  oY = vec4(0.0, 0.0, 0.0, float(state));
  if (state % 4 != 0) return;
  oY.w = float(4 * applied + 1);

  vec4 s0 = texelFetch(uSum0, ivec2(0), 0);
  vec4 s1 = texelFetch(uSum1, ivec2(0), 0);
  vec4 s2 = texelFetch(uSum2, ivec2(0), 0);
  if (!(s0.x >= 6.0)) return;
  oY.w = float(4 * applied + 2);
  vec3 m[3];
  m[0] = vec3(s0.w, s1.x, s0.y);
  m[1] = vec3(s1.x, s1.y, s0.z);
  m[2] = vec3(s0.y, s0.z, s0.x);
  vec3 diag = vec3(s0.w, s1.y, s0.x);
  vec2 b[3];
  b[0] = s2.xz; b[1] = s2.yw; b[2] = s1.zw;
  for (int c = 0; c < 3; c++) {
    int q = c;
    for (int r = c + 1; r < 3; r++) {
      if (abs(m[r][c]) > abs(m[q][c])) q = r;
    }
    float pivot = abs(m[q][c]);
    if (!(diag[c] > 0.0 && pivot >= 1e-9 && pivot / diag[c] >= 1e-3)) return;
    vec3 mr = m[c]; m[c] = m[q]; m[q] = mr;
    vec2 br = b[c]; b[c] = b[q]; b[q] = br;
    for (int r = 0; r < 3; r++) {
      if (r == c) continue;
      float scale = m[r][c] / m[c][c];
      for (int j = c; j < 3; j++) m[r][j] -= scale * m[c][j];
      b[r] -= scale * b[c];
    }
  }
  vec2 a = b[0] / m[0][0];
  vec2 d = b[1] / m[1][1];
  vec2 t = b[2] / m[2][2];
  vec3 x = vec3(a.x, d.x, t.x);
  vec3 y = vec3(a.y, d.y, t.y);
  if (any(isnan(x)) || any(isinf(x)) || any(isnan(y)) || any(isinf(y))) return;

  vec2 c = texelFetch(uCenter, ivec2(0), 0).yz;
  float move2 = 0.0;
  for (int row = 0; row < textureSize(uInfo, 0).x; row++) {
    int n = int(infoOf(row).x);
    for (int i = 0; i < n; i++) {
      vec2 p = ptOf(i, row).xy;
      vec2 d = affineMove(x, y, p, c);
      float d2 = dot(d, d);
      if (!(d2 <= uReach * uReach) || isinf(d2) || any(isinf(p + d))) return;
      move2 = max(move2, d2);
    }
  }
  oX = vec4(x, 0.0);
  oY = vec4(y, float(4 * (applied + 1) + (move2 < 1e-8 ? 1 : 0)));
}`,yl={similarity:0,affine:1,shift:2,pack:3},bl=`${ol}${sl}${pl}${_l}
uniform highp sampler2D uCenterOrShift;
uniform highp sampler2D uDeltaOrX;
uniform highp sampler2D uStateOrY;
uniform int uMode;
uniform int uFinal;
uniform int uSearched;
out vec4 o;
void main() {
  ivec2 q = ivec2(gl_FragCoord.xy);
  o = vec4(0.0);
  if (float(q.x) >= infoOf(q.y).x) return;
  vec2 p = ptOf(q.x, q.y).xy;
  ivec2 row = ivec2(q.y, 0);
  if (uMode == ${yl.similarity}) {
    vec4 delta = texelFetch(uDeltaOrX, row, 0);
    if (any(notEqual(delta, vec4(0.0)))) {
      p += icpMove(delta, p, texelFetch(uCenterOrShift, row, 0).yz);
    }
    float applied = uFinal == 1 && q.x == 0 ? texelFetch(uStateOrY, row, 0).x : 0.0;
    o = vec4(p, applied, 0.0);
  } else if (uMode == ${yl.affine}) {
    vec3 x = texelFetch(uDeltaOrX, ivec2(0), 0).xyz;
    vec3 y = texelFetch(uStateOrY, ivec2(0), 0).xyz;
    if (any(notEqual(x, vec3(0.0))) || any(notEqual(y, vec3(0.0)))) {
      p += affineMove(x, y, p, texelFetch(uCenterOrShift, ivec2(0), 0).yz);
    }
    o = vec4(p, 0.0, 0.0);
  } else if (uMode == ${yl.shift}) {
    vec2 d = texelFetch(uCenterOrShift, row, 0).xy;
    if (any(notEqual(d, vec2(0.0)))) p += d;
    o = vec4(p, 0.0, 0.0);
  } else {
    o.xy = p;
    if (q.x == 0 && uSearched == 1) o.zw = texelFetch(uCenterOrShift, row, 0).xy;
    if (q.x == 1) o.z = ptOf(0, q.y).z;
  }
}`,xl=`${ol}${sl}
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
}`,Sl=`${ol}${sl}
uniform highp sampler2D uScores;
uniform highp sampler2D uBest;
uniform int uBase;
uniform int uNC;
uniform int uSide;
uniform int uRad;
uniform int uStep;
uniform float uCost;
out vec4 o;
float score(int i, int w) { return texelFetch(uScores, ivec2(i % w, i / w), 0).x; }
void main() {
  int row = int(gl_FragCoord.x);
  int n = int(infoOf(row).x);
  o = vec4(0.0);
  if (n == 0) return;
  int first = row * uNC;
  ivec2 size = textureSize(uScores, 0);
  int end = uBase + size.x * size.y;
  if (first < uBase) o = texelFetch(uBest, ivec2(row, 0), 0);
  else if (first < end) o.z = score(first - uBase, size.x);
  for (int i = max(first + 1, uBase); i < min(first + uNC, end); i++) {
    int m = i - first - 1;
    vec2 d = vec2(float(-uRad + (m % uSide) * uStep), float(-uRad + (m / uSide) * uStep));
    float raw = score(i - uBase, size.x);
    float dist = length(d);
    float weight = uCost * float(n) * 0.5 / float(max(1, uRad));
    // 点数と罰の差を比べ、大きな点数から小さな罰を引く丸めを避ける。
    bool better;
    if (isnan(weight) || isinf(weight) || isinf(raw) || isinf(o.z)) {
      float val = dist == 0.0 ? raw : raw - weight * dist;
      float best = o.w == 0.0 ? o.z : o.z - weight * o.w;
      better = val > best;
    } else {
      better = raw - o.z > weight * (dist - o.w);
    }
    if (better) o = vec4(d, raw, dist);
  }
}`,Cl=`${ol}${sl}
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
}`,wl=`
uniform int uTW;
uniform int uBase;
uniform int uTotal;
int linearIndex() {
  ivec2 q = ivec2(gl_FragCoord.xy);
  return uBase + q.y * uTW + q.x;
}
vec4 linAt(highp sampler2D t, int w, int k) { return texelFetch(t, ivec2(k % w, k / w), 0); }
`,Tl=`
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
`,El=`${ol}${wl}${Tl}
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
}`,Dl=`${ol}${wl}${Tl}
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
}`,Ol=[cl,ll,dl,fl,ml,bl,gl,vl,xl,Sl,Cl,`${ol}${wl}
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
}`];function kl(e,t){let n=Ol.map(e=>t(e)),r=e.createFramebuffer();if(n.some(e=>e===null)||!r){for(let t of n)t&&e.deleteProgram(t.program);return r&&e.deleteFramebuffer(r),null}let[i,a,o,s,c,l,u,d,f,p,m,h]=n,g,_,v=e=>{let n=t(e);if(!n)throw Error(`当てはめの品質の観測の shader が作れない`);return n};return{near:i,sum:a,center:o,icpTan:s,icpSolve:c,apply:l,affineReduce:u,affineSolve:d,search:f,searchBest:p,smooth:m,seg:h,framebuffer:r,get cover(){return g??=v(El)},get dup(){return _??=v(Dl)}}}var Al=64,jl=1024,Ml=1024,Nl=1<<28,Pl=-1e6,Fl=e=>Number.isFinite(e)?e:Pl,Il=15,Ll=1024,Rl=2**-24,zl=(e,t,n)=>{let r=Math.max(0,e-1),i=Math.max(0,t-1);return n?r>=2?(r-2)*(r-1)/2:0:r*i};function Bl(t,n,r){let i={quality:{queries:0,cpu:0},dup:{queries:0,cpu:0},intersect:{segPairs:0,cpu:0}},a=t.getParameter(t.MAX_TEXTURE_SIZE),o=[],s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=null,g=null,_=null,v=1,y=1,b=1,x=new Float32Array,S=(e,n,r,i,o,s,c)=>{if(n<=0||r<=0||n>a||r>a)throw Error(`当てはめの texture が MAX_TEXTURE_SIZE(${a})を越える(${n}×${r})`);let l=t.createTexture();if(!l)throw Error(`当てはめの texture が作れない`);return c.push(l),t.activeTexture(t.TEXTURE0+Il),t.bindTexture(t.TEXTURE_2D,l),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,e,n,r,0,i,o,s),mc(l,e),l},C=(e,n,r,i)=>S(t.RGBA32F,e,n,t.RGBA,t.FLOAT,r,i),w=(e,n,r,i)=>{t.activeTexture(t.TEXTURE0+Il),t.bindTexture(t.TEXTURE_2D,e),t.texSubImage2D(t.TEXTURE_2D,0,0,0,n,r,t.RGBA,t.FLOAT,i)},T=()=>{if(t.isContextLost())throw Error(`当てはめの WebGL の context を失った`)},E=(e,r,i,a=[])=>{t.bindFramebuffer(t.FRAMEBUFFER,n.framebuffer),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0),a.forEach((e,n)=>t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1+n,t.TEXTURE_2D,e,0)),a.length&&t.drawBuffers([t.COLOR_ATTACHMENT0,...a.map((e,n)=>t.COLOR_ATTACHMENT1+n)]);let o=gc(t,e,a.map(()=>t.RGBA32F).join(`,`));if(o!==t.FRAMEBUFFER_COMPLETE)throw Error(`当てはめの framebuffer が COMPLETE でない(0x${o.toString(16)})`);t.viewport(0,0,r,i)},D=(e,n,r,i,a)=>{try{E(e,n,r,i),a()}finally{i.forEach((e,n)=>t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1+n,t.TEXTURE_2D,null,0)),t.drawBuffers([t.COLOR_ATTACHMENT0])}},O=(e,n,r,i)=>{t.activeTexture(t.TEXTURE0+n),t.bindTexture(t.TEXTURE_2D,i),t.uniform1i(e.loc(r),n)},k=()=>{t.bindVertexArray(r),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.drawArrays(t.TRIANGLES,0,3)},A=function*(e,n){let r=new Float32Array(e*n*4);yield Bs(t,0,0,e,n,t.RGBA,t.FLOAT,r),T();let i=yield Ws(t);if(i!==t.NO_ERROR)throw Error(`当てはめの WebGL の誤り(0x${i.toString(16)})`);return r},j=(e,t,n,r)=>{let i=1;for(let t of e)i=Math.max(i,t.length);let a=Math.max(1,e.length),o=new Float32Array(4*i*a);e.forEach((e,n)=>{let r=t?t[n]:null;for(let t=0;t<e.length;t+=1){let a=4*(n*i+t);o[a]=Fl(e[t][0]),o[a+1]=Fl(e[t][1]),r&&(o[a+2]=Number.isFinite(r[t][0])?r[t][0]:0,o[a+3]=Number.isFinite(r[t][1])?r[t][1]:0)}});let s=new Float32Array(4*a);return e.forEach((e,t)=>s.set(n(t),4*t)),{pts:C(i,a,o,r),inf:C(a,1,s,r),pw:i}},N=(e,n,r,i)=>{let a=n>0?Math.min(n,d+f):0;O(e,2,`uSk`,g),O(e,3,`uCell`,_),t.uniform1i(e.loc(`uSkW`),v),t.uniform2i(e.loc(`uGrid`),y,b),t.uniform2i(e.loc(`uCellO`),p,m),t.uniform1f(e.loc(`uMaxD`),a),t.uniform1i(e.loc(`uR`),Math.ceil(a/8)),t.uniform1i(e.loc(`uUseTan`),+!!r),t.uniform1f(e.loc(`uTanCos`),r?i:0)},P=(e,t,n,r,i,a,o,s)=>{let c=C(n,r,null,s);return I(e,t,c,n,r,i,a,o),c},I=(e,r,i,a,o,s,c,l)=>{E(i,a,o),t.useProgram(n.near.program),O(n.near,0,`uPts`,e),O(n.near,1,`uInfo`,r),N(n.near,s,c,l),k()},L=(e,r,i,a,o,s,c=!1)=>{E(a,o,s),t.useProgram(n.sum.program),O(n.sum,0,`uPts`,e),O(n.sum,1,`uInfo`,r),O(n.sum,2,`uNear`,i),t.uniform1i(n.sum.loc(`uChunk`),Al),t.uniform1i(n.sum.loc(`uAffineDelta`),+!!c),k()},R=(e,t,n)=>{let r=new Float64Array(12*n);for(let i=0;i<n;i+=1)for(let n=0;n<t;n+=3){let a=4*(i*t+n);for(let t=0;t<12;t+=1)r[12*i+t]+=e[a+t]}return r},z=function*(e,n,r,i){let a=new Float32Array(4*n);if(n<=0)return a;let o=Math.min(Ml,Math.ceil(n/jl)),s=C(jl,o,null,r),c=jl*o;for(let r=0;r<n;r+=c){E(s,jl,o),t.useProgram(e.program),i(),t.uniform1i(e.loc(`uTW`),jl),t.uniform1i(e.loc(`uTotal`),n),t.uniform1i(e.loc(`uBase`),r),k();let l=yield*A(jl,o),u=Math.min(c,n-r);a.set(l.subarray(0,4*u),4*r)}return a},ee=(e,t,n)=>{let r=Math.max(1,Math.min(Ll,t)),i=Math.max(1,Math.ceil(t/r)),a=new Float32Array(4*r*i);return a.set(e.subarray(0,4*t)),C(r,i,a,n)},te=e=>Math.max(1,Math.min(Ll,e)),V=(e,n,r,i,o,s,c)=>{let l=0,u=0;for(let e=0;e<r;e+=1)l=Math.max(l,n[4*e]),u=Math.max(u,n[4*e+1]);let d=Math.max(1,i),f=Math.min(a,2048);for(;Math.floor(l/d)+1>f||Math.floor(u/d)+1>f;)d*=2;let p=Math.floor(l/d)+1,m=Math.floor(u/d)+1,h=new Int32Array(r),g=new Int32Array(p*m);for(let e=0;e<r;e+=1){let t=Math.min(p-1,Math.max(0,Math.floor(n[4*e]/d))),r=Math.min(m-1,Math.max(0,Math.floor(n[4*e+1]/d)));h[e]=r*p+t,g[h[e]]+=1}let _=new Int32Array(2*p*m),v=0;for(let e=0;e<g.length;e+=1)_[2*e]=v,_[2*e+1]=g[e],v+=g[e];let y=new Int32Array(p*m),b=new Float32Array(4*Math.max(1,r));for(let e=0;e<r;e+=1){let t=h[e];b.set(n.subarray(4*e,4*e+4),4*(_[2*t]+y[t])),y[t]+=1}O(e,o,`uGP`,ee(b,Math.max(1,r),c)),O(e,s,`uGC`,S(t.RG32I,p,m,t.RG_INTEGER,t.INT,_,c)),t.uniform1i(e.loc(`uGPW`),te(Math.max(1,r))),t.uniform2i(e.loc(`uGN`),p,m),t.uniform1f(e.loc(`uGCell`),d)},H=function*(e){let n=[];try{return yield*e(n)}finally{if(!t.isContextLost())for(let e of n)t.deleteTexture(e)}},U=(e,n,r)=>{t.useProgram(e.program),O(e,0,`uPts`,n),O(e,1,`uInfo`,r)},W=(e,r,i,a)=>{U(n.center,e,r),O(n.center,2,`uCenterOrState`,i),t.uniform1i(n.center.loc(`uMode`),a),k()},ne=(e,r,i,a,{delta:o=r,state:s=r,final:c=!1,searched:l=!1}={})=>{U(n.apply,e,r),O(n.apply,2,`uCenterOrShift`,i),O(n.apply,3,`uDeltaOrX`,o),O(n.apply,4,`uStateOrY`,s),t.uniform1i(n.apply.loc(`uMode`),a),t.uniform1i(n.apply.loc(`uFinal`),+!!c),t.uniform1i(n.apply.loc(`uSearched`),+!!l),k()},ie=(e,r,i,a,o,s)=>{E(i,a,o),U(n.icpTan,e,r),t.uniform1i(n.icpTan.loc(`uNormal`),+!!s),k()},G=(e,r,i,a,o,s,c,l)=>{let u=!Number.isNaN(s),d=3*Math.ceil(i/Al),f=e,p=C(i,a,null,l),m=C(a,1,null,l),h=C(a,1,null,l),g=C(a,1,null,l),_=C(i,a,null,l),v=C(i,a,null,l),y=C(d,a,null,l),b=C(a,1,null,l);for(let e=0;e<c;e+=1)E(g,a,1),W(f,r,m,ul.similarity),ie(f,g,_,i,a,!1),I(_,g,v,i,a,o,u,s),L(f,g,v,y,d,a),D(b,a,1,[h],()=>{U(n.icpSolve,f,g),O(n.icpSolve,2,`uSums`,y),O(n.icpSolve,3,`uState`,m),t.uniform1i(n.icpSolve.loc(`uChunk`),Al),k()}),E(p,i,a),ne(f,r,g,yl.similarity,{delta:b,state:h,final:e===c-1}),[f,p]=[p,f],[m,h]=[h,m];return f},ae=function*(r,i,a,o,{reach:s,maxIter:c},l){let u=re(c);if(!u)return{pts:r,applied:0,fallback:0};let d=o.length,f=3*Math.ceil(a/Al),p=r,m=C(a,d,null,l),h=C(1,1,null,l),g=C(1,1,null,l),_=C(1,1,null,l),v=C(1,1,null,l),y=C(d,1,null,l),b=C(a,d,null,l),x=C(f,d,null,l),S=[C(1,1,null,l),C(1,1,null,l),C(1,1,null,l)],T=0,j=()=>{E(v,1,1),W(p,i,h,ul.affine),E(y,d,1),W(p,i,v,ul.affineInfo),I(p,y,b,a,d,s,!1,0),L(p,y,b,x,f,d,!0),D(S[0],1,1,S.slice(1),()=>{t.useProgram(n.affineReduce.program),O(n.affineReduce,0,`uInfo`,y),O(n.affineReduce,1,`uSums`,x),t.uniform1i(n.affineReduce.loc(`uChunk`),Al),k()})},M=()=>{D(_,1,1,[g],()=>{U(n.affineSolve,p,i),O(n.affineSolve,2,`uCenter`,v),O(n.affineSolve,3,`uAffineState`,h),S.forEach((e,t)=>O(n.affineSolve,4+t,`uSum`+t,e)),t.uniform1f(n.affineSolve.loc(`uReach`),s),k()}),E(m,a,d),ne(p,i,v,yl.affine,{delta:_,state:g}),[p,m]=[m,p],[h,g]=[g,h]},N=0;for(;;){for(let e=N;e<u;e+=1)j(),M();E(h,1,1);let t=(yield*A(1,1))[3];if(!Number.isFinite(t))throw Error(`affine ICP の状態が有限でない`);let n=Math.floor(t/4);if(t%4!=2)return{pts:p,applied:n,fallback:T};T+=1;let r;if(n===0)r=o.map(e=>e.map(([e,t])=>[Math.fround(e),Math.fround(t)]));else{E(p,a,d);let e=yield*A(a,d);r=o.map((t,n)=>t.map((t,r)=>{let i=4*(n*a+r);return[e[i],e[i+1]]}))}let i=q(r),c=[Math.fround(i[0]),Math.fround(i[1])],l=new Float32Array(4*d);r.forEach((e,t)=>l.set([e.length,...c,0],4*t)),w(y,d,1,l),I(p,y,b,a,d,s,!1,0),L(p,y,b,x,f,d);let m=R(yield*A(f,d),f,d),g=new Float64Array(12);for(let e=0;e<d;e+=1)for(let t=0;t<12;t+=1)g[t]+=m[12*e+t];let _=e(g,c);if(!_)return{pts:p,applied:n,fallback:T};let v=new Float32Array(4*a*d),S=0;if(r.forEach((e,t)=>e.forEach(([e,n],r)=>{let i=_[0]*e+_[1]*n+_[2],o=_[3]*e+_[4]*n+_[5];S=Math.max(S,Math.hypot(i-e,o-n));let s=4*(t*a+r);if(v[s]=i,v[s+1]=o,!Number.isFinite(v[s])||!Number.isFinite(v[s+1]))throw Error(`affine ICP の点に有限でない値がある`)})),w(p,a,d,v),N=n+1,N===u||S<1e-4)return{pts:p,applied:N,fallback:T};w(h,1,1,new Float32Array([0,0,0,4*N]))}},oe=(e,r,i,a,o,d,f,p,m,g,_,v)=>{E(i,jl,a),U(n.search,e,r),O(n.search,2,`uG`,h),t.uniform2i(n.search.loc(`uSize`),s,c),t.uniform2i(n.search.loc(`uOrigin`),l,u),t.uniform1i(n.search.loc(`uTW`),jl),t.uniform1i(n.search.loc(`uTotal`),d),t.uniform1i(n.search.loc(`uNC`),f),t.uniform1i(n.search.loc(`uSide`),p),t.uniform1i(n.search.loc(`uRad`),m),t.uniform1i(n.search.loc(`uStep`),g),t.uniform1f(n.search.loc(`uH`),_),t.uniform1f(n.search.loc(`uRmed`),v),t.uniform1i(n.search.loc(`uBase`),o),k()},K=(e,r,i,a,{R:o,step:s,h:c,rmed:l,cost:u},d)=>{if(!(o>0))return{pts:e,shift:null};let f=Math.floor(2*o/s)+1,p=1+f*f,m=a*p;if(!(m<=Nl))throw Error(`探索の候補が多すぎる(${a} 画 × ${p})`);let h=Math.min(Ml,Math.ceil(m/jl)),g=C(jl,h,null,d),_=C(i,a,null,d),v=C(a,1,null,d),y=C(a,1,null,d);ie(e,r,_,i,a,!0);for(let e=0;e<m;e+=jl*h)oe(_,r,g,h,e,m,p,f,o,s,c,l),E(y,a,1),t.useProgram(n.searchBest.program),O(n.searchBest,0,`uInfo`,r),O(n.searchBest,1,`uScores`,g),O(n.searchBest,2,`uBest`,v),t.uniform1i(n.searchBest.loc(`uBase`),e),t.uniform1i(n.searchBest.loc(`uNC`),p),t.uniform1i(n.searchBest.loc(`uSide`),f),t.uniform1i(n.searchBest.loc(`uRad`),o),t.uniform1i(n.searchBest.loc(`uStep`),s),t.uniform1f(n.searchBest.loc(`uCost`),u),k(),[v,y]=[y,v];let b=C(i,a,null,d);return E(b,i,a),ne(e,r,v,yl.shift),{pts:b,shift:v}},se={*begin(e,n,r,i,a){T(),s=e,c=n,l=a?a.ox:0,u=a?a.oy:0,d=a?a.width:e,f=a?a.height:n,p=Math.floor(l/8),m=Math.floor(u/8),t.pixelStorei(t.UNPACK_ALIGNMENT,1),x=i.slice(),h=S(t.R32F,s,c,t.RED,t.FLOAT,r,o),y=Math.ceil(s/8)+1,b=Math.ceil(c/8)+1;let w=i.length>>2,E=e=>{let t=Math.floor(i[4*e]/8)-p,n=Math.floor(i[4*e+1]/8)-m;return t>=0&&n>=0&&t<y&&n<b?n*y+t:-1},D=new Int32Array(y*b),O=new Int32Array(w);for(let e=0;e<w;e+=1)O[e]=E(e),O[e]>=0&&(D[O[e]]+=1);let k=new Int32Array(2*y*b),A=0;for(let e=0;e<D.length;e+=1)k[2*e]=A,k[2*e+1]=D[e],A+=D[e];v=Math.max(1,Math.min(1024,A));let j=Math.max(1,Math.ceil(A/v)),M=new Float32Array(4*v*j),N=new Int32Array(y*b);for(let e=0;e<w;e+=1){let t=O[e];if(t<0)continue;let n=k[2*t]+N[t];N[t]+=1,M.set(i.subarray(4*e,4*e+4),4*n)}g=C(v,j,M,o),_=S(t.RG32I,y,b,t.RG_INTEGER,t.INT,k,o)},*icpSums(e,t,n,r,i){return!e.length||!(n>0)?new Float64Array(12*e.length):yield*H(function*(a){let o=t!==null&&!Number.isNaN(r),{pts:s,inf:c,pw:l}=j(e,t,t=>[e[t].length,i[t][0],i[t][1],0],a),u=P(s,c,l,e.length,n,o,r,a),d=3*Math.ceil(l/Al),f=C(d,e.length,null,a);L(s,c,u,f,d,e.length);let p=yield*A(d,e.length);return R(p,d,e.length)})},*icpSimilarity(e,t,n,r){let i=e.length,a=Math.floor(r),o=e.map(()=>0),s=(e,t)=>{if(!Number.isFinite(e)||!Number.isFinite(t))throw Error(`相似 ICP の点に有限でない値がある`);return[e,t]};if(!i||!(t>0)||!(a>0)||!Number.isFinite(a)||e.every(e=>!e.length))return{rows:e.map(e=>e.map(([e,t])=>s(e,t))),applied:o};for(let t of e)for(let[e,n]of t)if(!Number.isFinite(Math.fround(e))||!Number.isFinite(Math.fround(n)))throw Error(`相似 ICP の入力が float32 で有限でない`);return yield*H(function*(r){let{pts:c,inf:l,pw:u}=j(e,null,t=>[e[t].length,0,0,0],r),d=G(c,l,u,i,t,n,a,r);E(d,u,i);let f=yield*A(u,i),p=e.map((e,t)=>{let n=4*t*u;return e.length&&(o[t]=f[n+2]),e.map((e,t)=>s(f[n+4*t],f[n+4*t+1]))});if(!o.every(Number.isFinite))throw Error(`相似 ICP の適用回数が有限でない`);return{rows:p,applied:o}})},*icpStages(e,t){let n=e.length,r=e.map(()=>[0,0]),i=e.map(()=>0),a=(e,t)=>{if(!Number.isFinite(e)||!Number.isFinite(t))throw Error(`ICP の点に有限でない値がある`);return[e,t]},o=t.similarity.reach>0?re(t.similarity.maxIter):0,s=re(t.affine.maxIter);for(let t of e)for(let[e,n]of t)a(Math.fround(e),Math.fround(n));return e.every(e=>!e.length)||!s&&!o&&!(t.search.R>0)?{rows:e.map(e=>e.map(([e,t])=>[Math.fround(e),Math.fround(t)])),affine:{applied:0,fallback:0},shift:r,applied:i}:yield*H(function*(a){let{pts:s,inf:c,pw:l}=j(e,null,t=>[e[t].length,0,0,0],a),u=yield*ae(s,c,l,e,t.affine,a),d=K(u.pts,c,l,n,t.search,a),f=o?G(d.pts,c,l,n,t.similarity.reach,t.similarity.tanCos,o,a):d.pts;E(C(l,n,null,a),l,n),ne(f,c,d.shift??c,yl.pack,{searched:d.shift!==null});let p=yield*A(l,n);if(!p.every(Number.isFinite))throw Error(`ICP の読み戻しに有限でない値がある`);return{rows:e.map((e,t)=>{let n=4*t*l;return e.length&&(r[t]=[p[n+2],p[n+3]]),e.length>1&&(i[t]=p[n+6]),e.map((e,t)=>[p[n+4*t],p[n+4*t+1]])}),affine:{applied:u.applied,fallback:u.fallback},shift:r,applied:i}})},*search(e,t,n,r,i,a){let o=Math.floor(2*n/r)+1,s=1+o*o,c=e.length*s,l=new Float64Array(c);if(!e.length)return l;if(!(c<=Nl))throw Error(`探索の候補が多すぎる(${e.length} 画 × ${s})`);return yield*H(function*(u){let{pts:d,inf:f}=j(e,t,t=>[e[t].length,0,0,0],u),p=Math.min(Ml,Math.ceil(c/jl)),m=C(jl,p,null,u),h=jl*p;for(let e=0;e<c;e+=h){oe(d,f,m,p,e,c,s,o,n,r,i,a);let t=yield*A(jl,p),u=Math.min(h,c-e);for(let n=0;n<u;n+=1)l[e+n]=t[4*n]}return l})},*snap(e,r,i,a,o){return!e.length||!(i>0)?{rows:e.map(e=>e.map(e=>[e[0],e[1]])),moved:0}:yield*H(function*(s){let c=!Number.isNaN(a),{pts:l,inf:u,pw:d}=j(e,r,t=>[e[t].length,0,0,o[t]],s),f=P(l,u,d,e.length,i,c,a,s),p=C(d,e.length,null,s);E(p,d,e.length),t.useProgram(n.smooth.program),O(n.smooth,0,`uPts`,l),O(n.smooth,1,`uInfo`,u),O(n.smooth,2,`uNear`,f),k();let m=yield*A(d,e.length),h=0;return{rows:e.map((e,t)=>e.map((e,n)=>{let r=4*(t*d+n);return m[r+2]>h&&(h=m[r+2]),[m[r],m[r+1]]})),moved:h}})},*quality(e,r,a,o,d){return T(),yield*H(function*(f){let p=[],m=6*a,h=e.length,g=null,_=1;if(h&&m>0){let t=j(e,null,t=>[e[t].length,0,0,0],f);_=t.pw,P(t.pts,t.inf,t.pw,h,m,!1,0,f),g=yield*A(t.pw,h)}e.forEach((e,t)=>{e.forEach((e,n)=>{let r=4*(t*_+n);p.push(g&&g[r+2]>.5?Math.hypot(g[r]-e[0],g[r+1]-e[1])/a:6)})});let v=[],y=[],b=[];e.forEach((e,t)=>{e.forEach((e,n)=>{Number.isFinite(e[0])&&Number.isFinite(e[1])&&(v.push(e[0]),y.push(e[1]),b.push(r[t][n]*M+1))})});let S=v.length,[C,w,T,E]=d,D=(e,t)=>e>=C&&e<=T+1&&t>=w&&t<=E+1,k=[],N=[],F=0;for(let e=w;e<=E;e+=1)for(let t=C;t<=T;t+=1){let n=t-l,r=e-u;n<0||r<0||n>=s||r>=c||!o[r*s+n]||(F+=1,k.push(t+.5),N.push(e+.5))}let I=k.length,L=0;for(let e=0;e<x.length>>2;e+=1){let t=x[4*e],n=x[4*e+1];D(t,n)&&(L+=1,k.push(t),N.push(n))}let R=k.length;i.quality.queries+=R;let H=0,U=0;if(S===0)U=L;else if(R>0){let e=1/0,r=1/0,o=1;for(let t=0;t<S;t+=1)e=Math.min(e,v[t]),r=Math.min(r,y[t]),b[t]>o&&(o=b[t]);let s=1,c=new Float32Array(4*S);for(let t=0;t<S;t+=1)c[4*t]=v[t]-e,c[4*t+1]=y[t]-r,c[4*t+2]=Number.isFinite(b[t])?b[t]*b[t]:-1,s=Math.max(s,c[4*t],c[4*t+1]);let l=new Float32Array(4*R);for(let t=0;t<R;t+=1)l[4*t]=k[t]-e,l[4*t+1]=N[t]-r,l[4*t+2]=t<I?0:1,s=Math.max(s,Math.abs(l[4*t]),Math.abs(l[4*t+1]));let u=Math.max(o,a),d=8*(4*s*Rl*(u+1)+4*Rl*(u*u+1))+1e-9,p=yield*z(n.cover,R,f,()=>{V(n.cover,c,S,Math.max(8,o/2),1,2,f),O(n.cover,0,`uQ`,ee(l,R,f)),t.uniform1i(n.cover.loc(`uQW`),te(R)),t.uniform1f(n.cover.loc(`uR0`),o+1),t.uniform1f(n.cover.loc(`uR1`),a+1),t.uniform1f(n.cover.loc(`uW1`),a*a),t.uniform1f(n.cover.loc(`uStop`),-d)}),m=(e,t,n)=>{for(let r=0;r<S;r+=1){let i=n?a:b[r];if((v[r]-e)**2+(y[r]-t)**2<=i*i)return!0}return!1};for(let e=0;e<R;e+=1){let t=p[4*e],n=e>=I,r;t<-d?r=!0:t>d?r=!1:(i.quality.cpu+=1,r=m(k[e],N[e],n)),n?r||(U+=1):r&&(H+=1)}}return B(p,H,F,U,L)})},*intersect(e,r,o,s){let c=o.map(()=>[]);if(!o.length)return c;T();for(let[t,n]of o)i.intersect.segPairs+=zl(e[t].length,e[n].length,t===n);let l=e.map((e,t)=>{let n=r[t];if(e.length>a||!n||n.length<e.length)return!1;for(let t=0;t<e.length;t+=1)if(!Number.isFinite(e[t][0])||!Number.isFinite(e[t][1])||!Number.isFinite(n[t]))return!1;return!0}),u=!(s<1/0),d=[];if(o.forEach(([t,n],a)=>{let o=t===n;o&&u||(!l[t]||!l[n]?(i.intersect.cpu+=zl(e[t].length,e[n].length,o),c[a]=pe(e[t],r[t],e[n],r[n],o,s)):e[t].length>=2&&e[n].length>=2&&d.push(a))}),!d.length)return c;if(e.length>a)throw Error(`交わりの折れ線が多すぎる(${e.length})`);return yield*H(function*(a){let u=1/0,f=1/0,p=2,m=0;e.forEach((e,t)=>{if(l[t]){p=Math.max(p,e.length);for(let n=0;n<e.length;n+=1)u=Math.min(u,e[n][0]),f=Math.min(f,e[n][1]),m=Math.max(m,Math.abs(r[t][n]))}}),Number.isFinite(u)||(u=0),Number.isFinite(f)||(f=0);let h=e.length,g=new Float32Array(4*p*h),_=new Float32Array(4*h*2),v=1;e.forEach((e,t)=>{if(!l[t])return;let n=1/0,i=1/0,a=-1/0,o=-1/0;for(let s=0;s<e.length;s+=1){let c=4*(t*p+s);g[c]=e[s][0]-u,g[c+1]=e[s][1]-f,g[c+2]=r[t][s],n=Math.min(n,g[c]),i=Math.min(i,g[c+1]),a=Math.max(a,g[c]),o=Math.max(o,g[c+1])}v=Math.max(v,a,o),_.set([n,i,a,o],4*t),_[4*(h+t)]=e.length});let y=16*v*Rl+1e-6;for(let e=0;e<h;e+=1)_[4*e]-=y,_[4*e+1]-=y,_[4*e+2]+=y,_[4*e+3]+=y;let b=d.length,x=te(b),w=Math.max(1,Math.ceil(b/x)),T=new Int32Array(4*x*w),E=[],D=0;if(d.forEach((t,n)=>{let[r,i]=o[t];T[4*n]=r,T[4*n+1]=i,T[4*n+2]=D,E.push(D),D+=e[r].length-1}),!(D<2**31))throw Error(`交わりの線分が多すぎる(${D})`);let k=s===-1/0?-1e30:s-((m+Math.abs(s))*2**-18+1e-6),A=yield*z(n.seg,D,a,()=>{O(n.seg,0,`uPl`,C(p,h,g,a)),O(n.seg,1,`uPI`,C(h,2,_,a)),O(n.seg,2,`uPr`,S(t.RGBA32I,x,w,t.RGBA_INTEGER,t.INT,T,a)),t.uniform1i(n.seg.loc(`uPrW`),x),t.uniform1i(n.seg.loc(`uPrN`),b),t.uniform1f(n.seg.loc(`uGapLo`),k),t.uniform1f(n.seg.loc(`uEps`),4*v*Rl+1e-12),t.uniform1f(n.seg.loc(`uM`),y)});return d.forEach((t,n)=>{let[a,l]=o[t],u=a===l,d=e[a],f=e[l],p=[];for(let e=0;e+1<d.length;e+=1){let t=E[n]+e;if(!(A[4*t]>0))continue;let o=Math.max(u?e+2:0,A[4*t+1]),c=Math.min(f.length-2,A[4*t+2]);for(let t=o;t<=c;t+=1){i.intersect.cpu+=1;let n=me(d,r[a],f,r[l],e,t,u,s);n&&p.push(n)}}c[t]=p}),c})},*dup(e,r,a,o){T();let s=[],c=[],l=[];e.forEach((e,t)=>{for(let n of e)Number.isFinite(n[0])&&Number.isFinite(n[1])&&(s.push(n[0]),c.push(n[1]),l.push(r[t]))});let u=s.length;return i.dup.queries+=u,u?yield*H(function*(d){let f=1/0,p=1/0;for(let e=0;e<u;e+=1)f=Math.min(f,s[e]),p=Math.min(p,c[e]);let m=1,h=new Float32Array(4*u);for(let e=0;e<u;e+=1)h[4*e]=s[e]-f,h[4*e+1]=c[e]-p,h[4*e+2]=l[e],m=Math.max(m,h[4*e],h[4*e+1]);let g=a.filter(e=>Number.isFinite(e[0])&&Number.isFinite(e[1])),_=new Float32Array(4*Math.max(1,g.length));g.forEach((e,t)=>{_[4*t]=e[0]-f,_[4*t+1]=e[1]-p,m=Math.max(m,Math.abs(_[4*t]),Math.abs(_[4*t+1]))});let v=.5*o,y=v**2,b=2*o,x=b*b,S=8*(4*m*Rl*(b+1)+4*Rl*(x+1))+1e-9,C=yield*z(n.dup,u,d,()=>{V(n.dup,h,u,8,1,2,d),O(n.dup,0,`uQ`,ee(h,u,d)),O(n.dup,3,`uJ`,ee(_,Math.max(1,g.length),d)),t.uniform1i(n.dup.loc(`uQW`),te(u)),t.uniform1f(n.dup.loc(`uR`),Number.isFinite(v)?Math.max(0,v)+1:0),t.uniform1i(n.dup.loc(`uJW`),te(Math.max(1,g.length))),t.uniform1i(n.dup.loc(`uJN`),g.length)}),w=(e,t)=>a.some(n=>Math.hypot(n[0]-e,n[1]-t)<2*o),T=(t,n,i)=>{for(let a=0;a<e.length;a+=1)if(r[a]!==i){for(let r of e[a])if((r[0]-t)**2+(r[1]-n)**2<y)return!0}return!1},E=0;for(let e=0;e<u;e+=1){let t=C[4*e+1],n=!1,r;t<x-S?r=!0:t>x+S?r=!1:(n=!0,r=w(s[e],c[e]));let a=!1;if(!r){let t=C[4*e];t<y-S?a=!0:t>y+S?a=!1:(n=!0,a=T(s[e],c[e],l[e]))}n&&(i.dup.cpu+=1),a&&(E+=1)}return E}):0}};return{kernels:F(se,Ys),steps:se,dispose:()=>{if(!t.isContextLost()){t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindVertexArray(null);for(let e of o)t.deleteTexture(e)}o.length=0},work:()=>({quality:{...i.quality},dup:{...i.dup},intersect:{...i.intersect}})}}function Vl(e,t,n){if(t<0||n<0||t>=e.width||n>=e.height)return-1;let r=n*e.width+t;return e.data[r]===1?r:-1}function Hl(e,t,n){let r=t.x.length;if(r<2)return null;let i=n===0?0:r-1,a=n===0?Math.min(r-1,3):Math.max(0,r-1-3),o=t.x[i]|0,s=t.y[i]|0;if(Vl(e,o,s)<0)return null;let c=o+.5,l=s+.5,u=c-((t.x[a]|0)+.5),d=l-((t.y[a]|0)+.5),f=Math.hypot(u,d);return f>0?{ex:c,ey:l,ux:u/f,uy:d/f}:null}function Ul(e,t,n){let{ex:r,ey:i,ux:a,uy:o}=t,s=Jl(e.width,e.height),c=0;for(;c<s;){let t=(c+1)*ql,s=Vl(e,Math.floor(r+a*t),Math.floor(i+o*t));if(s<0)break;if(!n(s))return-1;c+=1}return c}function Wl(e,t,n,r){let i=0;t.forEach((t,a)=>{for(let r=0;r<t.x.length;r+=1)n(Vl(e,t.x[r]|0,t.y[r]|0),i++);for(let n of[0,1]){let i=Hl(e,t,n);r(2*a+n,t=>i?Ul(e,i,t):0)}})}function Gl(e,t,n,r,i){let a=new Uint8Array(n.length),o=[];if(!(r>0))return{runs:o,remove:a};let s=e.width,c=e.height,l=e.scale,u=r*l,d=(t,n)=>Vl(e,t,n)>=0,f=`points`in i,p=0,m=(e,t)=>e>=0?e:Number.isFinite(t)?2*t-1:1/0,h=(e,t,n,r)=>{let i=Math.floor(r),a=r*r;for(let r=-i;r<=i;r+=1){let o=n+r;if(!(o<0||o>=c))for(let n=-i;n<=i;n+=1){let i=t+n;i<0||i>=s||n*n+r*r>a||(e[o*s+i]=1)}}},g=new Uint8Array(s*c),_=(e,t)=>d(Math.floor(e*l),Math.floor(t*l)),v=(e,t,n,r)=>{let i=Math.hypot(n-e,r-t)*l,a=Math.max(1,Math.ceil(i/.25));for(let i=1;i<a;i+=1){let o=i/a;if(!_(e+(n-e)*o,t+(r-t)*o))return!1}return!0};if(t.forEach((t,n)=>{let r=t.x.length,a=e=>((t.x[e]|0)+.5)/l,s=e=>((t.y[e]|0)+.5)/l,c=new Uint8Array(r);for(let n=0;n<r;n+=1){let r=Vl(e,t.x[n]|0,t.y[n]|0);if(r<0)continue;let a=f?i.points[p+n]:i[r];c[n]=+(m(a,t.r[n])<u)}p+=r;let d=(e,t)=>{let n=a(e),r=s(e),i=a(t),o=s(t),c=i-n,u=o-r,d=Math.hypot(c,u);if(!(d>0))return!1;let f=.5/l;for(let i=e+1;i<t;i+=1)if(Math.abs((a(i)-n)*u-(s(i)-r)*c)/d>f)return!1;return v(n,r,i,o)},_=r=>{let a=Hl(e,t,r);if(!a)return null;let{ex:o,ey:s,ux:c,uy:d}=a,p=2*n+r;if(f&&!(i.tailMax[p]<u))return null;let h=(f?i.tailSteps[p]:Ul(e,a,e=>m(i[e],NaN)<u))*ql;if(h<.5)return null;let g={x:o/l,y:s/l},_={x:(o+c*h)/l,y:(s+d*h)/l};return r===0?{a:_,b:g}:{a:g,b:_}},y=[_(0),_(1)],b=[!1,!1],x=0;for(;x<r;){if(!c[x]){x+=1;continue}let e=x;for(;e+1<r&&c[e+1];)e+=1;for(let n=x;n<=e;n+=1){let e=t.r[n];h(g,t.x[n]|0,t.y[n]|0,(Number.isFinite(e)?e:0)+1)}let i=[];x===0&&y[0]&&(i.push(y[0]),b[0]=!0);let l=x;for(;l<e;){let t=l+1;for(;t+1<=e&&d(l,t+1);)t+=1;(a(l)!==a(t)||s(l)!==s(t))&&i.push({a:{x:a(l),y:s(l)},b:{x:a(t),y:s(t)}}),l=t}e===r-1&&y[1]&&(i.push(y[1]),b[1]=!0),i.length>0&&o.push({stroke:n,stitches:i}),x=e+1}for(let e of[0,1]){let t=y[e];t&&!b[e]&&o.push({stroke:n,stitches:[t]})}}),o.length>0)for(let e=0;e<n.length;e+=1){let{a:t,b:i}=n[e];if(!(Math.hypot(i.x-t.x,i.y-t.y)<r))continue;let o=Math.floor((t.x+i.x)/2*l),u=Math.floor((t.y+i.y)/2*l);o<0||u<0||o>=s||u>=c||g[u*s+o]&&(a[e]=1)}return{runs:o,remove:a}}function Kl(e,t){if(t.runs.length===0&&!t.remove.some(e=>e===1))return e;let n=e.stitches.length,r=new Int32Array(n).fill(-1),i=[],a=[];for(let o=0;o<n;o+=1)t.remove[o]||(r[o]=i.length,i.push(e.stitches[o]),e.strokeOf&&a.push(e.strokeOf[o]));let o=[],s=[0];for(let t=0;t+1<e.starts.length;t+=1){for(let n=e.starts[t];n<e.starts[t+1];n+=1){let t=r[e.order[n]];t>=0&&o.push(t)}o.length>s[s.length-1]&&s.push(o.length)}for(let n of t.runs){for(let t of n.stitches)o.push(i.length),i.push({a:{...t.a},b:{...t.b}}),e.strokeOf&&a.push(n.stroke);s.push(o.length)}return{stitches:i,order:Int32Array.from(o),starts:Int32Array.from(s),...e.strokeOf?{strokeOf:Int32Array.from(a)}:{}}}var ql=.25,Jl=(e,t)=>Math.ceil((e+t)/ql)+1,Yl=256/ql;function Xl(e,t,n,r){let i=Number.isFinite(e)?e:0,a=Number.isFinite(t)?t:0,o=Math.hypot(i,a),s=o>0&&Number.isFinite(o);n[r]=s?Math.round(i/o*256):0,n[r+1]=s?Math.round(a/o*256):0}function Zl(e,t){let n=e.width*e.height,r=new Int32Array(2*n);for(let i=0;i<n;i+=1)e.data[i]!==0&&Xl(t[2*i],t[2*i+1],r,2*i);return r}function Ql(e,t,n,r,i,a){if(r===0&&i===0)return-1;let o=Yl*t+Yl/2,s=Yl*n+Yl/2,c=0;for(let t=1;t>=-1;t-=2){let n=0;for(;n<a;){let a=Math.floor((o+t*r*(n+1))/Yl),c=Math.floor((s+t*i*(n+1))/Yl);if(a<0||c<0||a>=e.width||c>=e.height||e.data[c*e.width+a]===0)break;n+=1}c+=n*ql+ql/2}return c}function $l(e,t){let n=e.width,r=e.height,i=Zl(e,t),a=new Float32Array(n*r).fill(-1),o=Jl(n,r);for(let t=0;t<r;t+=1)for(let r=0;r<n;r+=1){let s=t*n+r;e.data[s]!==0&&(a[s]=Ql(e,r,t,i[2*s],i[2*s+1],o))}return a}var eu=16384,tu=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,nu=[`#version 300 es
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
}`],Q=null;function ru(){return typeof document<`u`?document.createElement(`canvas`):typeof OffscreenCanvas<`u`?new OffscreenCanvas(1,1):null}var iu=(e,t)=>`${e}\u0000${t}`;function au(e,t,n,r){let i=iu(t,n),a=e.gl,o=Ne(a)?ou(e,t,n,r):ze(a,t,n,e=>a.linkProgram(e),r),s=e.started.get(i);return s?s.push(o):e.started.set(i,[o]),o}function ou(e,t,n,r){let i=e.gl,a=e.stepVs.get(t);if(!a){let n=i.createShader(i.VERTEX_SHADER);if(!n)return null;i.shaderSource(n,t),i.compileShader(n),e.stepVs.set(t,n),a=n}let o=i.createShader(i.FRAGMENT_SHADER);if(!o)return null;i.shaderSource(o,n),i.compileShader(o);let s=i.createProgram();return s?(i.attachShader(s,a),i.attachShader(s,o),i.linkProgram(s),{program:s,shaders:[o],name:r}):(i.deleteShader(o),null)}function su(e,t,n,r){let i=e.gl,a=iu(t,n),o=e.started.get(a),s;if(o&&o.length>0){let t=o.shift();if(o.length===0&&e.started.delete(a),!t)return null;s=Ve(i,t).program}else o&&e.started.delete(a),s=e.sharedVs?uu(e,e.sharedVs,t,n,r):cu(i,ze(i,t,n,e=>i.linkProgram(e),r));if(!s)return null;let c=new Map;return{program:s,loc:e=>(c.has(e)||c.set(e,i.getUniformLocation(s,e)),c.get(e)??null)}}function cu(e,t){return t?Ve(e,t).program:null}function lu(e,t,n,r){let i=e.createShader(t);return i?(e.shaderSource(i,n),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(Te(e,i,r),e.deleteShader(i),null)):null}function uu(e,t,n,r,i){let a=e.gl,o=t.get(n);if(o===void 0&&(o=lu(a,a.VERTEX_SHADER,n,i),t.set(n,o)),!o)return null;let s=lu(a,a.FRAGMENT_SHADER,r,i);if(!s)return null;let c=a.createProgram();return c?(a.attachShader(c,o),a.attachShader(c,s),a.linkProgram(c),a.deleteShader(s),a.getProgramParameter(c,a.LINK_STATUS)?c:(nt(a,c,i),a.deleteProgram(c),null)):(a.deleteShader(s),null)}function du(e,t){if(e.sharedVs)return t();let n=new Map;e.sharedVs=n;try{return t()}finally{e.sharedVs=null;for(let t of n.values())t&&e.gl.deleteShader(t)}}function fu(e){let t=e.getExtension(`WEBGL_lose_context`);t&&(Ee(e.canvas),t.loseContext())}function pu(){let e=ru();if(!e)return`canvas が作れない`;typeof document<`u`&&Pe(e,`向きの場`);let t=e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1});if(!t)return`WebGL2 の context が作れない`;let n=t.isContextLost();if(Be(t,n),n)return`向きの場の WebGL の context を失った`;if(!t.getExtension(`EXT_color_buffer_float`))return fu(t),`EXT_color_buffer_float が無い`;rn(t);let r=t.createFramebuffer(),i=t.createVertexArray();if(!r||!i)return fu(t),`向きの場の shader が作れない`;let a={gl:t,lost:!1,flow:null,framebuffer:r,vao:i,skel:null,stroke:null,stack:null,fit:null,across:null,runAcross:null,started:new Map,startedGroups:new Map,sharedVs:null,stepVs:new Map};return e.addEventListener(`webglcontextlost`,()=>{a.lost=!0,Q===a&&(Q=null)}),a}function mu(e){let t=nu.map((t,n)=>su(e,tu,t,`flow/${n+1}`));if(t.some(e=>e===null)){for(let n of t)n&&e.gl.deleteProgram(n.program);return null}let[n,r,i,a,o]=t;return{seed:n,jfa:r,angle:i,blurH:a,blurV:o}}function $(e,t,n,r,i,a,o){let s=e.createTexture();return s?(e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,t,n,r,0,i,a,o),mc(s,t),s):null}function hu(e,t){let n=e=>e.map(e=>[tu,e]);switch(t){case`flow`:return e.flow?[]:n(nu);case`skeleton`:return e.skel?[]:n(ku);case`stroke`:return e.stroke?[]:[...n(ld),[zu,Bu]];case`hidden`:return e.stroke&&e.stroke.hidden!==void 0?[]:Gc.map(([,e,t])=>[e??tu,t]);case`stack`:return e.stack?[]:n(Sd);case`fit`:return e.fit?[]:n(Ol);case`across`:return e.across?[]:n([Md]);case`runAcross`:return e.runAcross?[]:n([Id])}}function gu(){return new Promise(e=>{let t=globalThis.requestAnimationFrame;typeof t==`function`?t.call(globalThis,()=>e()):setTimeout(e,16)})}async function _u(e){Je()||await X();let t;try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=pu();if(typeof e==`string`)return;Q=e}if(t=Q,Ae(t.gl),!Oe(t.gl))return}catch{return}let n=[];try{let r=!1;for(let i of e){let e=t.startedGroups.get(i);if(!e){e=[];for(let[n,[a,o]]of hu(t,i).entries()){let s=au(t,a,o,`${i}/${n+1}`);s&&e.push(s),r=!0}t.startedGroups.set(i,e)}n.push(...e)}if(n.length===0)return;r&&t.gl.flush()}catch{return}for(;;){if(Je()||await X(),t.lost||t.gl.isContextLost())return;let e=new Set;for(let n of t.started.values())for(let t of n)e.add(t);if(n.every(n=>!e.has(n)||Re(t.gl,n)))return;await gu()}}function vu(e,t,n){return fc(()=>lc(yu(e,t),n),n)}function*yu(e,t){let{width:n,height:r}=e;if(n<=0||r<=0)return{ok:!0,field:{width:n,height:r,scale:e.scale,dir:new Float32Array,coherence:new Float32Array}};if(n>eu||r>eu)return{ok:!1,reason:`mask が大きすぎる(${n}×${r})`};try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=pu();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let n=Q;if(!n.flow&&(n.flow=du(n,()=>mu(n)),!n.flow))return{ok:!1,reason:`向きの場の shader が作れない`};let r=yield*bu(n,n.flow,e,t);return n.gl.isContextLost()?(n.lost=!0,Q===n&&(Q=null),{ok:!1,reason:`向きの場の WebGL の context を失った`}):r}catch(e){return{ok:!1,reason:`向きの場の計算に失敗した: ${String(e)}`}}}function*bu(e,t,n,r){let{gl:i}=e,{width:a,height:o}=n,s=i.getParameter(i.MAX_TEXTURE_SIZE);if(a>s||o>s)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${s})を越える`};let c=hs(r.sigma,n.scale),l=gs(c,a,o),u=new Float32Array(l+1);for(let e=0;e<=l;e+=1)u[e]=_s(e,c);let d=[],f=e=>{if(!e)throw Error(`texture が作れない`);return d.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let s=f($(i,i.R8,a,o,i.RED,i.UNSIGNED_BYTE,xu(n))),c=f($(i,i.R32F,l+1,1,i.RED,i.FLOAT,u)),d=f($(i,i.RG16I,a,o,i.RG_INTEGER,i.SHORT,null)),p=f($(i,i.RG16I,a,o,i.RG_INTEGER,i.SHORT,null)),m=f($(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null)),h=f($(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null)),g=f($(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,e.framebuffer),i.bindVertexArray(e.vao),i.viewport(0,0,a,o),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST);let _=e=>{i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e,0);let t=gc(i,e);return t===i.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${t.toString(16)})`},v=(e,t,n,r)=>{i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,r),i.uniform1i(e.loc(n),t)},y=()=>i.drawArrays(i.TRIANGLES,0,3),b=_(d);if(b)return{ok:!1,reason:b};i.useProgram(t.seed.program),v(t.seed,0,`uMask`,s),y();let x=d,S=p,C=1;for(;C*2<Math.max(a,o);)C*=2;let w=[];for(let e=C;e>=1;e=Math.floor(e/2))w.push(e);w.push(1),i.useProgram(t.jfa.program),i.uniform2i(t.jfa.loc(`uSize`),a,o);for(let e of w){if(b=_(S),b)return{ok:!1,reason:b};v(t.jfa,0,`uSeed`,x),i.uniform1i(t.jfa.loc(`uStep`),e),y();let n=x;x=S,S=n}if(b=_(m),b||(i.useProgram(t.angle.program),v(t.angle,0,`uMask`,s),v(t.angle,1,`uSeed`,x),i.uniform2i(t.angle.loc(`uSize`),a,o),y(),b=_(h),b)||(i.useProgram(t.blurH.program),v(t.blurH,0,`uSrc`,m),v(t.blurH,1,`uWeights`,c),i.uniform1i(t.blurH.loc(`uRadius`),l),i.uniform2i(t.blurH.loc(`uSize`),a,o),y(),b=_(g),b))return{ok:!1,reason:b};let T=vs(r.angle);i.useProgram(t.blurV.program),v(t.blurV,0,`uSrc`,h),v(t.blurV,1,`uWeights`,c),v(t.blurV,2,`uMask`,s),i.uniform1i(t.blurV.loc(`uRadius`),l),i.uniform2i(t.blurV.loc(`uSize`),a,o),i.uniform1f(t.blurV.loc(`uEpsilon`),ys(r.epsilon)),i.uniform1f(t.blurV.loc(`uZero`),ms),i.uniform2f(t.blurV.loc(`uFallback`),T.x,T.y),y();let E=new Float32Array(a*o*4);if(yield Bs(i,0,0,a,o,i.RGBA,i.FLOAT,E),i.isContextLost())return{ok:!1,reason:`向きの場の WebGL の context を失った`};let D=yield Ws(i);if(D!==i.NO_ERROR)return{ok:!1,reason:`向きの場の WebGL の誤り(0x${D.toString(16)})`};let O=a*o,k=new Float32Array(2*O),A=new Float32Array(O);for(let e=0;e<O;e+=1){let t=E[4*e],n=E[4*e+1],r=E[4*e+2];if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(r))return{ok:!1,reason:`向きの場に有限でない値がある`};k[2*e]=t,k[2*e+1]=n,A[e]=r}return{ok:!0,field:{width:a,height:o,scale:n.scale,dir:k,coherence:A}}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of d)i.deleteTexture(e)}}}function xu(e){let t=new Uint8Array(e.width*e.height),{data:n}=e;for(let e=0;e<t.length;e+=1)t[e]=n[e]===0?0:255;return t}var Su=8,Cu=`#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform usampler2D uMask;
uniform ivec2 uSize;
out ivec2 o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  o = texelFetch(uMask, p, 0).r != 0u ? ivec2(-1, uSize.y) : ivec2(p.y, p.y);
}`,wu=`#version 300 es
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
}`,Tu=`#version 300 es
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
}`,Eu=`#version 300 es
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
}`,Du=`#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
uniform usampler2D uA;
uniform usampler2D uB;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * ${Su};
  int m = 0;
  for (int j = 0; j < ${Su}; j++) {
    for (int i = 0; i < ${Su}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y && texelFetch(uA, q, 0).r != texelFetch(uB, q, 0).r) m = 1;
    }
  }
  o = m;
}`,Ou=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uSrc;
uniform ivec2 uSize;
out int o;
void main() {
  ivec2 base = ivec2(gl_FragCoord.xy) * ${Su};
  int m = 0;
  for (int j = 0; j < ${Su}; j++) {
    for (int i = 0; i < ${Su}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y) m = max(m, texelFetch(uSrc, q, 0).r);
    }
  }
  o = m;
}`,ku=[Cu,wu,Tu,Eu,Du,Ou,`#version 300 es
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
}`];function Au(e){let t=e.gl,n=ku.map((t,n)=>su(e,tu,t,`skeleton/${n+1}`));if(n.some(e=>e===null)){for(let e of n)e&&t.deleteProgram(e.program);return null}let[r,i,a,o,s,c,l]=n;return{colInit:r,colScan:i,row:a,zs:o,diff:s,reduce:c,pack:l}}function ju(e,t){return fc(()=>lc(Mu(e),t),t)}function*Mu(e){let{width:t,height:n}=e;if(t<=0||n<=0)return{ok:!0,field:{width:Math.max(0,t),height:Math.max(0,n),skeleton:new Uint8Array,d2:new Int32Array}};if(t>eu||n>eu)return{ok:!1,reason:`mask が大きすぎる(${t}×${n})`};try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=pu();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let t=Q;if(!t.skel&&(t.skel=du(t,()=>Au(t)),!t.skel))return{ok:!1,reason:`骨格の shader が作れない`};let n=yield*Nu(t,t.skel,e);return t.gl.isContextLost()?(t.lost=!0,Q===t&&(Q=null),{ok:!1,reason:`骨格の WebGL の context を失った`}):n}catch(e){return{ok:!1,reason:`骨格の計算に失敗した: ${String(e)}`}}}function*Nu(e,t,n){let{gl:r}=e,{width:i,height:a}=n,o=r.getParameter(r.MAX_TEXTURE_SIZE);if(i>o||a>o)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${o})を越える`};let s=[],c=e=>{if(!e)throw Error(`texture が作れない`);return s.push(e),e},l=`骨格の WebGL の context を失った`;r.pixelStorei(r.UNPACK_ALIGNMENT,1);try{let o=new Uint8Array(i*a);for(let e=0;e<o.length;e+=1)o[e]=n.data[e]===0?0:1;let s=c($(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,o)),u=c($(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,null)),d=c($(r,r.R8UI,i,a,r.RED_INTEGER,r.UNSIGNED_BYTE,null)),f=c($(r,r.RG32I,i,a,r.RG_INTEGER,r.INT,null)),p=c($(r,r.RG32I,i,a,r.RG_INTEGER,r.INT,null)),m=c($(r,r.R32I,i,a,r.RED_INTEGER,r.INT,null));r.bindFramebuffer(r.FRAMEBUFFER,e.framebuffer),r.bindVertexArray(e.vao),r.disable(r.BLEND),r.disable(r.DEPTH_TEST),r.disable(r.SCISSOR_TEST);let h=(e,t,n)=>{r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let i=gc(r,e);return r.viewport(0,0,t,n),i===r.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${i.toString(16)})`},g=(e,t,n,i)=>{r.activeTexture(r.TEXTURE0+t),r.bindTexture(r.TEXTURE_2D,i),r.uniform1i(e.loc(n),t)},_=()=>r.drawArrays(r.TRIANGLES,0,3),v=function*(e){let n=Math.ceil(i/Su),o=Math.ceil(a/Su),s=c($(r,r.R32I,n,o,r.RED_INTEGER,r.INT,null)),u=e(s,n,o);if(u)return u;for(;n>1||o>1;){let e=Math.ceil(n/Su),i=Math.ceil(o/Su),a=c($(r,r.R32I,e,i,r.RED_INTEGER,r.INT,null)),l=h(a,e,i);if(l)return l;r.useProgram(t.reduce.program),g(t.reduce,0,`uSrc`,s),r.uniform2i(t.reduce.loc(`uSize`),n,o),_(),s=a,n=e,o=i}let d=h(s,1,1);if(d)return d;let f=new Int32Array(4);return yield Bs(r,0,0,1,1,r.RGBA_INTEGER,r.INT,f),r.isContextLost()?l:f[0]},y=h(f,i,a);if(y)return{ok:!1,reason:y};r.useProgram(t.colInit.program),g(t.colInit,0,`uMask`,s),r.uniform2i(t.colInit.loc(`uSize`),i,a),_();let b=f,x=p;r.useProgram(t.colScan.program),r.uniform2i(t.colScan.loc(`uSize`),i,a);for(let e=1;e<a;e*=2){if(y=h(x,i,a),y)return{ok:!1,reason:y};g(t.colScan,0,`uSrc`,b),r.uniform1i(t.colScan.loc(`uStep`),e),_();let n=b;b=x,x=n}if(y=h(m,i,a),y)return{ok:!1,reason:y};r.useProgram(t.row.program),g(t.row,0,`uCol`,b),r.uniform2i(t.row.loc(`uSize`),i,a),_();let S=yield*v((e,n,o)=>h(e,n,o)||(r.useProgram(t.reduce.program),g(t.reduce,0,`uSrc`,m),r.uniform2i(t.reduce.loc(`uSize`),i,a),_(),null));if(typeof S==`string`)return{ok:!1,reason:S};let C=s,w=d,T=()=>{for(let e=0;e<2;e+=1){let n=h(e===0?u:w,i,a);if(n)return n;r.useProgram(t.zs.program),g(t.zs,0,`uSrc`,e===0?C:u),r.uniform1i(t.zs.loc(`uStep`),e),r.uniform2i(t.zs.loc(`uSize`),i,a),_()}return null},E=Math.ceil(Math.sqrt(S))+1,D=0,O=!0;for(;;){for(let e=0;e<E;e+=1){if(!O){let e=C;C=w,w=e}if(O=!1,y=T(),y)return{ok:!1,reason:y}}D+=E;let e=C,n=w,o=yield*v((o,s,c)=>h(o,s,c)||(r.useProgram(t.diff.program),g(t.diff,0,`uA`,e),g(t.diff,1,`uB`,n),r.uniform2i(t.diff.loc(`uSize`),i,a),_(),null));if(typeof o==`string`)return{ok:!1,reason:o};if(o===0)break;E=D}if(y=h(c($(r,r.RGBA32I,i,a,r.RGBA_INTEGER,r.INT,null)),i,a),y)return{ok:!1,reason:y};r.useProgram(t.pack.program),g(t.pack,0,`uD2`,m),g(t.pack,1,`uSkel`,w),_();let k=i*a,A=new Int32Array(4*k);if(yield Bs(r,0,0,i,a,r.RGBA_INTEGER,r.INT,A),r.isContextLost())return{ok:!1,reason:l};let j=yield Ws(r);if(j!==r.NO_ERROR)return{ok:!1,reason:`骨格の WebGL の誤り(0x${j.toString(16)})`};let M=new Uint8Array(k),N=new Int32Array(k);for(let e=0;e<k;e+=1)N[e]=A[4*e],M[e]=A[4*e+1];return{ok:!0,field:{width:i,height:a,skeleton:M,d2:N}}}finally{if(!r.isContextLost()){r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindVertexArray(null);for(let e of s)r.deleteTexture(e)}}}var Pu=1024,Fu=`
uniform highp isampler2D uPtI;
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
`,Iu=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Fu}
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
}`,Lu=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Fu}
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
}`,Ru=`
uniform highp isampler2D uForbid;
uniform int uCut;
bool forbidden(ivec2 p, int k) {
  if (uCut == 0) return false;
  ivec4 f = texelFetch(uForbid, p, 0);
  return f.x == k || f.y == k || f.z == k || f.w == k;
}
`,zu=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Fu}
${Ru}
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
}`,Bu=`#version 300 es
precision highp float;
precision highp int;
flat in ivec4 vSeed;
out ivec4 o;
void main() {
  o = vSeed;
}`,Vu=`
${Fu}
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
`,Hu=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Vu}
out int o;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  o = 0;
  if (texelFetch(uMask, p, 0).r <= 0.5) return;
  gS = ivec4(-1);
  gOver = false;
  for (int c = 0; c < uCutN; c++) cutApply(c, p);
  o = gOver ? 1 : 0;
}`,Uu=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Vu}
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
}`,Wu=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Vu}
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
}`,Gu=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Ru}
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
}`,Ku=128,qu=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform isampler2D uA;
uniform isampler2D uB;
uniform ivec2 uSize;
uniform int uBitmapLabCh;
uniform int uTile;
uniform int uTilesX;
out ivec4 o;
int changed(ivec2 c) {
  ivec2 base = c * ${Su};
  int m = 0;
  for (int j = 0; j < ${Su}; j++) {
    for (int i = 0; i < ${Su}; i++) {
      ivec2 q = base + ivec2(i, j);
      if (q.x < uSize.x && q.y < uSize.y && texelFetch(uA, q, 0) != texelFetch(uB, q, 0)) m = 1;
    }
  }
  return m;
}

ivec4 tileBitmap(ivec2 c) {
  int first = c.y * ${Ku};
  ivec2 base = ivec2(c.x % uTilesX, c.x / uTilesX) * uTile;
  ivec2 end = min(base + ivec2(uTile), uSize);
  uvec4 bits = uvec4(0u);
  for (int y = base.y; y < end.y; y++) {
    for (int x = base.x; x < end.x; x++) {
      ivec4 v = texelFetch(uA, ivec2(x, y), 0);
      int label = (uBitmapLabCh == 2 ? v.z : v.y) - first;
      if (label >= 0 && label < ${Ku}) {
        bits[label / 32] |= 1u << (label % 32);
      }
    }
  }
  return ivec4(bits);
}

void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  if (uBitmapLabCh == 0) o = ivec4(changed(c), 0, 0, 0);
  else o = tileBitmap(c);
}`,Ju=`
uniform highp isampler2D uTileBitmap;
uniform bool uTileBitmapOn;
bool tileHasLabel(ivec2 c) {
  if (!uTileBitmapOn) return true;
  ivec4 bits = texelFetch(uTileBitmap, ivec2(c.x, c.y / ${Ku}), 0);
  int word = (c.y % ${Ku}) / 32;
  return (uint(bits[word]) & (1u << (c.y % 32))) != 0u;
}
`,Yu=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Ju}
uniform isampler2D uProp;
uniform highp sampler2D uTan;
uniform ivec2 uSize;
uniform int uTile;
uniform int uTilesX;
uniform int uPW;
out vec4 o;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  if (!tileHasLabel(c)) {
    o = vec4(0.0);
    return;
  }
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
}`,Xu=`#version 300 es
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
}`,Zu=`#version 300 es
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
}`,Qu=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${Ju}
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
  if (!tileHasLabel(c)) {
    o = vec4(0.0);
    return;
  }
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
}`;function $u(e){let t=new Float32Array([e]);if(t[0]>e){let e=new Uint32Array(t.buffer);t[0]>0?--e[0]:t[0]<0?e[0]+=1:t[0]=-14e-46}return t[0]}var ed=`#version 300 es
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
}`,td=`#version 300 es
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
}`,nd=`#version 300 es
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
}`;function rd(e){return{strokeOverlap:e.strokeOverlap===`stack`?`stack`:`exclusive`,strokeOverTrim:e.strokeOverTrim===!0,strokeOverlapBend:typeof e.strokeOverlapBend==`number`?e.strokeOverlapBend:NaN,strokeOverlapBack:typeof e.strokeOverlapBack==`number`?e.strokeOverlapBack:NaN}}var id=e=>e.strokeTCut===!0;function ad(e){return{strokeTBack:e.strokeTBack===void 0?2.5:e.strokeTBack,strokeCornerMinSep:e.strokeCornerMinSep===void 0?15:e.strokeCornerMinSep,strokeOverlapBend:typeof e.strokeOverlapBend==`number`?e.strokeOverlapBend:NaN}}var od=e=>e.strokeOverlap===`stack`||e.strokeOverTrim===!0,sd=e=>e.strokeRunAcross===!0&&e.strokeSigma===1/0;function cd(e,t,n,r,i){let a=e.label.length,o=new Float32Array(r.buffer,r.byteOffset,r.length),s=new Int32Array(i).fill(-1);for(let t=0;t<a;t+=1){let n=e.label[t];n>=0&&n<i&&s[n]<0&&(s[n]=t)}let c=Array.from({length:i},(t,n)=>s[n]>=0?[e.dir[2*s[n]],e.dir[2*s[n]+1]]:null),l=n.bands.map(e=>zs(e.c,c)),u=n.bands.map(e=>e.c.repUnder),d=new Int32Array(a),f=new Int32Array(a),p=new Int32Array(a).fill(-1),m=new Float32Array(2*a),h=Float32Array.from(e.dir),g=Float32Array.from(e.coherence);for(let t=0;t<a;t+=1){let n=r[4*t],i=(n&65535)-1,a=(n>>>16)-1;if(d[t]=i,f[t]=r[4*t+2],a>=0){let{angA:e,delta:n}=l[a],r=e+n*o[4*t+3];p[t]=u[a],m[2*t]=Math.cos(r),m[2*t+1]=Math.sin(r)}i<0||i===e.label[t]||s[i]<0||(h[2*t]=e.dir[2*s[i]],h[2*t+1]=e.dir[2*s[i]+1],g[t]=e.coherence[s[i]])}return{width:e.width,height:e.height,scale:e.scale,label:f,dir:h,coherence:g,strokeCoherence:e.strokeCoherence,strokeDir:e.strokeDir,strokeOf:d,hidden:p,hiddenDir:m,crosses:t.crosses.map(e=>({junction:e.junction,fallback:e.fallback,trim:e.trim,repOver:e.repOver,repUnder:e.repUnder}))}}var ld=[Iu,Lu,Gu,qu,Ou,Yu,Xu,Zu,Qu,ed,td,nd];function ud(e){let t=e.gl,n=ld.map((t,n)=>su(e,tu,t,`stroke/${n+1}`)),r=su(e,zu,Bu,`stroke/seed`),i=t.createFramebuffer();if(n.some(e=>e===null)||!r||!i){for(let e of n)e&&t.deleteProgram(e.program);return r&&t.deleteProgram(r.program),i&&t.deleteFramebuffer(i),null}let[a,o,s,c,l,u,d,f,p,m,h,g]=n;return{inside:a,tangent:o,seed:r,prop:s,diff:c,reduce:l,sumTile:u,sumAll:d,dirK:f,momTile:p,vec:m,blurH:h,blurV:g,framebuffer:i}}function dd(e){let t=[Hu,Uu,Wu].map((t,n)=>su(e,tu,t,`stroke/cut/${n+1}`)),[n,r,i]=t;if(n&&r&&i)return{over:n,flag:r,forbid:i};for(let n of t)n&&e.gl.deleteProgram(n.program);return null}function fd(e,t,n){let r=Math.max(0,e.width|0),i=Math.max(0,e.height|0),a=r*i,o=vs(n),s=new Float32Array(2*a);for(let e=0;e<a;e+=1)s[2*e]=o.x,s[2*e+1]=o.y;let c=new Float32Array(2*t);for(let e=0;e<t;e+=1)c[2*e]=o.x,c[2*e+1]=o.y;return{width:r,height:i,scale:e.scale,label:new Int32Array(a).fill(-1),dir:s,coherence:new Float32Array(a),strokeCoherence:new Float32Array(t),strokeDir:c}}function pd(e){let t=typeof e.strokePhaseAngle==`number`&&Number.isFinite(e.strokePhaseAngle)?e.strokePhaseAngle:20;return Math.cos(t*Math.PI/180)}var md=16,hd=new Map;function gd(e){let{width:t,height:n,data:r}=e,i=t*n,a=2166136261,o=16777619;for(let e=0;e<i;e+=1){let t=r[e]===0?0:1;a=Math.imul(a^t,16777619)>>>0,o=Math.imul(o,31)+t+1>>>0}return`${t}x${n}:${a.toString(16)}:${o.toString(16)}`}function _d(e,t,n,r,i){return fc(()=>lc(vd(e,t,n,r),i),i)}function*vd(e,t,n,r){let{width:i,height:a}=e,o=t.length,s=0;for(let e of t)s+=e.x.length;if(i<=0||a<=0||s===0){let t=fd(e,o,n.angle);if(sd(n)&&(t.runAcross=Ld(s,o)),t.strokeMoments=new Float32Array(7*o),od(n)){let e=t.label.length;t.strokeOf=new Int32Array(e).fill(-1),t.hidden=new Int32Array(e).fill(-1),t.hiddenDir=new Float32Array(2*e),t.crosses=[]}return id(n)&&(t.cuts=(r??[]).flatMap((e,t)=>e.kind===`T`?[{junction:t,kind:e.over.length>0?`T`:`corner`,fallback:`section`}]:[])),{ok:!0,field:t}}if(i>eu||a>eu)return{ok:!1,reason:`mask が大きすぎる(${i}×${a})`};try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=pu();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let i=Q;if(!i.stroke&&(i.stroke=du(i,()=>ud(i)),!i.stroke))return{ok:!1,reason:`画の場の shader が作れない`};let a=null;if(od(n)&&(i.stroke.hidden===void 0&&(i.stroke.hidden=du(i,()=>Kc((e,t)=>su(i,e??tu,t,`hidden/${Gc.findIndex(([,,e])=>e===t)+1}`)))),a=i.stroke.hidden,!a))return{ok:!1,reason:`隠れた層の段の shader が作れない`};let o=yield*yd(i,i.stroke,e,t,s,n,a,r??[]);return i.gl.isContextLost()?(i.lost=!0,Q===i&&(Q=null),{ok:!1,reason:`画の場の WebGL の context を失った`}):o}catch(e){return{ok:!1,reason:`画の場の計算に失敗した: ${String(e)}`}}}function*yd(e,t,n,r,i,a,o,s){let{gl:c}=e,{width:l,height:u}=n,d=r.length,f=c.getParameter(c.MAX_TEXTURE_SIZE);if(l>f||u>f)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${f})を越える`};let p=Math.min(Pu,f),m=Math.ceil(i/p);if(m>f||d>f)return{ok:!1,reason:`画の点が多すぎる(${d} 画・${i} 点)`};let h=32,g=Math.min(f,4096);for(;Math.ceil(l/h)*Math.ceil(u/h)>g;)h*=2;let _=Math.ceil(l/h),v=_*Math.ceil(u/h),y=Math.ceil(d/Ku),b=xs(a.strokeReach),x=new Float32Array(p*m*4),S=new Int32Array(p*m*4),C=new Int32Array(p*m*4),w=new Int32Array(p*m*2),T=new Int32Array(d),E=0,D=0;for(let e=0;e<d;e+=1){let t=r[e],n=t.x.length,i=bs(t),{rc2:a}=Ss(t,i,b),o=D;T[e]=o;for(let r=0;r<n;r+=1,D+=1){let s=t.r[r];s>E&&(E=s),x[4*D]=t.x[r],x[4*D+1]=t.y[r],x[4*D+2]=s,x[4*D+3]=i[r],S[4*D]=t.x[r],S[4*D+1]=t.y[r],S[4*D+2]=a[r],S[4*D+3]=e,C[4*D]=r,C[4*D+1]=o,C[4*D+2]=n;let c=3*s,l=r;for(;l>0&&Math.abs(i[l-1]-i[r])<=c;)--l;let u=r;for(;u<n-1&&Math.abs(i[u+1]-i[r])<=c;)u+=1;w[2*D]=l,w[2*D+1]=u}}let O=[],k=e=>{if(!e)throw Error(`texture が作れない`);return O.push(e),e},A=null,j=null,M=[],N=`画の場の WebGL の context を失った`;c.pixelStorei(c.UNPACK_ALIGNMENT,1);try{let g=k($(c,c.R8,l,u,c.RED,c.UNSIGNED_BYTE,xu(n))),b=k($(c,c.RGBA32F,p,m,c.RGBA,c.FLOAT,x)),D=k($(c,c.RGBA32I,p,m,c.RGBA_INTEGER,c.INT,S)),O=k($(c,c.RGBA32I,p,m,c.RGBA_INTEGER,c.INT,C)),P=k($(c,c.RG32I,p,m,c.RG_INTEGER,c.INT,w)),F=k($(c,c.R32I,p,m,c.RED_INTEGER,c.INT,null)),I=k($(c,c.RGBA32F,p,m,c.RGBA,c.FLOAT,null)),L=k($(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),R=k($(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),z=a.strokeTileBitmapOff===!0?null:k($(c,c.RGBA32I,v,y,c.RGBA_INTEGER,c.INT,null)),ee=k($(c,c.RGBA32F,v,d,c.RGBA,c.FLOAT,null)),B=k($(c,c.RGBA32F,1,d,c.RGBA,c.FLOAT,null)),te=new Float32Array(2*d);for(let e=0;e<d;e+=1){let t=r[e],i=t.x.length-1>>1;te[2*e]=(t.x[i]+.5)/n.scale,te[2*e+1]=(t.y[i]+.5)/n.scale}let V=k($(c,c.RG32F,1,d,c.RG,c.FLOAT,te));c.bindFramebuffer(c.FRAMEBUFFER,t.framebuffer),c.bindVertexArray(e.vao),c.disable(c.BLEND),c.disable(c.DEPTH_TEST),c.disable(c.SCISSOR_TEST);let H=(e,t,n,r=``)=>{c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,e,0);let i=gc(c,e,r);return c.viewport(0,0,t,n),i===c.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${i.toString(16)})`},U=(e,t,n,r)=>{c.activeTexture(c.TEXTURE0+t),c.bindTexture(c.TEXTURE_2D,r),c.uniform1i(e.loc(n),t)},W=()=>c.drawArrays(c.TRIANGLES,0,3),ne=(e,n)=>{if(!z)return null;let r=H(z,v,y);if(r)return r;let i=t.diff;return c.useProgram(i.program),U(i,0,`uA`,e),c.uniform1i(i.loc(`uB`),0),c.uniform1i(i.loc(`uBitmapLabCh`),n),c.uniform2i(i.loc(`uSize`),l,u),c.uniform1i(i.loc(`uTile`),h),c.uniform1i(i.loc(`uTilesX`),_),W(),null},re=(e,t)=>{U(e,4,`uTileBitmap`,z??t),c.uniform1i(e.loc(`uTileBitmapOn`),+!!z)},ie=(n,i,a)=>{let o=t.cut??du(e,()=>dd(e));if(!o)return`画の切りの shader が作れない`;t.cut=o;let s=n.raster,h=new Int32Array(4*i*4),_=(e,t)=>4*(t*i+e),v=0;for(let e of s)v+=e.kind===`T`?e.verts.length/2+e.ends.length:0;let y=Math.min(Pu,f),b=Math.max(1,Math.ceil(v/y));if(b>f)return`切りの表が大きすぎる`;let x=new Int32Array(4*y*b),S=0;s.forEach((e,t)=>{if(h.set([e.kind===`T`?0:1,e.x0,e.y0,e.x1],_(t,0)),e.kind===`T`){let n=e.verts.length/2;h.set([e.y1,e.q,S,n],_(t,1));for(let t=0;t<n;t+=1,S+=1)x[4*S]=e.verts[2*t],x[4*S+1]=e.verts[2*t+1];h.set([S,e.ends.length,0,0],_(t,2));for(let t of e.ends)x[4*S++]=t}else h.set([e.y1,e.q,e.k0,e.k1],_(t,1)),h.set([e.jx,e.jy,e.nx,e.ny],_(t,2)),h.set([T[e.k0],r[e.k0].x.length,T[e.k1],r[e.k1].x.length],_(t,3))});let C=new Int32Array(p*m);Qc(r).forEach((e,t)=>C.set(e,T[t]));let w=k($(c,c.RGBA32I,i,4,c.RGBA_INTEGER,c.INT,h)),E=k($(c,c.RGBA32I,y,b,c.RGBA_INTEGER,c.INT,x)),O=k($(c,c.R32I,p,m,c.RED_INTEGER,c.INT,C)),A=k($(c,c.R32I,l,u,c.RED_INTEGER,c.INT,null)),j=k($(c,c.RGBA32I,l,u,c.RGBA_INTEGER,c.INT,null)),M=e=>{c.useProgram(e.program),U(e,0,`uPtI`,D),U(e,1,`uCutH`,w),U(e,2,`uCutL`,E),U(e,3,`uPtR2`,O),U(e,4,`uMask`,g),c.uniform1i(e.loc(`uPW`),p),c.uniform1i(e.loc(`uCutN`),i),c.uniform1i(e.loc(`uLW`),y)},N=H(A,l,u);return N||(M(o.over),W(),N=H(a,4,d+i),N)||(c.viewport(0,d,1,i),M(o.flag),U(o.flag,5,`uOver`,A),c.uniform1i(o.flag.loc(`uFlagRow`),d),W(),N=H(j,l,u),N)?N:(M(o.forbid),U(o.forbid,5,`uFlags`,a),c.uniform1i(o.forbid.loc(`uFlagRow`),d),W(),j)},G=H(F,p,m);if(G||(c.useProgram(t.inside.program),U(t.inside,0,`uPtI`,D),U(t.inside,1,`uPtJ`,O),c.uniform1i(t.inside.loc(`uPW`),p),c.uniform1i(t.inside.loc(`uP`),i),W(),G=H(I,p,m),G))return{ok:!1,reason:G};c.useProgram(t.tangent.program),U(t.tangent,0,`uPtI`,D),U(t.tangent,1,`uPtF`,b),U(t.tangent,2,`uPtJ`,O),U(t.tangent,3,`uInside`,F),U(t.tangent,4,`uPtW`,P),c.uniform1i(t.tangent.loc(`uPW`),p),c.uniform1i(t.tangent.loc(`uP`),i),W();let ae=e=>r.map((t,n)=>{let r=t.x.length,i=new Float64Array(r),a=new Float64Array(r),o=-1,s=0;for(let t=0;t<r;t+=1){let r=4*(T[n]+t);i[t]=e[r],a[t]=e[r+1],e[r+2]>.5&&(o<0&&(o=t),s=t+1)}return{tx:i,ty:a,lo:Math.max(0,o),hi:s}}),oe=id(a),K=o||oe?new Float32Array(4*p*m):null,se=null,ce;if(K){if(oe){if(yield Bs(c,0,0,p,m,c.RGBA,c.FLOAT,K),c.isContextLost())return{ok:!1,reason:N};se=ae(K)}else{if(j=c.createFramebuffer(),!j)throw Error(`接線の読みの framebuffer が作れない`);c.bindFramebuffer(c.READ_FRAMEBUFFER,j),c.framebufferTexture2D(c.READ_FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,I,0),c.bindFramebuffer(c.READ_FRAMEBUFFER,t.framebuffer),ce=Bs(c,0,0,p,m,c.RGBA,c.FLOAT,K,j)}}let le=se?el({mask:n,strokes:r,junctions:s,points:se},ad(a)):null,q=null,ue=le?le.raster.length:0;if(d+ue>f)return{ok:!1,reason:`画と切りの節が多すぎる(${d} 画・${ue} 節)`};let de=k($(c,c.RGBA32F,4,d+ue,c.RGBA,c.FLOAT,null));if(le&&ue>0){let e=ie(le,ue,de);if(typeof e==`string`)return{ok:!1,reason:e};q=e}let fe=(e,t)=>{U(e,t,`uForbid`,q??D),c.uniform1i(e.loc(`uCut`),+!!q)};if(A=c.createRenderbuffer(),!A)throw Error(`renderbuffer が作れない`);if(c.bindRenderbuffer(c.RENDERBUFFER,A),c.renderbufferStorage(c.RENDERBUFFER,c.DEPTH_COMPONENT32F,l,u),c.bindRenderbuffer(c.RENDERBUFFER,null),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,A),G=H(L,l,u,`depth32f`),G)return c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,null),{ok:!1,reason:G};c.clearBufferiv(c.COLOR,0,new Int32Array([-1,-1,-1,-1])),c.depthMask(!0),c.clearBufferfv(c.DEPTH,0,new Float32Array([1])),c.enable(c.DEPTH_TEST),c.depthFunc(c.LESS),c.useProgram(t.seed.program),U(t.seed,0,`uPtI`,D),U(t.seed,1,`uTan`,I),U(t.seed,2,`uMask`,g),c.uniform1i(t.seed.loc(`uPW`),p),c.uniform2i(t.seed.loc(`uSize`),l,u),c.uniform1f(t.seed.loc(`uK`),d),fe(t.seed,3),c.drawArrays(c.POINTS,0,i),c.disable(c.DEPTH_TEST),c.framebufferRenderbuffer(c.FRAMEBUFFER,c.DEPTH_ATTACHMENT,c.RENDERBUFFER,null);let pe=(e,n,r)=>{let i=Math.ceil(l/Su),a=Math.ceil(u/Su),o=k($(c,c.R32I,i,a,c.RED_INTEGER,c.INT,null)),s=e(o,i,a);if(s)return s;for(;i>1||a>1;){let e=Math.ceil(i/Su),n=Math.ceil(a/Su),r=k($(c,c.R32I,e,n,c.RED_INTEGER,c.INT,null)),s=H(r,e,n);if(s)return s;c.useProgram(t.reduce.program),U(t.reduce,0,`uSrc`,o),c.uniform2i(t.reduce.loc(`uSize`),i,a),W(),o=r,i=e,a=n}return r&&c.bindFramebuffer(c.FRAMEBUFFER,r),H(o,1,1)||Bs(c,0,0,1,1,c.RGBA_INTEGER,c.INT,n,r)},me=(e,n,r,i)=>pe((r,i,a)=>H(r,i,a)||(c.useProgram(t.diff.program),U(t.diff,0,`uA`,e),U(t.diff,1,`uB`,n),c.uniform2i(t.diff.loc(`uSize`),l,u),c.uniform1i(t.diff.loc(`uBitmapLabCh`),0),W(),null),r,i),he=L,J=R,ge=()=>H(J,l,u)||(c.useProgram(t.prop.program),U(t.prop,0,`uSrc`,he),U(t.prop,1,`uMask`,g),c.uniform2i(t.prop.loc(`uSize`),l,u),fe(t.prop,2),W(),null),_e=gd(n),ve=hd.get(_e),ye=ve!==void 0&&ve>0?ve:Math.ceil(E*1.5)+2,be=0,xe=0,Se=0,Ce=!0,we=new Int32Array(4);for(;;){for(let e=0;e<ye;e+=1){if(!Ce){let e=he;he=J,J=e}if(Ce=!1,G=ge(),G)return{ok:!1,reason:G}}Se+=ye;let e=me(he,J,we);if(typeof e==`string`)return{ok:!1,reason:e};if(yield be===0&&ce?[e,ce]:e,c.isContextLost())return{ok:!1,reason:N};if(be+=1,we[0]===0){xe=Se;break}ye=Se}let Te=J;if(G=ne(Te,1),G||(G=H(ee,v,d),G)||(c.useProgram(t.sumTile.program),U(t.sumTile,0,`uProp`,Te),U(t.sumTile,1,`uTan`,I),re(t.sumTile,Te),c.uniform2i(t.sumTile.loc(`uSize`),l,u),c.uniform1i(t.sumTile.loc(`uTile`),h),c.uniform1i(t.sumTile.loc(`uTilesX`),_),c.uniform1i(t.sumTile.loc(`uPW`),p),W(),G=H(B,1,d),G)||(c.useProgram(t.sumAll.program),U(t.sumAll,0,`uSrc`,ee),c.uniform1i(t.sumAll.loc(`uTiles`),v),W(),G=H(de,2,d),G))return{ok:!1,reason:G};c.useProgram(t.dirK.program),U(t.dirK,0,`uSum`,B),c.uniform1f(t.dirK.loc(`uFc`),ys(a.flowCoherence)),c.uniform1f(t.dirK.loc(`uZero`),$u(ms)),W();let Ee=null,De=null,Oe=Te;if(o&&K){let e=se??ae(K);Ee=Rs({mask:n,graph:{strokes:r,junctions:s},points:e},rd(a));let m=yield*Yc({gl:c,passes:o,sumAll:t.sumAll,W:l,H:u,K:d,P:i,PW:p,maxTex:f,tile:h,tilesX:_,nTiles:v,starts:T,counts:Int32Array.from(r,e=>e.x.length),strokeBoxes:r.map(e=>{if(!e.x.length)return null;let t=e.x[0],n=e.y[0],r=t,i=n;for(let a=1;a<e.x.length;a+=1)t=Math.min(t,e.x[a]),n=Math.min(n,e.y[a]),r=Math.max(r,e.x[a]),i=Math.max(i,e.y[a]);return[t,n,r,i]}),propSteps:Se,maskTex:g,propTex:Te,tanTex:I,ptITex:D,tileTex:ee,texture:(e,t,n,r,i,a)=>k($(c,e,t,n,r,i,a)),target:H,bind:U,drawChanged:me,lostReason:N,framebuffer:t.framebuffer,onRelease:e=>M.push(e)},Ee);if(typeof m==`string`)return{ok:!1,reason:m};De=m,Oe=m.tex}let ke=De?2:1;if(De&&(G=ne(Oe,ke),G))return{ok:!1,reason:G};let Ae=vs(a.angle),je=pd(a);for(let[e,r]of[[-1,2],[1,3]]){if(G=H(ee,v,d),G||(c.useProgram(t.momTile.program),U(t.momTile,0,`uLab`,Oe),U(t.momTile,1,`uMask`,g),U(t.momTile,2,`uDirK`,de),U(t.momTile,3,`uMid`,V),re(t.momTile,Oe),c.uniform1i(t.momTile.loc(`uLabCh`),ke),c.uniform1i(t.momTile.loc(`uK`),d),c.uniform2i(t.momTile.loc(`uSize`),l,u),c.uniform1i(t.momTile.loc(`uTile`),h),c.uniform1i(t.momTile.loc(`uTilesX`),_),c.uniform1f(t.momTile.loc(`uScale`),n.scale),c.uniform1f(t.momTile.loc(`uCosT`),je),c.uniform1f(t.momTile.loc(`uSide`),e),c.uniform2f(t.momTile.loc(`uFb`),Ae.x,Ae.y),W(),G=H(de,4,d),G))return{ok:!1,reason:G};c.viewport(r,0,1,d),c.useProgram(t.sumAll.program),U(t.sumAll,0,`uSrc`,ee),c.uniform1i(t.sumAll.loc(`uTiles`),v),W()}let Me=new Float32Array(16*(d+ue));if(yield Bs(c,0,0,4,d+ue,c.RGBA,c.FLOAT,Me),c.isContextLost())return{ok:!1,reason:N};let Ne=Ae,Pe=new Float32Array(d),Y=new Float32Array(2*d);for(let e=0;e<d;e+=1){let t=16*e;if(!Number.isFinite(Me[t])||!Number.isFinite(Me[t+1])||!Number.isFinite(Me[t+2]))return{ok:!1,reason:`画の場に有限でない値がある`};let n=Me[t+4];if(!Number.isFinite(n)||!Number.isFinite(Me[t+5])||!Number.isFinite(Me[t+6]))return{ok:!1,reason:`画の場に有限でない値がある`};Pe[e]=n,Me[t+7]>.5?(Y[2*e]=Ne.x,Y[2*e+1]=Ne.y):(Y[2*e]=Me[t+5],Y[2*e+1]=Me[t+6])}let Fe=sd(a)?Rd(e,n,r,i,g,Oe,!!De,Y,Ne,e=>Me[16*e+2]>0,f,k):void 0;if(c.bindFramebuffer(c.FRAMEBUFFER,t.framebuffer),G=H(Oe,l,u),G)return{ok:!1,reason:G};let Ie=l*u,Le=new Int32Array(4*Ie),Re=Bs(c,0,0,l,u,c.RGBA_INTEGER,c.INT,Le);if(yield Fe?[Re,Fe.read]:Re,c.isContextLost())return{ok:!1,reason:N};let ze=yield Ws(c);if(ze!==c.NO_ERROR)return{ok:!1,reason:`画の場の WebGL の誤り(0x${ze.toString(16)})`};let X=new Int32Array(Ie),Be=new Float32Array(2*Ie),Ve=new Float32Array(Ie);for(let e=0;e<Ie;e+=1){let t=Le[4*e+1];t>=0&&t<d?(X[e]=t,Be[2*e]=Y[2*t],Be[2*e+1]=Y[2*t+1],Ve[e]=Pe[t]):(X[e]=-1,Be[2*e]=Ne.x,Be[2*e+1]=Ne.y)}if(a.strokeSigma!==1/0){let r=yield*bd(c,t,e.vao,l,u,d,X,Te,I,p,hs(a.strokeSigma,n.scale),k);if(typeof r==`string`)return{ok:!1,reason:r};for(let e=0;e<Ie;e+=1){if(X[e]<0)continue;let t=r[4*e],n=r[4*e+1],i=r[4*e+2];if(!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(i))return{ok:!1,reason:`画の場に有限でない値がある`};let o=Math.hypot(t,n),s=Math.fround(i>0&&Number.isFinite(o/i)?Math.min(1,o/i):0);if(Ve[e]=s,Es(s,a.flowCoherence))Be[2*e]=Ne.x,Be[2*e+1]=Ne.y;else{let r=Math.atan2(n,t)/2;Be[2*e]=Math.cos(r),Be[2*e+1]=Math.sin(r)}}}let He=new Float32Array(7*d);for(let e=0;e<d;e+=1){let t=16*e,n=Y[2*e],r=Y[2*e+1],i=Math.hypot(n,r),a=i>0?-r/i:0,o=i>0?n/i:0,s=te[2*e]*a+te[2*e+1]*o,c=Math.fround(s),l=s-c;He[7*e]=c;for(let[n,r]of[[1,t+8],[4,t+12]]){let t=Me[r],i=Me[r+1],a=Me[r+2];if(!Number.isFinite(t)||!Number.isFinite(i)||!Number.isFinite(a))return{ok:!1,reason:`画の場に有限でない値がある`};He[7*e+n]=t,He[7*e+n+1]=i+t*l,He[7*e+n+2]=a+2*l*i+t*l*l}}let Ue={width:l,height:u,scale:n.scale,label:X,dir:Be,coherence:Ve,strokeCoherence:Pe,strokeDir:Y},We={...Ee&&De?cd(Ue,Ee,De,Le,d):Ue,strokeMoments:He},Ge=Fe?.finish();if(Ge&&(We.runAcross=Ge),le){let e=le.cuts.map(e=>({...e}));le.raster.forEach((t,n)=>{Me[16*(d+n)]>.5&&(e[t.ci].fallback=`crowded`)}),We.cuts=e}if(le&&se&&a.strokeTCutProbe===!0){let e=new Int32Array(4*Ie).fill(-1);if(q){if(G=H(q,l,u),G)return{ok:!1,reason:G};if(yield Bs(c,0,0,l,u,c.RGBA_INTEGER,c.INT,e),c.isContextLost())return{ok:!1,reason:N}}We.cutForbid=e,We.cutPoints=se.map(e=>({tx:Array.from(e.tx),ty:Array.from(e.ty),lo:e.lo,hi:e.hi}))}return hd.delete(_e),hd.set(_e,xe),hd.size>md&&hd.delete(hd.keys().next().value),{ok:!0,field:We}}finally{if(!c.isContextLost()){c.disable(c.DEPTH_TEST),c.bindFramebuffer(c.FRAMEBUFFER,null),c.bindVertexArray(null),j&&c.deleteFramebuffer(j);for(let e of O)c.deleteTexture(e);A&&c.deleteRenderbuffer(A);for(let e of M)e()}}}function*bd(e,t,n,r,i,a,o,s,c,l,u,d){let f=gs(u,r,i),p=new Float32Array(f+1);for(let e=0;e<=f;e+=1)p[e]=_s(e,u);let m=new Int32Array(a).fill(r),h=new Int32Array(a).fill(i),g=new Int32Array(a).fill(-1),_=new Int32Array(a).fill(-1);for(let e=0;e<r*i;e+=1){let t=o[e];if(t<0)continue;let n=e%r,i=(e-n)/r;n<m[t]&&(m[t]=n),n>g[t]&&(g[t]=n),i<h[t]&&(h[t]=i),i>_[t]&&(_[t]=i)}let v=d($(e,e.R32F,f+1,1,e.RED,e.FLOAT,p)),y=d($(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null)),b=d($(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null)),x=d($(e,e.RGBA32F,r,i,e.RGBA,e.FLOAT,null));e.bindFramebuffer(e.FRAMEBUFFER,t.framebuffer),e.bindVertexArray(n);let S=t=>{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let n=gc(e,t);return n===e.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${n.toString(16)})`},C=(t,n,r,i)=>{e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,i),e.uniform1i(t.loc(r),n)},w=()=>e.drawArrays(e.TRIANGLES,0,3),T=S(y);if(T||(e.viewport(0,0,r,i),e.useProgram(t.vec.program),C(t.vec,0,`uProp`,s),C(t.vec,1,`uTan`,c),e.uniform1i(t.vec.loc(`uPW`),l),w(),T=S(x),T))return T;e.clearBufferfv(e.COLOR,0,new Float32Array([0,0,0,0]));for(let n=0;n<a;n+=1){let a=m[n],o=g[n],s=h[n],c=_[n];if(o<0)continue;let l=Math.max(0,a-f),u=Math.min(r-1,o+f);if(T=S(b),T||(e.viewport(l,s,u-l+1,c-s+1),e.useProgram(t.blurH.program),C(t.blurH,0,`uVec`,y),C(t.blurH,1,`uWeights`,v),e.uniform1i(t.blurH.loc(`uRadius`),f),e.uniform2i(t.blurH.loc(`uSize`),r,i),e.uniform1f(t.blurH.loc(`uK`),n),w(),T=S(x),T))return T;e.viewport(a,s,o-a+1,c-s+1),e.useProgram(t.blurV.program),C(t.blurV,0,`uVec`,y),C(t.blurV,1,`uH`,b),C(t.blurV,2,`uWeights`,v),e.uniform1i(t.blurV.loc(`uRadius`),f),e.uniform2i(t.blurV.loc(`uRows`),s,c),e.uniform1f(t.blurV.loc(`uK`),n),w()}e.viewport(0,0,r,i);let E=new Float32Array(4*r*i);if(yield Bs(e,0,0,r,i,e.RGBA,e.FLOAT,E),e.isContextLost())return`画の場の WebGL の context を失った`;let D=yield Ws(e);return D===e.NO_ERROR?E:`画の場の WebGL の誤り(0x${D.toString(16)})`}var xd=`
uniform int uPW;
ivec2 ptAt(int g) { return ivec2(g % uPW, g / uPW); }
`,Sd=[`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
${xd}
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
${xd}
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
${xd}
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
}`];function Cd(e){let t=e.gl,n=Sd.map((t,n)=>su(e,tu,t,`stack/${n+1}`)),r=t.createFramebuffer();if(n.some(e=>e===null)||!r){for(let e of n)e&&t.deleteProgram(e.program);return r&&t.deleteFramebuffer(r),null}let[i,a,o]=n;return{squash:i,sample:a,hull:o,framebuffer:r}}function wd(e){return Ys(Ed(e))}function Td(e,t){let n={...e,center:Float64Array.from(e.center),start:Uint32Array.from(e.start)};return fc(()=>lc(Ed(n),t),t)}function*Ed(e){try{let t=e.count>0?e.start[e.count]:0;if(t===0)return{ok:!0,s:new Float32Array,lift:new Float32Array,layer:new Int32Array(Math.max(0,e.count)),undetermined:0};let{width:n,height:r}=e.candidates;if(!(n>0&&r>0)||n>eu||r>eu)return{ok:!1,reason:`候補の場の大きさが扱えない(${n}×${r})`};if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=pu();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let i=Q;if(!i.stack&&(i.stack=du(i,()=>Cd(i)),!i.stack))return{ok:!1,reason:`積みの shader が作れない`};let a=yield*Dd(i,i.stack,e,t);return i.gl.isContextLost()?(i.lost=!0,Q===i&&(Q=null),{ok:!1,reason:`積みの WebGL の context を失った`}):a}catch(e){return{ok:!1,reason:`積みの計算に失敗した: ${String(e)}`}}}function*Dd(e,t,n,r){let{gl:i}=e,a=n.candidates,{width:o,height:s}=a,c=i.getParameter(i.MAX_TEXTURE_SIZE);if(o>c||s>c)return{ok:!1,reason:`候補の場が MAX_TEXTURE_SIZE(${c})を越える`};let l=rl(n),u=Math.min(Pu,c),d=Math.ceil(r/u),f=l.nbr.length,p=Math.max(1,Math.ceil(f/u));if(d>c||p>c)return{ok:!1,reason:`積みの点が多すぎる(${r} 点・近い点 ${f})`};let m=new Float32Array(u*d*4),h=new Int32Array(u*d*4),g=new Int32Array(u*d*4);for(let e=0;e<n.count;e+=1){let t=n.start[e],r=n.start[e+1]-t,i=l.layer[e];for(let e=t;e<t+r;e+=1){let a=n.center[e*3+2],o=Number.isFinite(a);m[4*e]=n.center[e*3],m[4*e+1]=n.center[e*3+1],m[4*e+2]=o?a:0,m[4*e+3]=+!!o,h[4*e]=l.candPair[e],h[4*e+1]=l.candPx[e],h[4*e+2]=l.candPy[e],h[4*e+3]=i,g[4*e]=t,g[4*e+1]=r,g[4*e+2]=l.nbrStart[e],g[4*e+3]=l.nbrStart[e+1]-l.nbrStart[e]}}let _=new Int32Array(u*p);_.set(l.nbr);let v=[],y=e=>{if(!e)throw Error(`texture が作れない`);return v.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let c=y($(i,i.R32I,o,s,i.RED_INTEGER,i.INT,a.pair)),f=y($(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,m)),v=y($(i,i.RGBA32I,u,d,i.RGBA_INTEGER,i.INT,h)),b=y($(i,i.RGBA32I,u,d,i.RGBA_INTEGER,i.INT,g)),x=y($(i,i.R32I,u,p,i.RED_INTEGER,i.INT,_)),S=y($(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null)),C=y($(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null)),w=y($(i,i.RGBA32F,u,d,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,t.framebuffer),i.bindVertexArray(e.vao),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST);let T=e=>{i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e,0);let t=gc(i,e);return i.viewport(0,0,u,d),t===i.FRAMEBUFFER_COMPLETE?null:`framebuffer が COMPLETE でない(0x${t.toString(16)})`},E=(e,t,n,r)=>{i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,r),i.uniform1i(e.loc(n),t)},D=()=>i.drawArrays(i.TRIANGLES,0,3),O=T(S);if(O)return{ok:!1,reason:O};if(i.useProgram(t.squash.program),E(t.squash,0,`uPtF`,f),E(t.squash,1,`uPtI`,v),E(t.squash,2,`uPair`,c),i.uniform1i(t.squash.loc(`uPW`),u),i.uniform1i(t.squash.loc(`uP`),r),i.uniform2i(t.squash.loc(`uSize`),o,s),i.uniform1f(t.squash.loc(`uScale`),a.scale),i.uniform1f(t.squash.loc(`uTwoR`),Number.isFinite(l.twoR)?l.twoR:0),i.uniform1f(t.squash.loc(`uQ`),l.q),i.uniform1i(t.squash.loc(`uWin`),al(l.twoR,a.scale)),D(),Number.isFinite(n.clearance))for(let e=1;e<=l.maxLayer;e+=1){if(O=T(w),O||(i.useProgram(t.sample.program),E(t.sample,0,`uPtF`,f),E(t.sample,1,`uPtI`,v),E(t.sample,2,`uPtJ`,b),E(t.sample,3,`uNbr`,x),E(t.sample,4,`uSL`,S),i.uniform1i(t.sample.loc(`uPW`),u),i.uniform1i(t.sample.loc(`uP`),r),i.uniform1i(t.sample.loc(`uLayer`),e),i.uniform1f(t.sample.loc(`uClear`),n.clearance),D(),O=T(C),O))return{ok:!1,reason:O};i.useProgram(t.hull.program),E(t.hull,0,`uPtI`,v),E(t.hull,1,`uPtJ`,b),E(t.hull,2,`uSL`,S),E(t.hull,3,`uSample`,w),i.uniform1i(t.hull.loc(`uPW`),u),i.uniform1i(t.hull.loc(`uP`),r),i.uniform1i(t.hull.loc(`uLayer`),e),D();let a=S;S=C,C=a}if(O=T(S),O)return{ok:!1,reason:O};let k=new Float32Array(u*d*4);if(yield Bs(i,0,0,u,d,i.RGBA,i.FLOAT,k),i.isContextLost())return{ok:!1,reason:`積みの WebGL の context を失った`};let A=yield Ws(i);if(A!==i.NO_ERROR)return{ok:!1,reason:`積みの WebGL の誤り(0x${A.toString(16)})`};let j=new Float32Array(r),M=new Float32Array(r);for(let e=0;e<r;e+=1){let t=k[4*e],n=k[4*e+1];j[e]=Number.isFinite(t)?t:1,M[e]=Number.isFinite(n)&&n>0?n:0}for(let e=0;e<n.count;e+=1)n.start[e+1]<=n.start[e]||(M[n.start[e]]=0,M[n.start[e+1]-1]=0);return{ok:!0,s:j,lift:M,layer:l.layer,undetermined:l.undetermined}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of v)i.deleteTexture(e)}}}var Od=null;async function kd(e){let t=[];try{for(let n of e){if(n.signal?.aborted){n.reject(new Ks);continue}let e=Math.max(0,Math.floor(n.input.width)||0),r=Math.max(0,Math.floor(n.input.height)||0);if(e>eu||r>eu){n.resolve({ok:!1,reason:`raster が大きすぎる(${e}×${r})`});continue}let i=jd();i.ok?t.push({e:n,made:i}):n.resolve({ok:!1,reason:i.reason})}let n=await uc(t.map(({e,made:t})=>({job:le(e.input,e.opts,t.steps),signal:e.signal})));t.forEach(({e,made:t},r)=>{let i=n[r];i.ok?t.lost()?e.resolve({ok:!1,reason:`当てはめの WebGL の context を失った`}):e.resolve(i.value):e.reject(i.error)})}catch(e){for(let{e:n}of t)n.reject(e)}finally{for(let{made:e}of t)e.dispose()}}function Ad(e,t,n){return new Promise((r,i)=>{let a=Od;if(!a){let e=[];a=e,Od=e,fc(async()=>{Od===e&&(Od=null),await kd(e)}).catch(t=>{Od===e&&(Od=null);for(let n of e)n.reject(t)})}a.push({input:e,opts:t,signal:n,resolve:r,reject:i})})}function jd(){let e;try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=pu();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}if(e=Q,!e.fit){let t=e,n=e=>du(t,()=>su(t,tu,e,`fit/${Ol.indexOf(e)+1}`));if(e.fit=du(t,()=>kl(t.gl,n)),!e.fit)return{ok:!1,reason:`当てはめの shader が作れない`}}}catch(e){return{ok:!1,reason:`当てはめの WebGL の用意に失敗した: ${String(e)}`}}let t=e,n=t.fit;if(!n)return{ok:!1,reason:`当てはめの shader が無い`};let r;try{r=Bl(t.gl,n,t.vao)}catch(e){return{ok:!1,reason:`当てはめの kernels が作れない: ${String(e)}`}}return{ok:!0,kernels:r.kernels,steps:r.steps,dispose:r.dispose,lost:()=>t.gl.isContextLost()?(t.lost=!0,Q===t&&(Q=null),!0):!1,work:r.work}}var Md=`#version 300 es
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
  ivec2 i = v / ${Yl};
  return i.x < uSize.x && i.y < uSize.y && texelFetch(uMask, i, 0).r != 0u;
}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  ivec2 k = texelFetch(uDirQ, p, 0).xy;
  if (texelFetch(uMask, p, 0).r == 0u || (k.x == 0 && k.y == 0)) { o = vec4(-1.0, 0.0, 0.0, 1.0); return; }
  ivec2 c = p * ${Yl} + ${Yl/2};
  float sum = 0.0;
  for (int side = 0; side < 2; side++) {
    int sg = side == 0 ? 1 : -1;
    int n = 0;
    for (int m = 0; m < uMaxSteps; m++) {
      if (!inCell(c + sg * k * (n + 1))) break;
      n++;
    }
    sum += float(n) * ${ql.toFixed(2)} + ${(ql/2).toFixed(3)};
  }
  o = vec4(sum, 0.0, 0.0, 1.0);
}`;function Nd(e,t,n){return fc(()=>lc(Pd(e,t),n),n)}function*Pd(e,t){let{width:n,height:r}=e;if(n<=0||r<=0)return{ok:!0,across:new Float32Array};if(n>eu||r>eu)return{ok:!1,reason:`mask が大きすぎる(${n}×${r})`};if(t.length<2*n*r)return{ok:!1,reason:`向きの場の大きさが mask と合わない`};try{if(Q&&(Q.lost||Q.gl.isContextLost())&&(Q=null),!Q){let e=pu();if(typeof e==`string`)return{ok:!1,reason:e};Q=e}let n=Q;if(!n.across&&(n.across=su(n,tu,Md,`across`),!n.across))return{ok:!1,reason:`横切る長さの shader が作れない`};let r=yield*Fd(n,n.across,e,t);return n.gl.isContextLost()?(n.lost=!0,Q===n&&(Q=null),{ok:!1,reason:`横切る長さの WebGL の context を失った`}):r}catch(e){return{ok:!1,reason:`横切る長さの計算に失敗した: ${String(e)}`}}}function*Fd(e,t,n,r){let{gl:i}=e,{width:a,height:o}=n,s=i.getParameter(i.MAX_TEXTURE_SIZE);if(a>s||o>s)return{ok:!1,reason:`mask が MAX_TEXTURE_SIZE(${s})を越える`};let c=[],l=e=>{if(!e)throw Error(`texture が作れない`);return c.push(e),e};i.pixelStorei(i.UNPACK_ALIGNMENT,1);try{let s=a*o,c=new Uint8Array(s);for(let e=0;e<s;e+=1)c[e]=n.data[e]===0?0:1;let u=Zl(n,r),d=l($(i,i.R8UI,a,o,i.RED_INTEGER,i.UNSIGNED_BYTE,c)),f=l($(i,i.RG32I,a,o,i.RG_INTEGER,i.INT,u)),p=l($(i,i.RGBA32F,a,o,i.RGBA,i.FLOAT,null));i.bindFramebuffer(i.FRAMEBUFFER,e.framebuffer),i.bindVertexArray(e.vao),i.disable(i.BLEND),i.disable(i.DEPTH_TEST),i.disable(i.SCISSOR_TEST),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,p,0);let m=gc(i,p);if(m!==i.FRAMEBUFFER_COMPLETE)return{ok:!1,reason:`framebuffer が COMPLETE でない(0x${m.toString(16)})`};i.viewport(0,0,a,o),i.useProgram(t.program),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,d),i.uniform1i(t.loc(`uMask`),0),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,f),i.uniform1i(t.loc(`uDirQ`),1),i.uniform2i(t.loc(`uSize`),a,o),i.uniform1i(t.loc(`uMaxSteps`),Jl(a,o)),i.drawArrays(i.TRIANGLES,0,3);let h=new Float32Array(4*s);if(yield Bs(i,0,0,a,o,i.RGBA,i.FLOAT,h),i.isContextLost())return{ok:!1,reason:`横切る長さの WebGL の context を失った`};let g=yield Ws(i);if(g!==i.NO_ERROR)return{ok:!1,reason:`横切る長さの WebGL の誤り(0x${g.toString(16)})`};let _=new Float32Array(s);for(let e=0;e<s;e+=1)_[e]=h[4*e];return{ok:!0,across:_}}finally{if(!i.isContextLost()){i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindVertexArray(null);for(let e of c)i.deleteTexture(e)}}}var Id=`#version 300 es
precision highp float;
precision highp int;
precision highp isampler2D;
uniform sampler2D uMask;
uniform isampler2D uLabel;
uniform isampler2D uDirQ;
uniform isampler2D uSamples;
uniform isampler2D uTailPixels;
uniform ivec2 uSize;
uniform ivec2 uFallbackQ;
uniform bool uStaged;
uniform int uK;
uniform int uSampleWidth;
uniform int uTailWidth;
uniform int uSampleCount;
uniform int uMaxSteps;
out vec4 o;
ivec2 coord(int i, int width) {
  return ivec2(i % width, i / width);
}
ivec2 directionQ(ivec2 p) {
  ivec4 v = texelFetch(uLabel, p, 0);
  int l = v.y;
  if (uStaged) {
    int s = (v.x & 65535) - 1;
    if (s >= 0 && s < uK && s != l) {
      ivec3 moved = texelFetch(uDirQ, ivec2(0, s), 0).xyz;
      if (moved.z != 0) return moved.xy;
    }
  }
  if (l >= 0 && l < uK) return texelFetch(uDirQ, ivec2(0, l), 0).xy;
  return uFallbackQ;
}
bool inCell(ivec2 v) {
  if (v.x < 0 || v.y < 0) return false;
  ivec2 p = v / ${Yl};
  return p.x < uSize.x && p.y < uSize.y && texelFetch(uMask, p, 0).r > 0.0;
}
float widthAt(int i) {
  if (i < 0) return -1.0;
  ivec2 p = coord(i, uSize.x);
  ivec2 k = directionQ(p);
  if (k.x == 0 && k.y == 0) return -1.0;
  ivec2 c = p * ${Yl} + ${Yl/2};
  int steps = 0;
  for (int sg = 1; sg >= -1; sg -= 2) {
    for (int m = 1; m <= uMaxSteps; m++) {
      if (!inCell(c + sg * k * m)) break;
      steps++;
    }
  }
  return float(steps + 1) * ${ql.toFixed(2)};
}
float tailMax(int start, int count) {
  float widest = 0.0;
  for (int i = 0; i < count; i++) {
    int p = texelFetch(uTailPixels, coord(start + i, uTailWidth), 0).r;
    float w = widthAt(p);
    if (w < 0.0) return -1.0;
    widest = max(widest, w);
  }
  return widest;
}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  if (c.y * uSampleWidth + c.x >= uSampleCount) { o = vec4(0.0); return; }
  ivec2 sampleAt = texelFetch(uSamples, c, 0).xy;
  float w = sampleAt.y < 0 ? widthAt(sampleAt.x) : tailMax(sampleAt.x, sampleAt.y);
  o = vec4(w, 0.0, 0.0, 1.0);
}`;function Ld(e,t){return{points:new Float32Array(e).fill(-1),tailSteps:new Int32Array(2*t),tailMax:new Float32Array(2*t).fill(-1/0)}}function Rd(e,t,n,r,i,a,o,s,c,l,u,d){let{gl:f}=e,p=s.length/2,m=r+2*n.length,h=Math.min(m,Pu,u),g=Math.ceil(m/h);if(!h||g>u||p>u)return;let _=e.runAcross??=su(e,tu,Id,`runAcross`);if(!_)return;let v=new Int32Array(2*h*g),y=new Int32Array(2*n.length),b=[];Wl(t,n,(e,t)=>{v[2*t]=e,v[2*t+1]=-1},(e,t)=>{let n=b.length,i=-1;y[e]=t(e=>(e!==i&&b.push(e),i=e,!0)),v[2*(r+e)]=n,v[2*(r+e)+1]=b.length-n});let x=Math.max(1,Math.min(b.length,Pu,u)),S=Math.max(1,Math.ceil(b.length/x));if(S>u)return;let C=new Int32Array(x*S);C.set(b);let w=new Int32Array(4*Math.max(1,p));for(let e=0;e<p;e+=1)Xl(Math.fround(s[2*e]),Math.fround(s[2*e+1]),w,4*e),w[4*e+2]=+!!l(e);let T=new Int32Array(2);Xl(Math.fround(c.x),Math.fround(c.y),T,0);let E=d($(f,f.RGBA32I,1,Math.max(1,p),f.RGBA_INTEGER,f.INT,w)),D=d($(f,f.RG32I,h,g,f.RG_INTEGER,f.INT,v)),O=d($(f,f.R32I,x,S,f.RED_INTEGER,f.INT,C)),k=d($(f,f.RGBA32F,h,g,f.RGBA,f.FLOAT,null));if(f.bindFramebuffer(f.FRAMEBUFFER,e.framebuffer),f.framebufferTexture2D(f.FRAMEBUFFER,f.COLOR_ATTACHMENT0,f.TEXTURE_2D,k,0),gc(f,k)!==f.FRAMEBUFFER_COMPLETE)return;f.viewport(0,0,h,g),f.useProgram(_.program),[[`uMask`,i],[`uLabel`,a],[`uDirQ`,E],[`uSamples`,D],[`uTailPixels`,O]].forEach(([e,t],n)=>{f.activeTexture(f.TEXTURE0+n),f.bindTexture(f.TEXTURE_2D,t),f.uniform1i(_.loc(e),n)}),f.uniform2i(_.loc(`uSize`),t.width,t.height),f.uniform2i(_.loc(`uFallbackQ`),T[0],T[1]),f.uniform1i(_.loc(`uStaged`),+!!o),f.uniform1i(_.loc(`uK`),p),f.uniform1i(_.loc(`uSampleWidth`),h),f.uniform1i(_.loc(`uTailWidth`),x),f.uniform1i(_.loc(`uSampleCount`),m),f.uniform1i(_.loc(`uMaxSteps`),Jl(t.width,t.height)),f.drawArrays(f.TRIANGLES,0,3);let A=new Float32Array(4*h*g);return{read:Bs(f,0,0,h,g,f.RGBA,f.FLOAT,A,e.framebuffer),finish:()=>{let e=new Float32Array(r),t=new Float32Array(y.length);for(let n=0;n<m;n+=1){let i=A[4*n];if(A[4*n+3]!==1||!Number.isFinite(i))return;if(n<r)e[n]=i;else{let e=n-r;t[e]=y[e]===0?-1/0:i<0?1/0:i}}return{points:e,tailSteps:y,tailMax:t}}}}var zd=/^[0-9a-f]{5}$/,Bd=/modif/i,Vd=e=>({ok:!1,reason:e}),Hd=e=>typeof e==`object`&&!!e&&!Array.isArray(e),Ud=e=>{if(!Hd(e))return Vd(`not an object`);if(e.v!==1)return Vd(`v is not 1`);if(typeof e.cp!=`string`||!zd.test(e.cp))return Vd(`cp is not 5 lowercase hex digits`);if(e.form!==`base`&&e.form!==`Insatsu`)return Vd(`bad form`);if(!Array.isArray(e.s)||e.s.length===0)return Vd(`s is not a non-empty array`);if(e.n!==e.s.length)return Vd(`n does not match s.length`);if(typeof e.license!=`string`)return Vd(`license is not a string`);if(!e.license.includes(`https://creativecommons.org/licenses/by-sa/3.0/`))return Vd(`license lacks the CC BY-SA 3.0 URI`);if(!e.license.includes(`KanjiVG, © Ulrich Apel, http://kanjivg.tagaini.net`))return Vd(`license lacks the KanjiVG attribution`);if(!Bd.test(e.license))return Vd(`license lacks the notice of modification`);let t=[];for(let n=0;n<e.s.length;n++){let r=e.s[n];if(!Hd(r))return Vd(`s[${n}] is not an object`);if(typeof r.t!=`string`)return Vd(`s[${n}].t is not a string`);let i=r.c;if(!Array.isArray(i))return Vd(`s[${n}].c is not an array`);if(i.length<8||(i.length-2)%6!=0)return Vd(`s[${n}].c length ${i.length} is not 2+6k (k>=1)`);if(!i.every(e=>typeof e==`number`&&Number.isInteger(e)))return Vd(`s[${n}].c has a non-integer`);t.push({t:r.t,c:[...i]})}return{ok:!0,char:{v:1,cp:e.cp,form:e.form,n:t.length,s:t,license:e.license}}},Wd=e=>{let t=[];for(let[n,r]of e)for(let e=n;e<=r;e++)t.push(e);return t},Gd=`r20260714`,Kd=e=>e>=65024&&e<=65039||e>=917760&&e<=917999,qd;function Jd(e){qd??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let t=[];for(let{segment:n}of qd.segment(e)){let e=[...n].map(e=>e.codePointAt(0)).filter(e=>!Kd(e));e.length!==0&&t.push(e.length===1?e[0]:null)}return t}var Yd=e=>e.toString(16).padStart(5,`0`),Xd=(e,t)=>{try{return Promise.resolve(e(t))}catch(e){return Promise.reject(e)}};async function Zd(e,t){try{let n=await Xd(e,`${t}index.json`);if(!n.ok)return null;let r=await n.json();if(typeof r!=`object`||!r)return null;let i=r.ranges;if(!Array.isArray(i))return null;for(let e of i)if(!Array.isArray(e)||e.length!==2||!e.every(e=>Number.isSafeInteger(e)))return null;return new Set(Wd(i))}catch{return null}}async function Qd(e,t,n){try{let r=await Xd(e,`${t}${Yd(n)}.json`);if(!r.ok)return`load-failed`;let i=Ud(await r.json());return i.ok&&i.char.cp===Yd(n)?i.char:`load-failed`}catch{return`load-failed`}}function $d(e,t=`./kanjivg/`){let n,r=new Map;return async i=>{let a=new Map;try{let o=[...new Set(i)],s=n??=Zd(e,t),c=await s;c===null&&n===s&&(n=void 0),await Promise.all(o.map(async n=>{if(c===null){a.set(n,`load-failed`);return}if(!c.has(n)){a.set(n,`no-data`);return}let i=r.get(n);if(!i){let a=Qd(e,t,n);i=a,r.set(n,a),a.then(e=>{e===`load-failed`&&r.get(n)===a&&r.delete(n)})}a.set(n,await i)}))}catch{}for(let e of i)a.has(e)||a.set(e,`load-failed`);return a}}var ef=127;function tf(e){return{inside:()=>!1,bounds:{x:0,y:0,w:0,h:0},mask:{width:0,height:0,scale:e,data:new Uint8Array},alphaGrid:{width:0,height:0,scale:e,alpha:new Uint8Array}}}function nf(e,t){let n=e.canvas.width,r=e.canvas.height;if(n===0||r===0)return tf(t);let i=e.getImageData(0,0,n,r).data,a=new Uint8Array(n*r),o=new Uint8Array(n*r),s=n,c=r,l=-1,u=-1;for(let e=0;e<r;e+=1)for(let t=0;t<n;t+=1){let r=e*n+t;o[r]=i[r*4+3],o[r]<=ef||(a[r]=1,s=Math.min(s,t),c=Math.min(c,e),l=Math.max(l,t),u=Math.max(u,e))}let d=(e,a)=>{let o=Math.floor(e*t),s=Math.floor(a*t);return o<0||o>=n||s<0||s>=r?!1:i[(s*n+o)*4+3]>ef},f={width:n,height:r,scale:t,data:a},p={width:n,height:r,scale:t,alpha:o};return l<s||u<c?{inside:d,bounds:{x:0,y:0,w:0,h:0},mask:f,alphaGrid:p}:{inside:d,mask:f,alphaGrid:p,bounds:{x:s/t,y:c/t,w:(l-s+1)/t,h:(u-c+1)/t}}}function rf(){let e=document.createElement(`canvas`),t=document.documentElement?.lang;return t&&(e.lang=t),e}var af;async function of(e,t,n,r,i){af??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let a=e.canvas.width,o=e.canvas.height,s=[],c=``;for(let{segment:l}of af.segment(t)){await Xs();let t=new Uint8Array(a*o),u=e.measureText(c).width;e.save(),e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,a,o),e.restore(),e.fillText(l,n+u,r);let d=e.getImageData(0,0,a,o).data;for(let e=0;e<t.length;e+=1)d[e*4+3]>ef&&(t[e]=1);s.push({text:l,mask:{width:a,height:o,scale:i,data:t}}),c+=l}return s}async function sf(e,t,n,r){await document.fonts.load(t);let i=rf(),a=i.getContext(`2d`,{willReadFrequently:!0});if(!a)throw Error(`2D canvas context is unavailable`);a.font=t,a.textAlign=`left`,a.textBaseline=`alphabetic`;let o=a.measureText(e),s=o.actualBoundingBoxLeft,c=o.actualBoundingBoxAscent,l=s+o.actualBoundingBoxRight,u=c+o.actualBoundingBoxDescent;if(l===0||u===0){let t=tf(n);return r?.glyphs===!0&&(af??=new Intl.Segmenter(void 0,{granularity:`grapheme`}),t.glyphs=[...af.segment(e)].map(({segment:e})=>({text:e,mask:{width:0,height:0,scale:n,data:new Uint8Array}}))),t}i.width=Math.ceil(l*n),i.height=Math.ceil(u*n),a.font=t,a.textAlign=`left`,a.textBaseline=`alphabetic`,a.scale(n,n),a.fillText(e,s,c);let d=nf(a,n);return r?.glyphs===!0&&(d.glyphs=await of(a,e,s,c,n)),d}function cf(e,t,n,r=`machine`){let i=e.length,a=()=>({order:Int32Array.from({length:i},(e,t)=>t),starts:Int32Array.from({length:i+1},(e,t)=>t)});if(i<=1||!Number.isFinite(t)||!Number.isFinite(n)||!(n>0))return a();let o=Math.sin(t),s=Math.cos(t),c=Math.cos(t),l=-Math.sin(t),u=new Float64Array(i),d=1/0;for(let t=0;t<i;t+=1){let{a:n}=e[t];u[t]=o*n.x+s*n.y,u[t]<d&&(d=u[t])}if(!Number.isFinite(d))return a();let f=new Float64Array(i),p=new Float64Array(i),m=new Map,h=new Int32Array(i);for(let t=0;t<i;t+=1){let{a:r,b:i}=e[t],a=c*r.x+l*r.y,o=c*i.x+l*i.y;f[t]=Math.min(a,o),p[t]=Math.max(a,o);let s=Math.round((u[t]-d)/n);h[t]=s;let g=m.get(s);g?g.push(t):m.set(s,[t])}let g=Int32Array.from({length:i},(e,t)=>t),_=e=>{for(;g[e]!==e;)g[e]=g[g[e]],e=g[e];return e},v=Array.from({length:i},()=>[]),y=Array.from({length:i},()=>[]);for(let[e,t]of m){let n=m.get(e+1);if(n){for(let e of t)for(let t of n)if(f[e]<p[t]&&f[t]<p[e]){v[e].push(t),y[t].push(e);let n=_(e),r=_(t);n!==r&&(g[n]=r)}}}let b=new Map,x=[];for(let t=0;t<i;t+=1){let n=_(t),r=b.get(n);r||(r={members:[],x0:1/0,x1:-1/0,y0:1/0},b.set(n,r),x.push(r));let{a:i,b:a}=e[t];r.members.push(t),r.x0=Math.min(r.x0,i.x,a.x),r.x1=Math.max(r.x1,i.x,a.x),r.y0=Math.min(r.y0,i.y,a.y)}let S=x.length,C=Int32Array.from({length:S},(e,t)=>t),w=e=>{for(;C[e]!==e;)C[e]=C[C[e]],e=C[e];return e};for(let e=0;e<S;e+=1)for(let t=e+1;t<S;t+=1){let n=x[e],r=x[t],[i,a]=n.x1-n.x0<=r.x1-r.x0?[n,r]:[r,n],o=(i.x0+i.x1)/2;if(o>=a.x0&&o<=a.x1){let n=w(e),r=w(t);n!==r&&(C[n]=r)}}let T=new Map;for(let e=0;e<S;e+=1){let t=w(e);T.set(t,Math.min(T.get(t)??1/0,x[e].x0))}let E=x.map((e,t)=>({c:e,p:t,g:w(t)}));E.sort((e,t)=>{if(e.g!==t.g){let n=T.get(e.g)-T.get(t.g);return n===0?e.g-t.g:n}return e.c.y0-t.c.y0||e.c.x0-t.c.x0||e.p-t.p});let D=uf(i,v,y),O=new Int32Array(i),k=[0],A=0;for(let{c:e}of E)for(let t of df(e.members,D,h,v,y))A=lf(t,r,O,A),k.push(A);return{order:O,starts:Int32Array.from(k)}}function lf(e,t,n,r){let i=e.length;if(t===`hand`){let t=Math.floor((i-1)/2);for(let i=t;i>=0;--i)n[r++]=e[i];for(let a=t+1;a<i;a+=1)n[r++]=e[a]}else for(let t of e)n[r++]=t;return r}function uf(e,t,n){let r=new Int32Array(e).fill(-1),i=[],a=e=>n[e].length===1&&t[n[e][0]].length===1;for(let o=0;o<e;o+=1){if(r[o]>=0)continue;let e=o;for(;a(e);)e=n[e][0];let s=i.length,c=[],l=e;for(;r[l]=s,c.push(l),t[l].length===1;){let e=t[l][0];if(n[e].length!==1)break;l=e}i.push(c)}return{of:r,lines:i}}function df(e,t,n,r,i){let a=[],o=new Set,s=[...new Set(e.map(e=>t.of[e]))],c=(e,n)=>i[e].some(e=>t.of[e]===n)||r[e].some(e=>t.of[e]===n),l=(e,n)=>{let r=t.lines[e];a.push(n===r[0]?r:[...r].reverse()),o.add(e)},u=e=>{let n=t.lines[e];return n.length===1?[n[0]]:[n[0],n[n.length-1]]},d=(e,t)=>{let r=e[0];for(let i of e){let e=Math.abs(n[i]-n[t]),a=Math.abs(n[r]-n[t]);(e<a||e===a&&i<r)&&(r=i)}return r},f=t.of[e[0]];for(l(f,e[0]);o.size<s.length;){let e=a[a.length-1],p=e[e.length-1],m=-1,h=-1;for(let e of t.lines[f])for(let n of[...i[e],...r[e]]){let e=t.of[n];if(e===f||o.has(e))continue;let r=d(u(e).filter(e=>c(e,f)),p);(m<0||r<h)&&(m=e,h=r)}if(m<0)for(let e of s){if(o.has(e))continue;let t=d(u(e),p);if(m<0){m=e,h=t;continue}let r=Math.abs(n[t]-n[p]),i=Math.abs(n[h]-n[p]);(r<i||r===i&&t<h)&&(m=e,h=t)}l(m,h),f=m}return a}function ff(e,t){if(e.length<1||e[0]!==0||e[e.length-1]!==t)return!1;for(let t=1;t<e.length;t+=1){let n=e[t];if(!Number.isInteger(n)||!(n>e[t-1]))return!1}return!0}function pf(e,t){return ff(e,t)?e:[0,t]}function mf(e,t,n){let r=new Float64Array(e.length),i=pf(n,t.length);for(let n=0;n+1<i.length;n+=1)for(let a=i[n];a+1<i[n+1];a+=1){let n=e[t[a]].b,i=e[t[a+1]].a;r[t[a]]=Math.hypot(i.x-n.x,i.y-n.y)}return r}function hf(e){return e===`linear`||e===`easeOut`?e:h.sewRelaxCurve}var gf=e=>Math.min(e,Number.MAX_VALUE),_f=(e,t)=>gf(e/t*1e3),vf=(e,t)=>e>0?gf(e/1e3*t):0,yf=(e,t)=>e>=t-4*2**-52*t;function bf(e,t,n){if(t<=e.enteredAt||t<e.relaxAt)return 1;let r=t-e.relaxAt;if(r>=e.relaxMs)return 0;let i=r/e.relaxMs;return n===`linear`?1-i:n===`easeOut`?(1-i)**2:(1-i)**2*(1+2*i)}function xf(e,t,n){let r=0;for(let i of e)r=gf(r+i.base+i.extra*bf(i,t,n)+i.back);return r}var Sf=2**-52/2,Cf=class{curve;delay;segments=[];pending=[0];pendingAbs=[0];keys=[];done=0;doneSum=0;constructor(e,t){this.curve=e,this.delay=t}push(e){let t=this.segments.length;this.segments.push(e);let n=e.base+e.extra+e.back;this.pending.push(this.pending[t]+n),this.pendingAbs.push(this.pendingAbs[t]+Math.abs(e.base)+Math.abs(e.extra)+Math.abs(e.back)),this.keys.push(e.enteredAt+this.delay)}advance(e){let{segments:t,curve:n}=this;for(;this.done<t.length;){let r=t[this.done];if(bf(r,e,n)!==0)break;this.doneSum=gf(this.doneSum+r.base+r.extra*0+r.back),this.done+=1}}exact(e){let{segments:t,curve:n}=this,r=this.doneSum;for(let i=this.done;i<t.length;i+=1){let a=t[i];r=gf(r+a.base+a.extra*bf(a,e,n)+a.back)}return r}shorter(e,t){let{segments:n,curve:r,keys:i,pending:a}=this,o=n.length,s=this.done,c=s,l=o;for(;c<l;){let e=c+l>>1;i[e]>t?l=e:c=e+1}let u=c,d=0;for(let e=s;e<u;e+=1){let i=n[e];d+=i.base+i.extra*bf(i,t,r)+i.back}let f=this.doneSum+d+(a[o]-a[u]),p=this.pendingAbs[o]*(1+2*(o+2)*Sf),m=1.01*(3*(o-s)+3*(u-s)+2*(o+2)+8)*Sf*p,h=e-f;return p<Number.MAX_VALUE/4&&Math.abs(h)>m?h<0:e<this.exact(t)}};function wf(e,t,n){let r=t.enteredAt;e.advance(r);let i=gf(r+_f(gf(t.base+t.extra+t.back),n));for(let t=0;t<64;t+=1){let t=r+(i-r)/2;if(t===r||t===i)break;e.shorter(vf(t,n),t)?r=t:i=t}return i}function Tf(e,t){let n=pf(e.starts,e.order.length),r=t.speed>0?t.speed:h.sewSpeed,i=t.relaxRatio>0?t.relaxRatio:h.sewRelaxRatio,a=Number.isFinite(t.backScale)?Math.max(0,t.backScale):h.sewBackScale,o=Number.isNaN(t.groupLag)?h.stretchSectionLag:Math.max(0,gf(t.groupLag)),s=Number.isNaN(t.relaxLag)?h.sewRelaxLag:Math.max(0,t.relaxLag),c=s===1/0?1/0:_f(s,r),l=t.start>0?Math.min(t.start,3):0,u=Math.min(l,Math.max(0,t.lower||0)),d=l-u,f=u===0?e.base:Float64Array.from(e.base,(t,n)=>gf(t+e.rates[n]*u)),p=hf(t.relaxCurve),m=[],g=0;for(let t=0;t+1<n.length;t+=1){let s=gf(t*o),l=[],u=new Cf(p,c),h=0;for(let o=n[t];o<n[t+1];o+=1){let s=e.order[o],p=gf(e.rates[s]*d),m={line:s,base:f[s],extra:p,back:o+1<n[t+1]?gf(a*e.gaps[s]):0,enteredAt:h,relaxAt:p>0?h+c:h,relaxMs:_f(p/i,r)};l.push(m),u.push(m),h=wf(u,m,r)}if(l.length===0)continue;let _=r===1/0?xf(l,h,p):vf(h,r),v=h;for(let e of l)e.relaxAt=Math.min(e.relaxAt,h),v=Math.max(v,gf(e.relaxAt+e.relaxMs));m.push({segments:l,beginsAt:s,finish:h,settledAt:v,feed:_}),g=Math.max(g,gf(s+v))}m.length>0&&g===0&&(g=Number.MIN_VALUE);function _(t,n){let i=t>=0?t:0,a=yf(i,g),{visible:o,stretch:s,length:c,material:h}=n;for(let t=0;t<e.base.length;t+=1)o[t]=0,s[t]=u,c[t]=f[t],h[t]=0;for(let{segments:e,beginsAt:t,finish:n,settledAt:f,feed:g}of m){let m=i-t,_=a||m>0&&yf(i,gf(t+f)),v=_||m>0&&yf(i,gf(t+n)),y=v?g:vf(m,r);for(let t of e){let{line:e,base:n,extra:r,back:i,enteredAt:a}=t,f=_?0:bf(t,m,p),g=gf(n+r*f);if(s[e]=f===1?l:u+d*f,c[e]=g,!v&&m<=a)continue;let b=v?g:Math.min(g,Math.max(0,y));o[e]=b,b>0&&(h[e]=Math.max(0,y)),y-=g+i}}return n.done=a,n}return{duration:g,frameAt(t){let n=e.base.length;return _(t,{visible:new Float64Array(n),stretch:new Float64Array(n),length:new Float64Array(n),material:new Float64Array(n),done:!1})},frameInto:_}}function Ef(e,t){let n=[],r=0;for(let i=0;i<e.count;i+=1){let a=t.visible[i];if(!(a>0))continue;let o=e.start[i],s=e.start[i+1];if(s===o)continue;let c=1;if(a<t.length[i]){let n=new Float64Array(s-o);for(let t=o+1;t<s;t+=1){let r=(t-1)*3,i=t*3,a=Math.hypot(e.center[i]-e.center[r],e.center[i+1]-e.center[r+1],e.center[i+2]-e.center[r+2]);n[t-o]=n[t-o-1]+a}let r=a/t.length[i]*n[n.length-1];if(!(r>0))continue;let l=n.findIndex(e=>e>=r);s=o+l+1,c=(r-n[l-1])/(n[l]-n[l-1])}n.push({line:i,first:o,end:s,fraction:c}),r+=s-o}let i=n.length,a={count:i,start:new Uint32Array(i+1),center:new Float64Array(r*3),shadow:new Float64Array(r*2),normal:new Float64Array(r*2),lightSide:new Float64Array(r),band:e.band&&new Float64Array(r*3),bandNormal:e.bandNormal&&new Float64Array(r*3),offsetX:e.offsetX,offsetY:e.offsetY,sourceLines:new Uint32Array(i),arcOrigin:new Float64Array(i)};return n.forEach(({line:n,first:r,end:i,fraction:o},s)=>{a.sourceLines[s]=n,a.arcOrigin[s]=-t.material[n];let c=a.start[s],l=(e,t,n)=>{if(t.set(e.subarray(r*n,i*n),c*n),o===1)return;let a=(c+i-r-1)*n;for(let e=a;e<a+n;e+=1)t[e]=t[e-n]+(t[e]-t[e-n])*o};l(e.center,a.center,3),l(e.shadow,a.shadow,2),l(e.normal,a.normal,2),l(e.lightSide,a.lightSide,1),e.band&&a.band&&l(e.band,a.band,3),e.bandNormal&&a.bandNormal&&l(e.bandNormal,a.bandNormal,3),a.start[s+1]=c+i-r}),a}function Df({forced:e,tableReady:t,model:n,start:r,hairLimited:i}){return e===`cpu`||!t||i?`cpu`:n!==`wire`||r<=2?`table`:`cpu`}var Of=1.5,kf=1-1e-9,Af=.5,jf=.05,Mf=.1,Nf=(e,t,n,r,i,a)=>(n-e)*(a-t)-(r-t)*(i-e);function Pf(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?((e-n)*o+(t-r)*s)/c:0;return l=Math.max(0,Math.min(1,l)),[e-(n+l*o),t-(r+l*s)]}function Ff(e,t,n,r,i,a){let[o,s]=Pf(e,t,n,r,i,a);return Math.hypot(o,s)}var If=8*2**-52,Lf=2**-1022;function Rf(e,t,n,r,i,a,o,s){let[c,l]=Pf(e,t,n,r,i,a);if(o>0){let e=o*o;if(e>=Lf&&Number.isFinite(e)){let t=c*c+l*l;if(t<e*(1-If))return!0;if(t>e*(1+If))return!1}}let u=Math.hypot(c,l);if(!Number.isNaN(u))return s?u<=o:u<o}function zf(e,t,n,r,i,a,o){return Rf(e,t,n,r,i,a,o,!1)===!0}function Bf(e,t){let n=(e,t)=>e.x===t.x&&e.y===t.y;if(n(e.a,t.a)||n(e.a,t.b)||n(e.b,t.a)||n(e.b,t.b))return!1;let r=Nf(t.a.x,t.a.y,t.b.x,t.b.y,e.a.x,e.a.y),i=Nf(t.a.x,t.a.y,t.b.x,t.b.y,e.b.x,e.b.y),a=Nf(e.a.x,e.a.y,e.b.x,e.b.y,t.a.x,t.a.y),o=Nf(e.a.x,e.a.y,e.b.x,e.b.y,t.b.x,t.b.y);if((r>0&&i<0||r<0&&i>0)&&(a>0&&o<0||a<0&&o>0))return!0;let s=1e-9,c=(e,t,n,r)=>Math.abs(r)<=s&&Math.min(t.x,n.x)-s<=e.x&&e.x<=Math.max(t.x,n.x)+s&&Math.min(t.y,n.y)-s<=e.y&&e.y<=Math.max(t.y,n.y)+s;return c(e.a,t.a,t.b,r)||c(e.b,t.a,t.b,i)||c(t.a,e.a,e.b,a)||c(t.b,e.a,e.b,o)}function Vf(e,t,n){if(Bf(e,t))return 0<=n;let r=Rf(e.a.x,e.a.y,t.a.x,t.a.y,t.b.x,t.b.y,n,!0),i=Rf(e.b.x,e.b.y,t.a.x,t.a.y,t.b.x,t.b.y,n,!0),a=Rf(t.a.x,t.a.y,e.a.x,e.a.y,e.b.x,e.b.y,n,!0),o=Rf(t.b.x,t.b.y,e.a.x,e.a.y,e.b.x,e.b.y,n,!0);return r===void 0||i===void 0||a===void 0||o===void 0?!1:r||i||a||o}var Hf=class{cell;gw;gh;cells;mark=[];stamp=0;constructor(e,t,n){this.cell=e,this.gw=t,this.gh=n,this.cells=Array.from({length:t*n},()=>[])}ix(e){let t=Math.floor(e/this.cell);return t<0?0:t>=this.gw?this.gw-1:t}iy(e){let t=Math.floor(e/this.cell);return t<0?0:t>=this.gh?this.gh-1:t}add(e,t,n,r,i){let a=this.ix(t),o=this.ix(r),s=this.iy(n),c=this.iy(i);for(let t=s;t<=c;t+=1)for(let n=a;n<=o;n+=1)this.cells[t*this.gw+n].push(e)}some(e,t,n,r,i){this.stamp+=1;let a=this.ix(e),o=this.ix(n),s=this.iy(t),c=this.iy(r);for(let e=s;e<=c;e+=1)for(let t=a;t<=o;t+=1)for(let n of this.cells[e*this.gw+t])if(this.mark[n]!==this.stamp&&(this.mark[n]=this.stamp,i(n)))return!0;return!1}};function Uf(e,t){let n=e.length,r=new Uint8Array(n);r[0]=1,r[n-1]=1;let i=[[0,n-1]];for(;i.length>0;){let[n,a]=i.pop(),o=-1,s=-1;for(let t=n+1;t<a;t+=1){let r=Ff(e[t].x,e[t].y,e[n].x,e[n].y,e[a].x,e[a].y);r>s&&(s=r,o=t)}o>=0&&s>t&&(r[o]=1,i.push([o,a],[n,o]))}let a=[];for(let e=0;e<n;e+=1)r[e]&&a.push(e);return a}var Wf=()=>({stitches:[],order:new Int32Array,starts:Int32Array.of(0)});function Gf(e,t,n){let{width:r,height:i,scale:a,data:o}=e,s=n.pitch;if(!(s>0)||!Number.isFinite(s)||!(r>0)||!(i>0)||!(a>0)||!Number.isFinite(a))return Wf();let c=n.strokes;return c===void 0?Zf(e,t,n,e=>o[e]===1,{x0:0,y0:0,x1:r-1,y1:i-1},null,!1,null):Jf((n.only?[n.only]:Kf(e,n)).map(r=>qf(e,t,n,c,r)),n.strokePhase!==void 0)}function Kf(e,t){let{width:n,height:r,data:i}=e,a=t.strokes;if(a===void 0)return[];let o=t.hidden,s=new Map,c=(e,t,n)=>{let r=s.get(e);r===void 0?s.set(e,{x0:t,y0:n,x1:t,y1:n}):(t<r.x0&&(r.x0=t),t>r.x1&&(r.x1=t),r.y1=n)};for(let e=0;e<r;e+=1)for(let t=0;t<n;t+=1){let r=e*n+t;if(i[r]!==1)continue;let s=a[r];if(s>=0&&c(s,t,e),o!==void 0){let n=o[r];n>=0&&n!==s&&c(n,t,e)}}return[...s.keys()].sort((e,t)=>e-t).map(e=>({stroke:e,box:s.get(e)}))}function qf(e,t,n,r,i){let{data:a}=e,o=n.hidden,s=n.hiddenDir,c=n.strokePhase,l=i.stroke,u=i.box,d=o===void 0?e=>a[e]===1&&r[e]===l:e=>a[e]===1&&(r[e]===l||o[e]===l),f=o!==void 0&&s!==void 0?e=>a[e]===1&&o[e]===l:null,p=c&&n.strokeDir?Xf(e,t,n,c,n.strokeDir,r,o,l,u):null,m=Zf(e,t,n,d,u,f===null?null:{dir:s,at:f},!0,p),h={...m,strokeOf:new Int32Array(m.stitches.length).fill(l)};return c&&(h.stitchKind=m.stitchKind??new Uint8Array(m.stitches.length),h.lattices=p?[p.lattice]:[]),h}function Jf(e,t){if(e.length===0)return{...Wf(),strokeOf:new Int32Array,...t?{stitchKind:new Uint8Array,lattices:[]}:{}};let n=[],r=[],i=[0],a=[],o=[],s=[];for(let c of e){let e=n.length;for(let e=0;e<c.stitches.length;e+=1)n.push(c.stitches[e]),a.push(c.strokeOf?c.strokeOf[e]:-1);if(t){for(let e=0;e<c.stitches.length;e+=1)o.push(c.stitchKind?c.stitchKind[e]:0);c.lattices&&s.push(...c.lattices)}for(let t=0;t<c.order.length;t+=1)r.push(c.order[t]+e);for(let t=1;t<c.starts.length;t+=1)i.push(c.starts[t]+e)}let c={stitches:n,order:Int32Array.from(r),starts:Int32Array.from(i),strokeOf:Int32Array.from(a)};return t&&(c.stitchKind=Uint8Array.from(o),c.lattices=s),c}var Yf=e=>Number.isFinite(e)?e:NaN;function Xf(e,t,n,r,i,a,o,s,c){let{width:l,scale:u,data:d}=e;if(2*s+1>=i.length)return null;let f=i[2*s],p=i[2*s+1],m=Math.hypot(f,p);if(!(m>0)||!Number.isFinite(m))return null;let h={x:f/m,y:p/m},g={x:-h.y,y:h.x},_=-1,v=NaN,y=NaN;for(let e=c.y0;e<=c.y1;e+=1)for(let n=c.x0;n<=c.x1;n+=1){let r=e*l+n;if(d[r]!==1)continue;if(o!==void 0&&o[r]===s)return null;if(a[r]!==s)continue;if(n>=t.width||e>=t.height)return null;let i=2*(e*t.width+n),c=t.dir[i],u=t.dir[i+1];if(_<0){_=r,v=c,y=u;let e=Math.hypot(c,u);if(!(e>0)||!Number.isFinite(e)||Math.abs(c/e*g.x+u/e*g.y)>1e-6)return null}else if(!Object.is(c,v)||!Object.is(u,y))return null}if(_<0)return null;let b=n.pitch,x=r.edgeInset,S=r.spread,C=r.moments,w=7*s,T=e=>{if(w+6>=C.length)return null;let t=Yf(C[w]),n=w+(e>0?4:1),r=Yf(C[n]),i=Yf(C[n+1]),a=Yf(C[n+2]);if(!(r>0))return null;let o=i/r;if(!(Math.sqrt(Math.max(0,a/r-o*o))<=S*b))return null;let s=t+o-e*.5/u+e*x*b;return Number.isFinite(s)?{N:r,c:s}:null},E=T(1),D=T(-1),O=NaN,k=b;if(E&&D){let e=D.c-E.c;if(e>0){let t=e/Math.ceil(e/b);t>0&&Number.isFinite(t)&&1-t/b<=r.stretch&&(O=E.c,k=t)}}if(!Number.isFinite(O)&&(E||D)&&(O=(E&&D?E.N>=D.N?E:D:E??D).c),!Number.isFinite(O)){let e=_%l,t=(_-e)/l;O=(e+.5)/u*g.x+(t+.5)/u*g.y}return{lattice:{stroke:s,nx:g.x,ny:g.y,c0:O,pitch:k},d:h,phase:r}}function Zf(e,t,n,r,i,a,o,s){let{width:c,height:l,scale:u}=e,d=n.pitch,f=s?s.lattice.pitch:d,p=n.style??`machine`,m=n.step>0&&Number.isFinite(n.step)?n.step:.5,h=n.tol>0?n.tol:0,g=n.stop*d>0?n.stop*d:0,_=n.turn,v=n.split>=0?n.split*d:n.split<0?0:1/0,y=Number.isFinite(n.angle)?{x:Math.cos(n.angle),y:-Math.sin(n.angle)}:{x:1,y:0},b=(e,t)=>e>=0&&e<c&&t>=0&&t<l&&r(t*c+e),x=(e,t)=>b(Math.floor(e*u),Math.floor(t*u)),S=s?s.d:null,C=(e,n,i)=>{if(S!==null)return S;let s=Math.floor(e*u),d=Math.floor(n*u);if(o&&!(s>=0&&s<c&&d>=0&&d<l&&s<t.width&&d<t.height&&r(d*c+s)))return i;if(s>=0&&s<t.width&&d>=0&&d<t.height){let e=2*(d*t.width+s),n=a!==null&&s<c&&d<l&&a.at(d*c+s)?a.dir:t.dir,r=n[e],i=n[e+1],o=Math.hypot(r,i);if(o>0&&Number.isFinite(o))return{x:r/o,y:i/o}}return y},w=(e,t)=>e.x*t.x+e.y*t.y<0?{x:-e.x,y:-e.y}:e,T=c/u,E=l/u,D=f,O=Math.max(1,Math.min(4096,Math.ceil(T/D)+1)),k=Math.max(1,Math.min(4096,Math.ceil(E/D)+1)),A=new Hf(Math.max(D,T/O,E/k),O,k),j=[],M=[],N=[],P=+!!s,F=e=>{let t=j.length;return j.push(e),M.push(-1),N.push(P),A.add(t,Math.min(e.a.x,e.b.x),Math.min(e.a.y,e.b.y),Math.max(e.a.x,e.b.x),Math.max(e.a.y,e.b.y)),t},I=(e,t,n)=>A.some(e-n,t-n,e+n,t+n,r=>{let{a:i,b:a}=j[r];return zf(e,t,i.x,i.y,a.x,a.y,n)}),L=(e,t)=>{let n=e.x*u,r=e.y*u,i=t.x*u,a=t.y*u,o=Math.floor(n),s=Math.floor(r);if(!b(o,s)||!b(Math.floor(i),Math.floor(a)))return!1;let c=i-n,l=a-r,d=Math.sign(c),f=Math.sign(l),p=+(d>0),m=+(f>0),h=0;for(;;){let e=d===0?1/0:(o+p-n)/c,t=f===0?1/0:(s+m-r)/l,i=Math.min(e,t,1);if(i>h&&!b(o,s))return!1;if(i===1)return!0;e===i&&(o+=d),t===i&&(s+=f),h=i}},R=!1,z=(e,t)=>{if(e.x===t.x&&e.y===t.y||!L(e,t))return!1;let n={a:e,b:t},r=1e-9;return!A.some(Math.min(e.x,t.x)-r,Math.min(e.y,t.y)-r,Math.max(e.x,t.x)+r,Math.max(e.y,t.y)+r,e=>Bf(n,j[e]))},ee=Math.ceil(4*(T+E)/m)+16,B=Math.PI/2*g+2*m,te=new Hf(A.cell,O,k),V=[],H=[],U=[],W=(e,t)=>{let n=H.length;H.push(e),U.push(t);let r=Math.min(O-1,Math.max(0,Math.floor(e.x/te.cell))),i=Math.min(k-1,Math.max(0,Math.floor(e.y/te.cell)));te.cells[i*O+r].push(n),V.push(i*O+r)},ne=()=>{for(let e of V)te.cells[e].length=0;V.length=0,H.length=0,U.length=0},re=(e,t)=>te.some(e.x-g,e.y-g,e.x+g,e.y+g,n=>{if(Math.abs(U[n]-t)<=B)return!1;let r=H[n];return Math.hypot(r.x-e.x,r.y-e.y)<g}),ie=(e,t,n)=>{let r={x:n*t.x,y:n*t.y},i=[],a=P===3,o=R||a?L:(e,t)=>x(t.x,t.y),s=a?Math.min(h,1e-9):h,c=e,l=r;for(let e=0;e<ee;e+=1){let t=w(C(c.x,c.y,l),l),a=c.x+.5*m*t.x,u=c.y+.5*m*t.y,d=w(C(a,u,t),t),f=Math.max(-1,Math.min(1,d.x*r.x+d.y*r.y));if(Math.acos(f)>_)break;let p=m*d.x,h=m*d.y,v={x:c.x+p,y:c.y+h};if(!o(c,v)){let e=0,t=1;for(let n=0;n<64&&(t-e)*m>s;n+=1){let n=(e+t)/2;o(c,{x:c.x+p*n,y:c.y+h*n})?e=n:t=n}e>0&&i.push({x:c.x+p*e,y:c.y+h*e});break}let y=n*(e+1)*m;if(g>0&&(I(v.x,v.y,g)||re(v,y)))break;i.push(v),W(v,y),c=v,l=d}return i},G=[],ae=(e,t)=>{let n=j[e],r=Of*f;return A.some(Math.min(n.a.x,n.b.x)-r,Math.min(n.a.y,n.b.y)-r,Math.max(n.a.x,n.b.x)+r,Math.max(n.a.y,n.b.y)+r,i=>i!==e&&M[i]===t&&Vf(n,j[i],r))},oe=(e,t)=>{let n=G.length-1,r=e;t||n<0?n=-1:ae(e[0],n)||(ae(e[e.length-1],n)?r=[...e].reverse():n=-1),n<0&&(G.push([]),n=G.length-1);for(let e of r)M[e]=n,G[n].push(e)},K=(e,t)=>{let r=C(e.x,e.y,y);W(e,0);let i=ie(e,r,1),a=ie(e,r,-1);ne();let o=[...a.reverse(),e,...i];if(o.length<2)return[];let s=o.length,c,l=z(o[0],o[s-1]);if(l)c=[[0,s-1]];else if(Number.isFinite(v)){let e=Uf(o,v);c=e.slice(1).map((t,n)=>[e[n],t])}else c=[];let u=[],f=R?Math.max(n.minLen,2*d-2*Math.min(h,m)):n.minLen,p=[],g=t,_=()=>{p.length!==0&&(oe(p,g),g=!1,p=[])};for(let[e,t]of c){let n=o[e],r=o[t];if(Math.hypot(r.x-n.x,r.y-n.y)<f||!(l||z(n,r))){_();continue}let i=F({a:n,b:r});u.push(i),p.push(i)}return _(),u};function*se(e,t,n){let r=(e.length-1)/2,i=[...e.keys()].sort((e,t)=>Math.abs(e-r)-Math.abs(t-r)||e-t);for(let r of i){let{a:i,b:a}=j[e[r]],o=Math.hypot(a.x-i.x,a.y-i.y),s=-(a.y-i.y)/o,c=(a.x-i.x)/o,l=n?s*n.x+c*n.y<0?-1:1:t;s*=l,c*=l;let u=Math.max(m,o/64),d=Math.floor(o/2/u);for(let e=0;e<=2*d;e+=1){let t=.5+(e%2==1?1:-1)*Math.ceil(e/2)*u/o,n={x:i.x+(a.x-i.x)*t,y:i.y+(a.y-i.y)*t};yield{c:q({x:n.x+f*s,y:n.y+f*c}),base:n}}}}let ce=e=>x(e.x,e.y)&&!I(e.x,e.y,f*kf),le=s?s.lattice:null,q=e=>{if(le===null)return e;let t=e.x*le.nx+e.y*le.ny,n=le.c0+Math.round((t-le.c0)/le.pitch)*le.pitch-t;return{x:e.x+n*le.nx,y:e.y+n*le.ny}},ue=(e,t,n)=>{let r=e,i=null,a=0,o=n;for(;;){let e=[],n=null;for(let{c:a,base:s}of se(r,t,i))if(ce(a)&&(e=K(a,o),e.length>0)){n={x:a.x-s.x,y:a.y-s.y};break}if(e.length===0)return a;o=!1,a+=e.length,r=e,i=n}};function de(t){let n=t.lattice,a=n.nx,o=n.ny,s=1/0,f=-1/0;for(let e=0;e<j.length;e+=1){if(N[e]!==1)continue;let{a:t,b:n}=j[e],r=t.x*a+t.y*o,i=n.x*a+n.y*o;s=Math.min(s,r,i),f=Math.max(f,r,i)}if(!(f>=s))return;let p=t.phase.tipGap*d,m=t.phase.edgeInset*d,_=t.phase.tipStop*d;if(!(p>=0)||!Number.isFinite(m))return;let v=.5*d,y=Math.min(3*d,T+E),b=(t,n)=>{let r=Math.floor(t*u),i=Math.floor(n*u);return!(r>=0&&r<c&&i>=0&&i<l&&e.data[i*c+r]===1)},S=g;P=3;for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n=(t+.5)/u,i=(e+.5)/u,l=n*a+i*o,d=l>f+v?1:l<s-v?-1:0;if(d===0||I(n,i,p))continue;let C=NaN;for(let e=jf;e<=y;e+=jf){let t=n+d*e*a,r=i+d*e*o;if(!x(t,r)){b(t,r)&&(C=e);break}}if(!Number.isFinite(C))continue;let w=C-jf,T=C;for(let e=0;e<64&&T-w>Math.max(h,1e-9);e+=1){let e=(w+T)/2;x(n+d*e*a,i+d*e*o)?w=e:T=e}let E={x:n,y:i},D=e=>({x:n-d*e*a,y:i-d*e*o}),O=D(y);if(!L(E,O)){let e=0,t=y;for(let n=0;n<64&&t-e>1e-9;n+=1){let n=(e+t)/2;L(E,D(n))?e=n:t=n}O=D(e)}if(!A.some(Math.min(n,O.x),Math.min(i,O.y),Math.max(n,O.x),Math.max(i,O.y),e=>Vf({a:E,b:O},j[e],0)))continue;let k=d>0?f:s,M=l+d*T;g=_>0?_:0;for(let e=0;;e+=1){let t=M-d*(m+e*Mf);if(!(d*(t-k)>=v))break;let r={x:n+(t-l)*a,y:i+(t-l)*o};if(x(r.x,r.y)&&K(r,!0).length>0)break}g=S}}let fe=s?Af:kf,pe=()=>{for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n=q({x:(t+.5)/u,y:(e+.5)/u});if(s&&!x(n.x,n.y)||I(n.x,n.y,f*fe))continue;let i=K(n,!0);if(R||i.length===0)continue;let a=ue(i,1,!1);ue(i,-1,a>0)}};if(pe(),s){R=!0,pe(),R=!1,P=2;for(let e=i.y0;e<=i.y1;e+=1)for(let t=i.x0;t<=i.x1;t+=1){if(!r(e*c+t))continue;let n={x:(t+.5)/u,y:(e+.5)/u};I(n.x,n.y,d*kf)||K(n,!0)}s.phase.tipFill&&de(s)}let me=new Int32Array(j.length),he=[0],J=0;for(let e of G)J=lf(e,p,me,J),he.push(J);let ge={stitches:j,order:me,starts:Int32Array.from(he)};return s&&(ge.stitchKind=Uint8Array.from(N)),ge}function Qf(e,t,n,r,i,a,o){let s={x:e*n.x,y:e*n.y},c=-1/0,l=1/0;for(let[e,n,u,d]of[[s.x,t.x,r,a],[s.y,t.y,i,o]]){if(Math.abs(n)<1e-15){if(e<u||e>d)return;continue}let t=(u-e)/n,r=(d-e)/n;c=Math.max(c,Math.min(t,r)),l=Math.min(l,Math.max(t,r))}return l>c?{lo:c,hi:l}:void 0}function $f(e,t){let{bounds:n}=e;if(!(n.w>0)||!(n.h>0))return[];let r=t.angle,i=t.pitch,a=t.phase,o=t.step>0?t.step:.5,s=Math.max(0,t.tol),c={x:Math.cos(r),y:-Math.sin(r)},l={x:Math.sin(r),y:Math.cos(r)},u=n.x,d=n.y,f=u+n.w,p=d+n.h;if(!(i>0)||!Number.isFinite(i))return[];let m=[l.x*u+l.y*d,l.x*f+l.y*d,l.x*u+l.y*p,l.x*f+l.y*p],h=Math.min(...m),g=Math.max(...m),_=Math.ceil((h-a)/i),v=Math.floor((g-a)/i),y=[],b=(e,t)=>({x:e*l.x+t*c.x,y:e*l.y+t*c.y});for(let n=_;n<=v;n++){let r=a+n*i,m=Qf(r,c,l,u,d,f,p);if(!m)continue;let h=m.hi-m.lo,g=Math.max(1,Math.ceil(h/o)),_=h/g,v=[],x=m.lo,S=b(r,x),C=e.inside(S.x,S.y),w=C?m.lo:void 0;for(let t=1;t<=g;t++){let n=t===g?m.hi:m.lo+t*_,i=b(r,n),a=e.inside(i.x,i.y);if(a!==C){let t=x,i=n,o=C,c=s>0?2*s:2**-52*Math.max(1,Math.abs(t),Math.abs(i));for(;i-t>c;){let n=(t+i)/2;if(n===t||n===i)break;let a=b(r,n);e.inside(a.x,a.y)===o?t=n:i=n}let l=(t+i)/2;a?w=l:w!==void 0&&(l>w&&v.push({lo:w,hi:l}),w=void 0)}x=n,C=a}w!==void 0&&m.hi>w&&v.push({lo:w,hi:m.hi});let T=[];for(let e of v){let n=T[T.length-1];n&&e.lo-n.hi<t.mergeGap?n.hi=e.hi:T.push({...e})}for(let e of T)e.hi-e.lo<t.minLen||y.push({a:b(r,e.lo),b:b(r,e.hi)})}return y}var ep=32768;function tp(e){return Math.floor(e.points.length/2)}function np(e,t){let n=[];for(let t=0;t+1<e.length;t+=2){let r=e[t],i=e[t+1],a=n.length;a>=2&&n[a-2]===r&&n[a-1]===i||n.push(r,i)}if(t&&n.length>=4){let e=n.length;n[e-2]===n[0]&&n[e-1]===n[1]&&(n.length-=2)}if(!t||n.length===0)return n;let r=0,i=n.length/2;for(let e=0;e<i;e++){let t=(e+1)%i;r+=n[2*e]*n[2*t+1]-n[2*t]*n[2*e+1]}if(r<0){let e=[];for(let t=i-1;t>=0;t--)e.push(n[2*t],n[2*t+1]);n.splice(0,n.length,...e)}let a=0;for(let e=1;e<i;e++){let t=n[2*e+1],r=n[2*a+1];(t<r||t===r&&n[2*e]<n[2*a])&&(a=e)}if(a===0)return n;let o=[];for(let e=0;e<i;e++){let t=(a+e)%i;o.push(n[2*t],n[2*t+1])}return o}function rp(e){let t=1/0,n=1/0;for(let r=0;r+1<e.length;r+=2)t=Math.min(t,e[r]),n=Math.min(n,e[r+1]);return[t,n,e.length>=2?e[1]:1/0,e.length>=2?e[0]:1/0]}function ip(e,t){for(let n=0;n<e.key.length;n++){let r=e.key[n]-t.key[n];if(r!==0&&!Number.isNaN(r))return r}return e.inputIndex-t.inputIndex}function ap(e,t){let n=e.map((e,t)=>{let n=np(e.points,e.closed);return{line:{points:n,closed:e.closed},inputIndex:t,hole:e.hole===!0,parent:e.parent,key:rp(n)}});if(t===`document`)return n.map(e=>e.line);let r=n.filter(e=>!e.hole).sort(ip),i=[],a=new Set;for(let e of r){i.push(e.line);let t=n.filter(t=>t.hole&&t.parent===e.inputIndex).sort(ip);for(let e of t)a.add(e.inputIndex),i.push(e.line)}let o=n.filter(e=>e.hole&&!a.has(e.inputIndex)).sort(ip);for(let e of o)i.push(e.line);return i}function op(e){let t=[],n=[];for(let r=0;r+1<e.points.length;r+=2)t.push(e.points[r]),n.push(e.points[r+1]);e.closed&&t.length>0&&(t.push(t[0]),n.push(n[0]));let r=[0];for(let e=1;e<t.length;e++)r.push(r[e-1]+Math.hypot(t[e]-t[e-1],n[e]-n[e-1]));return{xs:t,ys:n,cumulative:r,length:r[r.length-1]??0}}function sp(e,t,n){if(t<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=e.length){let t=e.xs.length-1;return{x:e.xs[t],y:e.ys[t]}}let r=n.segment;for(;r<e.cumulative.length-1&&e.cumulative[r]<t;)r++;n.segment=r;let i=e.cumulative[r]-e.cumulative[r-1],a=i>0?(t-e.cumulative[r-1])/i:0;return{x:e.xs[r-1]+a*(e.xs[r]-e.xs[r-1]),y:e.ys[r-1]+a*(e.ys[r]-e.ys[r-1])}}function cp(e,t,n=e.length){let r=0,i=n;for(;r<i;){let n=r+Math.floor((i-r)/2);e[n]<t?r=n+1:i=n}return r}function lp(e,t,n=e.length){let r=0,i=n;for(;r<i;){let n=r+Math.floor((i-r)/2);e[n]<=t?r=n+1:i=n}return r}function up(e,t){if(t<=0)return{x:e.xs[0],y:e.ys[0]};if(t>=e.length){let t=e.xs.length-1;return{x:e.xs[t],y:e.ys[t]}}let n=Math.max(1,cp(e.cumulative,t)),r=e.cumulative[n]-e.cumulative[n-1],i=r>0?(t-e.cumulative[n-1])/r:0;return{x:e.xs[n-1]+i*(e.xs[n]-e.xs[n-1]),y:e.ys[n-1]+i*(e.ys[n]-e.ys[n-1])}}function dp(e,t,n,r){let i=tp(e),a={x:t.xs[n],y:t.ys[n]},o,s;if(r===0){let r=e.closed?(n-1+i)%i:n-1,a=e.closed?(n+1)%i:n+1;o={x:t.xs[r],y:t.ys[r]},s={x:t.xs[a],y:t.ys[a]}}else if(e.closed){let e=e=>(e%t.length+t.length)%t.length,i=t.cumulative[n];o=up(t,e(i-r)),s=up(t,e(i+r))}else{let e=t.cumulative[n];o=up(t,Math.max(0,e-r)),s=up(t,Math.min(t.length,e+r))}let c=a.x-o.x,l=a.y-o.y,u=s.x-a.x,d=s.y-a.y;return c===0&&l===0||u===0&&d===0?0:Math.atan2(Math.abs(c*d-l*u),c*u+l*d)*180/Math.PI}function fp(e,t,n){if(Number.isNaN(t)||t>=180)return[];let r=op(e),i=tp(e),a=Number.isNaN(n)||n<0?0:n,o=+!e.closed,s=e.closed?i:Math.max(1,i-1),c=[];for(let n=o;n<s;n++){let i=dp(e,r,n,a);i>t&&c.push({vertex:n,angle:i})}c.sort((e,t)=>t.angle-e.angle||e.vertex-t.vertex);let l=new Int32Array(i+1),u=e=>{for(let t=e+1;t<l.length;t+=t&-t)l[t]++},d=e=>{let t=0;for(let n=e;n>0;n-=n&-n)t+=l[n];return t},f=(e,t)=>e<t&&d(t)>d(e),p=r.cumulative,m=[];for(let t of c){let n=p[t.vertex],o=f(lp(p,n-a,i),cp(p,n+a,i));if(!o&&e.closed){let e=r.length-a,t=cp(p,n-e,i),s=lp(p,n+e,i);o=f(0,t)||f(s,i)}o||(m.push(t.vertex),u(t.vertex))}return m.sort((e,t)=>e-t)}function pp(e,t,n,r,i,a){if(a.left<=0){a.capped=!0;return}--a.left;let o=sp(t,r,n),s=sp(t,i,n);(s.x!==o.x||s.y!==o.y)&&[o.x,o.y,s.x,s.y].every(Number.isFinite)&&e.push({a:o,b:s})}function mp(e,t,n,r){let i=tp(e),a=[t.xs[n]],o=[t.ys[n]],s=n;do s=e.closed?(s+1)%i:s+1,a.push(t.xs[s]),o.push(t.ys[s]);while(s!==r);let c=[0];for(let e=1;e<a.length;e++)c.push(c[e-1]+Math.hypot(a[e]-a[e-1],o[e]-o[e-1]));return{xs:a,ys:o,cumulative:c,length:c[c.length-1]??0}}function hp(e){let t=e.length;for(let n=0;n<e.xs.length;n+=1)t=Math.max(t,Math.abs(e.xs[n]),Math.abs(e.ys[n]));return Number.isFinite(t)?t*2**-40:0}function gp(e,t,n,r,i,a){if(!(n>0))return;let o={segment:1},s=t.length,c=n<1/0?hp(t):0;n<c&&s>0&&(a.widened=!0);let l=Math.max(n,c);if(l!==1/0||r!==1/0){if(l===1/0){if(!i)pp(e,t,o,0,s,a);else if(r===0)for(let n=0;n<3&&!a.capped;n++)pp(e,t,o,n*s/3,n===2?s:(n+1)*s/3,a)}else if(r===1/0)i||pp(e,t,o,0,s,a);else if(i){let n=Math.max(r===0?3:1,Math.round(s/(l+r)));for(let i=0;i<n&&!a.capped;i++){let c=i*s/n;pp(e,t,o,c,r===0?i===n-1?s:(i+1)*s/n:c+l*s/(n*(l+r)),a)}}else{let n=Math.max(1,Math.round((s+r)/(l+r)));if(r===0)for(let r=0;r<n&&!a.capped;r++)pp(e,t,o,r*s/n,r===n-1?s:(r+1)*s/n,a);else{let i=s/(n*l+(n-1)*r);for(let c=0;c<n&&!a.capped;c++){let u=c===0?0:c*(l+r)*i;pp(e,t,o,u,c===n-1?s:u+l*i,a)}}}}}function _p(e,t,n,r,i){let a=[],o=[0],s=Number.isNaN(n)||n<0?0:n,c=Number.isNaN(r)||r<0?0:r,l={left:ep,capped:!1,widened:!1};for(let n of e){if(l.capped)break;let e=op(n),r=e.length,u=a.length;if(i!==void 0&&r>0&&r>=c&&t>0){let r=fp(n,i.threshold,i.window);if(n.closed&&r.length===0)gp(a,e,t,s,!0,l);else if(n.closed&&r.length===1){let i=r[0];gp(a,mp(n,e,i,i),t,s,!0,l)}else{let i=n.closed?[...r,r[0]]:[0,...r,tp(n)-1];for(let r=0;r+1<i.length;r++)gp(a,mp(n,e,i[r],i[r+1]),t,s,!1,l)}}else r>0&&r>=c&&t>0&&gp(a,e,t,s,n.closed,l);a.length>u&&o.push(a.length)}let u={stitches:a,order:Array.from({length:a.length},(e,t)=>t),starts:o};return l.capped&&(u.capped=!0),l.widened&&(u.widened=!0),u}var vp=127.5;function yp(e){try{return bp(e)}catch{return[]}}function bp(e){let t=e.width,n=e.height,r=e.scale,i=e.alpha;if(!Number.isSafeInteger(t)||!Number.isSafeInteger(n)||t<=0||n<=0||!Number.isFinite(r)||r<=0||!(i instanceof Uint8Array)||i.length!==t*n)return[];let a=(e,r)=>e<0||r<0||e>=t||r>=n?0:i[r*t+e],o=t+1,s=o*(n+2),c=t+2,l=s+c*(n+1),u=new Int32Array(l),d=new Float64Array(l),f=new Float64Array(l);u.fill(-1);let p=(e,t)=>(t+1)*o+e+1,m=(e,t)=>s+(t+1)*c+e+1,h=(e,t,n,i,a)=>{let o=(vp-i)/(a-i);d[e]=(t+o+.5)/r,f[e]=(n+.5)/r},g=(e,t,n,i,a)=>{let o=(vp-i)/(a-i);d[e]=(t+.5)/r,f[e]=(n+o+.5)/r};for(let e=-1;e<n;e+=1)for(let n=-1;n<t;n+=1){let t=a(n,e),r=a(n+1,e),i=a(n+1,e+1),o=a(n,e+1),s=(t>=128?8:0)|(r>=128?4:0)|(i>=128?2:0)|o>=128;if(s===0||s===15)continue;let c=p(n,e),l=m(n+1,e),d=p(n,e+1),f=m(n,e);t>=128!=r>=128&&h(c,n,e,t,r),r>=128!=i>=128&&g(l,n+1,e,r,i),o>=128!=i>=128&&h(d,n,e+1,o,i),t>=128!=o>=128&&g(f,n,e,t,o);let _=(e,t)=>{u[e]=t};switch(s){case 1:_(f,d);break;case 2:_(d,l);break;case 3:_(f,l);break;case 4:_(l,c);break;case 5:t+r+i+o>=510?(_(f,c),_(l,d)):(_(f,d),_(l,c));break;case 6:_(d,c);break;case 7:_(f,c);break;case 8:_(c,f);break;case 9:_(c,d);break;case 10:t+r+i+o>=510?(_(c,l),_(d,f)):(_(c,f),_(d,l));break;case 11:_(c,l);break;case 12:_(l,f);break;case 13:_(l,d);break;case 14:_(d,f)}}let _=new Uint8Array(l),v=[];for(let e=0;e<l;e+=1){if(u[e]<0||_[e]!==0)continue;let t=[],n=e;for(;n>=0&&_[n]===0;)_[n]=1,t.push(n),n=u[n];if(n!==e||t.length<3)continue;let r=new Float64Array(t.length*2),i=0;for(let e=0;e<t.length;e+=1){let n=t[e],a=t[(e+1)%t.length];r[e*2]=d[n],r[e*2+1]=f[n],i+=d[n]*f[a]-d[a]*f[n]}let a=i/2;a!==0&&Number.isFinite(a)&&v.push({points:r,closed:!0,hole:a<0,parent:-1,area:a})}for(let e=0;e<v.length;e+=1){let t=v[e];if(!t.hole)continue;let n=t.points[0],r=t.points[1],i=-1;for(let e=0;e<v.length;e+=1){let t=v[e];!t.hole&&xp(t.points,n,r)&&(i<0||Math.abs(t.area)<Math.abs(v[i].area))&&(i=e)}t.parent=i}return v.map(({points:e,closed:t,hole:n,parent:r})=>({points:e,closed:t,hole:n,parent:r}))}function xp(e,t,n){let r=!1,i=e.length/2;for(let a=0,o=i-1;a<i;o=a,a+=1){let i=e[a*2],s=e[a*2+1],c=e[o*2],l=e[o*2+1];s>n!=l>n&&t<(c-i)*(n-s)/(l-s)+i&&(r=!r)}return r}var Sp=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];function Cp(e,t){let n=Math.max(0,Math.floor(e.width)||0),r=Math.max(0,Math.floor(e.height)||0),i=n*r,a=e.r,o=e.skeleton;if(i===0)return{strokes:[],junctions:[]};let s=new Uint8Array(i),c=[];for(let e=0;e<i;e+=1)o[e]!==0&&a[e]>0&&(s[e]=1,c.push(e));if(c.length===0)return{strokes:[],junctions:[]};let l=(e,t)=>e>=0&&t>=0&&e<n&&t<r&&s[t*n+e]===1,u=new Map;for(let e of c){let t=e%n,r=(e-t)/n,i=[];for(let[e,a]of Sp)l(t+a,r+e)&&(e===0||a===0||!l(t,r+e)&&!l(t+a,r))&&i.push((r+e)*n+t+a);u.set(e,i)}let d=e=>u.get(e).length,f=new Map,p=[];for(let e of c){if(d(e)===2||f.has(e))continue;let t=p.length,n=[],r=[e];for(f.set(e,t);r.length;){let e=r.pop();if(n.push(e),d(e)>=3)for(let n of u.get(e))d(n)>=3&&!f.has(n)&&(f.set(n,t),r.push(n))}p.push(n)}let m=[],h=new Uint8Array(i),g=new Set;for(let e=0;e<p.length;e+=1)for(let t of p[e])for(let n of u.get(t)){if(f.get(n)===e||g.has(`${t},${n}`))continue;let r=[t,n],i=t,a=n,o=!0;for(;!f.has(a);){let e=u.get(a).filter(e=>e!==i);if(e.length===0){o=!1;break}i=a,a=e[0],r.push(a)}if(g.add(`${t},${n}`),g.add(`${r[r.length-1]},${r[r.length-2]}`),o){for(let e of r)h[e]=1;m.push({a:e,b:f.get(a),path:r})}}let _=e=>{let t=0;for(let r=0;r+1<e.length;r+=1){let i=e[r]%n,a=e[r+1]%n,o=(e[r]-i)/n,s=(e[r+1]-a)/n;t+=Math.hypot(a-i,s-o)}return t},v=p.map(e=>{let t=0;for(let n of e)a[n]>t&&(t=a[n]);return t}),y=m.map(e=>_(e.path)),b=m.map(()=>!0),x=Array(p.length).fill(0);for(let e of m)x[e.a]+=1,x[e.b]+=1;let S=t.strokePrune;for(;;){let e=-1,t=1/0;for(let n=0;n<m.length;n+=1){let r=m[n];if(!b[n]||r.a===r.b)continue;let i=y[n];for(let[a,o]of[[r.a,r.b],[r.b,r.a]])x[a]===1&&x[o]>=3&&i<S*v[o]&&(e<0||i<t)&&(e=n,t=i)}if(e<0)break;b[e]=!1,--x[m[e].a],--x[m[e].b]}let C=p.map((e,t)=>t),w=e=>{for(;C[e]!==e;)C[e]=C[C[e]],e=C[e];return e},T=t.strokeMerge;for(let e=0;e<m.length;e+=1){let t=m[e];!b[e]||t.a===t.b||x[t.a]<3||x[t.b]<3||y[e]<T*(v[t.a]+v[t.b])&&(b[e]=!1,--x[t.a],--x[t.b],C[w(t.a)]=w(t.b))}let E=[];for(let e=0;e<m.length;e+=1)b[e]&&E.push({a:w(m[e].a),b:w(m[e].b),path:m[e].path});let D=new Map,O=new Map;for(let e=0;e<p.length;e+=1){let t=w(e);D.set(t,Math.max(D.get(t)??0,v[e]));let n=O.get(t)??[];for(let t of p[e])n.push(t);O.set(t,n)}let k=new Map;E.forEach((e,t)=>{k.has(e.a)||k.set(e.a,[]),k.get(e.a).push([t,0]),k.has(e.b)||k.set(e.b,[]),k.get(e.b).push([t,1])});let A=t.strokeReach,j=t.strokeJoin,M=(e,t)=>{let r=e[0]%n,i=(e[0]-r)/n,a=0,o=1;for(;o<e.length;o+=1){let r=e[o-1]%n,i=e[o]%n;if(a+=Math.hypot(i-r,(e[o]-i)/n-(e[o-1]-r)/n),a>=A*t)break}o>=e.length&&(o=e.length-1);let s=e[o]%n,c=s-r,l=(e[o]-s)/n-i,u=Math.hypot(c,l);return u>0?[c/u,l/u]:[0,0]},N=(e,t)=>t===0?E[e].path:E[e].path.slice().reverse(),P=(e,t)=>e*2+t,F=new Map,I=new Set,L=new Map;for(let[e,n]of k){if(n.length<2)continue;let r=D.get(e)??0,i=n.map(([e,t])=>M(N(e,t),r)),a=[];for(let e=0;e<n.length;e+=1)for(let t=e+1;t<n.length;t+=1){if(n[e][0]===n[t][0])continue;let r=i[e][0]*i[t][0]+i[e][1]*i[t][1],o=Math.acos(Math.max(-1,Math.min(1,-r)))*180/Math.PI;a.push([o,e,t])}a.sort((e,t)=>e[0]-t[0]||e[1]-t[1]||e[2]-t[2]);let o=new Set,s=[];for(let e of a){let[t,n,r]=e;t<j&&!o.has(n)&&!o.has(r)&&(o.add(n),o.add(r),s.push(e))}if(s.length>=2){I.add(e);let r=t.strokeOver?s[s.length-1]:s[0];if(s.length===2){let[,t,i]=s[0]===r?s[1]:s[0];L.set(e,{arms:[P(n[t][0],n[t][1]),P(n[i][0],n[i][1])],many:!1})}else L.set(e,{arms:null,many:!0});s=[r]}for(let[,e,t]of s)F.set(P(n[e][0],n[e][1]),n[t]),F.set(P(n[t][0],n[t][1]),n[e])}let R=(e,t)=>t===0?E[e].a:E[e].b,z=(e,t)=>{let n=R(e,t);return(k.get(n)?.length??0)<2?`tip`:I.has(n)?`cross`:`joint`},ee=[],B=new Uint8Array(E.length),te=(e,t)=>{if(e.length===0){for(let n of t)e.push(n);return}let r=e[e.length-1],i=0;if(t[0]===r)i=1;else if(!wp(r,t[0],n))for(let n of V(r,t[0]))e.push(n);for(let n=i;n<t.length;n+=1)e.push(t[n])},V=(e,t)=>{let r=e%n,i=(e-r)/n,o=t%n,c=(t-o)/n,l=Math.max(Math.abs(o-r),Math.abs(c-i)),u=[],d=!0;for(let e=1;e<l;e+=1){let t=Math.round(r+(o-r)*e/l),s=Math.round(i+(c-i)*e/l)*n+t;a[s]>0||(d=!1),u.push(s)}return d?u:H(e,t,e=>a[e]>0)??H(e,t,e=>s[e]===1)??u},H=(e,t,i)=>{let a=new Map;a.set(e,-1);let o=[e];for(let e=0;e<o.length;e+=1){let s=o[e];if(s===t)break;let c=s%n,l=(s-c)/n;for(let[e,t]of Sp){let u=c+t,d=l+e;if(u<0||d<0||u>=n||d>=r)continue;let f=d*n+u;!a.has(f)&&i(f)&&(a.set(f,s),o.push(f))}}if(!a.has(t))return null;let s=[];for(let n=a.get(t);n!==e&&n!==-1;n=a.get(n))s.push(n);return s.reverse()};for(let e=0;e<E.length;e+=1){if(B[e])continue;let t=e,n=0,r=!1;for(let i=0;i<=E.length;i+=1){let i=F.get(P(t,n));if(!i)break;if(i[0]===e){r=!0;break}t=i[0],n=1-i[1]}r&&(t=e,n=0);let i=[],a=[],o=[],s=[],c=r?`closed`:z(t,n);!r&&c!==`tip`&&(a.push([R(t,n),0]),s.push([P(t,n),0]));let l=`closed`;for(;;){B[t]=1,te(i,N(t,n));let e=1-n,r=F.get(P(t,e));if(!r){l=z(t,e),l!==`tip`&&(a.push([R(t,e),1]),s.push([P(t,e),1]));break}if(o.push(R(t,e)),B[r[0]]){te(i,[i[0]]);break}t=r[0],n=r[1]}ee.push({seq:i,ends:[c,r?`closed`:l],endAt:a,passes:o,endKey:s})}let U=new Uint8Array(i);for(let e of c){if(h[e]||f.has(e)||U[e])continue;let t=[e];U[e]=1;let n=e,r=u.get(e)[0];for(;r!==void 0&&r!==e&&!U[r];){U[r]=1,t.push(r);let e=u.get(r).filter(e=>e!==n);n=r,r=e[0]}ee.push({seq:t,ends:[`closed`,`closed`],endAt:[],passes:[],endKey:[]})}let W=[];for(let e of ee){let t=Tp(e.seq,n),r=e.ends;if(t.length<2)continue;r[0]===`closed`&&!wp(t[0],t[t.length-1],n)&&(r=[`tip`,`tip`]);let i=e.endAt,a=e.endKey;if(r[0]!==`closed`){let e=t[0],o=t[t.length-1],s=e%n,c=o%n;c+(o-c)/n<s+(e-s)/n&&(t=t.slice().reverse(),r=[r[1],r[0]],i=i.map(([e,t])=>[e,1-t]),a=a.map(([e,t])=>[e,1-t]))}W.push({seq:t,ends:r,endAt:i,passes:e.passes,endKey:a})}let ne=t.strokeRow,re=e=>{let t=1/0,r=1/0;for(let i of e){let e=i%n,a=(i-e)/n;a<t&&(t=a),e<r&&(r=e)}return[ne>0?Math.floor(t/ne):t,r]},ie=W.map(e=>re(e.seq)),G=[],ae=new Map,oe=e=>{let t=ae.get(e);return t||(t={cls:e,over:[],ending:[]},ae.set(e,t)),t};W.forEach((e,t)=>{for(let[n]of e.endAt)oe(n).ending.push(t)}),W.forEach((e,t)=>{for(let n of e.passes){let e=ae.get(n);e&&!e.over.includes(t)&&e.over.push(t)}});for(let e of[...ae.keys()].sort((e,t)=>e-t)){let t=ae.get(e);t.ending.length>0&&G.push(t)}let K=e=>I.has(e.cls)&&e.over.length===1?`X`:`T`,se=W.length,ce=Ep(se,ie,G.filter(e=>K(e)===`X`)),le=Array(se);ce.forEach((e,t)=>{le[e]=t});let q=ce.map(e=>{let t=W[e],r=t.seq.length,i=new Int32Array(r),o=new Int32Array(r),s=new Float32Array(r);for(let e=0;e<r;e+=1){let r=t.seq[e];i[e]=r%n,o[e]=(r-i[e])/n,s[e]=a[r]}return{x:i,y:o,r:s,ends:[t.ends[0],t.ends[1]]}}),ue=new Map;return W.forEach((e,t)=>{for(let[n,r]of e.endKey)ue.set(n,[t,r])}),{strokes:q,junctions:G.map(e=>{let t=O.get(e.cls)??[],r=0,i=0;for(let e of t){let t=e%n;r+=t,i+=(e-t)/n}let a=K(e),o=(a===`T`&&e.over.length>1?e.over.slice(0,1):e.over).map(e=>le[e]),s=[],c=!1,l=!1,u=a===`X`?L.get(e.cls):void 0;if(u){l=u.many;let e=u.arms?ue.get(u.arms[0]):void 0,t=u.arms?ue.get(u.arms[1]):void 0;e&&t&&(s=[[le[e[0]],e[1]],[le[t[0]],t[1]]],c=s[0][0]===o[0]||s[1][0]===o[0]||s[0][0]===s[1][0])}return{x:t.length?r/t.length:0,y:t.length?i/t.length:0,kind:a,over:o,ending:e.ending.map(e=>le[e]),under:s,underSelf:c,underMany:l}})}}function wp(e,t,n){let r=e%n,i=t%n;return Math.max(Math.abs(r-i),Math.abs((e-r)/n-(t-i)/n))===1}function Tp(e,t){let n=e.slice();for(;;){if(n.length<2)return n;let e=n[n.length-1];if(n.indexOf(e)<n.length-1)n.pop();else break}for(;;){if(n.length<2)return n;if(n.lastIndexOf(n[0])>0)n.shift();else break}for(let t=0;t<e.length+2;t+=1){let e=new Map,t=null;for(let r=0;r<n.length;r+=1){let i=e.get(n[r]);if(i!==void 0){t=[i,r];break}e.set(n[r],r)}if(!t)break;n=n.slice(0,t[0]+1).concat(n.slice(t[1]+1))}for(let r=0;r<e.length+2;r+=1){let e=new Map,r=null;for(let i=0;i+1<n.length;i+=1){let a=n[i]%t,o=(n[i]-a)/t,s=n[i+1]%t,c=(n[i+1]-s)/t,l=s-a,u=c-o;if(Math.abs(l)!==1||Math.abs(u)!==1)continue;let d=l===u?0:1,f=`${Math.min(a,s)},${Math.min(o,c)}`,p=e.get(`${f},${1-d}`);if(p!==void 0){r=[p,i];break}e.set(`${f},${d}`,i)}if(!r)break;n=n.slice(0,r[0]+1).concat(n.slice(r[1]+1))}return n}function Ep(e,t,n){let r=r=>{let i=Array.from({length:e},()=>[]),a=Array(e).fill(0);for(let e of n){let t=e.over[0];for(let n of new Set(e.ending))n!==t&&(i[n].push(t),a[t]+=1)}let o=(e,n)=>t[e][0]===t[n][0]?t[e][1]===t[n][1]?r[e]<r[n]:t[e][1]<t[n][1]:t[e][0]<t[n][0],s=[];for(let t=0;t<e;t+=1)a[t]===0&&s.push(t);let c=[];for(;s.length;){let e=0;for(let t=1;t<s.length;t+=1)o(s[t],s[e])&&(e=t);let t=s.splice(e,1)[0];c.push(t);for(let e of i[t])--a[e],a[e]===0&&s.push(e)}return c.length===e?c:null},i=Array.from({length:e},(e,t)=>t).sort((e,n)=>t[e][0]-t[n][0]||t[e][1]-t[n][1]||e-n),a=Array(e);i.forEach((e,t)=>{a[e]=t});let o=r(a);if(!o)return i;for(let t=0;t<8;t+=1){let t=Array(e);o.forEach((e,n)=>{t[e]=n});let n=r(t);if(!n)return i;if(n.every((e,t)=>e===o[t]))break;a=t,o=n}return o}var Dp=2;function Op(e){if(e.line)return[];let t=e.stroke;if(t){let e=[`skeleton`,`stroke`];return(t.overlap===`stack`||t.trim)&&e.push(`hidden`),t.runLen>0&&e.push(t.sigma===1/0?`runAcross`:`across`),t.source===`kanjivg`&&e.push(`fit`),t.overlap===`stack`&&e.push(`stack`),e}return e.flow?[`flow`]:[]}var kp=Object.keys(S),Ap=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.sigma,t.sigma)&&Object.is(e.epsilon,t.epsilon)&&Object.is(e.stop,t.stop)&&Object.is(e.turn,t.turn)&&Object.is(e.split,t.split),jp=e=>typeof e==`number`&&Number.isFinite(e)&&e>0?e:200,Mp=e=>typeof e==`number`&&e>0?e:0,Np=(e,t)=>{if(e===t)return!0;if(e===null||t===null||!Object.is(e.width,t.width)||!Object.is(e.height,t.height)||e.lines.length!==t.lines.length)return!1;for(let n=0;n<e.lines.length;n+=1){let r=e.lines[n],i=t.lines[n];if(r!==i){if(r.closed!==i.closed||r.ops!==i.ops||r.pts.length!==i.pts.length)return!1;for(let e=0;e<r.pts.length;e+=1)if(!Object.is(r.pts[e],i.pts[e]))return!1}}return!0},Pp=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.size,t.size)&&Object.is(e.flatten,t.flatten)&&Object.is(e.closeGap,t.closeGap)&&Np(e.q,t.q),Fp=(e,t)=>e===void 0||t===void 0?e===t:e.source===t.source&&Pp(e.svg,t.svg)&&Object.is(e.stitch,t.stitch)&&Object.is(e.gap,t.gap)&&Object.is(e.minLength,t.minLength)&&e.place===t.place&&(e.place===`even`||Object.is(e.cornerAngle,t.cornerAngle)&&Object.is(e.cornerWindow,t.cornerWindow)),Ip=(e,t)=>e===void 0||t===void 0?e===t:kp.every(n=>Object.is(e[n],t[n]));function Lp(e){let t={...S};for(let n of kp){let r=e[n];typeof r==`number`&&!Number.isNaN(r)&&(t[n]=r)}return t}function Rp(e){if(e.stitchLayout!==`stroke`||e.strokeSource!==`kanjivg`)return null;let t={...S,strokeFitCrossTol:1/0};return Ip(Lp(e),t)&&(t.strokeFitGlobalIter+=.5),{...e,...t}}var zp=(e,t)=>e===void 0||t===void 0?e===t:Object.is(e.prune,t.prune)&&Object.is(e.merge,t.merge)&&Object.is(e.join,t.join)&&Object.is(e.reach,t.reach)&&e.over===t.over&&Object.is(e.row,t.row)&&Object.is(e.sigma,t.sigma)&&Object.is(e.epsilon,t.epsilon)&&Object.is(e.stop,t.stop)&&Object.is(e.turn,t.turn)&&Object.is(e.split,t.split)&&e.overlap===t.overlap&&e.trim===t.trim&&Object.is(e.bend,t.bend)&&Object.is(e.back,t.back)&&e.phase===t.phase&&Object.is(e.phaseAngle,t.phaseAngle)&&Object.is(e.edgeInset,t.edgeInset)&&Object.is(e.spread,t.spread)&&Object.is(e.stretch,t.stretch)&&e.tipFill===t.tipFill&&Object.is(e.tipGap,t.tipGap)&&Object.is(e.tipStop,t.tipStop)&&e.tCut===t.tCut&&Object.is(e.tBack,t.tBack)&&Object.is(e.cornerMinSep,t.cornerMinSep)&&Object.is(e.runLen,t.runLen)&&e.source===t.source&&e.dataVersion===t.dataVersion&&Ip(e.fit,t.fit),Bp=(e,t)=>e.text===t.text&&e.font===t.font&&Fp(e.line,t.line)&&e.options.angle===t.options.angle&&e.options.pitch===t.options.pitch&&e.options.phase===t.options.phase&&e.options.step===t.options.step&&e.options.tol===t.options.tol&&e.options.mergeGap===t.options.mergeGap&&e.options.minLen===t.options.minLen&&Ap(e.flow,t.flow)&&zp(e.stroke,t.stroke);function Vp(e){let t=e.line?.svg?.q;return JSON.stringify(e,(n,r)=>n===`q`&&t?{width:t.width,height:t.height,lines:t.lines.map(({closed:e,ops:t,pts:n})=>({closed:e,ops:t,pts:n}))}:n===`options`?Object.fromEntries(Object.entries(e.options).map(([e,t])=>[e,t===0?0:t])):typeof r==`number`?Object.is(r,-0)?`-0`:Number.isFinite(r)?r:String(r):r)}var Hp=e=>({text:e.text,font:e.font,options:{angle:e.stitchLayout===`line`?0:e.angle,pitch:e.stitchLayout===`line`?0:e.pitch,phase:0,step:e.stitchLayout===`line`?0:Math.min(e.step,1/Dp),tol:.05,mergeGap:e.stitchLayout===`line`?0:e.mergeGap,minLen:e.stitchLayout===`line`?0:e.minLen},...e.stitchLayout===`line`?{line:{...e.lineSource===`svg`?{source:`svg`,svg:{q:e.lineSvg??null,size:jp(e.lineSvgSize),flatten:e.lineFlatten??NaN,closeGap:Mp(e.lineCloseGap)}}:{source:`text`},stitch:e.lineStitch,gap:e.lineGap,minLength:e.lineMinLength,...e.linePlace===`corner`?{place:`corner`,cornerAngle:e.lineCornerAngle,cornerWindow:e.lineCornerWindow}:{place:`even`}}}:{},...e.stitchLayout===`flow`?{flow:{sigma:e.flowSigma,epsilon:e.flowCoherence,stop:e.flowStop,turn:e.flowTurn,split:e.flowSplit}}:{},...e.stitchLayout===`stroke`?{stroke:{prune:e.strokePrune,merge:e.strokeMerge,join:e.strokeJoin,reach:e.strokeReach,over:e.strokeOver===`on`,row:e.strokeRow,sigma:e.strokeSigma,epsilon:e.flowCoherence,stop:e.flowStop,turn:e.flowTurn,split:e.flowSplit,overlap:e.strokeOverlap===`stack`?`stack`:`exclusive`,trim:e.strokeOverTrim!==`off`,bend:e.strokeOverlapBend,back:e.strokeOverlapBack,phase:e.strokePhase!==`off`,phaseAngle:e.strokePhaseAngle,edgeInset:e.strokeEdgeInset,spread:e.strokePhaseSpread,stretch:e.strokePhaseStretch,tipFill:e.strokeTipFill!==`off`,tipGap:e.strokeTipGap,tipStop:e.strokeTipStop,tCut:e.strokeTCut===`on`,tBack:e.strokeTBack,cornerMinSep:e.strokeCornerMinSep,runLen:e.strokeRunLen,...e.strokeSource===`kanjivg`?{source:`kanjivg`,dataVersion:e.strokeDataVersion,fit:Lp(e)}:{source:`outline`}}}:{}}),Up=e=>e.stitchStyle===`hand`?`hand`:`machine`,Wp=e=>e.map(({a:e,b:t})=>({a:{...e},b:{...t}}));function Gp(e,t){return $f(e,t).filter(({a:e,b:t})=>Math.hypot(t.x-e.x,t.y-e.y)>0)}function Kp(e,t,n,r,i,a,o,s,c){return Gf(n,r,Jp(e,t,i,a,o,s,c))}async function qp(e,t,n,r,i,a,o,s,c,l){let u=Jp(e,t,i,a,o,s,c),d=u.pitch>0&&Number.isFinite(u.pitch)&&n.width>0&&n.height>0&&n.scale>0&&Number.isFinite(n.scale);if(!a||!d)return Gf(n,r,u);let f=Kf(n,u),p=[];for(let e of f)await Xs(),Js(l),p.push(Gf(n,r,{...u,only:e}));return Jf(p,u.strokePhase!==void 0)}function Jp(e,t,n,r,i,a,o){return{angle:e.options.angle,pitch:e.options.pitch,step:e.options.step,tol:e.options.tol,minLen:e.options.minLen,stop:t.stop,turn:t.turn,split:t.split,style:n,...r?{strokes:r}:{},...r&&i?{hidden:i.hidden,hiddenDir:i.hiddenDir}:{},...r&&a?{strokeDir:a}:{},...r&&a&&o?{strokePhase:o}:{}}}function Yp(e,t){if(e.phase&&e.overlap!==`stack`&&e.sigma===1/0&&t.strokeMoments&&t.strokeDir)return{moments:t.strokeMoments,edgeInset:e.edgeInset,spread:e.spread,stretch:e.stretch,tipFill:e.tipFill,tipGap:e.tipGap,tipStop:e.tipStop}}async function Xp(e,t,n,r,i){if(!r)return{ok:!1,reason:`向きの場を計算できない`};let a=e.mask;if(!a)return{ok:!1,reason:`字の mask が無い`};try{let e=await r(a,{sigma:n.sigma,epsilon:n.epsilon,angle:t.options.angle},i);return e.ok?{ok:!0,mask:a,field:e.field}:{...e,fieldFailure:{stage:`向きの場`,reason:e.reason}}}catch(e){if(qs(e))throw e;let t=`向きの場の計算に失敗した: ${String(e)}`;return{ok:!1,reason:t,fieldFailure:{stage:`向きの場`,reason:t}}}}var Zp=e=>`向きの場を作れないので平行で敷いた(${e||`理由は不明`})`,Qp=e=>({strokePrune:e.prune,strokeMerge:e.merge,strokeJoin:e.join,strokeReach:e.reach,strokeOver:e.over,strokeRow:e.row*Dp}),$p=(e,t)=>({strokeReach:t.reach,strokeSigma:t.sigma,...t.runLen>0&&t.sigma===1/0?{strokeRunAcross:!0}:{},flowCoherence:t.epsilon,angle:e.options.angle,strokeOverlap:t.overlap,strokeOverTrim:t.trim,strokeOverlapBend:t.bend,strokeOverlapBack:t.back,strokePhaseAngle:t.phaseAngle,strokeTCut:t.tCut,strokeTBack:t.tBack,strokeCornerMinSep:t.cornerMinSep});async function em(e,t,n){let r=await t.skeleton(e,n);if(Js(n),!r.ok)return r;let{width:i,height:a,skeleton:o,d2:s}=r.field,c=new Float32Array(s.length);for(let e=0;e<c.length;e+=1)c[e]=Math.sqrt(s[e]);return{ok:!0,width:i,height:a,skeleton:o,r:c}}async function tm(e,t,n,r,i,a=em){if(!r)return{ok:!1,reason:`画の場を計算できない`};let o=e.mask;if(!o)return{ok:!1,reason:`字の mask が無い`};let s=`骨格`;try{let e=await a(o,r,i);if(Js(i),!e.ok)return{...e,fieldFailure:{stage:s,reason:e.reason}};s=`画の場`;let c=Cp(e,Qp(n));if(c.strokes.length===0)return{ok:!1,reason:`画が 0 本`};let l=await r.field(o,c.strokes,$p(t,n),c.junctions,i);return Js(i),l.ok?{ok:!0,mask:o,field:l.field,strokes:l.field.label,graph:c.strokes}:{...l,fieldFailure:{stage:s,reason:l.reason}}}catch(e){if(qs(e))throw e;let t=`画の場の計算に失敗した: ${String(e)}`;return{ok:!1,reason:t,fieldFailure:{stage:s,reason:t}}}}var nm=e=>`画に分けられないので平行で敷いた(${e||`理由は不明`})`,rm=/^\s+$/u,im;function am(e){im??=new Intl.Segmenter(void 0,{granularity:`grapheme`});let t=[];for(let{segment:n}of im.segment(e)){let e=Jd(n);if(e.length===0)t.push({cp:null,blank:!0});else{let n=e[0];t.push({cp:n,blank:n!==null&&rm.test(String.fromCodePoint(n))})}}return t}async function om(e,t){let n=[...new Set(e.filter(e=>!e.blank&&e.cp!==null).map(e=>e.cp))],r;if(t&&n.length>0)try{r=await t(n)}catch{r=void 0}return e.map(e=>{if(e.blank)return null;if(e.cp===null)return{reason:`noData`};let t=r?.get(e.cp);return t===`no-data`?{reason:`noData`}:t===void 0||t===`load-failed`?{reason:`loadFailed`}:{char:t}})}var sm=e=>{let t={};for(let n of e)n!==void 0&&(t[n]=(t[n]??0)+1);return t};function cm(e,t,n){let r=new Uint8Array(t*n),i=new Map,a=[];for(let o=0;o<t*n;o+=1){let s=e[o];if(!(s<0||r[o]))for(i.set(s,(i.get(s)??0)+1),r[o]=1,a.push(o);a.length;){let i=a.pop(),o=i%t,c=(i-o)/t;for(let i=-1;i<=1;i+=1){let l=c+i;if(!(l<0||l>=n))for(let n=-1;n<=1;n+=1){let i=o+n;if(i<0||i>=t)continue;let c=l*t+i;e[c]===s&&!r[c]&&(r[c]=1,a.push(c))}}}}return i}var lm=(e,t)=>Ts(e,t).reduce((t,n,r)=>t+e[r].x.length-(n.hi-n.lo),0);function um(e,t,n){let r={strokes:e.map(({x:e,y:t,r:n,ends:r})=>({x:e.slice(),y:t.slice(),r:n.slice(),ends:[...r]})),ranges:t.map(([e,t])=>[e,t])},i=0;return()=>{if(r){let{strokes:e,ranges:t}=r,a=0;for(let[r,i]of t)a+=lm(e.slice(r,i),n);i=lm(e,n)-a,r=void 0}return i}}var dm=(e,t)=>({...e,over:e.over.map(e=>e+t),ending:e.ending.map(e=>e+t),under:e.under.map(([e,n])=>[e+t,n])}),fm=16,pm=(e,t,n)=>t===0&&n===0?e:{strokes:e.strokes.map(e=>({x:Int32Array.from(e.x,e=>e+t),y:Int32Array.from(e.y,e=>e+n),r:e.r,ends:e.ends})),junctions:e.junctions.map(e=>({...e,x:e.x+t,y:e.y+n}))},mm=(e,t)=>t(),hm=e=>e?(t,n)=>e.measure(t,n):mm,gm=e=>(t,n)=>e?e.measureAsync(t,n):n();function _m(e,t){return t.place===`corner`?_p(e,t.stitch,t.gap,t.minLength,{threshold:t.cornerAngle,window:t.cornerWindow}):_p(e,t.stitch,t.gap,t.minLength)}var vm=`縫い目の数が上限 ${ep} を越えたので、先の線を縫わない`,ym=`縫い目の長さが座標の細かさより短いので、表せる最短の長さで縫う`;function bm(e){return[...e.widened?[ym]:[],...e.capped?[vm]:[]]}function xm(e,t,n=mm){let r=t.q;if(!r)return{ok:!1,note:`SVG が無いので、字の輪郭で縫う`};let i=r.height>0?t.size/r.height:t.size/r.width;if(r.lines.length===0||!Number.isFinite(i)||!(i>0))return{ok:!1,note:`SVG に縫える線が無いので、字の輪郭で縫う`};if(!Number.isFinite(r.width*i)||!Number.isFinite(r.height*i))return{ok:!1,note:`SVG の線が大きすぎて表せないので、字の輪郭で縫う`};let a=n(`source`,()=>{let e=m(r,i,t.flatten);return e.lines.every(e=>e.points.every(Number.isFinite))?{flattened:e,lines:ap(e.lines.map(e=>{let n=e.points.length/2;return e.closed||!(t.closeGap>0)||n<3?e:Math.hypot(e.points[2*n-2]-e.points[0],e.points[2*n-1]-e.points[1])<=t.closeGap?{points:e.points,closed:!0}:e}),`document`)}:null});if(a===null)return{ok:!1,note:`SVG の線が大きすぎて表せないので、字の輪郭で縫う`};let{flattened:o,lines:s}=a,c=n(`place`,()=>_m(s,e));if(c.stitches.length===0)return{ok:!1,note:`SVG の線から縫い目ができないので、字の輪郭で縫う`};let l=[...o.note===null?[]:[o.note],...bm(c)];return{ok:!0,built:{stitches:c.stitches,bounds:{x:0,y:0,w:r.width*i,h:r.height*i},line:{order:Int32Array.from(c.order),starts:Int32Array.from(c.starts)},printLines:s,...l.length>0?{lineSvgNote:l.join(`。`)}:{}}}}async function Sm(e,t,n){let r=t.flow??t.stroke;if(e.line||!e.flow||!r||e.flow.sections[n])return;let i=e.flow,{hidden:a,hiddenDir:o,strokeDir:s,strokePhase:c}=i,l=await qp(t,r,i.mask,i.field,n,i.strokes,a&&o?{hidden:a,hiddenDir:o}:void 0,s,c);if(i.sections[n])return;let{order:u,starts:d}=i.run?Kl(l,i.run):l;i.sections[n]={order:u,starts:d}}function Cm(e,t,n,r){let i={build:t,stitches:Wp(e.stitches),bounds:{...e.bounds}};e.fallback!==void 0&&(i.fallback=e.fallback),e.lineSourceFallback!==void 0&&(i.lineSourceFallback=e.lineSourceFallback),e.lineSvgNote!==void 0&&(i.lineSvgNote=e.lineSvgNote),e.lineStitchNote!==void 0&&(i.lineStitchNote=e.lineStitchNote),e.printLines&&(i.printLines=e.printLines),e.line&&(i.flow={order:Int32Array.from(e.line.order),starts:Int32Array.from(e.line.starts)});let a=n.flow??n.stroke;if(!e.line&&e.flow&&a){let t=e.flow.sections[r];if(!t){let{hidden:i,hiddenDir:o,strokeDir:s,strokePhase:c}=e.flow,l=Kp(n,a,e.flow.mask,e.flow.field,r,e.flow.strokes,i&&o?{hidden:i,hiddenDir:o}:void 0,s,c),{order:u,starts:d}=e.flow.run?Kl(l,e.flow.run):l;t={order:u,starts:d},e.flow.sections[r]=t}i.flow={order:Int32Array.from(t.order),starts:Int32Array.from(t.starts)}}if(e.stack){let t=e.stack;i.stack={strokeOf:Int32Array.from(t.strokeOf),over:Int32Array.from(t.over),under:Int32Array.from(t.under),width:t.width,height:t.height,scale:t.scale,pair:Int32Array.from(t.pair)}}if(e.crossFallbacks&&(i.crossFallbacks={...e.crossFallbacks}),e.dataFallbacks&&(i.dataFallbacks={...e.dataFallbacks}),e.dataChars!==void 0&&(i.dataChars=e.dataChars),e.dataGlyphs&&(i.dataGlyphs=e.dataGlyphs.map(e=>({...e,strokes:[e.strokes[0],e.strokes[1]]}))),e.dataObs){let{maskMismatch:t,crossTrim:n,finalSplit:r}=e.dataObs;i.dataObs={maskMismatch:t,get crossTrim(){return n()},finalSplit:r}}return i}async function wm(e,t,n,r){if(n?.across)try{let i=await n.across(e,t,r);if(Js(r),i.ok&&i.across.length===e.width*e.height)return i.across}catch(e){if(qs(e))throw e}return $l(e,t)}async function Tm(e,t,n,r,i,a,o,s,c){let l=a.label,u=a.hidden&&a.hiddenDir?{hidden:a.hidden,hiddenDir:a.hiddenDir}:void 0,d=Yp(t,a),f=await qp(e,t,i,a,n,l,u,a.strokeDir,d,c),p=t.sigma===1/0?a.runAcross:void 0,m=p?.points instanceof Float32Array&&p.tailSteps instanceof Int32Array&&p.tailMax instanceof Float32Array&&p.points.length===o.reduce((e,t)=>e+t.x.length,0)&&p.tailSteps.length===2*o.length&&p.tailMax.length===2*o.length,h=t.runLen>0?m?p:await wm(i,a.dir,s,c):[],g=Gl(i,o,f.stitches,t.runLen,h),_=g.runs.length>0||g.remove.some(e=>e===1),v=_?Kl(f,g):f,y={stitches:v.stitches,bounds:r,flow:{mask:i,field:a,strokes:l,sections:{[n]:{order:v.order,starts:v.starts}},...u??{},...a.strokeDir?{strokeDir:a.strokeDir}:{},...d?{strokePhase:d}:{},..._?{run:g}:{}}};if(t.overlap===`stack`&&a.hidden&&a.crosses){y.stack=tl({width:a.width,height:a.height,label:a.label,hidden:a.hidden,crosses:a.crosses},i.scale,v.strokeOf??new Int32Array(v.stitches.length).fill(-1));let e={};for(let t of a.crosses)t.fallback!==null&&(e[t.fallback]=(e[t.fallback]??0)+1);y.crossFallbacks=e}return y}async function Em(e,t,n){let r=e.width*e.height,i=new Uint8Array(r);for(let e of t){await Xs(),Js(n);let t=e.mask.data;for(let e=0;e<r;e+=1)t[e]&&(i[e]=1)}let a=0;for(let t=0;t<r;t+=1)i[t]!==+!!e.data[t]&&(a+=1);return a}function Dm(e,t,{skeleton:n,r}){let{width:i,height:a}=e,o=i,s=a,c=-1,l=-1;for(let e=0;e<a;e+=1){let n=e*i,r=!1;for(let e=0;e<i;e+=1)t[n+e]&&(r=!0,e<o&&(o=e),e>c&&(c=e));r&&(e<s&&(s=e),l=e)}let u=0,d=0,f=i,p=a;c>=0&&(u=Math.max(0,Math.floor((o-fm)/8)*8),d=Math.max(0,Math.floor((s-fm)/8)*8),f=Math.min(i,c+1+fm)-u,p=Math.min(a,l+1+fm)-d);let m=c<0?{x0:0,y0:0,x1:0,y1:0}:{x0:o-u,y0:s-d,x1:c+1-u,y1:l+1-d},h=new Uint8Array(f*p),g=new Uint8Array(f*p),_=new Float32Array(f*p);for(let e=0;e<p;e+=1){let a=(e+d)*i+u,o=e*f;h.set(t.subarray(a,a+f),o),_.set(r.subarray(a,a+f),o);for(let e=0;e<f;e+=1)n[a+e]&&t[a+e]&&(g[o+e]=1)}return{width:f,height:p,mask:h,skeleton:g,r:_,box:m,origin:{x:u,y:d},whole:{width:i,height:a}}}async function Om(e,t,n,r,i,a,o){let{region:s}=e,c={...s.bounds},l=am(t.text),u=await om(l,a);Js(o);let d=u.filter(e=>e!==null&&`char`in e).length,f=s.mask,p=s.glyphs,m=!!f&&!!p&&p.length===l.length&&p.every(e=>e.mask.width===f.width&&e.mask.height===f.height&&e.mask.data.length===f.data.length),h=async(t,n,r)=>{if(e.skeleton)return e.skeleton;let i=await em(t,n,r);return i.ok&&(e.skeleton=i),i};if(!m||!i||!f){let e=sm(u.map(e=>e===null?void 0:`char`in e?`fitFailed`:e.reason)),a=await tm(s,t,n,i,o,h);return a.ok?{...await Tm(t,n,r,c,a.mask,a.field,a.graph,i,o),dataFallbacks:e,dataChars:d}:{stitches:Gp(s,t.options),bounds:c,fallback:nm(a.reason),fieldFailure:a.fieldFailure,dataFallbacks:e,dataChars:d}}let g=f.width,_=f.height,v=g*_,y=i.fit??he,b={...n.fit??S},x=e.maskMismatch??=await Em(f,p,o),C=[],w,T=(e,n={})=>({stitches:Gp(s,t.options),bounds:c,fallback:nm(e),dataChars:d,...n}),E=(e,t=()=>0)=>{let n=0,r=C.map(e=>{let t=e.graph.strokes.length,r={cp:e.cp,source:e.source,strokes:[n,n+t]};return e.reason!==void 0&&(r.reason=e.reason),e.detail!==void 0&&(r.detail=e.detail),n+=t,r});return{dataFallbacks:sm(C.map(e=>e.reason)),dataGlyphs:r,dataObs:{maskMismatch:x,crossTrim:t,finalSplit:e}}};try{let a=await h(f,i,o);if(Js(o),!a.ok)return T(a.reason,{fieldFailure:{stage:`骨格`,reason:a.reason},dataFallbacks:sm(u.map(e=>e===null?void 0:`char`in e?`fitFailed`:e.reason))});let{skeleton:s,r:m}=a,x=Qp(n),S=e=>{let t=new Uint8Array(v);for(let n=0;n<v;n+=1)s[n]&&e[n]&&(t[n]=1);return t},D=e=>Cp({width:g,height:_,skeleton:S(e),r:m},x),O=[];for(let t=0;t<l.length;t+=1){let r=l[t],i=u[t];if(i===null)continue;await Xs(),Js(o);let s=p[t].mask.data;if(!(`char`in i)){O.push({kind:`plan`,plan:{at:t,cp:r.cp,source:`outline`,reason:i.reason,graph:D(s)}});continue}let c=e.windows.get(t);c||(c=Dm(f,s,a),e.windows.set(t,c));let d={...c,mask:c.mask.slice(),skeleton:c.skeleton.slice(),r:c.r.slice(),box:{...c.box},origin:{...c.origin},whole:{...c.whole},char:i.char,skipQuality:!0};n.over&&(d.strokeOver=!0),O.push({kind:`fit`,at:t,cp:r.cp,gm:s,ox:c.origin.x,oy:c.origin.y,input:d})}Js(o);let k=O.map(e=>{if(e.kind===`plan`)return e;let t;try{t=Promise.resolve(y(e.input,b,o)).then(e=>({ok:!0,res:e}),e=>({ok:!1,error:e}))}catch(e){t=Promise.resolve({ok:!1,error:e})}return{...e,got:t}});w=Promise.all(k.map(e=>e.kind===`fit`?e.got:void 0)).then(()=>void 0),C=[];for(let e of k){if(e.kind===`plan`){C.push(e.plan);continue}let t=await e.got,n;if(t.ok)n=t.res;else{if(qs(t.error))throw t.error;let e=t.error;n={ok:!1,reason:`fit threw: ${e instanceof Error?e.message:String(e)}`}}n.ok?C.push({at:e.at,cp:e.cp,source:`kanjivg`,graph:pm(n.graph,e.ox,e.oy)}):(await Xs(),Js(o),C.push({at:e.at,cp:e.cp,source:`outline`,reason:`fitFailed`,detail:n.reason,graph:D(e.gm)}))}Js(o);let A=$p(t,n);for(;;){let e=[],a=[],s=[];for(let t of C){let n=e.length;e.push(...t.graph.strokes);for(let e of t.graph.junctions)a.push(dm(e,n));s.push([n,e.length])}if(e.length===0)return T(`画が 0 本`,E(0));let l=await i.field(f,e,A,a,o);if(Js(o),!l.ok)return T(l.reason,{...E(0),fieldFailure:{stage:`画の場`,reason:l.reason}});let u=l.field,m=cm(u.strokeOf??u.label,u.width,u.height),h=0,g=[];if(C.forEach((e,t)=>{if(e.source!==`kanjivg`)return;let n=0;for(let e=s[t][0];e<s[t][1];e+=1)(m.get(e)??0)>=2&&(n+=1);n>0&&(h+=n,g.push(t))}),g.length>0){for(let e of g){await Xs(),Js(o);let t=C[e];C[e]={at:t.at,cp:t.cp,source:`outline`,reason:`fieldSplit`,graph:D(p[t.at].mask.data)}}continue}let _=um(e,s,n.reach);return{...await Tm(t,n,r,c,f,u,e,i,o),...E(h,_),dataChars:d}}}catch(e){if(await w,qs(e))throw e;let t=`画の場の計算に失敗した: ${String(e)}`;return T(t,{...E(0),fieldFailure:{stage:`画の場`,reason:t}})}}function km(e,t,n,r,i){let a=0,o=0,s,c=[],l,u=[],d,f=[],p=async(t,n)=>{let r=await e(t,n,Dp);return{contours:yp(r.alphaGrid),bounds:{...r.bounds}}},m=(e,t)=>{let n=f.findIndex(n=>n.text===e&&n.font===t);if(n>=0){let[e]=f.splice(n,1);return f.push(e),e.promise}o+=1;let r,i=Promise.resolve().then(()=>p(e,t)).catch(e=>{let t=f.indexOf(r);throw t>=0&&f.splice(t,1),e});return r={text:e,font:t,promise:i},f.push(r),f.length>4&&f.shift(),i},h=async(a,o,s,c,u)=>{let d=hm(u),f=gm(u),h=a.line;if(h){let e;if(h.svg){let t=xm(h,h.svg,d);if(t.ok)return t.built;e=t.note}let{contours:t,bounds:n}=await f(`source`,()=>(c?m:p)(a.text,a.font)),r=d(`source`,()=>ap(t,`outline`)),i=d(`place`,()=>_m(r,h));return{stitches:i.stitches,bounds:{...n},line:{order:Int32Array.from(i.order),starts:Int32Array.from(i.starts)},...e===void 0?{}:{lineSourceFallback:e},...bm(i).length>0?{lineStitchNote:bm(i).join(`。`)}:{}}}let g=Op(a);i&&g.length>0&&await i(g),Js(g.length>0?s:void 0);let _=a.stroke;if(_&&_.source===`kanjivg`){let t=c&&l?.text===a.text&&l.font===a.font?l.value:void 0,i=t?.region??await f(`source`,()=>e(a.text,a.font,Dp,{glyphs:!0}));Js(s);let u={...t,region:i,windows:new Map(t?.windows)};return f(`place`,async()=>{let e=await Om(u,a,_,o,n,r,s);return Js(s),c&&(u.skeleton||!n||!i.mask)&&(l={text:a.text,font:a.font,value:u}),e})}let v=await f(`source`,()=>e(a.text,a.font,Dp));if(_)return f(`place`,async()=>{let e={...v.bounds},t=await tm(v,a,_,n,s);return t.ok?Tm(a,_,o,e,t.mask,t.field,t.graph,n,s):{stitches:Gp(v,a.options),bounds:e,fallback:nm(t.reason),fieldFailure:t.fieldFailure}});let y=a.flow;return y?f(`place`,async()=>{let e={...v.bounds},n=await Xp(v,a,y,t,s);if(!n.ok)return{stitches:Gp(v,a.options),bounds:e,fallback:Zp(n.reason),fieldFailure:n.fieldFailure};let r=Kp(a,y,n.mask,n.field,o);return{stitches:r.stitches,bounds:e,flow:{mask:n.mask,field:n.field,sections:{[o]:{order:r.order,starts:r.starts}}}}}):d(`place`,()=>({stitches:Gp(v,a.options),bounds:{...v.bounds}}))};return{get builds(){return a},get outlineBuilds(){return o},outline:m,keys:()=>({lru:c.map(({key:e})=>Vp(e)),prestage:l?JSON.stringify([l.text,l.font]):null}),warm(e){if(d||u.length>0)return Promise.resolve(`cancelled`);let t=new AbortController,{signal:n}=t,r=(async()=>{await Promise.resolve();try{return Js(n),await h(Hp(e),Up(e),n,!1),n.aborted?`cancelled`:`done`}catch(e){return n.aborted||qs(e)?`cancelled`:`failed`}finally{d=void 0}})();return d={controller:t,promise:r},r},async get(e,t,n){let r=Hp(e),i=Up(e);s=r;let o=gm(t);for(let e of u)Bp(e.key,r)||e.controller.abort();let l=c.findIndex(e=>Bp(e.key,r));if(l>=0){let[e]=c.splice(l,1);return c.push(e),o(`place`,async()=>(await Sm(e.built,e.key,i),Cm(e.built,e.build,e.key,i)))}let f=u.find(e=>Bp(e.key,r)&&!e.controller.signal.aborted);if(f){let e=await f.promise;return o(`place`,async()=>(await Sm(e,f.key,i),Cm(e,f.build,f.key,i)))}a+=1;let p=a,m=new AbortController,g=m.signal,_=n?.(e.stitchLayout??`flat`,g),v=d,y=v?v.promise.then(()=>((r.stroke||r.flow)&&Js(g),h(r,i,g,!0,t))):h(r,i,g,!0,t),b={key:r,promise:y,controller:m,build:p};u.push(b),v?.controller.abort();let x;try{let e=await y;if(x=e,s&&Bp(s,r)){let t=c.findIndex(e=>Bp(e.key,r));t>=0&&c.splice(t,1),c.push({key:r,built:e,build:p}),c.length>4&&c.shift()}return o(`place`,async()=>(await Sm(e,r,i),Cm(e,p,r,i)))}finally{let e=u.indexOf(b);e>=0&&u.splice(e,1),_&&(x&&!g.aborted?_({used:x.line?`line`:x.flow?r.stroke?`stroke`:`flow`:`flat`,count:x.stitches.length,fieldFailure:x.fieldFailure}):_())}}}}function Am(e){let t=!1,n=!1,r=0,i=()=>e.inputSeen()||e.inputPending();function a(){let o=e.generation();e.requestIdle(s=>{if(r=e.generation()===o?r+1:0,e.inputSeen()){e.clearInputSeen(),a();return}if(!n&&r<2){a();return}let c=e.advance(i,s,n);c===`pending`?a():(t=!1,n=!1,r=0,e.settle(c))})}return{pending:()=>t,schedule(e){e?.urgent&&(n=!0),t||(t=!0,a())}}}function jm(e){let t=Math.round(e.a.x*10),n=Math.round(e.a.y*10),r=Math.round(e.b.x*10),i=Math.round(e.b.y*10),a=Math.sin(t*12.9898+n*78.233+r*37.719+i*19.913)*43758.5453123;return 2*(a-Math.floor(a))-1}var Mm=1e-12;function Nm(e,t,n,r,i,a){let o=r.b.x-r.a.x,s=r.b.y-r.a.y,c=Math.hypot(o,s),l=c>0?-s/c:0,u=c>0?o/c:1,d=l,f=u,p=0;for(let r=0;r<n;r+=1){let a=t+(r===0?0:r-1),o=t+(r===n-1?r:r+1),s=e[o*3]-e[a*3],c=e[o*3+1]-e[a*3+1],m=Math.hypot(s,c),h=d,g=f;m>Mm*Math.max(1,Math.abs(e[o*3+2]-e[a*3+2]))&&(h=-c/m,g=s/m,r>0&&h*d+g*f<0&&(h=-h,g=-g)),d=h,f=g,p+=h*l+g*u;let _=(t+r)*3;i[_]=h,i[_+1]=g,i[_+2]=0}let m=p<0?-1:1;for(let r=0;r<n;r+=1){let o=t+(r===0?0:r-1),s=t+(r===n-1?r:r+1),c=e[s*3]-e[o*3],l=e[s*3+1]-e[o*3+1],u=e[s*3+2]-e[o*3+2],d=(t+r)*3,f=m*i[d],p=m*i[d+1];i[d]=f,i[d+1]=p;let h=-u*p,g=u*f,_=c*p-l*f,v=Math.hypot(h,g,_);v>0?(h/=v,g/=v,_/=v):(h=0,g=0,_=1),a[d]=h,a[d+1]=g,a[d+2]=_}}var Pm=[`source`,`place`,`items`,`upload`,`draw`],Fm=e=>Pm.includes(e),Im=()=>performance.now();function Lm(e=Im){let t=NaN,n=null,r=[],i=t=>{if(!Fm(t))throw Error(`段の名が無い: ${String(t)}`);if(n!==null)throw Error(`段 ${n} の中で段 ${t} を始めた(区間は重ならない)`);n=t;let i=e(),a=!1;return()=>{a||(a=!0,r.push({stage:t,start:i,end:e()}),n=null)}};return{begin(){t=e(),r.length=0,n=null},measure:(e,t)=>{let n=i(e);try{return t()}finally{n()}},measureAsync:(e,t)=>{let n=i(e),r;try{r=t()}catch(e){return n(),Promise.reject(e)}return Promise.resolve(r).finally(n)},enter:i,finish(n){let i=e(),a=Number.isFinite(t)?t:i,o=Object.fromEntries(Pm.map(e=>[e,0]));for(let e of r)o[e.stage]+=e.end-e.start;return{start:a,end:i,total:i-a,stages:o,spans:r.map(e=>({...e})),stitches:n}}}}function Rm(e){return e.length===0?[null,null]:(e.sort((e,t)=>e-t),[e.reduce((e,t)=>e+t,0)/e.length,e[Math.ceil(e.length*.95)-1]])}function zm(e,t=1/0){e.sort((e,t)=>e.at-t.at);let n={camera:0,typed:0,fallback:0},r=[],i=[],a,o=0,s=0;for(let{at:c,cpu:l,path:u}of e){if(n[u]+=1,a!==void 0){let e=c-a;e>t?(o+=1,s+=e):r.push(e)}Number.isFinite(l)&&i.push(l),a=c}return{paths:n,intervals:r,cpus:i,gaps:o,gapTotal:s}}function Bm(e,t,n){let r=e.filter(({at:e})=>e>=t&&e<n),{paths:i,intervals:a,cpus:o}=zm(r),[s,c]=Rm(a),[l,u]=Rm(o),d=r.length;return{frames:d,fps:d===0?0:d*1e3/(n-t),intervalMean:s,intervalP95:c,cpuMean:l,cpuP95:u,...i}}function Vm(e,t,n,r=100){let i=e.filter(({at:e})=>e>=t&&e<=n),{paths:a,intervals:o,cpus:s,gaps:c,gapTotal:l}=zm(i,r),u=o.reduce((e,t)=>e+t,0)/1e3,[d,f]=Rm(o),p=Math.floor(o.length/2),m=o.length===0?null:(o[Math.floor((o.length-1)/2)]+o[p])/2,[h,g]=Rm(s);return{frames:i.length,seconds:u,fps:u>0?o.length/u:null,intervalMean:d,intervalMedian:m,intervalP95:f,cpuMean:h,cpuP95:g,...a,gaps:c,gapTotal:l}}var Hm=1e3;function Um(e){return e!==null&&Number.isFinite(e)?e.toFixed(2):`—`}function Wm({start:e,renderer:t,write:n,gapMs:r=100}){let i=e,a=[],o,s=!1,c=new Set,l=!1;return{frame(e){Number.isFinite(e.at)&&e.at>=i&&a.push(e)},pointerDown(e,t){c.size===0&&(l=!0,i=t,a=a.filter(({at:e})=>e>=t)),c.add(e)},pointerUp(e,o){if(!c.delete(e)||c.size>0)return;let s=Vm(a,i,o,r);a=[],i=o;let{frames:l,seconds:u,fps:d,intervalMean:f,intervalMedian:p,intervalP95:m,cpuMean:h,cpuP95:g,camera:_,typed:v,fallback:y,gaps:b,gapTotal:x}=s,S=[`1 回の操作`,`${l} コマ・${Um(u)} 秒`,`${Um(d)} コマ/秒`,`間隔 平均 ${Um(f)} ms・中央値 ${Um(p)} ms・p95 ${Um(m)} ms`,`CPU 平均 ${Um(h)} ms・p95 ${Um(g)} ms`,`長い空き ${b} 回・計 ${Um(x)} ms`,`カメラ ${_}・drawTyped ${v}・退き ${y}`];t&&S.push(t),n(S.join(`
`))},tick(e){if(c.size>0||!Number.isFinite(e)||e-i<1e3)return;let r=a,u=i;if(a=a.filter(({at:t})=>t>=e),i=e,l)return;let d=Bm(r,u,e);if(d.frames===0&&s)return;s=d.frames===0,s||(o=d);let{fps:f,intervalMean:p,intervalP95:m,cpuMean:h,cpuP95:g,camera:_,typed:v,fallback:y}=o??d,b=[`1 秒の窓`,`${Um(f)} コマ/秒${s?`（止まっている）`:``}`,`間隔 平均 ${Um(p)} ms・p95 ${Um(m)} ms`,`CPU 平均 ${Um(h)} ms・p95 ${Um(g)} ms`,`カメラ ${_}・drawTyped ${v}・退き ${y}`];t&&b.push(t),n(b.join(`
`))}}}function Gm(e){let t=e.threadPoints;return typeof t==`number`&&Number.isInteger(t)&&t>=2?t:33}var Km=.02,qm=km(sf,vu,{skeleton:ju,field:_d,fit:Ad,across:Nd},$d(e=>fetch(e)),_u),Jm=0,Ym=[],Xm=0;function Zm(e){let t=Rp(e);if(!t||typeof globalThis.requestIdleCallback!=`function`)return;let n=async()=>{if(Ke(r))return;Jm+=1;let e=await qm.warm(t);Je()||await X(),Ym.push(e)},r=()=>{globalThis.requestIdleCallback(()=>{n()})};r()}var Qm=null,$m=0,eh=null;function th(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function nh(e,t){return e.width===t.width&&e.height===t.height&&Object.is(e.scale,t.scale)&&th(e.strokeOf,t.strokeOf)&&th(e.over,t.over)&&th(e.under,t.under)&&th(e.pair,t.pair)}function rh(e,t){return e===null||t===null?e===t:Object.is(e[1],t[1])&&(e[0]===t[0]||nh(e[0],t[0]))}var ih={"no-pair":`下の対が無い`,many:`下の対が多い`,self:`同じ画の交わり`,section:`断面が取れない`,bend:`折れが上限以上`,band:`帯が取れない`,transitive:`併せが自身と交わる`,component:`併せの成分が割れる`};function ah(e){if(!e)return null;let t=0,n=[];for(let r of Object.keys(ih)){let i=e[r]??0;i>0&&(t+=i,n.push(`${ih[r]} ${i}`))}return t>0?`重ねられず、重ねないで縫った交わりが ${t} 個(${n.join(`・`)})`:null}var oh={noData:`データが無い`,loadFailed:`データを読めない`,fitFailed:`当てはめられない`,fieldSplit:`場で画が割れる`};function sh(e,t){let n=[...e===void 0?[]:[e],...t];return n.length>0?n.join(`。`):null}function ch(e){if(!e)return null;let t=0,n=[];for(let r of Object.keys(oh)){let i=e[r]??0;i>0&&(t+=i,n.push(`${oh[r]} ${i}`))}return t>0?`書き順のデータを使えず、字の輪郭で分けた字が ${t} 個(${n.join(`・`)})`:null}function lh(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1){let r=e[n],i=t[n];if(!Object.is(r.a.x,i.a.x)||!Object.is(r.a.y,i.a.y)||!Object.is(r.b.x,i.b.x)||!Object.is(r.b.y,i.b.y))return!1}return!0}function uh(e,t){if(e===void 0||t===void 0)return e===t;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(!Object.is(e[n],t[n]))return!1;return!0}var dh=null,fh=new Map;function ph(e){dh=e}function mh(){return dh}function hh(e){if(dh===null||dh===h.material)return h;let t=fh.get(dh);return t||(t={...h,material:dh},fh.set(dh,t)),t}function gh(e,t){let n=t.material,r=n?.surroundMode===`image`&&yh&&l(n.name)?.ui?.surroundImage?{...t,material:{...n,surroundImage:yh}}:t,i=e.view?{...r,view:e.view}:r;if(!e.mesh)return i;let{cameraFov:a,threadWiden:o,threadMinRadius:s,tuckRatio:c}=e.resolved;return{...i,...e.printLines?{print:{contours:_h,lines:e.printLines,width:e.resolved.printWidth,color:e.resolved.printColor,opacity:e.resolved.printOpacity,offsetX:e.offsetX,offsetY:e.offsetY}}:e.printContours?{print:{contours:e.printContours,color:e.resolved.printColor,opacity:e.resolved.printOpacity,offsetX:e.offsetX,offsetY:e.offsetY}}:{},mesh:{cameraFov:a,threadWiden:o,threadMinRadius:s,tuckRatio:c}}}var _h=Object.freeze([]),vh=null,yh;function bh(e){yh=e}var xh=new WeakMap;function Sh(e,t){xh.set(e,t)}function Ch(e){vh=e}function wh(e,t){return t===`off`?{count:0,start:new Uint32Array(1),center:new Float64Array,shadow:new Float64Array,normal:new Float64Array,lightSide:new Float64Array,...e.band===void 0?{}:{band:new Float64Array,bandNormal:new Float64Array}}:e}var Th=new WeakMap,Eh;function Dh(){return Eh??=new Promise(e=>{let t=globalThis.requestAnimationFrame;typeof t==`function`?t.call(globalThis,()=>e()):e()}),Eh}function Oh(){return new Promise(e=>{if(typeof MessageChannel==`function`){let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),e()},t.port2.postMessage(null)}else typeof setTimeout==`function`?setTimeout(e,0):e()})}function kh(e,t){let n=t/2,r={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0};for(let t of e)for(let e of[...t.center,...t.shadow])r.minX=Math.min(r.minX,e.x-n),r.minY=Math.min(r.minY,e.y-n),r.maxX=Math.max(r.maxX,e.x+n),r.maxY=Math.max(r.maxY,e.y+n);if(Number.isFinite(r.minX+r.minY+r.maxX+r.maxY))return{x:(r.minX+r.maxX)/2,y:(r.minY+r.maxY)/2}}function Ah(e){let t=e.getContext(`webgl2`);if(t){let e=t.getParameter(t.READ_FRAMEBUFFER_BINDING);t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.bindFramebuffer(t.READ_FRAMEBUFFER,e)}else e.getContext(`2d`)?.getImageData(0,0,1,1)}var jh;function Mh(e){jh=e,window.__textweaving&&(window.__textweaving.setCamera=e)}var Nh=(e,t,n)=>({x:e.x+t,y:e.y+n});function Ph(e){return Number.isFinite(e)&&e>0?Math.min(e,2):1}function Fh(e,t){return typeof e!=`number`||Number.isNaN(e)?0:Math.min(t,Math.max(0,e))}function Ih(e){return typeof e!=`number`||!Number.isFinite(e)||e<=0?1:Math.min(e,3)}function Lh(e,t){return typeof e==`number`&&Number.isFinite(e)&&e>0?e:t}function Rh(e,t,n){return typeof e!=`number`||!Number.isFinite(e)?n:Math.min(t,Math.max(0,e))}function zh(e){return{smax:Rh(e.wireSmax,1,de),lref:Lh(e.wireLref,80),alignScale:Lh(e.alignScale,60)}}var Bh=/^#[0-9a-f]{6}$/i;function Vh(e){return Lh(e.bandWidth,h.bandWidth)}function Hh(e){return e.section===`band`}function Uh(e){return Hh(e)?0:e.width}function Wh(e){return Hh(e)?Vh(e):e.width}function Gh(e){return e.stretchMode!==`absolute`}function Kh(e){return typeof e.stretchUnit==`number`&&Number.isFinite(e.stretchUnit)?e.stretchUnit:h.stretchUnit}function qh(e,t,n,r){if(Gh(r)||e===0)return e;let i=P(t,n),a=e*Kh(r)/i;return Number.isFinite(a)&&a>0?a:0}function Jh(e,t,n){let r=qh(3,e,t,n);return Math.max(3,r)}function Yh(e){return Math.max(0,xe(e.pitch,Uh(e),e.elevation,e.shadowRatio))}function Xh(e,t,n){if(t.stitchLayout!==`line`&&t.heightMode!==`free`)return d(e,n,t.k);let r=t.k*e;if(!Number.isFinite(r)||!(r>0))return 0;let i=t.heightMax;return typeof i!=`number`||Number.isNaN(i)?r:Math.max(0,Math.min(r,i))}function Zh(e,t){let n=new Float64Array(e.length);if(!Gh(t)){let e=Kh(t);return n.fill(e>0?e:0)}let r=Yh(t);for(let i=0;i<e.length;i+=1){let a=e[i],o=Math.hypot(a.b.x-a.a.x,a.b.y-a.a.y);n[i]=P(a,Xh(o,t,r))}return n}function Qh(e){return e.stretchTiming===`section`?{...e,stretchTiming:`smooth`,stretchGroup:`section`,stretchOrder:`together`}:e}function $h(e){let t=ae(e.material)?e.material:`standard`,r=eg(e,t);for(let e of Object.keys(r)){let i=n(e);i!==null&&i!==t&&delete r[e]}let i=e,a=(t===`standard`?void 0:l(t)?.ui)?.normalize(i);return a?Object.assign(r,a):r}function eg(e,t){let n=r(e.model)===r(`bezier`)?`bezier`:e.model,i=Number.isFinite(e.gravityAlpha)?e.gravityAlpha:h.gravityAlpha,a=Number.isFinite(e.gravityBeta)?e.gravityBeta:h.gravityBeta,o=2*Math.PI,s=zh(e);return{...e,linePlace:e.linePlace===`corner`?`corner`:`even`,printShow:e.printShow===`on`?`on`:`off`,threadShow:e.threadShow===`off`?`off`:`on`,printColor:Bh.test(e.printColor)?e.printColor:h.printColor,printOpacity:Number.isFinite(e.printOpacity)?e.printOpacity:h.printOpacity,printWidth:Number.isFinite(e.printWidth)?e.printWidth:h.printWidth,perfOverlay:e.perfOverlay===`on`?`on`:`off`,stretch:Fh(e.stretch,3),stretchMode:Gh(e)?`ratio`:`absolute`,stretchUnit:Kh(e),twist:Fh(e.twist,Ce),cameraTilt:Fh(e.cameraTilt,Ce),cameraTurn:Number.isFinite(e.cameraTurn)?e.cameraTurn:h.cameraTurn,cameraZoom:Lh(e.cameraZoom,h.cameraZoom),cameraDragTilt:Number.isFinite(e.cameraDragTilt)?e.cameraDragTilt:h.cameraDragTilt,cameraDragTurn:Number.isFinite(e.cameraDragTurn)?e.cameraDragTurn:h.cameraDragTurn,cameraWheelZoom:Number.isFinite(e.cameraWheelZoom)?e.cameraWheelZoom:h.cameraWheelZoom,cameraPanX:Number.isFinite(e.cameraPanX)?e.cameraPanX:h.cameraPanX,cameraPanY:Number.isFinite(e.cameraPanY)?e.cameraPanY:h.cameraPanY,cameraFov:Number.isFinite(e.cameraFov)?e.cameraFov:h.cameraFov,threadWiden:Number.isFinite(e.threadWiden)?e.threadWiden:h.threadWiden,threadMinRadius:Number.isFinite(e.threadMinRadius)?e.threadMinRadius:h.threadMinRadius,tuckRatio:Number.isFinite(e.tuckRatio)?e.tuckRatio:h.tuckRatio,gravityAlpha:(i%o+o)%o,gravityBeta:Math.min(Math.PI/2,Math.max(0,a)),align:Fh(e.align,1),phiMax:Fh(e.phiMax,ve),phiRef:Ih(e.phiRef),model:n,lightAzimuth:Number.isFinite(e.lightAzimuth)?e.lightAzimuth:h.lightAzimuth,stretchDuration:Lh(e.stretchDuration,h.stretchDuration),stretchTiming:e.stretchTiming===`duration`||e.stretchTiming===`smooth`?e.stretchTiming:`speed`,stretchGroup:e.stretchGroup===`section`?`section`:`all`,stretchSpeed:Lh(e.stretchSpeed,h.stretchSpeed),stretchSmoothAccel:Number.isFinite(e.stretchSmoothAccel)?e.stretchSmoothAccel:h.stretchSmoothAccel,stretchSmoothDecay:Number.isFinite(e.stretchSmoothDecay)?e.stretchSmoothDecay:h.stretchSmoothDecay,stretchSmoothSnap:Number.isFinite(e.stretchSmoothSnap)?e.stretchSmoothSnap:h.stretchSmoothSnap,stretchSectionLag:Number.isFinite(e.stretchSectionLag)?e.stretchSectionLag:h.stretchSectionLag,sewSpeed:Lh(e.sewSpeed,h.sewSpeed),sewBackScale:Number.isFinite(e.sewBackScale)?Math.max(0,e.sewBackScale):h.sewBackScale,sewRelaxLag:Number.isFinite(e.sewRelaxLag)?Math.max(0,e.sewRelaxLag):h.sewRelaxLag,sewRelaxRatio:e.sewRelaxRatio>0?e.sewRelaxRatio:h.sewRelaxRatio,sewRelaxCurve:hf(e.sewRelaxCurve),stretchOrder:e.stretchOrder===`together`?`together`:`sequence`,stretchLineDuration:Lh(e.stretchLineDuration,h.stretchLineDuration),stitchStyle:e.stitchStyle===`hand`?`hand`:`machine`,stretchPull:Number.isFinite(e.stretchPull)?e.stretchPull:h.stretchPull,stretchPullDelay:Number.isFinite(e.stretchPullDelay)?e.stretchPullDelay:h.stretchPullDelay,wireSmax:s.smax,wireLref:s.lref,alignScale:s.alignScale,section:Hh(e)?`band`:`round`,bandWidth:Vh(e),bandFront:Bh.test(e.bandFront)?e.bandFront:h.bandFront,bandBack:Bh.test(e.bandBack)?e.bandBack:h.bandBack,bandThickness:Number.isFinite(e.bandThickness)?e.bandThickness:h.bandThickness,material:t,fuzzAmount:Number.isFinite(e.fuzzAmount)?e.fuzzAmount:h.fuzzAmount,fuzzLength:Number.isFinite(e.fuzzLength)?e.fuzzLength:h.fuzzLength,fuzzCurl:Number.isFinite(e.fuzzCurl)?e.fuzzCurl:h.fuzzCurl,fuzzLean:Number.isFinite(e.fuzzLean)?e.fuzzLean:h.fuzzLean,fuzzWidth:Number.isFinite(e.fuzzWidth)?e.fuzzWidth:h.fuzzWidth,fuzzOpacity:Number.isFinite(e.fuzzOpacity)?e.fuzzOpacity:h.fuzzOpacity,fuzzRootDark:Number.isFinite(e.fuzzRootDark)?e.fuzzRootDark:h.fuzzRootDark,fuzzTolerance:Number.isFinite(e.fuzzTolerance)?e.fuzzTolerance:h.fuzzTolerance,shadowPenumbraDownscale:Number.isFinite(e.shadowPenumbraDownscale)?e.shadowPenumbraDownscale:h.shadowPenumbraDownscale,shadowCoreDownscale:Number.isFinite(e.shadowCoreDownscale)?e.shadowCoreDownscale:h.shadowCoreDownscale,fuzzShadow:Number.isFinite(e.fuzzShadow)?e.fuzzShadow:h.fuzzShadow,fuzzShadowDownscale:Number.isFinite(e.fuzzShadowDownscale)?e.fuzzShadowDownscale:h.fuzzShadowDownscale,fuzzShadowTolerance:Number.isFinite(e.fuzzShadowTolerance)?e.fuzzShadowTolerance:h.fuzzShadowTolerance,fuzzShadowTaps:Number.isFinite(e.fuzzShadowTaps)?e.fuzzShadowTaps:h.fuzzShadowTaps,fuzzFlowReach:Number.isFinite(e.fuzzFlowReach)?e.fuzzFlowReach:h.fuzzFlowReach,fuzzHoleWindow:Number.isFinite(e.fuzzHoleWindow)?e.fuzzHoleWindow:h.fuzzHoleWindow,plyMode:e.plyMode===`normal`?`normal`:`shade`,plyProfile:e.plyProfile===`notch`||e.plyProfile===`scallop`?e.plyProfile:`wave`,plyGain:Number.isFinite(e.plyGain)?e.plyGain:h.plyGain,plyNotch:Number.isFinite(e.plyNotch)?e.plyNotch:h.plyNotch,light:{dir:T(e.lightAzimuth),elevation:e.elevation}}}function tg(e,t,n,r,i,a,o,s=0,c=1/0){let l={dir:n.light.dir,elevation:n.elevation},u=Yh(n),d=Fh(n.phiMax,ve),f=Fh(n.twist,Ce),p=Fh(n.align,1),m=zh(n),h=2*Math.PI,g={alpha:(n.gravityAlpha%h+h)%h,beta:Math.min(Math.PI/2,Math.max(0,n.gravityBeta))};s===0&&r.reserve?.(t.length);let _=0;for(let h=s;h<t.length;h+=1){let s=t[h],v=Fh(i===void 0?n.stretch:i[h],3);if(o){let e=h*4;if(o.valid[h]===1&&Object.is(o.e[h],v)&&Object.is(o.ends[e],s.a.x)&&Object.is(o.ends[e+1],s.a.y)&&Object.is(o.ends[e+2],s.b.x)&&Object.is(o.ends[e+3],s.b.y))continue}if(_>=c)return h;if(_+=1,o){let e=h*4;o.valid[h]=1,o.e[h]=v,o.ends[e]=s.a.x,o.ends[e+1]=s.a.y,o.ends[e+2]=s.b.x,o.ends[e+3]=s.b.y}let y=Math.hypot(s.b.x-s.a.x,s.b.y-s.a.y),b=e.start[h],x=e.start[h+1]-b,S=Xh(y,n,u),C=qh(v,s,S,n),w=Gh(n)?void 0:Jh(s,S,n);r.shapeInto(s,{e:C,H:S,p:n.p,n:x,phiMax:d,eRef:Ih(n.phiRef),tau:a===void 0?f*jm(s):a,twist:f,gravity:g,align:p,...m,...w===void 0?{}:{eMax:w}},e.center,b*3);let T=Math.tan(l.elevation);for(let t=0;t<x;t+=1){let n=b+t,r=b+(t===0?0:t-1),i=b+(t===x-1?t:t+1),a=e.center[i*3]-e.center[r*3],o=e.center[i*3+1]-e.center[r*3+1],s=Math.hypot(a,o),c=-o/s,u=a/s;e.normal[n*2]=c,e.normal[n*2+1]=u,ig(e,n,l.dir,T),e.lightSide[n]=l.dir.x*c+l.dir.y*u}e.band&&e.bandNormal&&Nm(e.center,b,x,s,e.band,e.bandNormal)}return t.length}var ng=32;async function rg(e,t,n,r,i,a,o,s=()=>!0){let c=0;for(;;){if(c=tg(e,t,n,r,i,a,o,c,ng),c>=t.length)return!0;if(await Oh(),!s())return!1}}function ig(e,t,n,r){let i=e.center[t*3],a=e.center[t*3+1],o=e.center[t*3+2];if(o===0)e.shadow[t*2]=i,e.shadow[t*2+1]=a;else{let s=o/r;e.shadow[t*2]=i-n.x*s,e.shadow[t*2+1]=a-n.y*s}}function ag(e,t,n){let r=Hh(t),i=(r?Vh(t):t.width)/2,a=r?Math.max(0,Number.isFinite(t.bandThickness)?t.bandThickness:0)+Km:2*i;return{center:e.center,start:e.start,count:e.count,candidates:n.candidates,press:n.press,radius:i,clearance:a}}function og(e,t,n,r,i,a){let o=a(ag(e,r,i));if(!o.ok)return;let s=e.start[e.count];if(o.s.length<s||o.lift.length<s)return;let{s:c,lift:l}=o,u=Math.tan(r.elevation),d=r.light.dir;for(let n=0;n<s;n+=1){let r=c[n],i=l[n];if(r===1&&i===0)continue;let a=e.center[n*3+2]*r+i;t.center[n*3+2]=a,ig(t,n,d,u)}if(t.band&&t.bandNormal)for(let e=0;e<t.count;e+=1){let r=t.start[e];Nm(t.center,r,t.start[e+1]-r,n[e],t.band,t.bandNormal)}}function sg(e,t,n){let r=e.start[e.count];for(let i=0;i<r;i+=1)e.center[i*3]+=t,e.center[i*3+1]+=n,e.shadow[i*2]+=t,e.shadow[i*2+1]+=n;e.offsetX=t,e.offsetY=n}function cg(e){return[Gm(e),e.model,e.section,e.bandWidth,e.light.dir.x,e.light.dir.y,e.lightAzimuth,e.elevation,e.pitch,Uh(e),e.shadowRatio,e.k,e.stitchLayout,e.heightMode,e.heightMax,e.p,e.phiMax,e.phiRef,e.twist,e.align,e.wireSmax,e.wireLref,e.alignScale,e.gravityAlpha,e.gravityBeta,e.stretchMode,e.stretchUnit]}function lg(e,t){if(!e||e.length!==t.length)return!1;for(let n=0;n<t.length;n+=1)if(!Object.is(e[n],t[n]))return!1;return!0}var ug=6,dg=[],fg=[];function pg(e,t){if(e.candidates!==t.candidates||!Object.is(e.press,t.press)||!Object.is(e.radius,t.radius)||!Object.is(e.clearance,t.clearance)||e.count!==t.count)return!1;let n=e.count>0?e.start[e.count]:0;if((t.count>0?t.start[t.count]:0)!==n)return!1;for(let n=0;n<=e.count;n+=1)if(e.start[n]!==t.start[n])return!1;for(let r=0;r<n*3;r+=1)if(!Object.is(e.center[r],t.center[r]))return!1;return!0}function mg(e,t){if(!t.ok)return;let n=dg.findIndex(t=>pg(t.job,e));n>=0&&dg.splice(n,1),dg.push({job:e,result:t}),dg.length>ug&&dg.shift()}function hg(e){for(let t=dg.length-1;t>=0;--t)if(pg(dg[t].job,e))return dg[t].result}function gg(e){let t=e.count>0?e.start[e.count]:0;for(let n=dg.length-1;n>=0;--n){let{job:r,result:i}=dg[n];if(r.candidates===e.candidates&&r.count===e.count&&!((r.count>0?r.start[r.count]:0)!==t||i.s.length<t||i.lift.length<t))return i}}function _g(e=wd,t=e===wd?e=>Td(e):async t=>e(t)){let n={},i={},a=0,o=(e,t)=>{let n=e*t;return a+=5,{count:e,start:new Uint32Array(e+1),center:new Float64Array(n*3),shadow:new Float64Array(n*2),normal:new Float64Array(n*2),lightSide:new Float64Array(n)}},s=(e,t)=>{t?e.band&&e.bandNormal&&e.band.length===e.center.length||(e.band=new Float64Array(e.center.length),e.bandNormal=new Float64Array(e.center.length),a+=2):(e.band=void 0,e.bandNormal=void 0)},c=(e,t,n)=>e!==void 0&&e.count===t&&e.lightSide.length===t*n,l=(e,t,n,r,i=!0)=>{i&&!c(e.out,t,n)&&(e.out=o(t,n)),c(e.base,t,n)&&e.memo||(e.base=o(t,n),e.memo={e:new Float64Array(t),ends:new Float64Array(t*4),valid:new Uint8Array(t)},e.key=void 0);let{base:l,memo:u}=e;r?l.band&&l.bandNormal&&l.band.length===l.center.length||(l.band=new Float64Array(l.center.length),l.bandNormal=new Float64Array(l.center.length),a+=2,u.valid.fill(0)):(l.band=void 0,l.bandNormal=void 0),i&&s(e.out,r)},u=(e,t,n)=>{let r=Gm(n);l(e,t.length,r,Hh(n));let i=e.base,a=e.out,o=e.memo,s=cg(n);lg(e.key,s)||o.valid.fill(0),e.key=s;for(let e=0;e<=t.length;e+=1)i.start[e]=e*r;return{base:i,out:a,memo:o}},d=(e,t,n,r,i,a)=>(t.start.set(e.start),t.center.set(e.center),t.shadow.set(e.shadow),t.normal.set(e.normal),t.lightSide.set(e.lightSide),t.band&&t.bandNormal&&e.band&&e.bandNormal&&(t.band.set(e.band),t.bandNormal.set(e.bandNormal)),i&&i.overlap===`stack`&&og(e,t,n,r,i,a),t),f=(e,t,i,a,o)=>{let s=u(n,e,t);return tg(s.base,e,t,r(t.model),i,void 0,s.memo),d(s.base,s.out,e,t,a,o)},p=(e,t,r)=>{let a=n.base,o=n.memo;if(!c(a,e,t)||!o||a.band!==void 0!==r)return;l(i,e,t,r,!1);let s=i.base,u=i.memo;s.start.set(a.start),s.center.set(a.center),s.shadow.set(a.shadow),s.normal.set(a.normal),s.lightSide.set(a.lightSide),r&&a.band&&a.bandNormal&&s.band&&s.bandNormal&&(s.band.set(a.band),s.bandNormal.set(a.bandNormal)),u.e.set(o.e),u.ends.set(o.ends),u.valid.set(o.valid),i.key=n.key},m=async(e,t,n)=>{p(e.length,Gm(t),Hh(t));let a=u(i,e,t);return await rg(a.base,e,t,r(t.model),n,void 0,a.memo),a},h=(e,t,r)=>{let a=n;n=i,i=a,l(i,e,t,r,!1),c(i.out,e,t)||(i.out=o(e,t),s(i.out,r))},g=Promise.resolve(),_=0,v=async(n,r,i,a)=>{let o=await m(n,r,i),s=e;if(a&&a.overlap===`stack`){let e;if(d(o.base,o.out,n,r,a,t=>(e=t,{ok:!1,reason:`積みは後で求める`})),e){let n=e,r=Float64Array.from(n.center),i=await t(n);mg({...n,center:r,start:Uint32Array.from(n.start)},i),s=()=>i}}let c=d(o.base,o.out,n,r,a,s);return h(n.length,Gm(r),Hh(r)),c};return{build(t,n,r,i){return f(t,n,r,i,e)},buildAsync(e,t,n,r){let i=_>0;_+=1;let a=g.then(async()=>(i&&await Oh(),v(e,t,n,r)));return g=a.then(()=>{--_},()=>{--_}),a},buildCached(n,r,i,a,o){return!a||a.overlap!==`stack`?f(n,r,i,a,e):f(n,r,i,a,e=>{let n=hg(e);if(n)return n;let r={...e,center:Float64Array.from(e.center),start:Uint32Array.from(e.start)};return fg.some(e=>pg(e,r))||(fg.push(r),Promise.resolve().then(()=>t(r)).then(e=>{mg(r,e),o?.()}).catch(e=>console.error(e)).finally(()=>{let e=fg.indexOf(r);e>=0&&fg.splice(e,1)})),gg(e)??{ok:!1,reason:`積みの持ち上げはまだ求まっていない`}})},get allocations(){return a}}}function vg(e){return e.map(e=>({center:e.center.map(e=>({x:e.x,y:e.y,z:e.z})),shadow:e.shadow.map(e=>({x:e.x,y:e.y})),normal:e.normal.map(e=>({x:e.x,y:e.y})),lightSide:e.lightSide.slice()}))}function yg(e){let t=[];for(let n=0;n<e.count;n+=1){let r=[],i=[],a=[],o=[];for(let t=e.start[n];t<e.start[n+1];t+=1)r.push({x:e.center[t*3],y:e.center[t*3+1],z:e.center[t*3+2]}),i.push({x:e.shadow[t*2],y:e.shadow[t*2+1]}),a.push({x:e.normal[t*2],y:e.normal[t*2+1]}),o.push(e.lightSide[t]);t.push({center:r,shadow:i,normal:a,lightSide:o})}return t}function bg(e,t){let n=e*t,r={count:e,start:new Uint32Array(e+1),center:new Float64Array(n*3),shadow:new Float64Array(n*2),normal:new Float64Array(n*2),lightSide:new Float64Array(n)};for(let n=0;n<=e;n+=1)r.start[n]=n*t;return r}async function xg(e,t,n,r,i){let a=bg(e.length,Gm(t));return await rg(a,e,t,n,r,i),yg(a)}var Sg=0,Cg=0,wg,Tg=new WeakMap;function Eg(){return Promise.resolve()}function Dg(e,t){let n=Tg.get(t);return n&&n.seq!==e?n.promise:void 0}function Og(e){return!Je()||e.pageHidden||e.context?.isContextLost?.()?void 0:e.renderer}function kg(e,t){e===document.querySelector(`canvas`)&&Y(t)}function Ag(e,t,n=!1){Og(t)?.firstImageAt?.()!=null&&(t.recovery?.drawn(),t.resuming&&(t.resuming=!1,kg(e,!1),n=!0)),n&&e.dispatchEvent(new Event(Kg))}function jg(e,t,n){if(t.pageHidden||!Je())return;let r=t.context,i=r??es(e),a=i?.isContextLost?.()===!0;if(i&&(r||Be(i,a),t.context=i,t.webgl=!0,t.mesh=!0),!i||a){a&&(ht(e),t.recovery?.lost()),kg(e,!0);return}let o=new AbortController,s=i.getExtension(`WEBGL_lose_context`),c=s?void 0:as(i);try{t.renderer=ts(e,{...n,nonBlockingPrograms:!0,onProgramsRedrawn:n=>{n&&t.logsDraw&&t.snapshot&&Ue(t.snapshot),Ag(e,t,!0)},inputPending:Z_,drawRequested:U_,inputSign:X_,playing:()=>t.snapshot?.playing===!0,stretchPreparationPending:()=>t.stretchIdle?.pending()===!0},c?.context??i,o.signal)}catch(t){if(o.abort(),c?.release(),!i.isContextLost())throw t;kg(e,!0);return}t.rendererLifetime=o,t.loseExtension=s??void 0,t.releaseResources=c?.release,t.rendererBuilds+=1,t.snapshot&&(t.snapshot.rendererBuilds=t.rendererBuilds)}function Mg(e,t){t.logsDraw=e===document.querySelector(`canvas`);let n=()=>!t.pageHidden&&Je();t.logsDraw&&(Pe(e,`描き手`),t.recovery=fs(()=>n()&&t.context?.isContextLost?.()===!0));let r,i=!1,a=()=>{t.rendererLifetime?.abort(),t.rendererLifetime=void 0,Je()&&t.releaseResources?.(),t.releaseResources=void 0,t.loseExtension=void 0,t.renderer=void 0,t.cameraFallback=!1,t.stretchJob=void 0,t.stretchFrameSeq+=1,t.stretchGeneration+=1,av.delete(e);let n=iv.get(e);n?.path===`table`&&(n.path=`cpu`)},o=()=>{let n=t.snapshot;!t.renderer||!n||Tg.get(e)?.pending||V_||n.playing||(t.sewFrame?hv(t.sewFrame,e,!1):Ig({...t.resolved,stretch:n.params.stretch},e,t.stretches,t.resolved.stretch).catch(e=>console.error(e)))},s=()=>{n()&&!t.renderer&&t.context&&!t.context.isContextLost?.()&&(t.resuming=!0,jg(e,t,{cssW:t.viewportWidth,cssH:t.viewportHeight,dpr:t.dpr}),o())},c=()=>{r&&i&&n()&&(i=!1,r.restoreContext())};if(e.addEventListener(`webglcontextlost`,o=>{o.preventDefault(),a(),i=!0,n()&&kg(e,!0),r||t.recovery?.lost(),r&&n()&&Oh().then(c)}),e.addEventListener(`webglcontextrestored`,()=>{r=void 0,t.recovery?.restored(),s()}),!e.isConnected)return;let l=()=>{n()&&(t.context?.isContextLost?.()?(kg(e,!0),r?Oh().then(c):t.recovery?.check()):t.renderer?o():s())};document.addEventListener(`visibilitychange`,l),window.addEventListener(`pagehide`,()=>{t.pageHidden=!0,Je()&&(t.context&&!t.context.isContextLost?.()&&t.loseExtension&&(r=t.loseExtension,i=!1,Ee(e),r.loseContext()),a())}),window.addEventListener(`pageshow`,e=>{e.persisted&&(t.pageHidden=!1,l())})}function Ng(e,t){let n=0,r=!1,i=!1,a=ps({marks:{cameraPending:()=>t.cameraFallback===!0&&(i||t.renderer?.cameraLinkPending?.()===!0),warmPending:()=>t.renderer?.warmPending?.()===!0},redraw:()=>Ig({...t.resolved,stretch:t.snapshot?.params.stretch??t.resolved.stretch},e,t.stretches,t.resolved.stretch).catch(e=>console.error(e))}),o=()=>{!r&&Og(t)&&a.armed()&&typeof requestAnimationFrame==`function`&&(r=!0,requestAnimationFrame(s))},s=()=>{Ke(()=>requestAnimationFrame(s))||(r=!1,a.armed()&&Og(t)&&e.isConnected!==!1&&!Dg(n,e)&&(!W_()&&!t.snapshot?.playing&&a.tick(),o()))};return e=>{n=e,i=!0,a.afterDraw(),i=!1,o()}}var Pg;function Fg(e,t,n,r){if(Pg?.canvas===e){if(t)return Pg.meter;Pg.remove(),Pg=void 0}if(!t)return;Pg?.remove();let i=n?e.getContext(`webgl2`):null,a=i?.getExtension(`WEBGL_debug_renderer_info`),o=i&&a?i.getParameter(a.UNMASKED_RENDERER_WEBGL):null,s=document.createElement(`div`);s.id=`perf-overlay`,document.body.append(s);let c=Wm({start:r,renderer:typeof o==`string`?o:null,write:e=>{s.textContent=e}}),l=new Set,u=({pointerId:e})=>{l.add(e),c.pointerDown(e,performance.now())},d=({pointerId:e})=>{l.delete(e)&&c.pointerUp(e,performance.now())},f=()=>{let e=performance.now();for(let t of l)c.pointerUp(t,e);l.clear()};e.addEventListener(`pointerdown`,u,!0),window.addEventListener(`pointerup`,d,!0),window.addEventListener(`pointercancel`,d,!0),window.addEventListener(`blur`,f);let p=r,m=()=>{let e=performance.now();e-p>=1e3&&(c.tick(e),p=e),h=window.setTimeout(m,Math.ceil(Hm-(performance.now()-p)))},h=window.setTimeout(m,Hm);return Pg={canvas:e,meter:c,remove(){window.clearTimeout(h),e.removeEventListener(`pointerdown`,u,!0),window.removeEventListener(`pointerup`,d,!0),window.removeEventListener(`pointercancel`,d,!0),window.removeEventListener(`blur`,f),s.remove()}},c}function Ig(e,t,n,r){Sg+=1;let i=Sg,a=t??(typeof document<`u`?document.querySelector(`canvas`):null);Cg+=1;let o=Lg(i,e,t,n,r).finally(()=>{--Cg,s.pending=!1}),s={seq:i,promise:o,pending:!0};return wg=s,a&&Tg.set(a,s),o}async function Lg(e,t,n,i,a){if(typeof document>`u`||typeof window>`u`)throw Error(`drawTextWeaving requires a browser DOM`);let o=n??document.querySelector(`canvas`);if(!o)throw Error(`The page needs a canvas element`);o===document.querySelector(`canvas`)&&qe(()=>{let e=[],t=Th.get(o);return(t?.renderer?.warmPending?.()||t?.stretchIdle?.pending())&&e.push(`warm`),(Xm>0||Jm>Ym.length)&&e.push(`stitch`),e});let s=!Th.has(o);if(s&&await Dh(),!Je()){await X();let t=Dg(e,o);if(t)return t}let c=Lm();c.begin();let l=$h(t),{light:u,...d}=l,f=a===void 0?l:{...l,stretch:Fh(a,3)},p=vh?.q??null,m={...f,strokeDataVersion:Gd,lineSvg:p},h;Xm+=1;try{h=await qm.get(m,c,o===document.querySelector(`canvas`)?Ge:void 0)}catch(t){let n=wg;if(qs(t)&&n&&n.seq!==e)return n.promise;throw t}finally{--Xm}let g=Dg(e,o);if(g)return g;let{build:_,stitches:v,bounds:y,flow:b,fallback:x,stack:S,crossFallbacks:C,dataFallbacks:w,dataChars:T,lineSourceFallback:E,lineSvgNote:D,lineStitchNote:O,printLines:k}=h;s&&await Oh();let A=f.printShow===`on`?k:void 0,j=f.printShow===`on`&&!k?await c.measureAsync(`source`,()=>qm.outline(f.text,f.font)):void 0,M=j?Dg(e,o):void 0;if(M)return M;let N=f.stitchLayout===`line`&&f.lineSource===`svg`,P=S;P&&(eh&&nh(eh,P)?P=eh:eh=P);let F=P&&f.strokeOverlap===`stack`?{overlap:`stack`,press:f.strokeOverlapPress,candidates:P}:void 0,I=F?[F.candidates,F.press]:null,R=b;if(!R){Qm?.builds!==_&&(Qm={builds:_,orders:{}});let e=f.stitchStyle===`hand`?`hand`:`machine`;R=Qm.orders[e],R||(R=c.measure(`items`,()=>cf(v,f.angle,f.pitch,e)),Qm.orders[e]=R,$m+=1)}let z=R.order,ee=Th.get(o),B=ee?.itemsStage??_g(),te=i!==void 0&&i.length===v.length?Float64Array.from(i,e=>Fh(e,3)):void 0,V=cg(f),H=Wh(f),W=[...V,H],ne=ee?.zeroCache,re;if(ne&&lh(ne.stitches,v)&&lg(ne.key,W))re=ne;else{re=await c.measureAsync(`items`,async()=>{let e=await xg(v,f,r(f.model),v.map(()=>0),0);return{stitches:v,key:W,center:kh(e,H)}});let t=Dg(e,o);if(t)return t;ee=Th.get(o)}s&&await Oh();let ie=Ph(window.devicePixelRatio),G=window.innerWidth,ae=window.innerHeight,oe={cssW:G,cssH:ae,dpr:ie,scale:1},K=f.cameraTilt,se=f.cameraTurn,ce=f.cameraZoom,le=re.center,{offsetX:q,offsetY:ue,center:de}=rs({zeroCenter:le,viewportWidth:G,viewportHeight:ae,panX:f.cameraPanX,panY:f.cameraPanY,devicePixelRatio:ie}),fe=ee?.itemsCache,pe;if(fe&&lh(fe.stitches,v)&&lg(fe.key,V)&&Object.is(fe.stretch,f.stretch)&&uh(fe.stretches,te)&&Object.is(fe.offsetX,q)&&Object.is(fe.offsetY,ue)&&rh(fe.stackKey,I))pe=fe;else{let t=await c.measureAsync(`items`,async()=>{let e=await B.buildAsync(v,f,te,F);return sg(e,q,ue),e}),n=Dg(e,o);if(n){let e=Th.get(o);return e&&e.itemsStage===B&&e.itemsCache&&e.itemsCache.typed!==t&&(e.itemsCache=void 0),n}ee=Th.get(o),pe={stitches:v,key:V,stretch:f.stretch,stretches:te,offsetX:q,offsetY:ue,stackKey:I,typed:t,items:c.measure(`items`,()=>yg(t))}}let me=pe.typed,he=pe.items,J=ee;if(!J&&s){await Oh(),Je()||await X();let t=Dg(e,o);if(t)return t;J=Th.get(o)}if(!Je()){await X();let t=Dg(e,o);if(t)return t;J=Th.get(o)}let ge=!1;if(J||(ge=!0,J={webgl:!1,viewportWidth:G,viewportHeight:ae,dpr:ie,rendererBuilds:0,stretchFrameSeq:0,stretchGeneration:0,itemsStage:B,localStitches:v,resolved:f,typedItems:me,offsetX:0,offsetY:0,printContours:j?.contours,printLines:A},Th.set(o,J),Mg(o,J),jg(o,J,oe)),ge){await Oh(),Je()||await X();let t=Dg(e,o);if(t)return t}let _e=Og(J),ve=J.webgl?K:0,ye=J.webgl?se:0,be=J.webgl?ce:1,xe=ve!==0||ye!==0||be!==1,Se=J.mesh!==void 0;_e?.resize(oe),J.viewportWidth=G,J.viewportHeight=ae,J.dpr=ie;let Ce=xe||Se?{tilt:ve,turn:ye,zoom:be,center:de}:void 0,we={x:y.x+q,y:y.y+ue,w:y.w,h:y.h},Te=J.stitchesCache,Ee=Te&&Te.local===pe.stitches&&Object.is(Te.offsetX,q)&&Object.is(Te.offsetY,ue)?Te.stitches:c.measure(`items`,()=>v.map(({a:e,b:t})=>({a:Nh(e,q,ue),b:Nh(t,q,ue)})));J.stitchesCache={local:pe.stitches,offsetX:q,offsetY:ue,stitches:Ee},o.style.position=`fixed`,o.style.left=`0px`,o.style.top=`0px`,o.style.transform=`none`;let De=b&&f.stitchLayout===`stroke`&&f.strokeSource===`kanjivg`,Oe={bounds:we,offsetX:q,offsetY:ue,params:d,stitches:Ee,items:he,display:{scale:1,dpr:ie,cssW:G,cssH:ae},view:{tilt:ve,turn:ye,zoom:be,center:de},stitchBuilds:_,printShow:f.printShow,threadShow:f.threadShow,outlineBuilds:qm.outlineBuilds,stitchOrder:z,stitchSectionStarts:R.starts,stitchOrderBuilds:$m,stitchLayout:b?f.stitchLayout===`stroke`?`stroke`:f.stitchLayout===`line`?`line`:`flow`:`flat`,stitchLayoutNote:x??null,lineSource:b&&f.stitchLayout===`line`&&k?`svg`:`text`,lineSourceNote:f.stitchLayout===`line`?sh(N?E:void 0,[...D===void 0?[]:[D],...O===void 0?[]:[O],...N?vh?.notes??[]:[]]):null,strokeOverlapNote:F?ah(C):null,strokeSourceNote:De?ch(w):null,strokeSourceDataChars:De?T??null:null,rendererBuilds:J.rendererBuilds,animFrames:window.__textweaving?.animFrames??0,playing:window.__textweaving?.playing??!1,sewFrame:()=>rv.get(o)??null,sewTimeline:()=>{let e=iv.get(o);if(!e)return null;let t=J.stretchJob?.tableAt;return{...e,waits:{...e.waits},tableAt:e.tableAt??(t!==void 0&&t>e.pressAt?t:null)}},typedAllocations:B.allocations,wireClamps:U().clamps,wireUnconverged:U().unconverged,peek:()=>vg(he),stretches:()=>M_(J),...jh?{setCamera:jh}:{},stageTimes:void 0};J.stretches=te,J.sewFrame=void 0,J.stretchFrameSeq+=1,J.stack=F,J.localStitches=v,J.resolved=f,J.typedItems=me,J.zeroCache=re,J.itemsCache=pe,J.offsetX=q,J.offsetY=ue,J.printContours=j?.contours,J.printLines=A,J.view=Ce,J.snapshot=Oe,J.lineSvgRead=p!==null;let ke=gh(J,L(f)),Ae=Lt({mesh:J.mesh,drawCamera:_e?.drawCamera!==void 0,layout:Oe.stitchLayout,stacked:J.stack!==void 0,threadShow:f.threadShow}),je=Ae&&_e?.drawCamera?.(A_(J,me,pe,te,z,R.starts),ke,pe,c)===!0,Me=f.perfOverlay===`on`||Pg?.canvas===o;J.cameraFallback=Ae&&!je&&_e?.cameraPending?.()===!0;let Ne=je;if(_e&&!je){let e=k_(J,me,te,z,R.starts);Ne=_e.drawTyped(wh(e,f.threadShow),ke,c)===!0}if((J.watchAfterDraw??=Ng(o,J))(e),_e&&window.__textweavingStageSync===!0&&c.measure(`draw`,()=>Ah(o)),Oe.stageTimes=c.finish(Ee.length),_e&&Me){let{end:e,total:t}=Oe.stageTimes;Fg(o,f.perfOverlay===`on`,J.webgl,e)?.frame({at:e,cpu:t,path:je?`camera`:J.cameraFallback?`fallback`:`typed`})}let Pe=window.__textweaving===void 0;if(window.__textweaving=Oe,J.logsDraw&&(ct(Ee.length===0),Ne&&Ue(Oe)),Ag(o,J),P_(J)){let e=c_(J);e.gpu&&d_(J,e)}return J.stretchGeneration+=1,ev(J),Pe&&Zm(m),Oe}function Rg(e){let t=e??document.querySelector(`canvas`);if(t)return Th.get(t)?.webgl}function zg(e){let t=e??document.querySelector(`canvas`);return t?Th.get(t)?.snapshot?.strokeOverlapNote??null:null}function Bg(e){let t=e??document.querySelector(`canvas`);return t?Th.get(t)?.snapshot?.strokeSourceNote??null:null}function Vg(e){let t=e??document.querySelector(`canvas`);return t?Th.get(t)?.snapshot?.strokeSourceDataChars??null:null}function Hg(e){let t=e??(typeof document>`u`?null:document.querySelector(`canvas`));if(t)return Th.get(t)?.snapshot?.lineSource}function Ug(e){let t=e??(typeof document>`u`?null:document.querySelector(`canvas`));if(t)return Th.get(t)?.lineSvgRead}function Wg(e){let t=e??(typeof document>`u`?null:document.querySelector(`canvas`));return t?Th.get(t)?.snapshot?.lineSourceNote??null:null}function Gg(e){let t=e??document.querySelector(`canvas`);return t?Th.get(t)?.snapshot?.stitchLayoutNote??null:null}var Kg=`textweaving:programs-redrawn`;async function qg(e){let t=e??document.querySelector(`canvas`);if(!t||!Je())return;let n=xh.get(t),r=n?.();for(;Je();){for(;r;){if(await r,!Je())return;r=n?.()}let e=Tg.get(t);if(e?.pending){await e.promise;continue}let i=Th.get(t)?.renderer;if(await i?.whenProgramsSettled?.(),!Je()||(r=n?.(),!r&&Tg.get(t)===e&&Th.get(t)?.renderer===i))return}}var Jg=()=>{let e=document.querySelector(`canvas`);return e?Th.get(e)?.renderer:void 0};typeof window<`u`&&typeof document<`u`&&(window.__textweavingProbe={whenProgramsSettled:()=>qg(),warmPending:()=>Jg()?.warmPending?.()===!0,warmState:()=>({started:Jm,pending:Jm>Ym.length,outcomes:[...Ym]}),stitchCacheKeys:()=>qm.keys(),firstImageAt:()=>{let e=Jg()?.firstImageAt?.();return typeof e==`number`?e:null},setPassProbe:e=>{let t=Jg();return t?.setPassProbe?(t.setPassProbe(e),!0):!1}});function Yg(e){let t=e??document.querySelector(`canvas`);return t?Th.get(t)?.renderer?.hairNote?.()??null:null}function Xg(e){let t=e??document.querySelector(`canvas`);return t?Th.get(t)?.renderer?.hairLayerNote?.()??null:null}function Zg(e){let t=e??document.querySelector(`canvas`);return t?Th.get(t)?.renderer?.materialNote?.()??null:null}function Qg(e,t){let n=t??document.querySelector(`canvas`);if(!n)return;let r=Th.get(n);r?.snapshot&&(r.snapshot.playing=e)}var $g=Float64Array.from({length:9},(e,t)=>2*(t/8)**2),e_=Float64Array.from([...$g,5/2,3]);function t_(e){let t=e.model===`wire`?$g:e_;if(!Gh(e))return t;let n=Ih(e.phiRef);return!(n>0&&n<t[t.length-1])||t.some(e=>Math.abs(e-n)<=1e-9)?t:Float64Array.from([...t,n].sort((e,t)=>e-t))}function n_(e){return e.mesh===!0&&Og(e)?.drawStretch!==void 0&&e.snapshot!==void 0&&e.resolved.threadShow!==`off`}var r_=64,i_=0;function a_(e){if(e.stack!==void 0)return!1;let t=o_(e.resolved);return t!==void 0&&Og(e)?.stretchGpuUsable?.(t)===!0}function o_(e){let t=e.model;return t===`wire`||t===`bezier`||t===`catenary`||t===`arch`?t:void 0}function s_(e){return Number.isFinite(e.p)&&e.p>0?e.p:1}function c_(e){let t=e.stack,n=[...cg(e.resolved),t?.candidates??null,t?.press??null,a_(e)],r=e.stretchJob;if(r&&lg(r.key,n)&&Object.is(r.offsetX,e.offsetX)&&Object.is(r.offsetY,e.offsetY)&&lh(r.stitches,e.localStitches))return r.stitches=e.localStitches,r;r?.controller.abort();let i={stitches:e.localStitches,key:n,offsetX:e.offsetX,offsetY:e.offsetY,steps:(function*(){})(),controller:new AbortController};if(n[n.length-1]===!0)for(i.steps=f_(i,e.resolved);!i.steps.next().done;);else i.steps=p_(i,e.resolved,t);return e.stretchJob=i,i}var l_=8;function u_(e,t){let n=e.stitches,r=n.length,i=Yh(t),a=Fh(t.align,1),{alignScale:o}=zh(t),s=t.model===`wire`,c=Fh(t.twist,Ce),l=new Float32Array(r*l_);for(let u=0;u<r;u+=1){let r=n[u],d=Xh(Math.hypot(r.b.x-r.a.x,r.b.y-r.a.y),t,i),f=u*l_;l[f]=r.a.x+e.offsetX,l[f+1]=r.a.y+e.offsetY,l[f+2]=r.b.x-r.a.x,l[f+3]=r.b.y-r.a.y,l[f+4]=s?se(r,{align:a,alignScale:o}):c*jm(r),l[f+5]=s&&ne(r)?1:0,l[f+6]=d,l[f+7]=P(r,d)}return l}function d_(e,t){let n=Og(e);t.gpu&&t.inputsSent!==n&&n?.stretchInputs?.(t.gpu.inputs,u_(t,e.resolved),t.stitches.length)===!0&&(t.inputsSent=n)}function*f_(e,t){let n=e.stitches,r=n.length,i=Gm(t),a=t_(t),o=new Float64Array(r*i*3);for(let t=0;t<r;t+=1){let{a:r,b:a}=n[t];o[t*i*3]=r.x+e.offsetX,o[t*i*3+1]=r.y+e.offsetY,o[(t*i+i-1)*3]=a.x+e.offsetX,o[(t*i+i-1)*3+1]=a.y+e.offsetY}let s={count:r,start:Uint32Array.from({length:r+1},(e,t)=>t*i),center:o,shadow:new Float64Array,normal:new Float64Array,lightSide:new Float64Array,offsetX:e.offsetX,offsetY:e.offsetY},c=2*Math.PI,l=zh(t),u=o_(t)??`wire`,d={model:u,inputs:e,count:r,wire:{model:u,phiMax:Fh(t.phiMax,ve),p:u===`arch`?s_(t):t.p,...u===`arch`?{archTable:Float32Array.from(k(s_(t)))}:{},eRef:Ih(t.phiRef),twist:Fh(t.twist,Ce),alpha:(t.gravityAlpha%c+c)%c,beta:Math.min(Math.PI/2,Math.max(0,t.gravityBeta)),smax:l.smax,lref:l.lref,ratio:Gh(t),unit:Kh(t),points:i},light:{x:t.light.dir.x,y:t.light.dir.y,tanElevation:Math.tan(t.elevation)},knots:!0};e.gpu=d;let f=Array.from(a,()=>s);e.grid=a,e.levels={levels:f,stretches:a,gpu:{...d,knots:!1}},e.table={levels:f,stretches:a,gpu:d}}function*p_(e,t,n){let i=e.stitches,a=i.length,o=t_(t),s=o.length,c=Gm(t),{reserve:l,...u}=r(t.model),d=Array.from(o,()=>({count:a,start:Uint32Array.from({length:a+1},(e,t)=>t*c),center:new Float64Array(a*c*3),shadow:new Float64Array(a*c*2),normal:new Float64Array(a*c*2),lightSide:new Float64Array(a*c),offsetX:e.offsetX,offsetY:e.offsetY})),f=Math.min(r_,Math.max(1,a)),p={count:f,start:Uint32Array.from({length:f+1},(e,t)=>t*c),center:new Float64Array(f*c*3),shadow:new Float64Array(f*c*2),normal:new Float64Array(f*c*2),lightSide:new Float64Array(f*c)};for(let n=0;n<s;n+=1){let r={...t,stretch:o[n]},s=d[n];for(let t=0;t<a;t+=f){let n=Math.min(f,a-t),o={...p,count:n,start:p.start.subarray(0,n+1)};tg(o,i.slice(t,t+n),r,u),i_+=n,sg(o,e.offsetX,e.offsetY),s.center.set(o.center.subarray(0,n*c*3),t*c*3),s.shadow.set(o.shadow.subarray(0,n*c*2),t*c*2),s.normal.set(o.normal.subarray(0,n*c*2),t*c*2),s.lightSide.set(o.lightSide.subarray(0,n*c),t*c),yield}}let m=n?yield*h_(e,t,n,d):void 0;m||(e.grid=o,e.tops=yield*m_(d,a),e.levels={levels:d,stretches:o},yield);let h=yield*S_(e,t,d,o);if(m){for(let e=0;e<s;e+=1)yield*v_(d[e],t,m,()=>[e,e,0]);if(h){let e=h.items.length;for(let n=0;n<e;n+=1)yield*v_(h.items[n],t,m,t=>__(o,h.knots[t*e+n]))}e.grid=o,e.tops=yield*m_(d,a),e.levels={levels:d,stretches:o},yield}if(h){let t=h.items.length,n=new Float64Array(t*a);for(let e=0;e<t;e+=1){let t=h.items[e];for(let r=0;r<a;r+=1){let i=0;for(let e=t.start[r];e<t.start[r+1];e+=1)t.center[e*3+2]>i&&(i=t.center[e*3+2]);n[e*a+r]=i,(r+1)%r_===0&&(yield)}yield}e.layerTops=n}e.table=h?{levels:d,stretches:o,layers:h}:e.levels,m?.fix&&e.table&&(e.table.stackLift=m.fix)}function*m_(e,t){let n=new Float64Array(e.length*t);for(let r=0;r<e.length;r+=1){let i=e[r];for(let e=0;e<t;e+=1){let a=0;for(let t=i.start[e];t<i.start[e+1];t+=1)i.center[t*3+2]>a&&(a=i.center[t*3+2]);n[r*t+e]=a,(e+1)%r_===0&&(yield)}}return n}function*h_(e,t,n,r){let i=[];for(let a of r){let r=a.start[a.count],o=Float64Array.from(a.center.subarray(0,r*3));for(let t=0;t<r;t+=1)o[t*3]-=e.offsetX,o[t*3+1]-=e.offsetY;let s={...a,center:o},c,l=!1,u=e.controller.signal;for(Td(ag(s,t,n),u).then(e=>{c=e},e=>{qs(e)||console.error(e),l=!0}),yield;c===void 0&&!l;)yield`wait`;let d=c;i.push(d&&d.ok&&d.s.length>=r&&d.lift.length>=r?{s:d.s,lift:d.lift}:void 0)}return i.fix=yield*g_(e,t,n,r,i),i}function*g_(e,t,n,r,i){let a=r.length;if(a<2)return;let o=Math.floor(a/2),s=r[o],c=s.start[s.count],l=Float64Array.from(s.center.subarray(0,c*3));for(let t=0;t<c;t+=1)l[t*3]-=e.offsetX,l[t*3+1]-=e.offsetY;let u=rl(ag({...s,center:l},t,n));yield;let d=i[o],f=new Int32Array(c).fill(-1);for(let e=0;e<c;e+=1){let t=-1/0;for(let n=u.nbrStart[e];n<u.nbrStart[e+1];n+=1){let r=u.nbr[n],i=l[r*3+2]*(d?d.s[r]:1)+(d?d.lift[r]:0);i>t&&(t=i,f[e]=u.stitchOf[r])}}yield;let p=new Int32Array(c).fill(-1),m=new Int32Array(c).fill(-1),h=new Float32Array(c);for(let e=0;e<s.count;e+=1){let t=s.start[e],n=s.start[e+1],r=new Int32Array(n-t).fill(-1),i=-1;for(let e=t;e<n;e+=1)f[e]>=0&&(i=e),r[e-t]=i;i=-1;for(let e=n-1;e>=t;--e){f[e]>=0&&(i=e);let n=r[e-t],a=i;n>=0&&a>=0?(p[e]=f[n],m[e]=f[a],h[e]=a>n?(e-n)/(a-n):0):(n>=0||a>=0)&&(p[e]=m[e]=f[n>=0?n:a])}(e+1)%r_===0&&(yield)}let g=new Float32Array(c*a);for(let e=0;e<a;e+=1){let t=i[e];if(t)for(let n=0;n<c;n+=1)g[n*a+e]=t.lift[n]}let _=Math.tan(t.elevation),v=t.light.dir,y=_!==0&&Number.isFinite(_)?[-v.x/_,-v.y/_]:[0,0],b=new Float64Array(s.count);for(let e=0;e<s.count;e+=1){let t=0;for(let n=s.start[e];n<s.start[e+1];n+=1){let e=1/0,r=-1/0;for(let t=0;t<a;t+=1){let i=g[n*a+t];i<e&&(e=i),i>r&&(r=i)}p[n]>=0&&r-e>t&&(t=r-e)}b[e]=t}return{depL:p,depR:m,weight:h,lift:g,grid:Float64Array.from(t_(t)),shadowShift:y,range:b}}function __(e,t){let n=e.length,r=Math.min(e[n-1],Math.max(e[0],Number.isFinite(t)?t:e[0])),i=0;for(let t=1;t<n-1;t+=1)r>=e[t]&&(i=t);let a=Math.min(n-1,i+1),o=e[a]-e[i];return[i,a,o>0?Math.min(1,Math.max(0,(r-e[i])/o)):0]}function*v_(e,t,n,r){let i=Math.tan(t.elevation),a=t.light.dir;for(let t=0;t<e.count;t+=1){let[o,s,c]=r(t),l=n[o],u=n[s];for(let n=e.start[t];n<e.start[t+1];n+=1){let t=l?l.s[n]:1,r=l?l.lift[n]:0,o=t+((u?u.s[n]:1)-t)*c,s=r+((u?u.lift[n]:0)-r)*c;(o!==1||s!==0)&&(e.center[n*3+2]=e.center[n*3+2]*o+s,ig(e,n,a,i))}(t+1)%r_===0&&(yield)}}var y_=32,b_=.1;function x_(e,t){return e<=0?t/4:(e+t)/2}function*S_(e,t,n,i){let a=e.stitches,o=a.length,s=i.length;if(o===0||s<2||s>y_||Hh(t)||n.some(e=>e.count!==o))return;let c=Gm(t);if(n.some(e=>e.start[o]!==o*c))return;let l,{reserve:u,...d}=r(t.model),f=(n,r)=>{let i=n.length;if(i===0)return[];(!l||l.count<i)&&(l={count:i,start:Uint32Array.from({length:i+1},(e,t)=>t*c),center:new Float64Array(i*c*3),shadow:new Float64Array(i*c*2),normal:new Float64Array(i*c*2),lightSide:new Float64Array(i*c)});let o={...l,count:i,start:l.start.subarray(0,i+1)};if(tg(o,n.map(e=>a[e]),t,d,r),i_+=i,o.start[i]!==i*c)throw Error(`stretchLayersSteps: 線の点の数が threadPoints でない`);return sg(o,e.offsetX,e.offsetY),n.map((e,t)=>({e:r[t],center:o.center.slice(t*c*3,(t+1)*c*3),shadow:o.shadow.slice(t*c*2,(t+1)*c*2),normal:o.normal.slice(t*c*2,(t+1)*c*2),lightSide:o.lightSide.slice(t*c,(t+1)*c)}))},p=(e,t)=>{let r=n[e],a=t*c;return{e:i[e],center:r.center.slice(a*3,(a+c)*3),shadow:r.shadow.slice(a*2,(a+c)*2),normal:r.normal.slice(a*2,(a+c)*2),lightSide:r.lightSide.slice(a,a+c)}},m=(e,t,n)=>{let r=0;for(let i=0;i<e.center.length;i+=1){let a=Math.abs((e.center[i]+t.center[i])/2-n.center[i]);a<=r||(r=Number.isFinite(a)?a:1/0)}return r},h=[],g=[];for(let e=0;e<o;e+=1){h.push(Array.from({length:s},(t,n)=>p(n,e)));for(let t=0;t+1<s;t+=1)g.push({line:e,left:h[e][t],right:h[e][t+1]});(e+1)%r_===0&&(yield)}for(;g.length>0;){let e=new Map;for(let t=0;t<g.length;t+=r_){let n=g.slice(t,t+r_),r=f(n.map(e=>e.line),n.map(e=>x_(e.left.e,e.right.e)));n.forEach((t,n)=>{let i=m(t.left,t.right,r[n]);if(!(i>b_))return;let a=e.get(t.line)??[];a.push({q:t,mid:r[n],error:i}),e.set(t.line,a)}),yield}let t=[],n=0;for(let[r,i]of e){let e=h[r];i.sort((e,t)=>t.error-e.error);for(let{q:n,mid:a}of i){if(e.length>=y_)break;e.splice(e.indexOf(n.left)+1,0,a),t.push({line:r,left:n.left,right:a},{line:r,left:a,right:n.right})}n+=1,n%r_===0&&(yield)}g=t}let _=s;for(let e of h)e.length>_&&(_=e.length);let v=_,y=new Float32Array(o*v),b=[];for(let t=0;t<v;t+=1){let r={count:o,start:n[0].start.slice(),center:new Float64Array(o*c*3),shadow:new Float64Array(o*c*2),normal:new Float64Array(o*c*2),lightSide:new Float64Array(o*c),offsetX:e.offsetX,offsetY:e.offsetY};for(let e=0;e<o;e+=1){let n=h[e],i=n[Math.min(t,n.length-1)],a=e*c;r.center.set(i.center,a*3),r.shadow.set(i.shadow,a*2),r.normal.set(i.normal,a*2),r.lightSide.set(i.lightSide,a),y[e*v+t]=i.e,(e+1)%r_===0&&(yield)}b.push(r),yield}return{items:b,knots:y}}var C_=4,w_;function T_(e,t,n){let i=e.stretchJob,a=e.localStitches,o=a.length;if(!i||i.stitches!==a||o===0||n===i.levels&&i.table!==i.levels)return;if(n.gpu)return Og(e)?.stretchTop?.(n,t,Fh(e.resolved.stretch,3));let s=n.layers;if(s&&n===i.table&&i.layerTops)return E_(s,i.layerTops,o,t,Fh(e.resolved.stretch,3),n.stackLift);let c=i.grid,l=i.tops;if(!c||!l||l.length!==c.length*o)return;let u=c.length,d=Fh(e.resolved.stretch,3),f=Math.min(C_,o),p=new Int32Array(f).fill(-1),m=new Float64Array(f).fill(-1/0);for(let e=0;e<o;e+=1){let n=t!==void 0&&t.length===o?t[e]:d,r=Math.min(c[u-1],Math.max(c[0],Number.isFinite(n)?n:c[0])),i=0;for(let e=1;e<u-1;e+=1)r>=c[e]&&(i=e);let a=c[i+1]-c[i],s=a>0?Math.min(1,Math.max(0,(r-c[i])/a)):0,h=l[i*o+e],g=h+(l[(i+1)*o+e]-h)*s;if(!(g>m[f-1]))continue;let _=f-1;for(;_>0&&g>m[_-1];)m[_]=m[_-1],p[_]=p[_-1],--_;m[_]=g,p[_]=e}let h=Gm(e.resolved);w_&&w_.start[1]===h||(w_={count:1,start:Uint32Array.from([0,h]),center:new Float64Array(h*3),shadow:new Float64Array(h*2),normal:new Float64Array(h*2),lightSide:new Float64Array(h)});let g=w_,{reserve:_,...v}=r(e.resolved.model),y=0;for(let n of p){if(n<0)continue;let r=t!==void 0&&t.length===o?t[n]:d;tg(g,[a[n]],e.resolved,v,[r]);for(let e=0;e<h;e+=1)g.center[e*3+2]>y&&(y=g.center[e*3+2])}return y}function E_(e,t,n,r,i,a){let o=e.items.length,s=e.knots,c=r!==void 0&&r.length===n,l=a&&c?(e,t)=>D_(a,r,e,r[t]):void 0,u=Math.min(C_,n),d=new Int32Array(u).fill(-1),f=new Float64Array(u).fill(-1/0),p=new Int32Array(u),m=new Float64Array(u);for(let e=0;e<n;e+=1){let c=r!==void 0&&r.length===n?r[e]:i,h=e*o,g=Math.min(s[h+o-1],Math.max(s[h],Number.isFinite(c)?c:s[h])),_=0;for(let e=1;e<o-1;e+=1)g>=s[h+e]&&s[h+e+1]>s[h+e]&&(_=e);let v=s[h+_],y=s[h+_+1],b=v<=0,x=b?Math.sqrt(Math.max(g,0)):g-v,S=b?Math.sqrt(Math.max(y,0)):y-v,C=S>0?Math.min(1,Math.max(0,x/S)):0,w=t[_*n+e],T=w+(t[(_+1)*n+e]-w)*C+(l&&a?.range?a.range[e]:0);if(!(T>f[u-1]))continue;let E=u-1;for(;E>0&&T>f[E-1];)f[E]=f[E-1],d[E]=d[E-1],p[E]=p[E-1],m[E]=m[E-1],--E;f[E]=T,d[E]=e,p[E]=_,m[E]=C}let h=0;for(let t=0;t<u;t+=1){let n=d[t];if(n<0)continue;let r=e.items[p[t]],i=e.items[p[t]+1],a=m[t];for(let e=r.start[n];e<r.start[n+1];e+=1){let t=r.center[e*3+2]+(i.center[e*3+2]-r.center[e*3+2])*a+(l?l(e,n):0);t>h&&(h=t)}}return h}function D_(e,t,n,r){let i=e.grid.length,a=t=>{let[r,a,o]=__(e.grid,t),s=e.lift[n*i+r];return s+(e.lift[n*i+a]-s)*o},o=e.depL[n];if(o<0)return 0;let s=a(r),c=a(t[o])-s,l=e.depR[n];return c+((l<0?c:a(t[l])-s)-c)*e.weight[n]}function O_(e){let t=e.resolved,n=Yh(t),r=[n,t.k,t.heightMode,t.heightMax,t.stitchLayout],i=e.flowL0;if(i&&lh(i.stitches,e.localStitches)&&lg(i.key,r))return i.l0;let a=Float64Array.from(e.localStitches,e=>P(e,Xh(Math.hypot(e.b.x-e.a.x,e.b.y-e.a.y),t,n)));return e.flowL0={stitches:e.localStitches,key:r,l0:a},a}function k_(e,t,n,r,i){if(t.count!==e.localStitches.length)return t;let a=j_(e,n,r,i);return a?{...t,flow:a}:t}function A_(e,t,n,r,i,a){let o=e.resolved,s=[r,i,a,o.stretchGroup,o.stretch,o.stretchMode,Kh(o),o.material,o.fuzzAmount],c=e.cameraFlow;if(c&&c.key===n&&c.source===t&&lg(c.inputs,s))return c.items;let l=k_(e,t,r,i,a);return e.cameraFlow={key:n,source:t,inputs:s,items:l},l}function j_(e,t,n,r){let i=e.resolved;if(!(Number.isFinite(i.fuzzAmount)&&i.fuzzAmount>0)&&l(i.material)?.traits?.flow!==!0)return;let a=e.localStitches.length;return{stretches:t!==void 0&&t.length===a?t:new Float64Array(a).fill(Fh(i.stretch,3)),l0:O_(e),mode:Gh(i)?`ratio`:`absolute`,unit:Kh(i),order:n,starts:r,group:i.stretchGroup}}function M_(e){return e.stretches?Array.from(e.stretches):e.localStitches.map(()=>e.resolved.stretch)}function N_(e){let t=e.resolved.fuzzAmount;return e.snapshot?.stitchLayout===`line`&&!(Number.isFinite(t)&&t>0)}function P_(e){let t=e.renderer;if(!n_(e)||Hh(e.resolved)||t?.prepareStretch===void 0)return!1;let n=t.stretchStyleUsable;return n===void 0||n(gh(e,L(e.resolved)))}function F_(e){if(!P_(e))return!1;let t=c_(e);return t.table!==void 0&&e.renderer?.stretchReady?.(t.table,gh(e,L(e.resolved)))===!0}function I_(e,t,n){let r=e.renderer;if(!P_(e)||!r?.prepareStretch)return`refused`;let i=c_(e),a=gh(e,L(e.resolved)),o=N_(e);if(d_(e,i),i.gpu&&i.table)return L_(i,i.table,r,r.prepareStretch,a,t,n);for(;!i.table&&t();){if(o&&i.levels&&r.stretchReady?.(i.levels,a)!==!0){if(r.prepareStretch(i.levels,a,t,!1,n)===`refused`)return`refused`;continue}let e=i.steps.next();if(e.done&&!i.table)return`refused`;if(e.value===`wait`)break}return i.table?L_(i,i.table,r,r.prepareStretch,a,t,n):`pending`}function L_(e,t,n,r,i,a,o){let s=e.tableAt!==void 0&&n.stretchReady?.(t,i)===!0,c=r(t,i,a,!1,o);return c===`ready`&&!s&&(e.tableAt=performance.now()),c}var R_=!1,z_=!1;function B_(){if(z_||typeof window>`u`||typeof window.addEventListener!=`function`)return;z_=!0;let e=()=>{R_=!0};for(let t of[`pointerdown`,`keydown`,`input`])window.addEventListener(t,e,{capture:!0,passive:!0})}var V_=!1;function H_(e){V_=e}function U_(){return V_||Cg>0}function W_(){return U_()||Z_()}var G_=180,K_=`body > details`,q_=0;function J_(){--q_,q_>0&&requestAnimationFrame(J_)}function Y_(e){e.target instanceof Element&&e.target.closest(K_)&&(q_===0&&requestAnimationFrame(J_),q_=G_)}if(typeof window<`u`&&typeof window.addEventListener==`function`)for(let e of[`pointermove`,`pointerdown`])window.addEventListener(e,Y_,{capture:!0,passive:!0});function X_(){let e=globalThis.document?.querySelector(K_);if(!e)return!1;try{if(e.querySelector(`select:open`))return!0}catch{}return q_>0&&e.matches(`:hover`)}function Z_(){let e=globalThis.navigator?.scheduling;return typeof e?.isInputPending==`function`&&e.isInputPending()===!0}var Q_=12,$_=4;function ev(e,t){P_(e)&&(e.stretchIdle??=Am({requestIdle(e){B_();let t=()=>{let n=n=>{Ke(t)||e(n)};typeof globalThis.requestIdleCallback==`function`?globalThis.requestIdleCallback(n,{timeout:200}):setTimeout(n,16)};t()},generation:()=>e.stretchGeneration,inputSeen:()=>R_,clearInputSeen(){R_=!1},inputPending:Z_,advance(t,n,r){let i=performance.now(),a=i_,o=n&&!n.didTimeout?Q_:$_,s=()=>{if(t()||i_-a+r_>512)return!1;let e=performance.now()-i;return e>=o?!1:!n||n.didTimeout||n.timeRemaining()>1||e===0};try{return I_(e,s,r)}catch(e){return console.error(e),`refused`}},settle(t){let n=e.stretchWaiters;e.stretchWaiters=void 0;for(let r of n??[])r(t===`ready`&&F_(e))}})).schedule(t)}var tv=new WeakMap,nv=new WeakMap,rv=new WeakMap,iv=new WeakMap,av=new WeakMap,ov=new WeakMap;function sv(e){let t=(iv.get(e)?.press??0)+1,n=performance.now(),r=Th.get(e),i=r?.snapshot?.playing===!0,a=r?.stretchIdle?.pending()===!0,o=r!==void 0&&F_(r),s=o?r.stretchJob:void 0;av.delete(e),ov.delete(e),s?.table&&av.set(e,s.table);let c={press:t,pressAt:n,programsAt:null,playbackAt:null,firstVisibleAt:null,tableAt:s?.tableAt??null,path:null,playingAtPress:i,tableReadyAtPress:o,preparationAtPress:a,planAt:null,ticks:0,longestTickMs:0,waits:{drawing:0,programs:0,targets:0,other:0}};return iv.set(e,c),c}function cv(e,t=performance.now()){let n=iv.get(e);n&&n.playbackAt===null&&(n.programsAt=t,n.playbackAt=performance.now())}function lv(e){if(!e)return;rv.delete(e);let t=Th.get(e);t&&(t.sewFrame=void 0)}function uv(e,t){if(!Je())return!1;let n=Th.get(e),r=n&&Og(n),i=iv.get(e),a=!0;if(n&&r&&n.resolved.threadShow!==`off`){let o=gh(n,L(n.resolved)),s=av.get(e),c=!1;s&&i?.path!==`cpu`&&tv.get(e)!==`cpu`&&(c=r.sewTableReady?.(s,o,t)===`pending`);let l=r.sewProgramsReady?.(n.typedItems,o)??!0;l||t?.(`programs`),a=l&&!c}return a}function dv(e){let t=Th.get(e),n=t?.snapshot;if(!t||!n)return;let{stitchOrder:r,stitchSectionStarts:i}=n,a=O_(t);return{order:r,starts:i,base:a,rates:Gh(t.resolved)?a:Zh(t.localStitches,t.resolved),gaps:mf(t.localStitches,r,i)}}function fv(e,t){let n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0};for(let r=0;r<e.length;r+=1){if(!(t.visible[r]>0))continue;let{a:i,b:a}=e[r],o=Math.min(1,t.visible[r]/t.length[r]),s=i.x+(a.x-i.x)*o,c=i.y+(a.y-i.y)*o;n.minX=Math.min(n.minX,i.x,s),n.minY=Math.min(n.minY,i.y,c),n.maxX=Math.max(n.maxX,i.x,s),n.maxY=Math.max(n.maxY,i.y,c)}return n}function pv(e,t){let{stitchOrder:n,stitchSectionStarts:r}=t,i=new Float32Array(e.localStitches.length*4);for(let t=0;t+1<r.length;t+=1){let a=r[t],o=r[t+1];if(a>=o)continue;let{a:s,b:c}=e.localStitches[n[a]];for(let e=a;e<o;e+=1)i.set([s.x,s.y,c.x,c.y],n[e]*4)}return i}function mv(e,t,n,r){if(!Number.isFinite(n))return!1;let i=dv(e);if(!i)return!1;let a=t.width/(t.fuzz?.amount??0);if(!(a>0&&Number.isFinite(a)))return!1;let o=0;for(let e=0;e<i.base.length;e+=1)if(o+=Math.ceil((i.base[e]+i.rates[e]*r)/a)+1,o>=n)return!0;return!1}function hv(e,t,n=!e.done,r=!0,i){let a=Th.get(t),o=a?.snapshot;if(!a||!o||e.visible.length!==a.localStitches.length)return;let s=Og(a),c=Pg?.canvas===t?Pg.meter:void 0,l=c?performance.now():0,{visible:u,stretch:d,done:f}=e,p=f?{...a.resolved,stretch:d[0]??0}:a.resolved,m=r=>{a.stretchFrameSeq+=1,a.itemsCache=void 0,a.stretches=f?void 0:d,a.resolved=p,a.sewFrame=e,o.playing=n,rv.set(t,{visible:u,stretch:d,done:f,material:e.material,path:r})};if(!s){m(`cpu`);return}if(!r&&u.some(e=>e>0))return`pending`;let h=iv.get(t),g=gh(a,L(a.resolved)),_=av.get(t);if(h&&h.path===null){let e=o.params.stretch,n=tv.get(t),r=n!==`cpu`&&_!==void 0&&s.sewTableReady?.(_,g,i);if(r===`pending`)return`pending`;let c=r?s.sewHairLimit?.(g)??1/0:1/0;h.path=Df({...n?{forced:n}:{},tableReady:r===!0,model:a.resolved.model,start:e,hairLimited:mv(t,g,c,Math.max(0,Math.min(e,3)))})}let v=!f&&P_(a)?fv(o.stitches,e):void 0,y=v&&_&&a.stretchJob?.table===_&&(_.gpu||_.layers)?T_(a,d,_):void 0,b=`cpu`;if(v&&_&&h?.path===`table`){let n=ov.get(t);!n&&(g.fuzz?.amount??0)>0&&(n=pv(a,o),ov.set(t,n));let c=d.reduce((e,t)=>e+t,0)/Math.max(1,d.length),l=s.drawSewStretch?.(_,{e:c,sew:{frame:e,cameraBox:v,...n?{needles:n}:{}},...y===void 0?{}:{zLimit:y}},g,r,i);if(l===`pending`)return l;if(l===`drawn`){b=`table`;let{localStitches:t,resolved:n,stack:r,offsetX:i,offsetY:s}=a;o.peek=()=>{let o=(a.levelStage??=_g()).buildCached(t,n,e.stretch,r);return sg(o,i,s),yg(Ef(o,e))}}}if(b===`cpu`){let n=a.itemsStage.buildCached(a.localStitches,p,e.stretch,a.stack);a.itemsCache=void 0,sg(n,a.offsetX,a.offsetY);let r=Ef(n,e),c=ov.get(t);c||(c=pv(a,o),ov.set(t,c));let l=new Float32Array(r.count*4),d=new Float64Array(r.count);r.sourceLines.forEach((e,t)=>{l.set(c.subarray(e*4,e*4+4),t*4),d[t]=u[e]}),r.sew={visible:d,needles:l,...v?{cameraBox:v}:{},...v&&_?{cameraTable:_}:{},...y===void 0?{}:{cameraZLimit:y}};let m=s.drawTyped(wh(r,p.threadShow),g,void 0,i);if(m===!1&&!a.resuming)return`pending`;o.peek=()=>yg(r),f&&(o.items=o.peek(),m===!0&&a.logsDraw&&Ue(o))}if(m(b),Ag(t,a),c){let e=performance.now();c.frame({at:e,cpu:e-l,path:`typed`})}if(h&&h.playbackAt!==null&&h.firstVisibleAt===null){for(let e=0;e<u.length;e+=1)if(u[e]>0){h.firstVisibleAt=performance.now();break}}o.animFrames+=1,o.typedAllocations=a.itemsStage.allocations}function gv(e,t,n,r){let i=n??document.querySelector(`canvas`);if(!i)return;let a=Th.get(i);if(!a?.snapshot)return;a.stretchFrameSeq+=1,a.resolved={...a.resolved,stretch:Fh(e,3)},a.stretches=!t&&r!==void 0&&r.length===a.localStitches.length?Float64Array.from(r,e=>Fh(e,3)):void 0,a.itemsCache=void 0,a.sewFrame=void 0;let o=a.snapshot,s=Og(a);if(!s)return o.playing=!t,o;let c=gh(a,L(a.resolved)),l=!1,u,d=a.resolved.model===`wire`&&(a.stretches?a.stretches.some(e=>e>2):a.resolved.stretch>2);if(!t&&!d&&n_(a)&&P_(a)){let e=c_(a);if(e.table&&s.stretchReady?.(e.table,c)===!0)u=e.table;else if(N_(a)&&!e.gpu&&!a.stack){for(;!e.levels&&!e.steps.next().done;);e.levels&&s.prepareStretch?.(e.levels,c,()=>!0,!0)===`ready`&&(u=e.levels)}(u===void 0||u!==e.table)&&ev(a,{urgent:!0})}if(tv.get(i)===`cpu`&&(u=void 0),u){let e=Pg?.canvas===i?Pg.meter:void 0,t=e?performance.now():0,n=a.stretches?Float32Array.from(a.stretches):void 0,r=j_(a,a.stretches,o.stitchOrder,o.stitchSectionStarts),d=T_(a,a.stretches,u);if(l=s.drawStretch?.(u,{e:a.resolved.stretch,lines:n,...r?{flow:r}:{},...d===void 0?{}:{zLimit:d}},c)===!0,l&&e){let n=performance.now();e.frame({at:n,cpu:n-t,path:`typed`})}}if(l){let e=a.resolved,t=a.stretches,n=a.localStitches,r=a.stack,i=a.offsetX,s=a.offsetY;o.peek=()=>{let o=(a.levelStage??=_g()).buildCached(n,e,t,r);return sg(o,i,s),yg(o)}}else{let e=a.stretchFrameSeq,n=()=>{if(Og(a)!==s)return;let r=Pg?.canvas===i?Pg.meter:void 0,c=r?performance.now():0;a.typedItems=a.itemsStage.buildCached(a.localStitches,a.resolved,a.stretches,a.stack,()=>{a.stretchFrameSeq===e&&Th.get(i)===a&&a.snapshot===o&&n()}),sg(a.typedItems,a.offsetX,a.offsetY);let l=k_(a,a.typedItems,a.stretches,o.stitchOrder,o.stitchSectionStarts),u=s.drawTyped(wh(l,a.resolved.threadShow),gh(a,L(a.resolved)));if(r){let e=performance.now();r.frame({at:e,cpu:e-c,path:`typed`})}let d=a.localStitches,f=a.resolved,p=a.stretches,m=a.stack,h=a.offsetX,g=a.offsetY;o.peek=()=>{let e=(a.levelStage??=_g()).buildCached(d,f,p,m);return sg(e,h,g),yg(e)},t&&(o.items=yg(a.typedItems),u===!0&&a.logsDraw&&Ue(o))};n()}return nv.set(i,l?`table`:`cpu`),Ag(i,a),o.animFrames+=1,o.playing=!t,o.typedAllocations=a.itemsStage.allocations,o}var _v=3e3;function vv(e,{from:t,to:n,duration:r}){if(e<0)return t;if(r<=0||e>=r)return n;if(t===n)return t;let i=e/r,a=i*i*(3-2*i);return t+(n-t)*a}function yv(e){let t=null,n=()=>{let t=e.duration?.();return typeof t==`number`&&Number.isFinite(t)&&t>0?t:_v},r=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},i=n=>{let r=t;if(!r)return;r.startedAt===null&&(r.startedAt=n);let a=n-r.startedAt,o=a>=r.duration,s=vv(a,{from:r.from,to:r.to,duration:r.duration}),c=o?void 0:r.lines?.map(e=>vv(a,{from:e,to:r.to,duration:r.duration}));e.draw(s,o,c),o?(t=null,e.finish(r.to)):r.frame=requestAnimationFrame(i)};return{play(r){if(t?.to===r)return;let a=e.start?.()??e.value(),o=e.drawnStretches?.()?.slice();if(!t&&(o?o.every(e=>e===r):a===r))return;let s=t;s?.frame!==null&&s?.frame!==void 0&&cancelAnimationFrame(s.frame),t={from:a,lines:o,to:r,duration:n(),startedAt:null,frame:null},e.playing(!0),e.reducedMotion()?(e.draw(r,!0),t=null,e.finish(r)):t.frame=requestAnimationFrame(i)},stop:r}}var bv=4,xv=2**-53;function Sv(e,t,n,r,i,a){let o=e.length;if(o===0)return;let s=(n,r)=>{let i=t[n];return i>0?Math.min(1,Math.max(0,(r-e[n])/i)):+(r>=e[n])},c=new Float64Array(o);for(let t=1;t<o;t+=1)c[t]=Math.min(e[t],c[t-1]+i);let l=1;for(;l<o;)l*=2;let u=null,d=(t,n)=>{if(t<0)return-1;if(!u){u=new Float64Array(2*l).fill(1/0);for(let t=0;t<o;t+=1)u[l+t]=e[t]-t*i;for(let e=l-1;e>=1;--e)u[e]=Math.min(u[2*e],u[2*e+1])}let r=l+t;if(u[r]<=n)return t;for(;;){if(r===1)return-1;if(r%2==1&&u[r-1]<=n){--r;break}r=Math.floor(r/2)}for(;r<l;)r=u[2*r+1]<=n?2*r+1:2*r;return r-l},f=[];for(let t=0;t<o&&!(n<c[t]);t+=1){let o=n-t*i;f.length=0;let l=t,u;for(;;){let e=n-(t-l)*i;if(e<0||e<c[l]){u=0;break}let r=s(l,e);if(l===0){u=r;break}if(r>=1){u=1;break}if(r>0){f.push(l),--l;continue}let a=n-(t-l+1)*i;if(a<0||a<c[l-1]){u=0;break}let p=d(l-1,o);for(;p>=0&&s(p,n-(t-p)*i)<=0;)p=d(p-1,o);if(p<0){u=0;break}f.push(-(l-p)),l=p}let p=u;for(let e=f.length-1;e>=0;--e){let a=f[e];if(a>=0)p=Math.min(1,1-(1-r*p)*(1-s(a,n-(t-a)*i)));else if(-a<=bv)for(let e=0;e<-a;e+=1)p=Math.min(1,1-(1-r*p));else p=Math.min(1,p*r**+-a),p<xv&&(p=0)}if(p>0)a(t,p);else if(n<=e[t])break}}function Cv(e,t,n,r,i,a=0,o=0){let s=Float64Array.from(t),c=Number.isFinite(r)&&r>0;if(c&&a>0&&o>0)return Tv(s,e,t,n,r,i,a,o);if(c&&a>0)return wv(s,e,t,n,r,i,a);let l=c?Math.floor(Math.max(0,i)/r):1/0,u=0;for(let a=0;a<e.length;a+=1){let o=e[a],c=t[o];if(c===n)s[o]=n;else{if(u<l)s[o]=n;else if(u===l)s[o]=vv(i-u*r,{from:c,to:n,duration:r});else break;u+=1}}return s}function wv(e,t,n,r,i,a,o){let s=Math.max(0,a),c=Math.floor(s/i),l=0,u=0;for(let a=0;a<t.length;a+=1){let d=t[a],f=n[d];if(f===r){e[d]=r;continue}let p=Math.min(1,Math.max(0,(s-u*i)/i)),m=u===0?p:Math.min(1,1-(1-o*l)*(1-p));if(m<=0&&u>c)break;m>=1?e[d]=r:m>0&&(e[d]=f+(r-f)*(m*m*(3-2*m))),l=m,u+=1}return e}function Tv(e,t,n,r,i,a,o,s){let c=[];for(let i=0;i<t.length;i+=1){let a=t[i];n[a]===r?e[a]=r:c.push(a)}let l=c.length,u=new Float64Array(l);for(let e=0;e<l;e+=1)u[e]=e*i;return Sv(u,new Float64Array(l).fill(i),Math.max(0,a),o,s,(t,i)=>{let a=c[t],o=n[a];e[a]=i>=1?r:o+(r-o)*(i*i*(3-2*i))}),e}function Ev(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function Dv(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=n=>{let i=t;if(!i)return;i.startedAt===null&&(i.startedAt=n);let a=n-i.startedAt;if(a>=i.total){let n=new Float64Array(i.from.length).fill(i.to);i.current=n,t=null,e.draw(n,i.to,!0),e.finish(i.to);return}let o=Cv(i.order,i.from,i.to,i.lineMs,a,i.pull,i.delay);i.current=o,e.draw(o,Ev(o),!1),i.frame=requestAnimationFrame(r)};return{play(n){if(t?.to===n)return;let i=Array.from(e.order()),a=i.length,o=t?.current??e.drawnStretches?.(),s=o?.length===a?o.slice():new Float64Array(a).fill(e.start?.()??e.value());if(!t&&s.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let c=n<Ev(s)?i:i.reverse(),l=0;for(let e=0;e<s.length;e+=1)s[e]!==n&&(l+=1);let u=e.lineDuration(),d=e.pull?.()??0,f=e.pullDelay?.()??0,p=Number.isFinite(u)&&u>0?l*u:0,m=t!==null;if(t={order:c,from:s,to:n,lineMs:u,pull:d,delay:f,total:p,startedAt:null,frame:null,current:s},m||e.playing(!0),e.reducedMotion()){let r=new Float64Array(a).fill(n);t=null,e.draw(r,n,!0),e.finish(n)}else t.frame=requestAnimationFrame(r)},stop:n}}var Ov=class e extends EventTarget{static fps=60;snap;_accel=0;_decay=0;_brake=0;scalar;n;pos;tgt;vel;dir;perp;active=!1;_phase=`idle`;d0=0;constructor(e,t,n,r={}){super();let i=r.value??0;this.scalar=typeof i==`number`;let a=this.scalar?1:Array.isArray(i)?i.length:0;if(!(a>=1))throw RangeError(`SmoothInOut: value must be a number or a non-empty number[]`);if(this.n=a,this.pos=new Float64Array(a),this.tgt=new Float64Array(a),this.vel=new Float64Array(a),this.dir=new Float64Array(a),this.perp=new Float64Array(a),this.read(i,this.pos,`value`),this.tgt.set(this.pos),this.accel=e,this.decay=t,!(n>=0)||!Number.isFinite(n))throw RangeError(`SmoothInOut: snap must be >= 0 (got ${n})`);this.snap=n,this.brake=r.brake??2}get axes(){return this.n}get accel(){return this._accel}set accel(e){if(!(e>0)||!Number.isFinite(e))throw RangeError(`SmoothInOut: accel must be > 0 (got ${e})`);this._accel=e}get decay(){return this._decay}set decay(e){if(!(e>0&&e<1))throw RangeError(`SmoothInOut: decay must be in (0, 1) (got ${e})`);this._decay=e}get brake(){return this._brake}set brake(e){if(!(e>0)||!Number.isFinite(e))throw RangeError(`SmoothInOut: brake must be > 0 (got ${e})`);this._brake=e}get value(){return this.out(this.pos,1)}get target(){return this.out(this.tgt,1)}get velocity(){return this.out(this.vel,1/e.fps)}get speed(){let t=0;for(let e=0;e<this.n;e++)t+=this.vel[e]*this.vel[e];return Math.sqrt(t)/e.fps}get idle(){return!this.active}get phase(){return this._phase}get progress(){return!this.active||!(this.d0>0)?1:Math.min(1,Math.max(0,1-this.dist()/this.d0))}get eta(){if(!this.active)return 0;if(!(this.snap>0))return 1/0;let t=e.fps,n=this._accel*t*t,r=-Math.log(1-this._decay)*t,i=this._brake*n,a=0;for(let e=0;e<this.n;e++)a+=(this.tgt[e]-this.pos[e])**2;a=Math.sqrt(a);let o=0;if(a>0)for(let e=0;e<this.n;e++)o+=this.vel[e]*(this.tgt[e]-this.pos[e])/a;let s=0;if(o<0){let e=-o/i;s+=e,a+=-o*e/2,o=0}if(a<=this.snap)return s*1e3;let c=0,l=o-r*a;if(l<0){let e=.5*r*n,t=n+r*o;c=-2*l/(t+Math.sqrt(t*t-4*e*l))}let u=a-o*c-.5*n*c*c;return u<=this.snap?(s+c)*1e3:(s+c+Math.log(u/this.snap)/r)*1e3}to(e){return this.read(e,this.tgt,`target`),this.active=!0,this.d0=this.dist(),this}jump(e){return this.read(e,this.pos,`value`),this.tgt.set(this.pos),this.vel.fill(0),this.active=!1,this._phase=`idle`,this}stop(){return this.active&&(this.jump(this.value),this.dispatchEvent(new Event(`stop`))),this}step(t){if(!this.active)return this.value;let n=t/1e3;if(!(n>0))return this.value;let r=e.fps,i=this._accel*r*r,a=-Math.log(1-this._decay)*r,o=this._brake*i,s=this.n,c=this.pos,l=this.tgt,u=this.vel,d=this.dir,f=this.perp,p=0;for(let e=0;e<s;e++){let t=l[e]-c[e];d[e]=t,p+=t*t}p=Math.sqrt(p);let m=0;if(p>0){for(let e=0;e<s;e++)d[e]/=p;for(let e=0;e<s;e++)m+=u[e]*d[e]}else d.fill(0);let h=0;for(let e=0;e<s;e++)f[e]=u[e]-m*d[e],h+=f[e]*f[e];h=Math.sqrt(h);let g=0,_=0;if(h>0){let e=h/o;e>=n?(_=(h-.5*o*n)*n,g=h-o*n):_=.5*h*e}let v=n,y=0,b=`brake`;if(m<0){let e=-m/o;e>=n?(y=m*n+.5*o*n*n,m+=o*n,v=0):(y=.5*m*e,m=0,v-=e),p-=y}if(v>0&&p>0){let e=0,t=m-a*p;if(t<0){let n=.5*a*i,r=i+a*m;e=-2*t/(r+Math.sqrt(r*r-4*n*t))}let n,r;e>=v?(n=p-m*v-.5*i*v*v,r=m+i*v,n<0&&(n=0),b=`in`):(n=Math.max(0,p-m*e-.5*i*e*e)*Math.exp(-a*(v-e)),r=a*n,b=`out`),y+=p-n,m=r}let x=h>0?_/h:0,S=h>0?g/h:0;for(let e=0;e<s;e++)c[e]+=y*d[e]+x*f[e],u[e]=m*d[e]+S*f[e];this._phase=b;let C=0;for(let e=0;e<s;e++){let t=l[e]-c[e];C+=t*t}return Math.sqrt(C)<=this.snap&&g===0&&m>=0&&(c.set(l),u.fill(0),this.active=!1,this._phase=`idle`,this.dispatchEvent(new Event(`done`))),this.value}dist(){let e=0;for(let t=0;t<this.n;t++)e+=(this.tgt[t]-this.pos[t])**2;return Math.sqrt(e)}out(e,t){return this.scalar?e[0]*t:Array.from(e,e=>e*t)}read(e,t,n){if(this.scalar){if(typeof e!=`number`||!Number.isFinite(e))throw TypeError(`SmoothInOut: ${n} must be a finite number`);t[0]=e}else{if(!Array.isArray(e)||e.length!==this.n)throw RangeError(`SmoothInOut: ${n} must be a number[] of length ${this.n}`);for(let r=0;r<this.n;r++){let i=e[r];if(typeof i!=`number`||!Number.isFinite(i))throw TypeError(`SmoothInOut: ${n}[${r}] must be a finite number`);t[r]=i}}}};function kv(e,t,n,r){let i=new Float64Array(e.length);for(let a=0;a<e.length;a+=1)i[a]=e[a]===t?0:1e3*Math.abs(t-e[a])*n[a]/r;return i}function Av(e,t){let n=0,r=0;for(let t=0;t<e.length;t+=1)n=Math.max(n,e[t]),r+=e[t];return t?n:r}var jv=e=>Math.min(1,Math.max(0,e)),Mv=(e,t,n)=>n>=1?t:n<=0?e:e+(t-e)*n;function Nv(e,t,n,r,i,a,o=0,s=0){let c=Float64Array.from(t);if(i>=Av(r,a))return c.fill(n);let l=Math.max(0,i);if(a){for(let e=0;e<t.length;e+=1){let i=t[e];if(i===n)continue;let a=r[e];c[e]=Mv(i,n,a>0?jv(l/a):1)}return c}let u=o>0;if(u&&s>0)return Pv(c,e,t,n,r,l,o,s);let d=0,f=0,p=0;for(let i=0;i<e.length;i+=1){let a=e[i],s=t[a];if(s===n)continue;let m=r[a],h=m>0?jv((l-d)/m):+(l>=d),g=p===0||!u?h:Math.min(1,1-(1-o*f)*(1-h));if(g<=0)break;c[a]=Mv(s,n,g),f=g,d+=m,p+=1}return c}function Pv(e,t,n,r,i,a,o,s){let c=[];for(let e=0;e<t.length;e+=1)n[t[e]]!==r&&c.push(t[e]);let l=c.length,u=new Float64Array(l),d=new Float64Array(l),f=0;for(let e=0;e<l;e+=1)u[e]=f,d[e]=i[c[e]],f+=d[e];return Sv(u,d,a,o,s,(t,i)=>{let a=c[t];e[a]=Mv(n[a],r,i)}),e}function Fv(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function Iv(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let a=t;if(!a)return;a.startedAt===null&&(a.startedAt=n);let o=n-a.startedAt;if(o>=a.total){r(a.from.length,a.to);return}let s=Nv(a.order,a.from,a.to,a.durations,o,a.together,a.pull,a.delay);a.current=s,e.draw(s,Fv(s),!1),a.frame=requestAnimationFrame(i)};return{play(n){if(t?.to===n)return;let a=Array.from(e.order()),o=e.rates(),s=o.length,c=t?.current??e.drawnStretches?.(),l=c?.length===s?c.slice():new Float64Array(s).fill(e.start?.()??e.value());if(!t&&l.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let u=n<Fv(l)?a:a.reverse(),d=e.together(),f=d?0:e.pull?.()??0,p=d?0:e.pullDelay?.()??0,m=kv(l,n,o,e.speed()),h=Av(m,d),g=t!==null;t={order:u,from:l,to:n,durations:m,together:d,pull:f,delay:p,total:h,startedAt:null,frame:null,current:l},g||e.playing(!0),e.reducedMotion()||!(Number.isFinite(h)&&h>0)?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}var Lv=e=>Number.isFinite(e)&&e>0?e:h.stretchSmoothAccel,Rv=e=>e>0&&e<1?e:h.stretchSmoothDecay,zv=e=>Number.isFinite(e)&&e>0?e:h.stretchSmoothSnap;function Bv(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function Vv(e,t,n,r,i){let a=Float64Array.from(t),o=0;for(let s=0;s<e.length;s+=1){let c=e[s];if(i<=o)break;let l=r[c];a[c]=i>=o+l?n:t[c]+(n-t[c])*(i-o)/l,o+=l}return a}var Hv=1024,Uv=1e-13,Wv=0;function Gv(e,t,n,r){let i=0;for(let a=0;a<e.length;a+=1){let o=e[a];i+=Math.abs(t[o]-n)*r[o]}return i}function Kv(e,t,n,r,i,a,o,s){let c=Hv,l=Av(r,!1),u=e=>e/c*l,d=a=>(Wv+=1,Gv(e,Nv(e,t,n,r,a,!1,o,s),n,i)),f=new Float64Array(1025).fill(NaN);f[0]=a,f[c]=0;let p=e=>{let t=f[e];return Number.isNaN(t)&&(t=d(u(e)),f[e]=t),t},m=Uv*a,h=0;return{stretches(i){for(;h>0&&p(h)<=i;)--h;let a=h+1;if(!(p(a)<=i)&&a<c){let e=!Number.isNaN(f[h+1]),t=c;for(let n=1;;n=e?n*2:1){let e=Math.min(a+n,c);if(p(e)<=i||e===c){t=e;break}a=e}for(;t-a>1;){let e=a+Math.floor((t-a)/2);p(e)<=i?t=e:a=e}h=t-1}else a>=c&&(h=1023);let l=u(h),g=u(h+1),_=p(h)-i,v=p(h+1)-i,y;if(!(_>0))y=l;else if(!(v<0))y=g;else{let e=0,t=_,n=v,r=l,a=_,o=p(h+1)===0?l:g,s=p(h+1)===0?_:v,c=p(h+1)===0;for(let u=0;u<12;u+=1){let u=s===a?NaN:o-s*(o-r)/(s-a);if(u>l&&u<g||(u=c?l+(g-l)/2:(l*v-g*_)/(v-_)),u>l&&u<g||(u=l+(g-l)/2),u<=l||u>=g)break;let f=d(u),p=f-i;if(f!==0&&(r=o,a=s,o=u,s=p),p<0?(g=u,v=p,n=p,c=f===0,e===-1&&(_/=2),e=-1):(l=u,_=p,t=p,e===1&&(v/=2),e=1),Math.abs(p)<=m)break}if(Math.min(t,-n)<=m)y=t<-n?l:g;else{for(;;){let e=l+(g-l)/2;if(e<=l||e>=g)break;d(e)-i>0?l=e:g=e}y=g}}return Nv(e,t,n,r,y,!1,o,s)}}}function qv(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let s=t;if(!s)return;if(s.together){o(s,s.together,n);return}if(s.warp){a(s,s.warp,n);return}if(s.last!==null&&(s.driver.step(n-s.last),s.driver.idle)){r(s.from.length,s.to);return}s.last=n;let c=Vv(s.seq,s.from,s.to,s.ex,s.L0-s.driver.value);s.current=c,e.draw(c,Bv(c),!1),s.frame=requestAnimationFrame(i)},a=(t,n,a)=>{n.startedAt===null&&(n.startedAt=a);let o=a-n.startedAt,s;if(o>0){let e=n.probe;if(e.jump(t.L0),e.to(0),e.step(o),e.idle){r(t.from.length,t.to);return}s=n.solver.stretches(e.value)}else s=Float64Array.from(t.from);t.current=s,e.draw(s,Bv(s),!1),t.frame=requestAnimationFrame(i)},o=(t,n,a)=>{n.startedAt===null&&(n.startedAt=a);let o=a-n.startedAt,s=Float64Array.from(t.from);if(o>0){let e=n.probe;if(e.jump(t.L0),e.to(0),e.step(o),e.idle){r(t.from.length,t.to);return}let i=1-e.value/t.L0;if(i>=1)s.fill(t.to);else if(i>0)for(let e=0;e<s.length;e+=1)s[e]=t.from[e]+(t.to-t.from[e])*i}t.current=s,e.draw(s,Bv(s),!1),t.frame=requestAnimationFrame(i)};return{play(n){if(t?.to===n)return;let a=Array.from(e.order()),o=e.rates(),s=o.length,c=t?.current??e.drawnStretches?.(),l=c?.length===s?c.slice():new Float64Array(s).fill(e.start?.()??e.value());if(!t&&l.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let u=(n<Bv(l)?a:a.reverse()).filter(e=>e>=0&&e<s&&l[e]!==n),d=new Float64Array(s),f=0;for(let e of u)d[e]=Math.abs(l[e]-n)*o[e],f+=d[e];let p=Lv(e.accel()),m=Rv(e.decay()),g=zv(e.snap());if(e.together?.()===!0){let a=0;for(let e=0;e<s;e+=1)a+=Math.abs(l[e]-n)*o[e];let c=t!==null;if(t={seq:[],from:l,to:n,ex:new Float64Array(s),L0:a,driver:new Ov(p,m,g,{value:0}),last:null,frame:null,current:l,warp:null,together:{probe:new Ov(p,m,g,{value:0}),startedAt:null}},c||e.playing(!0),e.reducedMotion()||!(Number.isFinite(a)&&a>0)){r(s,n);return}t.frame=requestAnimationFrame(i);return}let _=new Ov(p,m,g,{value:Number.isFinite(f)?f:0});_.to(0);let v=e.pull?.()??0,y=e.pullDelay?.()??0,b=(e.speed?.()??h.stretchSpeed)*y/1e3,x=null;if(v>0&&b!==1/0){let e=Float64Array.from(l);for(let t of u)d[t]>0||(e[t]=n);x={solver:Kv(u,e,n,d,Float64Array.from(o),f,v,b>0?b:0),probe:new Ov(p,m,g,{value:Number.isFinite(f)?f:0}),startedAt:null}}let S=t!==null;t={seq:u,from:l,to:n,ex:d,L0:f,driver:_,last:null,frame:null,current:l,warp:x,together:null},S||e.playing(!0),e.reducedMotion()||!(Number.isFinite(f)&&f>0)?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}var Jv=e=>Number.isFinite(e)&&e>0?e:h.stretchSmoothAccel,Yv=e=>e>0&&e<1?e:h.stretchSmoothDecay,Xv=e=>Number.isFinite(e)&&e>0?e:h.stretchSmoothSnap,Zv=e=>Number.isFinite(e)?e>0?e:0:h.stretchSectionLag,Qv=e=>typeof e==`number`&&Number.isFinite(e)&&e>0?e:_v;function $v(e){if(e.length===0)return 0;let t=0;for(let n=0;n<e.length;n+=1)t+=e[n];return t/e.length}function ey(e,t){if(e.length<1||e[0]!==0||e[e.length-1]!==t)return!1;for(let t=1;t<e.length;t+=1){let n=e[t];if(!Number.isInteger(n)||!(n>e[t-1]))return!1}return!0}function ty(e,t,n){for(let r=0;r<e.length;r+=1)n[e[r]]=t[r]}function ny(e,t,n){for(let r of e)n[r]=t}function ry(e,t,n,r,i,a,o){let s=e.length;if(o.timing===`speed`){let s=kv(n,i,r,o.speed),c=Av(s,o.together),l=Number.isFinite(c)&&c>0,u=o.together?0:o.pull,d=o.together?0:o.pullDelay;return{lines:e,start:a,frame(r,a){return!l||r>=c?(ny(e,i,a),!0):(ty(e,Nv(t,n,i,s,r,o.together,u,d),a),!1)}}}if(o.timing===`duration`&&!o.together){let r=o.lineDuration,c=0;for(let e=0;e<s;e+=1)n[e]!==i&&(c+=1);let l=Number.isFinite(r)&&r>0?c*r:0;return{lines:e,start:a,frame(a,s){return a>=l?(ny(e,i,s),!0):(ty(e,Cv(t,n,i,r,a,o.pull,o.pullDelay),s),!1)}}}if(o.timing===`duration`){let t=Qv(o.duration);return{lines:e,start:a,frame(r,a){if(r>=t)return ny(e,i,a),!0;for(let o=0;o<s;o+=1)a[e[o]]=vv(r,{from:n[o],to:i,duration:t});return!1}}}if(o.together){let t=0;for(let e=0;e<s;e+=1)t+=Math.abs(n[e]-i)*r[e];let c=new Ov(o.accel,o.decay,o.snap,{value:0});return{lines:e,start:a,frame(r,a){if(!(r>0))return ty(e,n,a),!1;if(c.jump(t),c.to(0),c.step(r),c.idle)return ny(e,i,a),!0;let o=1-c.value/t;for(let t=0;t<s;t+=1){let r=e[t],s=n[t];a[r]=o>=1?i:o>0?s+(i-s)*o:s}return!1}}}let c=t.filter(e=>n[e]!==i),l=new Float64Array(s),u=0;for(let e of c)l[e]=Math.abs(n[e]-i)*r[e],u+=l[e];let d=o.speed*o.pullDelay/1e3;if(o.pull>0&&d!==1/0){let t=Float64Array.from(n);for(let e of c)l[e]>0||(t[e]=i);let s=null,f=new Ov(o.accel,o.decay,o.snap,{value:Number.isFinite(u)?u:0});return{lines:e,start:a,frame(a,p){return a>0?(f.jump(u),f.to(0),f.step(a),f.idle?(ny(e,i,p),!0):(s??=Kv(c,t,i,l,r,u,o.pull,d>0?d:0),ty(e,s.stretches(f.value),p),!1)):(ty(e,n,p),!1)}}}let f=new Ov(o.accel,o.decay,o.snap,{value:Number.isFinite(u)?u:0});f.to(0);let p=0,m=!1;return{lines:e,start:a,frame(t,r){return m?(ny(e,i,r),!0):t>p&&(f.step(t-p),p=t,f.idle)?(m=!0,ny(e,i,r),!0):(ty(e,Vv(c,n,i,l,u-f.value),r),!1)}}}function iy(e,t,n,r,i,a){let o=t.length,s=Array.from(e.order),c=ey(e.starts,s.length)?Array.from(e.starts):Array.from({length:s.length+1},(e,t)=>t),l=n<$v(t),u=[];for(let e=0;e+1<c.length;e+=1)u.push(s.slice(c[e],c[e+1]).filter(e=>Number.isInteger(e)&&e>=0&&e<o));l||u.reverse();let d=[],f=[];for(let e of u){let o=[...e].sort((e,t)=>e-t),s=new Float64Array(o.length),c=new Float64Array(o.length),u=new Map,p=0;for(let e=0;e<o.length;e+=1){let i=o[e];u.set(i,e),s[e]=t[i],c[e]=r[i],p+=Math.abs(t[i]-n)*r[i]}if(!(Number.isFinite(p)&&p>0)){f.push(...e);continue}let m=(l?e:[...e].reverse()).map(e=>u.get(e));d.push(ry(o,m,s,c,n,d.length*i,a))}return{runners:d,still:f}}function ay(e){let t=null,n=()=>{t&&(t.frame!==null&&cancelAnimationFrame(t.frame),t=null,e.playing(!1))},r=(n,r)=>{let i=new Float64Array(n).fill(r);t=null,e.draw(i,r,!0),e.finish(r)},i=n=>{let a=t;if(!a)return;a.startedAt===null&&(a.startedAt=n);let o=n-a.startedAt,s=Float64Array.from(a.from);o>0&&ny(a.plan.still,a.to,s);let c=!0;for(let e of a.plan.runners){let t=o-e.start;t<0?c=!1:e.frame(t,s)||(c=!1)}c?r(a.from.length,a.to):(a.current=s,e.draw(s,$v(s),!1),a.frame=requestAnimationFrame(i))};return{play(n){if(t?.to===n)return;let a=e.sections(),o=e.rates(),s=o.length,c=t?.current??e.drawnStretches?.(),l=c?.length===s?c.slice():new Float64Array(s).fill(e.start?.()??e.value());if(!t&&l.every(e=>e===n))return;t?.frame!==null&&t?.frame!==void 0&&cancelAnimationFrame(t.frame);let u=e.timing(),d={timing:u===`duration`||u===`smooth`?u:`speed`,together:e.together(),speed:e.speed(),duration:e.duration(),lineDuration:e.lineDuration(),pull:e.pull(),pullDelay:e.pullDelay(),accel:Jv(e.accel()),decay:Yv(e.decay()),snap:Xv(e.snap())},f=iy(a,l,n,o,Zv(e.lag()),d),p=t!==null;t={plan:f,from:l,to:n,startedAt:null,frame:null,current:l},p||e.playing(!0),e.reducedMotion()||f.runners.length===0?r(s,n):t.frame=requestAnimationFrame(i)},stop:n}}async function oy(e){let t=await createImageBitmap(e,{premultiplyAlpha:`none`,colorSpaceConversion:`none`});try{let{width:e,height:n}=t,r=document.createElement(`canvas`);r.width=e,r.height=n;let i=r.getContext(`2d`);if(!i)throw Error(`2D canvas unavailable`);return i.drawImage(t,0,0),{kind:`equirect`,width:e,height:n,data:i.getImageData(0,0,e,n).data}}finally{t.close()}}async function sy(){let e=await fetch(new URL(`surround/kloofendal_48d_partly_cloudy.jpg`,document.baseURI));if(!e.ok)throw Error(`Surround image unavailable`);return oy(await e.blob())}function cy(e){return dy(e,ly(e))}function ly(e){return uy(e.stretch)}function uy(e){return e>0?Math.min(e,3):0}function dy(e,t){return e.stretchMin>0?Math.min(e.stretchMin,t):0}function fy(e){let t=ly(e);return{speed:e.sewSpeed,backScale:e.sewBackScale,relaxLag:e.sewRelaxLag,relaxRatio:e.sewRelaxRatio,relaxCurve:e.sewRelaxCurve,groupLag:e.stretchSectionLag,start:t,lower:dy(e,t)}}function py(e,t){let n=ly(t);return e===`stretch`?n:dy(t,n)}function my(e,t,n){return{together:{value:()=>e().stretch,start:n,duration:()=>e().stretchDuration},sequence:{value:()=>e().stretch,start:n,order:()=>t()?.stitchOrder??[],lineDuration:()=>Number.isFinite(e().stretchLineDuration)&&e().stretchLineDuration>0?e().stretchLineDuration:h.stretchLineDuration,pull:()=>y(e()),pullDelay:()=>Number.isFinite(e().stretchPullDelay)?e().stretchPullDelay:h.stretchPullDelay},speed:{value:()=>e().stretch,start:n,order:()=>t()?.stitchOrder??[],rates:()=>{let n=t()?.stitches;return n?Zh(n,$h(e())):[]},speed:()=>$h(e()).stretchSpeed,together:()=>!N(e()),pull:()=>y(e()),pullDelay:()=>Number.isFinite(e().stretchPullDelay)?e().stretchPullDelay:h.stretchPullDelay},smooth:{value:()=>e().stretch,start:n,order:()=>t()?.stitchOrder??[],rates:()=>{let n=t()?.stitches;return n?Zh(n,$h(e())):[]},accel:()=>$h(e()).stretchSmoothAccel,decay:()=>$h(e()).stretchSmoothDecay,snap:()=>$h(e()).stretchSmoothSnap,pull:()=>y(e()),pullDelay:()=>o(e()),speed:()=>$h(e()).stretchSpeed,together:()=>!N(e())},section:{value:()=>e().stretch,start:n,sections:()=>{let e=t();return{order:e?.stitchOrder??[],starts:e?.stitchSectionStarts??[0]}},rates:()=>{let n=t()?.stitches;return n?Zh(n,$h(e())):[]},timing:()=>we(e()),together:()=>!N(e()),speed:()=>$h(e()).stretchSpeed,duration:()=>e().stretchDuration,lineDuration:()=>Number.isFinite(e().stretchLineDuration)&&e().stretchLineDuration>0?e().stretchLineDuration:h.stretchLineDuration,pull:()=>y(e()),pullDelay:()=>o(e()),accel:()=>$h(e()).stretchSmoothAccel,decay:()=>$h(e()).stretchSmoothDecay,snap:()=>$h(e()).stretchSmoothSnap,lag:()=>$h(e()).stretchSectionLag}}}function hy(e){return H(e)?`section`:_e(e)?`smooth`:Se(e)?`speed`:N(e)?`sequence`:`together`}function gy(e){let t={};for(let n of Array.from(e.attributes))t[n.name]=n.value;return{tag:e.localName,attrs:t,children:Array.from(e.children,gy)}}function _y(e){if(typeof e!=`string`||e.trim()===``)return null;let t;try{t=new DOMParser().parseFromString(e,`image/svg+xml`)}catch{return null}if(t.getElementsByTagName(`parsererror`).length>0)return null;let n=t.documentElement;return!n||n.localName!==`svg`?null:gy(n)}function vy(e){let t=_y(e);return t?{q:A(t),notes:j(t)}:{q:null,notes:[`SVG として読めなかった`]}}var yy=1,by=2,xy=class{bytes=[];unsigned(e){let t=e;for(;t>=128;)this.bytes.push(t%128|128),t=Math.floor(t/128);this.bytes.push(t)}signed(e){let t=e<0,n=Math.abs(e),r=n%64;n=Math.floor(n/64),this.bytes.push(r|(t?64:0)|(n>0?128:0)),n>0&&this.unsigned(n)}byte(e){this.bytes.push(e)}result(){return Uint8Array.from(this.bytes)}},Sy=class extends Error{},Cy=class{bytes;at=0;constructor(e){this.bytes=e}get remaining(){return this.bytes.length-this.at}byte(){if(this.at>=this.bytes.length)throw new Sy;return this.bytes[this.at++]}more(e,t){let n=e,r=t;for(;;){let e=this.byte();if(n+=(e&127)*r,!Number.isSafeInteger(n))throw new Sy;if(!(e&128))return n;if(r*=128,r>2**53-1)throw new Sy}}unsigned(){return this.more(0,1)}signed(){let e=this.byte(),t=e&128?this.more(e&63,64):e&63;return e&64?t===0?0:-t:t}done(){return this.at===this.bytes.length}};function wy(e,t){let n=new xy;n.byte(t.length>0?by:yy),n.unsigned(e.width),n.unsigned(e.height),n.unsigned(e.lines.length);for(let t of e.lines){n.byte(+!!t.closed),n.unsigned(t.ops.length);for(let e of t.ops)n.byte(+(e===`C`));for(let e=0;e<t.pts.length;e+=1)n.signed(t.pts[e])}if(t.length>0){n.unsigned(t.length);for(let e of t)n.byte(e)}return n.result()}function Ty(e){let t=new Cy(e),n=t.byte();if(n!==yy&&n!==by)throw new Sy;let r=t.unsigned(),i=t.unsigned(),a=t.unsigned();if(a*4>t.remaining)throw new Sy;let o=[];for(let e=0;e<a;e+=1){let e=t.byte();if(e!==0&&e!==1)throw new Sy;let n=t.unsigned();if(n>t.remaining)throw new Sy;let r=``,i=2;for(let e=0;e<n;e+=1){let e=t.byte();if(e===0)r+=`L`,i+=2;else if(e===1)r+=`C`,i+=6;else throw new Sy}if(i>t.remaining)throw new Sy;let a=Array(i);for(let e=0;e<i;e+=1)a[e]=t.signed();o.push({closed:e===1,ops:r,pts:a})}let s=[];if(n===by){let e=t.unsigned();if(e===0||e>fe.length)throw new Sy;let n=new Set;for(let r=0;r<e;r+=1){let e=t.byte();if(e>=fe.length||n.has(e))throw new Sy;n.add(e),s.push(fe[e])}}if(!t.done())throw new Sy;return{q:{width:r,height:i,lines:o},notes:s}}var Ey=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`,Dy=new Map(Array.from(Ey,(e,t)=>[e,t]));function Oy(e){let t=``;for(let n=0;n<e.length;n+=3){let r=e[n],i=n+1<e.length?e[n+1]:0,a=n+2<e.length?e[n+2]:0,o=r<<16|i<<8|a;t+=Ey[o>>18&63]+Ey[o>>12&63],n+1<e.length&&(t+=Ey[o>>6&63]),n+2<e.length&&(t+=Ey[o&63])}return t}function ky(e){if(e.length%4==1)return null;let t=new Uint8Array(Math.floor(e.length*3/4)),n=0,r=0,i=0;for(let a of e){let e=Dy.get(a);if(e===void 0)return null;r=(r<<6|e)&16777215,n+=6,n>=8&&(n-=8,t[i++]=r>>n&255)}return i===t.length?t:null}async function Ay(e,t){let n=new Blob([e]).stream().pipeThrough(t);return new Uint8Array(await new Response(n).arrayBuffer())}async function jy(e,t=[]){let n=[];for(let e of t){let t=fe.indexOf(e);t>=0&&!n.includes(t)&&n.push(t)}return Oy(await Ay(wy(e,n),new CompressionStream(`deflate-raw`)))}async function My(e){try{if(typeof e!=`string`||e===``)return null;let t=ky(e);return!t||t.length===0?null:Ty(await Ay(t,new DecompressionStream(`deflate-raw`)))}catch{return null}}var Ny=e=>ae(e)?e:`standard`;function Py(e){let t={};for(let[r,i]of Object.entries(e))n(r)===null&&(t[r]=i);return t}function Fy(e,t=h){let r={};if(!ae(e))return r;for(let[i,a]of Object.entries(t))n(i)===e&&(r[i]=a);let i=l(e)?.ui;if(i)for(let e of i.keys)e in r||(r[e]=i.defaults[e]);return r}function Iy(e,t=h){let r=n(e);return r===null?t[e]:Fy(r,t)[e]}function Ly(e,t){let r=new URLSearchParams(e.startsWith(`?`)?e.slice(1):e),i=r.get(`material`),a=Ny(i===null?t.material:i),o={...It(e,Py(t)),...It(e,Fy(a,t)),material:a},s=new Map;for(let[e,t]of r){if(s.has(e)||Nt.has(e))continue;let r=n(e);r!==null&&r!==a&&s.set(e,t)}return{params:o,carry:s}}function Ry(e,t,r=h){let i=Ny(e.params.material),a=Ny(t),o={...e.params},s=new Map(e.carry);if(i!==a){if(i!==`standard`){let e=Fy(i,r);for(let t of Object.keys(o))n(t)===i&&(o[t]===e[t]?s.delete(t):s.set(t,String(o[t])),delete o[t])}if(a!==`standard`){let e=new URLSearchParams;for(let[t,r]of[...s])n(t)===a&&(e.set(t,r),s.delete(t));Object.assign(o,It(e.toString(),Fy(a,r)))}}return o.material=a,{params:o,carry:s}}function zy(e,t){let{params:r}=e,i=Ny(r.material),a=Fy(i,t),o={};for(let[e,r]of Object.entries(t)){let t=n(e);(t===null||t===i)&&(o[e]=r)}for(let[e,t]of Object.entries(a))e in o||(o[e]=t);let c=new URLSearchParams;for(let[e,t]of Object.entries(o))!Nt.has(e)&&e in r&&(typeof t!=`string`&&typeof t!=`number`||r[e]===t||c.set(e,String(r[e])));let l=e=>s.findIndex(t=>t.name===n(e)),u=[...e.carry.keys()].filter(e=>n(e)!==i).sort((e,t)=>l(e)-l(t)||(e<t?-1:+(e>t)));for(let t of u)c.set(t,e.carry.get(t));return c.toString()}function By(e,t,n){if(t in e.params)return e.params[t];let r=Iy(t,n),i=e.carry.get(t);return i===void 0?r:It(new URLSearchParams([[t,i]]).toString(),{[t]:r})[t]}var Vy=e=>e===`standard`?`index.html`:`${e}.html`;function Hy(e){return new URLSearchParams(e.startsWith(`?`)?e.slice(1):e).get(`material`)}function Uy(e,t){let n=Hy(e);return n===null?t:ae(n)?n:`standard`}function Wy(e){let t=e.startsWith(`?`)?e.slice(1):e;if(t===``)return``;let n=t.split(`&`).filter(e=>{if(e===``)return!1;let t=e.indexOf(`=`),n=t<0?e:e.slice(0,t),r;try{r=decodeURIComponent(n.replace(/\+/g,` `))}catch{r=n}return r!==`material`});return n.length>0?`?${n.join(`&`)}`:``}function Gy(e,t,n){let r=Uy(e,n);return r===n?null:`./${Vy(r)}${Wy(e)}${t}`}var Ky=`lineSvg`,qy=`text.font.background.pitch.width.angle.stitchLayout.flowSigma.flowCoherence.flowStop.flowTurn.flowSplit.strokePrune.strokeMerge.strokeJoin.strokeReach.strokeOver.strokeRow.strokeSigma.strokeOverlap.strokeOverlapBend.strokeOverlapBack.strokeOverlapPress.strokeOverTrim.strokePhase.strokePhaseAngle.strokeEdgeInset.strokePhaseSpread.strokePhaseStretch.strokeTipFill.strokeTipGap.strokeTipStop.strokeTCut.strokeTBack.strokeCornerMinSep.strokeRunLen.lineStitch.lineGap.lineMinLength.linePlace.lineCornerAngle.lineCornerWindow.lineSource.lineSvgSize.lineFlatten.lineCloseGap.threadShow.printShow.printColor.printOpacity.printWidth.perfOverlay.strokeSource.strokeFoldBend.strokeTurnMax.strokeFoldWindow.strokeFoldMinBox.strokeFitGlobalIter.strokeFitGlobalReach.strokeFitSearch.strokeFitSearchCost.strokeFitStrokeIter.strokeFitStrokeReach.strokeFitAngle.strokeFitSnapIter.strokeFitSnapReach.strokeFitSmooth.strokeFitTip.strokeFitJoinReach.strokeFitJoinBand.strokeFitCrossTol.threadColor.model.stretch.stretchMin.stretchMode.stretchUnit.stretchTiming.stretchSpeed.stretchSmoothAccel.stretchSmoothDecay.stretchSmoothSnap.stretchGroup.stretchSectionLag.sewSpeed.sewBackScale.sewRelaxLag.sewRelaxRatio.sewRelaxCurve.stretchDuration.stretchOrder.stretchLineDuration.stitchStyle.stretchPull.stretchPullDelay.twist.align.p.phiMax.phiRef.gravityBeta.gravityAlpha.wireSmax.wireLref.lightAzimuth.elevation.shadowStrength.lightSize.shadowPenumbraDownscale.shadowCoreDownscale.heightMode.shadowRatio.k.heightMax.shade.ply.plyPitch.plySlope.plyContrast.plyMode.plyProfile.plyGain.plyNotch.step.mergeGap.minLen.alignScale.section.bandWidth.bandFront.bandBack.bandThickness.material.fuzzAmount.fuzzLength.fuzzCurl.fuzzLean.fuzzWidth.fuzzOpacity.fuzzRootDark.fuzzTolerance.fuzzShadow.fuzzShadowDownscale.fuzzShadowTolerance.fuzzShadowTaps.fuzzFlowReach.fuzzHoleWindow.cameraDragTilt.cameraDragTurn.cameraWheelZoom.cameraFov.threadWiden.threadMinRadius.tuckRatio.threadPoints`.split(`.`).filter(e=>n(e)===null),Jy=[[`together`,`同時`],[`sequence`,`順番`]],Yy=[[`on`,`見せる`],[`off`,`隠す`]],Xy=[[`absolute`,`絶対値`],[`ratio`,`割合`]],Zy=[[`speed`,`同じ速さ`],[`duration`,`一定の時間`],[`smooth`,`なめらか`]],Qy=[[`all`,`全体`],[`section`,`区画ごと`]],$y=[[`machine`,`端から`],[`hand`,`中ほどから`]],eb=[[`flat`,`平行`],[`flow`,`流れ`],[`stroke`,`画`],[`line`,`線に沿う`]],tb=[[`even`,`等間隔`],[`corner`,`角に合わせる`]],nb=[[`text`,`字の輪郭`],[`svg`,`SVG の線`]],rb=[[`off`,`折れの小さい方が上`],[`on`,`折れの大きい方が上`]],ib=[[`exclusive`,`重ねない`],[`stack`,`重ねる`]],ab=[[`on`,`削る`],[`off`,`削らない`]],ob=[[`on`,`揃える`],[`off`,`揃えない`]],sb=[[`on`,`足す`],[`off`,`足さない`]],cb=[[`on`,`切る`],[`off`,`切らない`]],lb=[[`outline`,`字の輪郭`],[`kanjivg`,`書き順のデータ`]],ub=[[`gap`,`隙間で抑える`],[`free`,`上限で抑える`]],db=[[`round`,`丸`],[`band`,`帯`]],fb=[[`standard`,`標準`],...s.map(e=>[e.name,e.label])],pb=[[`shade`,`明るさの縞`],[`normal`,`溝の凹凸`]],mb=[[`wave`,`なだらか`],[`notch`,`切れ込み`],[`scallop`,`丸い膨らみ`]],hb=r(``),gb={model:ce.filter(([e])=>e===`bezier`||r(e)!==hb),section:db,material:fb,plyMode:pb,plyProfile:mb,stretchOrder:Jy,stretchMode:Xy,stretchTiming:Zy,stretchGroup:Qy,sewRelaxCurve:[[`linear`,`一定`],[`smooth`,`なめらか`],[`easeOut`,`初めに速く`]],stitchLayout:eb,linePlace:tb,lineSource:nb,threadShow:Yy,printShow:Yy,perfOverlay:Yy,strokeOver:rb,strokeOverlap:ib,strokeOverTrim:ab,strokePhase:ob,strokeTipFill:sb,strokeTCut:cb,strokeSource:lb,heightMode:ub,stitchStyle:$y},_b=new Set([`gravityBeta`,`angle`,`lightAzimuth`,`elevation`,`phiMax`,`gravityAlpha`,`twist`,`cameraDragTilt`,`cameraDragTurn`,`lightSize`,`fuzzLean`,`flowTurn`]),vb={width:`px`,bandWidth:`px`,bandThickness:`px`,threadWiden:`画素`,threadMinRadius:`画素`,tuckRatio:`× 糸の半径`,threadPoints:`個`,pitch:`px`,angle:`度`,step:`px`,mergeGap:`px`,minLen:`px`,flowSigma:`px`,flowStop:`× 糸の間隔`,flowTurn:`度`,flowSplit:`× 糸の間隔`,strokePrune:`× 画の半幅`,strokeMerge:`× 画の半幅`,strokeJoin:`度`,strokeReach:`× 画の半幅`,strokeRow:`px`,strokeSigma:`px`,strokeOverlapBend:`度`,strokeOverlapBack:`× 画の半幅`,strokeOverlapPress:`倍`,strokeTBack:`× 画の半幅`,strokeCornerMinSep:`度`,strokePhaseAngle:`度`,strokeEdgeInset:`× 糸の間隔`,strokePhaseSpread:`× 糸の間隔`,strokePhaseStretch:`割合`,strokeTipGap:`× 糸の間隔`,strokeTipStop:`× 糸の間隔`,strokeRunLen:`px`,strokeFoldBend:`度`,strokeTurnMax:`度`,strokeFoldWindow:`データの単位`,strokeFoldMinBox:`データの単位`,strokeFitGlobalIter:`回`,strokeFitGlobalReach:`× 半幅の中央値`,strokeFitSearch:`× 半幅の中央値`,strokeFitStrokeIter:`回`,strokeFitStrokeReach:`× 半幅の中央値`,strokeFitAngle:`度`,strokeFitSnapIter:`回`,strokeFitSnapReach:`× 半幅の中央値`,strokeFitSmooth:`× 半幅の中央値`,strokeFitTip:`× 半幅の中央値`,strokeFitJoinReach:`× 画の半幅`,strokeFitJoinBand:`× 相手の画の半幅`,strokeFitCrossTol:`個`,lineStitch:`px`,lineGap:`px`,lineMinLength:`px`,lineCornerAngle:`度`,lineCornerWindow:`px`,lineSvgSize:`px`,lineFlatten:`px`,lineCloseGap:`px`,printOpacity:`割合`,printWidth:`px`,lightAzimuth:`度`,elevation:`度`,lightSize:`度`,shadowPenumbraDownscale:`分の 1`,shadowCoreDownscale:`分の 1`,plyPitch:`× 糸の太さ`,plyNotch:`割合`,fuzzAmount:`本 / 糸の太さ`,fuzzLength:`× 糸の太さ`,fuzzLean:`度`,fuzzWidth:`× 糸の太さ`,fuzzOpacity:`割合`,fuzzRootDark:`割合`,fuzzTolerance:`画素`,fuzzShadow:`× 糸の影`,fuzzShadowDownscale:`分の 1`,fuzzShadowTolerance:`影の画素`,fuzzShadowTaps:`個`,fuzzFlowReach:`縫い目`,fuzzHoleWindow:`× 糸の太さ`,stretchUnit:`px`,stretchPullDelay:`ms`,stretchSpeed:`px/秒`,stretchDuration:`ms`,stretchLineDuration:`ms`,stretchSmoothAccel:`px/コマ²`,stretchSmoothDecay:`割合/コマ`,stretchSmoothSnap:`px`,stretchSectionLag:`ms`,sewSpeed:`px/秒`,sewBackScale:`倍`,sewRelaxLag:`px`,sewRelaxRatio:`× 縫う速さ`,shadowRatio:`倍`,k:`× 縫い目の長さ`,heightMax:`px`,phiMax:`度`,twist:`度`,gravityBeta:`度`,gravityAlpha:`度`,wireLref:`px`,alignScale:`px`,phiRef:`伸びと同じ`,cameraDragTilt:`度/px`,cameraDragTurn:`度/px`,cameraWheelZoom:`1/px`,cameraFov:`度`},yb={stretch:e=>e.stretchMode===`absolute`?`× 伸びの単位`:`割合`},bb=2*Math.PI,xb=5,Sb=1e3,Cb=e=>Math.min(Math.PI/2,Math.max(0,e)),wb=e=>{let t=(e%bb+bb)%bb;return t<bb?t:0},Tb=e=>{let t=n(e);return t===null?void 0:l(t)?.ui},Eb=e=>_b.has(e)||(Tb(e)?.degreeKeys?.includes(e)??!1);function Db(e,t){return Eb(e)?String(Math.round(t*180/Math.PI*1e9)/1e9):String(t)}function Ob(e,t,n){let r=Iy(e);if(typeof r!=`number`)return t;if(t.trim()===``)return;let i=Number(t);return Eb(e)&&(i=typeof n==`number`&&t===Db(e,n)?n:t===Db(e,r)?r:i*Math.PI/180),Ft(e,i)?i:void 0}function kb(e){let t=e.trim(),n=/e-(\d+)$/i.exec(t);if(n)return Number(n[1]);let r=t.indexOf(`.`);return r<0?0:t.length-r-1}function Ab(e,t=e.value){return Number(t).toFixed(kb(e.step))}function jb(e,t){let n=Math.max(Ab(e,e.min).length,Ab(e,e.max).length);t.style.setProperty(`--output-characters`,String(n))}function Mb(e,t,n=e.value){t&&(t.textContent=Ab(e,n))}var Nb=e=>ae(e)&&!a(e);function Pb(e){if(!Nb(e))return null;let t=jt(e);return t?t.then(()=>void 0):Eg()}function Fb(e){return e.trim()?`${e} を糸で刺繍した図`:`糸で刺繍した図(空)`}function Ib(e){let t=document.documentElement;t.style.backgroundColor=e,t.style.setProperty(`--page-bg`,getComputedStyle(t).backgroundColor),document.body.style.backgroundColor=`transparent`}function Lb(e,t){let n=null,r=!1,i=()=>{n&&=(typeof n.removeEventListener==`function`?n.removeEventListener(`change`,o):n.removeListener(o),null)},a=()=>{n=e.matchMedia(`(resolution: ${e.devicePixelRatio}dppx)`),typeof n.addEventListener==`function`?n.addEventListener(`change`,o):n.addListener(o)},o=()=>{i(),r||(t(e.devicePixelRatio),r||a())};return a(),()=>{r=!0,i()}}function Rb(){let e=new Map;for(let t of document.querySelectorAll(`form fieldset > legend > button[aria-expanded]`)){let n=t.closest(`fieldset`);if(!n)continue;let r=e=>{t.setAttribute(`aria-expanded`,String(e)),n.toggleAttribute(`data-collapsed`,!e)},i=t.getAttribute(`aria-expanded`)!==`false`;r(i),t.addEventListener(`click`,()=>r(t.getAttribute(`aria-expanded`)!==`true`)),e.set(n,()=>r(i))}return{resetAll:()=>{for(let t of e.values())t()},reset:t=>e.get(t)?.()}}function zb(){for(let e of document.querySelectorAll(`[data-build-version]`))e.textContent=`版 a08a3f8 2026-12-23 08:36`}async function Bb(e){let r=Rb();Fe(),zb();let a=e??document.querySelector(`canvas`)??void 0,o=hh(window.location.search),s=mh(),d=window.location.pathname,f=e=>{if(s===null)return;let t=Ny(e);ph(t),o=hh(window.location.search);let n=t===s?d:new URL(Vy(t),window.location.href).pathname;n!==window.location.pathname&&(history.replaceState(null,``,`${n}${window.location.search}${window.location.hash}`),Y=null)},m=Ly(window.location.search,o),h=new Map(m.carry),y=m.params,b=Qh(y),S,T,D,O=()=>{let e=l(G(b))?.ui?.surroundImage;return e&&b[e.modeKey]===`image`?e:void 0},k=()=>{let e=l(D)?.ui?.surroundImage;if(!e)return;let t=document.getElementById(e.fileId);if(t instanceof HTMLInputElement)return{control:e,input:t}},A=()=>{T=void 0;let e=k();e&&(e.input.value=``)},j=b!==y,M=0,P=()=>({params:b,carry:h}),F=()=>{let e={...b};for(let t of ye)t in e||(e[t]=By(P(),t,o));return e},L=null,ee=async()=>{let e=new URLSearchParams(window.location.search).get(Ky);if(e===null)return;let t=await My(e);t&&(Ch({q:t.q,notes:t.notes}),L=await jy(t.q,t.notes).catch(()=>null))};await ee();let B=null,V=!1,U=!1;for(let[e,t]of Object.entries(gb)){let n=document.querySelector(`select[data-param="${e}"]`);if(!n)throw Error(`Missing control for ${e}`);for(let[e,r]of t)n.add(new Option(r,e))}let ne=document.querySelector(`input[data-param="stretch"]`);if(!ne)throw Error(`Missing control for stretch`);ne.max=`3`;let re=document.querySelector(`input[data-param="stretchMin"]`);if(!re)throw Error(`Missing control for stretchMin`);re.max=`3`;let ae=document.querySelector(`input[data-param="cameraFov"]`);if(!ae)throw Error(`Missing control for cameraFov`);ae.max=`60`;let K=new Map,se=new Map,ce=new Map,le=()=>{for(let[e,t]of ce.values()){let n=t(b);e.textContent!==n&&(e.textContent=n),e.hidden=n===``}},q=new Map,de=new Map,fe=new Map,pe=new Map,me=e=>{let t=e.summary.getAttribute(`aria-expanded`)===`true`,n=t?JSON.stringify(e.bundles):``;n!==e.shown&&(e.shown=n,t?e.list.replaceChildren(...e.bundles.map(e=>{let t=document.createElement(`div`);t.className=`hidden-bundle`;let n=document.createElement(`p`);n.className=`hidden-bundle-text`,n.textContent=e.text;let r=document.createElement(`ul`);for(let t of e.keys){let e=document.createElement(`li`);e.textContent=De(t),r.append(e)}return t.append(n,r),t})):e.list.replaceChildren())},he=e=>{if(pe.has(e))return;let t=document.createElement(`div`);t.className=`hidden-controls`,t.hidden=!0;let n=document.createElement(`button`);n.type=`button`,n.className=`hidden-summary`,n.setAttribute(`aria-expanded`,`false`);let r=document.createElement(`div`);r.className=`hidden-list`,r.id=`hidden-list-${pe.size}`,r.hidden=!0,n.setAttribute(`aria-controls`,r.id);let i={row:t,summary:n,list:r,bundles:[],shown:``};n.addEventListener(`click`,()=>{let e=n.getAttribute(`aria-expanded`)!==`true`;n.setAttribute(`aria-expanded`,e?`true`:`false`),r.hidden=!e,me(i)}),t.append(n,r),e.append(t),pe.set(e,i)},ge=(e,t,n)=>{let r=document.createElement(`button`);r.type=`button`,r.className=`note`,r.id=`${t.id}-note`,r.hidden=!0,r.setAttribute(`aria-expanded`,`false`),n&&(r.dataset.reserve=``),r.addEventListener(`click`,()=>{r.setAttribute(`aria-expanded`,r.getAttribute(`aria-expanded`)===`true`?`false`:`true`)}),(t.closest(`.control`)??t.parentElement)?.append(r),t.setAttribute(`aria-describedby`,[t.getAttribute(`aria-describedby`),r.id].filter(Boolean).join(` `)),q.set(e,r)},_e=e=>{let t=document.querySelector(`[data-param="${e}"]`);if(!t)throw Error(`Missing control for ${e}`);K.set(e,t);let n=document.querySelector(`output[for~="${t.id}"]`);n&&(se.set(e,n),t instanceof HTMLInputElement&&t.type===`range`&&jb(t,n));let r=Tb(e),i=r?.selects?.[e];if(i&&t instanceof HTMLSelectElement)for(let[e,n]of i)t.add(new Option(n,e));let a=r?.units?.[e]??vb[e],o=r?.dynamicUnits?.[e],s=o?e=>o(e):yb[e];if(a!==void 0||s){let n=document.createElement(`span`);n.className=`unit`,n.id=`${t.id}-unit`,a!==void 0&&(n.textContent=a),(se.get(e)??t).after(n),t.setAttribute(`aria-describedby`,n.id),s&&ce.set(e,[n,s])}let c=E(e),l=z(e);if((c||l)&&ge(e,t,l||(c??[]).some(e=>e.kind!==`config`)),(c??[]).some(e=>e.kind!==`dim`)){let n=t.closest(`.control`)??t.parentElement,r=n.closest(`fieldset`);de.set(e,n),fe.set(e,r),r&&he(r)}},ve=e=>{K.delete(e),se.delete(e),ce.delete(e),q.delete(e),de.delete(e),fe.delete(e)},ye=[...qy];for(let e of qy)_e(e);let xe=new Map,Se=e=>Array.from(e.querySelectorAll(`[data-param]`),e=>e.dataset.param),Ce=new Map;for(let e of document.querySelectorAll(`form fieldset`)){xe.set(e,Se(e));for(let t of e.querySelectorAll(`:scope > h3.group-heading`)){let e=[];for(let n=t.nextElementSibling;n&&!n.matches(`h3.group-heading`);n=n.nextElementSibling)n.matches(`.control`)&&e.push(n);Ce.set(t,e)}}let Te=document.querySelector(`[data-stroke-source-credit]`),Ee=[`#line-svg-file-control`,`#line-svg-paste-control`].map(e=>{let t=document.querySelector(e);return t.closest(`.control`)??t.parentElement}),De=e=>{let t=K.get(e);return(document.querySelector(`label[for="${t.id}"]`)?.textContent??e).trim()},Oe=new Set,ke=e=>Oe.has(e),Ae=e=>{Oe=w(b,Oe,e,ye);for(let[e,t]of de)t.hidden=ke(e);for(let e of Ee)e.hidden=Oe.has(`lineSvgSize`);let t=k(),n=t?.input.closest(`.control`);if(t&&n){let{brightnessKey:e,hideWhenDisabled:r}=t.control;n.hidden=ke(e)||!!r&&oe(e,{params:b,webgl:Rg(a)})!==null;let i=n.querySelector(`[data-surround-image-note]`);if(i){let e=(T??S)?.note??``;i.textContent!==e&&(i.textContent=e),i.hidden=!e}}for(let[e,t]of Ce)e.hidden=t.length>0&&t.every(e=>e.hidden);Te&&(Te.hidden=Oe.has(`strokeSource`));for(let[e,t]of xe){let n=0,r=pe.get(e);if(r){let t=ue(b,new Set([...Oe].filter(t=>fe.get(t)===e)),ye);n=t.reduce((e,t)=>e+t.keys.length,0),r.bundles=t,r.row.hidden=n===0,n===0&&(r.summary.setAttribute(`aria-expanded`,`false`),r.list.hidden=!0);let i=`隠れているつまみ ${n} 個`;r.summary.textContent!==i&&(r.summary.textContent=i),me(r)}e.hidden=!J(t,Oe,n)}},je=(e={kind:`input`})=>{Ae(e),le();let t={params:b,webgl:Rg(a),materialNote:Zg(a),stitchLayoutNote:Gg(a),strokeOverlapNote:zg(a),strokeSourceNote:Bg(a),strokeSourceDataChars:Vg(a),hairNote:Yg(a),hairLayerNote:Xg(a),lineSourceNote:Wg(a),lineSourceDrawn:Hg(a),lineSvgRead:Ug(a)};for(let[e,n]of q){let r=R(e,t),a=K.get(e);a.disabled=r!==null,a.closest(`.control`)?.classList.toggle(`is-off`,r!==null);let o=r??i(e,t);n.hidden=o===null,o===null&&n.setAttribute(`aria-expanded`,`false`),n.textContent!==(o??``)&&(n.textContent=o??``)}},Me=e=>{let n=F();for(let r of ye){if(e&&!e.has(r))continue;let i=r===`threadShow`?C(n):r===`printShow`?c(n):r===`stretchOrder`?N(n)?`sequence`:`together`:r===`stretchMode`?W(n)?`ratio`:`absolute`:r===`stretchTiming`?we(n):r===`stretchGroup`?H(n)?`section`:`all`:r===`material`?G(n):r===`heightMode`?te(n):r===`stitchLayout`?t(n):r===`linePlace`?I(n):r===`lineSource`?be(n):r===`strokeOver`?ie(n):r===`strokeOverlap`?v(n):r===`strokeOverTrim`?_(n):r===`strokePhase`?x(n):r===`strokeTipFill`?g(n):r===`strokeTCut`?p(n):r===`strokeSource`?u(n):r===`sewRelaxCurve`?hf(n.sewRelaxCurve):Db(r,n[r]),a=K.get(r);a.value=i,a instanceof HTMLSelectElement&&a.selectedIndex===-1&&Tb(r)?.selects?.[r]?.length&&(a.selectedIndex=0);let o=se.get(r);a instanceof HTMLInputElement&&a.type===`range`?Mb(a,o):o&&(o.textContent=a.value)}},Ne=null,Pe=[],Y=null,Ie=()=>{let e=zy(P(),o),t=L===null?``:`${Ky}=${L}`,n=e&&t?`${e}&${t}`:e||t,r=`${location.pathname}${n?`?${n}`:``}${location.hash}`;if(r===Y)return;let i=performance.now(),a=Pe.length<xb?i:Pe[0]+Sb;if(a>i)Ne===null&&(Ne=setTimeout(()=>{Ne=null,Ie()},a-i));else{Ne!==null&&(clearTimeout(Ne),Ne=null),Pe.push(i),Pe.length>xb&&Pe.shift();try{history.replaceState(null,``,r),Y=r}catch{}}},Le=cy(b),Re=null,ze=my(()=>b,()=>window.__textweaving,()=>Le),X=(e,t,n)=>{Le=e,Re=t?null:n??null,gv(e,t,a,Re??void 0)},Be={reducedMotion:()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,playing:e=>Qg(e,a),finish:()=>{}},Ve=()=>Re,He={...Be,drawnStretches:Ve,draw:(e,t,n)=>X(t,n,e)},Ue=yv({...ze.together,...Be,drawnStretches:Ve,draw:X}),Ge=Dv({...ze.sequence,...He}),qe=Iv({...ze.speed,...He}),Je=qv({...ze.smooth,...He}),Ye=ay({...ze.section,...He}),Xe={together:Ue,sequence:Ge,speed:qe,smooth:Je,section:Ye},Ze=null,Qe=null,$e=()=>Ze!==null&&(cancelAnimationFrame(Ze),Ze=null,Qe=null,Qg(!1,a),!0),et={play(e){$e()&&(gv(Le,!1,a,Re??void 0),Qg(!1,a)),Xe[hy(b)].play(e)},stop(){$e(),Ue.stop(),Ge.stop(),qe.stop(),Je.stop(),Ye.stop()},sew(){if(!a)return;let e=sv(a);et.stop(),lv(a);let t=fy($h(b)),n,r,i,o=e.pressAt,s,c=e=>{s=e};Qg(!0,a);let l=u=>{let d=e.firstVisibleAt===null,f=d?c:void 0;if(d){let t=performance.now(),n=t-o;e.ticks+=1,e.longestTickMs=Math.max(e.longestTickMs,n),s!==void 0&&(e.waits[s]+=n),o=t,s=void 0}if(V){s=`drawing`,Ze=requestAnimationFrame(l);return}if(!n){Qg(!0,a);let r=dv(a);if(!r){Ze=null,Qg(!1,a);return}n=Tf(r,t),e.planAt=performance.now()}let p=r===void 0&&uv(a,f);if(r===void 0&&!p&&Qe){s??=`other`,Ze=requestAnimationFrame(l);return}let m=p?performance.now():void 0,h=n.frameAt(r===void 0?0:(i??u)-r);hv(h,a,!0,p||r!==void 0,f)===`pending`?(s??=`other`,i??=u,Ze=requestAnimationFrame(l)):(m===void 0?r!==void 0&&i!==void 0&&(r+=u-i):(cv(a,m),r=Math.max(u,performance.now())+16),i=void 0,Qe=h.done?null:h,Re=h.done?null:h.stretch,Le=h.done?t.lower:h.stretch.reduce((e,t)=>e+t,0)/Math.max(1,h.stretch.length),Ze=h.done?requestAnimationFrame(()=>{Ze=null,Qg(!1,a)}):requestAnimationFrame(l))};Ze=requestAnimationFrame(l)}},tt=e=>{et.stop();for(let t of[`cameraTilt`,`cameraTurn`,`cameraZoom`,`cameraPanX`,`cameraPanY`]){let n=e[t];n!==void 0&&n!==b[t]&&We(t,n)}b={...b,...e},ut(!1)},nt=[],rt=[],it=!1;a&&Sh(a,()=>{let e=O(),t=T??S;if(e&&(!t||t.pending)||(e||it)&&(V||U))return new Promise(e=>rt.push(e))}),Mh(e=>new Promise(t=>{let n={};for(let t of[`cameraTilt`,`cameraTurn`,`cameraZoom`,`cameraPanX`,`cameraPanY`])e[t]!==void 0&&(n[t]=e[t]);nt.push(t),tt(n)}));let at=()=>{let e=Rg(a);return e===!0&&oe(`cameraDragTilt`,{params:b,webgl:e})===null},ot=e=>{Number.isFinite(e)&&e>0&&tt({cameraZoom:e})},st=e=>{let t=new Map,n=null,r=null,i=null,a=()=>{let[e,n]=[...t.values()];return Math.hypot(n.x-e.x,n.y-e.y)},o=()=>{let[e,n]=[...t.values()];return{x:(e.x+n.x)/2,y:(e.y+n.y)/2}},s=t=>{try{e.setPointerCapture(t.pointerId)}catch{}t.preventDefault()};e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,e=>{let c=e.pointerType===`mouse`;if(c&&(e.button===2||e.button===0&&e.shiftKey)){if(i||t.size>0)return;i={id:e.pointerId,x:e.clientX,y:e.clientY,panX:b.cameraPanX,panY:b.cameraPanY},s(e)}else(!c||e.button===0&&at())&&(i||t.size>=2||(t.set(e.pointerId,{x:e.clientX,y:e.clientY}),s(e),t.size===1?(n=at()?{x:e.clientX,y:e.clientY,tilt:b.cameraTilt,turn:b.cameraTurn}:null,r=null):(n=null,r={distance:a(),zoom:b.cameraZoom,mid:o(),panX:b.cameraPanX,panY:b.cameraPanY})))}),e.addEventListener(`pointermove`,e=>{if(i&&e.pointerId===i.id){tt({cameraPanX:i.panX+(e.clientX-i.x),cameraPanY:i.panY+(e.clientY-i.y)});return}let s=t.get(e.pointerId);if(s){if(s.x=e.clientX,s.y=e.clientY,n&&t.size===1){if(!at())return;tt({cameraTilt:Cb(n.tilt+b.cameraDragTilt*(e.clientY-n.y)),cameraTurn:wb(n.turn+b.cameraDragTurn*(e.clientX-n.x))})}else if(r&&t.size===2){let e=o(),t={cameraPanX:r.panX+(e.x-r.mid.x),cameraPanY:r.panY+(e.y-r.mid.y)};if(at()){let e=r.zoom*Math.exp(b.cameraWheelZoom*(a()-r.distance));Number.isFinite(e)&&e>0&&(t.cameraZoom=e)}tt(t)}}});let c=e=>{i&&e.pointerId===i.id?i=null:t.delete(e.pointerId)&&(t.size<2&&(r=null),t.size===0&&(n=null))};e.addEventListener(`pointerup`,c),e.addEventListener(`pointercancel`,c),e.addEventListener(`wheel`,e=>{if(!at())return;e.preventDefault();let t=e.deltaMode===WheelEvent.DOM_DELTA_LINE?16:e.deltaMode===WheelEvent.DOM_DELTA_PAGE?window.innerHeight:1;ot(b.cameraZoom*Math.exp(-b.cameraWheelZoom*e.deltaY*t))},{passive:!1})},ct=!1,lt=async e=>{U=!1,ct=!1,V=!0;let t=b,n=!!O();it||=n;let r=nt;nt=[];try{e&&Ie(),n?(T||(S??=dt(sy(),`同梱の景色の画像を読み込めませんでした。勾配で描きます。`)),bh((T??S)?.image)):bh(void 0);let r=await Ig(t,a,Re??void 0,Le);r.params.stretch=ly(b),a&&Qe?hv(Qe,a):Ze!==null&&Qg(!0,a),a?.setAttribute(`aria-label`,Fb(t.text)),je()}finally{V=!1,it=n,H_(U);for(let e of r)e();let e=rt;rt=[];for(let t of e)t();U&&ut(ct)}},ut=(e=!0)=>{if(U=!0,e&&(ct=!0),H_(!0),B!==null||V)return;let t=()=>{let e=requestAnimationFrame(async()=>{Ke(()=>{B===e&&t()})||(B=null,await lt(ct))});B=e};t()},dt=(e,t)=>{let n={pending:!0};return e.then(e=>{n.image=e},()=>{n.note=t}).then(()=>{n.pending=!1,O()&&n===(T??S)&&ut(!1)}),n};document.addEventListener(`change`,e=>{let t=e.target,n=O();if(!n||!(t instanceof HTMLInputElement)||t.id!==n.fileId)return;let r=t.files?.[0];T=r?dt(oy(r),`景色の画像ファイルを読み込めませんでした。勾配で描きます。`):void 0,ut(!1)});let ft=e=>{K.get(e).addEventListener(`input`,t=>{let r=t.currentTarget,i=By(P(),e,o),a=Ob(e,r.value,i);if(a===void 0)return;if((e===`stretch`||e===`stretchMin`)&&r instanceof HTMLInputElement){b={...b,[e]:Number(a)},b[e]!==i&&We(e,b[e]);let t=window.__textweaving;t&&(e===`stretch`?t.params.stretch=ly(b):t.params.stretchMin=b.stretchMin),Mb(r,se.get(e)),je(),Ie();return}if(et.stop(),e===`material`){let t=M+=1;H_(!0);let n=()=>{if(t!==M)return;if(Nb(a)){H_(U||V);return}let n=Ry(P(),a,o);n.params.material!==b.material&&We(e,String(n.params.material)),b=n.params,h=new Map(n.carry),f(a);let r=gt();Me(new Set(r)),je(),ut()},r=Pb(a);r?r.then(n):n();return}let s=n(e);s!==null&&s!==G(b)?(h=new Map(h),a===Iy(e,o)?h.delete(e):h.set(e,String(a))):(b={...b,[e]:a},a!==i&&We(e,a)),e===`background`&&Ib(b.background);let c=se.get(e);r instanceof HTMLInputElement&&r.type===`range`?Mb(r,c):c&&(c.textContent=r.value),je(),ut()}),K.get(e).addEventListener(`change`,t=>{let n=t.currentTarget,r=By(P(),e,o);if(Ob(e,n.value,r)===void 0){n.value=Db(e,r);let t=se.get(e);n instanceof HTMLInputElement&&n.type===`range`?Mb(n,t):t&&(t.textContent=n.value)}n instanceof HTMLSelectElement&&je({kind:`select`,key:e}),Ie()})};for(let e of qy)ft(e);let pt=new Map;for(let e of document.querySelectorAll(`form [data-slot]`))pt.set(e.dataset.slot,e);let mt=[],ht=e=>{let t=new Set;for(let e of pt.values()){if(!e.firstChild)continue;let n=e.closest(`fieldset`);n&&t.add(n),e.replaceChildren()}for(let e of mt)ve(e);let n=new Set(fe.values());for(let e of t){let t=pe.get(e);t&&!n.has(e)&&(t.row.remove(),pe.delete(e))}let i=l(e)?.ui;for(let e of i?.panels??[]){let n=pt.get(e.slot);if(!n)throw Error(`Missing panel slot ${e.slot}`);n.insertAdjacentHTML(`beforeend`,e.html);let r=n.closest(`fieldset`);r&&t.add(r)}D=e,mt=[...pt.values()].flatMap(e=>[...e.querySelectorAll(`[data-param]`)].map(e=>e.dataset.param)),ye=[...qy,...mt];for(let e of mt)_e(e),ft(e);for(let e of Object.keys(i?.notices??{})){let t=K.get(e);t&&!q.has(e)&&ge(e,t,!0)}let a=w(b,Oe,{kind:`all`},ye),o=new Set([...Oe].filter(e=>!mt.includes(e)));for(let e of mt)a.has(e)&&o.add(e);Oe=o;for(let e of t){xe.set(e,Se(e)),r.reset(e);let t=pe.get(e);t&&(t.summary.setAttribute(`aria-expanded`,`false`),t.list.hidden=!0,me(t))}return mt},gt=()=>{let e=G(b);return e===D?[]:ht(e)},Z=0,_t=e=>{et.stop();let t=vy(e);Ch(t),L=null;let n=Z+=1;t.q&&jy(t.q,t.notes).then(e=>{n===Z&&(L=e,Ie())},()=>void 0),b={...b,stitchLayout:`line`,lineSource:`svg`},Me(),je({kind:`select`,key:`stitchLayout`}),ut()},vt=document.querySelector(`#line-svg-file-control`),yt=document.querySelector(`#line-svg-paste-control`);if(!vt||!yt)throw Error(`Missing SVG controls`);vt.addEventListener(`change`,()=>{let e=vt.files?.[0];e&&e.text().then(e=>_t(e),()=>_t(``))}),yt.addEventListener(`input`,()=>_t(yt.value));let bt=document.querySelector(`[data-stretch-to="max"]`),xt=document.querySelector(`[data-stretch-to="min"]`),St=document.querySelector(`[data-sew]`);if(!bt||!xt||!St)throw Error(`Missing stretch animation buttons`);bt.addEventListener(`click`,()=>et.play(py(`stretch`,b))),xt.addEventListener(`click`,()=>et.play(py(`shrink`,b))),St.addEventListener(`click`,()=>et.sew());let Ct=document.querySelector(`[data-reset]`);if(!Ct)throw Error(`Missing reset button`);Ct.addEventListener(`click`,()=>{et.stop(),lv(a),M+=1,b=Ly(``,hh(window.location.search)).params,Le=cy(b),Re=null,h=new Map,A(),Ib(b.background),gt(),Me(),je({kind:`all`}),ut()}),a?.addEventListener(Kg,()=>je()),a&&st(a),window.addEventListener(`resize`,()=>ut()),Lb(window,()=>ut());let wt=async e=>{Ib(b.background),ht(G(b)),Me(),je({kind:`all`});try{await lt(e)}finally{let e=document.querySelector(`details`);e&&(e.open=window.innerWidth>=640)}},Tt=async e=>{for(et.stop(),lv(a);V||B!==null;)B!==null&&(cancelAnimationFrame(B),B=null),V&&await new Promise(e=>rt.push(e));U=!1,ct=!1,Ne!==null&&(clearTimeout(Ne),Ne=null),Pe.length=0,Y=null;let t=e===``||e.startsWith(`?`)?e:`?${e}`;if(history.replaceState(null,``,`${location.pathname}${t}${location.hash}`),M+=1,s!==null){let e=Uy(window.location.search,s);history.replaceState(null,``,`${location.pathname}${Wy(location.search)}${location.hash}`),f(e)}o=hh(window.location.search);let n=Pb(Ly(window.location.search,o).params.material);n&&await n;let i=Ly(window.location.search,o);h=new Map(i.carry);let c=i.params;b=Qh(c),Z+=1,L=null,Ch(null),vt.value=``,yt.value=``,A(),await ee(),Le=cy(b),Re=null,Qg(!1,a),r.resetAll();for(let e of q.values())e.setAttribute(`aria-expanded`,`false`);for(let e of pe.values())e.summary.setAttribute(`aria-expanded`,`false`),e.list.hidden=!0;Oe=new Set,document.activeElement instanceof HTMLElement&&document.activeElement.blur();let l=document.createElement(`span`);l.tabIndex=-1,document.body.prepend(l),l.focus({preventScroll:!0}),l.blur(),l.remove(),window.getSelection()?.removeAllRanges();let u=document.querySelector(`details`);u&&(u.open=!1,u.scrollTop=0),window.scrollTo(0,0),await wt(b!==c)},Et=Promise.resolve();window.__textweavingReopen=e=>{let t=Et.then(()=>Tt(e));return Et=t.catch(()=>void 0),t};let Dt=Pb(b.material);if(Dt){let e=M;if(await Dt,e===M){let e=Ly(window.location.search,o);h=new Map(e.carry),b=Qh(e.params)}}await wt(j)}var Vb=`modulepreload`,Hb=function(e,t){return new URL(e,t).href},Ub={},Wb=function(e){return e.pathname.endsWith(`.css`)},Gb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Kb=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Hb(t,n);let r=s(t),i=Wb(r);return Gb(Ub,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Vb,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},qb={irid:()=>Kb(()=>import(`./irid-DZAU8w_N.js`),__vite__mapDeps([0,1,2,3]),import.meta.url),silk:()=>Kb(()=>import(`./silk-D-YIK0Rs.js`),__vite__mapDeps([4,5,2,3]),import.meta.url),rubber:()=>Kb(()=>import(`./rubber-BrWNhQ-Y.js`),__vite__mapDeps([6,7,3,2]),import.meta.url),neon:()=>Kb(()=>import(`./neon-Bx4cuDcB.js`),__vite__mapDeps([8,9,2,3]),import.meta.url),glass:()=>Kb(()=>import(`./glass-CeISDYPR.js`),__vite__mapDeps([10,11,2,12,13,14,3]),import.meta.url),thinfilm:()=>Kb(()=>import(`./thinfilm-UoWlKFZz.js`),__vite__mapDeps([15,16,2,13,12]),import.meta.url)},Jb=600,Yb=()=>new Promise(e=>requestAnimationFrame(()=>e()));async function Xb(){let e=()=>new Promise(e=>{typeof requestIdleCallback==`function`?requestIdleCallback(()=>e(),{timeout:500}):setTimeout(e,50)});do await e();while(W_())}async function Zb(){let e=window.__textweavingProbe;for(let t=0;t<Jb&&e&&e.firstImageAt()===null;t+=1)await Yb();for(let e of b)!a(e)&&qb[e]&&(await Xb(),await jt(e))}async function Qb(e){let t=Gy(location.search,location.hash,e);t===null?(ph(e),Ot(qb),await Bb(),Zb()):location.replace(t)}export{Qb as t};