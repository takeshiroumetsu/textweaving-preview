import{Pt as e,T as t,i as n,n as r,r as i}from"./coreMaterials-CNwL6kh_.js";var a=[650,532,450],o=.1;function s(e){let t=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;return{a:[t(e.thickness,0),t(e.range,0),t(e.eta,1),t(e.mix,0)],b:[t(e.layer,0),t(e.film,0),t(e.gloss,0),t(e.sharpness,0)]}}var c=`uniform vec4 uIridA;
uniform vec4 uIridB;

// P343: 膜の照り返し R_λ(c)(3 波長 650 / 532 / 450 nm)。src/render/irid.ts の iridFilmReflect と同じ式。
vec3 iridFilmReflect(float c) {
  float n = max(uIridA.z, 0.001);
  float ct = sqrt(max(0.0, 1.0 - (1.0 - c * c) / (n * n)));
  float d = max(0.0, uIridA.x * (1.0 + uIridA.y * (1.0 - c)));
  float phase = 12.5663706144 * n * d * ct;
  return 0.5 - 0.5 * cos(phase / vec3(${a.map(e=>e.toFixed(1)).join(`, `)}));
}

// P343: 玉虫の色(clamp の後、premultiply の前)。src/render/irid.ts の shade と同じ式。
vec3 iridShade(vec3 N, vec3 V, vec3 L, vec3 color, float ambient, float diffuse, float ply) {
  float lit = dot(N, L);
  float ground = ambient + diffuse * max(0.0, lit);
  float c = clamp(dot(N, V), 0.0, 1.0);
  vec3 film = iridFilmReflect(c);
  float layer = clamp(uIridB.x, 0.0, 1.0);
  float edge = 1.0 - c;
  float W = uIridB.y * (${o.toFixed(1)} + ${.9.toFixed(1)} * edge * edge);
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
`,l=`
          <!-- P343(issue #663、計画 c32 の §1.2・§5.1): 玉虫のつまみ。丸・帯の玉虫で効く。上限なし(定義域の守りは描き手)。
               玉虫らしさは糸の色を濃い緑(例 #0b3d1e)にすると出る(白い糸は正面が白、斜めほど淡い真珠色)。 -->
          <div class="control">
            <label for="irid-thickness-control">玉虫の膜の厚み</label>
            <input id="irid-thickness-control" data-param="iridThickness" type="number" step="any" />
          </div>
          <div class="control">
            <label for="irid-range-control">玉虫の色の回りの幅</label>
            <input id="irid-range-control" data-param="iridRange" type="number" step="any" />
          </div>
          <div class="control">
            <label for="irid-eta-control">玉虫の膜の屈折率</label>
            <input id="irid-eta-control" data-param="iridEta" type="number" step="any" />
          </div>
          <div class="control">
            <label for="irid-layer-control">玉虫の膜の重ね</label>
            <input id="irid-layer-control" data-param="iridLayer" type="number" step="any" />
          </div>
          <div class="control">
            <label for="irid-mix-control">玉虫の塗りの混ぜ</label>
            <input id="irid-mix-control" data-param="iridMix" type="number" step="any" />
          </div>
          <div class="control">
            <label for="irid-film-control">玉虫の膜の照り返しの強さ</label>
            <input id="irid-film-control" data-param="iridFilm" type="number" step="any" />
          </div>
          <div class="control">
            <label for="irid-gloss-control">玉虫の照りの強さ</label>
            <input id="irid-gloss-control" data-param="iridGloss" type="number" step="any" />
          </div>
          <div class="control">
            <label for="irid-sharpness-control">玉虫の照りの鋭さ</label>
            <input id="irid-sharpness-control" data-param="iridSharpness" type="number" step="any" />
          </div>
`,u=`${c}
vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  return iridShade(N, V, uLight, uColor, uShading.x, uShading.y, ply);
}`,d=`#version 300 es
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
${c}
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
}`,f=(e,t,n,r)=>{let i=s(r);e.uniform4f(t,i.a[0],i.a[1],i.a[2],i.a[3]),e.uniform4f(n,i.b[0],i.b[1],i.b[2],i.b[3])},p={iridThickness:650,iridRange:0,iridEta:1.45,iridMix:.85,iridLayer:1,iridFilm:2,iridGloss:1,iridSharpness:24},m=[`iridThickness`,`iridRange`,`iridEta`,`iridLayer`,`iridMix`,`iridFilm`,`iridGloss`,`iridSharpness`],h=(e,t)=>{let n=e[t];return typeof n==`number`&&Number.isFinite(n)?n:p[t]},g=[...r,n(`素材を玉虫にする`,({params:e})=>t(e)===`irid`,[`material`])],_=e=>{let t=e.iridLayer;return typeof t==`number`&&Number.isFinite(t)?t:1},v={keys:m,defaults:p,normalize:e=>Object.fromEntries(m.map(t=>[t,h(e,t)])),style:(e,t)=>{let n=e;t.material={name:`irid`,thickness:n.iridThickness,range:n.iridRange,eta:n.iridEta,mix:n.iridMix,layer:n.iridLayer,film:n.iridFilm,gloss:n.iridGloss,sharpness:n.iridSharpness}},dependencies:{iridThickness:g,iridRange:g,iridEta:g,iridMix:[...g,i(`玉虫の膜の重ねを 1 より小さくする`,({params:e})=>_(e)<1)],iridLayer:g,iridFilm:[...g,i(`玉虫の膜の重ねを 0 より大きくする`,({params:e})=>_(e)>0)],iridGloss:g,iridSharpness:g},units:{iridThickness:`nm`},panels:[{slot:`material`,html:l}]};e({name:`irid`,ui:v,mesh:{light:{glsl:u,uniforms:[`uIridA`,`uIridB`],apply:(e,[t,n],r)=>f(e,t,n,r)}},band:{opaque:{vertex:`rubber`,fragment:d,uniforms:[`uIridA`,`uIridB`],apply:(e,[t,n],r)=>f(e,t,n,r)}}});