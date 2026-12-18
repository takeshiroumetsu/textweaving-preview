import{Tt as e}from"./dependencies-BQjvoscg.js";import{i as t,n}from"./invert4-Cy6j9gGf.js";import{a as r,c as i,d as a,f as o,i as s,l as c,n as l,o as u,r as d,s as f,t as p,u as m}from"./stages-dCvl8QAD.js";var h=34028234663852886e22,g=`
uniform vec3 uLight;
// 照り返しの明るさ、照りの強さ、照りの鋭さ。
uniform vec3 uThinfilmGlint;

vec3 thinfilmGlint(float thickness, vec3 N, vec3 V) {
  float nl = dot(N, uLight);
  if (!(uThinfilmGlint.y > 0.0 && nl > 0.0)) return vec3(0.0);
  vec3 halfway = uLight + V;
  float halfLength = length(halfway);
  vec3 H = halfLength > 1e-9 ? halfway / halfLength : V;
  float nh = clamp(dot(N, H), 0.0, 1.0);
  float sharpness = uThinfilmGlint.z;
  if (nh == 0.0 && sharpness < 0.0) return vec3(0.0);
  float shape = sharpness == 0.0 ? 1.0 : min(${h}, pow(nh, sharpness));
  float strength = uThinfilmGlint.y * min(1.0, nl / ${c});
  if (shape == 0.0 || strength == 0.0) return vec3(0.0);
  vec3 reflection;
  vec3 farWall;
  vec3 transmission;
  thinfilmRead(thickness, dot(V, H), reflection, farWall, transmission);
  return min(vec3(${h}), reflection * shape * strength);
}
`;function _(e,t,n){let r=n?.exposure??f.thinfilmExposure,i=n?.gloss??f.thinfilmGloss,a=n?.sharpness??f.thinfilmSharpness;e.uniform3f(t,Number.isFinite(r)?Math.max(0,Math.min(r,h)):f.thinfilmExposure,Number.isFinite(i)?Math.max(0,Math.min(i,h)):0,Number.isFinite(a)?Math.max(-34028234663852886e22,Math.min(a,h)):f.thinfilmSharpness)}var v=1500,y=2251,b=320,x=b*3,S=`
uniform highp sampler2D uThinfilmTable;
void thinfilmRead(float d, float c, out vec3 reflectRgb, out vec3 backRgb, out vec3 transmitRgb) {
  if (!(d > 0.0)) {
    reflectRgb = vec3(0.0);
    backRgb = vec3(0.0);
    transmitRgb = vec3(1.0);
    return;
  }
  float x = (clamp(d / ${v}.0, 0.0, 1.0) * 2250.0 + 0.5) / ${y}.0;
  float cosine = c >= 0.0 ? min(c, 1.0) : 0.0;
  float y = sqrt(cosine) * 319.0 + 0.5;
  reflectRgb = texture(uThinfilmTable, vec2(x, y / ${x}.0)).rgb;
  backRgb = texture(uThinfilmTable, vec2(x, (y + ${b}.0) / ${x}.0)).rgb;
  transmitRgb = texture(uThinfilmTable, vec2(x, (y + ${2*b}.0) / ${x}.0)).rgb;
}
`;function C(e){let t=e.createTexture(),n,r;return{get texture(){return t},update(i,a){let s=o(a);if(!t||Object.is(n,i)&&r===s)return!1;let c=new Float32Array(4*y*x),l=4*y*b,u={reflect:[0,0,0],back:[0,0,0],transmit:[1,1,1]},d=m(i,s);for(let e=0;e<b;e+=1){let t=d((e/319)**2);for(let n=0;n<y;n+=1){t(n*v/2250,u);let r=4*(e*y+n);c.set(u.reflect,r),c.set(u.back,r+l),c.set(u.transmit,r+2*l)}}return e.bindTexture(e.TEXTURE_2D,t),r===void 0&&(e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,y,x),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)),e.texSubImage2D(e.TEXTURE_2D,0,0,0,y,x,e.RGBA,e.FLOAT,c),e.bindTexture(e.TEXTURE_2D,null),n=i,r=s,!0},dispose(){t&&e.deleteTexture(t),t=null}}}var w=4,T=`#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aAcross;
layout(location = 3) in float aDepth;
layout(location = ${w}) in float aFilmPhase;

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
}`,E=e=>`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vWorld;
in float vFilmPhase;

uniform vec4 uEye;
uniform int uPass;
uniform vec3 uThinfilmThickness;
${S}
${g}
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
}`,D=({gl:e,baseProgramOf:r,uniformOf:i,attributes:a,eyeUniform:o})=>{let c,p=(t,n)=>{let a=r(T,t),o=e.createBuffer();if(c??=C(e),!o||!c.texture){e.deleteBuffer(o),e.deleteProgram(a);return}let l=e=>i(a,e),d=n?s(e):void 0;d&&e.useProgram(a);let f=u(e,l,d);return d&&e.useProgram(null),{program:a,phaseBuffer:o,table:c,view:l(`uView`),proj:l(`uProj`),eye:l(`uEye`),pass:l(`uPass`),thickness:l(`uThinfilmThickness`),sampler:l(`uThinfilmTable`),light:l(`uLight`),glint:l(`uThinfilmGlint`),bindSurround:f,image:d}},m=e=>({source:E(e),withImage:e,state:void 0,failed:!1}),h=m(!1),g,y=e=>d(e)?g??=m(!0):h,b=h,x=e=>{if(!e.state&&!e.failed){try{e.state=p(e.source,e.withImage)}catch{}e.failed=!e.state}return e.state!==void 0},S=new Float32Array,D=0,O=0,k=f.thinfilmEta,A=!1,j=n.transmitAbsorb;return{singleSheet:!0,baseSource:e=>{let t=y(e);return!t.state&&!t.failed?[T,t.source]:void 0},baseReady:e=>y(e).state!==void 0,ensureBase:e=>x(y(e)),flatSources:()=>[],boxSources:()=>[],unavailable:()=>b.failed,begin(e,t){b=y(t);let n=t.thickness??f.thinfilmThickness,r=t.jitter??f.thinfilmJitter;D=Number.isFinite(n)?n:0,O=Number.isFinite(r)?Math.max(0,r):0,k=t.eta??f.thinfilmEta,A=Number.isFinite(n)&&Number.isFinite(k)&&k>1&&D+O>0},wantsScatter:()=>!1,ensureBoxFace:()=>!1,boxResult:()=>{},prepareFace:()=>x(b),shadowAlpha:()=>+!!A,drawFace({items:n,points:r,indexCount:i,camera:s,view32:c,proj32:u,lightX:d,lightY:p,elevation:m},h){let g=b.state;if(!g)return;let{center:y}=n;S.length<r*2&&(S=new Float32Array(r*2));for(let e=0;e<n.count;e+=1){let t=n.start[e],r=n.arcOrigin?.[e]??0;for(let i=t;i<n.start[e+1];i+=1){let n=i*3;i>t&&(r+=Math.hypot(y[n]-y[n-3],y[n+1]-y[n-2],y[n+2]-y[n-1])),S[2*i]=S[2*i+1]=.06*r+2.39996323*e}}a(0),e.bindBuffer(e.ARRAY_BUFFER,g.phaseBuffer),e.bufferData(e.ARRAY_BUFFER,S.subarray(0,r*2),e.DYNAMIC_DRAW),e.vertexAttribPointer(w,1,e.FLOAT,!1,0,0),e.enableVertexAttribArray(w),e.useProgram(g.program),e.uniformMatrix4fv(g.view,!1,c),e.uniformMatrix4fv(g.proj,!1,u),o(g.eye,s,s.view);let x=Math.cos(m);e.uniform3f(g.light,d*x,p*x,Math.sin(m)),_(e,g.glint,h),g.bindSurround(h,d,p);let C=Math.max(1,Math.max(Math.abs(D),O)/v);e.uniform3f(g.thickness,A?D/C:0,A?O/C:0,Math.min(C,1e34)),e.activeTexture(t(e,j)),g.table.update(k,h.waves??f.thinfilmWaves),e.bindTexture(e.TEXTURE_2D,g.table.texture),e.uniform1i(g.sampler,j),l(e,g.pass,()=>e.drawElements(e.TRIANGLES,i,e.UNSIGNED_INT,0)),e.bindTexture(e.TEXTURE_2D,null),g.image?.unbind(),e.activeTexture(e.TEXTURE0),e.disableVertexAttribArray(w),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)}}},O=i.defaults;function k(e,t,i){let{gl:a}=e,o=e.unit.texture[1];return p(e,{shader:{windowSampler:`uRoundWindow`,windowDeclaration:`uniform sampler2D uRoundWindow;`,composeSelector:`uRoundCompose`,composeDeclaration:`uniform int uRoundCompose;`,uniforms:`${S}${g}${r(i!==void 0)}
uniform vec3 uThinfilmThickness;
`,shade:()=>`
  float strand = float(int(pointAt(3 * needleI + 1).w + 0.5) >> 1);
  float wave = sin(0.06 * arc + 2.39996323 * strand);
  float thickness = (uThinfilmThickness.x + uThinfilmThickness.y * wave) * uThinfilmThickness.z;
  vec3 reflection;
  vec3 farWall;
  vec3 transmission;
  thinfilmRead(thickness, dot(N, V), reflection, farWall, transmission);
  outAbsorb = vec4(-log(max(mix(vec3(1.0), min(transmission, vec3(1.0)), coverage), vec3(1e-6))), 0.0);
  vec3 reflected = vec3(0.0);
  if (uThinfilmGlint.x > 0.0) {
    // 奥の壁では、弦に沿う法線成分が反転する。丸い蓋では弦は視線に沿う。
    vec3 farN = reflect(N, capWhole || dot(radial, capOut) > 0.0 ? V : front);
    vec3 nearLight = thinfilmSurround(reflect(-V, N));
    vec3 farLight = thinfilmSurround(reflect(-V, farN));
    reflected = (reflection * nearLight + farWall * farLight + thinfilmGlint(thickness, N, V)) * coverage * uThinfilmGlint.x;
  }
  outReflect = vec4(reflected, 0.0);
`},uniforms:e=>{a.uniform1i(e(`uThinfilmTable`),n.transmitAbsorb);let r=e(`uThinfilmThickness`),s=e(`uLight`),c=e(`uThinfilmGlint`),l=u(a,e,i);return({style:e})=>{let n=e.material?.thickness??O.thinfilmThickness,i=e.material?.jitter??O.thinfilmJitter,u=Number.isFinite(n)?n:0,d=Number.isFinite(i)?Math.max(0,i):0,f=Math.max(1,Math.max(Math.abs(u),d)/v);a.uniform3f(r,u/f,d/f,Math.min(f,1e34));let p=e.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},m=e.light?.elevation??Math.PI/4,h=Math.cos(m);a.uniform3f(s,p.x*h,p.y*h,Math.sin(m)),_(a,c,e.material),l(e.material,p.x,p.y),a.activeTexture(o),a.bindTexture(a.TEXTURE_2D,t().texture)}},afterLine:i?.unbind,prepare:({style:e})=>{let n=t();return n.texture?(a.activeTexture(o),n.update(e.material?.eta??O.thinfilmEta,e.material?.waves??O.thinfilmWaves),a.activeTexture(a.TEXTURE0),!0):!1}})}function A(e){let t,n=()=>t??=C(e.gl),r=k(e,n),i,a=r,o=t=>d(t.material)?i??=k(e,n,s(e.gl)):r;return{warm:r.warm,ready:e=>o(e).ready(e),sewProgramsReady:(e,t)=>o(t).sewProgramsReady?.(e,t)??!0,begin(e){return a=o(e.style),a.begin(e)},failed:()=>a.failed()}}e({name:`thinfilm`,mesh:{stages:A},band:{strategy:D},traits:{cameraFast:!1,tablePlay:!1,shadowClear:e=>a(e.thickness??O.thinfilmThickness,e.eta??O.thinfilmEta,e.waves??O.thinfilmWaves)},ui:i});