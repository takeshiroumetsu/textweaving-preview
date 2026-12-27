import{wt as e}from"./dependencies-xfix4O2a.js";import{S as t,f as n,i as r,n as i,v as a,w as o}from"./invert4-Cg8QpktN.js";import{a as s,c,d as l,f as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./stages-DgQkZx18.js";var y=34028234663852886e22,b=e=>{let t=e===`line`;return`
uniform vec3 uLight;
// 照り返しの明るさ、照りの強さ、照りの鋭さ。
uniform vec3 uThinfilmGlint;

vec3 thinfilmGlint(float thickness, vec3 N, vec3 V${e===`plain`?``:`, bool filterPhase, vec2 thicknessStep`}) {
  float nl = dot(N, uLight);
${t?``:`  if (!(uThinfilmGlint.y > 0.0 && nl > 0.0)) return vec3(0.0);
`}  vec3 halfway = uLight + V;
  float halfLength = length(halfway);
  vec3 H = ${t?`pick(halfLength > 1e-9, halfway / halfLength, V)`:`halfLength > 1e-9 ? halfway / halfLength : V`};
  float nh = clamp(dot(N, H), 0.0, 1.0);
  float sharpness = uThinfilmGlint.z;
${t?`  float shape = pick(sharpness == 0.0, 1.0, min(${y}, pow(nh, sharpness)));
`:`  if (nh == 0.0 && sharpness < 0.0) return vec3(0.0);
  float shape = sharpness == 0.0 ? 1.0 : min(${y}, pow(nh, sharpness));
`}  float strength = uThinfilmGlint.y * min(1.0, nl / ${f});
${t?`  bool lit = both(both(uThinfilmGlint.y > 0.0, nl > 0.0),
                  both(!both(nh == 0.0, sharpness < 0.0), both(shape != 0.0, strength != 0.0)));
`:`  if (shape == 0.0 || strength == 0.0) return vec3(0.0);
`}  vec3 reflection;
  vec3 farWall;
  vec3 transmission;
  ${t?`thinfilmReadFiltered(thickness, dot(V, H), filterPhase, thicknessStep, vec2(0.0), reflection, farWall, transmission);`:e===`phase`?`if (filterPhase) {
    thinfilmReadFiltered(thickness, dot(V, H), thicknessStep, vec2(0.0), reflection, farWall, transmission);
  } else {
    thinfilmRead(thickness, dot(V, H), reflection, farWall, transmission);
  }`:`thinfilmRead(thickness, dot(V, H), reflection, farWall, transmission);`}
  return ${t?`pick(lit, min(vec3(${y}), reflection * shape * strength), vec3(0.0))`:`min(vec3(${y}), reflection * shape * strength)`};
}
`},x=(e=>b(`plain`))(!1),S=b(`line`);function C(e,t,n){let r=n?.exposure??g.thinfilmExposure,i=n?.gloss??g.thinfilmGloss,a=n?.sharpness??g.thinfilmSharpness;e.uniform3f(t,Number.isFinite(r)?Math.max(0,Math.min(r,y)):g.thinfilmExposure,Number.isFinite(i)?Math.max(0,Math.min(i,y)):0,Number.isFinite(a)?Math.max(-34028234663852886e22,Math.min(a,y)):g.thinfilmSharpness)}var w=1500,T=2251,E=320,D=E*3,O=w/2250,k=e=>`
uniform highp sampler2D uThinfilmTable;
void thinfilmRead(float d, float c, out vec3 reflectRgb, out vec3 backRgb, out vec3 transmitRgb) {
${e?`  bool film = d > 0.0;
  d = pick(film, d, 0.0);
`:`  if (!(d > 0.0)) {
    reflectRgb = vec3(0.0);
    backRgb = vec3(0.0);
    transmitRgb = vec3(1.0);
    return;
  }
`}  float x = (clamp(d / ${w}.0, 0.0, 1.0) * 2250.0 + 0.5) / ${T}.0;
  float cosine = ${e?`pick(c >= 0.0, min(c, 1.0), 0.0)`:`c >= 0.0 ? min(c, 1.0) : 0.0`};
  float y = sqrt(cosine) * 319.0 + 0.5;
  reflectRgb = ${e?`pick(film, `:``}texture(uThinfilmTable, vec2(x, y / ${D}.0)).rgb${e?`, vec3(0.0))`:``};
  backRgb = ${e?`pick(film, `:``}texture(uThinfilmTable, vec2(x, (y + ${E}.0) / ${D}.0)).rgb${e?`, vec3(0.0))`:``};
  transmitRgb = ${e?`pick(film, `:``}texture(uThinfilmTable, vec2(x, (y + ${2*E}.0) / ${D}.0)).rgb${e?`, vec3(1.0))`:``};
}
`,A=k(!1),j=e=>`
uniform float uThinfilmEta;

float thinfilmFringe(float opticalStep) {
  // Airy の基本波の箱積分。最初の零点から先は位相を解像しない。
  float x = min(3.14159265, abs(opticalStep) * (6.28318531 / 550.0));
  return ${e?`pick(x > 1e-4, max(0.0, sin(x) / x), 1.0)`:`x > 1e-4 ? max(0.0, sin(x) / x) : 1.0`};
}

void thinfilmReadFiltered(float d, float c, ${e?`bool filterPhase, `:``}vec2 thicknessStep, vec2 angleStep,
                          out vec3 r, out vec3 b, out vec3 t) {
  thinfilmRead(d, c, r, b, t);
${e?`  bool film = both(filterPhase, both(d > 0.0, uThinfilmEta > 1.0));
  c = clamp(pick(film, c, 0.0), 0.0, 1.0);
`:`  if (!(d > 0.0 && uThinfilmEta > 1.0)) return;
  c = clamp(c, 0.0, 1.0);
`}  // p = d * η cos(θt) = d * sqrt(η² − sin²θ)
  float optical = sqrt(max((uThinfilmEta - 1.0) * (uThinfilmEta + 1.0) + c * c, 1e-6));
  vec2 opticalStep = optical * thicknessStep - (0.5 * d / optical) * angleStep;
  float contrast = thinfilmFringe(opticalStep.x) * thinfilmFringe(opticalStep.y);
${e?`  bool blur = both(film, !(contrast >= 0.9999));
  // 表は 1 level の LINEAR。texture() のまま tap の loop 内で引く。
`:`  if (contrast >= 0.9999) return;
`}  float y = sqrt(c) * 319.0 + 0.5;
  float x = 0.5 / ${T}.0;
  float meanR = texture(uThinfilmTable, vec2(x, y / ${D}.0)).a;
  float meanB = texture(uThinfilmTable, vec2(x, (y + ${E}.0) / ${D}.0)).a;
  float meanT = texture(uThinfilmTable, vec2(x, (y + ${2*E}.0) / ${D}.0)).a;
${e?`  r = pick(blur, mix(vec3(meanR), r, contrast), r);
  b = pick(blur, mix(vec3(meanB), b, contrast), b);
  t = pick(blur, mix(vec3(meanT), t, contrast), t);
`:`  r = mix(vec3(meanR), r, contrast);
  b = mix(vec3(meanB), b, contrast);
  t = mix(vec3(meanT), t, contrast);
`}}
`;j(!1);var M=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
}
`,N=64,P=4096,F=`#version 300 es
precision highp float;
precision highp int;

uniform vec3 uIncidence; // 列の光路差の倍率、屈折率の逆数、掠る入射の屈折余弦の二乗
uniform int uWaveCount;
uniform vec4 uWaves[41];
uniform vec2 uGrazingPhase[41];
uniform int uMeanSteps;
#define NW uWaveCount
#define NM uMeanSteps
out vec4 outColor;

const float PI = 3.141592653589793;

// Fresnel の 1 − r² は、掠る入射でも 4ab / (a + b)² で桁を失わない。
vec2 fresnel(float a, float b) {
  float sum = a + b;
  float r = (a - b) / sum;
  float clear = (2.0 * a / sum) * (2.0 * b / sum);
  return vec2(r * r, clear * clear);
}

float airy(float phase, vec2 s, vec2 p) {
  float wave = sin(phase);
  float fringe = 4.0 * wave * wave;
  float rs = s.x * fringe;
  float rp = p.x * fringe;
  float ds = rs + s.y;
  float dp = rp + p.y;
  return 0.5 * ((ds > 0.0 ? rs / ds : 0.0) + (dp > 0.0 ? rp / dp : 0.0));
}

vec3 terms(float r) {
  float clear = 1.0 - r;
  float t = clear * clear;
  return vec3(r, r * t, t);
}

void main() {
  ivec2 pixel = ivec2(gl_FragCoord.xy);
  int band = pixel.y / ${E};
  float noFilm = band == 2 ? 1.0 : 0.0;
  if (uIncidence.y == 0.0) {
    outColor = vec4(vec3(noFilm), pixel.x == 0 ? noFilm : 0.0);
    return;
  }

  float grid = float(pixel.y - band * ${E}) / 319.0;
  float c = grid * grid;
  float ci = c * uIncidence.y;
  float refracted = sqrt(uIncidence.z + ci * ci);
  vec2 s = fresnel(ci, refracted);
  vec2 p = fresnel(c, refracted * uIncidence.y);
  if (pixel.x == 0) {
    float mean = 0.0;
    for (int i = 0; i < NM; ++i) {
      vec3 sampleTerms = terms(airy(PI * (float(i) + 0.5) / float(NM), s, p));
      mean += sampleTerms[band];
    }
    outColor = vec4(vec3(noFilm), mean / float(NM));
    return;
  }

  float col = float(pixel.x);
  // 掠る入射からの位相差。sqrt(q + ci²) − sqrt(q) の引き算を避ける。
  float correction = (col * uIncidence.x) * (ci * ci / (refracted + sqrt(uIncidence.z)));
  vec3 rgb = vec3(0.0);
  for (int i = 0; i < NW; ++i) {
    vec4 wave = uWaves[i];
    vec2 grazing = uGrazingPhase[i];
    float cycles = fract(col * grazing.x) + (col * grazing.y + correction / wave.x);
    float phase = PI * (cycles - floor(cycles + 0.5));
    rgb += wave.yzw * terms(airy(phase, s, p))[band];
  }
  outColor = vec4(max(vec3(0.0), rgb), 0.0);
}
`;function I(e){let s=e.createTexture(),c=null,l=null,d,f,p;function m(t){return{program:t,incidence:e.getUniformLocation(t,`uIncidence`),count:e.getUniformLocation(t,`uWaveCount`),waves:e.getUniformLocation(t,`uWaves[0]`),grazingPhase:e.getUniformLocation(t,`uGrazingPhase[0]`),meanSteps:e.getUniformLocation(t,`uMeanSteps`)}}let h=()=>{if(l){for(let n of l.shaders)t(e,n);e.deleteProgram(l.program),l=null}d&&e.deleteProgram(d.program),c&&e.deleteFramebuffer(c),s&&e.deleteTexture(s),d=void 0,c=null,s=null},g=t=>(c=e.createFramebuffer(),c?(e.activeTexture(r(e,i.transmitAbsorb)),e.bindTexture(e.TEXTURE_2D,t),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,T,D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,c),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),!0):!1),_=(t=!1)=>{if(d||!s)return!0;let r=!l;if(!l&&((e.getExtension(`EXT_color_buffer_float`)||e.getExtension(`EXT_color_buffer_half_float`))&&(l=o(e,M,F,t=>e.linkProgram(t),`thinfilm/table`)),!l))return h(),!0;if(!t&&!a(e,l))return r&&e.flush(),!1;let{program:i}=n(e,l);return l=null,i?d=m(i):h(),!0},y=(e=!1)=>_(e)?(s&&!c&&!g(s)&&h(),!0):!1,b=(e,t)=>Object.is(f,e)&&p===t,x=(t,n)=>{if(!d)return!1;let{lambda:r,weights:i}=v(n),a=new Float32Array(n*4),o=new Float32Array(n*2),s=Number.isFinite(t)&&t>1?Math.min(t,1e30):0,l=s>0?1/s:0,u=(1-l)*(1+l),m=2*O*s,h=m*Math.sqrt(u);for(let e=0;e<n;e+=1){a[4*e]=r[e],a.set(i[e],4*e+1);let t=h/r[e]%1,n=Math.floor(t*P)/P;o[2*e]=n,o[2*e+1]=t-n}return e.bindFramebuffer(e.DRAW_FRAMEBUFFER,c),e.viewport(0,0,T,D),e.disable(e.BLEND),e.disable(e.SCISSOR_TEST),e.disable(e.CULL_FACE),e.disable(e.RASTERIZER_DISCARD),e.colorMask(!0,!0,!0,!0),e.bindVertexArray(null),e.useProgram(d.program),e.uniform3f(d.incidence,m,l,u),e.uniform1i(d.count,n),e.uniform4fv(d.waves,a),e.uniform2fv(d.grazingPhase,o),e.uniform1i(d.meanSteps,N),e.drawArrays(e.TRIANGLES,0,3),e.useProgram(null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),f=t,p=n,!0};return{get texture(){return s},warmProgram:()=>_(),pending:()=>l!==null,settle:()=>y(),update(e,t){let n=u(t);return!b(e,n)&&(y(!0),x(e,n))},prebake(t,n){let r=u(n);return b(t,r)?!0:y()?(x(t,r)&&e.flush(),!0):!1},dispose:h}}var L=4,R=`#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aAcross;
layout(location = 3) in float aDepth;
layout(location = ${L}) in float aFilmPhase;

uniform mat4 uView;
uniform mat4 uProj;

out vec3 vNormal;
out float vAcross;
out vec3 vWorld;
out float vFilmPhase;

void main() {
  vNormal = aNormal;
  vAcross = aAcross;
  vWorld = aPosition;
  vFilmPhase = aFilmPhase;
  vec4 clip = uProj * (uView * vec4(aPosition, 1.0));
  clip.z = (aDepth * 2.0 - 1.0) * clip.w;
  gl_Position = clip;
}`,z=e=>`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vWorld;
in float vFilmPhase;

uniform vec4 uEye;
uniform int uPass;
uniform vec3 uThinfilmThickness;
${A}
${x}
${s(e)}
out vec4 outColor;

void main() {
  float edge = max(fwidth(vAcross), 1e-6);
  float coverage = clamp((1.0 - abs(vAcross)) / edge, 0.0, 1.0);
  if (coverage <= 0.0) discard;
  float thickness = (uThinfilmThickness.x + uThinfilmThickness.y * sin(vFilmPhase)) * uThinfilmThickness.z;
  if (!(thickness > 0.0)) discard;
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - vWorld : uEye.xyz;
  float eyeLength = length(toEye);
  vec3 V = eyeLength > 1e-6 ? toEye / eyeLength : vec3(0.0, 0.0, 1.0);
  float normalLength = length(vNormal);
  vec3 N = normalLength > 1e-9 ? vNormal / normalLength : vec3(0.0, 0.0, 1.0);
  if (dot(N, V) < 0.0) N = -N;
  vec3 reflection;
  vec3 farWall;
  vec3 tubeTransmission;
  thinfilmRead(thickness, dot(N, V), reflection, farWall, tubeTransmission);
  if (uPass == 0) {
    vec3 transmission = clamp(vec3(1.0) - reflection, 0.0, 1.0);
    outColor = vec4(mix(vec3(1.0), transmission, coverage), 1.0);
  } else {
    vec3 reflected = vec3(0.0);
    if (uThinfilmGlint.x > 0.0) {
      vec3 surround = thinfilmSurround(reflect(-V, N));
      reflected = (reflection * surround + thinfilmGlint(thickness, N, V)) * coverage * uThinfilmGlint.x;
    }
    outColor = vec4(reflected, 0.0);
  }
}`,B=({gl:e,baseProgramOf:t,uniformOf:n,attributes:a,eyeUniform:o})=>{let s,c=()=>s??=I(e),l=(r,i)=>{let a=t(R,r),o=e.createBuffer(),s=c();if(!o||!s.texture){e.deleteBuffer(o),e.deleteProgram(a);return}let l=e=>n(a,e),u=i?d(e):void 0;u&&e.useProgram(a);let f=m(e,l,u);return u&&e.useProgram(null),{program:a,phaseBuffer:o,table:s,view:l(`uView`),proj:l(`uProj`),eye:l(`uEye`),pass:l(`uPass`),thickness:l(`uThinfilmThickness`),sampler:l(`uThinfilmTable`),light:l(`uLight`),glint:l(`uThinfilmGlint`),bindSurround:f,image:u}},u=e=>({source:z(e),withImage:e,state:void 0,failed:!1}),f=u(!1),_,v=e=>h(e)?_??=u(!0):f,y=f,b=e=>{if(!e.state&&!e.failed){try{e.state=l(e.source,e.withImage)}catch{}e.failed=!e.state}return e.state!==void 0},x=new Float32Array,S=0,T=0,E=g.thinfilmEta,D=!1,O=i.transmitAbsorb;return{tableReady:()=>c().settle(),prebakeTable(e){let t=e?.eta??g.thinfilmEta,n=e?.waves??g.thinfilmWaves;return c().prebake(t,n)},singleSheet:!0,baseSource:e=>{let t=v(e);return!t.state&&!t.failed?[R,t.source]:void 0},baseReady:e=>v(e).state!==void 0,ensureBase:e=>b(v(e)),flatSources:()=>[],boxSources:()=>[],unavailable:()=>y.failed,begin(e,t){y=v(t);let n=t.thickness??g.thinfilmThickness,r=t.jitter??g.thinfilmJitter;S=Number.isFinite(n)?n:0,T=Number.isFinite(r)?Math.max(0,r):0,E=t.eta??g.thinfilmEta,D=Number.isFinite(n)&&Number.isFinite(E)&&E>1&&S+T>0},wantsScatter:()=>!1,ensureBoxFace:()=>!1,boxResult:()=>{},prepareFace:()=>b(y),shadowAlpha:()=>+!!D,drawFace({items:t,points:n,indexCount:i,camera:s,view32:c,proj32:l,lightX:u,lightY:d,elevation:f},m){let h=y.state;if(!h)return;let{center:g}=t;x.length<n*2&&(x=new Float32Array(n*2));for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.arcOrigin?.[e]??0;for(let i=n;i<t.start[e+1];i+=1){let t=i*3;i>n&&(r+=Math.hypot(g[t]-g[t-3],g[t+1]-g[t-2],g[t+2]-g[t-1])),x[2*i]=x[2*i+1]=.06*r+2.39996323*e}}a(0),e.bindBuffer(e.ARRAY_BUFFER,h.phaseBuffer),e.bufferData(e.ARRAY_BUFFER,x.subarray(0,n*2),e.DYNAMIC_DRAW),e.vertexAttribPointer(L,1,e.FLOAT,!1,0,0),e.enableVertexAttribArray(L),e.useProgram(h.program),e.uniformMatrix4fv(h.view,!1,c),e.uniformMatrix4fv(h.proj,!1,l),o(h.eye,s,s.view);let _=Math.cos(f);e.uniform3f(h.light,u*_,d*_,Math.sin(f)),C(e,h.glint,m),h.bindSurround(m,u,d);let v=Math.max(1,Math.max(Math.abs(S),T)/w);e.uniform3f(h.thickness,D?S/v:0,D?T/v:0,Math.min(v,1e34)),e.activeTexture(r(e,O)),e.bindTexture(e.TEXTURE_2D,h.table.texture),e.uniform1i(h.sampler,O),p(e,h.pass,()=>e.drawElements(e.TRIANGLES,i,e.UNSIGNED_INT,0)),e.bindTexture(e.TEXTURE_2D,null),h.image?.unbind(),e.activeTexture(e.TEXTURE0),e.disableVertexAttribArray(L),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)}}},V=c.defaults;function H(e){return{eta:e?.eta??V.thinfilmEta,waves:e?.waves??V.thinfilmWaves}}function U(e,t,n){let{gl:r}=e,a=e.unit.texture[1];return _(e,{shader:{thinfilmLine:!0,windowSampler:`uRoundWindow`,windowDeclaration:`uniform sampler2D uRoundWindow;`,composeSelector:`uRoundCompose`,composeDeclaration:`uniform int uRoundCompose;`,uniforms:`${k(!0)}${j(!0)}${S}${s(n!==void 0,!0)}
uniform vec3 uThinfilmThickness;
`,shade:()=>`
  float phase = 0.06 * arc + 2.39996323 * float(line);
  float wave = sin(phase);
  float thickness = (uThinfilmThickness.x + uThinfilmThickness.y * wave) * uThinfilmThickness.z;
  vec3 reflection, farWall, transmission;
  // 開口では奥の壁だけを見る。法線と厚みは視線が届いた壁のもの。
  if (cut) N = farN;
  float facing = clamp(dot(N, V), 0.0, 1.0);
  float cosine = pick(both(!filterPhase, !(openingWeight > 0.0)), dot(N, V),
                      mix(facing, openingFacing(facing), openingWeight));
  vec2 thicknessStep = vec2(0.0);
  if (filterPhase) {
    thicknessStep = (0.06 * cos(phase) * uThinfilmThickness.y * uThinfilmThickness.z) * arcStep;
  }
  thinfilmReadFiltered(thickness, cosine, filterPhase, thicknessStep, angleStep, reflection, farWall, transmission);
  factor = cut ? max(vec3(0.0), vec3(1.0) - reflection) : min(transmission, vec3(1.0));
  if (openingWeight > 0.0) {
    // RGB に積分した後でも、掠る入射の一画素だけ暗く落ちる通路がある。
    // 開口の足跡に含まれる膜内側の透過を足し、その分の反射を減らす。
    float grazing = openingWeight * (1.0 - smoothstep(0.18, 0.6, facing));
    vec3 transmitFloor = mix(factor, max(factor, vec3(0.42)), grazing);
    vec3 reflectionScale = 1.0 - (transmitFloor - factor) / max(vec3(1e-6), 1.0 - factor);
    reflection *= reflectionScale;
    farWall *= reflectionScale;
    factor = transmitFloor;
  }
  reflected = vec3(0.0);
  if (uThinfilmGlint.x > 0.0) {
    vec3 nearLight = thinfilmSurround(reflect(-V, N));
    reflected = reflection * nearLight + thinfilmGlint(thickness, N, V, filterPhase, thicknessStep);
    if (!cut) reflected += farWall * thinfilmSurround(reflect(-V, farN));
    reflected *= uThinfilmGlint.x;
  }
`},uniforms:e=>{r.uniform1i(e(`uThinfilmTable`),i.transmitAbsorb);let o=e(`uThinfilmThickness`),s=e(`uThinfilmEta`),c=e(`uLight`),l=e(`uThinfilmGlint`),u=m(r,e,n);return({style:e})=>{let n=e.material?.thickness??V.thinfilmThickness,i=e.material?.jitter??V.thinfilmJitter,d=Number.isFinite(n)?n:0,f=Number.isFinite(i)?Math.max(0,i):0,p=Math.max(1,Math.max(Math.abs(d),f)/w);r.uniform3f(o,d/p,f/p,Math.min(p,1e34));let m=e.material?.eta??V.thinfilmEta;r.uniform1f(s,Number.isFinite(m)?Math.min(m,1e10):1);let h=e.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},g=e.light?.elevation??Math.PI/4,_=Math.cos(g);r.uniform3f(c,h.x*_,h.y*_,Math.sin(g)),C(r,l,e.material),u(e.material,h.x,h.y),r.activeTexture(a),r.bindTexture(r.TEXTURE_2D,t().texture)}},afterLine:n?.unbind})}function W(e){let{gl:t}=e,n,r=()=>n??=I(t),i,a=U(e,r),o,s=a,c,l=t=>h(t.material)?o??=U(e,r,d(e.gl)):a;return{warm:t=>[...a.warm(),()=>a.failed()||r().warmProgram(),e.lastStep(()=>{if(a.failed())return!0;let{eta:e,waves:n}=H(c??t?.());return r().prebake(e,n)})],ready(t){let n=r();(i??=e.wantedWaiter(n)).want();let a=n.settle();return l(t).ready(t)&&a},sewProgramsReady:(e,t)=>l(t).sewProgramsReady?.(e,t)??!0,begin(e){c=e.style.material,s=l(e.style);let t=r(),{eta:n,waves:i}=H(c);return t.update(n,i),t.texture?s.begin(e):void 0},failed:()=>n!==void 0&&!n.texture||s.failed()}}e({name:`thinfilm`,mesh:{stages:W},band:{strategy:B},traits:{cameraFast:!1,tablePlay:!1,shadowClear:e=>l(e.thickness??V.thinfilmThickness,e.eta??V.thinfilmEta,e.waves??V.thinfilmWaves)},ui:c});