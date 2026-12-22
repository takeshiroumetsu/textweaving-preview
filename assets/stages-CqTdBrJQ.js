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
`,m=Array.from({length:41},(e,t)=>380+10*t),h=[650,532,450],g=[[1,0,0],[0,1,0],[0,0,1]],_=[.2126729,.7151522,.072175],v=e=>Number.isFinite(e)?Math.max(3,Math.min(41,Math.round(e))):8;function y(e,t,n,r){let i=(e-t)/(e<t?n:r);return Math.exp(-.5*i*i)}var b=m.map(e=>[1.056*y(e,599.8,37.9,31)+.362*y(e,442,16,26.7)-.065*y(e,501.1,20.4,26.2),.821*y(e,568.8,46.9,40.5)+.286*y(e,530.9,16.3,31.1),1.217*y(e,437,11.8,36)+.681*y(e,459,26,13.8)]),x=b.map(([e,t,n])=>Math.max(0,e+t+n)),S=x.reduce((e,t)=>e+t,0);function C(e){let t=v(e);if(t===3)return{lambda:[...h],weight:g.map(e=>[...e])};let n=[],r=[],i=0,a=0;for(let e=0;e<t;e+=1){let o=i,s=e===t-1,c=m.length-(t-e-1),l=S*(e+1)/t,u=[0,0,0],d=0,f=0;do{let e=x[i];d+=e,f+=e*m[i],a+=e;for(let e=0;e<3;e+=1)u[e]+=b[i][e];i+=1}while(i<c&&(s||a+x[i]/2<=l));let p=d>0?f/d:m[o],h=m[o];for(let e=o+1;e<i;e+=1)Math.abs(m[e]-p)<Math.abs(h-p)&&(h=m[e]);n.push(h),r.push(u)}return{lambda:n,weight:r}}function w([e,t,n]){return[3.2404542*e-1.5371385*t-.4985314*n,-.969266*e+1.8760108*t+.041556*n,.0556434*e-.2040259*t+1.0572252*n]}function T(e,t){if(!Number.isFinite(t)||t<=1)return;let n=Number.isFinite(e)?Math.min(1,Math.max(0,e)):1,r=Math.sqrt((1-1/t)*(1+1/t)+(n/t)**2),i=(n/t-r)/(n/t+r),a=(n-r/t)/(n+r/t),o=i*i,s=a*a;return{optical:t*r,ss:o,pp:s,sBase:(1-o)**2,pBase:(1-s)**2}}function E(e,t){let n=Math.sin(e),r=4*n*n,i=t.ss*r,a=t.pp*r;return .5*((t.sBase+i>0?i/(t.sBase+i):0)+(t.pBase+a>0?a/(t.pBase+a):0))}function D(e,t){let n=T(e,t);if(!n)return[0,0,1];let r=[0,0,0];for(let e=0;e<64;e+=1){let t=E(Math.PI*(e+.5)/64,n),i=(1-t)**2;r[0]+=t/64,r[1]+=t*i/64,r[2]+=i/64}return r}function O(e,t){let n=e*t;return Number.isFinite(n)?n:t%(2*Math.PI/e)*e}function k(e,t,n,r){if(!(t>0&&Number.isFinite(t)&&e>0&&Number.isFinite(e)))return 0;let i=T(n,r);if(!i)return 0;let a=2*Math.PI/e*i.optical;return Number.isFinite(a)?E(O(a,t),i):0}function A(e,t,n){if(!(Number.isFinite(e)&&e>0&&Number.isFinite(t)&&t>1))return 1;let{lambda:r,weight:i}=C(n),a=0,o=0;for(let n=0;n<r.length;n+=1){let s=r.length===3?_[n]:i[n][1],c=k(r[n],e,1,t);a+=s*(1-c)**2,o+=s}return Math.min(1,Math.max(0,a/o))}var j=.05,M=e=>Number.isFinite(e)?Math.max(0,e):0;function N(e,t){let{lambda:n,weight:r}=C(t),i=n.length===3?r:r.map(w),a=i.reduce((e,[t,n,r])=>[e[0]+t,e[1]+n,e[2]+r],[0,0,0]),o=i.map(([e,t,n])=>[e/a[0],t/a[1],n/a[2]]);return t=>{let r=T(t,e),i=n.map(e=>2*Math.PI/e*(r?.optical??0));return(e,{reflect:t,back:n,transmit:a})=>{if(t.fill(0),n.fill(0),a.fill(1),r&&e>0&&Number.isFinite(e)){a.fill(0);for(let s=0;s<i.length;s+=1){let c=E(O(i[s],e),r),l=(1-c)**2,u=c*l,d=o[s];for(let e=0;e<3;e+=1)t[e]+=d[e]*c,n[e]+=d[e]*u,a[e]+=d[e]*l}for(let e=0;e<3;e+=1)t[e]=Math.max(0,t[e]),n[e]=Math.max(0,n[e]),a[e]=Math.max(0,a[e])}}}}var P={thinfilmThickness:320,thinfilmJitter:120,thinfilmEta:2.4,thinfilmWaves:8,thinfilmExposure:1,thinfilmSurroundMode:`gradient`,thinfilmSurroundBright:1,thinfilmSurroundDark:0,thinfilmRoomWallColor:`#a8a098`,thinfilmRoomWallBright:.65,thinfilmRoomFloorColor:`#70685e`,thinfilmRoomFloorBright:.4,thinfilmRoomCeilingColor:`#e0e4ec`,thinfilmRoomCeilingBright:.85,thinfilmRoomWindowColor:`#fff2d8`,thinfilmRoomWindowBright:2,thinfilmSurroundImageBright:1,thinfilmGloss:2,thinfilmSharpness:30},ee=Object.keys(P),F=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,I=(e,t)=>typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e)?e:t,L=e=>e===`uniform`||e===`room`||e===`image`?e:P.thinfilmSurroundMode,R=e=>e,z=[...e,r(`素材を薄膜にする`,({params:e})=>t(e)===`thinfilm`,[`material`])],B=[...z,n(`薄膜の照り返しの明るさを 0 より大きくする`,({params:e})=>F(R(e).thinfilmExposure,P.thinfilmExposure)>0)],te=[...B,r(`薄膜の周りの景色を勾配にする`,({params:e})=>L(R(e).thinfilmSurroundMode)===`gradient`,[`thinfilmSurroundMode`])],V=[...B,r(`薄膜の周りの景色を部屋にする`,({params:e})=>L(R(e).thinfilmSurroundMode)===`room`,[`thinfilmSurroundMode`])],H={keys:ee,defaults:P,normalize:e=>({thinfilmThickness:F(e.thinfilmThickness,P.thinfilmThickness),thinfilmJitter:F(e.thinfilmJitter,P.thinfilmJitter),thinfilmEta:F(e.thinfilmEta,P.thinfilmEta),thinfilmWaves:v(F(e.thinfilmWaves,P.thinfilmWaves)),thinfilmExposure:F(e.thinfilmExposure,P.thinfilmExposure),thinfilmSurroundMode:L(e.thinfilmSurroundMode),thinfilmSurroundBright:F(e.thinfilmSurroundBright,P.thinfilmSurroundBright),thinfilmSurroundDark:F(e.thinfilmSurroundDark,P.thinfilmSurroundDark),thinfilmRoomWallColor:I(e.thinfilmRoomWallColor,P.thinfilmRoomWallColor),thinfilmRoomWallBright:F(e.thinfilmRoomWallBright,P.thinfilmRoomWallBright),thinfilmRoomFloorColor:I(e.thinfilmRoomFloorColor,P.thinfilmRoomFloorColor),thinfilmRoomFloorBright:F(e.thinfilmRoomFloorBright,P.thinfilmRoomFloorBright),thinfilmRoomCeilingColor:I(e.thinfilmRoomCeilingColor,P.thinfilmRoomCeilingColor),thinfilmRoomCeilingBright:F(e.thinfilmRoomCeilingBright,P.thinfilmRoomCeilingBright),thinfilmRoomWindowColor:I(e.thinfilmRoomWindowColor,P.thinfilmRoomWindowColor),thinfilmRoomWindowBright:F(e.thinfilmRoomWindowBright,P.thinfilmRoomWindowBright),thinfilmSurroundImageBright:F(e.thinfilmSurroundImageBright,P.thinfilmSurroundImageBright),thinfilmGloss:F(e.thinfilmGloss,P.thinfilmGloss),thinfilmSharpness:F(e.thinfilmSharpness,P.thinfilmSharpness)}),style:(e,t)=>{let n=e;t.material={name:`thinfilm`,thickness:n.thinfilmThickness,jitter:n.thinfilmJitter,eta:n.thinfilmEta,waves:n.thinfilmWaves,exposure:n.thinfilmExposure,surroundMode:n.thinfilmSurroundMode,surroundBright:n.thinfilmSurroundBright,surroundDark:n.thinfilmSurroundDark,roomWallColor:n.thinfilmRoomWallColor,roomWallBright:n.thinfilmRoomWallBright,roomFloorColor:n.thinfilmRoomFloorColor,roomFloorBright:n.thinfilmRoomFloorBright,roomCeilingColor:n.thinfilmRoomCeilingColor,roomCeilingBright:n.thinfilmRoomCeilingBright,roomWindowColor:n.thinfilmRoomWindowColor,roomWindowBright:n.thinfilmRoomWindowBright,surroundImageBright:n.thinfilmSurroundImageBright,gloss:n.thinfilmGloss,sharpness:n.thinfilmSharpness}},dependencies:{thinfilmThickness:z,thinfilmJitter:z,thinfilmEta:z,thinfilmWaves:z,thinfilmExposure:z,thinfilmSurroundMode:B,thinfilmSurroundBright:te,thinfilmSurroundDark:te,thinfilmRoomWallColor:V,thinfilmRoomWallBright:V,thinfilmRoomFloorColor:V,thinfilmRoomFloorBright:V,thinfilmRoomCeilingColor:V,thinfilmRoomCeilingBright:V,thinfilmRoomWindowColor:V,thinfilmRoomWindowBright:V,thinfilmSurroundImageBright:[...B,r(`薄膜の周りの景色を画像にする`,({params:e})=>L(R(e).thinfilmSurroundMode)===`image`,[`thinfilmSurroundMode`])],thinfilmGloss:B,thinfilmSharpness:[...B,n(`薄膜の照りの強さを 0 より大きくする`,({params:e})=>F(R(e).thinfilmGloss,P.thinfilmGloss)>0)]},coreGates:{bandFace:e=>e.webgl===!1},selects:{thinfilmSurroundMode:[[`uniform`,`一様`],[`gradient`,`勾配`],[`room`,`部屋`],[`image`,`画像`]]},units:{thinfilmThickness:`nm`,thinfilmJitter:`±nm`},surroundImage:{modeKey:`thinfilmSurroundMode`,brightnessKey:`thinfilmSurroundImageBright`,fileId:`thinfilm-surround-image-file-control`},panels:[{slot:`material`,html:`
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
    `}]},U=34028234663852886e22,W=e=>`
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
`;function G(e,t,n){let r=t(`uThinfilmSurround`),i=t(`uThinfilmSurroundMode`),a=t(`uSurroundRoomLight`),o=t(`uSurroundRoomWall`),s=t(`uSurroundRoomFloor`),c=t(`uSurroundRoomCeiling`),l=t(`uSurroundRoomWindow`),u=P,d=(t,n,r)=>{let i=M(r),a=e=>{let t=Number.parseInt(n.slice(e,e+2),16)/255;return Math.min(U,t*i)};e.uniform3f(t,a(1),a(3),a(5))},f=n?.uniforms(t);return(t,n,p)=>{f?.(t,n,p)?e.uniform1i(i,3):t?.surroundMode===`room`?(e.uniform1i(i,2),e.uniform2f(a,n,p),d(o,t.roomWallColor??u.thinfilmRoomWallColor,t.roomWallBright??u.thinfilmRoomWallBright),d(s,t.roomFloorColor??u.thinfilmRoomFloorColor,t.roomFloorBright??u.thinfilmRoomFloorBright),d(c,t.roomCeilingColor??u.thinfilmRoomCeilingColor,t.roomCeilingBright??u.thinfilmRoomCeilingBright),d(l,t.roomWindowColor??u.thinfilmRoomWindowColor,t.roomWindowBright??u.thinfilmRoomWindowBright)):t?.surroundMode===`uniform`||t?.name===`glass`&&t.surroundMode!==`gradient`&&t.surroundMode!==`image`?e.uniform1i(i,1):(e.uniform1i(i,0),e.uniform2f(r,Math.min(U,M(t?.surroundBright??u.thinfilmSurroundBright)),Math.min(U,M(t?.surroundDark??u.thinfilmSurroundDark))))}}function K(e){let t=e?.surroundImage;return e?.surroundMode===`image`&&d(t)?t:void 0}function ne(e,[t,n]=s.hairPrecompute){let r={unit:t,target:e.TEXTURE_2D,texture:null},i={unit:n,target:e.TEXTURE_CUBE_MAP,texture:null},o=new Uint8Array(4),c=e.getParameter(e.MAX_TEXTURE_SIZE),l=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=(t,n,r,i)=>{let a=i instanceof Uint8Array?i:Uint8Array.from(i);e.texImage2D(t,0,e.RGBA8,n,r,0,e.RGBA,e.UNSIGNED_BYTE,a)},p=(t,n)=>{e.activeTexture(a(e,t.unit));let s=!t.texture;return t.texture??=e.createTexture(),t.texture?(e.bindTexture(t.target,t.texture),s&&(e.texParameteri(t.target,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t.target,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(t.target,e.TEXTURE_WRAP_S,t===r?e.REPEAT:e.CLAMP_TO_EDGE),e.texParameteri(t.target,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)),(s||t.image!==n)&&(t===i?u.forEach((t,r)=>{let i=n?.kind===`cube`?n.size:1;d(e.TEXTURE_CUBE_MAP_POSITIVE_X+r,i,i,n?.kind===`cube`?n.faces[t]:o)}):n?.kind===`equirect`?d(t.target,n.width,n.height,n.data):d(t.target,1,1,o),t.image=n),!0):!1};return{uniforms(a){e.uniform1i(a(`uSurroundPanorama`),t),e.uniform1i(a(`uSurroundCube`),n);let o=a(`uSurroundImageLight`),s=a(`uSurroundImageBright`),u=a(`uSurroundImageKind`);return(t,n,a)=>{let d=K(t),m=d?.kind===`equirect`&&Math.max(d.width,d.height)<=c,h=d?.kind===`cube`&&d.size<=l,g=p(r,m?d:void 0),_=p(i,h?d:void 0);if(!m&&!h||!g||!_)return!1;let v=f(n,a);return e.uniform2f(o,v.x,v.y),e.uniform1f(s,Math.min(U,M(t?.surroundImageBright??P.thinfilmSurroundImageBright))),e.uniform1i(u,h?2:1),!0}},unbind(){for(let t of[r,i])e.activeTexture(a(e,t.unit)),e.bindTexture(t.target,null);e.activeTexture(e.TEXTURE0)}}}function re(e,t,n,r){e.disable(e.DEPTH_TEST),e.uniform1i(t,0),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.ONE),n(),r?.(),e.uniform1i(t,1),e.blendFuncSeparate(e.ONE,e.ONE,e.ZERO,e.ONE),n()}var ie=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,ae=(e,t)=>`#version 300 es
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
}`,oe=.25,se=1.42,q=.05,ce=8,le=(e,t,n)=>`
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

