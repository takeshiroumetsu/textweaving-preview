import{a as e,k as t,o as n,s as r}from"./dependencies-ubRfBYx7.js";import{a as i,i as a,n as o,r as s,t as c}from"./invert4-DkzV8seK.js";var l=`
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
`,u=[`right`,`left`,`up`,`down`,`front`,`back`];function d(e){let t=(e,t,n)=>Number.isSafeInteger(e)&&e>0&&Number.isSafeInteger(t)&&t>0&&n?.length===e*t*4;return e?.kind===`equirect`?t(e.width,e.height,e.data):e?.kind===`cube`&&u.every(n=>t(e.size,e.size,e.faces?.[n]))}function f(e,t){e=Number.isFinite(e)?e:0,t=Number.isFinite(t)?t:0;let n=Math.max(Math.abs(e),Math.abs(t));if(n===0)return{x:1,y:0};e/=n,t/=n;let r=Math.hypot(e,t);return{x:e/r,y:t/r}}var p=`
uniform highp sampler2D uSurroundPanorama;
uniform highp samplerCube uSurroundCube;
uniform vec2 uSurroundImageLight;
uniform float uSurroundImageBright;
uniform int uSurroundImageKind;

vec3 surroundImage(vec3 r) {
  if (any(isnan(r)) || any(isinf(r))) return vec3(0.0);
  float scale = max(max(abs(r.x), abs(r.y)), abs(r.z));
  if (scale == 0.0 || !(uSurroundImageBright > 0.0) || isinf(uSurroundImageBright)) return vec3(0.0);
  r /= scale;
  vec2 f = uSurroundImageLight;
  float a = dot(r.xy, f);
  float b = dot(r.xy, vec2(-f.y, f.x));
  if (uSurroundImageKind == 2) {
    // WebGL の +Z が正面。各面の最初の行を画像の上に合わせる。
    return textureLod(uSurroundCube, vec3(-b, r.z, a), 0.0).rgb * uSurroundImageBright;
  }
  float horizontal = length(vec2(a, b));
  float longitude = a == 0.0 ? sign(b) * 1.57079632679 : atan(b, a);
  float latitude = horizontal == 0.0 ? sign(r.z) * 1.57079632679 : atan(r.z, horizontal);
  vec2 uv = vec2(0.5 - longitude / 6.28318530718, 0.5 - latitude / 3.14159265359);
  return textureLod(uSurroundPanorama, uv, 0.0).rgb * uSurroundImageBright;
}
`,m=Array.from({length:41},(e,t)=>380+10*t),h=[650,532,450],g=[[1,0,0],[0,1,0],[0,0,1]],_=[.2126729,.7151522,.072175],v=e=>Number.isFinite(e)?Math.max(3,Math.min(41,Math.round(e))):8;function y(e,t,n,r){let i=(e-t)/(e<t?n:r);return Math.exp(-.5*i*i)}var b=m.map(e=>[1.056*y(e,599.8,37.9,31)+.362*y(e,442,16,26.7)-.065*y(e,501.1,20.4,26.2),.821*y(e,568.8,46.9,40.5)+.286*y(e,530.9,16.3,31.1),1.217*y(e,437,11.8,36)+.681*y(e,459,26,13.8)]),x=b.map(([e,t,n])=>Math.max(0,e+t+n)),ee=x.reduce((e,t)=>e+t,0);function S(e){let t=v(e);if(t===3)return{lambda:[...h],weight:g.map(e=>[...e])};let n=[],r=[],i=0,a=0;for(let e=0;e<t;e+=1){let o=i,s=e===t-1,c=m.length-(t-e-1),l=ee*(e+1)/t,u=[0,0,0],d=0,f=0;do{let e=x[i];d+=e,f+=e*m[i],a+=e;for(let e=0;e<3;e+=1)u[e]+=b[i][e];i+=1}while(i<c&&(s||a+x[i]/2<=l));let p=d>0?f/d:m[o],h=m[o];for(let e=o+1;e<i;e+=1)Math.abs(m[e]-p)<Math.abs(h-p)&&(h=m[e]);n.push(h),r.push(u)}return{lambda:n,weight:r}}function C([e,t,n]){return[3.2404542*e-1.5371385*t-.4985314*n,-.969266*e+1.8760108*t+.041556*n,.0556434*e-.2040259*t+1.0572252*n]}function w(e,t){if(!Number.isFinite(t)||t<=1)return;let n=Number.isFinite(e)?Math.min(1,Math.max(0,e)):1,r=Math.sqrt((1-1/t)*(1+1/t)+(n/t)**2),i=(n/t-r)/(n/t+r),a=(n-r/t)/(n+r/t),o=i*i,s=a*a;return{optical:t*r,ss:o,pp:s,sBase:(1-o)**2,pBase:(1-s)**2}}function T(e,t){let n=Math.sin(e),r=4*n*n,i=t.ss*r,a=t.pp*r;return .5*((t.sBase+i>0?i/(t.sBase+i):0)+(t.pBase+a>0?a/(t.pBase+a):0))}function E(e,t){let n=w(e,t);if(!n)return[0,0,1];let r=[0,0,0];for(let e=0;e<64;e+=1){let t=T(Math.PI*(e+.5)/64,n),i=(1-t)**2;r[0]+=t/64,r[1]+=t*i/64,r[2]+=i/64}return r}function D(e,t){let n=e*t;return Number.isFinite(n)?n:t%(2*Math.PI/e)*e}function O(e,t,n,r){if(!(t>0&&Number.isFinite(t)&&e>0&&Number.isFinite(e)))return 0;let i=w(n,r);if(!i)return 0;let a=2*Math.PI/e*i.optical;return Number.isFinite(a)?T(D(a,t),i):0}function k(e,t,n){if(!(Number.isFinite(e)&&e>0&&Number.isFinite(t)&&t>1))return 1;let{lambda:r,weight:i}=S(n),a=0,o=0;for(let n=0;n<r.length;n+=1){let s=r.length===3?_[n]:i[n][1],c=O(r[n],e,1,t);a+=s*(1-c)**2,o+=s}return Math.min(1,Math.max(0,a/o))}var A=.05,j=e=>Number.isFinite(e)?Math.max(0,e):0;function M(e,t){let{lambda:n,weight:r}=S(t),i=n.length===3?r:r.map(C),a=i.reduce((e,[t,n,r])=>[e[0]+t,e[1]+n,e[2]+r],[0,0,0]),o=i.map(([e,t,n])=>[e/a[0],t/a[1],n/a[2]]);return t=>{let r=w(t,e),i=n.map(e=>2*Math.PI/e*(r?.optical??0));return(e,{reflect:t,back:n,transmit:a})=>{if(t.fill(0),n.fill(0),a.fill(1),r&&e>0&&Number.isFinite(e)){a.fill(0);for(let s=0;s<i.length;s+=1){let c=T(D(i[s],e),r),l=(1-c)**2,u=c*l,d=o[s];for(let e=0;e<3;e+=1)t[e]+=d[e]*c,n[e]+=d[e]*u,a[e]+=d[e]*l}for(let e=0;e<3;e+=1)t[e]=Math.max(0,t[e]),n[e]=Math.max(0,n[e]),a[e]=Math.max(0,a[e])}}}}var N={thinfilmThickness:320,thinfilmJitter:120,thinfilmEta:2.4,thinfilmWaves:8,thinfilmExposure:1,thinfilmSurroundMode:`gradient`,thinfilmSurroundBright:1,thinfilmSurroundDark:0,thinfilmRoomWallColor:`#a8a098`,thinfilmRoomWallBright:.65,thinfilmRoomFloorColor:`#70685e`,thinfilmRoomFloorBright:.4,thinfilmRoomCeilingColor:`#e0e4ec`,thinfilmRoomCeilingBright:.85,thinfilmRoomWindowColor:`#fff2d8`,thinfilmRoomWindowBright:2,thinfilmSurroundImageBright:1,thinfilmGloss:2,thinfilmSharpness:30},te=Object.keys(N),P=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,F=(e,t)=>typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e)?e:t,I=e=>e===`uniform`||e===`room`||e===`image`?e:N.thinfilmSurroundMode,L=e=>e,R=[...e,r(`素材を薄膜にする`,({params:e})=>t(e)===`thinfilm`,[`material`])],z=[...R,n(`薄膜の照り返しの明るさを 0 より大きくする`,({params:e})=>P(L(e).thinfilmExposure,N.thinfilmExposure)>0)],B=[...z,r(`薄膜の周りの景色を勾配にする`,({params:e})=>I(L(e).thinfilmSurroundMode)===`gradient`,[`thinfilmSurroundMode`])],V=[...z,r(`薄膜の周りの景色を部屋にする`,({params:e})=>I(L(e).thinfilmSurroundMode)===`room`,[`thinfilmSurroundMode`])],ne={keys:te,defaults:N,normalize:e=>({thinfilmThickness:P(e.thinfilmThickness,N.thinfilmThickness),thinfilmJitter:P(e.thinfilmJitter,N.thinfilmJitter),thinfilmEta:P(e.thinfilmEta,N.thinfilmEta),thinfilmWaves:v(P(e.thinfilmWaves,N.thinfilmWaves)),thinfilmExposure:P(e.thinfilmExposure,N.thinfilmExposure),thinfilmSurroundMode:I(e.thinfilmSurroundMode),thinfilmSurroundBright:P(e.thinfilmSurroundBright,N.thinfilmSurroundBright),thinfilmSurroundDark:P(e.thinfilmSurroundDark,N.thinfilmSurroundDark),thinfilmRoomWallColor:F(e.thinfilmRoomWallColor,N.thinfilmRoomWallColor),thinfilmRoomWallBright:P(e.thinfilmRoomWallBright,N.thinfilmRoomWallBright),thinfilmRoomFloorColor:F(e.thinfilmRoomFloorColor,N.thinfilmRoomFloorColor),thinfilmRoomFloorBright:P(e.thinfilmRoomFloorBright,N.thinfilmRoomFloorBright),thinfilmRoomCeilingColor:F(e.thinfilmRoomCeilingColor,N.thinfilmRoomCeilingColor),thinfilmRoomCeilingBright:P(e.thinfilmRoomCeilingBright,N.thinfilmRoomCeilingBright),thinfilmRoomWindowColor:F(e.thinfilmRoomWindowColor,N.thinfilmRoomWindowColor),thinfilmRoomWindowBright:P(e.thinfilmRoomWindowBright,N.thinfilmRoomWindowBright),thinfilmSurroundImageBright:P(e.thinfilmSurroundImageBright,N.thinfilmSurroundImageBright),thinfilmGloss:P(e.thinfilmGloss,N.thinfilmGloss),thinfilmSharpness:P(e.thinfilmSharpness,N.thinfilmSharpness)}),style:(e,t)=>{let n=e;t.material={name:`thinfilm`,thickness:n.thinfilmThickness,jitter:n.thinfilmJitter,eta:n.thinfilmEta,waves:n.thinfilmWaves,exposure:n.thinfilmExposure,surroundMode:n.thinfilmSurroundMode,surroundBright:n.thinfilmSurroundBright,surroundDark:n.thinfilmSurroundDark,roomWallColor:n.thinfilmRoomWallColor,roomWallBright:n.thinfilmRoomWallBright,roomFloorColor:n.thinfilmRoomFloorColor,roomFloorBright:n.thinfilmRoomFloorBright,roomCeilingColor:n.thinfilmRoomCeilingColor,roomCeilingBright:n.thinfilmRoomCeilingBright,roomWindowColor:n.thinfilmRoomWindowColor,roomWindowBright:n.thinfilmRoomWindowBright,surroundImageBright:n.thinfilmSurroundImageBright,gloss:n.thinfilmGloss,sharpness:n.thinfilmSharpness}},dependencies:{thinfilmThickness:R,thinfilmJitter:R,thinfilmEta:R,thinfilmWaves:R,thinfilmExposure:R,thinfilmSurroundMode:z,thinfilmSurroundBright:B,thinfilmSurroundDark:B,thinfilmRoomWallColor:V,thinfilmRoomWallBright:V,thinfilmRoomFloorColor:V,thinfilmRoomFloorBright:V,thinfilmRoomCeilingColor:V,thinfilmRoomCeilingBright:V,thinfilmRoomWindowColor:V,thinfilmRoomWindowBright:V,thinfilmSurroundImageBright:[...z,r(`薄膜の周りの景色を画像にする`,({params:e})=>I(L(e).thinfilmSurroundMode)===`image`,[`thinfilmSurroundMode`])],thinfilmGloss:z,thinfilmSharpness:[...z,n(`薄膜の照りの強さを 0 より大きくする`,({params:e})=>P(L(e).thinfilmGloss,N.thinfilmGloss)>0)]},coreGates:{bandFace:e=>e.webgl===!1},selects:{thinfilmSurroundMode:[[`uniform`,`一様`],[`gradient`,`勾配`],[`room`,`部屋`],[`image`,`画像`]]},units:{thinfilmThickness:`nm`,thinfilmJitter:`±nm`},surroundImage:{modeKey:`thinfilmSurroundMode`,brightnessKey:`thinfilmSurroundImageBright`,fileId:`thinfilm-surround-image-file-control`},panels:[{slot:`material`,html:`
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
            <label for="thinfilm-surround-image-file-control">薄膜の周りの画像のファイル</label>
            <input id="thinfilm-surround-image-file-control" type="file" accept="image/*" aria-describedby="thinfilm-surround-image-note" />
            <span id="thinfilm-surround-image-note" data-surround-image-note role="status" hidden></span>
          </div>
          <div class="control">
            <label for="thinfilm-surround-image-bright-control">薄膜の周りの画像の明るさ</label>
            <input id="thinfilm-surround-image-bright-control" data-param="thinfilmSurroundImageBright" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-gloss-control">薄膜の照りの強さ</label>
            <input id="thinfilm-gloss-control" data-param="thinfilmGloss" type="number" step="any" />
          </div>
          <div class="control">
            <label for="thinfilm-sharpness-control">薄膜の照りの鋭さ</label>
            <input id="thinfilm-sharpness-control" data-param="thinfilmSharpness" type="number" step="any" />
          </div>
    `}]},H=34028234663852886e22,U=e=>`
${l}
${e?p:``}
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
  ${e?`if (uThinfilmSurroundMode == 3) return surroundImage(r);`:``}
  return vec3(thinfilmSurroundGradient(r.z));
}
`;function W(e,t,n){let r=t(`uThinfilmSurround`),i=t(`uThinfilmSurroundMode`),a=t(`uSurroundRoomLight`),o=t(`uSurroundRoomWall`),s=t(`uSurroundRoomFloor`),c=t(`uSurroundRoomCeiling`),l=t(`uSurroundRoomWindow`),u=N,d=(t,n,r)=>{let i=j(r),a=e=>{let t=Number.parseInt(n.slice(e,e+2),16)/255;return Math.min(H,t*i)};e.uniform3f(t,a(1),a(3),a(5))},f=n?.uniforms(t);return(t,n,p)=>{f?.(t,n,p)?e.uniform1i(i,3):t?.surroundMode===`room`?(e.uniform1i(i,2),e.uniform2f(a,n,p),d(o,t.roomWallColor??u.thinfilmRoomWallColor,t.roomWallBright??u.thinfilmRoomWallBright),d(s,t.roomFloorColor??u.thinfilmRoomFloorColor,t.roomFloorBright??u.thinfilmRoomFloorBright),d(c,t.roomCeilingColor??u.thinfilmRoomCeilingColor,t.roomCeilingBright??u.thinfilmRoomCeilingBright),d(l,t.roomWindowColor??u.thinfilmRoomWindowColor,t.roomWindowBright??u.thinfilmRoomWindowBright)):t?.surroundMode===`uniform`||t?.name===`glass`&&t.surroundMode!==`gradient`&&t.surroundMode!==`image`?e.uniform1i(i,1):(e.uniform1i(i,0),e.uniform2f(r,Math.min(H,j(t?.surroundBright??u.thinfilmSurroundBright)),Math.min(H,j(t?.surroundDark??u.thinfilmSurroundDark))))}}function re(e){let t=e?.surroundImage;return e?.surroundMode===`image`&&d(t)?t:void 0}function ie(e,[t,n]=s.hairPrecompute){let r={unit:t,target:e.TEXTURE_2D,texture:null},i={unit:n,target:e.TEXTURE_CUBE_MAP,texture:null},o=new Uint8Array(4),c=e.getParameter(e.MAX_TEXTURE_SIZE),l=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=(t,n,r,i)=>{let a=i instanceof Uint8Array?i:Uint8Array.from(i);e.texImage2D(t,0,e.RGBA8,n,r,0,e.RGBA,e.UNSIGNED_BYTE,a)},p=(t,n)=>{e.activeTexture(a(e,t.unit));let s=!t.texture;return t.texture??=e.createTexture(),t.texture?(e.bindTexture(t.target,t.texture),s&&(e.texParameteri(t.target,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t.target,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(t.target,e.TEXTURE_WRAP_S,t===r?e.REPEAT:e.CLAMP_TO_EDGE),e.texParameteri(t.target,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)),(s||t.image!==n)&&(t===i?u.forEach((t,r)=>{let i=n?.kind===`cube`?n.size:1;d(e.TEXTURE_CUBE_MAP_POSITIVE_X+r,i,i,n?.kind===`cube`?n.faces[t]:o)}):n?.kind===`equirect`?d(t.target,n.width,n.height,n.data):d(t.target,1,1,o),t.image=n),!0):!1};return{uniforms(a){e.uniform1i(a(`uSurroundPanorama`),t),e.uniform1i(a(`uSurroundCube`),n);let o=a(`uSurroundImageLight`),s=a(`uSurroundImageBright`),u=a(`uSurroundImageKind`);return(t,n,a)=>{let d=re(t),m=d?.kind===`equirect`&&Math.max(d.width,d.height)<=c,h=d?.kind===`cube`&&d.size<=l,g=p(r,m?d:void 0),_=p(i,h?d:void 0);if(!m&&!h||!g||!_)return!1;let v=f(n,a);return e.uniform2f(o,v.x,v.y),e.uniform1f(s,Math.min(H,j(t?.surroundImageBright??N.thinfilmSurroundImageBright))),e.uniform1i(u,h?2:1),!0}},unbind(){for(let t of[r,i])e.activeTexture(a(e,t.unit)),e.bindTexture(t.target,null);e.activeTexture(e.TEXTURE0)}}}function ae(e,t,n,r){e.disable(e.DEPTH_TEST),e.uniform1i(t,0),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.ONE),n(),r?.(),e.uniform1i(t,1),e.blendFuncSeparate(e.ONE,e.ONE,e.ZERO,e.ONE),n()}var oe=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,se=(e,t)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uAbsorb;
uniform sampler2D uReflect;
${t}
out vec4 outColor;

