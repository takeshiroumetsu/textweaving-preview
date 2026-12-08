import{o as e}from"./coreMaterials-C9u9WQ_L.js";var t=[650,532,450],n=.1;function r(e){let t=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;return{a:[t(e.thickness,0),t(e.range,0),t(e.eta,1),t(e.mix,0)],b:[t(e.layer,0),t(e.film,0),t(e.gloss,0),t(e.sharpness,0)]}}var i=`uniform vec4 uIridA;
uniform vec4 uIridB;

// P343: 膜の照り返し R_λ(c)(3 波長 650 / 532 / 450 nm)。src/render/irid.ts の iridFilmReflect と同じ式。
vec3 iridFilmReflect(float c) {
  float n = max(uIridA.z, 0.001);
  float ct = sqrt(max(0.0, 1.0 - (1.0 - c * c) / (n * n)));
  float d = max(0.0, uIridA.x * (1.0 + uIridA.y * (1.0 - c)));
  float phase = 12.5663706144 * n * d * ct;
  return 0.5 - 0.5 * cos(phase / vec3(${t.map(e=>e.toFixed(1)).join(`, `)}));
}

// P343: 玉虫の色(clamp の後、premultiply の前)。src/render/irid.ts の shade と同じ式。
vec3 iridShade(vec3 N, vec3 V, vec3 L, vec3 color, float ambient, float diffuse, float ply) {
  float lit = dot(N, L);
  float ground = ambient + diffuse * max(0.0, lit);
  float c = clamp(dot(N, V), 0.0, 1.0);
  vec3 film = iridFilmReflect(c);
  float layer = clamp(uIridB.x, 0.0, 1.0);
  float edge = 1.0 - c;
  float W = uIridB.y * (${n.toFixed(1)} + ${.9.toFixed(1)} * edge * edge);
  float w = clamp(layer * W, 0.0, 1.0);
  float m = clamp(uIridA.w, 0.0, 1.0) * (1.0 - layer);
  vec3 halfway = L + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-6 ? halfway / halfwayLength : V;
  float nh = max(0.0, dot(N, halfway));
  float strength = uIridB.z * pow(max(nh, 1e-6), max(uIridB.w, 0.0)) * smoothstep(-0.2, 0.2, lit);
  vec3 glossColor = iridFilmReflect(clamp(dot(halfway, V), 0.0, 1.0));
  vec3 groundPart = (1.0 - w) * ground * mix(color, film, m) * ply;
  vec3 filmPart = w * film * ply;
  return clamp(groundPart + filmPart + strength * glossColor * 2.0, 0.0, 1.0);
}
`,a=`${i}
vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  return iridShade(N, V, uLight, uColor, uShading.x, uShading.y, ply);
}`,o=`#version 300 es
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
${i}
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
  vec3 shaded = iridShade(N, V, uLight, surface.rgb, uAmbient, uDiffuse, 1.0);
  float opacity = coverage * surface.a;
  outColor = vec4(shaded * opacity, opacity);
}`,s=(e,t,n,i)=>{let a=r(i);e.uniform4f(t,a.a[0],a.a[1],a.a[2],a.a[3]),e.uniform4f(n,a.b[0],a.b[1],a.b[2],a.b[3])};e({name:`irid`,mesh:{light:{glsl:a,uniforms:[`uIridA`,`uIridB`],apply:(e,[t,n],r)=>s(e,t,n,r)}},band:{opaque:{vertex:`rubber`,fragment:o,uniforms:[`uIridA`,`uIridB`],apply:(e,[t,n],r)=>s(e,t,n,r)}}});