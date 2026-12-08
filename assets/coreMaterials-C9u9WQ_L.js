var e=[{name:`silk`,label:`シルク`,keys:[`silk`]},{name:`rubber`,label:`ゴム`,keys:[`rubber`]},{name:`glass`,label:`ガラス`,keys:[`glass`]},{name:`irid`,label:`玉虫`,keys:[`irid`]},{name:`neon`,label:`ネオン`,keys:[`neon`,`glow`]},{name:`fiber`,label:`光ファイバー`,keys:[`fiber`]}],t=[`silk`,`rubber`,`irid`,`neon`,`fiber`,`glass`],n=[`irid`],r=t=>e.some(e=>e.name===t),i=new Map;function a(e){if(i.has(e.name))throw Error(`material ${e.name} is already registered`);i.set(e.name,e)}function o(e){if(e===void 0||!r(e))return;let t=i.get(e);if(!t)throw Error(`素材 "${e}" が登録されていない`);return t}function s(e){return e===void 0||!r(e)?void 0:i.get(e)}function c(e){return r(e)?O[e]:void 0}function l(e){let t=e.material?.name;return r(t)&&c(t)?t:`standard`}var u=3,d=6,f=e=>{let t=e.toPrecision(9);return/[.e]/.test(t)?t:`${t}.0`};function p(e){let t=[],n=[];for(let r=1;r<=e;r+=1){let i=Math.cos(Math.PI*(r-.25)/(e+.5)),a=1;for(let t=0;t<100;t+=1){let t=1,n=0;for(let r=1;r<=e;r+=1){let e=n;n=t,t=((2*r-1)*i*n-(r-1)*e)/r}a=e*(i*t-n)/(i*i-1);let r=i;if(i=r-t/a,Math.abs(i-r)<1e-15)break}t.push(i),n.push(2/((1-i*i)*a*a))}return{x:t,w:n}}var m=e=>{let{x:t,w:n}=p(e),r=n.reduce((e,t)=>e+t,0);return t.map((e,t)=>({u:f(e),c:f(Math.sqrt(Math.max(0,1-e*e))),gamma:f(Math.asin(e)),weight:f(n[t]/r)}))},h=`vec3 hairNormal(vec3 T, vec3 L, vec3 V) {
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
  return smoothstep(${f(1)}, ${f(3)}, width);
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
${m(u).map(e=>`    mean += ${e.weight} * max(0.0, ${e.u} * sl + ${e.c} * vl);`).join(`
`)}
  }
  return shading.x + shading.y * mix(mean, point, k);
}
`,g=`${((e,t)=>`vec4 ${e}(vec3 S, vec3 vp, vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading) {
  vec4 sum = vec4(0.0);
${m(t).map(e=>`  sum += ${e.weight} * hairSheenAt(${e.u} * S + ${e.c} * vp, T, L, V, color, shading);`).join(`
`)}
  return sum;
}
`)(`hairSheenMean`,u)}${(e=>`vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading, vec2 across) {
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
`)(`hairSheenMean(S, vp, T, L, V, color, shading)`)}`,_=(e,t,n)=>`vec4 ${e}(HairGlassPixel p) {
  vec4 sum = vec4(0.0);
${m(t).map((e,t)=>`  sum += ${e.weight} * hairGlassAt(p, ${e.u}, ${e.c}, ${n?`uHairGlassTrt${t}`:`vec3(0.0)`});`).join(`
`)}
  return sum;
}
`,v=`${h}
vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading, vec2 across) {
  return vec4(0.0, 0.0, 0.0, 1.0);
}
`,y=`uniform vec4 uHairSilk;
uniform float uHairSilkStreak;
${h}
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
${g}`,b=`uniform vec3 uHairRubber;
${h}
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
${g}`,x=`uniform vec4 uHairGlass;
uniform vec4 uHairGlassB;
uniform vec4 uHairGlassC;
${Array.from({length:u},(e,t)=>`uniform vec3 uHairGlassTrt${t};`).join(`
`)}
${h}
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

${_(`hairGlassMean`,u,!0)}${_(`hairGlassMeanFine`,d,!1)}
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
`;function S(e){return c(e)?.glsl??v}var C=1e6,w=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function T(e,t){let n=Math.max(e,.001),{x:r}=p(u),i={};return r.forEach((e,r)=>{i[`uHairGlassTrt${r}`]=[-1,0,1].map(r=>{let i=Math.max(n+t*r,.001);return 2*Math.asin(e)-4*Math.asin(Math.min(1,Math.max(-1,e/i)))})}),i}function E(e){let t=e.material,n=t?c(t.name):void 0;return t&&n?n.values(t):{}}function D(e){return c(e)?.uniforms??[]}var O={silk:{glsl:y,uniforms:[`uHairSilk`,`uHairSilkStreak`],values:e=>({uHairSilk:[w(e.gloss,0),Math.max(0,w(e.sharpness,0)),w(e.shift,0),Math.min(1,Math.max(0,w(e.dim,0)))],uHairSilkStreak:[Math.max(0,w(e.streak,C))]})},rubber:{glsl:b,uniforms:[`uHairRubber`],values:e=>({uHairRubber:[w(e.gloss,0),Math.max(0,w(e.sharpness,0)),w(e.rim,0)]})},glass:{glsl:x,uniforms:[`uHairGlass`,`uHairGlassB`,`uHairGlassC`,...Array.from({length:u},(e,t)=>`uHairGlassTrt${t}`)],values:e=>{let t=e.dispersionMode===`shift`;return{uHairGlass:[w(e.tint,0),w(e.edge,1),w(e.mirror,0),w(e.gloss,0)],uHairGlassB:[w(e.sharpness,1),w(e.eta,1),0,t?w(e.secondShift,0):0],uHairGlassC:[w(e.dispersion,0),w(e.secondGloss,0),w(e.secondWidth,0),+!!t],...T(w(e.eta,1),w(e.dispersion,0))}},fine:e=>e.dispersionMode===`shift`&&w(e.secondGloss,0)!==0}},k=e=>e.shadowClear,A={glass:{shadowClear:k,tablePlay:!1,cameraFast:!1},fiber:{shadowClear:k,roundHair:!1,flow:!0}},j={glass:{warmScatter:e=>e.band?.glassMode===`scatter`}};for(let{name:t}of e){if(n.includes(t))continue;let e=A[t],r=O[t],i=j[t];a({name:t,...e?{traits:e}:{},...r?{hair:{sheen:r}}:{},...i?{band:i}:{}})}export{o as a,e as c,l as i,t as l,D as n,a as o,E as r,s,S as t};