vec3 opticalSignal(ivec2 at, vec4 absorb) {
  return ${e} == 0 ? 1.0 - exp(-absorb.rgb) : texelFetch(uReflect, at, 0).rgb;
}

void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  vec4 center = texelFetch(uAbsorb, at, 0);
  vec4 reflection = texelFetch(uReflect, at, 0);
  bool absorbPass = ${e} == 0;
  float coverage = min(center.a, 1.0);
  if (coverage <= 0.0 || reflection.a <= 0.0) {
    // 切り口も部分被覆の縁も無い画素は従来の合成を使う。
    outColor = vec4(absorbPass ? exp(-center.rgb) : reflection.rgb, 1.0);
    return;
  }
  vec3 signal = absorbPass ? 1.0 - exp(-center.rgb) : reflection.rgb;
  // 被覆つきの光量を近傍で積分し、中央の幾何の被覆で戻す。
  // 長方形の scissor は管から 1 px 以上離れる。
  ivec2 last = textureSize(uAbsorb, 0) - 1;
  vec3 sum = signal;
  float weight = coverage;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      if (x == 0 && y == 0) continue;
      ivec2 q = clamp(at + ivec2(x, y), ivec2(0), last);
      vec4 absorb = texelFetch(uAbsorb, q, 0);
      if (absorb.a <= 0.0) continue;
      sum += opticalSignal(q, absorb);
      weight += min(absorb.a, 1.0);
    }
  }
  vec3 average = sum * (coverage / weight);
  // 外形側の部分被覆では、胴の強い吸光・反射で端の光量を増幅しない。
  float edgeWeight = smoothstep(0.0, 0.5, coverage);
  vec3 limited = mix(min(signal, average), average, edgeWeight);
  // 開口が胴に重なっていても、縁の寄与に応じて平均する。
  signal = mix(signal, limited, edgeWeight * min(reflection.a / center.a, 1.0));
  outColor = vec4(absorbPass ? 1.0 - signal : signal, 1.0);
}`,ce=.25,le=1.42,G=.05,ue=8,K=(e,t,n)=>`
float chordGap2(vec3 a, vec3 b, vec3 p) {
  vec3 d = b - a;
  vec3 v = p - a;
  float dd = dot(d, d);
  vec3 gap = v - (dd > 0.0 ? clamp(dot(v, d) / dd, 0.0, 1.0) : 0.0) * d;
  return dot(gap, gap);
}

