import{E as e,I as t,S as n,a as r,b as i,d as a,g as o,h as s,o as c,u as l,x as u}from"./invert4-Cg8QpktN.js";import{Tt as d}from"./dependencies-xfix4O2a.js";var f=.001,p=Math.sqrt(3)/2,m=1e-4;function h(e){return!Number.isFinite(e)||!(e>0)?0:Math.tan(Math.min(e,Math.PI/2))}function g({z:e,elevation:t,size:n,dir:r,normal:i}){let a=h(n),o=Math.sin(t);if(!(e>0)||!Number.isFinite(e)||!(o>0)||!(a>0))return 0;let s=i.x*r.x+i.y*r.y,c=-i.x*r.y+i.y*r.x,l=e*a/o*Math.sqrt(c*c+s*s/(o*o));return Number.isFinite(l)?l:0}function _(e,t,n){if(!(e>0&&t>0&&n>0)||!Number.isFinite(n))return[0,0];let r=p*(e*t/n);return[r,r/n]}var v=e=>{let t=String(e);return/e/i.test(t)?e.toFixed(20).replace(/0+$/,``):t.includes(`.`)?t:`${t}.0`},y=`
// P87: 画素(1×1 の箱)のうち、画面の向き (a, b)(|n.x|, |n.y|、a ≥ b)の座標が t より小さい部分の面積(台形の分布の累積)。
float pixelBelow(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  float mid = 0.5 * (a - b);
  if (t <= -lo) return 0.0;
  if (t >= lo) return 1.0;
  if (b < ${v(m)}) return clamp(0.5 + t / a, 0.0, 1.0);
  if (t < -mid) return (t + lo) * (t + lo) / (2.0 * a * b);
  if (t > mid) return 1.0 - (lo - t) * (lo - t) / (2.0 * a * b);
  return 0.5 + t / a;
}
`,b=`
// P125: 足跡の関数(src/render/footprint.ts と同じ式・同じ定数)。
const float PENUMBRA_W_MIN = ${v(f)};${y}\
// P125: pixelBelow の原始関数の t ≤ 0 の側。
float pixelBelowIntegralNeg(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  if (t <= -lo) return 0.0;
  if (b < ${v(m)}) {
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
`,x=`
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
`,S=1e30;function C(e){return typeof e!=`number`||!Number.isFinite(e)||!(e>0)?0:Math.min(e,S)}function w(e,t){let n=e.count>0?e.start[e.count]:0,r=t&&t.length>=n*3?t:new Float64Array(n*3),i=e.center,a=e.bandNormal;if(!a)return r.fill(0,0,n*3),r;for(let t=0;t<e.count;t+=1){let n=e.start[t],o=e.start[t+1]-1;for(let e=n;e<=o;e+=1){let t=e>n?e-1:e,s=e<o?e+1:e,c=Math.hypot(i[s*3]-i[t*3],i[s*3+1]-i[t*3+1],i[s*3+2]-i[t*3+2]),l=0,u=0,d=0;Number.isFinite(c)&&c>=1e-12&&(l=(a[s*3]-a[t*3])/c,u=(a[s*3+1]-a[t*3+1])/c,d=(a[s*3+2]-a[t*3+2])/c,Number.isFinite(l)&&Number.isFinite(u)&&Number.isFinite(d)||(l=0,u=0,d=0)),r[e*3]=l,r[e*3+1]=u,r[e*3+2]=d}}return r}var T=`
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
`,E=.5,D=.5,O=0,k=1,A=2,j=3;function M(e,t,n,r){let i=e.band,a=e.bandNormal,o=e.count>0&&i&&a?e.start[e.count]:0,s=Number.isFinite(t)?Math.max(0,t):0,c=C(n),l=0;if(o>0)for(let t=0;t<e.count;t+=1)l+=Math.max(0,e.start[t+1]-e.start[t]-1);let u=2*l*6,d=2*l*6,f={points:o,thickness:r&&r.thickness.length>=o?r.thickness:new Float64Array(o),position:r&&r.position.length>=24*o?r.position:new Float64Array(24*o),normal:r&&r.normal.length>=24*o?r.normal:new Float64Array(24*o),tangent:r&&r.tangent.length>=24*o?r.tangent:new Float64Array(24*o),across:r&&r.across.length>=8*o?r.across:new Float64Array(8*o),index:r&&r.index.length>=u+d?r.index:new Uint32Array(u+d),faceIndexCount:u,wallIndexCount:d};if(o===0||!i||!a)return f;let p=e.center,{thickness:m,position:h,normal:g,tangent:_,across:v,index:y}=f;v.fill(0,0,8*o);let b=e=>_[(O*o+e)*6],x=e=>_[(O*o+e)*6+1],S=e=>_[(O*o+e)*6+2];for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let e=n;e<=r;e+=1){let t=e>n?e-1:e,i=e<r?e+1:e,a=p[i*3]-p[t*3],s=p[i*3+1]-p[t*3+1],c=p[i*3+2]-p[t*3+2],l=Math.hypot(a,s,c);l>1e-12&&Number.isFinite(l)?(a/=l,s/=l,c/=l):(a=1,s=0,c=0);let u=(O*o+e)*6;_[u]=a,_[u+1]=s,_[u+2]=c}}for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let e=n;e<=r;e+=1){let t=c;if(c>0){let i=e>n?e-1:e,o=e<r?e+1:e,s=Math.hypot(p[o*3]-p[i*3],p[o*3+1]-p[i*3+1],p[o*3+2]-p[i*3+2]);if(s>=1e-12&&Number.isFinite(s)){let n=((b(o)-b(i))*a[e*3]+(x(o)-x(i))*a[e*3+1]+(S(o)-S(i))*a[e*3+2])/s;Number.isFinite(n)&&n>0&&(t=Math.min(c,E/n))}}m[e]=t}if(c>0){for(let e=n+1;e<=r;e+=1){let t=Math.hypot(p[e*3]-p[(e-1)*3],p[e*3+1]-p[(e-1)*3+1],p[e*3+2]-p[(e-1)*3+2]),n=m[e-1]+D*t;n<m[e]&&(m[e]=n)}for(let e=r-1;e>=n;--e){let t=Math.hypot(p[(e+1)*3]-p[e*3],p[(e+1)*3+1]-p[e*3+1],p[(e+1)*3+2]-p[e*3+2]),n=m[e+1]+D*t;n<m[e]&&(m[e]=n)}}}let w=(e,t,n,r,i)=>{e[t*3]=n,e[t*3+1]=r,e[t*3+2]=i},T=(e,t,n)=>{e[t*3]=e[n*3],e[t*3+1]=e[n*3+1],e[t*3+2]=e[n*3+2]},M=(e,t,n)=>(e*o+t)*2+n;for(let e=0;e<o;e+=1){let t=p[e*3],n=p[e*3+1],r=p[e*3+2],o=i[e*3]*s,c=i[e*3+1]*s,l=i[e*3+2]*s,u=a[e*3],d=a[e*3+1],f=a[e*3+2],v=m[e],y=b(e),C=x(e),E=S(e);for(let a=0;a<2;a+=1){let s=a===0?1:-1,p=M(k,e,a),m=M(O,e,a);w(h,p,t+s*o,n+s*c,Math.max(0,r+s*l)),w(h,m,t+s*o+v*u,n+s*c+v*d,Math.max(0,r+s*l+v*f)),w(g,p,u,d,f),w(g,m,u,d,f);let _=a===0?A:j;T(h,M(_,e,0),p),T(h,M(_,e,1),m);for(let t=0;t<2;t+=1)w(g,M(_,e,t),s*i[e*3],s*i[e*3+1],s*i[e*3+2])}for(let t=0;t<4;t+=1)for(let n=0;n<2;n+=1)w(_,M(t,e,n),y,C,E)}let N=0;for(let t of[O,k,A,j])for(let n=0;n<e.count;n+=1)for(let r=e.start[n];r+1<e.start[n+1];r+=1){let e=M(t,r,0),n=M(t,r,1),i=M(t,r+1,0),a=M(t,r+1,1);y[N]=e,y[N+1]=n,y[N+2]=i,y[N+3]=i,y[N+4]=n,y[N+5]=a,N+=6}return f}var N=1e6,P=e=>Number.isInteger(e)?`${e}.0`:String(e),F=`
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
  return ${P(p)} * shadowLightImage(z, n, penumbra);
}

float shadowBlurPx(float z, vec2 n, vec4 penumbra, float px) {
  return px > 0.0 ? min(shadowBoxHalfWidth(z, n, penumbra) * px, ${P(N)}) : 0.0;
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
`,ee=`// P125: 影の被覆 = 硬い帯を画素の箱と光源の像の箱(半幅 vBlurPx)で畳んだ面積。w < PENUMBRA_W_MIN では edgeCoverage と同じ式。
float shadowCoverage() {
  vec2 grad = vec2(dFdx(vAcrossPx), dFdy(vAcrossPx));
  float gradLength = length(grad);
  vec2 axis = gradLength > 1e-6 ? abs(grad / gradLength) : vec2(1.0, 0.0);
  float wide = max(axis.x, axis.y);
  float thin = min(axis.x, axis.y);
  return penumbraCoverage(vAcrossPx, vRadiusPx, vBlurPx, wide, thin);
}`;function I(e,t){let n=Math.cos(e),r=Math.sin(e),i=Math.cos(t),a=Math.sin(t);return new Float64Array([i,-a,0,n*a,n*i,-r,r*a,r*i,n])}function te(e){return e===void 0||e.tilt===0&&e.turn===0&&(e.zoom===void 0||e.zoom===1)}function L(e){let t=Math.log2(e);if(!Number.isInteger(e)||e<1||!Number.isInteger(t)||t>30)throw Error(`表の texture の幅は正の整数の 2 の冪であること: ${e}`);return{mask:e-1,shift:t}}var ne=7,re=Float32Array.BYTES_PER_ELEMENT,R=`#version 300 es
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
}`,ie=`#version 300 es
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
}`,z=1024,{mask:ae,shift:B}=L(z),oe=16384,se=6,V=`#version 300 es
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
  return texelFetch(table, ivec2(texel & ${ae}, texel >> ${B}), 0);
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
}`,ce=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,H=`
const float BOX_FLOAT_MAX = 3.4e38;
out vec4 outColor;
vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${ae}, texel >> ${B}), 0);
}
int boxFragmentTexel() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  return p.y * ${z} + p.x;
}
// Math.hypot の写し(大きな成分の 2 乗で溢れない)。成分に有限でない数があれば有限でない数か NaN を返す。
float boxLength(vec3 v) {
  float m = max(max(abs(v.x), abs(v.y)), abs(v.z));
  return m > 0.0 && m <= BOX_FLOAT_MAX ? m * length(v / m) : m;
}
bool boxFinite3(vec3 v) {
  return abs(v.x) <= BOX_FLOAT_MAX && abs(v.y) <= BOX_FLOAT_MAX && abs(v.z) <= BOX_FLOAT_MAX;
}
`,U=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform int uTexels;
uniform float uDepth;
uniform float uRho;
${H}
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
}`,le=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxValues;
uniform highp sampler2D uBoxSpan;
uniform int uCount;
uniform int uStride;
uniform float uSlope;
${H}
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
}`,W=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxSpan;
uniform int uTexels;
uniform float uHalfWidth;
${H}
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
}`,G=32,ue=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxCorners;
uniform int uCount;
uniform vec4 uRow;
uniform int uFinal;
uniform float uSlotSign;
${H}
void main() {
  ivec2 o = ivec2(gl_FragCoord.xy);
  float infinity = uintBitsToFloat(0x7f800000u);
  float z = 0.0;
  float hi = -infinity;
  float lo = infinity;
  for (int dy = 0; dy < ${G}; dy++) {
    int row = (o.y * ${G} + dy) * ${z} + o.x * ${G};
    if (row >= uCount) break;
    for (int dx = 0; dx < ${G}; dx++) {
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
}`,de=`#version 300 es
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
  for (int dy = 0; dy < ${G}; dy++) {
    int y = o.y * ${G} + dy;
    if (y >= uSize.y) break;
    for (int dx = 0; dx < ${G}; dx++) {
      int x = o.x * ${G} + dx;
      if (x >= uSize.x) break;
      vec4 v = texelFetch(uBoxStage, ivec2(x, y), 0);
      if (v.x > z) z = v.x;
      if (v.y > hi) hi = v.y;
      if (v.z < lo) lo = v.z;
    }
  }
  outColor = vec4(z, hi, lo, uFinal == 1 ? uSlotSign : 0.0);
}`,fe=`#version 300 es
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
}`,pe=`#version 300 es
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
}`,K=`#version 300 es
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
${b}
// P122: 板の透過(src/render/plate.ts の PLATE_GLSL = plateTransmittance の写し)。
${x}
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
}`;function q(e,r=R,i=K,o,c=`band/plain`){t(e,`shader`,c);let u=(t,r)=>{let i=a(e,t,r);if(!i)throw Error(`Unable to create WebGL band shader`);if(!e.getShaderParameter(i,e.COMPILE_STATUS)){let t=l(e,i,c)??`WebGL band shader compilation failed`;throw n(e,i),o?.add(r),Error(t)}return i},d=u(e.VERTEX_SHADER,r),f;try{f=u(e.FRAGMENT_SHADER,i)}catch(t){throw n(e,d),t}let p=e.createProgram();if(!p)throw n(e,d),e.deleteShader(f),Error(`Unable to create WebGL band program`);if(e.attachShader(p,d),e.attachShader(p,f),e.linkProgram(p),n(e,d),e.deleteShader(f),!e.getProgramParameter(p,e.LINK_STATUS)){let t=s(e,p,c)??`WebGL band program link failed`;throw e.deleteProgram(p),Error(t)}return p}function me(e,r,i,o){t(e,`shader`,o);let s=a(e,e.VERTEX_SHADER,r),c=a(e,e.FRAGMENT_SHADER,i),l=s&&c?e.createProgram():null;if(!s||!c||!l)throw s&&n(e,s),c&&e.deleteShader(c),Error(`Unable to create WebGL band program`);return e.attachShader(l,s),e.attachShader(l,c),e.linkProgram(l),{name:o,program:l,vertex:s,fragment:c,vertexSource:r,fragmentSource:i}}function J(e,r,a,o){t(e,`shader`,o);let{program:c,vertex:d,fragment:f}=r,p=e.getProgramParameter(c,e.LINK_STATUS),m=``;if(!p){for(let[t,n]of[[d,r.vertexSource],[f,r.fragmentSource]])e.getShaderParameter(t,e.COMPILE_STATUS)||(a.add(n),m?i(e,t,o):m=l(e,t,o)??``);m?u(e,c,o):m=s(e,c,o)??``}if(n(e,d),e.deleteShader(f),!p)throw e.deleteProgram(c),Error(m||`WebGL band program link failed`);return c}function Y(e,t){n(e,t.vertex),e.deleteShader(t.fragment),e.deleteProgram(t.program)}var X=e=>d(e)?.band?.opaque,he=e=>X(e)!==void 0,Z=e=>e.vertex===`tangent`?ie:fe,ge=e=>e.fragment===`core-rubber`?pe:e.fragment,_e=Math.PI/4,ve=-Math.SQRT1_2,ye=-Math.SQRT1_2,be=1.5,xe=1e6,Se=1e30,Ce=e=>Number.isInteger(e)?`${e}.0`:String(e),we=`#version 300 es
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
${F}

vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${ae}, texel >> ${B}), 0);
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
  float fringe = ppw > 0.0 ? min(${Ce(be)} / ppw, SHADOW_SHIFT_MAX) : 0.0;
  float blurLimit = ppw > 0.0 ? min(${Ce(xe)} / ppw, SHADOW_SHIFT_MAX) : SHADOW_SHIFT_MAX;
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
}`,Te=[U,le,W,ue,de];function Ee(n,i=!1){let a=n.getExtension(`KHR_parallel_shader_compile`)!==null||e(n),s=(e,t)=>{let r=n.getUniformLocation(e,t);if(r===null)throw Error(`WebGL band uniform ${t} is unavailable`);return r},l=e=>{let t=t=>s(e,t);return{program:e,view:t(`uView`),proj:t(`uProj`),shadow:t(`uShadow`),shadowColor:t(`uShadowColor`),shadowAlpha:t(`uShadowAlpha`),cloth:t(`uCloth`),fill:t(`uFill`),front:t(`uFront`),back:t(`uBack`),light:t(`uLight`),viewDir:t(`uViewDir`),ambient:t(`uAmbient`),diffuse:t(`uDiffuse`),plate:t(`uPlate`)}},u=i?void 0:l(q(n)),f=n.createVertexArray(),m=n.createBuffer(),_=n.createBuffer(),v=n.createBuffer();if(!f||!m||!_||!v)throw Error(`Unable to create WebGL band buffers`);n.bindVertexArray(f),n.bindBuffer(n.ARRAY_BUFFER,m),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,_);for(let e=0;e<4;e+=1)n.enableVertexAttribArray(e);n.bindVertexArray(null);let y=new Float32Array,b=new Float32Array,x=new Float64Array,S=new Float64Array,w=new Float32Array(16),T=new Float32Array(16),O=0,k=-1,A=-1,j,M=e=>{let t=ne*re,r=e*t;n.bindBuffer(n.ARRAY_BUFFER,m),n.vertexAttribPointer(0,3,n.FLOAT,!1,t,r),n.vertexAttribPointer(1,3,n.FLOAT,!1,t,r+3*re),n.vertexAttribPointer(2,1,n.FLOAT,!1,t,r+6*re),n.bindBuffer(n.ARRAY_BUFFER,v),n.vertexAttribPointer(3,1,n.FLOAT,!1,re,e*re)},N=new Map,P=new Set,F=(e,t)=>`${e}\u0000${t}`,ee=(e,t,r)=>{let i=F(e,t);if(!(N.has(i)||P.has(e)||P.has(t)))try{N.set(i,me(n,e,t,r))}catch{}},I=(e,t,r)=>{let i=F(e,t),a=N.get(i);if(a)return N.delete(i),J(n,a,P,r);if(P.has(e)||P.has(t))throw Error(`WebGL band shader compilation failed`);return q(n,e,t,P,r)},L=(e,t,r)=>{let i=F(e,t),a=N.get(i);return a?(N.delete(i),J(n,a,P,r)):q(n,e,t,void 0,r)},ie=()=>(u??=l(L(R,K,`band/plain`)),u),ae=(e,t)=>{let r=F(e,t),i=N.get(r);i&&(N.delete(r),Y(n,i))},B=new Float32Array,H=(e,t,n)=>({program:n,view:t(`uView`),proj:t(`uProj`),front:t(`uFront`),back:t(`uBack`),light:e.unlit?void 0:t(`uLight`),eye:t(`uEye`),ambient:e.unlit?void 0:t(`uAmbient`),diffuse:e.unlit?void 0:t(`uDiffuse`),locs:e.uniforms.map(t)}),fe=new Map,Ce=new Set,Ee=e=>{if(e===void 0)return;let t=X(e);if(!t)return;let r=fe.get(e);if(r||Ce.has(e))return r;let i;try{i=L(Z(t),ge(t),`band/${e}`)}catch{Ce.add(e);return}let a;if(t.tangent){let t=n.createBuffer();if(!t){n.deleteProgram(i),Ce.add(e);return}a=t}let o;try{o=H(t,e=>s(i,e),i)}catch{a&&n.deleteBuffer(a),n.deleteProgram(i),Ce.add(e);return}return a&&(o.tangentBuffer=a),fe.set(e,o),o},De=e=>e!==void 0&&fe.has(e),Oe=e=>Ce.has(e),ke=e=>e&&Ee(e.name)?e.name:`standard`,Ae=0,je=-1,Me=new Float64Array,Ne=new Float64Array,Pe=new Float64Array,Fe=new Float64Array,Ie=!1,Le=(e,t,n)=>{for(let r=0;r<n;r+=1)if(!Object.is(e[r],t[r]))return!1;return!0},Re=(e,t,n)=>{let r=e.length>=n?e:new Float64Array(n);for(let e=0;e<n;e+=1)r[e]=t[e];return r},ze=e=>{let t=e.count>0?e.start[e.count]:0,n=e.band,r=e.bandNormal,i=n!==void 0&&r!==void 0;je===e.count&&Ie===i&&Le(Me,e.start,e.count+1)&&Le(Ne,e.center,t*3)&&(!i||Le(Pe,n,t*3)&&Le(Fe,r,t*3))||(Ae+=1,je=e.count,Ie=i,Me=Re(Me,e.start,e.count+1),Ne=Re(Ne,e.center,t*3),i&&(Pe=Re(Pe,n,t*3),Fe=Re(Fe,r,t*3)))},Be=0,Ve,He=-1,Ue=e=>{He!==Be&&(He=Be,ze(e))},We=!1,Ge,Ke=!1,Q,qe=!1,$,Je=!1,Ye=new Map,Xe=new Set,Ze=(e,t,r)=>{let i;try{i=I(V,t,e)}catch{return}try{return r(e=>s(i,e),i)}catch{n.deleteProgram(i);return}},Qe=e=>({faceBase:e(`uFaceBase`),points:e(`uBoxPoints`),values:e(`uBoxValues`),corners:e(`uBoxCorners`),range:e(`uBoxRange`)}),$e=()=>(Q||qe||(Q=Ze(`band/box/plain`,K,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),shadow:e(`uShadow`),shadowColor:e(`uShadowColor`),shadowAlpha:e(`uShadowAlpha`),cloth:e(`uCloth`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),viewDir:e(`uViewDir`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),box:Qe(e)})),qe=!Q),Q),et=e=>(t,n)=>({...H(e,t,n),box:Qe(t)}),tt=()=>($||Je||($=Ze(`band/box/rubber`,pe,et({uniforms:[`uRubber`]})),Je=!$),$),nt=e=>{let t=X(e);if(!t)return;if(t.fragment===`core-rubber`)return tt();let n=Ye.get(e);if(n||Xe.has(e))return n;let r=Ze(`band/box/${e}`,t.fragment,et(t));return r?Ye.set(e,r):Xe.add(e),r},rt=e=>X(e)?.fragment===`core-rubber`?$:Ye.get(e),it=e=>X(e)?.fragment===`core-rubber`?$!==void 0||Je:Ye.has(e)||Xe.has(e),at,ot=!1,st=()=>{if(at||ot)return at;let e;try{e=I(we,K,`band/box/shadow`)}catch{ot=!0;return}let t=t=>s(e,t);try{at={program:e,view:t(`uView`),proj:t(`uProj`),shadow:t(`uShadow`),shadowColor:t(`uShadowColor`),shadowAlpha:t(`uShadowAlpha`),cloth:t(`uCloth`),front:t(`uFront`),back:t(`uBack`),light:t(`uLight`),viewDir:t(`uViewDir`),ambient:t(`uAmbient`),diffuse:t(`uDiffuse`),plate:t(`uPlate`),points:t(`uBoxPoints`),corners:t(`uBoxCorners`),range:t(`uBoxRange`),shadowLight:t(`uShadowLight`),shadowLens:t(`uShadowLens`)}}catch{n.deleteProgram(e),ot=!0;return}return at},ct=(e,t=!1,n=[])=>{let r=(e,t)=>{n.push([e,t])},i=e===null?void 0:X(e);if(i&&e!==null&&!it(e)&&r(V,ge(i)),e===`standard`&&!Q&&!qe&&r(V,K),e!==`standard`||t||$||Je||r(V,pe),!Ge&&!Ke)for(let e of Te)r(ce,e);return!at&&!ot&&r(we,K),n},lt=(e,t=!1,n)=>{for(let[r,[i,a]]of ct(e,t,n).entries())ee(i,a,`band/box/${r+1}`)},ut=e=>{let t=[],n=e===null?void 0:X(e);if(n&&e!==null&&!it(e)&&t.push([V,ge(n)]),e===`standard`&&!Q&&!qe&&t.push([V,K]),!Ge&&!Ke)for(let e of Te)t.push([ce,e]);return!at&&!ot&&t.push([we,K]),t},dt=e=>{for(let[t,[n,r]]of ut(e).entries())ee(n,r,`band/flat/${t+1}`)},ft=(e,r)=>{let i=N.get(F(e,r));return i?(t(n,`shader`,i.name),!o(n,i.program)):!1},pt=(e,t)=>{for(let[n,[r,i]]of e.entries())ee(r,i,`band/${t}/${n+1}`);let n=!1;for(let[t,r]of e)ft(t,r)&&(n=!0);return n},mt=!1,ht,gt,_t,vt=(e,t,i)=>{if(!i||t||Ke||ot||qe||Je||Ce.size>0||Xe.size>0||!n.getExtension(`EXT_color_buffer_float`)||i.forceAlphaShadow===!0||!e.background)return!0;let a=i.color(e.background),o=c(a,r(e)),s=[0,1,2].every(e=>o[e]<=a[e]),l=[0,1,2].every(e=>o[e]>=a[e]);return!(a[3]>=1&&(s||l))},yt=(e,t,n)=>{let r=t?.name,i=[],a=Ut(r),o=!u&&vt(e,a,n);o&&i.push([R,K]);let s=r===void 0?void 0:X(r);s&&r!==void 0&&!De(r)&&!Oe(r)&&i.push([Z(s),ge(s)]);let c=a?.baseSource(t);c&&i.push(c);let l=pt(i,`base`);if(a?.tableReady?.()===!1||l)return!1;o&&ie(),s&&Ee(r),a?.ensureBase(t);let d=!(C(e.band?.thickness)>0),f=[];if(a&&t)a.baseReady(t)?d?f.push(...ut(null),...a.flatSources(e,t)):a.singleSheet?f.push(...a.flatSources(e,t)):f.push(...ct(null,!1,a.boxSources(a.wantsScatter(e),t))):d&&f.push(...ut(`standard`));else{let e=r!==void 0&&De(r)?r:`standard`;f.push(...d?ut(e):ct(e))}return!pt(f,d?`flat`:`box`)},bt=e=>{if(!a)return!1;let t=ft,n=e===null?void 0:X(e);return n&&e!==null&&!it(e)&&t(V,ge(n))||e===`standard`&&!Q&&!qe&&t(V,K)||!Ge&&!Ke&&Te.some(e=>t(ce,e))?!0:!at&&!ot&&t(we,K)},xt=()=>{if(Ge||Ke)return Ge;if(!n.getExtension(`EXT_color_buffer_float`)){for(let e of Te)ae(ce,e);Ke=!0;return}let e=[],t=(t,r,i)=>{let a=I(ce,r,`band/box/${t}`);return e.push(a),{program:a,u:Object.fromEntries(i.map(e=>[e,n.getUniformLocation(a,e)]))}},r;try{r={valuesPass:t(`values`,U,[`uBoxPoints`,`uTexels`,`uDepth`,`uRho`]),spanPass:t(`span`,le,[`uBoxPoints`,`uBoxValues`,`uBoxSpan`,`uCount`,`uStride`,`uSlope`]),cornerPass:t(`corner`,W,[`uBoxPoints`,`uBoxSpan`,`uTexels`,`uHalfWidth`]),reduceFirst:t(`reduceFirst`,ue,[`uBoxCorners`,`uCount`,`uRow`,`uFinal`,`uSlotSign`]),reduceNext:t(`reduceNext`,de,[`uBoxStage`,`uSize`,`uFinal`,`uSlotSign`])}}catch{for(let t of e)n.deleteProgram(t);for(let e of Te)ae(ce,e);Ke=!0;return}let i=n.createVertexArray(),a=n.createVertexArray(),o=n.createFramebuffer(),s=Array.from({length:10},()=>n.createTexture());if(!i||!a||!o||s.some(e=>!e)){i&&n.deleteVertexArray(i),a&&n.deleteVertexArray(a),o&&n.deleteFramebuffer(o);for(let e of s)e&&n.deleteTexture(e);for(let t of e)n.deleteProgram(t);Ke=!0;return}n.bindVertexArray(i),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,_),n.activeTexture(St[0]);for(let e of s)n.bindTexture(n.TEXTURE_2D,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST);n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),n.bindVertexArray(f);let c=s,l=e=>({texture:c[e],width:0,rows:0}),u=Number(n.getParameter(n.MAX_TEXTURE_SIZE));return Ge={vao:i,points:{textures:c.slice(0,3),rows:[0,0,0],turn:2,texels:3,data:new Float32Array},values:l(3),corners:l(4),range:l(5),spans:[l(6),l(7)],stages:[l(8),l(9)],framebuffer:o,passVao:a,...r,maxRows:Number.isFinite(u)&&u>0?Math.min(u,oe):oe},Ge},St=[n.TEXTURE6,n.TEXTURE7,n.TEXTURE8,n.TEXTURE9],Ct=(e,t,r)=>{e.turn=(e.turn+1)%3;let i=e.texels===0?1:z;n.activeTexture(St[t]),n.bindTexture(n.TEXTURE_2D,e.textures[e.turn]),e.rows[e.turn]!==r&&(n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,i,r,0,n.RGBA,n.FLOAT,null),e.rows[e.turn]=r),n.texSubImage2D(n.TEXTURE_2D,0,0,0,i,r,n.RGBA,n.FLOAT,e.data,0)},wt=(e,t)=>Math.max(1,Math.ceil(e*t/z)),Tt=(e,t)=>{let n=4*z*t;return e.data.length<n&&(e.data=new Float32Array(n)),e.data},Et=(e,t,r)=>{(e.width!==t||e.rows!==r)&&(n.activeTexture(St[0]),n.bindTexture(n.TEXTURE_2D,e.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,t,r,0,n.RGBA,n.FLOAT,null),e.width=t,e.rows=r)},Dt=-1,Ot=NaN,kt=NaN,At=0,jt=e=>{let t=0;for(let n=0;n<e.count;n+=1)t=Math.max(t,e.start[n+1]-e.start[n]);let n=0;for(;2**n<t;)n+=1;return n},Mt=(e,t,r,i,a,o,s,c)=>{Ue(t);let l=t.band,u=t.bandNormal,d=t.center,f=1/(t.count+1),p=Dt===Ae&&Object.is(Ot,i)&&Object.is(kt,a)&&At===r,m=wt(1,r);if(!p){let n=Tt(e.points,wt(3,r));for(let e=0;e<t.count;e+=1){let r=t.start[e],i=t.start[e+1]-1,a=1-(e+1)*f;for(let e=r;e<=i;e+=1){for(let t=0;t<3;t+=1)n[e*12+t]=d[e*3+t],n[e*12+4+t]=l[e*3+t],n[e*12+8+t]=u[e*3+t];n[e*12+3]=r,n[e*12+7]=i,n[e*12+11]=a}}Ct(e.points,0,wt(3,r)),Et(e.values,z,wt(2,r)),Et(e.corners,z,wt(4,r)),Et(e.spans[0],z,m),Et(e.spans[1],z,m)}let h=[],g=Math.ceil(z/G),_=Math.ceil(m/G);for(h.push([g,_]);g>1||_>1;)g=Math.ceil(g/G),_=Math.ceil(_/G),h.push([g,_]);let v=h.length-1,y=t=>t===v?e.range:e.stages[t&1];h.forEach(([e,t],n)=>Et(y(n),e,t));let b=(e,t)=>{n.activeTexture(St[e]),n.bindTexture(n.TEXTURE_2D,t)},x=e=>{n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e.texture,0),n.viewport(0,0,e.width,e.rows)},S=(e,t,r)=>{n.useProgram(e.program),r(e.u),x(t),n.drawArrays(n.TRIANGLES,0,3)};n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.bindVertexArray(e.passVao);let w=e.points.textures[e.points.turn];if(!p){let o=C(a);b(0,w),S(e.valuesPass,e.values,e=>{n.uniform1i(e.uBoxPoints,se),n.uniform1i(e.uTexels,2*r),n.uniform1f(e.uDepth,o),n.uniform1f(e.uRho,E)}),b(1,e.values.texture);let s=jt(t),c=1;for(let t=-1;t<s;t+=1){let i=1-c;b(2,e.spans[c].texture),S(e.spanPass,e.spans[i],e=>{n.uniform1i(e.uBoxPoints,se),n.uniform1i(e.uBoxValues,7),n.uniform1i(e.uBoxSpan,8),n.uniform1i(e.uCount,r),n.uniform1i(e.uStride,t<0?0:2**t),n.uniform1f(e.uSlope,D)}),c=i}b(2,e.spans[c].texture),S(e.cornerPass,e.corners,e=>{n.uniform1i(e.uBoxPoints,se),n.uniform1i(e.uBoxSpan,8),n.uniform1i(e.uTexels,4*r),n.uniform1f(e.uHalfWidth,i)}),Dt=Ae,Ot=i,kt=a,At=r}let T=o?f:-f;b(2,e.corners.texture),S(e.reduceFirst,y(0),e=>{n.uniform1i(e.uBoxCorners,8),n.uniform1i(e.uCount,r),n.uniform4f(e.uRow,s[2],s[6],s[10],s[14]),n.uniform1i(e.uFinal,+(v===0)),n.uniform1f(e.uSlotSign,T)});for(let t=1;t<=v;t+=1){let r=y(t-1);b(3,r.texture),S(e.reduceNext,y(t),e=>{n.uniform1i(e.uBoxStage,9),n.uniform2i(e.uSize,r.width,r.rows),n.uniform1i(e.uFinal,+(t===v)),n.uniform1f(e.uSlotSign,T)})}n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.enable(n.BLEND),c&&n.enable(n.DEPTH_TEST),b(0,w),b(1,e.values.texture),b(2,e.corners.texture),b(3,e.range.texture),n.activeTexture(n.TEXTURE0),Nt=[w,e.values.texture,e.corners.texture,e.range.texture]},Nt=[],Pt=()=>{Nt.forEach((e,t)=>{n.activeTexture(St[t]),n.bindTexture(n.TEXTURE_2D,e)}),n.activeTexture(n.TEXTURE0)},Ft=()=>{for(let e=0;e<4;e+=1)n.activeTexture(St[e]),n.bindTexture(n.TEXTURE_2D,null);n.activeTexture(n.TEXTURE0)},It=(e,t)=>{n.uniform1i(e.points,se),n.uniform1i(e.values,7),n.uniform1i(e.corners,8),n.uniform1i(e.range,9),n.uniform1i(e.faceBase,t)},Lt=(e,t)=>{if(e.count!==k||t!==A||!j)return!1;if(j===e.start)return!0;for(let t=0;t<=e.count;t+=1)if(j[t]!==e.start[t])return!1;return!0},Rt=(e,t)=>{let r=0;for(let t=0;t<e.count;t+=1)r+=Math.max(0,e.start[t+1]-e.start[t]-1);let i=new Uint32Array(r*6),a=0;for(let t=0;t<e.count;t+=1)for(let n=e.start[t];n+1<e.start[t+1];n+=1){let e=n*2;i[a]=e,i[a+1]=e+1,i[a+2]=e+2,i[a+3]=e+2,i[a+4]=e+1,i[a+5]=e+3,a+=6}n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,_),n.bufferData(n.ELEMENT_ARRAY_BUFFER,i,n.STATIC_DRAW),O=a,k=e.count,A=t,j=Uint32Array.from(e.start.subarray(0,e.count+1))},zt=(e,t,r,i,a,o,s)=>{let c=t.light?.size??0,l={x:a,y:o},u=n.drawingBufferWidth,d=n.drawingBufferHeight,f=r.view,m=r.proj,h=(e,t,n,r)=>{let i=0;for(let a=0;a<4;a+=1){let o=m[a*4+e];o!==0&&(i+=o*(f[a]*t+f[4+a]*n+f[12+a]*r))}return i},_=(e,t,n,r)=>{let i=h(0,e,t,1),a=h(1,e,t,1),o=Math.max(h(3,e,t,1),1e-6),s=h(0,n,r,0),c=h(1,n,r,0),l=h(3,n,r,0),f=(s*o-i*l)/(o*o)*.5*u,p=(c*o-a*l)/(o*o)*.5*d,m=Math.hypot(f,p);return Number.isFinite(m)?m:0},v=e=>.5*(x[e*4]+x[e*4+2]),b=e=>.5*(x[e*4+1]+x[e*4+3]);for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let e=n;e<=r;e+=1){let t=e>n?e-1:e,a=e<r?e+1:e,o=v(e),u=b(e),d=x[e*4],f=x[e*4+1],m=v(a)-v(t),h=b(a)-b(t),C=Math.hypot(m,h),w=0,T=1;if(C>1e-12)w=-h/C,T=m/C;else{let e=Math.hypot(d-o,f-u);e>1e-12&&(w=(d-o)/e,T=(f-u)/e)}let E=(d-o)*w+(f-u)*T,D=E<0?-1:1,O=D*w,k=D*T;E=Number.isFinite(E)?Math.abs(E):0;let A=_(o,u,O,k),j=A>0?Math.min(be/A,Se):0,M=A>0?Math.min(xe/A,Se):Se,N=e=>{let t=g({z:S[e],elevation:i,size:c,dir:l,normal:{x:O,y:k}}),n=Math.min(p*t,M);return Number.isFinite(n)&&n>0?n:0},P=N(e*2),F=N(e*2+1),ee=1/0,I=0;if(e>n&&e<r){let e=o-v(t),n=u-b(t),r=v(a)-o,i=b(a)-u;I=e*i-n*r,I!==0&&(ee=Math.hypot(e,n)*Math.hypot(r,i)*C/(2*Math.abs(I)))}for(let t=0;t<2;t+=1){let n=t===0?1:-1,r=e*2+t,i=t===0?P:F,a=n*O,o=n*k,c=E+i+j;i>0&&(a*w+o*T)*I>0&&(c=Math.min(c,Math.max(E+j,ee)));let l=c-E,u=s+r*ne;y[u]=x[r*2]+a*l,y[u+1]=x[r*2+1]+o*l,y[u+3]=E,y[u+4]=P,y[u+5]=F,y[u+6]=n*c}}}},Bt=(e,t,r)=>{let i=t.proj[11];if(i!==0){let a=-r[12],o=-r[13],s=-t.proj[15]/i-r[14];n.uniform4f(e,r[0]*a+r[1]*o+r[2]*s,r[4]*a+r[5]*o+r[6]*s,r[8]*a+r[9]*o+r[10]*s,1)}else n.uniform4f(e,r[2],r[6],r[10],0)},Vt=new Map,Ht={gl:n,uniformOf:s,boxLocations:Qe,boxSamplers:It,baseProgramOf:(e,t)=>L(e,t,`band/material`),programOf:(e,t)=>I(e,t,`band/material`),createBoxProgram:(e,t)=>Ze(`band/box/material`,e,t),releaseBoxUnits:Ft,attributes:M,eyeUniform:Bt,shapeVersion(e){return Ue(e),Ae}},Ut=e=>{let t=d(e)?.band?.strategy;if(!t)return;let n=Vt.get(t);if(n)return n;let r=t(Ht);return Vt.set(t,r),r},Wt=e=>{let t=xt();return t&&wt(4,e)<=t.maxRows&&st()?t:void 0},Gt=(e,t,r)=>{let{box:i,program:a}=e;t===1&&(i.flatThick===void 0&&(i.flatThick=n.getUniformLocation(a,`uThick`)),n.uniform4f(i.flatThick,0,r,0,1)),n.drawElementsInstanced(n.TRIANGLES,O,n.UNSIGNED_INT,0,t),t===1&&i.flatThick&&n.uniform4f(i.flatThick,0,0,0,0)},Kt,qt,Jt,Yt,Xt,Zt,Qt=e=>{let t=qt??Kt;t&&(n.useProgram(t.program),Zt!==void 0&&t.replayScale===void 0&&(t.replayScale=n.getUniformLocation(t.program,Zt)),t.replayScale&&n.uniform1f(t.replayScale,e),qt?(n.bindVertexArray(Jt),Pt(),Gt(qt,Yt,Xt),Ft()):(n.bindVertexArray(f),Kt?.tangentBuffer&&n.enableVertexAttribArray(4),n.drawElements(n.TRIANGLES,O,n.UNSIGNED_INT,0),Kt?.tangentBuffer&&n.disableVertexAttribArray(4)),t.replayScale&&n.uniform1f(t.replayScale,0),n.bindVertexArray(null))};return{opaqueUnavailable:e=>Oe(e),boxWallUnavailable:()=>We,strategyUnavailable:e=>{let t=d(e)?.band?.strategy;return t!==void 0&&(Vt.get(t)?.unavailable()??!1)},provisional:()=>Ve!==void 0,linkSettled:()=>Ve===void 0||!bt(Ve),prebakeTable:(e,t)=>Ut(e)?.prebakeTable?.(t)??!0,warm(e,t){let r=e?.name,i=N.size,a=Ut(r);a?!a.singleSheet&&a.baseReady()&&lt(null,!0,a.boxSources(t===!0)):r!==void 0&&he(r)?De(r)?lt(r,!0):Oe(r)&&lt(`standard`,!0):lt(`standard`,!0),N.size>i&&n.flush()},ready(e,t,r){let a=()=>Ut(t?.name)?.prebakeTable?.(t)??!0;return i?(ht=e,gt=t,_t=r,mt=!yt(e,t,r)||!a(),mt&&n.flush(),!mt):a()},pending:()=>mt,settle(){return mt&&ht&&(mt=!yt(ht,gt,_t)),!mt},draw(e,t,i,a,o,s,l){Kt=void 0,qt=void 0;let u=C(t.band?.thickness),d=Ut(s?.name),p=d?.singleSheet?u/2:0;d&&s&&d.begin(t,s,u),We=!1,Ve=void 0;let g=e.band,_=e.bandNormal;if(!g||!_||!t.band)return;Be+=1;let E=e.start[e.count],D=Math.max(0,t.band.width)/2,k=t.light?.dir.x??ve,A=t.light?.dir.y??ye,j=t.light?.elevation??_e,N=Math.tan(j);n.bindVertexArray(f),n.bindBuffer(n.ARRAY_BUFFER,m);let P=E*4*ne;y.length<P&&(y=new Float32Array(P),n.bufferData(n.ARRAY_BUFFER,y.byteLength,n.DYNAMIC_DRAW)),Lt(e,E)||Rt(e,E);let F=o.view,ee=t.view,I=te(ee)||ee===void 0;b.length<E*4&&(b=new Float32Array(E*4)),x.length<E*4&&(x=new Float64Array(E*4)),S.length<E*2&&(S=new Float64Array(E*2));let L,R,z,ae,oe=!(u>0);if(oe&&O>0){let e=d?.ensureBase(s)===!0;e||(L=ke(s)),dt(L??null);let t=!1;bt(L??null)?Ve=L??null:t=e?!0:L!==void 0&&he(L)?nt(L)!==void 0:$e()!==void 0;let n=t?Wt(E):void 0;e?ae=n:R=n}u>0&&!d?.singleSheet&&O>0&&(d?d.ensureBase(s)&&(lt(null,!1,d.boxSources(d.wantsScatter(t),s)),d.ensureBoxFace()&&(z=Wt(E)),d.boxResult(z!==void 0)):(L=ke(s),lt(L),(he(L)?nt(L)!==void 0:$e()!==void 0&&tt()!==void 0)&&(R=Wt(E)),We=!R));let V=R??z??ae,ce=!R&&!z;if(ce){let r=0;for(let t=0;t<E;t+=1){let n=t*3+2,i=e.center[n]+D+(p===0?0:p*_[n]);i>r&&(r=i)}let i=1/(e.count+1),a=E*2*ne,s=1/0,c=-1/0;for(let t=0;t<e.count;t+=1){let n=1-(t+1)*i;for(let o=e.start[t];o<e.start[t+1];o+=1){let t=o*3,l=e.center[t],u=e.center[t+1],d=e.center[t+2];p!==0&&(l+=p*_[t],u+=p*_[t+1],d+=p*_[t+2]);let f=g[o*3]*D,m=g[o*3+1]*D,h=g[o*3+2]*D;for(let e=0;e<2;e+=1){let t=e===0?1:-1,p=l+t*f,g=u+t*m,v=Math.max(0,d+t*h),C=(o*2+e)*ne,w=a+C,T=v===0?0:v/N;y[C]=p,y[C+1]=g,y[C+2]=v;let D=o*2+e;if(I)b[D]=n+i*(.5-.45*(r>0?v/r:0));else{let e=F[2]*p+F[6]*g+F[10]*v+F[14];b[D]=e,e<s&&(s=e),e>c&&(c=e)}b[E*2+D]=n+i*.5,x[D*2]=p-k*T,x[D*2+1]=g-A*T,S[D]=v,y[C+3]=_[o*3],y[C+4]=_[o*3+1],y[C+5]=_[o*3+2],y[C+6]=t,y[w+2]=0}}}if(V||zt(e,t,o,j,k,A,a),!I&&E>0){let e=c-s,t=Number.isFinite(e)&&e>1e-9?.98/e:0;for(let e=0;e<E*2;e+=1)b[e]=t===0?.5:.01+(c-b[e])*t}P>0&&n.bufferSubData(n.ARRAY_BUFFER,0,y,0,P),n.bindBuffer(n.ARRAY_BUFFER,v),n.bufferData(n.ARRAY_BUFFER,b.subarray(0,E*4),n.DYNAMIC_DRAW)}let H=s?X(s.name):void 0,U=H?Ee(s?.name):void 0,le=d?.prepareFace(z!==void 0)===!0;if((U?.tangentBuffer||le&&d?.tangent)&&ce){B.length<E*6&&(B=new Float32Array(E*6));for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let t=n;t<=r;t+=1){let i=t>n?t-1:t,a=t<r?t+1:t,o=e.center[a*3]-e.center[i*3],s=e.center[a*3+1]-e.center[i*3+1],c=e.center[a*3+2]-e.center[i*3+2],l=Math.hypot(o,s,c);l>1e-12?(o/=l,s/=l,c/=l):(o=1,s=0,c=0);for(let e=0;e<2;e+=1){let n=(t*2+e)*3;B[n]=o,B[n+1]=s,B[n+2]=c}}}}for(let e=0;e<16;e+=1)w[e]=o.view[e],T[e]=o.proj[e];let W=i(t.background),G=c(W,r(t)),ue=[0,1,2].every(e=>G[e]<=W[e]),de=[0,1,2].every(e=>G[e]>=W[e]),fe=l?.forceAlphaShadow!==!0&&W[3]>=1&&(ue||de),pe=s&&le?d?.prepareColors?.(t.band,s,i):void 0,K=le?d?.shadowAlpha?.()??1:1,q=pe?.face??i(t.band.front),me=pe?.face??(t.band.back===void 0?q:i(t.band.back)),J=pe?.shadow??q,Y=pe?.shadow??me,Z=Math.cos(j),ge,be=()=>{let e=ie();return n.useProgram(e.program),ge!==e&&(ge=e,n.uniformMatrix4fv(e.view,!1,w),n.uniformMatrix4fv(e.proj,!1,T),n.uniform4f(e.shadowColor,G[0],G[1],G[2],G[3]),n.uniform1f(e.shadowAlpha,K),n.uniform4f(e.cloth,W[0],W[1],W[2],W[3]),n.uniform4f(e.front,J[0],J[1],J[2],J[3]),n.uniform4f(e.back,Y[0],Y[1],Y[2],Y[3]),n.uniform3f(e.light,k*Z,A*Z,Math.sin(j)),n.uniform3f(e.viewDir,F[2],F[6],F[10]),n.uniform1f(e.ambient,a.ambient),n.uniform1f(e.diffuse,a.diffuse)),e};if(n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.enable(n.DEPTH_TEST),n.depthMask(!0),O>0){n.disable(n.DEPTH_TEST);let r=le&&s&&l?.causticZero!==!0&&d?.shadowPlate?d:void 0,i=V?at:void 0;if(V&&i){Mt(V,e,E,D,u,I,F,!1),n.bindVertexArray(V.vao);let o=i;n.useProgram(o.program),n.uniformMatrix4fv(o.view,!1,w),n.uniformMatrix4fv(o.proj,!1,T),n.uniform4f(o.shadowColor,G[0],G[1],G[2],G[3]),n.uniform1f(o.shadowAlpha,K),n.uniform4f(o.cloth,W[0],W[1],W[2],W[3]),n.uniform4f(o.front,J[0],J[1],J[2],J[3]),n.uniform4f(o.back,Y[0],Y[1],Y[2],Y[3]),n.uniform3f(o.light,k*Z,A*Z,Math.sin(j)),n.uniform3f(o.viewDir,F[2],F[6],F[10]),n.uniform1f(o.ambient,a.ambient),n.uniform1f(o.diffuse,a.diffuse),n.uniform1i(o.points,se),n.uniform1i(o.corners,8),n.uniform1i(o.range,9),n.uniform4f(o.shadowLight,k,A,N,0),n.uniform4f(o.shadowLens,h(t.light?.size??0),Math.sin(j),n.drawingBufferWidth,n.drawingBufferHeight),n.uniform1i(o.shadow,fe?1:3),s&&r?.shadowPlate?.(e,s,o.plate)}else{let t=be();n.uniform1i(t.shadow,fe?1:3),M(E*2),s&&r?.shadowPlate?.(e,s,t.plate)}let c=(e,t)=>{let r=l?.joinShadow;r&&(r({alphaOnly:e,equation:t,cloth:W,shadow:G}),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),V&&i?(n.useProgram(i.program),n.bindVertexArray(V.vao),Pt()):(be(),n.bindVertexArray(f)),n.enable(n.BLEND),n.disable(n.DEPTH_TEST),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.blendEquation(t),n.colorMask(!e,!e,!e,!0))};if(fe)n.blendEquation(ue?n.MIN:n.MAX),n.drawElements(n.TRIANGLES,O,n.UNSIGNED_INT,0),c(!1,ue?n.MIN:n.MAX),n.blendEquation(n.FUNC_ADD);else{n.colorMask(!1,!1,!1,!0),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.blendEquation(n.MAX),n.drawElements(n.TRIANGLES,O,n.UNSIGNED_INT,0),c(!0,n.MAX),n.blendEquation(n.FUNC_ADD),n.colorMask(!0,!0,!0,!0),n.blendFuncSeparate(n.DST_ALPHA,n.ONE_MINUS_DST_ALPHA,l?.forceAlphaShadow?n.ZERO:n.ONE,l?.forceAlphaShadow?n.ONE:n.ZERO),i&&r&&n.uniform4f(i.plate,0,0,0,0);let e=be();n.uniform1i(e.shadow,2),n.uniform1i(e.fill,1),n.drawArrays(n.TRIANGLES,0,3),n.uniform1i(e.fill,0),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE)}r&&(n.disableVertexAttribArray(5),i?fe&&n.uniform4f(i.plate,0,0,0,0):n.uniform4f(be().plate,0,0,0,0)),ae&&(Ft(),n.bindVertexArray(f)),l?.afterShadow?.(),n.bindVertexArray(f),n.enable(n.DEPTH_TEST),n.clear(n.DEPTH_BUFFER_BIT),n.depthFunc(n.LESS);let p=e=>{n.useProgram(e.program),n.uniformMatrix4fv(e.view,!1,w),n.uniformMatrix4fv(e.proj,!1,T),n.uniform4f(e.front,q[0],q[1],q[2],q[3]),n.uniform4f(e.back,me[0],me[1],me[2],me[3]),e.light&&n.uniform3f(e.light,k*Z,A*Z,Math.sin(j)),Bt(e.eye,o,F),e.ambient&&n.uniform1f(e.ambient,a.ambient),e.diffuse&&n.uniform1f(e.diffuse,a.diffuse)},m=(e,t,r)=>{p(e),t.apply(n,e.locs,r)},g=oe?1:4;if(R){n.bindVertexArray(R.vao);let e=L===void 0?void 0:X(L),t=e&&L!==void 0?rt(L):void 0;if(e&&t&&s)m(t,e,s),It(t.box,0),Gt(t,g,D),l?.replayFace&&(qt=t,Jt=R.vao,Yt=g,Xt=D,Zt=e.replayScaleUniform);else if(Q&&(oe||$)){let e=Q;n.useProgram(e.program),n.uniformMatrix4fv(e.view,!1,w),n.uniformMatrix4fv(e.proj,!1,T),n.uniform4f(e.shadowColor,G[0],G[1],G[2],G[3]),n.uniform1f(e.shadowAlpha,1),n.uniform4f(e.cloth,W[0],W[1],W[2],W[3]),n.uniform4f(e.front,J[0],J[1],J[2],J[3]),n.uniform4f(e.back,Y[0],Y[1],Y[2],Y[3]),n.uniform3f(e.light,k*Z,A*Z,Math.sin(j)),n.uniform3f(e.viewDir,F[2],F[6],F[10]),n.uniform1f(e.ambient,a.ambient),n.uniform1f(e.diffuse,a.diffuse),n.uniform1i(e.shadow,0),It(e.box,0),Gt(e,oe?1:2,D),!oe&&$&&(p($),n.uniform3f($.locs[0],0,1,0),It($.box,2),n.drawElementsInstanced(n.TRIANGLES,O,n.UNSIGNED_INT,0,2))}Ft()}else H&&U&&s?(m(U,H,s),M(0),U.tangentBuffer&&(n.bindBuffer(n.ARRAY_BUFFER,U.tangentBuffer),n.bufferData(n.ARRAY_BUFFER,B.subarray(0,E*6),n.DYNAMIC_DRAW),n.vertexAttribPointer(4,3,n.FLOAT,!1,3*re,0),n.enableVertexAttribArray(4)),n.drawElements(n.TRIANGLES,O,n.UNSIGNED_INT,0),U.tangentBuffer&&n.disableVertexAttribArray(4),l?.replayFace&&(Kt=U,Zt=H.replayScaleUniform)):d&&le&&s?d.drawFace({items:e,points:E,halfWidth:D,indexCount:O,vao:f,boxVao:z?.vao,tangents:B,camera:o,view32:w,proj32:T,lightX:k,lightY:A,elevation:j,lighting:a,cloth:W,front:q,back:me},s):(n.uniform1i(be().shadow,0),M(0),n.drawElements(n.TRIANGLES,O,n.UNSIGNED_INT,0))}else l?.afterShadow?.(),n.bindVertexArray(f);return n.disable(n.DEPTH_TEST),n.bindVertexArray(null),Kt||qt?Qt:void 0}}}export{v as _,te as a,ee as c,w as d,C as f,m as g,y as h,L as i,M as l,b as m,ie as n,I as o,p,Ee as r,F as s,V as t,T as u,_ as v,h as y};