float plateGap2(vec4 world, vec4 screen, vec4 a, vec4 b, vec4 pa, vec4 pb, float scale, vec3 forward) {
  float worldPerPixel = worldPixelWidth(world.xyz, scale, forward);
  if (!(worldPerPixel > 0.0)) return 1e30;
  vec3 axis = pb.xyz - pa.xyz;
  float axis2 = dot(axis, axis);
  float t = axis2 > 1e-12 ? clamp(dot(world.xyz - pa.xyz, axis) / axis2, 0.0, 1.0) : 0.0;
  vec4 gap = world - mix(pa, pb, t);
  // 半径の変動も包む。画面での持ち主の判定には両端の半径の範囲を使う。
  return max(chordGap2(a.xyz, b.xyz, screen.xyz),
             dot(gap, gap) / (worldPerPixel * worldPerPixel));
}

// 線の頭に揃えた塊の内で二分する。区間 k が属する弦の両端を返す。
ivec2 plateOf(int k, vec4 a) {
  int code = int(a.w + 0.5);
  if ((code & 1) == 1) return ivec2(k);
  int line = code >> 1;
  int info = ${n} * line + 2;
  vec4 ends = texelFetch(uLines, ivec2(info & ${e}, info >> ${t}), 0);
  const int blockSize = ${ce};
  int first = k - (k - int(ends.y)) % blockSize;
  int end = min(first + blockSize, int(ends.z));
  // 逆行列の画面方向の列を使い、その点での 1 px の世界幅を得る。透視では目からの奥行きに比例。
  float scale = 2.0 * length(uInvViewProj[0].xyz) / uViewport.x;
  vec3 forward = cross(normalize(uInvViewProj[1].xyz), normalize(uInvViewProj[0].xyz));
  const float limit = ${q};
  while (end - first > 1) {
    int mid = first + (end - first) / 2;
    vec4 head = winAt(3 * first);
    vec4 tail = winAt(3 * end);
    vec4 pa = winAt(3 * first + 2);
    vec4 pb = winAt(3 * end + 2);
    vec3 axis = pb.xyz - pa.xyz;
    float length2 = dot(axis, axis);
    vec4 midpoint = winAt(3 * mid);
    vec4 midWorld = winAt(3 * mid + 2);
    // 大きすぎる弦を早く落とす。通った弦は残りの全点でも測る。
    bool fits = length2 > 1e-12 && worldPixelWidth(pa.xyz, scale, forward) > 0.0 &&
                worldPixelWidth(pb.xyz, scale, forward) > 0.0 &&
                plateGap2(midWorld, midpoint, head, tail, pa, pb, scale, forward) <= limit * limit;
    if (fits) {
      float previous = 0.0;
      for (int p = first + 1; p < end; p++) {
        vec4 world = p == mid ? midWorld : winAt(3 * p + 2);
        float along = dot(world.xyz - pa.xyz, axis);
        // 折り返す弧を束ねると、弦から元の素材座標を一意に引けない。
        if (!(along > previous && along < length2) ||
            (p != mid && !(plateGap2(world, winAt(3 * p), head, tail, pa, pb, scale, forward) <= limit * limit))) {
          fits = false;
          break;
        }
        previous = along;
      }
    }
    if (fits) return ivec2(first, end);
    if (k < mid) end = mid;
    else first = mid;
  }
  return ivec2(first, end);
}
`,J=Math.ceil(Math.log2(ce)),ue=(1<<J)-1,de=2*J+1,fe=(1<<de)-1,Y=(e,t)=>`
uniform highp isampler2D uGroupScreen;
ivec4 groupEntry(int p) {
  return texelFetch(uGroupScreen, ivec2(p & ${e}, p >> ${t}), 0);
}
vec4 groupScreen(int p) {
  ivec4 entry = groupEntry(p);
  return vec4(intBitsToFloat(entry.xyz), float(entry.w & ${fe}));
}
int groupStart(int p, vec4 samplePoint) {
  return p - (int(samplePoint.w) & ${ue});
}
int groupEnd(int p, vec4 samplePoint) {
  return p + (int(samplePoint.w) >> ${J});
}
`,pe=(e,t,n,r)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${r.windowDeclaration}
uniform sampler2D uLines;
uniform mat4 uInvViewProj;
uniform vec4 uEye;
uniform vec2 uViewport;
uniform int uPointCount;
layout(location = 0) out ivec4 outGroup;
vec4 winAt(int p) {
  return texelFetch(${r.windowSampler}, ivec2(p & ${e}, p >> ${t}), 0);
}
${le(e,t,n)}
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  int p = at.x + (at.y << ${t});
  if (p >= uPointCount) discard;
  vec4 a = winAt(3 * p);
  ivec2 ends = plateOf(p, a);
  int lo = p;
  if (p == ends.x) {
    lo = int(winAt(3 * p + 1).x);
    for (int j = p + 1; j < ends.y; j++) lo = min(lo, int(winAt(3 * j + 1).x));
  }
  int links = ((ends.y - p) << ${J}) | (p - ends.x);
  outGroup = ivec4(floatBitsToInt(a.xyz), int(uint(lo) << ${de}) | links);
}`,me=(e,t,n,r)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${n.windowDeclaration}
uniform int uTexWidth;
uniform vec2 uViewport;
// ガラス: (照りの鋭さ, 屈折率 η, 線の数, ずれの角)。ここでは線の数(z)だけを使う(fragment と同じ宣言)。
uniform vec4 uGlassB;
flat out int vSegment;
${r?`flat out ivec4 vGroup;
flat out vec3 vHead;
flat out vec3 vTail;
${Y(e,t)}
`:``}
vec4 winAt(int i) {
  return texelFetch(${n.windowSampler}, ivec2(i & ${e}, i >> ${t}), 0);
}
void main() {
  int slot = gl_VertexID / 6;
  int c = gl_VertexID - 6 * slot;
  vec4 slotRange = winAt(3 * slot + 1);
  int k = int(slotRange.z + 0.5);
${r?`  ivec4 group = groupEntry(k);
  if ((group.w & ${ue}) != 0) {
    gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
    vSegment = k;
    return;
  }
  int end = k + ((group.w & ${fe}) >> ${J});
  vec4 a0 = winAt(3 * k);
  vec4 a1 = end == k ? a0 : winAt(3 * end);
  vec4 range = k == slot ? slotRange : winAt(3 * k + 1);
  int lo = int(uint(group.w) >> ${de});
  vGroup = ivec4(end, lo, int(a0.w + 0.5) >> 1, int(range.y));
  vHead = a0.xyz;
  vTail = a1.xyz;
  // 弦から軸と半径がそれぞれずれる分も、元の capsule を覆う板に含める。
  float pad = end > k + 1 ? 2.0 * ${q} : 0.0;
`:`  vec4 a0 = winAt(3 * k);
  vec4 a1 = (int(a0.w + 0.5) & 1) == 1 ? a0 : winAt(3 * k + 3);
`}  float h = max(a0.z, a1.z) + ${se.toFixed(2)}${r?` + pad`:``};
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
}`,he=`  vec4 nearH = uInvViewProj * vec4(q / uViewport * 2.0 - 1.0, -1.0, 1.0);
  vec3 origin = nearH.xyz / nearH.w;
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - origin : uEye.xyz;
  float toEyeLength = length(toEye);
  vec3 ray = toEyeLength > 1e-9 ? toEye / toEyeLength : vec3(0.0, 0.0, 1.0);
