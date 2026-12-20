import{Et as e,kt as t}from"./dependencies-C-SI1OB2.js";function n(t){return e(t)?.hair?.sheen}function r(e){let r=e.material?.name;return t(r)&&n(r)?r:`standard`}var i=e=>{let t=e.toPrecision(9);return/[.e]/.test(t)?t:`${t}.0`};function a(e){let t=[],n=[];for(let r=1;r<=e;r+=1){let i=Math.cos(Math.PI*(r-.25)/(e+.5)),a=1;for(let t=0;t<100;t+=1){let t=1,n=0;for(let r=1;r<=e;r+=1){let e=n;n=t,t=((2*r-1)*i*n-(r-1)*e)/r}a=e*(i*t-n)/(i*i-1);let r=i;if(i=r-t/a,Math.abs(i-r)<1e-15)break}t.push(i),n.push(2/((1-i*i)*a*a))}return{x:t,w:n}}var o=e=>{let{x:t,w:n}=a(e),r=n.reduce((e,t)=>e+t,0);return t.map((e,t)=>({u:i(e),c:i(Math.sqrt(Math.max(0,1-e*e))),gamma:i(Math.asin(e)),weight:i(n[t]/r)}))},s=`vec3 hairNormal(vec3 T, vec3 L, vec3 V) {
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
  return smoothstep(${i(1)}, ${i(3)}, width);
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
${o(3).map(e=>`    mean += ${e.weight} * max(0.0, ${e.u} * sl + ${e.c} * vl);`).join(`
`)}
  }
  return shading.x + shading.y * mix(mean, point, k);
}
`,c=`${((e,t)=>`vec4 ${e}(vec3 S, vec3 vp, vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading) {
  vec4 sum = vec4(0.0);
${o(t).map(e=>`  sum += ${e.weight} * hairSheenAt(${e.u} * S + ${e.c} * vp, T, L, V, color, shading);`).join(`
`)}
  return sum;
}
`)(`hairSheenMean`,3)}${(e=>`vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading, vec2 across) {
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
`)(`hairSheenMean(S, vp, T, L, V, color, shading)`)}`,l=`${s}
vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading, vec2 across) {
  return vec4(0.0, 0.0, 0.0, 1.0);
}
`;function u(e){return n(e)?.glsl??l}function d(e){let t=e.material,r=t?n(t.name):void 0;return t&&r?r.values(t):{}}function f(e){return n(e)?.uniforms??[]}export{i as a,d as c,a as i,r as l,s as n,u as o,o as r,f as s,c as t};