float worldPixelWidth(vec3 world, float scale, vec3 forward) {
  return uEye.w > 0.5 ? scale * dot(forward, uEye.xyz - world) : scale;
}

float plateGap2(int p, vec2 screen, vec2 a, vec2 b, vec3 pa, vec3 pb, float scale, vec3 forward) {
  vec3 world = winAt(3 * p + 2).xyz;
  float worldPerPixel = worldPixelWidth(world, scale, forward);
  if (!(worldPerPixel > 0.0)) return 1e30;
  return max(chordGap2(vec3(a, 0.0), vec3(b, 0.0), vec3(screen, 0.0)),
             chordGap2(pa, pb, world) / (worldPerPixel * worldPerPixel));
}

// 線の頭に揃えた塊の内で二分する。同じ板の頂点は同じ弦を選び、始点のスロットだけが描く。
bool mergedPlate(int k, int line, inout vec4 a, inout vec4 b, out ivec2 group, out float pad) {
  group = ivec2(k);
  pad = 0.0;
  if ((int(a.w + 0.5) & 1) == 1) return true;
  int info = ${n} * line + 2;
  vec4 ends = texelFetch(uLines, ivec2(info & ${e}, info >> ${t}), 0);
  const int blockSize = ${ue};
  int first = k - (k - int(ends.y)) % blockSize;
  int end = min(first + blockSize, int(ends.z));
  // 逆行列の画面方向の列を使い、その点での 1 px の世界幅を得る。透視では目からの奥行きに比例。
  float scale = 2.0 * length(uInvViewProj[0].xyz) / uViewport.x;
  vec3 forward = cross(normalize(uInvViewProj[1].xyz), normalize(uInvViewProj[0].xyz));
  const float limit = ${G};
  while (end - first > 1) {
    int mid = first + (end - first) / 2;
    vec4 head = winAt(3 * first);
    vec4 tail = winAt(3 * end);
    vec3 pa = winAt(3 * first + 2).xyz;
    vec3 pb = winAt(3 * end + 2).xyz;
    vec4 midpoint = winAt(3 * mid);
    // 大きすぎる弦を早く落とす。通った弦は残りの全点でも測る。
    bool fits = worldPixelWidth(pa, scale, forward) > 0.0 && worldPixelWidth(pb, scale, forward) > 0.0 &&
                plateGap2(mid, midpoint.xy, head.xy, tail.xy, pa, pb, scale, forward) <= limit * limit;
    float radius = max(head.z, tail.z);
    int lo = k == first && fits ? int(winAt(3 * first + 1).x) : first;
    if (fits) {
      for (int p = first + 1; p < end; p++) {
        vec4 samplePoint = p == mid ? midpoint : winAt(3 * p);
        if (p != mid && !(plateGap2(p, samplePoint.xy, head.xy, tail.xy, pa, pb, scale, forward) <= limit * limit)) {
          fits = false;
          break;
        }
        if (k == first) {
          radius = max(radius, samplePoint.z);
          lo = min(lo, int(winAt(3 * p + 1).x));
        }
      }
    }
    if (fits) {
      if (k != first) return false;
      a = vec4(head.xy, radius, head.w);
      b = vec4(tail.xy, radius, tail.w);
      group = ivec2(end - 1, lo);
      // 半径の最大と弦からのずれを足して、元の画面の capsule を全部覆う。
      pad = limit;
      return true;
    }
    if (k < mid) end = mid;
    else first = mid;
  }
  return true;
}
`,de=(e,t,n,r)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${n.windowDeclaration}
uniform int uTexWidth;
uniform vec2 uViewport;
// ガラス: (照りの鋭さ, 屈折率 η, 線の数, ずれの角)。ここでは線の数(z)だけを使う(fragment と同じ宣言)。
uniform vec4 uGlassB;
flat out int vSegment;
${r===void 0?``:`uniform sampler2D uLines;
uniform mat4 uInvViewProj;
uniform vec4 uEye;
flat out ivec2 vGroup;
`}
vec4 winAt(int i) {
  return texelFetch(${n.windowSampler}, ivec2(i & ${e}, i >> ${t}), 0);
}
${r===void 0?``:K(e,t,r)}
void main() {
  int slot = gl_VertexID / 6;
  int c = gl_VertexID - 6 * slot;
  int k = int(winAt(3 * slot + 1).z + 0.5);
  vec4 a0 = winAt(3 * k);
  vec4 a1 = (int(a0.w + 0.5) & 1) == 1 ? a0 : winAt(3 * k + 3);
${r===void 0?``:`  float pad;
  if (!mergedPlate(k, int(a0.w + 0.5) >> 1, a0, a1, vGroup, pad)) {
    gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
    vSegment = k;
    return;
  }
`}  float h = max(a0.z, a1.z) + ${le.toFixed(2)}${r===void 0?``:` + pad`};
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
}`,q=`  vec4 nearH = uInvViewProj * vec4(q / uViewport * 2.0 - 1.0, -1.0, 1.0);
  vec3 origin = nearH.xyz / nearH.w;
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - origin : uEye.xyz;
  float toEyeLength = length(toEye);
  vec3 ray = toEyeLength > 1e-9 ? toEye / toEyeLength : vec3(0.0, 0.0, 1.0);
`,J=`  int k = vSegment;
  int lo = vGroup.y;
  int hi = vGroup.x;
  bool grouped = hi > k;
  if (!grouped) {
    vec4 a = winAt(3 * k);
    vec4 b = lastPoint(a) ? a : winAt(3 * (k + 1));
    if (reachGap(a, b, q) > 0.0) discard;
    lo = int(winAt(3 * k + 1).x + 0.5);
    hi = k - 1;
  }
  // 先行区間は k - 1 から lo まで近い順に調べ、当たれば捨てる。残ったまとめ板だけ、
  // k から hi まで前向きに探し、最初に当たった元区間の窓を使う。
  for (int i = lo; i <= hi; i++) {
    int j = i < k ? k - 1 - (i - lo) : i;
    vec4 a = winAt(3 * j);
    vec4 b = lastPoint(a) ? a : winAt(3 * (j + 1));
    if (reachGap(a, b, q) <= 0.0) {
      if (j < k) discard;
      k = j;
      break;
    }
    if (grouped && i == hi) discard;
  }
  vec4 range = winAt(3 * k + 1);
  lo = int(range.x + 0.5);
  hi = int(range.y + 0.5);
`,fe=(e,t,n,r,i,a,o,s=!1)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${o.windowDeclaration}
uniform sampler2D uPoints;
// P212(issue #413): 線の表(3 つ目の texel = (弧長の全長, 頭の点の番号, 尾の点の番号, 潜りが掛かる印))。針の点の面を引く。
uniform sampler2D uLines;
uniform int uTexWidth;
uniform vec2 uViewport;
uniform mat4 uInvViewProj;
uniform vec4 uEye;
${o.uniforms}
flat in int vSegment;
${s?`flat in ivec2 vGroup;
`:``}layout(location = 0) out vec4 outAbsorb;
layout(location = 1) out vec4 outReflect;

vec4 winAt(int i) {
  return texelFetch(${o.windowSampler}, ivec2(i & ${e}, i >> ${t}), 0);
}

vec4 pointAt(int i) {
  return texelFetch(uPoints, ivec2(i & ${e}, i >> ${t}), 0);
}

bool lastPoint(vec4 texel0) {
  return (int(texel0.w + 0.5) & 1) == 1;
}

bool tuckedLine(int line) {
  int at = ${n} * line + 2;
  vec4 info = texelFetch(uLines, ivec2(at & ${e}, at >> ${t}), 0);
  return info.w > 0.5 && info.x > 0.0;
}