`,ge=`
// 弦からの画面のずれと半径のずれは各々 limit 以下。元の軸の弦への射影は
// 両端を結ぶので、弦から元の軸への距離も同じ limit 以下。
float outerReach(vec3 a, vec3 b, vec2 q) {
  float radius = max(a.z, b.z) + 2.0 * ${q};
  return reachGap(vec4(a.xy, radius, 0.0), vec4(b.xy, radius, 0.0), q);
}

bool earlierOwner(int first, int lo, vec3 head, vec2 q) {
  for (int j = first - 1; j >= lo;) {
    vec4 p = groupScreen(j);
    int start = groupStart(j, p);
    if (start >= lo && groupEnd(j, p) == j + 1 && start < j) {
      vec4 a = groupScreen(start);
      float radius = min(a.z, head.z) - 2.0 * ${q};
      if (reachGap(vec4(a.xy, radius, 0.0), vec4(head.xy, radius, 0.0), q) <= 0.0) return true;
      if (outerReach(a.xyz, head, q) > 0.0) {
        j = start - 1;
        head = a.xyz;
        continue;
      }
    }
    if (reachGap(p, vec4(head, 0.0), q) <= 0.0) return true;
    j--;
    head = p.xyz;
  }
  return false;
}

int firstOwner(int start, int end, vec3 head, vec3 tail, vec2 q) {
  for (int j = start; j < end; j++) {
    vec3 next = j + 1 == end ? tail : groupScreen(j + 1).xyz;
    if (reachGap(vec4(head, 0.0), vec4(next, 0.0), q) <= 0.0) return j;
    head = next;
  }
  return -1;
}
`,X=`  int k = vSegment;
  int end = vGroup.x;
  bool grouped = end > k + 1;
  if ((grouped ? outerReach(vHead, vTail, q) : reachGap(vec4(vHead, 0.0), vec4(vTail, 0.0), q)) > 0.0) discard;
  if (earlierOwner(k, vGroup.y, vHead, q)) discard;
  int lo = vGroup.y;
  int hi = vGroup.w;
  if (grouped) {
    k = firstOwner(k, end, vHead, vTail, q);
    if (k < 0) discard;
    vec4 range = winAt(3 * k + 1);
    lo = int(range.x + 0.5);
    hi = int(range.y + 0.5);
  }
