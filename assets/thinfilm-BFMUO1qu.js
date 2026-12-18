import{Tt as e,a as t,k as n,o as r,s as i}from"./dependencies-BQjvoscg.js";import{i as a,n as o}from"./invert4-Cy6j9gGf.js";import{n as s,t as c}from"./stages-AVN0xna_.js";var l=Array.from({length:41},(e,t)=>380+10*t),u=[650,532,450],d=[[1,0,0],[0,1,0],[0,0,1]],f=[.2126729,.7151522,.072175],p=e=>Number.isFinite(e)?Math.max(3,Math.min(41,Math.round(e))):8;function m(e,t,n,r){let i=(e-t)/(e<t?n:r);return Math.exp(-.5*i*i)}var h=l.map(e=>[1.056*m(e,599.8,37.9,31)+.362*m(e,442,16,26.7)-.065*m(e,501.1,20.4,26.2),.821*m(e,568.8,46.9,40.5)+.286*m(e,530.9,16.3,31.1),1.217*m(e,437,11.8,36)+.681*m(e,459,26,13.8)]),g=h.map(([e,t,n])=>Math.max(0,e+t+n)),_=g.reduce((e,t)=>e+t,0);function v(e){let t=p(e);if(t===3)return{lambda:[...u],weight:d.map(e=>[...e])};let n=[],r=[],i=0,a=0;for(let e=0;e<t;e+=1){let o=i,s=e===t-1,c=l.length-(t-e-1),u=_*(e+1)/t,d=[0,0,0],f=0,p=0;do{let e=g[i];f+=e,p+=e*l[i],a+=e;for(let e=0;e<3;e+=1)d[e]+=h[i][e];i+=1}while(i<c&&(s||a+g[i]/2<=u));let m=f>0?p/f:l[o],v=l[o];for(let e=o+1;e<i;e+=1)Math.abs(l[e]-m)<Math.abs(v-m)&&(v=l[e]);n.push(v),r.push(d)}return{lambda:n,weight:r}}function y([e,t,n]){return[3.2404542*e-1.5371385*t-.4985314*n,-.969266*e+1.8760108*t+.041556*n,.0556434*e-.2040259*t+1.0572252*n]}function b(e,t){if(!Number.isFinite(t)||t<=1)return;let n=Number.isFinite(e)?Math.min(1,Math.max(0,e)):1,r=Math.sqrt((1-1/t)*(1+1/t)+(n/t)**2),i=(n/t-r)/(n/t+r),a=(n-r/t)/(n+r/t),o=i*i,s=a*a;return{optical:t*r,ss:o,pp:s,sBase:(1-o)**2,pBase:(1-s)**2}}function x(e,t){let n=Math.sin(e),r=4*n*n,i=t.ss*r,a=t.pp*r;return .5*((t.sBase+i>0?i/(t.sBase+i):0)+(t.pBase+a>0?a/(t.pBase+a):0))}function S(e,t){let n=e*t;return Number.isFinite(n)?n:t%(2*Math.PI/e)*e}function C(e,t,n,r){if(!(t>0&&Number.isFinite(t)&&e>0&&Number.isFinite(e)))return 0;let i=b(n,r);if(!i)return 0;let a=2*Math.PI/e*i.optical;return Number.isFinite(a)?x(S(a,t),i):0}function w(e,t,n){if(!(Number.isFinite(e)&&e>0&&Number.isFinite(t)&&t>1))return 1;let{lambda:r,weight:i}=v(n),a=0,o=0;for(let n=0;n<r.length;n+=1){let s=r.length===3?f[n]:i[n][1],c=C(r[n],e,1,t);a+=s*(1-c)**2,o+=s}return Math.min(1,Math.max(0,a/o))}var ee=.05,T=e=>Number.isFinite(e)?Math.max(0,e):0;function E(e,t){let{lambda:n,weight:r}=v(t),i=n.length===3?r:r.map(y),a=i.reduce((e,[t,n,r])=>[e[0]+t,e[1]+n,e[2]+r],[0,0,0]),o=i.map(([e,t,n])=>[e/a[0],t/a[1],n/a[2]]);return t=>{let r=b(t,e),i=n.map(e=>2*Math.PI/e*(r?.optical??0));return(e,{reflect:t,back:n,transmit:a})=>{if(t.fill(0),n.fill(0),a.fill(1),r&&e>0&&Number.isFinite(e)){a.fill(0);for(let s=0;s<i.length;s+=1){let c=x(S(i[s],e),r),l=(1-c)**2,u=c*l,d=o[s];for(let e=0;e<3;e+=1)t[e]+=d[e]*c,n[e]+=d[e]*u,a[e]+=d[e]*l}for(let e=0;e<3;e+=1)t[e]=Math.max(0,t[e]),n[e]=Math.max(0,n[e]),a[e]=Math.max(0,a[e])}}}}var D={thinfilmThickness:320,thinfilmJitter:120,thinfilmEta:2.4,thinfilmWaves:8,thinfilmExposure:1,thinfilmSurroundMode:`gradient`,thinfilmSurroundBright:1,thinfilmSurroundDark:0,thinfilmRoomWallColor:`#a8a098`,thinfilmRoomWallBright:.65,thinfilmRoomFloorColor:`#70685e`,thinfilmRoomFloorBright:.4,thinfilmRoomCeilingColor:`#e0e4ec`,thinfilmRoomCeilingBright:.85,thinfilmRoomWindowColor:`#fff2d8`,thinfilmRoomWindowBright:2,thinfilmGloss:2,thinfilmSharpness:30},O=Object.keys(D),k=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,A=(e,t)=>typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e)?e:t,j=e=>e===`uniform`||e===`room`?e:D.thinfilmSurroundMode,M=e=>e,N=[...t,i(`素材を薄膜にする`,({params:e})=>n(e)===`thinfilm`,[`material`])],P=[...N,r(`薄膜の照り返しの明るさを 0 より大きくする`,({params:e})=>k(M(e).thinfilmExposure,D.thinfilmExposure)>0)],F=[...P,i(`薄膜の周りの景色を勾配にする`,({params:e})=>j(M(e).thinfilmSurroundMode)===`gradient`,[`thinfilmSurroundMode`])],I=[...P,i(`薄膜の周りの景色を部屋にする`,({params:e})=>j(M(e).thinfilmSurroundMode)===`room`,[`thinfilmSurroundMode`])],L={keys:O,defaults:D,normalize:e=>({thinfilmThickness:k(e.thinfilmThickness,D.thinfilmThickness),thinfilmJitter:k(e.thinfilmJitter,D.thinfilmJitter),thinfilmEta:k(e.thinfilmEta,D.thinfilmEta),thinfilmWaves:p(k(e.thinfilmWaves,D.thinfilmWaves)),thinfilmExposure:k(e.thinfilmExposure,D.thinfilmExposure),thinfilmSurroundMode:j(e.thinfilmSurroundMode),thinfilmSurroundBright:k(e.thinfilmSurroundBright,D.thinfilmSurroundBright),thinfilmSurroundDark:k(e.thinfilmSurroundDark,D.thinfilmSurroundDark),thinfilmRoomWallColor:A(e.thinfilmRoomWallColor,D.thinfilmRoomWallColor),thinfilmRoomWallBright:k(e.thinfilmRoomWallBright,D.thinfilmRoomWallBright),thinfilmRoomFloorColor:A(e.thinfilmRoomFloorColor,D.thinfilmRoomFloorColor),thinfilmRoomFloorBright:k(e.thinfilmRoomFloorBright,D.thinfilmRoomFloorBright),thinfilmRoomCeilingColor:A(e.thinfilmRoomCeilingColor,D.thinfilmRoomCeilingColor),thinfilmRoomCeilingBright:k(e.thinfilmRoomCeilingBright,D.thinfilmRoomCeilingBright),thinfilmRoomWindowColor:A(e.thinfilmRoomWindowColor,D.thinfilmRoomWindowColor),thinfilmRoomWindowBright:k(e.thinfilmRoomWindowBright,D.thinfilmRoomWindowBright),thinfilmGloss:k(e.thinfilmGloss,D.thinfilmGloss),thinfilmSharpness:k(e.thinfilmSharpness,D.thinfilmSharpness)}),style:(e,t)=>{let n=e;t.material={name:`thinfilm`,thickness:n.thinfilmThickness,jitter:n.thinfilmJitter,eta:n.thinfilmEta,waves:n.thinfilmWaves,exposure:n.thinfilmExposure,surroundMode:n.thinfilmSurroundMode,surroundBright:n.thinfilmSurroundBright,surroundDark:n.thinfilmSurroundDark,roomWallColor:n.thinfilmRoomWallColor,roomWallBright:n.thinfilmRoomWallBright,roomFloorColor:n.thinfilmRoomFloorColor,roomFloorBright:n.thinfilmRoomFloorBright,roomCeilingColor:n.thinfilmRoomCeilingColor,roomCeilingBright:n.thinfilmRoomCeilingBright,roomWindowColor:n.thinfilmRoomWindowColor,roomWindowBright:n.thinfilmRoomWindowBright,gloss:n.thinfilmGloss,sharpness:n.thinfilmSharpness}},dependencies:{thinfilmThickness:N,thinfilmJitter:N,thinfilmEta:N,thinfilmWaves:N,thinfilmExposure:N,thinfilmSurroundMode:P,thinfilmSurroundBright:F,thinfilmSurroundDark:F,thinfilmRoomWallColor:I,thinfilmRoomWallBright:I,thinfilmRoomFloorColor:I,thinfilmRoomFloorBright:I,thinfilmRoomCeilingColor:I,thinfilmRoomCeilingBright:I,thinfilmRoomWindowColor:I,thinfilmRoomWindowBright:I,thinfilmGloss:P,thinfilmSharpness:[...P,r(`薄膜の照りの強さを 0 より大きくする`,({params:e})=>k(M(e).thinfilmGloss,D.thinfilmGloss)>0)]},coreGates:{bandFace:e=>e.webgl===!1},selects:{thinfilmSurroundMode:[[`uniform`,`一様`],[`gradient`,`勾配`],[`room`,`部屋`]]},units:{thinfilmThickness:`nm`,thinfilmJitter:`±nm`},panels:[{slot:`material`,html:`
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
            <label for="thinfilm-surround-mode-control">薄膜の周りの景色</label>
            <select id="thinfilm-surround-mode-control" data-param="thinfilmSurroundMode"></select>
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
            <label for="thinfilm-room-wall-color-control">薄膜の部屋の壁の色</label>
            <input id="thinfilm-room-wall-color-control" data-param="thinfilmRoomWallColor" type="color" />
          </div>
          <div class="control">
            <label for="thinfilm-room-wall-bright-control">薄膜の部屋の壁の明るさ</label>
            <input id="thinfilm-room-wall-bright-control" data-param="thinfilmRoomWallBright" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-room-floor-color-control">薄膜の部屋の床の色</label>
            <input id="thinfilm-room-floor-color-control" data-param="thinfilmRoomFloorColor" type="color" />
          </div>
          <div class="control">
            <label for="thinfilm-room-floor-bright-control">薄膜の部屋の床の明るさ</label>
            <input id="thinfilm-room-floor-bright-control" data-param="thinfilmRoomFloorBright" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-room-ceiling-color-control">薄膜の部屋の天井の色</label>
            <input id="thinfilm-room-ceiling-color-control" data-param="thinfilmRoomCeilingColor" type="color" />
          </div>
          <div class="control">
            <label for="thinfilm-room-ceiling-bright-control">薄膜の部屋の天井の明るさ</label>
            <input id="thinfilm-room-ceiling-bright-control" data-param="thinfilmRoomCeilingBright" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-room-window-color-control">薄膜の部屋の明かり取りの色</label>
            <input id="thinfilm-room-window-color-control" data-param="thinfilmRoomWindowColor" type="color" />
          </div>
          <div class="control">
            <label for="thinfilm-room-window-bright-control">薄膜の部屋の明かり取りの明るさ</label>
            <input id="thinfilm-room-window-bright-control" data-param="thinfilmRoomWindowBright" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-gloss-control">薄膜の照りの強さ</label>
            <input id="thinfilm-gloss-control" data-param="thinfilmGloss" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-sharpness-control">薄膜の照りの鋭さ</label>
            <input id="thinfilm-sharpness-control" data-param="thinfilmSharpness" type="number" step="any" />
          </div>
    `}]},R=34028234663852886e22,z=`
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
  float shape = sharpness == 0.0 ? 1.0 : min(${R}, pow(nh, sharpness));
  float strength = uThinfilmGlint.y * min(1.0, nl / ${ee});
  if (shape == 0.0 || strength == 0.0) return vec3(0.0);
  vec3 reflection;
  vec3 farWall;
  vec3 transmission;
  thinfilmRead(thickness, dot(V, H), reflection, farWall, transmission);
  return min(vec3(${R}), reflection * shape * strength);
}
`;function B(e,t,n){let r=n?.exposure??D.thinfilmExposure,i=n?.gloss??D.thinfilmGloss,a=n?.sharpness??D.thinfilmSharpness;e.uniform3f(t,Number.isFinite(r)?Math.max(0,Math.min(r,R)):D.thinfilmExposure,Number.isFinite(i)?Math.max(0,Math.min(i,R)):0,Number.isFinite(a)?Math.max(-34028234663852886e22,Math.min(a,R)):D.thinfilmSharpness)}var te=`
uniform vec2 uSurroundRoomLight;
uniform vec3 uSurroundRoomWall, uSurroundRoomFloor, uSurroundRoomCeiling, uSurroundRoomWindow;

float surroundRoomFinite(float v) {
  return isnan(v) || isinf(v) ? 0.0 : v;
}

vec3 surroundRoom(vec3 r) {
  r = vec3(surroundRoomFinite(r.x), surroundRoomFinite(r.y), surroundRoomFinite(r.z));
  float rayScale = max(max(abs(r.x), abs(r.y)), abs(r.z));
  vec3 ray = r / (rayScale > 0.0 ? rayScale : 1.0);
  vec2 light = vec2(surroundRoomFinite(uSurroundRoomLight.x), surroundRoomFinite(uSurroundRoomLight.y));
  float lightScale = max(abs(light.x), abs(light.y));
  vec2 dir = lightScale > 0.0 ? normalize(light / lightScale) : vec2(1.0, 0.0);
  float forward = dot(ray.xy, dir);
  float across = abs(dot(ray.xy, vec2(-dir.y, dir.x)));

  vec3 rgb = uSurroundRoomWall;
  if (r.z < 0.0) {
    rgb = uSurroundRoomFloor;
  } else if (ray.z > 1.1 * max(abs(forward), across)) {
    rgb = uSurroundRoomCeiling;
  } else if (lightScale > 0.0 && forward > 0.0 && across <= 0.75 * forward
    && ray.z >= 0.12 * forward && ray.z <= 0.9 * forward) {
    rgb = uSurroundRoomWindow;
  }
  return max(vec3(0.0), vec3(surroundRoomFinite(rgb.r), surroundRoomFinite(rgb.g), surroundRoomFinite(rgb.b)));
}
`,V=34028234663852886e22,H=`
${te}
uniform vec2 uThinfilmSurround;
uniform int uThinfilmSurroundMode;

float thinfilmSurroundGradient(float z) {
  float b = uThinfilmSurround.x;
  float d = uThinfilmSurround.y;
  if (b == d || !(z > 0.0)) return d;
  if (z >= 1.0) return b;
  float w = z * z * (3.0 - 2.0 * z);
  return min(max(b, d), d + (b - d) * w);
}

vec3 thinfilmSurround(vec3 r) {
  if (uThinfilmSurroundMode == 1) return vec3(1.0);
  if (uThinfilmSurroundMode == 2) return surroundRoom(r);
  return vec3(thinfilmSurroundGradient(r.z));
}
`;function U(e,t){let n=t(`uThinfilmSurround`),r=t(`uThinfilmSurroundMode`),i=t(`uSurroundRoomLight`),a=t(`uSurroundRoomWall`),o=t(`uSurroundRoomFloor`),s=t(`uSurroundRoomCeiling`),c=t(`uSurroundRoomWindow`),l=D,u=(t,n,r)=>{let i=T(r),a=e=>{let t=Number.parseInt(n.slice(e,e+2),16)/255;return Math.min(V,t*i)};e.uniform3f(t,a(1),a(3),a(5))};return(t,d,f)=>{t?.surroundMode===`room`?(e.uniform1i(r,2),e.uniform2f(i,d,f),u(a,t.roomWallColor??l.thinfilmRoomWallColor,t.roomWallBright??l.thinfilmRoomWallBright),u(o,t.roomFloorColor??l.thinfilmRoomFloorColor,t.roomFloorBright??l.thinfilmRoomFloorBright),u(s,t.roomCeilingColor??l.thinfilmRoomCeilingColor,t.roomCeilingBright??l.thinfilmRoomCeilingBright),u(c,t.roomWindowColor??l.thinfilmRoomWindowColor,t.roomWindowBright??l.thinfilmRoomWindowBright)):t?.surroundMode===`uniform`?e.uniform1i(r,1):(e.uniform1i(r,0),e.uniform2f(n,Math.min(V,T(t?.surroundBright??l.thinfilmSurroundBright)),Math.min(V,T(t?.surroundDark??l.thinfilmSurroundDark))))}}var W=1500,G=2251,K=320,q=K*3,J=`
uniform highp sampler2D uThinfilmTable;
void thinfilmRead(float d, float c, out vec3 reflectRgb, out vec3 backRgb, out vec3 transmitRgb) {
  if (!(d > 0.0)) {
    reflectRgb = vec3(0.0);
    backRgb = vec3(0.0);
    transmitRgb = vec3(1.0);
    return;
  }
  float x = (clamp(d / ${W}.0, 0.0, 1.0) * 2250.0 + 0.5) / ${G}.0;
  float cosine = c >= 0.0 ? min(c, 1.0) : 0.0;
  float y = sqrt(cosine) * 319.0 + 0.5;
  reflectRgb = texture(uThinfilmTable, vec2(x, y / ${q}.0)).rgb;
  backRgb = texture(uThinfilmTable, vec2(x, (y + ${K}.0) / ${q}.0)).rgb;
  transmitRgb = texture(uThinfilmTable, vec2(x, (y + ${2*K}.0) / ${q}.0)).rgb;
}
`;function Y(e){let t=e.createTexture(),n,r;return{get texture(){return t},update(i,a){let o=p(a);if(!t||Object.is(n,i)&&r===o)return!1;let s=new Float32Array(4*G*q),c=4*G*K,l={reflect:[0,0,0],back:[0,0,0],transmit:[1,1,1]},u=E(i,o);for(let e=0;e<K;e+=1){let t=u((e/319)**2);for(let n=0;n<G;n+=1){t(n*W/2250,l);let r=4*(e*G+n);s.set(l.reflect,r),s.set(l.back,r+c),s.set(l.transmit,r+2*c)}}return e.bindTexture(e.TEXTURE_2D,t),r===void 0&&(e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,G,q),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)),e.texSubImage2D(e.TEXTURE_2D,0,0,0,G,q,e.RGBA,e.FLOAT,s),e.bindTexture(e.TEXTURE_2D,null),n=i,r=o,!0},dispose(){t&&e.deleteTexture(t),t=null}}}var X=4,Z=`#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aAcross;
layout(location = 3) in float aDepth;
layout(location = ${X}) in float aFilmPhase;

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
}`,Q=`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vWorld;
in float vFilmPhase;

uniform vec4 uEye;
uniform int uPass;
uniform vec3 uThinfilmThickness;
${J}
${z}
${H}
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
}`,ne=({gl:e,baseProgramOf:t,uniformOf:n,attributes:r,eyeUniform:i})=>{let c=()=>{let r=t(Z,Q),i=e.createBuffer(),a=Y(e);if(!i||!a.texture){e.deleteBuffer(i),a.dispose(),e.deleteProgram(r);return}let o=e=>n(r,e);return{program:r,phaseBuffer:i,table:a,view:o(`uView`),proj:o(`uProj`),eye:o(`uEye`),pass:o(`uPass`),thickness:o(`uThinfilmThickness`),sampler:o(`uThinfilmTable`),light:o(`uLight`),glint:o(`uThinfilmGlint`),bindSurround:U(e,o)}},l,u=!1,d=()=>{if(!l&&!u){try{l=c()}catch{}u=!l}return l!==void 0},f=new Float32Array,p=0,m=0,h=D.thinfilmEta,g=!1,_=o.transmitAbsorb;return{singleSheet:!0,baseSource:()=>!l&&!u?[Z,Q]:void 0,baseReady:()=>l!==void 0,ensureBase:d,flatSources:()=>[],boxSources:()=>[],unavailable:()=>u,begin(e,t){let n=t.thickness??D.thinfilmThickness,r=t.jitter??D.thinfilmJitter;p=Number.isFinite(n)?n:0,m=Number.isFinite(r)?Math.max(0,r):0,h=t.eta??D.thinfilmEta,g=Number.isFinite(n)&&Number.isFinite(h)&&h>1&&p+m>0},wantsScatter:()=>!1,ensureBoxFace:()=>!1,boxResult:()=>{},prepareFace:d,shadowAlpha:()=>+!!g,drawFace({items:t,points:n,indexCount:o,camera:c,view32:u,proj32:d,lightX:v,lightY:y,elevation:b},x){if(!l)return;let{center:S}=t;f.length<n*2&&(f=new Float32Array(n*2));for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.arcOrigin?.[e]??0;for(let i=n;i<t.start[e+1];i+=1){let t=i*3;i>n&&(r+=Math.hypot(S[t]-S[t-3],S[t+1]-S[t-2],S[t+2]-S[t-1])),f[2*i]=f[2*i+1]=.06*r+2.39996323*e}}r(0),e.bindBuffer(e.ARRAY_BUFFER,l.phaseBuffer),e.bufferData(e.ARRAY_BUFFER,f.subarray(0,n*2),e.DYNAMIC_DRAW),e.vertexAttribPointer(X,1,e.FLOAT,!1,0,0),e.enableVertexAttribArray(X),e.useProgram(l.program),e.uniformMatrix4fv(l.view,!1,u),e.uniformMatrix4fv(l.proj,!1,d),i(l.eye,c,c.view);let C=Math.cos(b);e.uniform3f(l.light,v*C,y*C,Math.sin(b)),B(e,l.glint,x),l.bindSurround(x,v,y);let w=Math.max(1,Math.max(Math.abs(p),m)/W);e.uniform3f(l.thickness,g?p/w:0,g?m/w:0,Math.min(w,1e34)),e.activeTexture(a(e,_)),l.table.update(h,x.waves??D.thinfilmWaves),e.bindTexture(e.TEXTURE_2D,l.table.texture),e.uniform1i(l.sampler,_),s(e,l.pass,()=>e.drawElements(e.TRIANGLES,o,e.UNSIGNED_INT,0)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.disableVertexAttribArray(X),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)}}},$=L.defaults;function re(e){let{gl:t}=e,n=e.unit.texture[1],r;return c(e,{shader:{windowSampler:`uRoundWindow`,windowDeclaration:`uniform sampler2D uRoundWindow;`,composeSelector:`uRoundCompose`,composeDeclaration:`uniform int uRoundCompose;`,uniforms:`${J}${z}${H}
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
`},uniforms:e=>{t.uniform1i(e(`uThinfilmTable`),o.transmitAbsorb);let i=e(`uThinfilmThickness`),a=e(`uLight`),s=e(`uThinfilmGlint`),c=U(t,e);return({style:e})=>{let o=e.material?.thickness??$.thinfilmThickness,l=e.material?.jitter??$.thinfilmJitter,u=Number.isFinite(o)?o:0,d=Number.isFinite(l)?Math.max(0,l):0,f=Math.max(1,Math.max(Math.abs(u),d)/W);t.uniform3f(i,u/f,d/f,Math.min(f,1e34));let p=e.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},m=e.light?.elevation??Math.PI/4,h=Math.cos(m);t.uniform3f(a,p.x*h,p.y*h,Math.sin(m)),B(t,s,e.material),c(e.material,p.x,p.y),t.activeTexture(n),t.bindTexture(t.TEXTURE_2D,r?.texture??null)}},prepare:({style:e})=>(r??=Y(t),r.texture?(t.activeTexture(n),r.update(e.material?.eta??$.thinfilmEta,e.material?.waves??$.thinfilmWaves),t.activeTexture(t.TEXTURE0),!0):!1)})}e({name:`thinfilm`,mesh:{stages:re},band:{strategy:ne},traits:{cameraFast:!1,tablePlay:!1,shadowClear:e=>w(e.thickness??$.thinfilmThickness,e.eta??$.thinfilmEta,e.waves??$.thinfilmWaves)},ui:L});