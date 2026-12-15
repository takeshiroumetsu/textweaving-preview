import{J as e,Y as t,a as n,i as r,jt as i,m as a,o,q as s,r as c,s as l,t as u,w as d}from"./dependencies-BoCSKSI-.js";import{S as f,_ as p,a as m,b as h,d as g,g as _,n as v,o as y,t as b,x}from"./invert4-BbZnRTUF.js";var S=.001,C=e=>Number.isNaN(e)?0:Math.min(1,Math.max(0,e)),w=e=>Number.isNaN(e)||!(e>0)?0:e,T=e=>Number.isNaN(e)?S:Math.min(1,Math.max(e,S));function E(e,t){return!(e>0)||t===1/0?0:e===1/0?1:C(e/(e+Math.max(0,t)))}function D(e,t){return t===0||e===1?0:e===0?1/0:t*-Math.log(e)}var O=`#version 300 es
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
}`,k=`#version 300 es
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
}`,A=`#version 300 es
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
${_}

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
}`,j=`#version 300 es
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
}`,M=j.replace(`#version 300 es
`,`#version 300 es
#define SCATTER_BOX
`);function ee(e,t,n){let r=w(n),i=D(e,t),a=r===0?1:Math.exp(-r),o=E(r,Number.isNaN(i)?0:i),s=Math.exp(-(i+r))+(o===0?0:e*o*(1-a)*a/2);return s>0?-Math.log(s):1/0}function te(e,t,n){let r=T(e),i=r>=1?0:t*-Math.log(r),a=(Number.isNaN(i)?0:i)+w(n);return Number.isNaN(a)?0:a}function ne(e){let t=e.map(e=>e===1/0?1/0:Number.isNaN(e)?0:e===-1/0?-Number.MAX_VALUE:e),n=t.reduce((e,t)=>t!==1/0&&Math.abs(t)>e?Math.abs(t):e,0);if(!t.some(e=>e===1/0)&&n===0)return{color:[1,1,1],tint:0};let r=n>0?n:1;return{color:t.map(e=>e===1/0?0:e===0?1:Math.exp(-e/r)),tint:r}}var re=4,N=6,P=Float32Array.BYTES_PER_ELEMENT,ie=/^#[0-9a-f]{6}$/i,F=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,I=e=>{let{gl:t,baseProgramOf:n,programOf:r,uniformOf:i,createBoxProgram:a,boxLocations:o,boxSamplers:s,rebindBoxUnits:c,releaseBoxUnits:l,attributes:u,eyeUniform:d,shapeVersion:f}=e,h,g=!1,_=()=>{if(h||g)return h;let e;try{e=n(y,k)}catch{g=!0;return}let r=t.createBuffer();if(!r){t.deleteProgram(e),g=!0;return}let a=t=>i(e,t);return h={program:e,view:a(`uView`),proj:a(`uProj`),pass:a(`uPass`),front:a(`uFront`),back:a(`uBack`),light:a(`uLight`),eye:a(`uEye`),glass:a(`uGlass`),glassB:a(`uGlassB`),glassC:a(`uGlassC`),tangentBuffer:r},h},v,b=!1,x=!1,S=()=>{if(v||b)return v;let e;try{e=r(O,A)}catch{b=!0;return}let n=t.createBuffer();if(!n){t.deleteProgram(e),b=!0;return}let a=t=>i(e,t);try{v={program:e,view:a(`uView`),proj:a(`uProj`),pass:a(`uPass`),front:a(`uFront`),back:a(`uBack`),light:a(`uLight`),eye:a(`uEye`),glass:a(`uGlass`),glassB:a(`uGlassB`),glassC:a(`uGlassC`),thick:a(`uThick`),boxSpan:a(`uBoxSpan`),slopeBuffer:n}}catch{t.deleteProgram(e),t.deleteBuffer(n),b=!0;return}return v},C,w=!1,T=!1,E=()=>{if(C||w)return C;let e;try{e=n(y,j)}catch{w=!0;return}let r=t=>i(e,t);try{C={program:e,view:r(`uView`),proj:r(`uProj`),pass:r(`uPass`),light:r(`uLight`),eye:r(`uEye`),scatter:r(`uScatter`),scatterColor:r(`uScatterColor`),scatterB:r(`uScatterB`)}}catch{t.deleteProgram(e),w=!0;return}return C},D,I=!1,L=!1,ae=()=>(D||I||(D=a(A,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),pass:e(`uPass`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),glass:e(`uGlass`),glassB:e(`uGlassB`),glassC:e(`uGlassC`),thick:e(`uThick`),box:o(e)})),I=!D),D),R,z=!1,B=()=>(R||z||(R=a(M,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),pass:e(`uPass`),light:e(`uLight`),eye:e(`uEye`),scatter:e(`uScatter`),scatterColor:e(`uScatterColor`),scatterB:e(`uScatterB`),thick:e(`uThick`),box:o(e)})),z=!R),R),V=0,H=!1,oe=!1,se=e=>e.band?.glassMode===`scatter`,U,W,G,K,q,ce=1,le=0,ue,de,fe=null,J=new Float32Array,Y=new Float32Array,pe=new Float64Array,me=-1,he=(e,t)=>{let n=f(e);return pe.length<t*3&&(pe=new Float64Array(t*3),me=-1),me!==n&&(p({count:e.count,start:e.start,center:e.center,bandNormal:e.bandNormal},pe),me=n),pe};return{baseSource:()=>!h&&!g?[y,k]:void 0,baseReady:()=>h!==void 0,ensureBase:()=>_()!==void 0,flatSources(e,t){let n=[];return t.dispersionMode===`plate`&&!v&&!b&&n.push([O,A]),e.band?.glassMode===`scatter`&&!C&&!w&&n.push([y,j]),n},boxSources(e){let t=[];return!D&&!I&&t.push([m,A]),e&&!R&&!z&&t.push([m,M]),t},unavailable:()=>g||b&&x||L||T,begin(e,t,n){V=n,H=t.dispersionMode===`plate`,x=V>0||H,oe=se(e),L=!1,T=!1},wantsScatter:se,tangent:!0,ensureBoxFace:()=>ae()!==void 0,boxResult(e){L=!e},prepareFace(e){U=_(),G=e?D:void 0,W=U&&x&&!G?S():void 0;let t=U&&oe&&!(V>0)?E():void 0;return K=U&&oe&&V>0&&G?B():void 0,q=t??K,T=!!(U&&oe&&!q),U!==void 0},prepareColors(e,t,n){let r=n(e.glassColor&&ie.test(e.glassColor)?e.glassColor:`#ffffff`),i=e.glassHaze;if(ce=typeof i==`number`&&Number.isFinite(i)?Math.max(0,i):1,le=F(t.tint,0),ue=void 0,de=void 0,q){let e=e=>[e(r[0],le,ce),e(r[1],le,ce),e(r[2],le,ce)];ue=ne(e(ee)),de=ne(e(te))}return{face:r,shadow:ue?[...ue.color,1]:r}},shadowPlate:(e,n,r)=>{let i=e.bandNormal,a=e.start[e.count];J.length<a*6&&(J=new Float32Array(a*6));for(let e=0;e<a;e+=1)for(let t=0;t<3;t+=1){let n=i?i[e*3+t]:0,r=Number.isFinite(n)?n:0;J[e*6+t]=r,J[e*6+3+t]=r}t.uniform4f(r,F(n.eta,1),F(n.dispersion,0),ue?.tint??F(n.tint,0),1),fe??=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,fe),t.bufferData(t.ARRAY_BUFFER,J.subarray(0,a*6),t.DYNAMIC_DRAW),t.vertexAttribPointer(5,3,t.FLOAT,!1,3*P,0),t.enableVertexAttribArray(5)},drawFace(e,n){if(!U)return;let{items:r,points:i,halfWidth:a,indexCount:o,vao:f,boxVao:p,tangents:m,camera:h,view32:g,proj32:_,lightX:v,lightY:y,elevation:b,lighting:x,cloth:S,front:C,back:w,behind:T}=e,E=Math.cos(b),D=h.view,O=G??W??U;t.useProgram(O.program),t.uniformMatrix4fv(O.view,!1,g),t.uniformMatrix4fv(O.proj,!1,_),t.uniform4f(O.front,C[0],C[1],C[2],C[3]),t.uniform4f(O.back,w[0],w[1],w[2],w[3]),t.uniform3f(O.light,v*E,y*E,Math.sin(b)),d(O.eye,h,D),t.uniform4f(O.glass,F(n.tint,0),F(n.edge,1),F(n.mirror,0),F(n.gloss,0));let k=n.dispersionMode===`shift`;t.uniform4f(O.glassB,F(n.sharpness,1),F(n.eta,1),0,k?F(n.secondShift,0):0),t.uniform4f(O.glassC,F(n.dispersion,0),F(n.secondGloss,0),F(n.secondWidth,0),+!!k);let A=G??W;if(A&&t.uniform4f(A.thick,V,a,+!!H,+!!G),G&&p)t.bindVertexArray(p),s(G.box,0);else if(u(0),t.bindBuffer(t.ARRAY_BUFFER,U.tangentBuffer),t.bufferData(t.ARRAY_BUFFER,m.subarray(0,i*6),t.DYNAMIC_DRAW),t.vertexAttribPointer(4,3,t.FLOAT,!1,3*P,0),t.enableVertexAttribArray(4),W){let e=he(r,i);Y.length<i*6&&(Y=new Float32Array(i*6));for(let t=0;t<i;t+=1)for(let n=0;n<2;n+=1){let r=(t*2+n)*3;Y[r]=e[t*3],Y[r+1]=e[t*3+1],Y[r+2]=e[t*3+2]}t.bindBuffer(t.ARRAY_BUFFER,W.slopeBuffer),t.bufferData(t.ARRAY_BUFFER,Y.subarray(0,i*6),t.DYNAMIC_DRAW),t.vertexAttribPointer(N,3,t.FLOAT,!1,3*P,0),t.enableVertexAttribArray(N)}let j=()=>{G?t.drawElementsInstanced(t.TRIANGLES,o,t.UNSIGNED_INT,0,4):t.drawElements(t.TRIANGLES,o,t.UNSIGNED_INT,0)},M=q!==void 0;if(T&&(t.enable(t.DEPTH_TEST),t.depthFunc(t.LESS),t.depthMask(!0),t.colorMask(!1,!1,!1,!1),t.disable(t.BLEND),M&&(t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(0,re)),t.uniform1i(O.pass,0),j(),M&&(t.disable(t.POLYGON_OFFSET_FILL),t.polygonOffset(0,0)),t.colorMask(!0,!0,!0,!0),T(),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.useProgram(O.program),G&&p?(t.bindVertexArray(p),c()):t.bindVertexArray(f),t.enable(t.BLEND),t.blendEquation(t.FUNC_ADD),t.colorMask(!0,!0,!0,!0),t.depthMask(!0),t.depthFunc(t.LESS),M&&t.clear(t.DEPTH_BUFFER_BIT)),t.disable(t.DEPTH_TEST),t.uniform1i(O.pass,0),t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.ONE),j(),q&&de){let[e,r,i]=de.color;t.uniform4f(O.front,e,r,i,1),t.uniform4f(O.back,e,r,i,1),t.uniform4f(O.glass,de.tint,F(n.edge,1),F(n.mirror,0),F(n.gloss,0))}if(t.uniform1i(O.pass,1),t.blendFuncSeparate(t.ONE,t.ONE,t.ZERO,t.ONE),j(),q){let e=q;t.useProgram(e.program),t.uniformMatrix4fv(e.view,!1,g),t.uniformMatrix4fv(e.proj,!1,_),t.uniform3f(e.light,v*E,y*E,Math.sin(b)),d(e.eye,h,D),t.uniform4f(e.scatter,ce,le,x.ambient,x.diffuse),t.uniform4f(e.scatterColor,C[0],C[1],C[2],S[3]),t.uniform4f(e.scatterB,F(n.eta,1),F(n.edge,1),0,0),K&&(t.uniform4f(K.thick,V,a,+!!H,1),s(K.box,0)),t.uniform1i(e.pass,2),t.enable(t.DEPTH_TEST),t.depthMask(!0),t.depthFunc(t.LESS),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(0,re),t.colorMask(!1,!1,!1,!0),t.blendFuncSeparate(t.ZERO,t.ONE,t.ONE,t.ZERO),j(),t.disable(t.POLYGON_OFFSET_FILL),t.polygonOffset(0,0),t.disable(t.DEPTH_TEST),t.colorMask(!0,!0,!0,!0),t.uniform1i(e.pass,0),t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA),j(),t.useProgram(O.program),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!1),t.blendFuncSeparate(t.ONE_MINUS_DST_ALPHA,t.ONE,t.ZERO,t.ONE),j(),t.useProgram(e.program),t.uniform1i(e.pass,3),t.blendFuncSeparate(t.ONE_MINUS_DST_ALPHA,t.ONE,t.ONE,t.ZERO),j(),S[3]<1&&(t.disable(t.DEPTH_TEST),t.colorMask(!1,!1,!1,!0),t.uniform1i(e.pass,4),t.blendFuncSeparate(t.ZERO,t.ONE,t.ONE,t.ZERO),j(),t.colorMask(!0,!0,!0,!0)),t.disable(t.DEPTH_TEST),t.depthMask(!0),t.depthFunc(t.LESS)}G?l():(t.disableVertexAttribArray(4),W&&t.disableVertexAttribArray(N)),t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE)}}},L=(t,n,r)=>`vec4 ${t}(HairGlassPixel p) {
  vec4 sum = vec4(0.0);