`,Z=`
// 窓の両端は元のまま。窓に全部入る弦だけを使い、境に掛かる区間は元の区間で調べる。
int windowEnd(int p, int hi, vec4 a) {
  int end = groupEnd(p, a);
  if (end == p) return p;
  return groupStart(p, a) == p && end <= hi + 1 ? end : p + 1;
}
`,_e=`
// 弦の上の位置を、元の点の間へ戻してから弧長と接線を引く。点の間隔が不均一でも位相を保つ。
// 戻した区間は針の門にも使う。弦全体の両端では、門の届き方が元の区間と変わってしまう。
void originalCoordinate(inout int a, inout int b, vec3 start, vec3 end, inout float t) {
  if (b <= a + 1) return;
  vec3 axis = end - start;
  float x = t * dot(axis, axis);
  float from = 0.0;
  float to = dot(axis, axis);
  while (b > a + 1) {
    int mid = a + (b - a) / 2;
    float at = dot(winAt(3 * mid + 2).xyz - start, axis);
    if (at <= x) {
      a = mid;
      from = at;
    } else {
      b = mid;
      to = at;
    }
  }
  t = to > from ? clamp((x - from) / (to - from), 0.0, 1.0) : 0.0;
}
`,ve=(e,t,n,r,i,a,o,s=!1)=>`#version 300 es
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
${s?`flat in ivec4 vGroup;
flat in vec3 vHead;
flat in vec3 vTail;
${Y(e,t)}${Z}`:``}layout(location = 0) out vec4 outAbsorb;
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

