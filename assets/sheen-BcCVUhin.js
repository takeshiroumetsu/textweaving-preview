import{It as e,Mt as t}from"./dependencies-CDyeBXM6.js";function n(n){return e(n)?b[n]??t(n)?.hair?.sheen:void 0}function r(t){let r=t.material?.name;return e(r)&&n(r)?r:`standard`}var i=3,a=6,o=e=>{let t=e.toPrecision(9);return/[.e]/.test(t)?t:`${t}.0`};function s(e){let t=[],n=[];for(let r=1;r<=e;r+=1){let i=Math.cos(Math.PI*(r-.25)/(e+.5)),a=1;for(let t=0;t<100;t+=1){let t=1,n=0;for(let r=1;r<=e;r+=1){let e=n;n=t,t=((2*r-1)*i*n-(r-1)*e)/r}a=e*(i*t-n)/(i*i-1);let r=i;if(i=r-t/a,Math.abs(i-r)<1e-15)break}t.push(i),n.push(2/((1-i*i)*a*a))}return{x:t,w:n}}var c=e=>{let{x:t,w:n}=s(e),r=n.reduce((e,t)=>e+t,0);return t.map((e,t)=>({u:o(e),c:o(Math.sqrt(Math.max(0,1-e*e))),gamma:o(Math.asin(e)),weight:o(n[t]/r)}))},l=`vec3 hairNormal(vec3 T, vec3 L, vec3 V) {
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
  return smoothstep(${o(1)}, ${o(3)}, width);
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
${c(i).map(e=>`    mean += ${e.weight} * max(0.0, ${e.u} * sl + ${e.c} * vl);`).join(`
`)}
  }
  return shading.x + shading.y * mix(mean, point, k);
}
`,u=`${((e,t)=>`vec4 ${e}(vec3 S, vec3 vp, vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading) {
  vec4 sum = vec4(0.0);
${c(t).map(e=>`  sum += ${e.weight} * hairSheenAt(${e.u} * S + ${e.c} * vp, T, L, V, color, shading);`).join(`
`)}
  return sum;
}
`)(`hairSheenMean`,i)}${(e=>`vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading, vec2 across) {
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
`)(`hairSheenMean(S, vp, T, L, V, color, shading)`)}`,d=(e,t,n)=>`vec4 ${e}(HairGlassPixel p) {
  vec4 sum = vec4(0.0);
${c(t).map((e,t)=>`  sum += ${e.weight} * hairGlassAt(p, ${e.u}, ${e.c}, ${n?`uHairGlassTrt${t}`:`vec3(0.0)`});`).join(`
`)}
  return sum;
}
`,f=`${l}
vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading, vec2 across) {
  return vec4(0.0, 0.0, 0.0, 1.0);
}
`,p=`uniform vec3 uHairRubber;
${l}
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
${u}`,m=`uniform vec4 uHairGlass;
uniform vec4 uHairGlassB;
uniform vec4 uHairGlassC;
${Array.from({length:i},(e,t)=>`uniform vec3 uHairGlassTrt${t};`).join(`
`)}
${l}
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

${d(`hairGlassMean`,i,!0)}${d(`hairGlassMeanFine`,a,!1)}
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
`;function h(e){return n(e)?.glsl??f}var g=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function _(e,t){let n=Math.max(e,.001),{x:r}=s(i),a={};return r.forEach((e,r)=>{a[`uHairGlassTrt${r}`]=[-1,0,1].map(r=>{let i=Math.max(n+t*r,.001);return 2*Math.asin(e)-4*Math.asin(Math.min(1,Math.max(-1,e/i)))})}),a}function v(e){let t=e.material,r=t?n(t.name):void 0;return t&&r?r.values(t):{}}function y(e){return n(e)?.uniforms??[]}var b={rubber:{glsl:p,uniforms:[`uHairRubber`],values:e=>({uHairRubber:[g(e.gloss,0),Math.max(0,g(e.sharpness,0)),g(e.rim,0)]})},glass:{glsl:m,uniforms:[`uHairGlass`,`uHairGlassB`,`uHairGlassC`,...Array.from({length:i},(e,t)=>`uHairGlassTrt${t}`)],values:e=>{let t=e.dispersionMode===`shift`;return{uHairGlass:[g(e.tint,0),g(e.edge,1),g(e.mirror,0),g(e.gloss,0)],uHairGlassB:[g(e.sharpness,1),g(e.eta,1),0,t?g(e.secondShift,0):0],uHairGlassC:[g(e.dispersion,0),g(e.secondGloss,0),g(e.secondWidth,0),+!!t],..._(g(e.eta,1),g(e.dispersion,0))}},fine:e=>e.dispersionMode===`shift`&&g(e.secondGloss,0)!==0}};export{y as a,h as i,b as n,v as o,l as r,r as s,u as t};