${e(n).map((e,t)=>`  sum += ${e.weight} * hairGlassAt(p, ${e.u}, ${e.c}, ${r?`uHairGlassTrt${t}`:`vec3(0.0)`});`).join(`
`)}
  return sum;
}
`,ae=`uniform vec4 uHairGlass;
uniform vec4 uHairGlassB;
uniform vec4 uHairGlassC;
${Array.from({length:3},(e,t)=>`uniform vec3 uHairGlassTrt${t};`).join(`
`)}
${s}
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

${L(`hairGlassMean`,3,!0)}${L(`hairGlassMeanFine`,6,!1)}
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
`,R=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function z(e,n){let r=Math.max(e,.001),{x:i}=t(3),a={};return i.forEach((e,t)=>{a[`uHairGlassTrt${t}`]=[-1,0,1].map(t=>{let i=Math.max(r+n*t,.001);return 2*Math.asin(e)-4*Math.asin(Math.min(1,Math.max(-1,e/i)))})}),a}function B(e,t){let n=e.material;if(n?.name!==`glass`)return;let r=0;if(t===`band`&&e.band?.glassMode===`scatter`){let t=e.band.glassHaze;r=typeof t==`number`&&Number.isFinite(t)?Math.max(0,t):1}return{form:t,tint:R(n.tint,0),eta:R(n.eta,1),edge:R(n.edge,1),haze:r}}var V=/^#[0-9a-f]{6}$/i;function H(e){let t=e.band?.glassColor;return typeof t==`string`&&V.test(t)?t:`#ffffff`}var oe={layerAbove:e=>e.fuzz?.glassLayerAbove,sheen:{glsl:ae,uniforms:[`uHairGlass`,`uHairGlassB`,`uHairGlassC`,...Array.from({length:3},(e,t)=>`uHairGlassTrt${t}`)],values:e=>{let t=e.dispersionMode===`shift`;return{uHairGlass:[R(e.tint,0),R(e.edge,1),R(e.mirror,0),R(e.gloss,0)],uHairGlassB:[R(e.sharpness,1),R(e.eta,1),0,t?R(e.secondShift,0):0],uHairGlassC:[R(e.dispersion,0),R(e.secondGloss,0),R(e.secondWidth,0),+!!t],...z(R(e.eta,1),R(e.dispersion,0))}},fine:e=>e.dispersionMode===`shift`&&R(e.secondGloss,0)!==0},transmit:B,bandColor:H},se=`
// P130: 集光の関数(src/render/caustic.ts と同じ式・同じ定数)。
const float CAUSTIC_PERP_MIN = ${f(1e-4)};
const float CAUSTIC_LAND_MIN = ${f(.001)};
const float CAUSTIC_FAR = ${f(1e4)};
const float CAUSTIC_SPREAD_MIN = ${f(1e-6)};
const float CAUSTIC_NORMAL_MIN2 = ${f(1e-12)};
const float CAUSTIC_SPLIT_HALF = ${f(.25)};
const float CAUSTIC_FAST_SPLIT_HALF = ${f(1/64)};
const float CAUSTIC_THIN = ${f(x)};
const float CAUSTIC_THIN_SMOOTH = ${f(.001)};
const float CAUSTIC_ETA_MIN = ${f(1e-6)};
const float CAUSTIC_LIGHT_Z_MIN = ${f(1e-12)};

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

