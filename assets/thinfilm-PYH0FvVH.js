import{wt as e}from"./dependencies-BSh_OfzZ.js";import{i as t,n}from"./invert4-BGb-Wpc1.js";import{a as r,c as i,d as a,f as o,i as s,l as c,n as l,o as u,p as d,r as f,s as p,t as m,u as h}from"./stages-CGHxIPno.js";var g=34028234663852886e22,_=e=>`
uniform vec3 uLight;
// 照り返しの明るさ、照りの強さ、照りの鋭さ。
uniform vec3 uThinfilmGlint;

vec3 thinfilmGlint(float thickness, vec3 N, vec3 V${e?`, bool filterPhase, vec2 thicknessStep`:``}) {
  float nl = dot(N, uLight);
  if (!(uThinfilmGlint.y > 0.0 && nl > 0.0)) return vec3(0.0);
  vec3 halfway = uLight + V;
  float halfLength = length(halfway);
  vec3 H = halfLength > 1e-9 ? halfway / halfLength : V;
  float nh = clamp(dot(N, H), 0.0, 1.0);
  float sharpness = uThinfilmGlint.z;
  if (nh == 0.0 && sharpness < 0.0) return vec3(0.0);
  float shape = sharpness == 0.0 ? 1.0 : min(${g}, pow(nh, sharpness));
  float strength = uThinfilmGlint.y * min(1.0, nl / ${c});
  if (shape == 0.0 || strength == 0.0) return vec3(0.0);
  vec3 reflection;
  vec3 farWall;
  vec3 transmission;
  ${e?`if (filterPhase) {
    thinfilmReadFiltered(thickness, dot(V, H), thicknessStep, vec2(0.0), reflection, farWall, transmission);
  } else {
    thinfilmRead(thickness, dot(V, H), reflection, farWall, transmission);
  }`:`thinfilmRead(thickness, dot(V, H), reflection, farWall, transmission);`}
  return min(vec3(${g}), reflection * shape * strength);
}
`,v=_(!1);function y(e,t,n){let r=n?.exposure??p.thinfilmExposure,i=n?.gloss??p.thinfilmGloss,a=n?.sharpness??p.thinfilmSharpness;e.uniform3f(t,Number.isFinite(r)?Math.max(0,Math.min(r,g)):p.thinfilmExposure,Number.isFinite(i)?Math.max(0,Math.min(i,g)):0,Number.isFinite(a)?Math.max(-34028234663852886e22,Math.min(a,g)):p.thinfilmSharpness)}var b=1500,x=2251,S=320,C=S*3,w=e=>Math.floor(64/d(e)),T=`
uniform highp sampler2D uThinfilmTable;
void thinfilmRead(float d, float c, out vec3 reflectRgb, out vec3 backRgb, out vec3 transmitRgb) {
  if (!(d > 0.0)) {
    reflectRgb = vec3(0.0);
    backRgb = vec3(0.0);
    transmitRgb = vec3(1.0);
    return;
  }
  float x = (clamp(d / ${b}.0, 0.0, 1.0) * 2250.0 + 0.5) / ${x}.0;
  float cosine = c >= 0.0 ? min(c, 1.0) : 0.0;
  float y = sqrt(cosine) * 319.0 + 0.5;
  reflectRgb = texture(uThinfilmTable, vec2(x, y / ${C}.0)).rgb;
  backRgb = texture(uThinfilmTable, vec2(x, (y + ${S}.0) / ${C}.0)).rgb;
  transmitRgb = texture(uThinfilmTable, vec2(x, (y + ${2*S}.0) / ${C}.0)).rgb;
}
`,E=`
uniform float uThinfilmEta;

float thinfilmFringe(float opticalStep) {
  // Airy の基本波の箱積分。最初の零点から先は位相を解像しない。
  float x = min(3.14159265, abs(opticalStep) * (6.28318531 / 550.0));
  return x > 1e-4 ? max(0.0, sin(x) / x) : 1.0;
}

void thinfilmReadFiltered(float d, float c, vec2 thicknessStep, vec2 angleStep,
                          out vec3 r, out vec3 b, out vec3 t) {
  thinfilmRead(d, c, r, b, t);
  if (!(d > 0.0 && uThinfilmEta > 1.0)) return;
  c = clamp(c, 0.0, 1.0);
  // p = d * η cos(θt) = d * sqrt(η² − sin²θ)
  float optical = sqrt(max((uThinfilmEta - 1.0) * (uThinfilmEta + 1.0) + c * c, 1e-6));
  vec2 opticalStep = optical * thicknessStep - (0.5 * d / optical) * angleStep;
  float contrast = thinfilmFringe(opticalStep.x) * thinfilmFringe(opticalStep.y);
  if (contrast >= 0.9999) return;
  float y = sqrt(c) * 319.0 + 0.5;
  float x = 0.5 / ${x}.0;
  float meanR = texture(uThinfilmTable, vec2(x, y / ${C}.0)).a;
  float meanB = texture(uThinfilmTable, vec2(x, (y + ${S}.0) / ${C}.0)).a;
  float meanT = texture(uThinfilmTable, vec2(x, (y + ${2*S}.0) / ${C}.0)).a;
  r = mix(vec3(meanR), r, contrast);
  b = mix(vec3(meanB), b, contrast);
  t = mix(vec3(meanT), t, contrast);
}
`;function D(e){let t=e.createTexture(),n,r,i,o=(t,o,s,c)=>{i&&Object.is(i.eta,o)&&i.count===s||(i={eta:o,count:s,pixels:new Float32Array(4*x*C),sample:a(o,s),row:0});let{pixels:l,sample:u}=i,d=4*x*S,f={reflect:[0,0,0],back:[0,0,0],transmit:[1,1,1]};for(;i.row<S;){let e=i.row,t=(e/319)**2,n=u(t);for(let t=0;t<x;t+=1){n(t*b/2250,f);let r=4*(e*x+t);l.set(f.reflect,r),l.set(f.back,r+d),l.set(f.transmit,r+2*d)}let[r,a,s]=h(t,o),p=4*x*e+3;if(l[p]=r,l[p+d]=a,l[p+2*d]=s,i.row+=1,c?.()&&i.row<S)return!1}return e.bindTexture(e.TEXTURE_2D,t),r===void 0&&(e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,x,C),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)),e.texSubImage2D(e.TEXTURE_2D,0,0,0,x,C,e.RGBA,e.FLOAT,l),e.bindTexture(e.TEXTURE_2D,null),n=o,r=s,i=void 0,!0};return{get texture(){return t},update(e,i){let a=d(i);return!t||Object.is(n,e)&&r===a?!1:o(t,e,a)},prebake(e,a,s){let c=d(a);return t?Object.is(n,e)&&r===c?(i=void 0,!0):o(t,e,c,s):!0},dispose(){t&&e.deleteTexture(t),t=null,i=void 0}}}var O=4,k=`#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aAcross;
layout(location = 3) in float aDepth;
layout(location = ${O}) in float aFilmPhase;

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
}`,A=e=>`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vWorld;
in float vFilmPhase;

uniform vec4 uEye;
uniform int uPass;
uniform vec3 uThinfilmThickness;
${T}
${v}
${r(e)}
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
}`,j=({gl:e,baseProgramOf:r,uniformOf:i,attributes:a,eyeUniform:o})=>{let c,d=()=>c??=D(e),m=(t,n)=>{let a=r(k,t),o=e.createBuffer(),c=d();if(!o||!c.texture){e.deleteBuffer(o),e.deleteProgram(a);return}let l=e=>i(a,e),f=n?s(e):void 0;f&&e.useProgram(a);let p=u(e,l,f);return f&&e.useProgram(null),{program:a,phaseBuffer:o,table:c,view:l(`uView`),proj:l(`uProj`),eye:l(`uEye`),pass:l(`uPass`),thickness:l(`uThinfilmThickness`),sampler:l(`uThinfilmTable`),light:l(`uLight`),glint:l(`uThinfilmGlint`),bindSurround:p,image:f}},h=e=>({source:A(e),withImage:e,state:void 0,failed:!1}),g=h(!1),_,v=e=>f(e)?_??=h(!0):g,x=g,S=e=>{if(!e.state&&!e.failed){try{e.state=m(e.source,e.withImage)}catch{}e.failed=!e.state}return e.state!==void 0},C=new Float32Array,T=0,E=0,j=p.thinfilmEta,M=!1,N=n.transmitAbsorb;return{prebakeTable(n){let r=n?.eta??p.thinfilmEta,i=n?.waves??p.thinfilmWaves,a=w(i),o=0;e.activeTexture(t(e,N));let s=d().prebake(r,i,()=>++o>=a);return e.activeTexture(e.TEXTURE0),s},singleSheet:!0,baseSource:e=>{let t=v(e);return!t.state&&!t.failed?[k,t.source]:void 0},baseReady:e=>v(e).state!==void 0,ensureBase:e=>S(v(e)),flatSources:()=>[],boxSources:()=>[],unavailable:()=>x.failed,begin(e,t){x=v(t);let n=t.thickness??p.thinfilmThickness,r=t.jitter??p.thinfilmJitter;T=Number.isFinite(n)?n:0,E=Number.isFinite(r)?Math.max(0,r):0,j=t.eta??p.thinfilmEta,M=Number.isFinite(n)&&Number.isFinite(j)&&j>1&&T+E>0},wantsScatter:()=>!1,ensureBoxFace:()=>!1,boxResult:()=>{},prepareFace:()=>S(x),shadowAlpha:()=>+!!M,drawFace({items:n,points:r,indexCount:i,camera:s,view32:c,proj32:u,lightX:d,lightY:f,elevation:m},h){let g=x.state;if(!g)return;let{center:_}=n;C.length<r*2&&(C=new Float32Array(r*2));for(let e=0;e<n.count;e+=1){let t=n.start[e],r=n.arcOrigin?.[e]??0;for(let i=t;i<n.start[e+1];i+=1){let n=i*3;i>t&&(r+=Math.hypot(_[n]-_[n-3],_[n+1]-_[n-2],_[n+2]-_[n-1])),C[2*i]=C[2*i+1]=.06*r+2.39996323*e}}a(0),e.bindBuffer(e.ARRAY_BUFFER,g.phaseBuffer),e.bufferData(e.ARRAY_BUFFER,C.subarray(0,r*2),e.DYNAMIC_DRAW),e.vertexAttribPointer(O,1,e.FLOAT,!1,0,0),e.enableVertexAttribArray(O),e.useProgram(g.program),e.uniformMatrix4fv(g.view,!1,c),e.uniformMatrix4fv(g.proj,!1,u),o(g.eye,s,s.view);let v=Math.cos(m);e.uniform3f(g.light,d*v,f*v,Math.sin(m)),y(e,g.glint,h),g.bindSurround(h,d,f);let S=Math.max(1,Math.max(Math.abs(T),E)/b);e.uniform3f(g.thickness,M?T/S:0,M?E/S:0,Math.min(S,1e34)),e.activeTexture(t(e,N)),g.table.update(j,h.waves??p.thinfilmWaves),e.bindTexture(e.TEXTURE_2D,g.table.texture),e.uniform1i(g.sampler,N),l(e,g.pass,()=>e.drawElements(e.TRIANGLES,i,e.UNSIGNED_INT,0)),e.bindTexture(e.TEXTURE_2D,null),g.image?.unbind(),e.activeTexture(e.TEXTURE0),e.disableVertexAttribArray(O),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)}}},M=i.defaults;function N(e){return{eta:e?.eta??M.thinfilmEta,waves:e?.waves??M.thinfilmWaves}}function P(e,t,i){let{gl:a}=e,o=e.unit.texture[1];return m(e,{shader:{windowSampler:`uRoundWindow`,windowDeclaration:`uniform sampler2D uRoundWindow;`,composeSelector:`uRoundCompose`,composeDeclaration:`uniform int uRoundCompose;`,uniforms:`${T}${E}${_(!0)}${r(i!==void 0)}
uniform vec3 uThinfilmThickness;
`,shade:()=>`
  float phase = 0.06 * arc + 2.39996323 * float(line);
  float wave = sin(phase);
  float thickness = (uThinfilmThickness.x + uThinfilmThickness.y * wave) * uThinfilmThickness.z;
  vec3 reflection, farWall, transmission;
  // 開口では奥の壁だけを見る。法線と厚みは視線が届いた壁のもの。
  if (cut) N = farN;
  float facing = clamp(dot(N, V), 0.0, 1.0);
  float cosine = mix(facing, openingFacing(facing), openingWeight);
  vec2 thicknessStep = vec2(0.0);
  if (filterPhase) {
    thicknessStep = (0.06 * cos(phase) * uThinfilmThickness.y * uThinfilmThickness.z) * arcStep;
    thinfilmReadFiltered(thickness, cosine, thicknessStep, angleStep, reflection, farWall, transmission);
  } else if (openingWeight > 0.0) {
    thinfilmRead(thickness, cosine, reflection, farWall, transmission);
  } else {
    thinfilmRead(thickness, dot(N, V), reflection, farWall, transmission);
  }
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
`},uniforms:e=>{a.uniform1i(e(`uThinfilmTable`),n.transmitAbsorb);let r=e(`uThinfilmThickness`),s=e(`uThinfilmEta`),c=e(`uLight`),l=e(`uThinfilmGlint`),d=u(a,e,i);return({style:e})=>{let n=e.material?.thickness??M.thinfilmThickness,i=e.material?.jitter??M.thinfilmJitter,u=Number.isFinite(n)?n:0,f=Number.isFinite(i)?Math.max(0,i):0,p=Math.max(1,Math.max(Math.abs(u),f)/b);a.uniform3f(r,u/p,f/p,Math.min(p,1e34));let m=e.material?.eta??M.thinfilmEta;a.uniform1f(s,Number.isFinite(m)?Math.min(m,1e10):1);let h=e.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},g=e.light?.elevation??Math.PI/4,_=Math.cos(g);a.uniform3f(c,h.x*_,h.y*_,Math.sin(g)),y(a,l,e.material),d(e.material,h.x,h.y),a.activeTexture(o),a.bindTexture(a.TEXTURE_2D,t().texture)}},afterLine:i?.unbind,prepare:({style:e})=>{let n=t();if(!n.texture)return!1;a.activeTexture(o);let{eta:r,waves:i}=N(e.material);return n.update(r,i),a.activeTexture(a.TEXTURE0),!0}})}function F(e){let{gl:t}=e,n,r=()=>n??=D(t),i=P(e,r),a,o=i,c,l=t=>f(t.material)?a??=P(e,r,s(e.gl)):i;return{warm:n=>[...i.warm(),e.lastStep(()=>{if(i.failed())return!0;let{eta:a,waves:o}=N(n?.()??c),s=w(o),l=0;t.activeTexture(e.unit.texture[1]);let u=r().prebake(a,o,()=>++l>=s);return t.activeTexture(t.TEXTURE0),u})],ready:e=>l(e).ready(e),sewProgramsReady:(e,t)=>l(t).sewProgramsReady?.(e,t)??!0,begin(e){return c=e.style.material,o=l(e.style),o.begin(e)},failed:()=>o.failed()}}e({name:`thinfilm`,mesh:{stages:F},band:{strategy:j},traits:{cameraFast:!1,tablePlay:!1,shadowClear:e=>o(e.thickness??M.thinfilmThickness,e.eta??M.thinfilmEta,e.waves??M.thinfilmWaves)},ui:i});