${a}${r}
// P265: 管の環は潜りで傾けない。針の点の面から外へ出る幅は、環の半径を面の外向きに射影した長さ。
float tuckRingSpread(vec4 center, int point, vec4 plane) {
  float to = dot(pointAt(3 * point + 1).xy, plane.zw);
  return center.w * sqrt(max(0.0, 1.0 - to * to));
}

// P535: 切り口での管の距離と勾配。窓の円柱と端の球の和集合を、切断面上で測る。
float cutTubeGap(vec3 at, int lo, int hi, out vec3 gradient) {
  float best = 1e30;
  gradient = vec3(0.0);
  vec4 a = winAt(3 * lo + 2);
  for (int k = lo; k <= hi; k++) {
    vec4 b = lastPoint(winAt(3 * k)) ? a : winAt(3 * k + 3 + 2);
    vec3 axis = b.xyz - a.xyz;
    float axis2 = dot(axis, axis);
    vec3 offset = at - a.xyz;
    float t = axis2 > 1e-12 ? clamp(dot(offset, axis) / axis2, 0.0, 1.0) : 0.0;
    vec3 radial = offset - t * axis;
    float d = length(radial);
    float gap = d - mix(a.w, b.w, t);
    if (gap < best) {
      best = gap;
      gradient = d > 1e-9 ? radial / d : vec3(0.0);
      if (t > 0.0 && t < 1.0) gradient -= (b.w - a.w) * axis / axis2;
    }
    a = b;
  }
  return best;
}

// 門は潜りの後の区間で調べる。切断面は針の点の環に固定する。
// 視線が隣の球や円柱を選ぶたびに切断面を動かすと、同じ開口の中で胴と奥壁が入れ替わる。
vec4 needleFace(int line, int k, vec4 ci, vec4 cj) {
  vec4 plane;
  float reach = needleReach(cj.w);
  if (!needleGateOfLine(line, k, ci.xyz, reach, plane) && !needleGateOfLine(line, k, cj.xyz, reach, plane)) return vec4(0.0);
  int lineEndInfo = ${n} * line + 2;
  vec4 ends = texelFetch(uLines, ivec2(lineEndInfo & ${e}, lineEndInfo >> ${t}), 0);
  int end = int(k == 0 ? ends.y : ends.z);
  float spread = tuckRingSpread(winAt(3 * end + 2), end, plane);
  return vec4(plane.xy + spread * plane.zw, plane.zw);
}

float circleArea(float x) {
  return 0.5 * (x * sqrt(max(0.0, 1.0 - x * x)) + asin(clamp(x, -1.0, 1.0)));
}