`,U=`${se}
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

`,W=`${se}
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
`,G=`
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
`,K=`precision highp sampler2D;
`,q=`    vBlurPx = blurPx;
    return;
  }`;function ce(e){if(e.split(K).length!==2||e.split(q).length!==2)throw Error(`mesh: the caustic vertex shader anchors are missing`);return e.replace(K,`${K}invariant gl_Position;
// P130: 縁の均しのつまみ c。
uniform float uCausticBend;
out vec3 vCausticCenter;
out vec3 vCausticTangent;
out vec2 vCausticNormal;
out float vCausticRadius;
out float vCausticBend;
${G}`).replace(q,`    vBlurPx = blurPx;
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
  }`)}var le=`// P133: channel ごとの η_c。
vec3 causticEtaRGB() {
  return vec3(uCausticOptics.x) + uCausticDispersion * vec3(-1.0, 0.0, 1.0);
}
vec3 causticExposureRGB(float bend, float wide, float thin) {
  return causticExposureFast(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, bend, causticEtaRGB(), uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}
vec3 causticUntouchedRGB(float wide, float thin) {
  return causticUntouchedFast(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, causticEtaRGB(), uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}`,ue=`// P131: 帯の画素の光の倍率 E を η で 1 度数える(P130 の路)。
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
}`,de=e=>`#version 300 es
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

${h}
${e?U:W}
${e?ue:le}
void main() {
  vec2 grad = vec2(dFdx(vAcrossPx), dFdy(vAcrossPx));
  float gradLength = length(grad);
  vec2 axis = gradLength > 1e-6 ? abs(grad / gradLength) : vec2(1.0, 0.0);
  float wide = max(axis.x, axis.y);
  float thin = min(axis.x, axis.y);
  if (uCausticPhase == 1) {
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
}`,fe=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,J=`#version 300 es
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
}`,Y=.25,pe=1.42,me=(e,t)=>`#version 300 es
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
  return texelFetch(uWin, ivec2(i & ${e}, i >> ${t}), 0);
}

void main() {
  int slot = gl_VertexID / 6;
  int c = gl_VertexID - 6 * slot;
  int k = int(winAt(3 * slot + 1).z + 0.5);
  vec4 a0 = winAt(3 * k);
  vec4 a1 = (int(a0.w + 0.5) & 1) == 1 ? a0 : winAt(3 * k + 3);
  float h = max(a0.z, a1.z) + ${pe.toFixed(2)};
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
}`,he=(e,t,n,r,i=``)=>`#version 300 es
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
  return texelFetch(uWin, ivec2(i & ${e}, i >> ${t}), 0);
}

vec4 pointAt(int i) {
  return texelFetch(uPoints, ivec2(i & ${e}, i >> ${t}), 0);
}

bool lastPoint(vec4 texel0) {
  return (int(texel0.w + 0.5) & 1) == 1;
}

