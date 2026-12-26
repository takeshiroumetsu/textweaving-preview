import{a as e,i as t,n,o as r,p as i,r as a,wt as o}from"./dependencies-BSh_OfzZ.js";import{a as s,i as ee,n as te,o as ne,r as re,s as c,t as ie}from"./stages-CGHxIPno.js";import{_ as l,d as ae,g as u,m as d,n as f,t as p,u as m}from"./bandGl--wP4NBmp.js";import{r as oe}from"./invert4-BGb-Wpc1.js";var h=.001,g=e=>Number.isNaN(e)?0:Math.min(1,Math.max(0,e)),_=e=>Number.isNaN(e)||!(e>0)?0:e,v=e=>Number.isNaN(e)?h:Math.min(1,Math.max(e,h));function y(e,t){return!(e>0)||t===1/0?0:e===1/0?1:g(e/(e+Math.max(0,t)))}function b(e,t){return t===0||e===1?0:e===0?1/0:t*-Math.log(e)}function x(e){let t=e?.mirror??0;if(t===0||!Number.isFinite(t))return`uniform`;switch(e?.surroundMode){case`gradient`:case`room`:return`procedural`;case`image`:return re(e)?`image`:`procedural`;default:return`uniform`}}var S=e=>e===`uniform`?``:`
${s(e===`image`)}
uniform bool uGlassUseSurround;

vec3 glassReflection(float highlight, float mirror, vec3 N, vec3 V) {
  if (!uGlassUseSurround || mirror == 0.0) return vec3(highlight + mirror);
  return vec3(highlight) + mirror * thinfilmSurround(reflect(-V, N));
}
`,C=e=>e===`uniform`?`vec3(highlight + fresnel * uGlass.z)`:`glassReflection(highlight, fresnel * uGlass.z, N, V)`;function se(e,t,n){let r=t(`uGlassUseSurround`),i=ne(e,t,n);return(t,a,o,s=!0)=>{(s||n)&&i(s?t:void 0,a,o),e.uniform1i(r,+!!s)}}var ce=`#version 300 es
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
  vFace = 0.0;
  vec4 clip = uProj * (uView * vec4(aPosition, 1.0));
  clip.z = (aDepth * 2.0 - 1.0) * clip.w;
  gl_Position = clip;
}`,le=e=>`#version 300 es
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
uniform vec4 uGlassC;${S(e)}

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
  outColor = vec4((${C(e)} + second) * coverage, 0.0);
}`,ue=e=>`#version 300 es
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
${m}${S(e)}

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
  outColor = vec4((${C(e)} + second) * coverage, 0.0);
}`,de=`#version 300 es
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
}`,fe=de.replace(`#version 300 es
`,`#version 300 es
#define SCATTER_BOX
`);function pe(e,t,n){let r=_(n),i=b(e,t),a=r===0?1:Math.exp(-r),o=y(r,Number.isNaN(i)?0:i),s=Math.exp(-(i+r))+(o===0?0:e*o*(1-a)*a/2);return s>0?-Math.log(s):1/0}function me(e,t,n){let r=v(e),i=r>=1?0:t*-Math.log(r),a=(Number.isNaN(i)?0:i)+_(n);return Number.isNaN(a)?0:a}function he(e){let t=e.map(e=>e===1/0?1/0:Number.isNaN(e)?0:e===-1/0?-Number.MAX_VALUE:e),n=t.reduce((e,t)=>t!==1/0&&Math.abs(t)>e?Math.abs(t):e,0);if(!t.some(e=>e===1/0)&&n===0)return{color:[1,1,1],tint:0};let r=n>0?n:1;return{color:t.map(e=>e===1/0?0:e===0?1:Math.exp(-e/r)),tint:r}}var ge=4,w=6,T=Float32Array.BYTES_PER_ELEMENT,_e=/^#[0-9a-f]{6}$/i,E=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function ve(e,t){let{gl:n,baseProgramOf:r,programOf:i,uniformOf:a,createBoxProgram:o,boxLocations:s,boxSamplers:ne,releaseBoxUnits:re,attributes:c,eyeUniform:ie,shapeVersion:l}=e,u=le(t),d=ue(t),[,,m,h]=oe.hairPrecompute,g=t===`image`?ee(n,[m,h]):void 0,_=(e,r)=>{if(t!==`uniform`){g&&n.useProgram(e);try{return se(n,r,g)}finally{g&&n.useProgram(null)}}},v,y=!1,b=()=>{if(v||y)return v;let e;try{e=r(f,u)}catch{y=!0;return}let t=n.createBuffer();if(!t){n.deleteProgram(e),y=!0;return}let i=t=>a(e,t);return v={program:e,view:i(`uView`),proj:i(`uProj`),pass:i(`uPass`),front:i(`uFront`),back:i(`uBack`),light:i(`uLight`),eye:i(`uEye`),glass:i(`uGlass`),glassB:i(`uGlassB`),glassC:i(`uGlassC`),bindSurround:_(e,i),tangentBuffer:t},v},x,S=!1,C=!1,ve=()=>{if(x||S)return x;let e;try{e=i(ce,d)}catch{S=!0;return}let t=n.createBuffer();if(!t){n.deleteProgram(e),S=!0;return}let r=t=>a(e,t);try{x={program:e,view:r(`uView`),proj:r(`uProj`),pass:r(`uPass`),front:r(`uFront`),back:r(`uBack`),light:r(`uLight`),eye:r(`uEye`),glass:r(`uGlass`),glassB:r(`uGlassB`),glassC:r(`uGlassC`),bindSurround:_(e,r),thick:r(`uThick`),slopeBuffer:t}}catch{n.deleteProgram(e),n.deleteBuffer(t),S=!0;return}return x},D,O=!1,k=!1,ye=()=>{if(D||O)return D;let e;try{e=r(f,de)}catch{O=!0;return}let t=t=>a(e,t);try{D={program:e,view:t(`uView`),proj:t(`uProj`),pass:t(`uPass`),light:t(`uLight`),eye:t(`uEye`),scatter:t(`uScatter`),scatterColor:t(`uScatterColor`),scatterB:t(`uScatterB`)}}catch{n.deleteProgram(e),O=!0;return}return D},A,j=!1,M=!1,be=()=>(A||j||(A=o(d,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),pass:e(`uPass`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),eye:e(`uEye`),glass:e(`uGlass`),glassB:e(`uGlassB`),glassC:e(`uGlassC`),bindSurround:_(t,e),thick:e(`uThick`),box:s(e)})),j=!A),A),N,P=!1,xe=()=>(N||P||(N=o(fe,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),pass:e(`uPass`),light:e(`uLight`),eye:e(`uEye`),scatter:e(`uScatter`),scatterColor:e(`uScatterColor`),scatterB:e(`uScatterB`),thick:e(`uThick`),box:s(e)})),P=!N),N),F=0,I=!1,L=!1,R=e=>e.band?.glassMode===`scatter`,z,B,V,H,U,W=1,G=0,K,q,Se=null,J=new Float32Array,Y=new Float32Array,X=new Float64Array,Z=-1,Q=(e,t)=>{let n=l(e);return X.length<t*3&&(X=new Float64Array(t*3),Z=-1),Z!==n&&(ae({count:e.count,start:e.start,center:e.center,bandNormal:e.bandNormal},X),Z=n),X};return{baseSource:()=>!v&&!y?[f,u]:void 0,baseReady:()=>v!==void 0,ensureBase:()=>b()!==void 0,flatSources(e,t){let n=[];return t.dispersionMode===`plate`&&!x&&!S&&n.push([ce,d]),e.band?.glassMode===`scatter`&&!D&&!O&&n.push([f,de]),n},boxSources(e){let t=[];return!A&&!j&&t.push([p,d]),e&&!N&&!P&&t.push([p,fe]),t},unavailable:()=>y||S&&C||M||k,begin(e,t,n){F=n,I=t.dispersionMode===`plate`,C=F>0||I,L=R(e),M=!1,k=!1},wantsScatter:R,tangent:!0,ensureBoxFace:()=>be()!==void 0,boxResult(e){M=!e},prepareFace(e){z=b(),V=e?A:void 0,B=z&&C&&!V?ve():void 0;let t=z&&L&&!(F>0)?ye():void 0;return H=z&&L&&F>0&&V?xe():void 0,U=t??H,k=!!(z&&L&&!U),z!==void 0},prepareColors(e,t,n){let r=n(e.glassColor&&_e.test(e.glassColor)?e.glassColor:`#ffffff`),i=e.glassHaze;if(W=typeof i==`number`&&Number.isFinite(i)?Math.max(0,i):1,G=E(t.tint,0),K=void 0,q=void 0,U){let e=e=>[e(r[0],G,W),e(r[1],G,W),e(r[2],G,W)];K=he(e(pe)),q=he(e(me))}return{face:r,shadow:K?[...K.color,1]:r}},shadowPlate:(e,t,r)=>{let i=e.bandNormal,a=e.start[e.count];J.length<a*6&&(J=new Float32Array(a*6));for(let e=0;e<a;e+=1)for(let t=0;t<3;t+=1){let n=i?i[e*3+t]:0,r=Number.isFinite(n)?n:0;J[e*6+t]=r,J[e*6+3+t]=r}n.uniform4f(r,E(t.eta,1),E(t.dispersion,0),K?.tint??E(t.tint,0),1),Se??=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,Se),n.bufferData(n.ARRAY_BUFFER,J.subarray(0,a*6),n.DYNAMIC_DRAW),n.vertexAttribPointer(5,3,n.FLOAT,!1,3*T,0),n.enableVertexAttribArray(5)},drawFace(e,t){if(!z)return;let{items:r,points:i,halfWidth:a,indexCount:o,boxVao:s,tangents:ee,camera:l,view32:ae,proj32:u,lightX:d,lightY:f,elevation:p,lighting:m,cloth:oe,front:h,back:_}=e,v=Math.cos(p),y=l.view,b=V??B??z;n.useProgram(b.program),b.bindSurround?.(t,d,f,!L),g&&n.activeTexture(n.TEXTURE0),n.uniformMatrix4fv(b.view,!1,ae),n.uniformMatrix4fv(b.proj,!1,u),n.uniform4f(b.front,h[0],h[1],h[2],h[3]),n.uniform4f(b.back,_[0],_[1],_[2],_[3]),n.uniform3f(b.light,d*v,f*v,Math.sin(p)),ie(b.eye,l,y),n.uniform4f(b.glass,E(t.tint,0),E(t.edge,1),E(t.mirror,0),E(t.gloss,0));let x=t.dispersionMode===`shift`;n.uniform4f(b.glassB,E(t.sharpness,1),E(t.eta,1),0,x?E(t.secondShift,0):0),n.uniform4f(b.glassC,E(t.dispersion,0),E(t.secondGloss,0),E(t.secondWidth,0),+!!x);let S=V??B;if(S&&n.uniform4f(S.thick,F,a,+!!I,+!!V),V&&s)n.bindVertexArray(s),ne(V.box,0);else if(c(0),n.bindBuffer(n.ARRAY_BUFFER,z.tangentBuffer),n.bufferData(n.ARRAY_BUFFER,ee.subarray(0,i*6),n.DYNAMIC_DRAW),n.vertexAttribPointer(4,3,n.FLOAT,!1,3*T,0),n.enableVertexAttribArray(4),B){let e=Q(r,i);Y.length<i*6&&(Y=new Float32Array(i*6));for(let t=0;t<i;t+=1)for(let n=0;n<2;n+=1){let r=(t*2+n)*3;Y[r]=e[t*3],Y[r+1]=e[t*3+1],Y[r+2]=e[t*3+2]}n.bindBuffer(n.ARRAY_BUFFER,B.slopeBuffer),n.bufferData(n.ARRAY_BUFFER,Y.subarray(0,i*6),n.DYNAMIC_DRAW),n.vertexAttribPointer(w,3,n.FLOAT,!1,3*T,0),n.enableVertexAttribArray(w)}let C=()=>{V?n.drawElementsInstanced(n.TRIANGLES,o,n.UNSIGNED_INT,0,4):n.drawElements(n.TRIANGLES,o,n.UNSIGNED_INT,0)};if(te(n,b.pass,C,()=>{if(!U||!q)return;let[e,r,i]=q.color;n.uniform4f(b.front,e,r,i,1),n.uniform4f(b.back,e,r,i,1),n.uniform4f(b.glass,q.tint,E(t.edge,1),E(t.mirror,0),E(t.gloss,0))}),U){let e=U;n.useProgram(e.program),n.uniformMatrix4fv(e.view,!1,ae),n.uniformMatrix4fv(e.proj,!1,u),n.uniform3f(e.light,d*v,f*v,Math.sin(p)),ie(e.eye,l,y),n.uniform4f(e.scatter,W,G,m.ambient,m.diffuse),n.uniform4f(e.scatterColor,h[0],h[1],h[2],oe[3]),n.uniform4f(e.scatterB,E(t.eta,1),E(t.edge,1),0,0),H&&(n.uniform4f(H.thick,F,a,+!!I,1),ne(H.box,0)),n.uniform1i(e.pass,2),n.enable(n.DEPTH_TEST),n.depthMask(!0),n.depthFunc(n.LESS),n.enable(n.POLYGON_OFFSET_FILL),n.polygonOffset(0,ge),n.colorMask(!1,!1,!1,!0),n.blendFuncSeparate(n.ZERO,n.ONE,n.ONE,n.ZERO),C(),n.disable(n.POLYGON_OFFSET_FILL),n.polygonOffset(0,0),n.disable(n.DEPTH_TEST),n.colorMask(!0,!0,!0,!0),n.uniform1i(e.pass,0),n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA),C(),n.useProgram(b.program),n.enable(n.DEPTH_TEST),n.depthFunc(n.LEQUAL),n.depthMask(!1),n.blendFuncSeparate(n.ONE_MINUS_DST_ALPHA,n.ONE,n.ZERO,n.ONE),C(),n.useProgram(e.program),n.uniform1i(e.pass,3),n.blendFuncSeparate(n.ONE_MINUS_DST_ALPHA,n.ONE,n.ONE,n.ZERO),C(),oe[3]<1&&(n.disable(n.DEPTH_TEST),n.colorMask(!1,!1,!1,!0),n.uniform1i(e.pass,4),n.blendFuncSeparate(n.ZERO,n.ONE,n.ONE,n.ZERO),C(),n.colorMask(!0,!0,!0,!0)),n.disable(n.DEPTH_TEST),n.depthMask(!0),n.depthFunc(n.LESS)}V?re():(n.disableVertexAttribArray(4),B&&n.disableVertexAttribArray(w)),g?.unbind(),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE)}}}var D=e=>{let t=ve(e,`uniform`),n={uniform:t},r=t,i=t=>{let r=x(t);return n[r]??=ve(e,r)};return{...t,baseSource:e=>i(e).baseSource(e),baseReady:e=>i(e).baseReady(e),ensureBase:e=>i(e).ensureBase(e),flatSources:(e,t)=>i(t).flatSources(e,t),boxSources:(e,t)=>i(t).boxSources(e),begin(e,t,n){r=i(t),r.begin(e,t,n)},unavailable:()=>r.unavailable(),ensureBoxFace:()=>r.ensureBoxFace(),boxResult:e=>r.boxResult(e),prepareFace:e=>r.prepareFace(e),prepareColors:(...e)=>r.prepareColors(...e),shadowPlate:(...e)=>r.shadowPlate(...e),drawFace:(e,t)=>r.drawFace(e,t)}},O=`
// P130: 集光の関数(src/render/caustic.ts と同じ式・同じ定数)。
const float CAUSTIC_PERP_MIN = ${l(1e-4)};
const float CAUSTIC_LAND_MIN = ${l(.001)};
const float CAUSTIC_FAR = ${l(1e4)};
const float CAUSTIC_SPREAD_MIN = ${l(1e-6)};
const float CAUSTIC_NORMAL_MIN2 = ${l(1e-12)};
const float CAUSTIC_SPLIT_HALF = ${l(.25)};
const float CAUSTIC_FAST_SPLIT_HALF = ${l(1/64)};
const float CAUSTIC_THIN = ${l(u)};
const float CAUSTIC_THIN_SMOOTH = ${l(.001)};
const float CAUSTIC_ETA_MIN = ${l(1e-6)};
const float CAUSTIC_LIGHT_Z_MIN = ${l(1e-12)};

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

