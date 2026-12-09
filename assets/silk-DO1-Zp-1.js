import{E as e,i as t,jt as n,n as r}from"./dependencies-CDyeBXM6.js";import{r as i,t as a}from"./sheen-BcCVUhin.js";var o=`
          <div class="control">
            <label for="silk-gloss-control">シルクの照りの強さ</label>
            <input id="silk-gloss-control" data-param="silkGloss" type="number" step="any" />
          </div>
          <div class="control">
            <label for="silk-sharpness-control">シルクの照りの鋭さ</label>
            <input id="silk-sharpness-control" data-param="silkSharpness" type="number" step="any" />
          </div>
          <div class="control">
            <label for="silk-shift-control">シルクの照りの位置</label>
            <input id="silk-shift-control" data-param="silkShift" type="number" step="any" />
          </div>
          <div class="control">
            <label for="silk-streak-control">シルクの照りの筋の幅</label>
            <input id="silk-streak-control" data-param="silkStreak" type="number" step="any" />
          </div>
          <div class="control">
            <label for="silk-dim-control">シルクの地の沈み</label>
            <input id="silk-dim-control" data-param="silkDim" type="number" step="any" />
          </div>
`,s=`uniform vec4 uSilk;
uniform float uStreak;

vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  float lit = dot(N, uLight);
  float brightness = (uShading.x + uShading.y * max(0.0, lit)) * ply;
  vec3 shifted = T + uSilk.z * N;
  float shiftedLength = length(shifted);
  shifted = shiftedLength > 1e-6 ? shifted / shiftedLength : T;
  vec3 halfway = uLight + V;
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
    float ratio = angle / max(uStreak, 1e-6);
    streakWindow = exp(-0.69314718056 * ratio * ratio);
  }
  float highlight = uSilk.x * pow(max(sine, 1e-6), uSilk.y) * smoothstep(-0.2, 0.2, lit) * streakWindow;
  return clamp(uColor * brightness * (1.0 - uSilk.w * highlight) + vec3(highlight), 0.0, 1.0);
}`,c=`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vTangent;
in vec3 vWorld;

uniform vec4 uFront;
uniform vec4 uBack;
uniform vec3 uLight;
uniform vec4 uEye;
uniform float uAmbient;
uniform float uDiffuse;
uniform vec4 uSilk;
uniform float uStreak;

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
  float tangentLength = length(vTangent);
  vec3 T = tangentLength > 1e-9 ? vTangent / tangentLength : vec3(1.0, 0.0, 0.0);
  float lit = dot(N, uLight);
  float brightness = uAmbient + uDiffuse * max(0.0, lit);
  vec3 shifted = T + uSilk.z * N;
  float shiftedLength = length(shifted);
  shifted = shiftedLength > 1e-6 ? shifted / shiftedLength : T;
  vec3 halfway = uLight + V;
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
    float ratio = angle / max(uStreak, 1e-6);
    streakWindow = exp(-0.69314718056 * ratio * ratio);
  }
  float highlight = uSilk.x * pow(max(sine, 1e-6), uSilk.y) * smoothstep(-0.2, 0.2, lit) * streakWindow;
  vec3 shaded = clamp(surface.rgb * brightness * (1.0 - uSilk.w * highlight) + vec3(highlight), 0.0, 1.0);
  float opacity = coverage * surface.a;
  outColor = vec4(shaded * opacity, opacity);
}`,l=`uniform vec4 uHairSilk;
uniform float uHairSilkStreak;
${i}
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
${a}`,u=1e6,d=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,f=e=>({silk:[d(e.gloss,0),Math.max(0,d(e.sharpness,0)),d(e.shift,0),Math.min(1,Math.max(0,d(e.dim,0)))],streak:Math.max(0,d(e.streak,u))}),p=(e,t,n,r)=>{let i=f(r);e.uniform4f(t,i.silk[0],i.silk[1],i.silk[2],i.silk[3]),e.uniform1f(n,i.streak)},m={silkGloss:.8,silkSharpness:12,silkShift:.15,silkStreak:.5,silkDim:0},h=[`silkGloss`,`silkSharpness`,`silkShift`,`silkStreak`,`silkDim`],g=e=>typeof e==`number`&&Number.isFinite(e)?e:void 0,_=[...r,t(`素材をシルクにする`,({params:t})=>e(t)===`silk`,[`material`])];n({name:`silk`,ui:{keys:h,defaults:m,normalize:e=>{let t=g(e.silkStreak),n=g(e.silkDim);return{silkGloss:d(e.silkGloss,m.silkGloss),silkSharpness:d(e.silkSharpness,m.silkSharpness),silkShift:d(e.silkShift,m.silkShift),silkStreak:t===void 0?m.silkStreak:Math.max(0,t),silkDim:n===void 0?m.silkDim:Math.min(1,Math.max(0,n))}},style:(e,t)=>{let n=e;t.material={name:`silk`,gloss:n.silkGloss,sharpness:n.silkSharpness,shift:n.silkShift,dim:n.silkDim,streak:n.silkStreak}},dependencies:{silkGloss:_,silkSharpness:_,silkShift:_,silkStreak:_,silkDim:_},units:{silkDim:`割合`},panels:[{slot:`material`,html:o}]},mesh:{light:{glsl:s,uniforms:[`uSilk`,`uStreak`],apply:(e,[t,n],r)=>p(e,t,n,r)}},band:{opaque:{vertex:`tangent`,fragment:c,tangent:!0,uniforms:[`uSilk`,`uStreak`],apply:(e,[t,n],r)=>p(e,t,n,r)}},hair:{sheen:{glsl:l,uniforms:[`uHairSilk`,`uHairSilkStreak`],values:e=>{let t=f(e);return{uHairSilk:t.silk,uHairSilkStreak:[t.streak]}}}}});