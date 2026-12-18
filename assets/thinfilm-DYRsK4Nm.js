import{Tt as e,a as t,k as n,o as r,s as i}from"./dependencies-BQjvoscg.js";import{i as a,n as o}from"./invert4-Cy6j9gGf.js";import{n as s,t as c}from"./stages-AVN0xna_.js";var l=Array.from({length:41},(e,t)=>380+10*t),u=[650,532,450],d=[[1,0,0],[0,1,0],[0,0,1]],f=[.2126729,.7151522,.072175],p=e=>Number.isFinite(e)?Math.max(3,Math.min(41,Math.round(e))):8;function m(e,t,n,r){let i=(e-t)/(e<t?n:r);return Math.exp(-.5*i*i)}var h=l.map(e=>[1.056*m(e,599.8,37.9,31)+.362*m(e,442,16,26.7)-.065*m(e,501.1,20.4,26.2),.821*m(e,568.8,46.9,40.5)+.286*m(e,530.9,16.3,31.1),1.217*m(e,437,11.8,36)+.681*m(e,459,26,13.8)]),g=h.map(([e,t,n])=>Math.max(0,e+t+n)),_=g.reduce((e,t)=>e+t,0);function v(e){let t=p(e);if(t===3)return{lambda:[...u],weight:d.map(e=>[...e])};let n=[],r=[],i=0,a=0;for(let e=0;e<t;e+=1){let o=i,s=e===t-1,c=l.length-(t-e-1),u=_*(e+1)/t,d=[0,0,0],f=0,p=0;do{let e=g[i];f+=e,p+=e*l[i],a+=e;for(let e=0;e<3;e+=1)d[e]+=h[i][e];i+=1}while(i<c&&(s||a+g[i]/2<=u));let m=f>0?p/f:l[o],v=l[o];for(let e=o+1;e<i;e+=1)Math.abs(l[e]-m)<Math.abs(v-m)&&(v=l[e]);n.push(v),r.push(d)}return{lambda:n,weight:r}}function y([e,t,n]){return[3.2404542*e-1.5371385*t-.4985314*n,-.969266*e+1.8760108*t+.041556*n,.0556434*e-.2040259*t+1.0572252*n]}function b(e,t){if(!Number.isFinite(t)||t<=1)return;let n=Number.isFinite(e)?Math.min(1,Math.max(0,e)):1,r=Math.sqrt((1-1/t)*(1+1/t)+(n/t)**2),i=(n/t-r)/(n/t+r),a=(n-r/t)/(n+r/t),o=i*i,s=a*a;return{optical:t*r,ss:o,pp:s,sBase:(1-o)**2,pBase:(1-s)**2}}function x(e,t){let n=Math.sin(e),r=4*n*n,i=t.ss*r,a=t.pp*r;return .5*((t.sBase+i>0?i/(t.sBase+i):0)+(t.pBase+a>0?a/(t.pBase+a):0))}function S(e,t){let n=e*t;return Number.isFinite(n)?n:t%(2*Math.PI/e)*e}function C(e,t,n,r){if(!(t>0&&Number.isFinite(t)&&e>0&&Number.isFinite(e)))return 0;let i=b(n,r);if(!i)return 0;let a=2*Math.PI/e*i.optical;return Number.isFinite(a)?x(S(a,t),i):0}function w(e,t,n){if(!(Number.isFinite(e)&&e>0&&Number.isFinite(t)&&t>1))return 1;let{lambda:r,weight:i}=v(n),a=0,o=0;for(let n=0;n<r.length;n+=1){let s=r.length===3?f[n]:i[n][1],c=C(r[n],e,1,t);a+=s*(1-c)**2,o+=s}return Math.min(1,Math.max(0,a/o))}var T=.05,E=e=>Number.isFinite(e)?Math.max(0,e):0;function D(e,t){let{lambda:n,weight:r}=v(t),i=n.length===3?r:r.map(y),a=i.reduce((e,[t,n,r])=>[e[0]+t,e[1]+n,e[2]+r],[0,0,0]),o=i.map(([e,t,n])=>[e/a[0],t/a[1],n/a[2]]);return t=>{let r=b(t,e),i=n.map(e=>2*Math.PI/e*(r?.optical??0));return(e,{reflect:t,back:n,transmit:a})=>{if(t.fill(0),n.fill(0),a.fill(1),r&&e>0&&Number.isFinite(e)){a.fill(0);for(let s=0;s<i.length;s+=1){let c=x(S(i[s],e),r),l=(1-c)**2,u=c*l,d=o[s];for(let e=0;e<3;e+=1)t[e]+=d[e]*c,n[e]+=d[e]*u,a[e]+=d[e]*l}for(let e=0;e<3;e+=1)t[e]=Math.max(0,t[e]),n[e]=Math.max(0,n[e]),a[e]=Math.max(0,a[e])}}}}var O={thinfilmThickness:420,thinfilmJitter:160,thinfilmEta:1.8,thinfilmWaves:8,thinfilmExposure:2,thinfilmSurroundBright:1,thinfilmSurroundDark:1,thinfilmGloss:2,thinfilmSharpness:30},k=Object.keys(O),A=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,j=e=>e,M=[...t,i(`素材を薄膜にする`,({params:e})=>n(e)===`thinfilm`,[`material`])],N=[...M,r(`薄膜の照り返しの明るさを 0 より大きくする`,({params:e})=>A(j(e).thinfilmExposure,O.thinfilmExposure)>0)],P={keys:k,defaults:O,normalize:e=>({thinfilmThickness:A(e.thinfilmThickness,O.thinfilmThickness),thinfilmJitter:A(e.thinfilmJitter,O.thinfilmJitter),thinfilmEta:A(e.thinfilmEta,O.thinfilmEta),thinfilmWaves:p(A(e.thinfilmWaves,O.thinfilmWaves)),thinfilmExposure:A(e.thinfilmExposure,O.thinfilmExposure),thinfilmSurroundBright:A(e.thinfilmSurroundBright,O.thinfilmSurroundBright),thinfilmSurroundDark:A(e.thinfilmSurroundDark,O.thinfilmSurroundDark),thinfilmGloss:A(e.thinfilmGloss,O.thinfilmGloss),thinfilmSharpness:A(e.thinfilmSharpness,O.thinfilmSharpness)}),style:(e,t)=>{let n=e;t.material={name:`thinfilm`,thickness:n.thinfilmThickness,jitter:n.thinfilmJitter,eta:n.thinfilmEta,waves:n.thinfilmWaves,exposure:n.thinfilmExposure,surroundBright:n.thinfilmSurroundBright,surroundDark:n.thinfilmSurroundDark,gloss:n.thinfilmGloss,sharpness:n.thinfilmSharpness}},dependencies:{thinfilmThickness:M,thinfilmJitter:M,thinfilmEta:M,thinfilmWaves:M,thinfilmExposure:M,thinfilmSurroundBright:N,thinfilmSurroundDark:N,thinfilmGloss:N,thinfilmSharpness:[...N,r(`薄膜の照りの強さを 0 より大きくする`,({params:e})=>A(j(e).thinfilmGloss,O.thinfilmGloss)>0)]},coreGates:{bandFace:e=>e.webgl===!1},units:{thinfilmThickness:`nm`,thinfilmJitter:`±nm`},panels:[{slot:`material`,html:`
          <div class="control">
            <label for="thinfilm-thickness-control">薄膜の膜の厚み</label>
            <input id="thinfilm-thickness-control" data-param="thinfilmThickness" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-jitter-control">薄膜の厚みの揺らぎ</label>
            <input id="thinfilm-jitter-control" data-param="thinfilmJitter" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-eta-control">薄膜の膜の屈折率</label>
            <input id="thinfilm-eta-control" data-param="thinfilmEta" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-waves-control">薄膜の波長の数</label>
            <input id="thinfilm-waves-control" data-param="thinfilmWaves" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-exposure-control">薄膜の照り返しの明るさ</label>
            <input id="thinfilm-exposure-control" data-param="thinfilmExposure" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-surround-bright-control">薄膜の真上の明るさ</label>
            <input id="thinfilm-surround-bright-control" data-param="thinfilmSurroundBright" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-surround-dark-control">薄膜の横の明るさ</label>
            <input id="thinfilm-surround-dark-control" data-param="thinfilmSurroundDark" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-gloss-control">薄膜の照りの強さ</label>
            <input id="thinfilm-gloss-control" data-param="thinfilmGloss" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-sharpness-control">薄膜の照りの鋭さ</label>
            <input id="thinfilm-sharpness-control" data-param="thinfilmSharpness" type="number" step="any" />
          </div>
    `}]},F=34028234663852886e22,I=`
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
  float shape = sharpness == 0.0 ? 1.0 : min(${F}, pow(nh, sharpness));
  float strength = uThinfilmGlint.y * min(1.0, nl / ${T});
  if (shape == 0.0 || strength == 0.0) return vec3(0.0);
  vec3 reflection;
  vec3 farWall;
  vec3 transmission;
  thinfilmRead(thickness, dot(V, H), reflection, farWall, transmission);
  return min(vec3(${F}), reflection * shape * strength);
}
`;function L(e,t,n){let r=n?.exposure??O.thinfilmExposure,i=n?.gloss??O.thinfilmGloss,a=n?.sharpness??O.thinfilmSharpness;e.uniform3f(t,Number.isFinite(r)?Math.max(0,Math.min(r,F)):O.thinfilmExposure,Number.isFinite(i)?Math.max(0,Math.min(i,F)):0,Number.isFinite(a)?Math.max(-34028234663852886e22,Math.min(a,F)):O.thinfilmSharpness)}var R=34028234663852886e22,z=`
uniform vec2 uThinfilmSurround;

float thinfilmSurround(float z) {
  float b = uThinfilmSurround.x;
  float d = uThinfilmSurround.y;
  if (b == d || !(z > 0.0)) return d;
  if (z >= 1.0) return b;
  float w = z * z * (3.0 - 2.0 * z);
  return min(max(b, d), d + (b - d) * w);
}
`;function B(e,t,n){let r=n?.surroundBright??O.thinfilmSurroundBright,i=n?.surroundDark??O.thinfilmSurroundDark;e.uniform2f(t,Math.min(R,E(r)),Math.min(R,E(i)))}var V=1500,H=2251,U=320,W=U*3,G=`
uniform highp sampler2D uThinfilmTable;
void thinfilmRead(float d, float c, out vec3 reflectRgb, out vec3 backRgb, out vec3 transmitRgb) {
  if (!(d > 0.0)) {
    reflectRgb = vec3(0.0);
    backRgb = vec3(0.0);
    transmitRgb = vec3(1.0);
    return;
  }
  float x = (clamp(d / ${V}.0, 0.0, 1.0) * 2250.0 + 0.5) / ${H}.0;
  float cosine = c >= 0.0 ? min(c, 1.0) : 0.0;
  float y = sqrt(cosine) * 319.0 + 0.5;
  reflectRgb = texture(uThinfilmTable, vec2(x, y / ${W}.0)).rgb;
  backRgb = texture(uThinfilmTable, vec2(x, (y + ${U}.0) / ${W}.0)).rgb;
  transmitRgb = texture(uThinfilmTable, vec2(x, (y + ${2*U}.0) / ${W}.0)).rgb;
}
`;function K(e){let t=e.createTexture(),n,r;return{get texture(){return t},update(i,a){let o=p(a);if(!t||Object.is(n,i)&&r===o)return!1;let s=new Float32Array(4*H*W),c=4*H*U,l={reflect:[0,0,0],back:[0,0,0],transmit:[1,1,1]},u=D(i,o);for(let e=0;e<U;e+=1){let t=u((e/319)**2);for(let n=0;n<H;n+=1){t(n*V/2250,l);let r=4*(e*H+n);s.set(l.reflect,r),s.set(l.back,r+c),s.set(l.transmit,r+2*c)}}return e.bindTexture(e.TEXTURE_2D,t),r===void 0&&(e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,H,W),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)),e.texSubImage2D(e.TEXTURE_2D,0,0,0,H,W,e.RGBA,e.FLOAT,s),e.bindTexture(e.TEXTURE_2D,null),n=i,r=o,!0},dispose(){t&&e.deleteTexture(t),t=null}}}var q=4,J=`#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aAcross;
layout(location = 3) in float aDepth;
layout(location = ${q}) in float aFilmPhase;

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
}`,Y=`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vWorld;
in float vFilmPhase;

uniform vec4 uEye;
uniform int uPass;
uniform vec3 uThinfilmThickness;
${G}
${I}
${z}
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
      float surround = thinfilmSurround(reflect(-V, N).z);
      reflected = (reflection * surround + thinfilmGlint(thickness, N, V)) * coverage * uThinfilmGlint.x;
    }
    outColor = vec4(reflected, 0.0);
  }
}`,X=({gl:e,baseProgramOf:t,uniformOf:n,attributes:r,eyeUniform:i})=>{let c=()=>{let r=t(J,Y),i=e.createBuffer(),a=K(e);if(!i||!a.texture){e.deleteBuffer(i),a.dispose(),e.deleteProgram(r);return}let o=e=>n(r,e);return{program:r,phaseBuffer:i,table:a,view:o(`uView`),proj:o(`uProj`),eye:o(`uEye`),pass:o(`uPass`),thickness:o(`uThinfilmThickness`),sampler:o(`uThinfilmTable`),light:o(`uLight`),glint:o(`uThinfilmGlint`),surround:o(`uThinfilmSurround`)}},l,u=!1,d=()=>{if(!l&&!u){try{l=c()}catch{}u=!l}return l!==void 0},f=new Float32Array,p=0,m=0,h=O.thinfilmEta,g=!1,_=o.transmitAbsorb;return{singleSheet:!0,baseSource:()=>!l&&!u?[J,Y]:void 0,baseReady:()=>l!==void 0,ensureBase:d,flatSources:()=>[],boxSources:()=>[],unavailable:()=>u,begin(e,t){let n=t.thickness??O.thinfilmThickness,r=t.jitter??O.thinfilmJitter;p=Number.isFinite(n)?n:0,m=Number.isFinite(r)?Math.max(0,r):0,h=t.eta??O.thinfilmEta,g=Number.isFinite(n)&&Number.isFinite(h)&&h>1&&p+m>0},wantsScatter:()=>!1,ensureBoxFace:()=>!1,boxResult:()=>{},prepareFace:d,shadowAlpha:()=>+!!g,drawFace({items:t,points:n,indexCount:o,camera:c,view32:u,proj32:d,lightX:v,lightY:y,elevation:b},x){if(!l)return;let{center:S}=t;f.length<n*2&&(f=new Float32Array(n*2));for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.arcOrigin?.[e]??0;for(let i=n;i<t.start[e+1];i+=1){let t=i*3;i>n&&(r+=Math.hypot(S[t]-S[t-3],S[t+1]-S[t-2],S[t+2]-S[t-1])),f[2*i]=f[2*i+1]=.06*r+2.39996323*e}}r(0),e.bindBuffer(e.ARRAY_BUFFER,l.phaseBuffer),e.bufferData(e.ARRAY_BUFFER,f.subarray(0,n*2),e.DYNAMIC_DRAW),e.vertexAttribPointer(q,1,e.FLOAT,!1,0,0),e.enableVertexAttribArray(q),e.useProgram(l.program),e.uniformMatrix4fv(l.view,!1,u),e.uniformMatrix4fv(l.proj,!1,d),i(l.eye,c,c.view);let C=Math.cos(b);e.uniform3f(l.light,v*C,y*C,Math.sin(b)),L(e,l.glint,x),B(e,l.surround,x);let w=Math.max(1,Math.max(Math.abs(p),m)/V);e.uniform3f(l.thickness,g?p/w:0,g?m/w:0,Math.min(w,1e34)),e.activeTexture(a(e,_)),l.table.update(h,x.waves??O.thinfilmWaves),e.bindTexture(e.TEXTURE_2D,l.table.texture),e.uniform1i(l.sampler,_),s(e,l.pass,()=>e.drawElements(e.TRIANGLES,o,e.UNSIGNED_INT,0)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.disableVertexAttribArray(q),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)}}},Z=P.defaults;function Q(e){let{gl:t}=e,n=e.unit.texture[1],r;return c(e,{shader:{windowSampler:`uRoundWindow`,windowDeclaration:`uniform sampler2D uRoundWindow;`,composeSelector:`uRoundCompose`,composeDeclaration:`uniform int uRoundCompose;`,uniforms:`${G}${I}${z}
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
    float nearLight = thinfilmSurround(reflect(-V, N).z);
    float farLight = thinfilmSurround(reflect(-V, farN).z);
    reflected = (reflection * nearLight + farWall * farLight + thinfilmGlint(thickness, N, V)) * coverage * uThinfilmGlint.x;
  }
  outReflect = vec4(reflected, 0.0);
`},uniforms:e=>{t.uniform1i(e(`uThinfilmTable`),o.transmitAbsorb);let i=e(`uThinfilmThickness`),a=e(`uLight`),s=e(`uThinfilmGlint`),c=e(`uThinfilmSurround`);return({style:e})=>{let o=e.material?.thickness??Z.thinfilmThickness,l=e.material?.jitter??Z.thinfilmJitter,u=Number.isFinite(o)?o:0,d=Number.isFinite(l)?Math.max(0,l):0,f=Math.max(1,Math.max(Math.abs(u),d)/V);t.uniform3f(i,u/f,d/f,Math.min(f,1e34));let p=e.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},m=e.light?.elevation??Math.PI/4,h=Math.cos(m);t.uniform3f(a,p.x*h,p.y*h,Math.sin(m)),L(t,s,e.material),B(t,c,e.material),t.activeTexture(n),t.bindTexture(t.TEXTURE_2D,r?.texture??null)}},prepare:({style:e})=>(r??=K(t),r.texture?(t.activeTexture(n),r.update(e.material?.eta??Z.thinfilmEta,e.material?.waves??Z.thinfilmWaves),t.activeTexture(t.TEXTURE0),!0):!1)})}e({name:`thinfilm`,mesh:{stages:Q},band:{strategy:X},traits:{cameraFast:!1,tablePlay:!1,shadowClear:e=>w(e.thickness??Z.thinfilmThickness,e.eta??Z.thinfilmEta,e.waves??Z.thinfilmWaves)},ui:P});