`,k=`${O}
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

`,ye=`${O}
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
`,A=`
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
`,j=`precision highp sampler2D;
`,M=`    vBlurPx = blurPx;
    return;
  }`;function be(e){if(e.split(j).length!==2||e.split(M).length!==2)throw Error(`mesh: the caustic vertex shader anchors are missing`);return e.replace(j,`${j}invariant gl_Position;
// P130: 縁の均しのつまみ c。
uniform float uCausticBend;
out vec3 vCausticCenter;
out vec3 vCausticTangent;
out vec2 vCausticNormal;
out float vCausticRadius;
out float vCausticBend;
${A}`).replace(M,`    vBlurPx = blurPx;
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
  }`)}var N=`// P133: channel ごとの η_c。
vec3 causticEtaRGB() {
  return vec3(uCausticOptics.x) + uCausticDispersion * vec3(-1.0, 0.0, 1.0);
}
vec3 causticExposureRGB(float bend, float wide, float thin) {
  return causticExposureFast(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, bend, causticEtaRGB(), uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}
vec3 causticUntouchedRGB(float wide, float thin) {
  return causticUntouchedFast(vAcrossPx, vRadiusPx, vBlurPx, wide, thin, causticEtaRGB(), uCausticColor, uCausticOptics.y, uCausticSamples, uCausticOptics.w > 0.5);
}`,P=`// P131: 帯の画素の光の倍率 E を η で 1 度数える(P130 の路)。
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
}`,xe=e=>`#version 300 es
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