${i}${n}
// P212・P229(issue #413・#446): 交点 entry が、交点の区間 (i, j)(点・端の球なら i = j)の線の端の針の点の面の外にあるか。
// 門と面は管の VS・縁の帯と同じ needleGateOfLine: 中心は潜りと端の沈めの後の軸の点(窓の texel 2 の xyz。管の VS の center・
// axisAt と同じ点)、届きは needleReach(実効の半径。帯と同じく区間の後の点 j の r)。i か j の中心が門の内の端の面で切る。
bool beyondNeedle(int i, int j, vec3 entry) {
  int line = int(pointAt(3 * i + 1).w + 0.5) >> 1;
  vec4 ci = winAt(3 * i + 2);
  vec4 cj = winAt(3 * j + 2);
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
  vec4 k0 = winAt(3 * k);
  int code = int(k0.w + 0.5);
  vec4 k1 = (code & 1) == 1 ? k0 : winAt(3 * k + 3);
  // 自分の区間で d > r(t) + 0.71 なら捨てる(布の下・被覆 0 も discard に統一)。
  if (reachGap(k0, k1, q) > 0.0) discard;
  vec4 range = winAt(3 * k + 1);
  int lo = int(range.x + 0.5);
  int hi = int(range.y + 0.5);
  // P139(issue #255): 画素の持ち主は、この線の区間のうち画素が r(t) + 0.71 の内に入る区間の番号の最小。持ち主でない
  // fragment は、安い距離の判定だけで捨てる(重い窓の loop を、区間の長方形の重なりの数だけ回さない)。値は D2 により
  // どの区間の fragment でも同じなので、持ち主が描いても先着が描いても画素は変わらない。画素に入る 2 つの区間は互いの窓に
  // 入る(中点の距離 ≤ 半長 + r + 0.71 の和)ので、持ち主の候補は窓の [lo, k) を見れば足りる。深さの NOTEQUAL は残す。
  // 近い区間ほど画素に入りやすいので、k − 1 から lo へ向けて見る(「k より小さい番号で入るものがあるか」は向きに依らない)。
  for (int j = k - 1; j >= lo; j--) {
    vec4 a = winAt(3 * j);
    vec4 b = lastPoint(a) ? a : winAt(3 * j + 3);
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
  vec4 aNext = winAt(3 * lo);
  vec4 paNext = winAt(3 * lo + 2);
  for (int j = lo; j <= hi; j++) {
    vec4 a = aNext;
    vec4 pa = paNext;
    bool jLast = lastPoint(a);
    vec4 b = jLast ? a : winAt(3 * j + 3);
    vec4 pb = jLast ? pa : winAt(3 * j + 3 + 2);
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
  vec4 m0 = winAt(3 * m);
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
    vec4 ae = winAt(3 * hitPoint + 2);
    rw = ae.w;
    entry = origin + hitAlong * ray;
    axisPoint = ae.xyz;
    T = pointAt(3 * hitPoint + 1).xyz;
    arc = pointAt(3 * hitPoint).w;
    bool isLast = lastPoint(winAt(3 * hitPoint));
    bool isFirst = hitPoint == 0 || lastPoint(winAt(3 * hitPoint - 3));
    if (isFirst && isLast) {
      capWhole = true;
    } else if (isFirst || isLast) {
      vec3 inner = winAt(3 * (isLast ? hitPoint - 1 : hitPoint + 1) + 2).xyz;
      capOut = dot(T, ae.xyz - inner) < 0.0 ? -T : T;
    }
  } else if (hitSegment >= 0) {
    vec4 a0 = winAt(3 * hitSegment + 2);
    vec4 a1 = winAt(3 * hitSegment + 3 + 2);
    rw = mix(a0.w, a1.w, hitT);
    entry = origin + hitAlong * ray;
    axisPoint = mix(a0.xyz, a1.xyz, hitT);
    T = mix(pointAt(3 * hitSegment + 1).xyz, pointAt(3 * hitSegment + 4).xyz, hitT);
    arc = mix(pointAt(3 * hitSegment).w, pointAt(3 * hitSegment + 3).w, hitT);
  } else if (endPoint >= 0) {
    // 端: 点を中心にした半径 r の球と視線の交点(目に近い方)。T・弧長・r はその点のもの。
    vec4 ae = winAt(3 * endPoint + 2);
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
    vec4 a0 = winAt(3 * m + 2);
    vec4 a1 = winAt(3 * m + 3 + 2);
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
  int needleJ = hitPoint >= 0 || endPoint >= 0 && hitSegment < 0 || lastPoint(winAt(3 * needleI)) ? needleI : needleI + 1;
  if (beyondNeedle(needleI, needleJ, entry)) discard;
${i?`  int line = int(pointAt(3 * needleI + 1).w + 0.5) >> 1;
  vec3 sewArc = sewArcOf(line);
  if (sewArc.z > 0.5) arc = sewArc.x + sewArc.y * arc;
`:``}  float tangentLength = length(T);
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
    vec3 phaseGrad = ${i?`sewArc.y * (T / max(uPly.y, 1e-6))`:`T / max(uPly.y, 1e-6)`} + aroundDir * (uPly.w * cosAround / max(rw, 1e-6));
    float phaseGradLength = length(phaseGrad);
    vec3 grooveDir = phaseGradLength > 1e-9 ? phaseGrad / phaseGradLength : vec3(0.0);
    float plyTilt = clamp(uPly.x * uPly.z * uPlyNormal.x * plySlopeH, -${r}, ${r});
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
}`,ge=.71,_e=new Float64Array,ve=new Float64Array,ye=new Float64Array;function be(e,t,n,r,i,a){if(r<=0)return;let o=n[r];ye.length<o&&(_e=new Float64Array(o),ve=new Float64Array(o),ye=new Float64Array(o));let s=ge+i;for(let i=0;i<r;i+=1){let r=n[i],o=n[i+1];for(let n=r;n<o;n+=1){let r=n+1<o?n+1:n,i=e[2*n],c=e[2*n+1],l=e[2*r],u=e[2*r+1],d=l-i,f=u-c,p=t[n],m=t[r];_e[n]=.5*(i+l),ve[n]=.5*(c+u),ye[n]=.5*Math.sqrt(d*d+f*f)+(p>m?p:m)+s,a[2*n]=n,a[2*n+1]=n}for(let e=r;e<o;e+=1){let t=_e[e],n=ve[e],r=ye[e],i=a[2*e+1];for(let s=e+1;s<o;s+=1){let o=_e[s]-t,c=ve[s]-n,l=r+ye[s];o*o+c*c<=l*l&&(i=s,e<a[2*s]&&(a[2*s]=e))}a[2*e+1]=i}}}function xe(e,t,n,r){for(let i=0;i<t;i+=1){let t=e[i],a=e[i+1];for(let e=t;e<a;e+=1)r[e]=n?t+a-1-e:e}}var Se=new Float32Array([1,1,1,1]),Ce=new Float32Array([-1,-1,-1,-1]);function X(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function we(e){let{gl:t,createProgram:n,lazySet:r,wantedWaiter:i,passBegin:a,passEnd:o}=e,[s,c,l]=e.unit.texture,{width:u,mask:d,shift:f}=e.texels,p=he(d,f,e.needleGateGlsl,e.plyMaxTilt),m=me(d,f),h=!1,_,y=e.framebufferCheck(),x=i(y),S=()=>{h=!0},C=(e,n,r)=>{if(e.width===n&&e.height===r)return y.status();e.absorb&&t.deleteTexture(e.absorb),e.reflect&&t.deleteTexture(e.reflect),e.depth&&t.deleteRenderbuffer(e.depth),t.bindFramebuffer(t.FRAMEBUFFER,e.framebuffer),t.activeTexture(c);let i=[t.createTexture(),t.createTexture()],a=[t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1];i.forEach((e,i)=>{t.bindTexture(t.TEXTURE_2D,e),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA16F,n,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.framebufferTexture2D(t.FRAMEBUFFER,a[i],t.TEXTURE_2D,e,0)}),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0);let o=t.createRenderbuffer();t.bindRenderbuffer(t.RENDERBUFFER,o),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,n,r),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,o),t.bindRenderbuffer(t.RENDERBUFFER,null);let s=y.made(e.framebuffer);return t.bindFramebuffer(t.FRAMEBUFFER,null),e.absorb=i[0],e.reflect=i[1],e.depth=o,e.width=n,e.height=r,s},w=r([[p,m],[J,fe]],e=>({programs:e,shaders:[]}),()=>{let e=[],r=[];try{r.push(n(p,e,m)),r.push(n(J,e,fe))}catch{for(let n of e)t.deleteShader(n);for(let e of r)t.deleteProgram(e);return null}return{programs:r,shaders:e}}),T=(e=t.drawingBufferWidth,n=t.drawingBufferHeight)=>{if(h)return;if(!_){let e=w.poll();if(e===void 0)return;if(!e)return S();let{programs:n,shaders:r}=e,i=t.getExtension(`EXT_color_buffer_float`),a=t.getExtension(`EXT_color_buffer_half_float`),o=i||a?t.createFramebuffer():null;if(!o){for(let e of r)t.deleteShader(e);for(let e of n)t.deleteProgram(e);return S()}let[s,c]=n,l=e=>t.getUniformLocation(s,e);_={line:s,compose:c,framebuffer:o,absorb:null,reflect:null,depth:null,width:-1,height:-1,u:{texWidth:l(`uTexWidth`),viewport:l(`uViewport`),invViewProj:l(`uInvViewProj`),eye:l(`uEye`),light:l(`uLight`),color:l(`uColor`),ply:l(`uPly`),plyNormal:l(`uPlyNormal`),glass:l(`uGlass`),glassB:l(`uGlassB`),glassC:l(`uGlassC`)},which:t.getUniformLocation(c,`uWhich`)},t.useProgram(s),t.uniform1i(l(`uWin`),v.transmitWindow),t.uniform1i(l(`uPoints`),v.points),t.uniform1i(l(`uLines`),v.lines),t.useProgram(c),t.uniform1i(t.getUniformLocation(c,`uAbsorb`),v.transmitAbsorb),t.uniform1i(t.getUniformLocation(c,`uReflect`),v.transmitReflect),t.useProgram(null)}let r=C(_,e,n);if(r===void 0)return;if(r)return _;let i=_;return i.absorb&&t.deleteTexture(i.absorb),i.reflect&&t.deleteTexture(i.reflect),i.depth&&t.deleteRenderbuffer(i.depth),t.deleteFramebuffer(i.framebuffer),t.deleteProgram(i.line),t.deleteProgram(i.compose),_=void 0,S()},E=[null,null,null],D=[0,0,0],O=2,k=new Float32Array,A=new Float64Array,j=new Float64Array,M=new Int32Array,ee=new Int32Array,te=new Float32Array(16),ne=new Float64Array(16),re=[{gpu:void 0,failed:!1},{gpu:void 0,failed:!1}],N=(t=!1)=>{let i=P();if(!i.set){let t=de(e.causticExact),a=ce(e.vertexShader);i.set=r([[t,a]],e=>e[0],()=>{try{return n(t,void 0,a)}catch{return null}})}return t?i.set.warm():i.set.poll()},P=()=>re[+!!e.causticExact],ie=()=>{let n=P();if(n.gpu||n.failed)return n.gpu;let r=N();if(r===void 0)return;if(r===null){n.failed=!0;return}let i=e=>t.getUniformLocation(r,e),a={...e.passOf(r),c:{phase:i(`uCausticPhase`),light:i(`uCausticLight`),optics:i(`uCausticOptics`),color:i(`uCausticColor`),samples:i(`uCausticSamples`),kappa:i(`uCausticKappa`),cloth:i(`uCausticCloth`),bend:i(`uCausticBend`),dispersion:i(`uCausticDispersion`),opacity:i(`uCausticOpacity`)}};return t.useProgram(r),t.uniform1i(i(`uCausticDark`),v.transmitAbsorb),t.uniform1i(i(`uCausticBright`),v.transmitReflect),t.useProgram(null),n.gpu=a,a},F=(n,r)=>{let{items:i,style:d,camera:f,thread:p,values:m,center:h}=r;a(`glass-target`);let g=i.start[i.count],_=t.drawingBufferWidth,v=t.drawingBufferHeight;j.length<g&&(j=new Float64Array(g),M=new Int32Array(g*2),ee=new Int32Array(g));let y=e.edgeScreen,x=e.edgeReach;for(let t=0;t<g;t+=1)j[t]=x[t]-e.edgeFringe;be(y,j,i.start,i.count,Y,M),xe(i.start,i.count,e.reverseSegments,ee);let S=Math.max(1,Math.ceil(g*3/u));k.length<u*S*4&&(k=new Float32Array(u*S*4));let C=k,w=1/0,T=1/0,re=-1/0,N=-1/0;for(let e=0;e<i.count;e+=1){let t=i.start[e],n=i.start[e+1];for(let r=t;r<n;r+=1){let t=r===n-1,i=t?r:r+1,a=r*3*4;C[a]=y[r*2],C[a+1]=y[r*2+1],C[a+2]=j[r],C[a+3]=2*e+ +!!t,C[a+4]=M[r*2],C[a+5]=M[r*2+1],C[a+6]=ee[r],C[a+7]=0,C[a+8]=A[r*4],C[a+9]=A[r*4+1],C[a+10]=A[r*4+2],C[a+11]=A[r*4+3];let o=(Math.max(j[r],j[i])+pe)*Math.SQRT2;for(let e of[r,i]){let t=y[e*2],n=y[e*2+1];t-o<w&&(w=t-o),t+o>re&&(re=t+o),n-o<T&&(T=n-o),n+o>N&&(N=n+o)}}}let P=Math.max(0,Math.floor(w)),ie=Math.max(0,Math.floor(T)),F=Math.min(_,Math.ceil(re)),I=Math.min(v,Math.ceil(N));O=(O+1)%3,t.activeTexture(s);let L=E[O];if(L?t.bindTexture(t.TEXTURE_2D,L):(L=t.createTexture(),E[O]=L,t.bindTexture(t.TEXTURE_2D,L),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)),S>D[O]&&(t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,u,S,0,t.RGBA,t.FLOAT,null),D[O]=S),t.texSubImage2D(t.TEXTURE_2D,0,0,0,u,S,t.RGBA,t.FLOAT,C),t.activeTexture(t.TEXTURE0),F>P&&I>ie){let r=F-P,a=I-ie;t.bindFramebuffer(t.FRAMEBUFFER,n.framebuffer),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),t.viewport(0,0,_,v),t.enable(t.SCISSOR_TEST),t.scissor(P,ie,r,a),t.colorMask(!0,!0,!0,!0),t.depthMask(!0),t.clearColor(0,0,0,0),t.clearDepth(1),e.skipping()||t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.useProgram(n.line);for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=f.proj[r*4+t]*f.view[e*4+r];ne[e*4+t]=n}b(ne,te);let o=f.view,c=d.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},l=d.light?.elevation??Math.PI/4,y=d.material,x=d.plyNormal;t.uniform1i(n.u.texWidth,u),t.uniform2f(n.u.viewport,_,v),t.uniformMatrix4fv(n.u.invViewProj,!1,te),f.fov>0?t.uniform4f(n.u.eye,h.x+o[2]*f.eye,h.y+o[6]*f.eye,o[10]*f.eye,1):t.uniform4f(n.u.eye,o[2],o[6],o[10],0),t.uniform3f(n.u.light,c.x*Math.cos(l),c.y*Math.cos(l),Math.sin(l)),t.uniform3f(n.u.color,p[0],p[1],p[2]),t.uniform4f(n.u.ply,m.ply,m.plyPitch,m.plyContrast,m.plySlope),t.uniform4f(n.u.plyNormal,x?X(x.gain,0):0,x?e.plyProfileCode(x.profile):0,x?X(x.notch,0):0,+!!x),t.uniform4f(n.u.glass,X(y?.tint,0),X(y?.edge,1),X(y?.mirror,0),X(y?.gloss,0));let S=y?.dispersionMode===`shift`;t.uniform4f(n.u.glassB,X(y?.sharpness,1),X(y?.eta,1),i.count,S?X(y?.secondShift,0):0),t.uniform4f(n.u.glassC,X(y?.dispersion,0),X(y?.secondGloss,0),X(y?.secondWidth,0),+!!S),t.activeTexture(s),t.bindTexture(t.TEXTURE_2D,L),t.activeTexture(t.TEXTURE0),t.disable(t.CULL_FACE),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.enable(t.DEPTH_TEST),t.depthFunc(t.NOTEQUAL),t.depthMask(!0),e.skipping()||t.drawArrays(t.TRIANGLES,0,6*g)}o(`glass-target`),a(`glass-compose`),F>P&&I>ie&&(t.bindFramebuffer(t.FRAMEBUFFER,null),t.disable(t.DEPTH_TEST),t.useProgram(n.compose),t.activeTexture(c),t.bindTexture(t.TEXTURE_2D,n.absorb),t.activeTexture(l),t.bindTexture(t.TEXTURE_2D,n.reflect),t.uniform1i(n.which,0),t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.ONE),e.skipping()||t.drawArrays(t.TRIANGLES,0,3),t.uniform1i(n.which,1),t.blendFuncSeparate(t.ONE,t.ONE,t.ZERO,t.ONE),e.skipping()||t.drawArrays(t.TRIANGLES,0,3)),t.bindFramebuffer(t.FRAMEBUFFER,null),t.disable(t.SCISSOR_TEST),t.viewport(0,0,_,v);for(let e of[l,c,s])t.activeTexture(e),t.bindTexture(t.TEXTURE_2D,null);t.activeTexture(t.TEXTURE0),t.colorMask(!0,!0,!0,!0),t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE),t.disable(t.CULL_FACE),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.depthMask(!0),t.depthFunc(t.LESS),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.bindVertexArray(null),o(`glass-compose`)},I=(n,r,i)=>{let{style:s,light:u,clothColor:d,thread:f,dir:p,elevation:m}=i;a(`caustic-min`);let h=s.material,g=e.useWithUniforms(n);t.uniform1i(g.mode,e.shadowMode),t.uniform3f(n.c.light,p.x*Math.cos(m),p.y*Math.cos(m),Math.sin(m)),t.uniform4f(n.c.optics,X(h?.eta,1),X(h?.tint,0),X(h?.causticGain,1),+!!e.causticZero),t.uniform3f(n.c.color,f[0],f[1],f[2]);let _=X(h?.causticSamples,8);t.uniform1i(n.c.samples,Math.min(2147483647,Math.max(1,Math.round(_)))),t.uniform2f(n.c.kappa,u.kappa,u.kappaDark),t.uniform4f(n.c.cloth,d[0],d[1],d[2],d[3]),t.uniform1f(n.c.opacity,1),t.uniform1f(n.c.bend,X(h?.causticBend,1)),t.uniform1f(n.c.dispersion,X(h?.dispersion,0)),t.bindFramebuffer(t.FRAMEBUFFER,r.framebuffer),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),t.disable(t.SCISSOR_TEST),t.colorMask(!0,!0,!0,!0),e.skipping()||(t.clearBufferfv(t.COLOR,0,Se),t.clearBufferfv(t.COLOR,1,Ce)),t.activeTexture(c),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(l),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.disable(t.DEPTH_TEST),t.enable(t.BLEND),t.blendEquation(t.MIN),t.uniform1i(n.c.phase,0),e.skipping()||e.drawStrips(),t.blendEquation(t.FUNC_ADD),o(`caustic-min`),a(`caustic-compose`),t.bindFramebuffer(t.FRAMEBUFFER,null),t.disable(t.BLEND),t.activeTexture(c),t.bindTexture(t.TEXTURE_2D,r.absorb),t.activeTexture(l),t.bindTexture(t.TEXTURE_2D,r.reflect),t.uniform1i(n.c.phase,1),e.skipping()||e.drawStrips(),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(c),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.enable(t.BLEND),t.enable(t.DEPTH_TEST),o(`caustic-compose`)},L,ae=(i=!1)=>{if(!L){let i=he(d,f,e.needleGateGlsl,e.plyMaxTilt,e.sewArcGlsl),a=([e])=>{let n=n=>t.getUniformLocation(e,n),r={texWidth:n(`uTexWidth`),viewport:n(`uViewport`),invViewProj:n(`uInvViewProj`),eye:n(`uEye`),light:n(`uLight`),color:n(`uColor`),ply:n(`uPly`),plyNormal:n(`uPlyNormal`),glass:n(`uGlass`),glassB:n(`uGlassB`),glassC:n(`uGlassC`)};return t.useProgram(e),t.uniform1i(n(`uWin`),v.transmitWindow),t.uniform1i(n(`uPoints`),v.points),t.uniform1i(n(`uLines`),v.lines),t.useProgram(null),{line:e,u:r}};L=r([[i,m]],a,()=>{try{return a([n(i,void 0,m)])}catch{return null}})}return i?L.warm():L.poll()},R,z,B,V=e=>(A.length<e*4&&(A=new Float64Array(e*4)),A),H=()=>{let t=B,n=z;return!t||!n?!1:(I(t,n,R),e.drawHairShadowAfterCompose(se),!0)},se=()=>{t.useProgram(B.program),t.bindVertexArray(e.vao),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.blendEquation(t.FUNC_ADD),t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE),t.colorMask(!0,!0,!0,!0),t.enable(t.BLEND),t.enable(t.DEPTH_TEST)},U=(n,r)=>{let i=B,a=z,o=e.colorChannels(R.style.print.color);return t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight),t.disable(t.DEPTH_TEST),t.activeTexture(c),t.bindTexture(t.TEXTURE_2D,a.absorb),t.activeTexture(l),t.bindTexture(t.TEXTURE_2D,a.reflect),t.activeTexture(t.TEXTURE0),t.useProgram(i.program),t.bindVertexArray(e.vao),t.uniform1i(i.c.phase,1),t.uniform4f(i.c.cloth,o[0],o[1],o[2],o[3]),t.uniform1f(i.c.opacity,n),t.enable(t.STENCIL_TEST),n<1?(t.stencilMask(2),t.stencilFunc(t.EQUAL,3,1),t.stencilOp(t.KEEP,t.KEEP,t.REPLACE),t.colorMask(!1,!1,!1,!1),t.disable(t.BLEND),e.skipping()||e.drawStrips(),t.colorMask(!0,!0,!0,!0),t.useProgram(r.program),t.bindVertexArray(r.vao),t.stencilMask(0),t.stencilFunc(t.EQUAL,1,3),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.uniform1i(r.cover,1),t.uniform4f(r.color,o[0],o[1],o[2],n),t.enable(t.BLEND),t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE),e.skipping()||t.drawArrays(t.TRIANGLES,0,3),t.useProgram(i.program),t.bindVertexArray(e.vao),t.stencilMask(2),t.stencilFunc(t.NOTEQUAL,0,2),t.stencilOp(t.KEEP,t.KEEP,t.ZERO),t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE),e.drawReverseStrip()):(t.stencilMask(0),t.stencilFunc(t.NOTEQUAL,0,1),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.enable(t.BLEND),t.blendFuncSeparate(t.ONE,t.ZERO,t.ZERO,t.ONE),e.skipping()||e.drawStrips()),t.stencilMask(0),t.stencilFunc(t.NOTEQUAL,0,1),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.bindVertexArray(r.vao),t.useProgram(r.program),!0},W={axis:V,keepAlpha:!1,noShadowSplit:!0,transmit:void 0,shadow:H,print:void 0,body:()=>{let t=R,n=z,r=t.hairFrame;r&&e.drawHairAtTubeDepth(r,!0),F(n,t),r&&e.drawHairAtTubeDepth(r,!1)}},G={sewProgramsReady:e=>h||ae(e)!==void 0,ready:e=>{let t=!0,n=w.poll();return n===void 0?t=!1:n&&(x.want(),T()===void 0&&!h&&(t=!1),g(e).kappa>0&&N()===void 0&&(t=!1)),t},warm:()=>{let t=!1,n;return[()=>{let e=w.warm();if(e===void 0)return!1;if(e===null||h)return t=!0,!0;if(y.pending()&&!y.settle())return!1;let r=T(1,1);return r===void 0&&!h?!1:(t=!0,n=r,!0)},e.lastStep(()=>t?!n||h?!0:!e.inputActive()&&(K(n.line,n,null),n=void 0,!0):!1),e.lastStep(()=>{let n=N(!0);return n===void 0?!1:n===null?!0:t?!_||h||P().gpu?!0:!e.inputActive()&&(K(n,_,e.vao,!0),!0):!1})]},begin:e=>{if(R=e,z=T(),z&&e.items.arcOrigin!==void 0){let e=ae();e&&(z={...z,...e})}if(B=z&&e.light.kappa>0?ie():void 0,z)return W.keepAlpha=B!==void 0,W.transmit=oe.transmit(e.style,`round`),W.print=B&&e.style.print?U:void 0,W},failed:()=>h||P().failed},K=(e,n,r,i=!1)=>{if(!t.isContextLost?.()){t.bindFramebuffer(t.FRAMEBUFFER,n.framebuffer),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),t.viewport(0,0,1,1);for(let e of[s,c,l])t.activeTexture(e),t.bindTexture(t.TEXTURE_2D,null);if(t.activeTexture(t.TEXTURE0),t.useProgram(e),i)for(let n of[`uPoints`,`uShadowPoints`,`uLines`,`uOrderTex`,`uCausticDark`,`uCausticBright`])t.uniform1i(t.getUniformLocation(e,n),v.transmitAbsorb);t.bindVertexArray(r),t.drawArrays(t.TRIANGLES,0,3),t.flush(),t.bindVertexArray(null),t.useProgram(null),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,t.drawingBufferWidth,t.drawingBufferHeight)}};return G}var Te=[{slot:`material`,html:`
          <!-- P153(issue #288): 帯のガラスの色(透け・影の色。表裏で同じ)。WebGL の帯のガラスでだけ効く。 -->
          <div class="control">
            <label for="glass-color-control">ガラスの色</label>
            <input id="glass-color-control" data-param="glassColor" type="color" />
          </div>
          <div class="control">
            <label for="glass-tint-control">ガラスの色の濃さ</label>
            <input id="glass-tint-control" data-param="glassTint" type="number" step="any" />
          </div>
          <!-- P160(issue #308): 帯のガラスの透け方(吸収 / 散乱)と濁り(散乱でだけ効く。上限なし)。WebGL の帯のガラスでだけ効く。 -->
          <div class="control">
            <label for="glass-mode-control">ガラスの透け方</label>
            <select id="glass-mode-control" data-param="glassMode"></select>
          </div>
          <div class="control">
            <label for="glass-haze-control">ガラスの濁り</label>
            <input id="glass-haze-control" data-param="glassHaze" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-edge-control">ガラスの縁の細さ</label>
            <input id="glass-edge-control" data-param="glassEdge" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-mirror-control">ガラスの映り込み</label>
            <input id="glass-mirror-control" data-param="glassMirror" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-gloss-control">ガラスの照りの強さ</label>
            <input id="glass-gloss-control" data-param="glassGloss" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-sharpness-control">ガラスの照りの鋭さ</label>
            <input id="glass-sharpness-control" data-param="glassSharpness" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-eta-control">ガラスの屈折率</label>
            <input id="glass-eta-control" data-param="glassEta" type="number" step="any" />
          </div>
          <!-- P120(issue #217): 分光の作り方(trt / shift)。丸のガラスでだけ効く。 -->
          <div class="control">
            <label for="glass-dispersion-mode-control">ガラスの分光の作り方</label>
            <select id="glass-dispersion-mode-control" data-param="glassDispersionMode"></select>
          </div>
          <!-- P118(issue #213): ガラスの分光(内の照りの虹)。丸のガラスでだけ効く。 -->
          <div class="control">
            <label for="glass-dispersion-control">ガラスの分光</label>
            <input id="glass-dispersion-control" data-param="glassDispersion" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-second-gloss-control">ガラスの内の照りの強さ</label>
            <input id="glass-second-gloss-control" data-param="glassSecondGloss" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-second-width-control">ガラスの内の照りの幅</label>
            <input id="glass-second-width-control" data-param="glassSecondWidth" type="number" step="any" />
          </div>
          <!-- P120(issue #217): shift の形のずれ(rad)。分光の作り方が shift のときだけ効く。 -->
          <div class="control">
            <label for="glass-second-shift-control">ガラスの内の照りのずれ</label>
            <input id="glass-second-shift-control" data-param="glassSecondShift" type="number" step="any" />
          </div>
          <!-- P129(issue #235): ガラスの影の透け t(影の暗い側の κ′ = clamp(κ(1 − t), 0, 1))。丸・帯のガラスで効く。 -->
          <div class="control">
            <label for="glass-shadow-clear-control">ガラスの影の透け</label>
            <input id="glass-shadow-clear-control" data-param="glassShadowClear" type="number" step="any" />
          </div>
          <!-- P130(issue #236): ガラスの影の集光(強さ g・標本数 K・縁の均し c)。丸のガラスでだけ効く。上限なし。 -->
          <div class="control">
            <label for="glass-caustic-gain-control">ガラスの集光の強さ</label>
            <input id="glass-caustic-gain-control" data-param="glassCausticGain" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-caustic-samples-control">ガラスの集光の標本数</label>
            <input id="glass-caustic-samples-control" data-param="glassCausticSamples" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-caustic-bend-control">ガラスの集光の縁の均し</label>
            <input id="glass-caustic-bend-control" data-param="glassCausticBend" type="number" step="any" />
          </div>
`},{slot:`fuzz`,html:`
          <div class="control">
            <!-- P357(issue #688): ガラスの毛の描きの路の境(毛の描き 1 回の量 = 毛 1 本の頂点の数 × 本数)。越えたら層の路、越えなければ 2 回の描き。上限を置かない。Infinity でいつも 2 回の描き。 -->
            <label for="glass-hair-layer-above-control">ガラスの毛の描き方を切り替える量</label>
            <input id="glass-hair-layer-above-control" data-param="glassHairLayerAbove" type="number" step="any" />
          </div>
`}],Z={glassColor:`#ffffff`,glassTint:.5,glassMode:`absorb`,glassHaze:1,glassEdge:5,glassMirror:0,glassGloss:.5,glassSharpness:30,glassEta:1.5,glassDispersion:0,glassSecondGloss:.5,glassSecondWidth:.3,glassDispersionMode:`trt`,glassSecondShift:.35,glassShadowClear:.5,glassCausticGain:1,glassCausticSamples:8,glassCausticBend:1,glassHairLayerAbove:25e5},Ee=e=>e,De=e=>e.material===`glass`,Q=(e,t)=>Number.isFinite(e)?e:t,Oe=/^#[0-9a-f]{6}$/i,ke=e=>typeof e==`string`&&Oe.test(e)&&e.toLowerCase()!==Z.glassColor,Ae=e=>e.glassDispersionMode===`shift`?`shift`:e.glassDispersionMode===`plate`?`plate`:`trt`,je=e=>e.glassMode===`scatter`?`scatter`:`absorb`,Me=[[`trt`,`跳ね返りの屈折`],[`shift`,`照りのずらし`],[`plate`,`平行な板`]],Ne=[[`absorb`,`吸収`],[`scatter`,`散乱`]],$=[...n,l(`素材をガラスにする`,({params:e})=>De(e),[`material`])],Pe=[...$,o(`糸の色を白以外にする`,({params:e})=>a(e)||ke(e.threadColor),[`section`]),o(`ガラスの色を白以外にする`,({params:e})=>!a(e)||ke(Ee(e).glassColor),[`section`])],Fe=[...$,l(`ガラスの分光の作り方を照りのずらしにする`,({params:e})=>Ae(Ee(e))===`shift`,[`glassDispersionMode`])],Ie=[...$,c],Le=[...Ie,l(`ガラスの透け方を散乱にする`,({params:e})=>je(Ee(e))===`scatter`,[`glassMode`])],Re=[...$,r],ze={keys:Object.keys(Z),defaults:Z,infinityKeys:[`glassHairLayerAbove`],normalize:e=>{let t=e;return{glassColor:Oe.test(t.glassColor)?t.glassColor:Z.glassColor,glassTint:Q(t.glassTint,Z.glassTint),glassMode:je(e),glassHaze:Number.isFinite(t.glassHaze)?Math.max(0,t.glassHaze):Z.glassHaze,glassEdge:Q(t.glassEdge,Z.glassEdge),glassMirror:Q(t.glassMirror,Z.glassMirror),glassGloss:Q(t.glassGloss,Z.glassGloss),glassSharpness:Q(t.glassSharpness,Z.glassSharpness),glassEta:Q(t.glassEta,Z.glassEta),glassDispersion:Q(t.glassDispersion,Z.glassDispersion),glassSecondGloss:Q(t.glassSecondGloss,Z.glassSecondGloss),glassSecondWidth:Q(t.glassSecondWidth,Z.glassSecondWidth),glassDispersionMode:Ae(e),glassSecondShift:Q(t.glassSecondShift,Z.glassSecondShift),glassShadowClear:Q(t.glassShadowClear,Z.glassShadowClear),glassCausticGain:Q(t.glassCausticGain,Z.glassCausticGain),glassCausticSamples:Number.isFinite(t.glassCausticSamples)?Math.max(1,Math.round(t.glassCausticSamples)):Z.glassCausticSamples,glassCausticBend:Q(t.glassCausticBend,Z.glassCausticBend),glassHairLayerAbove:typeof t.glassHairLayerAbove==`number`&&(Number.isFinite(t.glassHairLayerAbove)||t.glassHairLayerAbove===1/0)?t.glassHairLayerAbove:Z.glassHairLayerAbove}},style:(e,t)=>{let n=e;t.band&&(t.band.glassColor=n.glassColor,n.glassMode===`scatter`&&(t.band.glassMode=`scatter`,t.band.glassHaze=n.glassHaze)),t.material={name:`glass`,tint:n.glassTint,edge:n.glassEdge,mirror:n.glassMirror,gloss:n.glassGloss,sharpness:n.glassSharpness,eta:n.glassEta,dispersion:n.glassDispersion,secondGloss:n.glassSecondGloss,secondWidth:n.glassSecondWidth,dispersionMode:n.glassDispersionMode,secondShift:n.glassSecondShift,shadowClear:n.glassShadowClear,causticGain:n.glassCausticGain,causticSamples:n.glassCausticSamples,causticBend:n.glassCausticBend}},fuzzStyle:(e,t)=>{let n=e.glassHairLayerAbove;De(e)&&typeof n==`number`&&(t.glassLayerAbove=n)},dependencies:{glassColor:Ie,glassTint:Pe,glassMode:Ie,glassHaze:Le,glassEdge:$,glassMirror:$,glassGloss:$,glassSharpness:$,glassEta:$,glassDispersion:$,glassSecondGloss:$,glassSecondWidth:$,glassDispersionMode:$,glassSecondShift:Fe,glassShadowClear:$,glassCausticGain:Re,glassCausticSamples:Re,glassCausticBend:Re,glassHairLayerAbove:[...$,u]},dependencyBefore:e=>e===`glassColor`?`bandFront`:e===`glassHairLayerAbove`?`bandThickness`:`fuzzAmount`,coreGates:{bandFace:e=>e.webgl===!1,splitShadow:()=>!1,hairShadow:({params:e})=>{let t=Ee(e).glassShadowClear;return!(typeof t==`number`&&Number.isFinite(t)&&t>=1)},hairSelfShadow:()=>!1,hairRootDark:l(`素材をガラス以外にする`,({params:e})=>!De(e),[`material`])},notices:{shade:e=>e.webgl!==!1&&De(e.params)?`ガラスでは影にだけ効く`:null,glassHairLayerAbove:e=>De(e.params)&&d(e.params.fuzzAmount)?e.hairLayerNote??null:null,glassDispersionMode:e=>e.webgl!==!1&&De(e.params)&&!a(e.params)&&Ae(Ee(e.params))===`plate`?`平行な板は断面が帯のときだけ効く。断面が丸のときは跳ね返りの屈折で描く`:null},selects:{glassDispersionMode:Me,glassMode:Ne},units:{glassSecondWidth:`度`,glassSecondShift:`度`,glassShadowClear:`割合`,glassCausticGain:`倍`,glassCausticSamples:`個`},degreeKeys:[`glassSecondWidth`,`glassSecondShift`],dynamicUnits:{glassDispersion:e=>e.glassDispersionMode===`shift`?`rad`:``},panels:Te};i({name:`glass`,mesh:{stages:we},traits:{shadowClear:e=>e.shadowClear,tablePlay:!1,cameraFast:!1},band:{strategy:I,warmScatter:e=>e.band?.glassMode===`scatter`},hair:oe,ui:ze});