vec3 averageRoundNormal(vec3 n, vec3 V, float inv) {
  vec3 nPerp = n - dot(n, V) * V;
  float sigma = min(length(nPerp), 1.0);
  vec3 dir = sigma > 1e-6 ? nPerp / length(nPerp) : vec3(0.0);
  float g0 = clamp(sigma - 0.5 * inv, -1.0, 1.0);
  float g1 = clamp(sigma + 0.5 * inv, -1.0, 1.0);
  float gMean = 0.5 * (g0 + g1);
  float gFront = g1 - g0 > 1e-4
    ? (circleArea(g1) - circleArea(g0)) / (g1 - g0)
    : sqrt(max(0.0, 1.0 - gMean * gMean));
  return normalize(gMean * dir + gFront * V);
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

// 画素を面に写した 2 辺と境界の勾配から、既存の台形の分布で被覆を出す。
float edgeCoverage(float inside, vec3 gradient, mat2x3 footprint) {
  vec2 width = abs(vec2(dot(gradient, footprint[0]), dot(gradient, footprint[1])));
  return pixelBelow(inside, max(max(width.x, width.y), 1e-8), min(width.x, width.y));
}

// 境界の内側と中心の被覆は保ち、外側は 0.25 device px で消す。
float outlineRamp(float distance) {
  return smoothstep(-0.5, 0.5, distance + min(distance, 0.0));
}

// P527 の針の面・布の面・管の境を、画面の法線方向の距離に直す。
float outlineCoverage(float inside, vec3 gradient, mat2x3 footprint) {
  vec2 slope = vec2(dot(gradient, footprint[0]), dot(gradient, footprint[1]));
  float width = max(length(slope), 1e-8);
  return outlineRamp(inside / width);
}

mat2x3 surfaceFootprint(mat2x3 pixel, vec3 ray, vec3 normal, float facing) {
  return mat2x3(pixel[0] - ray * (dot(normal, pixel[0]) / facing),
                pixel[1] - ray * (dot(normal, pixel[1]) / facing));
}

vec2 pixelSlope(vec3 gradient, mat2x3 pixel) {
  return vec2(dot(gradient, pixel[0]), dot(gradient, pixel[1]));
}

vec2 roundSlope(vec3 normal, vec3 ray, float radius, mat2x3 pixel) {
  vec3 side = normal - dot(normal, ray) * ray;
  // sin² θ の勾配。接線近くでも視線と法線の内積で割らない。
  return pixelSlope(2.0 * side / max(radius, 1e-6), pixel);
}

// 透視では面の上の距離を画面へ戻すとき、視線と面の交点の同次分母も動く。
// 距離だけの微分で幅を出すと、面を斜めに見るほど外側の画素を拾いすぎる。
float cutOutlineDistance(float inside, vec3 gradient, mat2x3 footprint, float facing, vec2 facingStep) {
  vec2 slope = facing * pixelSlope(gradient, footprint) + inside * facingStep;
  return inside * facing / max(length(slope), 1e-8);
}

// 胴と切り口の領域を、吸光へ変換する前に画素内で混ぜる。布の面は両方の領域を切る。
float clipNeedleEntry(int line, int i, int j, int lo, int hi, vec3 ray, vec3 entry, vec3 surfaceNormal,
                      mat2x3 pixel, mat2x3 rayStep, mat2x3 eyeStep,
                      inout float bodyCoverage, out vec3 cutAt, out vec3 cutNormal,
                      out vec4 otherFace, out float geometricCap, out float openingWeight) {
  vec4 ci = winAt(3 * i + 2);
  vec4 cj = winAt(3 * j + 2);
  vec4 faces[2];
  faces[0] = needleFace(line, 0, ci, cj);
  faces[1] = needleFace(line, 1, ci, cj);
  vec3 up = vec3(0.0, 0.0, 1.0);
  // 接線で交点の微分が発散する所は、画素の輪郭被覆も使って抑える。
  mat2x3 bodyPixel = surfaceFootprint(pixel, ray, surfaceNormal, max(dot(ray, surfaceNormal), 0.15));
  float silhouette = bodyCoverage;
  float cloth = outlineCoverage(entry.z, up, bodyPixel);
  float wall = cloth;
  int cut = -1;
  float retreat = -1e30;
  float frontWeight = 1.0;
  float frontSupport = 1.0;
  bool clipsOutline = false;
  for (int k = 0; k < 2; k++) {
    vec4 face = faces[k];
    if (dot(face.zw, face.zw) == 0.0) continue;
    vec3 normal = vec3(face.zw, 0.0);
    float beyond = beyondFace(face, entry);
    float facing = dot(ray, normal);
    if (facing <= 1e-6) {
      wall = min(wall, outlineCoverage(-beyond, normal, bodyPixel));
    } else {
      // ここは外形ではなく、胴と開口／切り口の境。両方の光量を画素内で平均する。
      float width = max(length(pixelSlope(normal, bodyPixel)), 1e-8);
      float inside = smoothstep(-1.25, 1.25, -beyond / width);
      if (inside < 1.0 && beyond / facing > retreat) {
        cut = k;
        retreat = beyond / facing;
        frontWeight = inside;
        frontSupport = outlineCoverage(-beyond, normal, bodyPixel);
        clipsOutline = edgeCoverage(-beyond, normal, bodyPixel) < 1.0;
      }
    }
  }
  float body = min(silhouette, wall);
  bodyCoverage = body * frontWeight;
  cutAt = entry;
  cutNormal = vec3(0.0);
  otherFace = vec4(0.0);
  geometricCap = 0.0;
  openingWeight = 0.0;
  if (cut < 0) return 0.0;
  cutNormal = vec3(faces[cut].zw, 0.0);
  cutAt -= retreat * ray;
  float cutFacing = dot(ray, cutNormal);
  vec2 facingStep = pixelSlope(cutNormal, eyeStep);
  mat2x3 cutPixel = surfaceFootprint(pixel - retreat * rayStep, ray, cutNormal, cutFacing);
  float capDistance = cutOutlineDistance(cutAt.z, up, cutPixel, cutFacing, facingStep);
  otherFace = faces[1 - cut];
  if (dot(otherFace.zw, otherFace.zw) > 0.0) {
    capDistance = min(capDistance, cutOutlineDistance(-beyondFace(otherFace, cutAt),
                      vec3(otherFace.zw, 0.0), cutPixel, cutFacing, facingStep));
  }
  vec3 gradient;
  float gap = cutTubeGap(cutAt, lo, hi, gradient);
  capDistance = min(capDistance, cutOutlineDistance(-gap, -gradient, cutPixel, cutFacing, facingStep));
  geometricCap = min(silhouette, outlineRamp(capDistance));
  // 上からの視線では、管の最初の交点が布の下なら奥の切り口も見えない。
  // 胴との混ぜで切断面を手前へ延長した画素にも、同じ布の輪郭を掛ける。
  if (ray.z > 0.0) geometricCap = min(geometricCap, cloth);
  // 被覆の和を輪郭で決め、その内側を胴と切断面に配分する。
  // 面の切り替わりで 2 つの被覆を重みに重ねて掛けると、内側まで薄くなる。
  // 広げた色の遷移は既存の外形の内側に限る。
  float support = clipsOutline ? max(min(body, frontSupport), geometricCap) : body;
  float capColor = smoothstep(-1.25, 1.25, capDistance);
  if (ray.z > 0.0) capColor = min(capColor, cloth);
  // 開口の縁から胴へ戻るとき、掠れの補正も入れ替わりの被覆とともに消す。
  openingWeight = smoothstep(0.0, 0.5, 1.0 - frontWeight) * smoothstep(-1.25, -0.25, capDistance);
  if (ray.z > 0.0) openingWeight *= cloth;
  // 開口の円い縁で色を混ぜる幅も広げる。切り口だけが覆う画素ではその被覆を保つ。
  float cutCoverage = min(max(support - body, capColor), support - min(body * frontWeight, support));
  bodyCoverage = support - cutCoverage;
  return cutCoverage;
}

// 区間 (a, b) の画面の距離 − (r(t) + 0.71)。0 以下なら画素は区間の届く内(自分の区間の判定と持ち主の判定で同じ式)。
float reachGap(vec4 a, vec4 b, vec2 q) {
  vec2 d = b.xy - a.xy;
  float l = dot(d, d);
  float t = l > 1e-12 ? clamp(dot(q - a.xy, d) / l, 0.0, 1.0) : 0.0;
  return length(q - (a.xy + t * d)) - (mix(a.z, b.z, t) + 0.71);
}

float sphereAlong(vec3 origin, vec3 ray, vec4 sphere) {
  vec3 offset = origin - sphere.xyz;
  float b = dot(offset, ray);
  vec3 across = offset - b * ray;
  float disc = sphere.w * sphere.w - dot(across, across);
  return disc >= 0.0 ? -b + sqrt(disc) : -1e30;
}

float cylinderAlong(vec3 origin, vec3 ray, vec4 a, vec4 b, out float t) {
  t = 0.0;
  vec3 axis = b.xyz - a.xyz;
  float axis2 = dot(axis, axis);
  if (axis2 <= 1e-12) return -1e30;
  vec3 ta = axis * inversesqrt(axis2);
  vec3 offset = origin - a.xyz;
  vec3 offsetAcross = offset - dot(offset, ta) * ta;
  vec3 rayAcross = ray - dot(ray, ta) * ta;
  float qa = dot(rayAcross, rayAcross);
  if (qa <= 1e-12) return -1e30;
  float qb = dot(offsetAcross, rayAcross);
  vec3 closest = offsetAcross - (qb / qa) * rayAcross;
  // P139: 半径は線形。中ほどの半径で解き、半径が変わる区間だけ交点の t で解き直す。
  float r = 0.5 * (a.w + b.w);
  float along = 0.0;
  for (int it = 0; it < 2; it++) {
    float disc = r * r - dot(closest, closest);
    if (disc < 0.0) return -1e30;
    along = -qb / qa + sqrt(disc / qa);
    t = dot(origin + along * ray - a.xyz, axis) / axis2;
    if (a.w == b.w) break;
    r = mix(a.w, b.w, clamp(t, 0.0, 1.0));
  }
  return t >= 0.0 && t <= 1.0 ? along : -1e30;
}

// 切り口から同じ窓を逆にたどる。薄膜では奥の一壁、ガラスでは出口と中を通る距離を得る。
float cutBackWall(vec3 at, vec3 away, int lo, int hi, out vec3 normal, out vec3 tangent,
                  out float arc, out vec3 arcGradient, out float radius, out bool roundCap) {
  int hitPoint = -1;
  int hitSegment = -1;
  float hitT = 0.0;
  float depth = -1e30;
  vec4 a = winAt(3 * lo + 2);
  for (int k = lo; k <= hi; k++) {
    bool last = lastPoint(winAt(3 * k));
    vec4 b = last ? a : winAt(3 * k + 3 + 2);
    float t;
    float along = cylinderAlong(at, away, a, b, t);
    if (along > depth) {
      depth = along;
      hitPoint = -1;
      hitSegment = k;
      hitT = t;
    }
    for (int e = 0; e < 2; e++) {
      if (e == 1 && (last || k < hi)) break;
      vec4 sphere = e == 0 ? a : b;
      along = sphereAlong(at, away, sphere);
      if (along > depth) {
        depth = along;
        hitPoint = k + e;
        hitSegment = -1;
      }
    }
    a = b;
  }
  if (depth <= 0.0) return 0.0;
  vec3 wall = at + depth * away;
  arcGradient = vec3(0.0);
  roundCap = false;
  if (hitPoint >= 0) {
    vec4 center = winAt(3 * hitPoint + 2);
    normal = normalize(wall - center.xyz);
    tangent = pointAt(3 * hitPoint + 1).xyz;
    arc = pointAt(3 * hitPoint).w;
    radius = center.w;
    bool isLast = lastPoint(winAt(3 * hitPoint));
    bool isFirst = hitPoint == 0 || lastPoint(winAt(3 * hitPoint - 3));
    if (isFirst && isLast) {
      roundCap = true;
    } else if (isFirst || isLast) {
      vec3 inner = winAt(3 * (isLast ? hitPoint - 1 : hitPoint + 1) + 2).xyz;
      roundCap = dot(normal, tangent) * dot(tangent, center.xyz - inner) > 0.0;
    }
  } else {
    vec4 start = winAt(3 * hitSegment + 2);
    vec4 end = winAt(3 * hitSegment + 3 + 2);
    normal = normalize(wall - mix(start.xyz, end.xyz, hitT));
    tangent = mix(pointAt(3 * hitSegment + 1).xyz, pointAt(3 * hitSegment + 4).xyz, hitT);
    float from = pointAt(3 * hitSegment).w;
    float to = pointAt(3 * hitSegment + 3).w;
    arc = mix(from, to, hitT);
    vec3 axis = end.xyz - start.xyz;
    arcGradient = (to - from) * axis / dot(axis, axis);
    radius = mix(start.w, end.w, hitT);
  }
  return depth;
}

// 円柱と内側の球は同じ接線で塗る。線の端の外半球だけは球の法線を保つ。
vec3 roundSurfaceNormal(vec3 radial, vec3 tangent, bool roundCap) {
  vec3 projected = radial - dot(radial, tangent) * tangent;
  float projectedLength = length(projected);
  return roundCap || projectedLength < 1e-6 ? radial : projected / projectedLength;
}

// 開口の縁では画素の内側にある角度まで含める。接線では 0.325、0.65 で元の式へ滑らかに戻る。
float openingFacing(float cosine) {
  float grazing = max(0.0, 0.65 - cosine);
  return cosine + grazing * grazing / 1.3;
}

// 反射と透過は光量のまま返し、被覆を混ぜたあとに透過を吸光へ変換する。
void shadeRound(vec3 N, vec3 farN, vec3 V, vec3 T, vec3 across, float arc, float arcScale,
                float rw, float thick, int line, bool cut, float openingWeight,
                bool filterPhase, vec2 arcStep, vec2 angleStep,
                out vec3 factor, out vec3 reflected) {
  ${o.shade(i)}
}

void main() {
  vec2 q = gl_FragCoord.xy;
${s?J+q:`${q}  int k = vSegment;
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
`}  // 窓の中で d − r(和集合の符号つきの距離)が最小の区間 m。端の点は区間に依らず同じ値になるよう、clamp した所は点そのものを使う。
  int m = k;
  float tm = 0.0;
  float dm = 0.0;
  float rm = 1.0;
  vec2 off = vec2(1.0, 0.0);
  float best = 1e30;
  // P123: s(厚み)は窓の中の d / r の最小(連続)。d − r が最小の区間の d / r は、遠近で r が点ごとに違うと区間の切り替わりで跳ぶ。
  // r が線の中で同じなら(fov 0)、d / r の最小の区間は d − r の最小の区間と同じ(神託と同じ値)。
  float sMin = 1.0;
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
      float al = sphereAlong(origin, ray, e == 0 ? pa : pb);
      if (al > hitAlong) {
        hitAlong = al;
        hitPoint = j + e;
        hitSegment = -1;
      }
    }
    if (jLast) continue;
    float tj;
    float al = cylinderAlong(origin, ray, pa, pb, tj);
    if (al > hitAlong) {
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
  vec3 arcGradient = vec3(0.0);
  float rw;
  bool hit = hitPoint >= 0 || hitSegment >= 0;
  bool belowCloth = false;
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
    float from = pointAt(3 * hitSegment).w;
    float to = pointAt(3 * hitSegment + 3).w;
    arc = mix(from, to, hitT);
    vec3 axis = a1.xyz - a0.xyz;
    arcGradient = (to - from) * axis / dot(axis, axis);
  } else if (endPoint >= 0) {
    // 端: 点を中心にした半径 r の球と視線の交点(目に近い方)。T・弧長・r はその点のもの。
    vec4 ae = winAt(3 * endPoint + 2);
    rw = ae.w;
    vec3 oc = origin - ae.xyz;
    float bq = dot(oc, ray);
    float dq = bq * bq - (dot(oc, oc) - rw * rw);
    vec3 closest = origin - bq * ray;
    belowCloth = closest.z < 0.0;
    entry = dq >= 0.0 ? closest + sqrt(dq) * ray : closest;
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
      float closest = -qb / qa;
      belowCloth = (origin + closest * ray).z < 0.0;
      along = disc >= 0.0 ? closest + sqrt(disc) / qa : closest;
    }
    entry = origin + along * ray;
    axisPoint = a0.xyz + dot(entry - a0.xyz, tangentAxis) * tangentAxis;
    T = mix(pointAt(3 * m + 1).xyz, pointAt(3 * m + 4).xyz, tm);
    arc = mix(pointAt(3 * m).w, pointAt(3 * m + 3).w, tm);
  }
  // 標準の縁の帯と同じ布の遮蔽。画面の capsule が届いても、実交点がなく
  // 最接近点が布の下なら、画素幅を写すための仮の点から管の外形を作らない。
  if (belowCloth) discard;
  int needleI = hitPoint >= 0 ? hitPoint : hitSegment >= 0 ? hitSegment : endPoint >= 0 ? endPoint : m;
  int needleJ = hitPoint >= 0 || endPoint >= 0 && hitSegment < 0 || lastPoint(winAt(3 * needleI)) ? needleI : needleI + 1;
  int line = int(pointAt(3 * needleI + 1).w + 0.5) >> 1;
  vec3 radial = entry - axisPoint;
  float radialLength = length(radial);
  vec3 surfaceNormal = radialLength > 1e-9 ? radial / radialLength : ray;
  // 同次座標の割り算と視線の正規化を解析的に微分し、1 px の移動を世界の幅へ写す。
  vec4 dx = uInvViewProj[0] * (2.0 / uViewport.x);
  vec4 dy = uInvViewProj[1] * (2.0 / uViewport.y);
  mat2x3 originStep = mat2x3(dx.xyz - origin * dx.w, dy.xyz - origin * dy.w) / nearH.w;
  mat2x3 eyeStep = mat2x3(0.0);
  mat2x3 rayStep = mat2x3(0.0);
  if (uEye.w > 0.5 && toEyeLength > 1e-9) {
    // 透視の未正規化の視線を、現在の長さで固定して割った変化量。
    eyeStep = -originStep / toEyeLength;
    rayStep = surfaceFootprint(eyeStep, ray, ray, 1.0);
  }
  mat2x3 pixel = originStep + dot(entry - origin, ray) * rayStep;
  vec3 cutAt;
  vec3 cutNormal;
  vec4 otherFace;
  float geometricCap;
  float openingWeight;
  float cutCoverage = clipNeedleEntry(line, needleI, needleJ, lo, hi, ray, entry, surfaceNormal,
                                      pixel, rayStep, eyeStep, coverage, cutAt, cutNormal, otherFace, geometricCap, openingWeight);
  float support = coverage + cutCoverage;
  if (support <= 0.0) discard;
  // 針の穴へ入る線の輪郭と、実際に開口／切断面が見える画素だけを帯域制限する。
  bool filterBoundary = cutCoverage > 0.0 || (support < 1.0 && tuckedLine(line));
  vec3 sewArc = ${a?`sewArcOf(line)`:`vec3(0.0, 1.0, 0.0)`};
  float tangentLength = length(T);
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
  bool roundCap = capWhole || dot(radial, capOut) > 0.0;
  if (hit && radialLength > 1e-9) {
    N = averageRoundNormal(roundSurfaceNormal(surfaceNormal, T, roundCap), V, inv);
  }
  vec3 transmit = vec3(1.0);
  vec3 reflectLight = vec3(0.0);
  vec3 bodyTransmit = vec3(1.0);
  vec3 bodyReflect = vec3(0.0);
  if (coverage > 0.0 || geometricCap <= 0.0) {
    float bodyArc = sewArc.z > 0.5 ? sewArc.x + sewArc.y * arc : arc;
    float thick = sqrt(max(0.0, 1.0 - s * s));
    vec2 arcStep = vec2(0.0);
    vec2 angleStep = vec2(0.0);
    if (filterBoundary) {
      mat2x3 bodyPixel = surfaceFootprint(pixel, ray, surfaceNormal, max(dot(ray, surfaceNormal), 0.15));
      arcStep = sewArc.y * pixelSlope(arcGradient, bodyPixel);
      angleStep = roundSlope(surfaceNormal, V, rw, pixel);
    }
    shadeRound(N, reflect(N, roundCap ? V : front), V, T, across, bodyArc, sewArc.y,
               rw, thick, line, false, openingWeight,
               filterBoundary, arcStep, angleStep, bodyTransmit, bodyReflect);
    if (!filterBoundary && coverage == 1.0) {
      outAbsorb = vec4(-log(max(bodyTransmit, vec3(1e-6))), 1.0);
      outReflect = vec4(bodyReflect, 0.0);
      return;
    }
    transmit -= coverage * (vec3(1.0) - bodyTransmit);
    reflectLight += coverage * bodyReflect;
  }
  if (cutCoverage > 0.0) {
    // 奥壁が別の区間へ切り替わる境では、開口を通る視線の光量を足跡内で平均する。
    // 足跡の試料は色だけに使い、外形と切り口の被覆は中央で求めた値をそのまま使う。
    vec3 cutTransmit = vec3(0.0);
    vec3 cutReflect = vec3(0.0);
    float cutWeight = 0.0;
    for (int tap = 0; tap < 9; tap++) {
      vec3 at = cutAt;
      vec3 view = V;
      float weight = geometricCap;
      if (tap > 0) {
        int cell = tap < 5 ? tap - 1 : tap;
        // 画素を 3 × 3 の等面積に分け、それぞれの中心を通る光線を使う。
        vec2 offset = (vec2(float(cell % 3), float(cell / 3)) - 1.0) / 3.0;
        vec4 sampleNear = nearH + offset.x * dx + offset.y * dy;
        vec3 sampleOrigin = sampleNear.xyz / sampleNear.w;
        view = uEye.w > 0.5 ? normalize(uEye.xyz - sampleOrigin) : V;
        float facing = dot(view, cutNormal);
        if (facing <= 1e-6) continue;
        at = sampleOrigin + (dot(cutAt - sampleOrigin, cutNormal) / facing) * view;
        mat2x3 planePixel = surfaceFootprint(originStep + dot(at - origin, ray) * rayStep, view, cutNormal, facing);
        vec3 gradient;
        float gap = cutTubeGap(at, lo, hi, gradient);
        vec2 facingStep = pixelSlope(cutNormal, eyeStep);
        weight = outlineRamp(min(cutOutlineDistance(-gap, -gradient, planePixel, facing, facingStep),
                                 cutOutlineDistance(at.z, vec3(0.0, 0.0, 1.0), planePixel, facing, facingStep)));
        if (dot(otherFace.zw, otherFace.zw) > 0.0) {
          weight = min(weight, outlineRamp(cutOutlineDistance(-beyondFace(otherFace, at),
                       vec3(otherFace.zw, 0.0), planePixel, facing, facingStep)));
        }
      }
      if (weight <= 0.0) continue;
      vec3 backNormal;
      vec3 backTangent;
      float backArc;
      float backRadius;
      vec3 backArcGradient;
      bool backCap;
      float depth = cutBackWall(at, -view, lo, hi, backNormal, backTangent, backArc, backArcGradient, backRadius, backCap);
      if (depth <= 0.0) continue;
      float backTangentLength = length(backTangent);
      backTangent = backTangentLength > 1e-9 ? backTangent / backTangentLength : T;
      vec3 backShadingNormal = roundSurfaceNormal(-backNormal, backTangent, backCap);
      if (sewArc.z > 0.5) backArc = sewArc.x + sewArc.y * backArc;
      mat2x3 rearPixel = originStep + (dot(at - origin, ray) - depth) * rayStep;
      vec3 backSide = backShadingNormal - dot(backShadingNormal, view) * view;
      float sideLength = length(backSide);
      float backInv = sideLength > 1e-6
        ? length(pixelSlope(backSide / sideLength, rearPixel)) / max(backRadius, 1e-6)
        : 0.0;
      vec3 farN = averageRoundNormal(backShadingNormal, view, backInv / 3.0);
      mat2x3 rearSurface = surfaceFootprint(rearPixel, view, -backNormal, max(-dot(view, backNormal), 0.15));
      vec2 arcStep = sewArc.y * pixelSlope(backArcGradient, rearSurface);
      vec3 factor;
      vec3 reflected;
      shadeRound(cutNormal, farN, view, backTangent, across, backArc, sewArc.y,
                 backRadius, depth / max(2.0 * rw, 1e-6), line, true, 1.0, true, arcStep / 3.0,
                 roundSlope(backShadingNormal, view, backRadius, rearPixel) / 3.0, factor, reflected);
      cutTransmit += weight * factor;
      cutReflect += weight * reflected;
      cutWeight += weight;
    }
    vec3 sampledTransmit = cutWeight > 0.0 ? cutTransmit / cutWeight : bodyTransmit;
    vec3 sampledReflect = cutWeight > 0.0 ? cutReflect / cutWeight : bodyReflect;
    transmit -= cutCoverage * (vec3(1.0) - sampledTransmit);
    reflectLight += cutCoverage * sampledReflect;
  }
  // 合成では全被覆で光量を正規化し、切り口・縁の寄与だけの画素で平均する。
  outAbsorb = vec4(-log(max(transmit, vec3(1e-6))), support);
  outReflect = vec4(reflectLight, filterBoundary ? support : 0.0);
}`,pe=.71,Y=new Float64Array,X=new Float64Array,Z=new Float64Array;function me(e,t,n,r,i,a){if(r<=0)return;let o=n[r];Z.length<o&&(Y=new Float64Array(o),X=new Float64Array(o),Z=new Float64Array(o));let s=pe+i;for(let i=0;i<r;i+=1){let r=n[i],o=n[i+1];for(let n=r;n<o;n+=1){let r=n+1<o?n+1:n,i=e[2*n],c=e[2*n+1],l=e[2*r],u=e[2*r+1],d=l-i,f=u-c,p=t[n],m=t[r];Y[n]=.5*(i+l),X[n]=.5*(c+u),Z[n]=.5*Math.sqrt(d*d+f*f)+(p>m?p:m)+s,a[2*n]=n,a[2*n+1]=n}for(let e=r;e<o;e+=1){let t=Y[e],n=X[e],r=Z[e],i=a[2*e+1];for(let s=e+1;s<o;s+=1){let o=Y[s]-t,c=X[s]-n,l=r+Z[s];o*o+c*c<=l*l&&(i=s,e<a[2*s]&&(a[2*s]=e))}a[2*e+1]=i}}}function he(e,t,n,r){for(let i=0;i<t;i+=1){let t=e[i],a=e[i+1];for(let e=t;e<a;e+=1)r[e]=n?t+a-1-e:e}}var ge=new Float32Array([1,1,1,1]),_e=new Float32Array([-1,-1,-1,-1]);function Q(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function $(e,t){let{gl:n,createProgram:r,lazySet:a,wantedWaiter:s,passBegin:l,passEnd:u}=e,[d,f,p]=e.unit.texture,{width:m,mask:h,shift:g,perLine:_}=e.texels,{shader:v,caustics:y}=t,b=!e.segmentExact,x=t=>fe(h,g,_,e.needleGateGlsl,e.plyMaxTilt,t,v,b),ee=x(``),S=de(h,g,v,b?_:void 0),C=se(v.composeSelector,v.composeDeclaration),w=!1,T=e=>{let t=t=>n.getUniformLocation(e,t);return{line:e,u:{texWidth:t(`uTexWidth`),viewport:t(`uViewport`),invViewProj:t(`uInvViewProj`),eye:t(`uEye`),light:t(`uLight`),color:t(`uColor`),ply:t(`uPly`),plyNormal:t(`uPlyNormal`),glass:t(`uGlass`),glassB:t(`uGlassB`),glassC:t(`uGlassC`)}}},E=e=>{let r=t=>n.getUniformLocation(e.line,t);n.useProgram(e.line),n.uniform1i(r(v.windowSampler),o.transmitWindow),n.uniform1i(r(`uPoints`),o.points),n.uniform1i(r(`uLines`),o.lines),e.bindOptics=t.uniforms?.(r),e.bindSurround=t.glassSurround?.(r)},D,O=e.framebufferCheck(),k=s(O),A=()=>{w=!0},j=(e,t,r)=>{if(e.width===t&&e.height===r)return O.status();e.absorb&&n.deleteTexture(e.absorb),e.reflect&&n.deleteTexture(e.reflect),e.depth&&n.deleteRenderbuffer(e.depth),n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),n.activeTexture(f);let i=[n.createTexture(),n.createTexture()],a=[n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1];i.forEach((e,i)=>{n.bindTexture(n.TEXTURE_2D,e),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA16F,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.framebufferTexture2D(n.FRAMEBUFFER,a[i],n.TEXTURE_2D,e,0)}),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0);let o=n.createRenderbuffer();n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,t,r),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,o),n.bindRenderbuffer(n.RENDERBUFFER,null);let s=O.made(e.framebuffer);return n.bindFramebuffer(n.FRAMEBUFFER,null),e.absorb=i[0],e.reflect=i[1],e.depth=o,e.width=t,e.height=r,s},M=a([[ee,S],[C,oe]],e=>({programs:e,shaders:[]}),()=>{let e=[],t=[];try{t.push(r(ee,e,S)),t.push(r(C,e,oe))}catch{for(let t of e)n.deleteShader(t);for(let e of t)n.deleteProgram(e);return null}return{programs:t,shaders:e}}),N=(e=n.drawingBufferWidth,t=n.drawingBufferHeight)=>{if(w)return;if(!D){let e=M.poll();if(e===void 0)return;if(!e)return A();let{programs:t,shaders:r}=e,i=n.getExtension(`EXT_color_buffer_float`),a=n.getExtension(`EXT_color_buffer_half_float`),s=i||a?n.createFramebuffer():null;if(!s){for(let e of r)n.deleteShader(e);for(let e of t)n.deleteProgram(e);return A()}let[c,l]=t;D={...T(c),compose:l,framebuffer:s,absorb:null,reflect:null,depth:null,width:-1,height:-1,which:n.getUniformLocation(l,v.composeSelector)},E(D),n.useProgram(l),n.uniform1i(n.getUniformLocation(l,`uAbsorb`),o.transmitAbsorb),n.uniform1i(n.getUniformLocation(l,`uReflect`),o.transmitReflect),n.useProgram(null)}let r=j(D,e,t);if(r===void 0)return;if(r)return D;let i=D;return i.absorb&&n.deleteTexture(i.absorb),i.reflect&&n.deleteTexture(i.reflect),i.depth&&n.deleteRenderbuffer(i.depth),n.deleteFramebuffer(i.framebuffer),n.deleteProgram(i.line),n.deleteProgram(i.compose),D=void 0,A()},te=[null,null,null],P=[0,0,0],F=2,I=new Float32Array,L=new Float64Array,R=new Float64Array,z=new Int32Array,B=new Int32Array,V=new Float32Array(16),ne=new Float64Array(16),H=[{gpu:void 0,failed:!1},{gpu:void 0,failed:!1}],U=(t=!1)=>{if(!y)return null;let n=W();if(!n.set){let t=y.fragment(e.causticExact),i=y.vertex(e.vertexShader);n.set=a([[t,i]],e=>e[0],()=>{try{return r(t,void 0,i)}catch{return null}})}return t?n.set.warm():n.set.poll()},W=()=>H[+!!e.causticExact],re=()=>{let t=W();if(t.gpu||t.failed)return t.gpu;let r=U();if(r===void 0)return;if(r===null){t.failed=!0;return}let i=e=>n.getUniformLocation(r,e),a={...e.passOf(r),c:{phase:i(`uCausticPhase`),light:i(`uCausticLight`),optics:i(`uCausticOptics`),color:i(`uCausticColor`),samples:i(`uCausticSamples`),kappa:i(`uCausticKappa`),cloth:i(`uCausticCloth`),bend:i(`uCausticBend`),dispersion:i(`uCausticDispersion`),opacity:i(`uCausticOpacity`)}};return n.useProgram(r),n.uniform1i(i(`uCausticDark`),o.transmitAbsorb),n.uniform1i(i(`uCausticBright`),o.transmitReflect),n.useProgram(null),t.gpu=a,a},ie=(r,i)=>{let{items:a,style:o,camera:s,thread:h,values:g,center:_}=i;l(`glass-target`);let v=a.start[a.count],y=n.drawingBufferWidth,b=n.drawingBufferHeight;R.length<v&&(R=new Float64Array(v),z=new Int32Array(v*2),B=new Int32Array(v));let x=e.edgeScreen,ee=e.edgeReach;for(let t=0;t<v;t+=1)R[t]=ee[t]-e.edgeFringe;me(x,R,a.start,a.count,ce,z),he(a.start,a.count,e.reverseSegments,B);let S=Math.max(1,Math.ceil(v*3/m));I.length<m*S*4&&(I=new Float32Array(m*S*4));let C=I,w=1/0,T=1/0,E=-1/0,D=-1/0;for(let e=0;e<a.count;e+=1){let t=a.start[e],n=a.start[e+1];for(let r=t;r<n;r+=1){let t=r===n-1,i=t?r:r+1,a=r*3*4;C[a]=x[r*2],C[a+1]=x[r*2+1],C[a+2]=R[r],C[a+3]=2*e+ +!!t,C[a+4]=z[r*2],C[a+5]=z[r*2+1],C[a+6]=B[r],C[a+7]=0,C[a+8]=L[r*4],C[a+9]=L[r*4+1],C[a+10]=L[r*4+2],C[a+11]=L[r*4+3];let o=(Math.max(R[r],R[i])+le)*Math.SQRT2;for(let e of[r,i]){let t=x[e*2],n=x[e*2+1];t-o<w&&(w=t-o),t+o>E&&(E=t+o),n-o<T&&(T=n-o),n+o>D&&(D=n+o)}}}let O=Math.max(0,Math.floor(w)),k=Math.max(0,Math.floor(T)),A=Math.min(y,Math.ceil(E)),j=Math.min(b,Math.ceil(D));F=(F+1)%3,n.activeTexture(d);let M=te[F];if(M?n.bindTexture(n.TEXTURE_2D,M):(M=n.createTexture(),te[F]=M,n.bindTexture(n.TEXTURE_2D,M),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)),S>P[F]&&(n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,m,S,0,n.RGBA,n.FLOAT,null),P[F]=S),n.texSubImage2D(n.TEXTURE_2D,0,0,0,m,S,n.RGBA,n.FLOAT,C),n.activeTexture(n.TEXTURE0),A>O&&j>k){let l=A-O,u=j-k;n.bindFramebuffer(n.FRAMEBUFFER,r.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.viewport(0,0,y,b),n.enable(n.SCISSOR_TEST),n.scissor(O,k,l,u),n.colorMask(!0,!0,!0,!0),n.depthMask(!0),n.clearColor(0,0,0,0),n.clearDepth(1),e.skipping()||n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.useProgram(r.line);for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=s.proj[r*4+t]*s.view[e*4+r];ne[e*4+t]=n}c(ne,V);let f=s.view;if(n.uniform1i(r.u.texWidth,m),n.uniform2f(r.u.viewport,y,b),n.uniformMatrix4fv(r.u.invViewProj,!1,V),s.fov>0?n.uniform4f(r.u.eye,_.x+f[2]*s.eye,_.y+f[6]*s.eye,f[10]*s.eye,1):n.uniform4f(r.u.eye,f[2],f[6],f[10],0),r.bindOptics)n.uniform4f(r.u.glassB,0,0,a.count,0),r.bindOptics(i);else{let t=o.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},i=o.light?.elevation??Math.PI/4,s=o.material,c=o.plyNormal;n.uniform3f(r.u.light,t.x*Math.cos(i),t.y*Math.cos(i),Math.sin(i)),n.uniform3f(r.u.color,h[0],h[1],h[2]),n.uniform4f(r.u.ply,g.ply,g.plyPitch,g.plyContrast,g.plySlope),n.uniform4f(r.u.plyNormal,c?Q(c.gain,0):0,c?e.plyProfileCode(c.profile):0,c?Q(c.notch,0):0,+!!c),n.uniform4f(r.u.glass,Q(s?.tint,0),Q(s?.edge,1),Q(s?.mirror,0),Q(s?.gloss,0));let l=s?.dispersionMode===`shift`;n.uniform4f(r.u.glassB,Q(s?.sharpness,1),Q(s?.eta,1),a.count,l?Q(s?.secondShift,0):0),n.uniform4f(r.u.glassC,Q(s?.dispersion,0),Q(s?.secondGloss,0),Q(s?.secondWidth,0),+!!l)}n.activeTexture(d),n.bindTexture(n.TEXTURE_2D,M),r.bindSurround?.(i),n.activeTexture(n.TEXTURE0),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),n.enable(n.DEPTH_TEST),n.depthFunc(n.NOTEQUAL),n.depthMask(!0),e.skipping()||n.drawArrays(n.TRIANGLES,0,6*v),t.afterLine?.()}u(`glass-target`),l(`glass-compose`),A>O&&j>k&&(n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.DEPTH_TEST),n.useProgram(r.compose),n.activeTexture(f),n.bindTexture(n.TEXTURE_2D,r.absorb),n.activeTexture(p),n.bindTexture(n.TEXTURE_2D,r.reflect),n.uniform1i(r.which,0),n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.ONE),e.skipping()||n.drawArrays(n.TRIANGLES,0,3),n.uniform1i(r.which,1),n.blendFuncSeparate(n.ONE,n.ONE,n.ZERO,n.ONE),e.skipping()||n.drawArrays(n.TRIANGLES,0,3)),n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.SCISSOR_TEST),n.viewport(0,0,y,b);for(let e of[p,f,d])n.activeTexture(e),n.bindTexture(n.TEXTURE_2D,null);n.activeTexture(n.TEXTURE0),n.colorMask(!0,!0,!0,!0),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.depthMask(!0),n.depthFunc(n.LESS),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.bindVertexArray(null),u(`glass-compose`)},ae=(t,r,i)=>{let{style:a,light:o,clothColor:s,thread:c,dir:d,elevation:m}=i;l(`caustic-min`);let h=a.material,g=e.useWithUniforms(t);n.uniform1i(g.mode,e.shadowMode),n.uniform3f(t.c.light,d.x*Math.cos(m),d.y*Math.cos(m),Math.sin(m)),n.uniform4f(t.c.optics,Q(h?.eta,1),Q(h?.tint,0),Q(h?.causticGain,1),+!!e.causticZero),n.uniform3f(t.c.color,c[0],c[1],c[2]);let _=Q(h?.causticSamples,y.samples);n.uniform1i(t.c.samples,Math.min(2147483647,Math.max(1,Math.round(_)))),n.uniform2f(t.c.kappa,o.kappa,o.kappaDark),n.uniform4f(t.c.cloth,s[0],s[1],s[2],s[3]),n.uniform1f(t.c.opacity,1),n.uniform1f(t.c.bend,Q(h?.causticBend,1)),n.uniform1f(t.c.dispersion,Q(h?.dispersion,0)),n.bindFramebuffer(n.FRAMEBUFFER,r.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),e.skipping()||(n.clearBufferfv(n.COLOR,0,ge),n.clearBufferfv(n.COLOR,1,_e)),n.activeTexture(f),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(p),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),n.disable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendEquation(n.MIN),n.uniform1i(t.c.phase,y.phaseMin),e.skipping()||e.drawStrips(),n.blendEquation(n.FUNC_ADD),u(`caustic-min`),l(`caustic-compose`),n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.BLEND),n.activeTexture(f),n.bindTexture(n.TEXTURE_2D,r.absorb),n.activeTexture(p),n.bindTexture(n.TEXTURE_2D,r.reflect),n.uniform1i(t.c.phase,y.phaseCompose),e.skipping()||e.drawStrips(),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(f),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),n.enable(n.BLEND),n.enable(n.DEPTH_TEST),u(`caustic-compose`)},G,ue=(t=!1)=>{if(!G){let t=x(e.sewArcGlsl),i=([e])=>{let t=T(e);return E(t),n.useProgram(null),t};G=a([[t,S]],i,()=>{try{return i([r(t,void 0,S)])}catch{return null}})}return t?G.warm():G.poll()},K,q,J,pe=e=>(L.length<e*4&&(L=new Float64Array(e*4)),L),Y=()=>{let t=J,n=q;return!t||!n?!1:(ae(t,n,K),e.drawHairShadowAfterCompose(X),!0)},X=()=>{n.useProgram(J.program),n.bindVertexArray(e.vao),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.blendEquation(n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.colorMask(!0,!0,!0,!0),n.enable(n.BLEND),n.enable(n.DEPTH_TEST)},Z=(t,r)=>{let i=J,a=q,o=e.colorChannels(K.style.print.color);return n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.disable(n.DEPTH_TEST),n.activeTexture(f),n.bindTexture(n.TEXTURE_2D,a.absorb),n.activeTexture(p),n.bindTexture(n.TEXTURE_2D,a.reflect),n.activeTexture(n.TEXTURE0),n.useProgram(i.program),n.bindVertexArray(e.vao),n.uniform1i(i.c.phase,y.phaseCompose),n.uniform4f(i.c.cloth,o[0],o[1],o[2],o[3]),n.uniform1f(i.c.opacity,t),n.enable(n.STENCIL_TEST),t<1?(n.stencilMask(2),n.stencilFunc(n.EQUAL,3,1),n.stencilOp(n.KEEP,n.KEEP,n.REPLACE),n.colorMask(!1,!1,!1,!1),n.disable(n.BLEND),e.skipping()||e.drawStrips(),n.colorMask(!0,!0,!0,!0),n.useProgram(r.program),n.bindVertexArray(r.vao),n.stencilMask(0),n.stencilFunc(n.EQUAL,1,3),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.uniform1i(r.cover,1),n.uniform4f(r.color,o[0],o[1],o[2],t),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),e.skipping()||n.drawArrays(n.TRIANGLES,0,3),n.useProgram(i.program),n.bindVertexArray(e.vao),n.stencilMask(2),n.stencilFunc(n.NOTEQUAL,0,2),n.stencilOp(n.KEEP,n.KEEP,n.ZERO),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),e.drawReverseStrip()):(n.stencilMask(0),n.stencilFunc(n.NOTEQUAL,0,1),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ZERO,n.ZERO,n.ONE),e.skipping()||e.drawStrips()),n.stencilMask(0),n.stencilFunc(n.NOTEQUAL,0,1),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.bindVertexArray(r.vao),n.useProgram(r.program),!0},$={axis:pe,keepAlpha:!1,noShadowSplit:!0,transmit:void 0,shadow:Y,print:void 0,body:()=>{let t=K,n=q,r=t.hairFrame;r&&e.drawHairAtTubeDepth(r,!0),ie(n,t),r&&e.drawHairAtTubeDepth(r,!1)}},ve={sewProgramsReady:e=>w||ue(e)!==void 0,ready:e=>{let t=!0,n=M.poll();return n===void 0?t=!1:n&&(k.want(),N()===void 0&&!w&&(t=!1),y&&i(e).kappa>0&&U()===void 0&&(t=!1)),t},warm:()=>{if(!y)return[];let t=!1,n;return[()=>{let e=M.warm();if(e===void 0)return!1;if(e===null||w)return t=!0,!0;if(O.pending()&&!O.settle())return!1;let r=N(1,1);return r===void 0&&!w?!1:(t=!0,n=r,!0)},e.lastStep(()=>t?!n||w?!0:!e.inputActive()&&(ye(n.line,n,null),n=void 0,!0):!1),e.lastStep(()=>{let n=U(!0);return n===void 0?!1:n===null?!0:t?!D||w||W().gpu?!0:!e.inputActive()&&(ye(n,D,e.vao,!0),!0):!1})]},begin:e=>{if(K=e,q=N(),q&&e.items.arcOrigin!==void 0){let e=ue();e&&(q={...q,...e})}if(J=y&&q&&e.light.kappa>0?re():void 0,q)return t.prepare?.(e)===!1?A():($.keepAlpha=J!==void 0,$.transmit=t.transmit?.(e.style),$.print=J&&e.style.print?Z:void 0,$)},failed:()=>w||W().failed},ye=(e,t,r,i=!1)=>{if(!n.isContextLost?.()){n.bindFramebuffer(n.FRAMEBUFFER,t.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.viewport(0,0,1,1);for(let e of[d,f,p])n.activeTexture(e),n.bindTexture(n.TEXTURE_2D,null);if(n.activeTexture(n.TEXTURE0),n.useProgram(e),i)for(let t of[`uPoints`,`uShadowPoints`,`uLines`,`uOrderTex`,`uCausticDark`,`uCausticBright`])n.uniform1i(n.getUniformLocation(e,t),o.transmitAbsorb);n.bindVertexArray(r),n.drawArrays(n.TRIANGLES,0,3),n.flush(),n.bindVertexArray(null),n.useProgram(null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight)}};return ve}export{U as a,ne as c,M as d,k as f,ie as i,A as l,ae as n,W as o,v as p,re as r,N as s,$ as t,E as u};