${d}
${e?k:ye}
${e?P:N}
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
}`,F=e=>({windowSampler:`uWin`,windowDeclaration:`uniform sampler2D uWin;`,composeSelector:`uWhich`,composeDeclaration:`uniform int uWhich;`,uniforms:`uniform vec3 uLight;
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
uniform vec4 uGlassC;${S(e)}`,shade:t=>`float acrossN = dot(N, across);
  float ply = 1.0;
  if (!cut && uPlyNormal.w > 0.5) {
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
    vec3 phaseGrad = arcScale * (T / max(uPly.y, 1e-6)) + aroundDir * (uPly.w * cosAround / max(rw, 1e-6));
    float phaseGradLength = length(phaseGrad);
    vec3 grooveDir = phaseGradLength > 1e-9 ? phaseGrad / phaseGradLength : vec3(0.0);
    float plyTilt = clamp(uPly.x * uPly.z * uPlyNormal.x * plySlopeH, -${t}, ${t});
    N = normalize(N - plyTilt * grooveDir);
  } else if (!cut) {
    float plyWave = 0.5 + 0.5 * sin(6.28318530718 * (arc / max(uPly.y, 1e-6) + uPly.w * acrossN));
    ply = 1.0 - uPly.x * uPly.z * plyWave;
  }
  // 透過(Beer–Lambert。厚みは通過距離 / 直径)と縁(Schlick)。
  vec3 transmit = pow(max(uColor, vec3(1e-3)), vec3(uGlass.x * thick)) * ply;
  float eta = max(uGlassB.y, 1e-3);
  float f0 = (eta - 1.0) * (eta - 1.0) / ((eta + 1.0) * (eta + 1.0));
  float facing = clamp(dot(N, V), 0.0, 1.0);
  facing = mix(facing, openingFacing(facing), openingWeight);
  float edge = max(uGlass.y, 1e-3);
  float fresnel = f0 + (1.0 - f0) * pow(1.0 - facing, edge);
  factor = transmit * (1.0 - fresnel);
  if (cut) {
    // 切断面から入った光は、奥の曲面も通る。胴と同じ Schlick の式を出口の角度で評価する。
    float exitFacing = openingFacing(clamp(dot(farN, V), 0.0, 1.0));
    float exitFresnel = f0 + (1.0 - f0) * pow(1.0 - exitFacing, edge);
    factor *= 1.0 - exitFresnel;
  }
  vec3 halfway = uLight + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-9 ? halfway / halfwayLength : V;
  float lit = dot(N, uLight);
  float highlight = uGlass.w * pow(max(dot(N, halfway), 0.0), max(uGlassB.x, 1e-3)) * smoothstep(-0.05, 0.05, lit);
  reflected = ${C(e)};
  // 切断面での表の照りに、奥の曲面で反射して戻る成分を足す。
  if (cut) {
    N = farN;
    lit = dot(N, uLight);
  }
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
  reflected += second;`}),I=[{slot:`material`,html:`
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
            <label for="glass-surround-mode-control">ガラスの周りの景色</label>
            <select id="glass-surround-mode-control" data-param="glassSurroundMode"></select>
          </div>
          <div class="control">
            <label for="glass-surround-bright-control">ガラスの真上の明るさ</label>
            <input id="glass-surround-bright-control" data-param="glassSurroundBright" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-surround-dark-control">ガラスの横の明るさ</label>
            <input id="glass-surround-dark-control" data-param="glassSurroundDark" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-room-wall-color-control">ガラスの部屋の壁の色</label>
            <input id="glass-room-wall-color-control" data-param="glassRoomWallColor" type="color" />
          </div>
          <div class="control">
            <label for="glass-room-wall-bright-control">ガラスの部屋の壁の明るさ</label>
            <input id="glass-room-wall-bright-control" data-param="glassRoomWallBright" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-room-floor-color-control">ガラスの部屋の床の色</label>
            <input id="glass-room-floor-color-control" data-param="glassRoomFloorColor" type="color" />
          </div>
          <div class="control">
            <label for="glass-room-floor-bright-control">ガラスの部屋の床の明るさ</label>
            <input id="glass-room-floor-bright-control" data-param="glassRoomFloorBright" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-room-ceiling-color-control">ガラスの部屋の天井の色</label>
            <input id="glass-room-ceiling-color-control" data-param="glassRoomCeilingColor" type="color" />
          </div>
          <div class="control">
            <label for="glass-room-ceiling-bright-control">ガラスの部屋の天井の明るさ</label>
            <input id="glass-room-ceiling-bright-control" data-param="glassRoomCeilingBright" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-room-window-color-control">ガラスの部屋の明かり取りの色</label>
            <input id="glass-room-window-color-control" data-param="glassRoomWindowColor" type="color" />
          </div>
          <div class="control">
            <label for="glass-room-window-bright-control">ガラスの部屋の明かり取りの明るさ</label>
            <input id="glass-room-window-bright-control" data-param="glassRoomWindowBright" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glass-surround-image-file-control">ガラスの周りの画像のファイル</label>
            <input id="glass-surround-image-file-control" type="file" accept="image/*" aria-describedby="glass-surround-image-note" />
            <span id="glass-surround-image-note" data-surround-image-note role="status" hidden></span>
          </div>
          <div class="control">
            <label for="glass-surround-image-bright-control">ガラスの周りの画像の明るさ</label>
            <input id="glass-surround-image-bright-control" data-param="glassSurroundImageBright" type="number" step="any" />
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
`}],L={glassColor:`#ffffff`,glassTint:.5,glassMode:`absorb`,glassHaze:1,glassEdge:5,glassMirror:0,glassSurroundMode:`uniform`,glassSurroundBright:c.thinfilmSurroundBright,glassSurroundDark:c.thinfilmSurroundDark,glassRoomWallColor:c.thinfilmRoomWallColor,glassRoomWallBright:c.thinfilmRoomWallBright,glassRoomFloorColor:c.thinfilmRoomFloorColor,glassRoomFloorBright:c.thinfilmRoomFloorBright,glassRoomCeilingColor:c.thinfilmRoomCeilingColor,glassRoomCeilingBright:c.thinfilmRoomCeilingBright,glassRoomWindowColor:c.thinfilmRoomWindowColor,glassRoomWindowBright:c.thinfilmRoomWindowBright,glassSurroundImageBright:c.thinfilmSurroundImageBright,glassGloss:.5,glassSharpness:30,glassEta:1.5,glassDispersion:0,glassSecondGloss:.5,glassSecondWidth:.3,glassDispersionMode:`trt`,glassSecondShift:.35,glassShadowClear:.5,glassCausticGain:1,glassCausticSamples:8,glassCausticBend:1},R=e=>e,z=e=>e.material===`glass`,B=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,V=/^#[0-9a-f]{6}$/i,H=(e,t)=>typeof e==`string`&&V.test(e)?e:t,U=e=>e===`gradient`||e===`room`||e===`image`?e:L.glassSurroundMode,W=e=>typeof e==`string`&&V.test(e)&&e.toLowerCase()!==L.glassColor,G=e=>e.glassDispersionMode===`shift`?`shift`:e.glassDispersionMode===`plate`?`plate`:`trt`,K=e=>e.glassMode===`scatter`?`scatter`:`absorb`,q=[[`trt`,`跳ね返りの屈折`],[`shift`,`照りのずらし`],[`plate`,`平行な板`]],Se=[[`absorb`,`吸収`],[`scatter`,`散乱`]],J=[...t,r(`素材をガラスにする`,({params:e})=>z(e),[`material`])],Y=[...J,e(`ガラスの映り込みを 0 以外にする`,({params:e})=>B(R(e).glassMirror,L.glassMirror)!==0)],X=(e,t)=>[...Y,r(`ガラスの周りの景色を${t}にする`,({params:t})=>U(R(t).glassSurroundMode)===e,[`glassSurroundMode`])],Z=X(`gradient`,`勾配`),Q=X(`room`,`部屋`),Ce=X(`image`,`画像`),we=[...J,e(`糸の色を白以外にする`,({params:e})=>i(e)||W(e.threadColor),[`section`]),e(`ガラスの色を白以外にする`,({params:e})=>!i(e)||W(R(e).glassColor),[`section`])],Te=[...J,r(`ガラスの分光の作り方を照りのずらしにする`,({params:e})=>G(R(e))===`shift`,[`glassDispersionMode`])],Ee=[...J,n],De=[...Ee,r(`ガラスの透け方を散乱にする`,({params:e})=>K(R(e))===`scatter`,[`glassMode`])],$=[...J,a],Oe={keys:Object.keys(L),defaults:L,normalize:e=>{let t=e;return{glassColor:V.test(t.glassColor)?t.glassColor:L.glassColor,glassTint:B(t.glassTint,L.glassTint),glassMode:K(e),glassHaze:Number.isFinite(t.glassHaze)?Math.max(0,t.glassHaze):L.glassHaze,glassEdge:B(t.glassEdge,L.glassEdge),glassMirror:B(t.glassMirror,L.glassMirror),glassSurroundMode:U(t.glassSurroundMode),glassSurroundBright:B(t.glassSurroundBright,L.glassSurroundBright),glassSurroundDark:B(t.glassSurroundDark,L.glassSurroundDark),glassRoomWallColor:H(t.glassRoomWallColor,L.glassRoomWallColor),glassRoomWallBright:B(t.glassRoomWallBright,L.glassRoomWallBright),glassRoomFloorColor:H(t.glassRoomFloorColor,L.glassRoomFloorColor),glassRoomFloorBright:B(t.glassRoomFloorBright,L.glassRoomFloorBright),glassRoomCeilingColor:H(t.glassRoomCeilingColor,L.glassRoomCeilingColor),glassRoomCeilingBright:B(t.glassRoomCeilingBright,L.glassRoomCeilingBright),glassRoomWindowColor:H(t.glassRoomWindowColor,L.glassRoomWindowColor),glassRoomWindowBright:B(t.glassRoomWindowBright,L.glassRoomWindowBright),glassSurroundImageBright:B(t.glassSurroundImageBright,L.glassSurroundImageBright),glassGloss:B(t.glassGloss,L.glassGloss),glassSharpness:B(t.glassSharpness,L.glassSharpness),glassEta:B(t.glassEta,L.glassEta),glassDispersion:B(t.glassDispersion,L.glassDispersion),glassSecondGloss:B(t.glassSecondGloss,L.glassSecondGloss),glassSecondWidth:B(t.glassSecondWidth,L.glassSecondWidth),glassDispersionMode:G(e),glassSecondShift:B(t.glassSecondShift,L.glassSecondShift),glassShadowClear:B(t.glassShadowClear,L.glassShadowClear),glassCausticGain:B(t.glassCausticGain,L.glassCausticGain),glassCausticSamples:Number.isFinite(t.glassCausticSamples)?Math.max(1,Math.round(t.glassCausticSamples)):L.glassCausticSamples,glassCausticBend:B(t.glassCausticBend,L.glassCausticBend)}},style:(e,t)=>{let n=e;t.band&&(t.band.glassColor=n.glassColor,n.glassMode===`scatter`&&(t.band.glassMode=`scatter`,t.band.glassHaze=n.glassHaze)),t.material={name:`glass`,tint:n.glassTint,edge:n.glassEdge,mirror:n.glassMirror,surroundMode:n.glassSurroundMode,surroundBright:n.glassSurroundBright,surroundDark:n.glassSurroundDark,roomWallColor:n.glassRoomWallColor,roomWallBright:n.glassRoomWallBright,roomFloorColor:n.glassRoomFloorColor,roomFloorBright:n.glassRoomFloorBright,roomCeilingColor:n.glassRoomCeilingColor,roomCeilingBright:n.glassRoomCeilingBright,roomWindowColor:n.glassRoomWindowColor,roomWindowBright:n.glassRoomWindowBright,surroundImageBright:n.glassSurroundImageBright,gloss:n.glassGloss,sharpness:n.glassSharpness,eta:n.glassEta,dispersion:n.glassDispersion,secondGloss:n.glassSecondGloss,secondWidth:n.glassSecondWidth,dispersionMode:n.glassDispersionMode,secondShift:n.glassSecondShift,shadowClear:n.glassShadowClear,causticGain:n.glassCausticGain,causticSamples:n.glassCausticSamples,causticBend:n.glassCausticBend}},dependencies:{glassColor:Ee,glassTint:we,glassMode:Ee,glassHaze:De,glassEdge:J,glassMirror:J,glassSurroundMode:Y,glassSurroundBright:Z,glassSurroundDark:Z,glassRoomWallColor:Q,glassRoomWallBright:Q,glassRoomFloorColor:Q,glassRoomFloorBright:Q,glassRoomCeilingColor:Q,glassRoomCeilingBright:Q,glassRoomWindowColor:Q,glassRoomWindowBright:Q,glassSurroundImageBright:Ce,glassGloss:J,glassSharpness:J,glassEta:J,glassDispersion:J,glassSecondGloss:J,glassSecondWidth:J,glassDispersionMode:J,glassSecondShift:Te,glassShadowClear:J,glassCausticGain:$,glassCausticSamples:$,glassCausticBend:$},dependencyBefore:e=>e===`glassColor`?`bandFront`:`fuzzAmount`,coreGates:{bandFace:e=>e.webgl===!1,splitShadow:()=>!1},notices:{shade:e=>e.webgl!==!1&&z(e.params)?`ガラスでは影にだけ効く`:null,glassDispersionMode:e=>e.webgl!==!1&&z(e.params)&&!i(e.params)&&G(R(e.params))===`plate`?`平行な板は断面が帯のときだけ効く。断面が丸のときは跳ね返りの屈折で描く`:null},selects:{glassSurroundMode:[[`uniform`,`一様`],[`gradient`,`勾配`],[`room`,`部屋`],[`image`,`画像`]],glassDispersionMode:q,glassMode:Se},units:{glassSecondWidth:`度`,glassSecondShift:`度`,glassShadowClear:`割合`,glassCausticGain:`倍`,glassCausticSamples:`個`},degreeKeys:[`glassSecondWidth`,`glassSecondShift`],surroundImage:{modeKey:`glassSurroundMode`,brightnessKey:`glassSurroundImageBright`,fileId:`glass-surround-image-file-control`,hideWhenDisabled:!0},dynamicUnits:{glassDispersion:e=>e.glassDispersionMode===`shift`?`rad`:``},panels:I};function ke(e){let t=t=>{let n=t===`image`?ee(e.gl):void 0;return ie(e,{shader:F(t),glassSurround:t===`uniform`?void 0:t=>{let r=se(e.gl,t,n);return({style:e,dir:t})=>r(e.material,t.x,t.y)},afterLine:n?.unbind,caustics:{fragment:xe,vertex:be,samples:8,phaseMin:0,phaseCompose:1}})},n=t(`uniform`),r={uniform:n},i=n,a=e=>{let n=x(e.material);return r[n]??=t(n)};return{warm:n.warm,ready:e=>a(e).ready(e),sewProgramsReady:(e,t)=>a(t).sewProgramsReady?.(e,t)??!0,begin(e){return i=a(e.style),i.begin(e)},failed:()=>i.failed()}}o({name:`glass`,mesh:{stages:ke},traits:{shadowClear:e=>e.shadowClear,tablePlay:!1,cameraFast:!1},band:{strategy:D,warmScatter:e=>e.band?.glassMode===`scatter`},ui:Oe});