${a}${r}${s?_e:``}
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
  for (int k = lo, end = lo; k <= hi; k = max(k + 1, end)) {
    end = ${s?`windowEnd(k, hi, groupScreen(k))`:`lastPoint(winAt(3 * k)) ? k : k + 1`};
    vec4 b = end == k ? a : winAt(3 * end + 2);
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
${s?ge:``}
// 画面での最近点と半径。端で隣の区間と同じ値を使う。
float screenDistance(vec4 a, vec4 b, vec2 q, out float t, out float r, out vec2 off) {
  vec2 axis = b.xy - a.xy;
  float axis2 = dot(axis, axis);
  t = axis2 > 1e-12 ? clamp(dot(q - a.xy, axis) / axis2, 0.0, 1.0) : 0.0;
  vec2 center = t <= 0.0 ? a.xy : t >= 1.0 ? b.xy : a.xy + t * axis;
  r = t <= 0.0 ? a.z : t >= 1.0 ? b.z : mix(a.z, b.z, t);
  off = q - center;
  return length(off);
}
${s?`
// 外形が消える帯だけ、弦で候補を絞り、元の画面の区間で被覆を出し直す。
// 画面の距離だけなので、ここでは視線の交点を解かない。
void refineSilhouette(vec2 q, int lo, int hi, out int m, out int mEnd,
                      out float tm, out float dm, out float rm, out vec2 off) {
  float best = 1e30;
  m = lo;
  mEnd = lo;
  tm = 0.0;
  dm = 0.0;
  rm = 0.0;
  off = vec2(0.0);
  vec4 a = groupScreen(lo);
  for (int j = lo, end = lo; j <= hi; j = max(j + 1, end)) {
    end = windowEnd(j, hi, a);
    vec4 b = end == j ? a : groupScreen(end);
    if (end <= j + 1 || outerReach(a.xyz, b.xyz, q) + 0.71 < best) {
      for (int p = j; p <= max(j, end - 1); p++) {
        int next = min(p + 1, end);
        vec4 samplePoint = next == end ? b : groupScreen(next);
        float t;
        float r;
        vec2 o;
        float d = screenDistance(a, samplePoint, q, t, r, o);
        if (d - r < best) {
          best = d - r;
          m = p;
          mEnd = next;
          tm = t;
          dm = d;
          rm = r;
          off = o;
        }
        a = samplePoint;
      }
    }
    a = b;
  }
}
`:``}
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
  int hitEnd = -1;
  float hitT = 0.0;
  float depth = -1e30;
  vec4 a = winAt(3 * lo + 2);
  for (int k = lo, end = lo; k <= hi; k = max(k + 1, end)) {
    end = ${s?`windowEnd(k, hi, groupScreen(k))`:`lastPoint(winAt(3 * k)) ? k : k + 1`};
    vec4 b = end == k ? a : winAt(3 * end + 2);
    float t;
    float along = cylinderAlong(at, away, a, b, t);
    if (along > depth) {
      depth = along;
      hitPoint = -1;
      hitSegment = k;
      hitEnd = end;
      hitT = t;
    }
    for (int e = 0; e < 2; e++) {
      if (e == 1 && (end == k || end <= hi)) break;
      vec4 sphere = e == 0 ? a : b;
      along = sphereAlong(at, away, sphere);
      if (along > depth) {
        depth = along;
        hitPoint = e == 0 ? k : end;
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
    vec4 end = winAt(3 * hitEnd + 2);
    normal = normalize(wall - mix(start.xyz, end.xyz, hitT));
    radius = mix(start.w, end.w, hitT);
${s?`    bool grouped = hitEnd > hitSegment + 1;
    originalCoordinate(hitSegment, hitEnd, start.xyz, end.xyz, hitT);
    if (grouped) {
      start = winAt(3 * hitSegment + 2);
      end = winAt(3 * hitEnd + 2);
    }
`:``}
    tangent = mix(pointAt(3 * hitSegment + 1).xyz, pointAt(3 * hitEnd + 1).xyz, hitT);
    float from = pointAt(3 * hitSegment).w;
    float to = pointAt(3 * hitEnd).w;
    arc = mix(from, to, hitT);
    vec3 axis = end.xyz - start.xyz;
    arcGradient = (to - from) * axis / max(dot(axis, axis), 1e-12);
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
${s?X+he:`${he}  int k = vSegment;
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
  int mEnd = k;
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
  int hitEnd = -1;
  float hitT = 0.0;
${s?`  bool usedChord = false;
`:``}  // P128(issue #232): 画面の d − r の最小と capsule の交点を、窓の 1 回のループで求める(texel は区間ごとに 1 度だけ読む)。
  // P139: 区間の終わりの texel は次の区間への入力に渡す。弦でも窓の最後まで同じ順に進む。
  vec4 aNext = ${s?`groupScreen(lo)`:`winAt(3 * lo)`};
  vec4 paNext = winAt(3 * lo + 2);
  for (int j = lo, end = lo; j <= hi; j = max(j + 1, end)) {
    vec4 a = aNext;
    vec4 pa = paNext;
    end = ${s?`windowEnd(j, hi, a)`:`lastPoint(a) ? j : j + 1`};
${s?`    usedChord = usedChord || end > j + 1;
`:``}
    bool jLast = end == j;
    vec4 b = jLast ? a : ${s?`groupScreen(end)`:`winAt(3 * end)`};
    vec4 pb = jLast ? pa : winAt(3 * end + 2);
    aNext = b;
    paNext = pb;
    float tq;
    float r;
    vec2 o;
    float d = screenDistance(a, b, q, tq, r, o);
    sMin = min(sMin, d / max(r, 1e-6));
    if (d - r < best) {
      best = d - r;
      m = j;
      mEnd = end;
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
      if (e == 1 && (jLast || end <= hi)) break;
      float al = sphereAlong(origin, ray, e == 0 ? pa : pb);
      if (al > hitAlong) {
        hitAlong = al;
        hitPoint = e == 0 ? j : end;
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
      hitEnd = end;
      hitT = tj;
    }
  }
${s?`  if (usedChord && best >= 0.5 - 2.0 * ${q}) {
    refineSilhouette(q, lo, hi, m, mEnd, tm, dm, rm, off);
  }
`:``}  // 被覆(画素から m への最近点の向きで、台形の分布の面積。D2)。
  vec2 dir = dm > 1e-6 ? abs(off / dm) : vec2(1.0, 0.0);
  float coverage = pixelBelow(rm - dm, max(dir.x, dir.y), min(dir.x, dir.y));
  if (coverage <= 0.0) discard;
  int endPoint = (tm <= 0.0 || m == mEnd) ? m : tm >= 1.0 ? mEnd : -1;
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
  int needleI;
  int needleJ;
  if (hitPoint >= 0) {
    needleI = hitPoint;
    needleJ = hitPoint;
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
    vec4 a1 = winAt(3 * hitEnd + 2);
    rw = mix(a0.w, a1.w, hitT);
    entry = origin + hitAlong * ray;
    axisPoint = mix(a0.xyz, a1.xyz, hitT);
${s?`    bool remap = hitEnd > hitSegment + 1;
    originalCoordinate(hitSegment, hitEnd, a0.xyz, a1.xyz, hitT);
    if (remap) {
      a0 = winAt(3 * hitSegment + 2);
      a1 = winAt(3 * hitEnd + 2);
    }
`:``}    needleI = hitSegment;
    needleJ = hitEnd;
    T = mix(pointAt(3 * hitSegment + 1).xyz, pointAt(3 * hitEnd + 1).xyz, hitT);
    float from = pointAt(3 * hitSegment).w;
    float to = pointAt(3 * hitEnd).w;
    arc = mix(from, to, hitT);
    vec3 axis = a1.xyz - a0.xyz;
    arcGradient = (to - from) * axis / max(dot(axis, axis), 1e-12);
  } else if (endPoint >= 0) {
    needleI = endPoint;
    needleJ = endPoint;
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
    vec4 a1 = winAt(3 * mEnd + 2);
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
${s?`    originalCoordinate(m, mEnd, a0.xyz, a1.xyz, tm);
`:``}    needleI = m;
    needleJ = mEnd;
    T = mix(pointAt(3 * m + 1).xyz, pointAt(3 * mEnd + 1).xyz, tm);
    arc = mix(pointAt(3 * m).w, pointAt(3 * mEnd).w, tm);
  }
  // 標準の縁の帯と同じ布の遮蔽。画面の capsule が届いても、実交点がなく
  // 最接近点が布の下なら、画素幅を写すための仮の点から管の外形を作らない。
  if (belowCloth) discard;
  int line = ${s?`vGroup.z`:`int(pointAt(3 * needleI + 1).w + 0.5) >> 1`};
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
}`,ye=.71,be=new Float64Array,xe=new Float64Array,Q=new Float64Array;function Se(e,t,n,r,i,a){if(r<=0)return;let o=n[r];Q.length<o&&(be=new Float64Array(o),xe=new Float64Array(o),Q=new Float64Array(o));let s=ye+i;for(let i=0;i<r;i+=1){let r=n[i],o=n[i+1];for(let n=r;n<o;n+=1){let r=n+1<o?n+1:n,i=e[2*n],c=e[2*n+1],l=e[2*r],u=e[2*r+1],d=l-i,f=u-c,p=t[n],m=t[r];be[n]=.5*(i+l),xe[n]=.5*(c+u),Q[n]=.5*Math.sqrt(d*d+f*f)+(p>m?p:m)+s,a[2*n]=n,a[2*n+1]=n}for(let e=r;e<o;e+=1){let t=be[e],n=xe[e],r=Q[e],i=a[2*e+1];for(let s=e+1;s<o;s+=1){let o=be[s]-t,c=xe[s]-n,l=r+Q[s];o*o+c*c<=l*l&&(i=s,e<a[2*s]&&(a[2*s]=e))}a[2*e+1]=i}}}function Ce(e,t,n,r){for(let i=0;i<t;i+=1){let t=e[i],a=e[i+1];for(let e=t;e<a;e+=1)r[e]=n?t+a-1-e:e}}var we=new Float32Array([1,1,1,1]),Te=new Float32Array([-1,-1,-1,-1]);function $(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function Ee(e,t){let{gl:n,createProgram:r,lazySet:l,wantedWaiter:u,passBegin:d,passEnd:f}=e,[p,m,h]=e.unit.texture,{width:g,mask:_,shift:v,perLine:y}=e.texels,{shader:b,caustics:x}=t,S=!e.segmentExact,C=t=>ve(_,v,y,e.needleGateGlsl,e.plyMaxTilt,t,b,S),w=C(``),T=me(_,v,b,S),E=ae(b.composeSelector,b.composeDeclaration),D=s.hairPrecompute[2],O=a(n,D),k=!1,A=e=>{let t=t=>n.getUniformLocation(e,t);return{line:e,u:{texWidth:t(`uTexWidth`),viewport:t(`uViewport`),invViewProj:t(`uInvViewProj`),eye:t(`uEye`),light:t(`uLight`),color:t(`uColor`),ply:t(`uPly`),plyNormal:t(`uPlyNormal`),glass:t(`uGlass`),glassB:t(`uGlassB`),glassC:t(`uGlassC`)}}},j=e=>{let r=t=>n.getUniformLocation(e.line,t);n.useProgram(e.line),n.uniform1i(r(b.windowSampler),o.transmitWindow),n.uniform1i(r(`uPoints`),o.points),n.uniform1i(r(`uLines`),o.lines),S&&n.uniform1i(r(`uGroupScreen`),D),e.bindOptics=t.uniforms?.(r),e.bindSurround=t.glassSurround?.(r)},M,N=e.framebufferCheck(),P=u(N),ee=()=>{k=!0},F=(e,t,r)=>{if(e.width===t&&e.height===r)return N.status();e.absorb&&n.deleteTexture(e.absorb),e.reflect&&n.deleteTexture(e.reflect),e.depth&&n.deleteRenderbuffer(e.depth),n.bindFramebuffer(n.FRAMEBUFFER,e.framebuffer),n.activeTexture(m);let i=[n.createTexture(),n.createTexture()],a=[n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1];i.forEach((e,i)=>{n.bindTexture(n.TEXTURE_2D,e),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA16F,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.framebufferTexture2D(n.FRAMEBUFFER,a[i],n.TEXTURE_2D,e,0)}),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0);let o=n.createRenderbuffer();n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_COMPONENT24,t,r),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,o),n.bindRenderbuffer(n.RENDERBUFFER,null);let s=N.made(e.framebuffer);return n.bindFramebuffer(n.FRAMEBUFFER,null),e.absorb=i[0],e.reflect=i[1],e.depth=o,e.width=t,e.height=r,s},I=[[w,T],[E,ie]];S&&I.push([pe(_,v,y,b),ie]);let L=l(I,e=>({programs:e,shaders:[]}),()=>{let e=[],t=[];try{for(let[n,i]of I)t.push(r(n,e,i))}catch{for(let t of e)n.deleteShader(t);for(let e of t)n.deleteProgram(e);return null}return{programs:t,shaders:e}}),R,z=e=>{let t=n.createFramebuffer(),r=n.createTexture();if(!t||!r)return t&&n.deleteFramebuffer(t),r&&n.deleteTexture(r),!1;let i=t=>n.getUniformLocation(e,t);return n.useProgram(e),n.uniform1i(i(b.windowSampler),o.transmitWindow),n.uniform1i(i(`uLines`),o.lines),R={program:e,framebuffer:t,texture:r,pointCount:i(`uPointCount`),viewport:i(`uViewport`),invViewProj:i(`uInvViewProj`),eye:i(`uEye`),rows:1},n.activeTexture(O),n.bindTexture(n.TEXTURE_2D,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32I,g,1,0,n.RGBA_INTEGER,n.INT,null),n.bindFramebuffer(n.FRAMEBUFFER,t),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),!0},B=(e=n.drawingBufferWidth,t=n.drawingBufferHeight)=>{if(k)return;if(!M){let e=L.poll();if(e===void 0)return;if(!e)return ee();let{programs:t,shaders:r}=e,i=n.getExtension(`EXT_color_buffer_float`),a=n.getExtension(`EXT_color_buffer_half_float`),s=i||a?n.createFramebuffer():null,[c,l,u]=t;if(!s||u&&!z(u)){s&&n.deleteFramebuffer(s);for(let e of r)n.deleteShader(e);for(let e of t)n.deleteProgram(e);return ee()}M={...A(c),compose:l,framebuffer:s,absorb:null,reflect:null,depth:null,width:-1,height:-1,which:n.getUniformLocation(l,b.composeSelector)},j(M),n.useProgram(l),n.uniform1i(n.getUniformLocation(l,`uAbsorb`),o.transmitAbsorb),n.uniform1i(n.getUniformLocation(l,`uReflect`),o.transmitReflect),n.useProgram(null)}let r=F(M,e,t);if(r===void 0)return;if(r)return M;let i=M;return i.absorb&&n.deleteTexture(i.absorb),i.reflect&&n.deleteTexture(i.reflect),i.depth&&n.deleteRenderbuffer(i.depth),n.deleteFramebuffer(i.framebuffer),n.deleteProgram(i.line),n.deleteProgram(i.compose),R&&=(n.deleteProgram(R.program),n.deleteFramebuffer(R.framebuffer),n.deleteTexture(R.texture),void 0),M=void 0,ee()},te=[null,null,null],V=[0,0,0],H=2,U=new Float32Array,W=new Float64Array,G=new Float64Array,K=new Int32Array,ne=new Int32Array,re=new Float32Array(16),q=new Float64Array(16),ce=[{gpu:void 0,failed:!1},{gpu:void 0,failed:!1}],le=(t=!1)=>{if(!x)return null;let n=J();if(!n.set){let t=x.fragment(e.causticExact),i=x.vertex(e.vertexShader);n.set=l([[t,i]],e=>e[0],()=>{try{return r(t,void 0,i)}catch{return null}})}return t?n.set.warm():n.set.poll()},J=()=>ce[+!!e.causticExact],ue=()=>{let t=J();if(t.gpu||t.failed)return t.gpu;let r=le();if(r===void 0)return;if(r===null){t.failed=!0;return}let i=e=>n.getUniformLocation(r,e),a={...e.passOf(r),c:{phase:i(`uCausticPhase`),light:i(`uCausticLight`),optics:i(`uCausticOptics`),color:i(`uCausticColor`),samples:i(`uCausticSamples`),kappa:i(`uCausticKappa`),cloth:i(`uCausticCloth`),bend:i(`uCausticBend`),dispersion:i(`uCausticDispersion`),opacity:i(`uCausticOpacity`)}};return n.useProgram(r),n.uniform1i(i(`uCausticDark`),o.transmitAbsorb),n.uniform1i(i(`uCausticBright`),o.transmitReflect),n.useProgram(null),t.gpu=a,a},de=(r,i)=>{let{items:a,style:o,camera:s,thread:l,values:u,center:_}=i;d(`glass-target`);let v=a.start[a.count],y=n.drawingBufferWidth,b=n.drawingBufferHeight;G.length<v&&(G=new Float64Array(v),K=new Int32Array(v*2),ne=new Int32Array(v));let x=e.edgeScreen,S=e.edgeReach;for(let t=0;t<v;t+=1)G[t]=S[t]-e.edgeFringe;Se(x,G,a.start,a.count,oe,K),Ce(a.start,a.count,e.reverseSegments,ne);let C=Math.max(1,Math.ceil(v*3/g));U.length<g*C*4&&(U=new Float32Array(g*C*4));let w=U,T=1/0,E=1/0,D=-1/0,k=-1/0;for(let e=0;e<a.count;e+=1){let t=a.start[e],n=a.start[e+1];for(let r=t;r<n;r+=1){let t=r===n-1,i=t?r:r+1,a=r*3*4;w[a]=x[r*2],w[a+1]=x[r*2+1],w[a+2]=G[r],w[a+3]=2*e+ +!!t,w[a+4]=K[r*2],w[a+5]=K[r*2+1],w[a+6]=ne[r],w[a+7]=0,w[a+8]=W[r*4],w[a+9]=W[r*4+1],w[a+10]=W[r*4+2],w[a+11]=W[r*4+3];let o=(Math.max(G[r],G[i])+se)*Math.SQRT2;for(let e of[r,i]){let t=x[e*2],n=x[e*2+1];t-o<T&&(T=t-o),t+o>D&&(D=t+o),n-o<E&&(E=n-o),n+o>k&&(k=n+o)}}}let A=Math.max(0,Math.floor(T)),j=Math.max(0,Math.floor(E)),M=Math.min(y,Math.ceil(D)),N=Math.min(b,Math.ceil(k));H=(H+1)%3,n.activeTexture(p);let P=te[H];if(P?n.bindTexture(n.TEXTURE_2D,P):(P=n.createTexture(),te[H]=P,n.bindTexture(n.TEXTURE_2D,P),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)),C>V[H]&&(n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,g,C,0,n.RGBA,n.FLOAT,null),V[H]=C),n.texSubImage2D(n.TEXTURE_2D,0,0,0,g,C,n.RGBA,n.FLOAT,w),n.activeTexture(n.TEXTURE0),M>A&&N>j){for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=s.proj[r*4+t]*s.view[e*4+r];q[e*4+t]=n}c(q,re);let d=s.view,f=s.fov>0?_.x+d[2]*s.eye:d[2],m=s.fov>0?_.y+d[6]*s.eye:d[6],h=s.fov>0?d[10]*s.eye:d[10],x=+(s.fov>0);if(n.colorMask(!0,!0,!0,!0),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.scissor(A,j,M-A,N-j),R){let t=Math.ceil(v/g);n.activeTexture(O),n.bindTexture(n.TEXTURE_2D,R.texture),t>R.rows&&(n.texImage2D(n.TEXTURE_2D,0,n.RGBA32I,g,t,0,n.RGBA_INTEGER,n.INT,null),R.rows=t),n.bindFramebuffer(n.FRAMEBUFFER,R.framebuffer),n.disable(n.SCISSOR_TEST),n.disable(n.DEPTH_TEST),n.disable(n.BLEND),n.viewport(0,0,g,t),n.useProgram(R.program),n.uniform1i(R.pointCount,v),n.uniform2f(R.viewport,y,b),n.uniformMatrix4fv(R.invViewProj,!1,re),n.uniform4f(R.eye,f,m,h,x),e.skipping()||n.drawArrays(n.TRIANGLES,0,3),n.activeTexture(n.TEXTURE0)}if(n.bindFramebuffer(n.FRAMEBUFFER,r.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.viewport(0,0,y,b),n.enable(n.SCISSOR_TEST),n.depthMask(!0),n.clearColor(0,0,0,0),n.clearDepth(1),e.skipping()||n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.useProgram(r.line),n.uniform1i(r.u.texWidth,g),n.uniform2f(r.u.viewport,y,b),n.uniformMatrix4fv(r.u.invViewProj,!1,re),n.uniform4f(r.u.eye,f,m,h,x),r.bindOptics)n.uniform4f(r.u.glassB,0,0,a.count,0),r.bindOptics(i);else{let t=o.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},i=o.light?.elevation??Math.PI/4,s=o.material,c=o.plyNormal;n.uniform3f(r.u.light,t.x*Math.cos(i),t.y*Math.cos(i),Math.sin(i)),n.uniform3f(r.u.color,l[0],l[1],l[2]),n.uniform4f(r.u.ply,u.ply,u.plyPitch,u.plyContrast,u.plySlope),n.uniform4f(r.u.plyNormal,c?$(c.gain,0):0,c?e.plyProfileCode(c.profile):0,c?$(c.notch,0):0,+!!c),n.uniform4f(r.u.glass,$(s?.tint,0),$(s?.edge,1),$(s?.mirror,0),$(s?.gloss,0));let d=s?.dispersionMode===`shift`;n.uniform4f(r.u.glassB,$(s?.sharpness,1),$(s?.eta,1),a.count,d?$(s?.secondShift,0):0),n.uniform4f(r.u.glassC,$(s?.dispersion,0),$(s?.secondGloss,0),$(s?.secondWidth,0),+!!d)}n.activeTexture(p),n.bindTexture(n.TEXTURE_2D,P),r.bindSurround?.(i),n.activeTexture(n.TEXTURE0),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),n.enable(n.DEPTH_TEST),n.depthFunc(n.NOTEQUAL),n.depthMask(!0),e.skipping()||n.drawArrays(n.TRIANGLES,0,6*v),t.afterLine?.()}f(`glass-target`),d(`glass-compose`),M>A&&N>j&&(n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.DEPTH_TEST),n.useProgram(r.compose),n.activeTexture(m),n.bindTexture(n.TEXTURE_2D,r.absorb),n.activeTexture(h),n.bindTexture(n.TEXTURE_2D,r.reflect),n.uniform1i(r.which,0),n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.ONE),e.skipping()||n.drawArrays(n.TRIANGLES,0,3),n.uniform1i(r.which,1),n.blendFuncSeparate(n.ONE,n.ONE,n.ZERO,n.ONE),e.skipping()||n.drawArrays(n.TRIANGLES,0,3)),n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.SCISSOR_TEST),n.viewport(0,0,y,b),R&&(n.activeTexture(O),n.bindTexture(n.TEXTURE_2D,null));for(let e of[h,m,p])n.activeTexture(e),n.bindTexture(n.TEXTURE_2D,null);n.activeTexture(n.TEXTURE0),n.colorMask(!0,!0,!0,!0),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.disable(n.CULL_FACE),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.depthMask(!0),n.depthFunc(n.LESS),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.bindVertexArray(null),f(`glass-compose`)},fe=(t,r,i)=>{let{style:a,light:o,clothColor:s,thread:c,dir:l,elevation:u}=i;d(`caustic-min`);let p=a.material,g=e.useWithUniforms(t);n.uniform1i(g.mode,e.shadowMode),n.uniform3f(t.c.light,l.x*Math.cos(u),l.y*Math.cos(u),Math.sin(u)),n.uniform4f(t.c.optics,$(p?.eta,1),$(p?.tint,0),$(p?.causticGain,1),+!!e.causticZero),n.uniform3f(t.c.color,c[0],c[1],c[2]);let _=$(p?.causticSamples,x.samples);n.uniform1i(t.c.samples,Math.min(2147483647,Math.max(1,Math.round(_)))),n.uniform2f(t.c.kappa,o.kappa,o.kappaDark),n.uniform4f(t.c.cloth,s[0],s[1],s[2],s[3]),n.uniform1f(t.c.opacity,1),n.uniform1f(t.c.bend,$(p?.causticBend,1)),n.uniform1f(t.c.dispersion,$(p?.dispersion,0)),n.bindFramebuffer(n.FRAMEBUFFER,r.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),e.skipping()||(n.clearBufferfv(n.COLOR,0,we),n.clearBufferfv(n.COLOR,1,Te)),n.activeTexture(m),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(h),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),n.disable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendEquation(n.MIN),n.uniform1i(t.c.phase,x.phaseMin),e.skipping()||e.drawStrips(),n.blendEquation(n.FUNC_ADD),f(`caustic-min`),d(`caustic-compose`),n.bindFramebuffer(n.FRAMEBUFFER,null),n.disable(n.BLEND),n.activeTexture(m),n.bindTexture(n.TEXTURE_2D,r.absorb),n.activeTexture(h),n.bindTexture(n.TEXTURE_2D,r.reflect),n.uniform1i(t.c.phase,x.phaseCompose),e.skipping()||e.drawStrips(),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(m),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0),n.enable(n.BLEND),n.enable(n.DEPTH_TEST),f(`caustic-compose`)},Y,he=(t=!1)=>{if(!Y){let t=C(e.sewArcGlsl),i=([e])=>{let t=A(e);return j(t),n.useProgram(null),t};Y=l([[t,T]],i,()=>{try{return i([r(t,void 0,T)])}catch{return null}})}return t?Y.warm():Y.poll()},ge,X,Z,_e=e=>(W.length<e*4&&(W=new Float64Array(e*4)),W),ye=()=>{let t=Z,n=X;return!t||!n?!1:(fe(t,n,ge),e.drawHairShadowAfterCompose(be),!0)},be=()=>{n.useProgram(Z.program),n.bindVertexArray(e.vao),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.blendEquation(n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),n.colorMask(!0,!0,!0,!0),n.enable(n.BLEND),n.enable(n.DEPTH_TEST)},xe=(t,r)=>{let i=Z,a=X,o=e.colorChannels(ge.style.print.color);return n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight),n.disable(n.DEPTH_TEST),n.activeTexture(m),n.bindTexture(n.TEXTURE_2D,a.absorb),n.activeTexture(h),n.bindTexture(n.TEXTURE_2D,a.reflect),n.activeTexture(n.TEXTURE0),n.useProgram(i.program),n.bindVertexArray(e.vao),n.uniform1i(i.c.phase,x.phaseCompose),n.uniform4f(i.c.cloth,o[0],o[1],o[2],o[3]),n.uniform1f(i.c.opacity,t),n.enable(n.STENCIL_TEST),t<1?(n.stencilMask(2),n.stencilFunc(n.EQUAL,3,1),n.stencilOp(n.KEEP,n.KEEP,n.REPLACE),n.colorMask(!1,!1,!1,!1),n.disable(n.BLEND),e.skipping()||e.drawStrips(),n.colorMask(!0,!0,!0,!0),n.useProgram(r.program),n.bindVertexArray(r.vao),n.stencilMask(0),n.stencilFunc(n.EQUAL,1,3),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.uniform1i(r.cover,1),n.uniform4f(r.color,o[0],o[1],o[2],t),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),e.skipping()||n.drawArrays(n.TRIANGLES,0,3),n.useProgram(i.program),n.bindVertexArray(e.vao),n.stencilMask(2),n.stencilFunc(n.NOTEQUAL,0,2),n.stencilOp(n.KEEP,n.KEEP,n.ZERO),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE),e.drawReverseStrip()):(n.stencilMask(0),n.stencilFunc(n.NOTEQUAL,0,1),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.enable(n.BLEND),n.blendFuncSeparate(n.ONE,n.ZERO,n.ZERO,n.ONE),e.skipping()||e.drawStrips()),n.stencilMask(0),n.stencilFunc(n.NOTEQUAL,0,1),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.bindVertexArray(r.vao),n.useProgram(r.program),!0},Q={axis:_e,keepAlpha:!1,noShadowSplit:!0,transmit:void 0,shadow:ye,print:void 0,body:()=>{let t=ge,n=X,r=t.hairFrame;r&&e.drawHairAtTubeDepth(r,!0),de(n,t),r&&e.drawHairAtTubeDepth(r,!1)}},Ee={sewProgramsReady:e=>k||he(e)!==void 0,ready:e=>{let t=!0,n=L.poll();return n===void 0?t=!1:n&&(P.want(),B()===void 0&&!k&&(t=!1),x&&i(e).kappa>0&&le()===void 0&&(t=!1)),t},warm:()=>{if(!x)return[];let t=!1,n;return[()=>{let e=L.warm();if(e===void 0)return!1;if(e===null||k)return t=!0,!0;if(N.pending()&&!N.settle())return!1;let r=B(1,1);return r===void 0&&!k?!1:(t=!0,n=r,!0)},e.lastStep(()=>t?!n||k?!0:!e.inputActive()&&(De(n.line,n,null),n=void 0,!0):!1),e.lastStep(()=>{let n=le(!0);return n===void 0?!1:n===null?!0:t?!M||k||J().gpu?!0:!e.inputActive()&&(De(n,M,e.vao,!0),!0):!1})]},begin:e=>{if(ge=e,X=B(),X&&e.items.arcOrigin!==void 0){let e=he();e&&(X={...X,...e})}if(Z=x&&X&&e.light.kappa>0?ue():void 0,X)return t.prepare?.(e)===!1?ee():(Q.keepAlpha=Z!==void 0,Q.transmit=t.transmit?.(e.style),Q.print=Z&&e.style.print?xe:void 0,Q)},failed:()=>k||J().failed},De=(e,t,r,i=!1)=>{if(!n.isContextLost?.()){n.bindFramebuffer(n.FRAMEBUFFER,t.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.viewport(0,0,1,1);for(let e of[p,m,h])n.activeTexture(e),n.bindTexture(n.TEXTURE_2D,null);if(n.activeTexture(n.TEXTURE0),n.useProgram(e),R&&!i&&(n.activeTexture(O),n.bindTexture(n.TEXTURE_2D,R.texture),n.activeTexture(n.TEXTURE0)),i)for(let t of[`uPoints`,`uShadowPoints`,`uLines`,`uOrderTex`,`uCausticDark`,`uCausticBright`])n.uniform1i(n.getUniformLocation(e,t),o.transmitAbsorb);n.bindVertexArray(r),n.drawArrays(n.TRIANGLES,0,3),R&&!i&&(n.activeTexture(O),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0)),n.flush(),n.bindVertexArray(null),n.useProgram(null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,n.drawingBufferWidth,n.drawingBufferHeight)}};return Ee}export{W as a,H as c,N as d,A as f,ne as i,j as l,re as n,G as o,v as p,K as r,P as s,Ee as t,D as u};