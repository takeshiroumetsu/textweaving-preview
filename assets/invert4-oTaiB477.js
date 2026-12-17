import{Ft as e,Nt as t,_t as n}from"./dependencies-BlyNjZbX.js";var r=37297,i=new WeakMap,a=new WeakSet,o=new WeakSet,s=new WeakMap,c=new WeakSet;function l(e){if(s.has(e))return;let t=new Map;s.set(e,t),e.canvas?.addEventListener?.(`webglcontextrestored`,()=>t.clear())}function u(e,t,n){let r=t===e.VERTEX_SHADER?s.get(e):void 0,i=r?.get(n);if(i)return i;let a=e.createShader(t);return a?(e.shaderSource(a,n),e.compileShader(a),r&&(r.set(n,a),c.add(a)),a):null}function d(e){return c.has(e)}function f(e,t){d(t)||e.deleteShader(t)}function p(e){let t=i.get(e);return t===void 0&&(t=e.getExtension(`KHR_parallel_shader_compile`)!==null,i.set(e,t)),t}function m(e){return a.has(e)?!1:p(e)||o.has(e)}function h(e){a.add(e)}function g(e){return a.has(e)}function _(e){o.add(e)}function v(e){return o.has(e)&&!a.has(e)&&!p(e)}var y=!1,b;function x(){if(y)return!1;y=!0;let e=()=>{y=!1};return b===void 0&&(b=typeof MessageChannel==`function`?new MessageChannel:null,b&&(b.port1.onmessage=e)),b?b.port2.postMessage(0):setTimeout(e,0),!0}var S=new WeakSet,C=new WeakMap,w=new WeakSet;function T(e,t){if(v(e)){if(S.has(t))return!0;if(!x())return!1;if(e.getProgramParameter(t,e.LINK_STATUS)===!0)for(let n of C.get(t)??[])e.getShaderParameter(n,e.COMPILE_STATUS)||w.add(t);return S.add(t),!0}return e.getProgramParameter(t,r)===!0}function E(e,t,n,r){let i=e.createProgram();if(!i)return null;let a=[];for(let[r,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=u(e,r,o);if(!t)break;a.push(t),e.attachShader(i,t)}if(a.length!==2){for(let t of a)f(e,t);return e.deleteProgram(i),null}return r(i),C.set(i,a.filter(e=>!d(e))),{program:i,shaders:a}}function D(e,t){return!m(e)||T(e,t.program)}function O(e,t){let{program:n,shaders:r}=t,i=``,a=e.getProgramParameter(n,e.LINK_STATUS);if(!a||w.has(n)){let t=S.has(n)?C.get(n)??r:r;for(let n of t)e.getShaderParameter(n,e.COMPILE_STATUS)||(i||=`shader: ${e.getShaderInfoLog(n)??``}`);i||=a?`shader: compile に失敗`:`program: ${e.getProgramInfoLog(n)??``}`}for(let t of r)f(e,t);return i?(e.deleteProgram(n),{program:null,error:i}):{program:n,error:i}}function k(e,t){let n,r,i=()=>r===void 0&&n!=null,a=()=>{if(r!==void 0)return r;if(!m(e))return r=t.sync(),r;if(n===void 0&&(n=t.start()),n===null)return r=null,r;if(!D(e,n))return;let{program:i,error:a}=O(e,n);return n=void 0,i?(r=t.adopt(i),r):(t.failed?.(a),r=null,r)};return{poll:a,pending:i,settle:()=>(i()&&a(),!i()),peek:()=>r,reset:()=>{n=void 0,r=void 0}}}var A=.001,j=Math.sqrt(3)/2,ee=1e-4;function te(e){return!Number.isFinite(e)||!(e>0)?0:Math.tan(Math.min(e,Math.PI/2))}function ne({z:e,elevation:t,size:n,dir:r,normal:i}){let a=te(n),o=Math.sin(t);if(!(e>0)||!Number.isFinite(e)||!(o>0)||!(a>0))return 0;let s=i.x*r.x+i.y*r.y,c=-i.x*r.y+i.y*r.x,l=e*a/o*Math.sqrt(c*c+s*s/(o*o));return Number.isFinite(l)?l:0}function M(e,t,n){if(!(e>0&&t>0&&n>0)||!Number.isFinite(n))return[0,0];let r=j*(e*t/n);return[r,r/n]}var N=e=>{let t=String(e);return/e/i.test(t)?e.toFixed(20).replace(/0+$/,``):t.includes(`.`)?t:`${t}.0`},P=`
// P125: 足跡の関数(src/render/footprint.ts と同じ式・同じ定数)。
const float PENUMBRA_W_MIN = ${N(A)};
// P87: 画素(1×1 の箱)のうち、画面の向き (a, b)(|n.x|, |n.y|、a ≥ b)の座標が t より小さい部分の面積(台形の分布の累積)。
float pixelBelow(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  float mid = 0.5 * (a - b);
  if (t <= -lo) return 0.0;
  if (t >= lo) return 1.0;
  if (b < ${N(ee)}) return clamp(0.5 + t / a, 0.0, 1.0);
  if (t < -mid) return (t + lo) * (t + lo) / (2.0 * a * b);
  if (t > mid) return 1.0 - (lo - t) * (lo - t) / (2.0 * a * b);
  return 0.5 + t / a;
}
// P125: pixelBelow の原始関数の t ≤ 0 の側。
float pixelBelowIntegralNeg(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  if (t <= -lo) return 0.0;
  if (b < ${N(ee)}) {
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
`,F=`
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
`,re=1e30;function ie(e){return typeof e!=`number`||!Number.isFinite(e)||!(e>0)?0:Math.min(e,re)}function ae(e,t){let n=e.count>0?e.start[e.count]:0,r=t&&t.length>=n*3?t:new Float64Array(n*3),i=e.center,a=e.bandNormal;if(!a)return r.fill(0,0,n*3),r;for(let t=0;t<e.count;t+=1){let n=e.start[t],o=e.start[t+1]-1;for(let e=n;e<=o;e+=1){let t=e>n?e-1:e,s=e<o?e+1:e,c=Math.hypot(i[s*3]-i[t*3],i[s*3+1]-i[t*3+1],i[s*3+2]-i[t*3+2]),l=0,u=0,d=0;Number.isFinite(c)&&c>=1e-12&&(l=(a[s*3]-a[t*3])/c,u=(a[s*3+1]-a[t*3+1])/c,d=(a[s*3+2]-a[t*3+2])/c,Number.isFinite(l)&&Number.isFinite(u)&&Number.isFinite(d)||(l=0,u=0,d=0)),r[e*3]=l,r[e*3+1]=u,r[e*3+2]=d}}return r}var oe=`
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
`,se=.5,ce=.5,le=0,I=1,L=2,ue=3;function R(e,t,n,r){let i=e.band,a=e.bandNormal,o=e.count>0&&i&&a?e.start[e.count]:0,s=Number.isFinite(t)?Math.max(0,t):0,c=ie(n),l=0;if(o>0)for(let t=0;t<e.count;t+=1)l+=Math.max(0,e.start[t+1]-e.start[t]-1);let u=2*l*6,d=2*l*6,f={points:o,thickness:r&&r.thickness.length>=o?r.thickness:new Float64Array(o),position:r&&r.position.length>=24*o?r.position:new Float64Array(24*o),normal:r&&r.normal.length>=24*o?r.normal:new Float64Array(24*o),tangent:r&&r.tangent.length>=24*o?r.tangent:new Float64Array(24*o),across:r&&r.across.length>=8*o?r.across:new Float64Array(8*o),index:r&&r.index.length>=u+d?r.index:new Uint32Array(u+d),faceIndexCount:u,wallIndexCount:d};if(o===0||!i||!a)return f;let p=e.center,{thickness:m,position:h,normal:g,tangent:_,across:v,index:y}=f;v.fill(0,0,8*o);let b=e=>_[(le*o+e)*6],x=e=>_[(le*o+e)*6+1],S=e=>_[(le*o+e)*6+2];for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let e=n;e<=r;e+=1){let t=e>n?e-1:e,i=e<r?e+1:e,a=p[i*3]-p[t*3],s=p[i*3+1]-p[t*3+1],c=p[i*3+2]-p[t*3+2],l=Math.hypot(a,s,c);l>1e-12&&Number.isFinite(l)?(a/=l,s/=l,c/=l):(a=1,s=0,c=0);let u=(le*o+e)*6;_[u]=a,_[u+1]=s,_[u+2]=c}}for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let e=n;e<=r;e+=1){let t=c;if(c>0){let i=e>n?e-1:e,o=e<r?e+1:e,s=Math.hypot(p[o*3]-p[i*3],p[o*3+1]-p[i*3+1],p[o*3+2]-p[i*3+2]);if(s>=1e-12&&Number.isFinite(s)){let n=((b(o)-b(i))*a[e*3]+(x(o)-x(i))*a[e*3+1]+(S(o)-S(i))*a[e*3+2])/s;Number.isFinite(n)&&n>0&&(t=Math.min(c,se/n))}}m[e]=t}if(c>0){for(let e=n+1;e<=r;e+=1){let t=Math.hypot(p[e*3]-p[(e-1)*3],p[e*3+1]-p[(e-1)*3+1],p[e*3+2]-p[(e-1)*3+2]),n=m[e-1]+ce*t;n<m[e]&&(m[e]=n)}for(let e=r-1;e>=n;--e){let t=Math.hypot(p[(e+1)*3]-p[e*3],p[(e+1)*3+1]-p[e*3+1],p[(e+1)*3+2]-p[e*3+2]),n=m[e+1]+ce*t;n<m[e]&&(m[e]=n)}}}let C=(e,t,n,r,i)=>{e[t*3]=n,e[t*3+1]=r,e[t*3+2]=i},w=(e,t,n)=>{e[t*3]=e[n*3],e[t*3+1]=e[n*3+1],e[t*3+2]=e[n*3+2]},T=(e,t,n)=>(e*o+t)*2+n;for(let e=0;e<o;e+=1){let t=p[e*3],n=p[e*3+1],r=p[e*3+2],o=i[e*3]*s,c=i[e*3+1]*s,l=i[e*3+2]*s,u=a[e*3],d=a[e*3+1],f=a[e*3+2],v=m[e],y=b(e),E=x(e),D=S(e);for(let a=0;a<2;a+=1){let s=a===0?1:-1,p=T(I,e,a),m=T(le,e,a);C(h,p,t+s*o,n+s*c,Math.max(0,r+s*l)),C(h,m,t+s*o+v*u,n+s*c+v*d,Math.max(0,r+s*l+v*f)),C(g,p,u,d,f),C(g,m,u,d,f);let _=a===0?L:ue;w(h,T(_,e,0),p),w(h,T(_,e,1),m);for(let t=0;t<2;t+=1)C(g,T(_,e,t),s*i[e*3],s*i[e*3+1],s*i[e*3+2])}for(let t=0;t<4;t+=1)for(let n=0;n<2;n+=1)C(_,T(t,e,n),y,E,D)}let E=0;for(let t of[le,I,L,ue])for(let n=0;n<e.count;n+=1)for(let r=e.start[n];r+1<e.start[n+1];r+=1){let e=T(t,r,0),n=T(t,r,1),i=T(t,r+1,0),a=T(t,r+1,1);y[E]=e,y[E+1]=n,y[E+2]=i,y[E+3]=i,y[E+4]=n,y[E+5]=a,E+=6}return f}var z=1e6,de=e=>Number.isInteger(e)?`${e}.0`:String(e),fe=`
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
  return ${de(j)} * shadowLightImage(z, n, penumbra);
}

float shadowBlurPx(float z, vec2 n, vec4 penumbra, float px) {
  return px > 0.0 ? min(shadowBoxHalfWidth(z, n, penumbra) * px, ${de(z)}) : 0.0;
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
`,B=`// P125: 影の被覆 = 硬い帯を画素の箱と光源の像の箱(半幅 vBlurPx)で畳んだ面積。w < PENUMBRA_W_MIN では edgeCoverage と同じ式。
float shadowCoverage() {
  vec2 grad = vec2(dFdx(vAcrossPx), dFdy(vAcrossPx));
  float gradLength = length(grad);
  vec2 axis = gradLength > 1e-6 ? abs(grad / gradLength) : vec2(1.0, 0.0);
  float wide = max(axis.x, axis.y);
  float thin = min(axis.x, axis.y);
  return penumbraCoverage(vAcrossPx, vRadiusPx, vBlurPx, wide, thin);
}`;function pe(e){let r=e.shade,i=typeof r==`number`&&Number.isFinite(r)?Math.min(1,Math.max(0,r)):n,a=e.shadow?.strength,o=typeof a==`number`&&Number.isFinite(a)?Math.max(0,a):1,s=Math.min(1,o*i),c=e.material,l=c?t(c.name)?.traits?.shadowClear?.(c):void 0;return{k:i,sigma:o,kappa:s,kappaDark:Math.min(1,Math.max(0,s*(1-(typeof l==`number`&&Number.isFinite(l)?l:0))))}}function me(e,t){let n=1-t.kappaDark;return[e[0]*n,e[1]*n,e[2]*n,1]}function V(e,t){let n=Math.cos(e),r=Math.sin(e),i=Math.cos(t),a=Math.sin(t);return new Float64Array([i,-a,0,n*a,n*i,-r,r*a,r*i,n])}function he(e){return e===void 0||e.tilt===0&&e.turn===0&&(e.zoom===void 0||e.zoom===1)}function H(e){let t=Math.log2(e);if(!Number.isInteger(e)||e<1||!Number.isInteger(t)||t>30)throw Error(`表の texture の幅は正の整数の 2 の冪であること: ${e}`);return{mask:e-1,shift:t}}var ge=7,_e=Float32Array.BYTES_PER_ELEMENT,U=`#version 300 es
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
}`,ve=`#version 300 es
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
}`,W=1024,{mask:ye,shift:G}=H(W),K=16384,be=6,q=`#version 300 es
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
  return texelFetch(table, ivec2(texel & ${ye}, texel >> ${G}), 0);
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
  bool transmitting = uThick.w > 0.5;
  vNormal = wall ? (face == 2 ? b : -b) : (transmitting && face == 1 ? -p2.xyz : p2.xyz);
  float across0 = face == 0 || face == 2 ? 1.0 : -1.0;
  vAcross = transmitting ? (side == 0 ? across0 : -across0) : 0.0;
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
}`,J=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,xe=`
const float BOX_FLOAT_MAX = 3.4e38;
out vec4 outColor;
vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${ye}, texel >> ${G}), 0);
}
int boxFragmentTexel() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  return p.y * ${W} + p.x;
}
// Math.hypot の写し(大きな成分の 2 乗で溢れない)。成分に有限でない数があれば有限でない数か NaN を返す。
float boxLength(vec3 v) {
  float m = max(max(abs(v.x), abs(v.y)), abs(v.z));
  return m > 0.0 && m <= BOX_FLOAT_MAX ? m * length(v / m) : m;
}
bool boxFinite3(vec3 v) {
  return abs(v.x) <= BOX_FLOAT_MAX && abs(v.y) <= BOX_FLOAT_MAX && abs(v.z) <= BOX_FLOAT_MAX;
}
`,Se=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform int uTexels;
uniform float uDepth;
uniform float uRho;
${xe}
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
}`,Ce=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxValues;
uniform highp sampler2D uBoxSpan;
uniform int uCount;
uniform int uStride;
uniform float uSlope;
${xe}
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
}`,we=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxSpan;
uniform int uTexels;
uniform float uHalfWidth;
${xe}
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
}`,Y=32,Te=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxCorners;
uniform int uCount;
uniform vec4 uRow;
uniform int uFinal;
uniform float uSlotSign;
${xe}
void main() {
  ivec2 o = ivec2(gl_FragCoord.xy);
  float infinity = uintBitsToFloat(0x7f800000u);
  float z = 0.0;
  float hi = -infinity;
  float lo = infinity;
  for (int dy = 0; dy < ${Y}; dy++) {
    int row = (o.y * ${Y} + dy) * ${W} + o.x * ${Y};
    if (row >= uCount) break;
    for (int dx = 0; dx < ${Y}; dx++) {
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
}`,Ee=`#version 300 es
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
  for (int dy = 0; dy < ${Y}; dy++) {
    int y = o.y * ${Y} + dy;
    if (y >= uSize.y) break;
    for (int dx = 0; dx < ${Y}; dx++) {
      int x = o.x * ${Y} + dx;
      if (x >= uSize.x) break;
      vec4 v = texelFetch(uBoxStage, ivec2(x, y), 0);
      if (v.x > z) z = v.x;
      if (v.y > hi) hi = v.y;
      if (v.z < lo) lo = v.z;
    }
  }
  outColor = vec4(z, hi, lo, uFinal == 1 ? uSlotSign : 0.0);
}`,De=`#version 300 es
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
}`,Oe=`#version 300 es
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
}`,X=`#version 300 es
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
${P}
// P122: 板の透過(src/render/plate.ts の PLATE_GLSL = plateTransmittance の写し)。
${F}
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
}`;function ke(e,t=U,n=X,r){let i=(t,n)=>{let i=u(e,t,n);if(!i)throw Error(`Unable to create WebGL band shader`);if(!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(i)??`WebGL band shader compilation failed`;throw f(e,i),r?.add(n),Error(t)}return i},a=i(e.VERTEX_SHADER,t),o;try{o=i(e.FRAGMENT_SHADER,n)}catch(t){throw f(e,a),t}let s=e.createProgram();if(!s)throw f(e,a),e.deleteShader(o),Error(`Unable to create WebGL band program`);if(e.attachShader(s,a),e.attachShader(s,o),e.linkProgram(s),f(e,a),e.deleteShader(o),!e.getProgramParameter(s,e.LINK_STATUS)){let t=e.getProgramInfoLog(s)??`WebGL band program link failed`;throw e.deleteProgram(s),Error(t)}return s}function Ae(e,t,n){let r=u(e,e.VERTEX_SHADER,t),i=u(e,e.FRAGMENT_SHADER,n),a=r&&i?e.createProgram():null;if(!r||!i||!a)throw r&&f(e,r),i&&e.deleteShader(i),Error(`Unable to create WebGL band program`);return e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),{program:a,vertex:r,fragment:i,vertexSource:t,fragmentSource:n}}function je(e,t,n){let{program:r,vertex:i,fragment:a}=t,o=e.getProgramParameter(r,e.LINK_STATUS),s=``;if(!o){for(let[r,o]of[[i,t.vertexSource],[a,t.fragmentSource]])e.getShaderParameter(r,e.COMPILE_STATUS)||(n.add(o),s||=e.getShaderInfoLog(r)??``);s||=e.getProgramInfoLog(r)??``}if(f(e,i),e.deleteShader(a),!o)throw e.deleteProgram(r),Error(s||`WebGL band program link failed`);return r}function Me(e,t){f(e,t.vertex),e.deleteShader(t.fragment),e.deleteProgram(t.program)}var Z=t=>e(t)?.band?.opaque,Ne=e=>Z(e)!==void 0,Pe=e=>e.vertex===`tangent`?ve:De,Fe=e=>e.fragment===`core-rubber`?Oe:e.fragment,Ie=Math.PI/4,Le=-Math.SQRT1_2,Re=-Math.SQRT1_2,ze=1.5,Be=1e6,Ve=1e30,He=e=>Number.isInteger(e)?`${e}.0`:String(e),Ue=`#version 300 es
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
${fe}

vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${ye}, texel >> ${G}), 0);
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
  float fringe = ppw > 0.0 ? min(${He(ze)} / ppw, SHADOW_SHIFT_MAX) : 0.0;
  float blurLimit = ppw > 0.0 ? min(${He(Be)} / ppw, SHADOW_SHIFT_MAX) : SHADOW_SHIFT_MAX;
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
}`,We=[Se,Ce,we,Te,Ee];function Ge(t,n=!1){let r=t.getExtension(`KHR_parallel_shader_compile`)!==null||v(t),i=(e,n)=>{let r=t.getUniformLocation(e,n);if(r===null)throw Error(`WebGL band uniform ${n} is unavailable`);return r},a=e=>{let t=t=>i(e,t);return{program:e,view:t(`uView`),proj:t(`uProj`),shadow:t(`uShadow`),shadowColor:t(`uShadowColor`),shadowAlpha:t(`uShadowAlpha`),cloth:t(`uCloth`),fill:t(`uFill`),front:t(`uFront`),back:t(`uBack`),light:t(`uLight`),viewDir:t(`uViewDir`),ambient:t(`uAmbient`),diffuse:t(`uDiffuse`),plate:t(`uPlate`)}},o=n?void 0:a(ke(t)),s=t.createVertexArray(),c=t.createBuffer(),l=t.createBuffer(),u=t.createBuffer();if(!s||!c||!l||!u)throw Error(`Unable to create WebGL band buffers`);t.bindVertexArray(s),t.bindBuffer(t.ARRAY_BUFFER,c),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,l);for(let e=0;e<4;e+=1)t.enableVertexAttribArray(e);t.bindVertexArray(null);let d=new Float32Array,f=new Float32Array,p=new Float64Array,m=new Float64Array,h=new Float32Array(16),g=new Float32Array(16),_=0,y=-1,b=-1,x,S=e=>{let n=ge*_e,r=e*n;t.bindBuffer(t.ARRAY_BUFFER,c),t.vertexAttribPointer(0,3,t.FLOAT,!1,n,r),t.vertexAttribPointer(1,3,t.FLOAT,!1,n,r+3*_e),t.vertexAttribPointer(2,1,t.FLOAT,!1,n,r+6*_e),t.bindBuffer(t.ARRAY_BUFFER,u),t.vertexAttribPointer(3,1,t.FLOAT,!1,_e,e*_e)},C=new Map,w=new Set,E=(e,t)=>`${e}\u0000${t}`,D=(e,n)=>{let r=E(e,n);if(!(C.has(r)||w.has(e)||w.has(n)))try{C.set(r,Ae(t,e,n))}catch{}},O=(e,n)=>{let r=E(e,n),i=C.get(r);if(i)return C.delete(r),je(t,i,w);if(w.has(e)||w.has(n))throw Error(`WebGL band shader compilation failed`);return ke(t,e,n,w)},k=(e,n)=>{let r=E(e,n),i=C.get(r);return i?(C.delete(r),je(t,i,w)):ke(t,e,n)},A=()=>(o??=a(k(U,X)),o),ee=(e,n)=>{let r=E(e,n),i=C.get(r);i&&(C.delete(r),Me(t,i))},M=new Float32Array,N=(e,t,n)=>({program:n,view:t(`uView`),proj:t(`uProj`),front:t(`uFront`),back:t(`uBack`),light:e.unlit?void 0:t(`uLight`),eye:t(`uEye`),ambient:e.unlit?void 0:t(`uAmbient`),diffuse:e.unlit?void 0:t(`uDiffuse`),locs:e.uniforms.map(t)}),P=new Map,F=new Set,re=e=>{if(e===void 0)return;let n=Z(e);if(!n)return;let r=P.get(e);if(r||F.has(e))return r;let a;try{a=k(Pe(n),Fe(n))}catch{F.add(e);return}let o;if(n.tangent){let n=t.createBuffer();if(!n){t.deleteProgram(a),F.add(e);return}o=n}let s;try{s=N(n,e=>i(a,e),a)}catch{o&&t.deleteBuffer(o),t.deleteProgram(a),F.add(e);return}return o&&(s.tangentBuffer=o),P.set(e,s),s},ae=e=>e!==void 0&&P.has(e),oe=e=>F.has(e),le=e=>e&&re(e.name)?e.name:`standard`,I=0,L=-1,ue=new Float64Array,R=new Float64Array,z=new Float64Array,de=new Float64Array,fe=!1,B=(e,t,n)=>{for(let r=0;r<n;r+=1)if(!Object.is(e[r],t[r]))return!1;return!0},V=(e,t,n)=>{let r=e.length>=n?e:new Float64Array(n);for(let e=0;e<n;e+=1)r[e]=t[e];return r},H=e=>{let t=e.count>0?e.start[e.count]:0,n=e.band,r=e.bandNormal,i=n!==void 0&&r!==void 0;L===e.count&&fe===i&&B(ue,e.start,e.count+1)&&B(R,e.center,t*3)&&(!i||B(z,n,t*3)&&B(de,r,t*3))||(I+=1,L=e.count,fe=i,ue=V(ue,e.start,e.count+1),R=V(R,e.center,t*3),i&&(z=V(z,n,t*3),de=V(de,r,t*3)))},ve=0,ye,G=-1,xe=e=>{G!==ve&&(G=ve,H(e))},De=!1,He,Ge=!1,Q,Ke=!1,$,qe=!1,Je=new Map,Ye=new Set,Xe=(e,n)=>{let r;try{r=O(q,e)}catch{return}try{return n(e=>i(r,e),r)}catch{t.deleteProgram(r);return}},Ze=e=>({faceBase:e(`uFaceBase`),points:e(`uBoxPoints`),values:e(`uBoxValues`),corners:e(`uBoxCorners`),range:e(`uBoxRange`)}),Qe=()=>(Q||Ke||(Q=Xe(X,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),shadow:e(`uShadow`),shadowColor:e(`uShadowColor`),shadowAlpha:e(`uShadowAlpha`),cloth:e(`uCloth`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),viewDir:e(`uViewDir`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),box:Ze(e)})),Ke=!Q),Q),$e=e=>(t,n)=>({...N(e,t,n),box:Ze(t)}),et=()=>($||qe||($=Xe(Oe,$e({uniforms:[`uRubber`]})),qe=!$),$),tt=e=>{let t=Z(e);if(!t)return;if(t.fragment===`core-rubber`)return et();let n=Je.get(e);if(n||Ye.has(e))return n;let r=Xe(t.fragment,$e(t));return r?Je.set(e,r):Ye.add(e),r},nt=e=>Z(e)?.fragment===`core-rubber`?$:Je.get(e),rt=e=>Z(e)?.fragment===`core-rubber`?$!==void 0||qe:Je.has(e)||Ye.has(e),it,at=!1,ot=()=>{if(it||at)return it;let e;try{e=O(Ue,X)}catch{at=!0;return}let n=t=>i(e,t);try{it={program:e,view:n(`uView`),proj:n(`uProj`),shadow:n(`uShadow`),shadowColor:n(`uShadowColor`),shadowAlpha:n(`uShadowAlpha`),cloth:n(`uCloth`),front:n(`uFront`),back:n(`uBack`),light:n(`uLight`),viewDir:n(`uViewDir`),ambient:n(`uAmbient`),diffuse:n(`uDiffuse`),plate:n(`uPlate`),points:n(`uBoxPoints`),corners:n(`uBoxCorners`),range:n(`uBoxRange`),shadowLight:n(`uShadowLight`),shadowLens:n(`uShadowLens`)}}catch{t.deleteProgram(e),at=!0;return}return it},st=(e,t=!1,n=[])=>{let r=(e,t)=>{n.push([e,t])},i=e===null?void 0:Z(e);if(i&&e!==null&&!rt(e)&&r(q,Fe(i)),e===`standard`&&!Q&&!Ke&&r(q,X),e!==`standard`||t||$||qe||r(q,Oe),!He&&!Ge)for(let e of We)r(J,e);return!it&&!at&&r(Ue,X),n},ct=(e,t=!1,n)=>{for(let[r,i]of st(e,t,n))D(r,i)},lt=e=>{let t=[],n=e===null?void 0:Z(e);if(n&&e!==null&&!rt(e)&&t.push([q,Fe(n)]),e===`standard`&&!Q&&!Ke&&t.push([q,X]),!He&&!Ge)for(let e of We)t.push([J,e]);return!it&&!at&&t.push([Ue,X]),t},ut=e=>{for(let[t,n]of lt(e))D(t,n)},dt=(e,n)=>{let r=C.get(E(e,n));return r!==void 0&&!T(t,r.program)},ft=e=>{for(let[t,n]of e)D(t,n);let t=!1;for(let[n,r]of e)dt(n,r)&&(t=!0);return t},pt=!1,mt,ht,gt,_t=(e,n,r)=>{if(!r||n||Ge||at||Ke||qe||F.size>0||Ye.size>0||!t.getExtension(`EXT_color_buffer_float`)||r.forceAlphaShadow===!0||!e.background)return!0;let i=r.color(e.background),a=me(i,pe(e)),o=[0,1,2].every(e=>a[e]<=i[e]),s=[0,1,2].every(e=>a[e]>=i[e]);return!(i[3]>=1&&(o||s))},vt=(e,t,n)=>{let r=t?.name,i=[],a=Ht(r),s=!o&&_t(e,a,n);s&&i.push([U,X]);let c=r===void 0?void 0:Z(r);c&&r!==void 0&&!ae(r)&&!oe(r)&&i.push([Pe(c),Fe(c)]);let l=a?.baseSource();if(l&&i.push(l),ft(i))return!1;s&&A(),c&&re(r),a?.ensureBase();let u=!(ie(e.band?.thickness)>0),d=[];if(a&&t)a.baseReady()?u?d.push(...lt(null),...a.flatSources(e,t)):d.push(...st(null,!1,a.boxSources(a.wantsScatter(e)))):u&&d.push(...lt(`standard`));else{let e=r!==void 0&&ae(r)?r:`standard`;d.push(...u?lt(e):st(e))}return!ft(d)},yt=e=>{if(!r)return!1;let n=(e,n)=>{let r=C.get(E(e,n));return r!==void 0&&!T(t,r.program)},i=e===null?void 0:Z(e);return i&&e!==null&&!rt(e)&&n(q,Fe(i))||e===`standard`&&!Q&&!Ke&&n(q,X)||!He&&!Ge&&We.some(e=>n(J,e))?!0:!it&&!at&&n(Ue,X)},bt=()=>{if(He||Ge)return He;if(!t.getExtension(`EXT_color_buffer_float`)){for(let e of We)ee(J,e);Ge=!0;return}let e=[],n=(n,r)=>{let i=O(J,n);return e.push(i),{program:i,u:Object.fromEntries(r.map(e=>[e,t.getUniformLocation(i,e)]))}},r;try{r={valuesPass:n(Se,[`uBoxPoints`,`uTexels`,`uDepth`,`uRho`]),spanPass:n(Ce,[`uBoxPoints`,`uBoxValues`,`uBoxSpan`,`uCount`,`uStride`,`uSlope`]),cornerPass:n(we,[`uBoxPoints`,`uBoxSpan`,`uTexels`,`uHalfWidth`]),reduceFirst:n(Te,[`uBoxCorners`,`uCount`,`uRow`,`uFinal`,`uSlotSign`]),reduceNext:n(Ee,[`uBoxStage`,`uSize`,`uFinal`,`uSlotSign`])}}catch{for(let n of e)t.deleteProgram(n);for(let e of We)ee(J,e);Ge=!0;return}let i=t.createVertexArray(),a=t.createVertexArray(),o=t.createFramebuffer(),c=Array.from({length:10},()=>t.createTexture());if(!i||!a||!o||c.some(e=>!e)){i&&t.deleteVertexArray(i),a&&t.deleteVertexArray(a),o&&t.deleteFramebuffer(o);for(let e of c)e&&t.deleteTexture(e);for(let n of e)t.deleteProgram(n);Ge=!0;return}t.bindVertexArray(i),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,l),t.activeTexture(xt[0]);for(let e of c)t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST);t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindVertexArray(s);let u=c,d=e=>({texture:u[e],width:0,rows:0}),f=Number(t.getParameter(t.MAX_TEXTURE_SIZE));return He={vao:i,points:{textures:u.slice(0,3),rows:[0,0,0],turn:2,texels:3,data:new Float32Array},values:d(3),corners:d(4),range:d(5),spans:[d(6),d(7)],stages:[d(8),d(9)],framebuffer:o,passVao:a,...r,maxRows:Number.isFinite(f)&&f>0?Math.min(f,K):K},He},xt=[t.TEXTURE6,t.TEXTURE7,t.TEXTURE8,t.TEXTURE9],St=(e,n,r)=>{e.turn=(e.turn+1)%3;let i=e.texels===0?1:W;t.activeTexture(xt[n]),t.bindTexture(t.TEXTURE_2D,e.textures[e.turn]),e.rows[e.turn]!==r&&(t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,i,r,0,t.RGBA,t.FLOAT,null),e.rows[e.turn]=r),t.texSubImage2D(t.TEXTURE_2D,0,0,0,i,r,t.RGBA,t.FLOAT,e.data,0)},Ct=(e,t)=>Math.max(1,Math.ceil(e*t/W)),wt=(e,t)=>{let n=4*W*t;return e.data.length<n&&(e.data=new Float32Array(n)),e.data},Tt=(e,n,r)=>{(e.width!==n||e.rows!==r)&&(t.activeTexture(xt[0]),t.bindTexture(t.TEXTURE_2D,e.texture),t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,n,r,0,t.RGBA,t.FLOAT,null),e.width=n,e.rows=r)},Et=-1,Dt=NaN,Ot=NaN,kt=0,At=e=>{let t=0;for(let n=0;n<e.count;n+=1)t=Math.max(t,e.start[n+1]-e.start[n]);let n=0;for(;2**n<t;)n+=1;return n},jt=(e,n,r,i,a,o,s,c,l)=>{xe(n);let u=n.band,d=n.bandNormal,f=n.center,p=1/(n.count+1),m=Et===I&&Object.is(Dt,i)&&Object.is(Ot,a)&&kt===r,h=Ct(1,r);if(!m){let t=wt(e.points,Ct(3,r));for(let e=0;e<n.count;e+=1){let r=n.start[e],i=n.start[e+1]-1,a=1-(e+1)*p;for(let e=r;e<=i;e+=1){for(let n=0;n<3;n+=1)t[e*12+n]=f[e*3+n],t[e*12+4+n]=u[e*3+n],t[e*12+8+n]=d[e*3+n];t[e*12+3]=r,t[e*12+7]=i,t[e*12+11]=a}}St(e.points,0,Ct(3,r)),Tt(e.values,W,Ct(2,r)),Tt(e.corners,W,Ct(4,r)),Tt(e.spans[0],W,h),Tt(e.spans[1],W,h)}let g=[],_=Math.ceil(W/Y),v=Math.ceil(h/Y);for(g.push([_,v]);_>1||v>1;)_=Math.ceil(_/Y),v=Math.ceil(v/Y),g.push([_,v]);let y=g.length-1,b=t=>t===y?e.range:e.stages[t&1];g.forEach(([e,t],n)=>Tt(b(n),e,t));let x=(e,n)=>{t.activeTexture(xt[e]),t.bindTexture(t.TEXTURE_2D,n)},S=e=>{t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.texture,0),t.viewport(0,0,e.width,e.rows)},C=(e,n,r)=>{t.useProgram(e.program),r(e.u),S(n),t.drawArrays(t.TRIANGLES,0,3)};t.bindFramebuffer(t.FRAMEBUFFER,e.framebuffer),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.bindVertexArray(e.passVao);let w=e.points.textures[e.points.turn];if(!m){let o=ie(a);x(0,w),C(e.valuesPass,e.values,e=>{t.uniform1i(e.uBoxPoints,be),t.uniform1i(e.uTexels,2*r),t.uniform1f(e.uDepth,o),t.uniform1f(e.uRho,se)}),x(1,e.values.texture);let s=At(n),c=1;for(let n=-1;n<s;n+=1){let i=1-c;x(2,e.spans[c].texture),C(e.spanPass,e.spans[i],e=>{t.uniform1i(e.uBoxPoints,be),t.uniform1i(e.uBoxValues,7),t.uniform1i(e.uBoxSpan,8),t.uniform1i(e.uCount,r),t.uniform1i(e.uStride,n<0?0:2**n),t.uniform1f(e.uSlope,ce)}),c=i}x(2,e.spans[c].texture),C(e.cornerPass,e.corners,e=>{t.uniform1i(e.uBoxPoints,be),t.uniform1i(e.uBoxSpan,8),t.uniform1i(e.uTexels,4*r),t.uniform1f(e.uHalfWidth,i)}),Et=I,Dt=i,Ot=a,kt=r}let T=o?p:-p;x(2,e.corners.texture),C(e.reduceFirst,b(0),e=>{t.uniform1i(e.uBoxCorners,8),t.uniform1i(e.uCount,r),t.uniform4f(e.uRow,s[2],s[6],s[10],s[14]),t.uniform1i(e.uFinal,+(y===0)),t.uniform1f(e.uSlotSign,T)});for(let n=1;n<=y;n+=1){let r=b(n-1);x(3,r.texture),C(e.reduceNext,b(n),e=>{t.uniform1i(e.uBoxStage,9),t.uniform2i(e.uSize,r.width,r.rows),t.uniform1i(e.uFinal,+(n===y)),t.uniform1f(e.uSlotSign,T)})}t.bindFramebuffer(t.FRAMEBUFFER,l??null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.enable(t.BLEND),c&&t.enable(t.DEPTH_TEST),x(0,w),x(1,e.values.texture),x(2,e.corners.texture),x(3,e.range.texture),t.activeTexture(t.TEXTURE0),Mt=[w,e.values.texture,e.corners.texture,e.range.texture]},Mt=[],Nt=()=>{Mt.forEach((e,n)=>{t.activeTexture(xt[n]),t.bindTexture(t.TEXTURE_2D,e)}),t.activeTexture(t.TEXTURE0)},Pt=()=>{for(let e=0;e<4;e+=1)t.activeTexture(xt[e]),t.bindTexture(t.TEXTURE_2D,null);t.activeTexture(t.TEXTURE0)},Ft=(e,n)=>{t.uniform1i(e.points,be),t.uniform1i(e.values,7),t.uniform1i(e.corners,8),t.uniform1i(e.range,9),t.uniform1i(e.faceBase,n)},It=(e,t)=>{if(e.count!==y||t!==b||!x)return!1;if(x===e.start)return!0;for(let t=0;t<=e.count;t+=1)if(x[t]!==e.start[t])return!1;return!0},Lt=(e,n)=>{let r=0;for(let t=0;t<e.count;t+=1)r+=Math.max(0,e.start[t+1]-e.start[t]-1);let i=new Uint32Array(r*6),a=0;for(let t=0;t<e.count;t+=1)for(let n=e.start[t];n+1<e.start[t+1];n+=1){let e=n*2;i[a]=e,i[a+1]=e+1,i[a+2]=e+2,i[a+3]=e+2,i[a+4]=e+1,i[a+5]=e+3,a+=6}t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,l),t.bufferData(t.ELEMENT_ARRAY_BUFFER,i,t.STATIC_DRAW),_=a,y=e.count,b=n,x=Uint32Array.from(e.start.subarray(0,e.count+1))},Rt=(e,n,r,i,a,o,s)=>{let c=n.light?.size??0,l={x:a,y:o},u=t.drawingBufferWidth,f=t.drawingBufferHeight,h=r.view,g=r.proj,_=(e,t,n,r)=>{let i=0;for(let a=0;a<4;a+=1){let o=g[a*4+e];o!==0&&(i+=o*(h[a]*t+h[4+a]*n+h[12+a]*r))}return i},v=(e,t,n,r)=>{let i=_(0,e,t,1),a=_(1,e,t,1),o=Math.max(_(3,e,t,1),1e-6),s=_(0,n,r,0),c=_(1,n,r,0),l=_(3,n,r,0),d=(s*o-i*l)/(o*o)*.5*u,p=(c*o-a*l)/(o*o)*.5*f,m=Math.hypot(d,p);return Number.isFinite(m)?m:0},y=e=>.5*(p[e*4]+p[e*4+2]),b=e=>.5*(p[e*4+1]+p[e*4+3]);for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let e=n;e<=r;e+=1){let t=e>n?e-1:e,a=e<r?e+1:e,o=y(e),u=b(e),f=p[e*4],h=p[e*4+1],g=y(a)-y(t),_=b(a)-b(t),x=Math.hypot(g,_),S=0,C=1;if(x>1e-12)S=-_/x,C=g/x;else{let e=Math.hypot(f-o,h-u);e>1e-12&&(S=(f-o)/e,C=(h-u)/e)}let w=(f-o)*S+(h-u)*C,T=w<0?-1:1,E=T*S,D=T*C;w=Number.isFinite(w)?Math.abs(w):0;let O=v(o,u,E,D),k=O>0?Math.min(ze/O,Ve):0,A=O>0?Math.min(Be/O,Ve):Ve,ee=e=>{let t=ne({z:m[e],elevation:i,size:c,dir:l,normal:{x:E,y:D}}),n=Math.min(j*t,A);return Number.isFinite(n)&&n>0?n:0},te=ee(e*2),M=ee(e*2+1),N=1/0,P=0;if(e>n&&e<r){let e=o-y(t),n=u-b(t),r=y(a)-o,i=b(a)-u;P=e*i-n*r,P!==0&&(N=Math.hypot(e,n)*Math.hypot(r,i)*x/(2*Math.abs(P)))}for(let t=0;t<2;t+=1){let n=t===0?1:-1,r=e*2+t,i=t===0?te:M,a=n*E,o=n*D,c=w+i+k;i>0&&(a*S+o*C)*P>0&&(c=Math.min(c,Math.max(w+k,N)));let l=c-w,u=s+r*ge;d[u]=p[r*2]+a*l,d[u+1]=p[r*2+1]+o*l,d[u+3]=w,d[u+4]=te,d[u+5]=M,d[u+6]=n*c}}}},zt=(e,n,r)=>{let i=n.proj[11];if(i!==0){let a=-r[12],o=-r[13],s=-n.proj[15]/i-r[14];t.uniform4f(e,r[0]*a+r[1]*o+r[2]*s,r[4]*a+r[5]*o+r[6]*s,r[8]*a+r[9]*o+r[10]*s,1)}else t.uniform4f(e,r[2],r[6],r[10],0)},Bt=new Map,Vt={gl:t,baseProgramOf:k,programOf:O,uniformOf:i,createBoxProgram:Xe,boxLocations:Ze,boxSamplers:Ft,rebindBoxUnits:Nt,releaseBoxUnits:Pt,attributes:S,eyeUniform:zt,shapeVersion(e){return xe(e),I}},Ht=t=>{let n=e(t)?.band?.strategy;if(!n)return;let r=Bt.get(n);if(r)return r;let i=n(Vt);return Bt.set(n,i),i},Ut=e=>{let t=bt();return t&&Ct(4,e)<=t.maxRows&&ot()?t:void 0},Wt=(e,n,r)=>{let{box:i,program:a}=e;n===1&&(i.flatThick===void 0&&(i.flatThick=t.getUniformLocation(a,`uThick`)),t.uniform4f(i.flatThick,0,r,0,1)),t.drawElementsInstanced(t.TRIANGLES,_,t.UNSIGNED_INT,0,n),n===1&&i.flatThick&&t.uniform4f(i.flatThick,0,0,0,0)},Gt,Kt,qt,Jt,Yt,Xt,Zt=e=>{let n=Kt??Gt;n&&(t.useProgram(n.program),Xt!==void 0&&n.replayScale===void 0&&(n.replayScale=t.getUniformLocation(n.program,Xt)),n.replayScale&&t.uniform1f(n.replayScale,e),Kt?(t.bindVertexArray(qt),Nt(),Wt(Kt,Jt,Yt),Pt()):(t.bindVertexArray(s),Gt?.tangentBuffer&&t.enableVertexAttribArray(4),t.drawElements(t.TRIANGLES,_,t.UNSIGNED_INT,0),Gt?.tangentBuffer&&t.disableVertexAttribArray(4)),n.replayScale&&t.uniform1f(n.replayScale,0),t.bindVertexArray(null))};return{opaqueUnavailable:e=>oe(e),boxWallUnavailable:()=>De,strategyUnavailable:t=>{let n=e(t)?.band?.strategy;return n!==void 0&&(Bt.get(n)?.unavailable()??!1)},provisional:()=>ye!==void 0,linkSettled:()=>ye===void 0||!yt(ye),warm(e,n){let r=e?.name,i=C.size,a=Ht(r);a?a.baseReady()&&ct(null,!0,a.boxSources(n===!0)):r!==void 0&&Ne(r)?ae(r)?ct(r,!0):oe(r)&&ct(`standard`,!0):ct(`standard`,!0),C.size>i&&t.flush()},ready(e,r,i){return!n||(mt=e,ht=r,gt=i,pt=!vt(e,r,i),pt&&t.flush(),!pt)},pending:()=>pt,settle(){return pt&&mt&&(pt=!vt(mt,ht,gt)),!pt},draw(e,n,r,i,a,o,l){Gt=void 0,Kt=void 0;let v=ie(n.band?.thickness),y=Ht(o?.name);y&&o&&y.begin(n,o,v),De=!1,ye=void 0;let b=e.band,x=e.bandNormal;if(!b||!x||!n.band)return;ve+=1;let C=e.start[e.count],w=Math.max(0,n.band.width)/2,T=n.light?.dir.x??Le,E=n.light?.dir.y??Re,D=n.light?.elevation??Ie,O=Math.tan(D);t.bindVertexArray(s),t.bindBuffer(t.ARRAY_BUFFER,c);let k=C*4*ge;d.length<k&&(d=new Float32Array(k),t.bufferData(t.ARRAY_BUFFER,d.byteLength,t.DYNAMIC_DRAW)),It(e,C)||Lt(e,C);let j=a.view,ee=n.view,ne=he(ee)||ee===void 0;f.length<C*4&&(f=new Float32Array(C*4)),p.length<C*4&&(p=new Float64Array(C*4)),m.length<C*2&&(m=new Float64Array(C*2));let N,P,F,ae,oe=!(v>0);if(oe&&_>0){let e=y?.ensureBase()===!0;e||(N=le(o)),ut(N??null);let t=!1;yt(N??null)?ye=N??null:t=e?!0:N!==void 0&&Ne(N)?tt(N)!==void 0:Qe()!==void 0;let n=t?Ut(C):void 0;e?ae=n:P=n}v>0&&_>0&&(y?y.ensureBase()&&(ct(null,!1,y.boxSources(y.wantsScatter(n))),y.ensureBoxFace()&&(F=Ut(C)),y.boxResult(F!==void 0)):(N=le(o),ct(N),(Ne(N)?tt(N)!==void 0:Qe()!==void 0&&et()!==void 0)&&(P=Ut(C)),De=!P));let se=P??F??ae,ce=!P&&!F;if(ce){let r=0;for(let t=0;t<C;t+=1){let n=e.center[t*3+2]+w;n>r&&(r=n)}let i=1/(e.count+1),o=C*2*ge,s=1/0,c=-1/0;for(let t=0;t<e.count;t+=1){let n=1-(t+1)*i;for(let a=e.start[t];a<e.start[t+1];a+=1){let t=e.center[a*3],l=e.center[a*3+1],u=e.center[a*3+2],h=b[a*3]*w,g=b[a*3+1]*w,_=b[a*3+2]*w;for(let e=0;e<2;e+=1){let v=e===0?1:-1,y=t+v*h,b=l+v*g,S=Math.max(0,u+v*_),w=(a*2+e)*ge,D=o+w,k=S===0?0:S/O;d[w]=y,d[w+1]=b,d[w+2]=S;let A=a*2+e;if(ne)f[A]=n+i*(.5-.45*(r>0?S/r:0));else{let e=j[2]*y+j[6]*b+j[10]*S+j[14];f[A]=e,e<s&&(s=e),e>c&&(c=e)}f[C*2+A]=n+i*.5,p[A*2]=y-T*k,p[A*2+1]=b-E*k,m[A]=S,d[w+3]=x[a*3],d[w+4]=x[a*3+1],d[w+5]=x[a*3+2],d[w+6]=v,d[D+2]=0}}}if(se||Rt(e,n,a,D,T,E,o),!ne&&C>0){let e=c-s,t=Number.isFinite(e)&&e>1e-9?.98/e:0;for(let e=0;e<C*2;e+=1)f[e]=t===0?.5:.01+(c-f[e])*t}k>0&&t.bufferSubData(t.ARRAY_BUFFER,0,d,0,k),t.bindBuffer(t.ARRAY_BUFFER,u),t.bufferData(t.ARRAY_BUFFER,f.subarray(0,C*4),t.DYNAMIC_DRAW)}let I=o?Z(o.name):void 0,L=I?re(o?.name):void 0,ue=y?.prepareFace(F!==void 0)===!0;if((L?.tangentBuffer||ue&&y?.tangent)&&ce){M.length<C*6&&(M=new Float32Array(C*6));for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let t=n;t<=r;t+=1){let i=t>n?t-1:t,a=t<r?t+1:t,o=e.center[a*3]-e.center[i*3],s=e.center[a*3+1]-e.center[i*3+1],c=e.center[a*3+2]-e.center[i*3+2],l=Math.hypot(o,s,c);l>1e-12?(o/=l,s/=l,c/=l):(o=1,s=0,c=0);for(let e=0;e<2;e+=1){let n=(t*2+e)*3;M[n]=o,M[n+1]=s,M[n+2]=c}}}}for(let e=0;e<16;e+=1)h[e]=a.view[e],g[e]=a.proj[e];let R=r(n.background),z=me(R,pe(n)),de=[0,1,2].every(e=>z[e]<=R[e]),fe=[0,1,2].every(e=>z[e]>=R[e]),B=l?.forceAlphaShadow!==!0&&R[3]>=1&&(de||fe),V=y&&o&&ue?y.prepareColors(n.band,o,r):void 0,H=V?.face??r(n.band.front),U=V?.face??(n.band.back===void 0?H:r(n.band.back)),W=V?.shadow??H,G=V?.shadow??U,K=Math.cos(D),q,J=()=>{let e=A();return t.useProgram(e.program),q!==e&&(q=e,t.uniformMatrix4fv(e.view,!1,h),t.uniformMatrix4fv(e.proj,!1,g),t.uniform4f(e.shadowColor,z[0],z[1],z[2],z[3]),t.uniform1f(e.shadowAlpha,1),t.uniform4f(e.cloth,R[0],R[1],R[2],R[3]),t.uniform4f(e.front,W[0],W[1],W[2],W[3]),t.uniform4f(e.back,G[0],G[1],G[2],G[3]),t.uniform3f(e.light,T*K,E*K,Math.sin(D)),t.uniform3f(e.viewDir,j[2],j[6],j[10]),t.uniform1f(e.ambient,i.ambient),t.uniform1f(e.diffuse,i.diffuse)),e};if(t.enable(t.BLEND),t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE),t.enable(t.DEPTH_TEST),t.depthMask(!0),_>0){t.disable(t.DEPTH_TEST);let r=ue&&o&&l?.causticZero!==!0?y:void 0,c=se?it:void 0;if(se&&c){jt(se,e,C,w,v,ne,j,!1,l?.target),t.bindVertexArray(se.vao);let a=c;t.useProgram(a.program),t.uniformMatrix4fv(a.view,!1,h),t.uniformMatrix4fv(a.proj,!1,g),t.uniform4f(a.shadowColor,z[0],z[1],z[2],z[3]),t.uniform1f(a.shadowAlpha,1),t.uniform4f(a.cloth,R[0],R[1],R[2],R[3]),t.uniform4f(a.front,W[0],W[1],W[2],W[3]),t.uniform4f(a.back,G[0],G[1],G[2],G[3]),t.uniform3f(a.light,T*K,E*K,Math.sin(D)),t.uniform3f(a.viewDir,j[2],j[6],j[10]),t.uniform1f(a.ambient,i.ambient),t.uniform1f(a.diffuse,i.diffuse),t.uniform1i(a.points,be),t.uniform1i(a.corners,8),t.uniform1i(a.range,9),t.uniform4f(a.shadowLight,T,E,O,0),t.uniform4f(a.shadowLens,te(n.light?.size??0),Math.sin(D),t.drawingBufferWidth,t.drawingBufferHeight),t.uniform1i(a.shadow,B?1:3),o&&r?.shadowPlate(e,o,a.plate)}else{let n=J();t.uniform1i(n.shadow,B?1:3),S(C*2),o&&r?.shadowPlate(e,o,n.plate)}let u=(e,n)=>{let r=l?.joinShadow;r&&(r({alphaOnly:e,equation:n,cloth:R,shadow:z}),t.bindFramebuffer(t.FRAMEBUFFER,l?.target??null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),se&&c?(t.useProgram(c.program),t.bindVertexArray(se.vao),Nt()):(J(),t.bindVertexArray(s)),t.enable(t.BLEND),t.disable(t.DEPTH_TEST),t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE),t.blendEquation(n),t.colorMask(!e,!e,!e,!0))};if(B)t.blendEquation(de?t.MIN:t.MAX),t.drawElements(t.TRIANGLES,_,t.UNSIGNED_INT,0),u(!1,de?t.MIN:t.MAX),t.blendEquation(t.FUNC_ADD);else{t.colorMask(!1,!1,!1,!0),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.blendEquation(t.MAX),t.drawElements(t.TRIANGLES,_,t.UNSIGNED_INT,0),u(!0,t.MAX),t.blendEquation(t.FUNC_ADD),t.colorMask(!0,!0,!0,!0),t.blendFuncSeparate(t.DST_ALPHA,t.ONE_MINUS_DST_ALPHA,l?.forceAlphaShadow?t.ZERO:t.ONE,l?.forceAlphaShadow?t.ONE:t.ZERO),c&&r&&t.uniform4f(c.plate,0,0,0,0);let e=J();t.uniform1i(e.shadow,2),t.uniform1i(e.fill,1),t.drawArrays(t.TRIANGLES,0,3),t.uniform1i(e.fill,0),t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE)}r&&(t.disableVertexAttribArray(5),c?B&&t.uniform4f(c.plate,0,0,0,0):t.uniform4f(J().plate,0,0,0,0)),ae&&(Pt(),t.bindVertexArray(s)),l?.afterShadow?.(),t.bindVertexArray(s),t.enable(t.DEPTH_TEST),t.clear(t.DEPTH_BUFFER_BIT),t.depthFunc(t.LESS);let d=e=>{t.useProgram(e.program),t.uniformMatrix4fv(e.view,!1,h),t.uniformMatrix4fv(e.proj,!1,g),t.uniform4f(e.front,H[0],H[1],H[2],H[3]),t.uniform4f(e.back,U[0],U[1],U[2],U[3]),e.light&&t.uniform3f(e.light,T*K,E*K,Math.sin(D)),zt(e.eye,a,j),e.ambient&&t.uniform1f(e.ambient,i.ambient),e.diffuse&&t.uniform1f(e.diffuse,i.diffuse)},f=(e,n,r)=>{d(e),n.apply(t,e.locs,r)},p=oe?1:4;if(P){t.bindVertexArray(P.vao);let e=N===void 0?void 0:Z(N),n=e&&N!==void 0?nt(N):void 0;if(e&&n&&o)f(n,e,o),Ft(n.box,0),Wt(n,p,w),l?.replayFace&&(Kt=n,qt=P.vao,Jt=p,Yt=w,Xt=e.replayScaleUniform);else if(Q&&(oe||$)){let e=Q;t.useProgram(e.program),t.uniformMatrix4fv(e.view,!1,h),t.uniformMatrix4fv(e.proj,!1,g),t.uniform4f(e.shadowColor,z[0],z[1],z[2],z[3]),t.uniform1f(e.shadowAlpha,1),t.uniform4f(e.cloth,R[0],R[1],R[2],R[3]),t.uniform4f(e.front,W[0],W[1],W[2],W[3]),t.uniform4f(e.back,G[0],G[1],G[2],G[3]),t.uniform3f(e.light,T*K,E*K,Math.sin(D)),t.uniform3f(e.viewDir,j[2],j[6],j[10]),t.uniform1f(e.ambient,i.ambient),t.uniform1f(e.diffuse,i.diffuse),t.uniform1i(e.shadow,0),Ft(e.box,0),Wt(e,oe?1:2,w),!oe&&$&&(d($),t.uniform3f($.locs[0],0,1,0),Ft($.box,2),t.drawElementsInstanced(t.TRIANGLES,_,t.UNSIGNED_INT,0,2))}Pt()}else I&&L&&o?(f(L,I,o),S(0),L.tangentBuffer&&(t.bindBuffer(t.ARRAY_BUFFER,L.tangentBuffer),t.bufferData(t.ARRAY_BUFFER,M.subarray(0,C*6),t.DYNAMIC_DRAW),t.vertexAttribPointer(4,3,t.FLOAT,!1,3*_e,0),t.enableVertexAttribArray(4)),t.drawElements(t.TRIANGLES,_,t.UNSIGNED_INT,0),L.tangentBuffer&&t.disableVertexAttribArray(4),l?.replayFace&&(Gt=L,Xt=I.replayScaleUniform)):y&&ue&&o?y.drawFace({items:e,points:C,halfWidth:w,indexCount:_,vao:s,boxVao:F?.vao,tangents:M,camera:a,view32:h,proj32:g,lightX:T,lightY:E,elevation:D,lighting:i,cloth:R,front:H,back:U,behind:l?.behind},o):(t.uniform1i(J().shadow,0),S(0),t.drawElements(t.TRIANGLES,_,t.UNSIGNED_INT,0))}else l?.afterShadow?.(),t.bindVertexArray(s);return t.disable(t.DEPTH_TEST),t.bindVertexArray(null),Gt||Kt?Zt:void 0}}}var Q={points:0,shadow:1,lines:2,transmitWindow:3,transmitAbsorb:4,transmitReflect:5},Ke={draw:[Q.points,Q.shadow,Q.lines,Q.transmitWindow,Q.transmitAbsorb,Q.transmitReflect],hairTable:[6,7],hairPrecompute:[8,9,10,11],edgeStats:[12,13,14,15],edgePass:[12,13,14]};function $(e,t){return e[`TEXTURE${t}`]}function qe(e,t){let n=e[0],r=e[1],i=e[2],a=e[3],o=e[4],s=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],m=e[12],h=e[13],g=e[14],_=e[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;if(!Number.isFinite(A)||A===0){t.fill(0),t[0]=t[5]=t[10]=t[15]=1;return}let j=1/A;t[0]=(s*k-c*O+l*D)*j,t[1]=(i*O-r*k-a*D)*j,t[2]=(h*C-g*S+_*x)*j,t[3]=(f*S-d*C-p*x)*j,t[4]=(c*E-o*k-l*T)*j,t[5]=(n*k-i*E+a*T)*j,t[6]=(g*b-m*C-_*y)*j,t[7]=(u*C-f*b+p*y)*j,t[8]=(o*O-s*E+l*w)*j,t[9]=(r*E-n*O-a*w)*j,t[10]=(m*S-h*b+_*v)*j,t[11]=(d*b-u*S-p*v)*j,t[12]=(s*T-o*D-c*w)*j,t[13]=(n*D-r*T+i*w)*j,t[14]=(h*y-m*x-g*v)*j,t[15]=(u*x-d*y+f*v)*j}export{T as A,M as C,O as D,u as E,l as F,E as I,_ as L,D as M,g as N,d as O,f as P,v as R,N as S,h as T,ae as _,q as a,P as b,H as c,pe as d,me as f,oe as g,R as h,$ as i,m as j,k,he as l,B as m,Q as n,ve as o,fe as p,Ke as r,Ge as s,qe as t,V as u,ie as v,te as w,ee as x,j as y};