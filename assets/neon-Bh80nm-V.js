import{D as e,O as t,a as n,d as r,i,o as a,p as o,wt as s}from"./dependencies-xfix4O2a.js";var c=(e,t,n)=>Math.min(n,Math.max(t,e));function l(e){let t=1,n=e;for(;n<30;)t*=(n+.5)/n,n+=1;let r=1/n,i=1+r*(-1/8+r*(1/128+r*(5/1024+-21/32768*r)));return t/(Math.sqrt(n)*i)}function u(e){return e===0?1:Math.min(1,Math.sqrt(Math.PI)/2*l(e/2+1))}function d(e,t){let n=Math.max(Number.isFinite(e)?e:0,0),r=c(Number.isFinite(t)?t:0,0,1);return 1-r+r*u(n)}function f(e){let t=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,n=[t(e.intensity,0),t(e.core,0),t(e.coreMix,0),t(e.white,0)];return{neon:n,mean:d(n[1],n[2])}}var p=`uniform vec4 uNeon;

// P345: 丸の断面の profile = 1 − m′ + m′·c^p′(p′ = 0 では 1)。src/render/neon.ts の roundProfile と同じ式。
float neonProfile(float c) {
  float p = max(uNeon.y, 0.0);
  float m = clamp(uNeon.z, 0.0, 1.0);
  float cp = p > 0.0 ? pow(max(c, 1e-30), p) : 1.0;
  return 1.0 - m + m * cp;
}

// P345: 放射 E = I′·色·profile·撚り、溢れを白へ寄せて clamp。src/render/neon.ts の emit と同じ式。
vec3 neonEmit(vec3 color, float profile, float ply) {
  vec3 base = max(uNeon.x, 0.0) * color * profile * ply;
  float over = max(uNeon.w, 0.0) * max(0.0, max(base.r, max(base.g, base.b)) - 1.0);
  return clamp(base + vec3(over), 0.0, 1.0);
}
`,m=e=>Number.isFinite(e)&&e>0?e:1;function h(e,t,n,r){if(!(Number.isFinite(e)&&e>0))return 1;let i=Number.isFinite(r)?Math.max(r,1):1,a=e*m(t)*m(n)/(1*i),o=Math.ceil(Math.log2(a));return Number.isFinite(o)?Math.max(1,o):1}function g(e){return e===`screen`||e===`tint`?e:`add`}var _=`#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,v=`#version 300 es
precision highp float;
uniform sampler2D uSrc;
uniform vec2 uTexel;
uniform vec2 uOutSize;
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uOutSize;
  vec2 h = uTexel;
  vec4 s = texture(uSrc, uv) * 4.0;
  s += texture(uSrc, uv + vec2(-h.x, -h.y));
  s += texture(uSrc, uv + vec2(h.x, -h.y));
  s += texture(uSrc, uv + vec2(-h.x, h.y));
  s += texture(uSrc, uv + vec2(h.x, h.y));
  outColor = s / 8.0;
}`,y=`#version 300 es
precision highp float;
uniform sampler2D uSrc;
uniform sampler2D uAdd;
uniform vec2 uTexel;
uniform vec2 uOutSize;
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uOutSize;
  vec2 h = uTexel;
  vec4 s = texture(uSrc, uv + vec2(-2.0 * h.x, 0.0));
  s += texture(uSrc, uv + vec2(-h.x, h.y)) * 2.0;
  s += texture(uSrc, uv + vec2(0.0, 2.0 * h.y));
  s += texture(uSrc, uv + vec2(h.x, h.y)) * 2.0;
  s += texture(uSrc, uv + vec2(2.0 * h.x, 0.0));
  s += texture(uSrc, uv + vec2(h.x, -h.y)) * 2.0;
  s += texture(uSrc, uv + vec2(0.0, -2.0 * h.y));
  s += texture(uSrc, uv + vec2(-h.x, -h.y)) * 2.0;
  outColor = s / 12.0 + texture(uAdd, uv);
}`,b=`#version 300 es
precision highp float;
uniform sampler2D uBloom;
uniform sampler2D uWide;
uniform sampler2D uMask;
uniform vec2 uSize;
uniform vec3 uCloth;
uniform float uGain;
uniform float uIllum;
uniform int uTint;
out vec4 outColor;
vec3 finite3(vec3 v) {
  return clamp(v, vec3(0.0), vec3(65504.0));
}
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  vec3 halo = finite3(texture(uBloom, uv).rgb * uGain);
  if (uTint == 1) {
    float mx = max(halo.r, max(halo.g, halo.b));
    float m = min(1.0, mx);
    vec3 l = mx > 1e-6 ? halo / mx : vec3(0.0);
    outColor = vec4(l * m, m);
    return;
  }
  float onThread = clamp(texture(uMask, uv).a, 0.0, 1.0);
  vec3 illum = finite3(uCloth * texture(uWide, uv).rgb * uIllum * (1.0 - onThread));
  vec3 s = halo + illum;
  outColor = vec4(s, max(s.r, max(s.g, s.b)));
}`,x=(e,t)=>Number.isFinite(e)?e:t;function S(e){let{gl:t,lazySet:n,wantedWaiter:r,passBegin:i,passEnd:a}=e,[o,s,c]=e.unit.index,[l,u,d]=e.unit.texture,f,p=!1,m=e.framebufferCheck(),S=r(m),C=[v,y,b],w=n(C.map(e=>[e,_]),e=>e,()=>{let n=[],r=[];try{for(let t of C)r.push(e.createProgram(t,n,_));return r}catch{for(let e of n)t.deleteShader(e);for(let e of r)t.deleteProgram(e);return null}}),T=e=>{let t=e.glow;if(!t||e.material?.name!==`neon`)return;let n=Math.max(0,x(t.strength,0)),r=Math.max(0,x(t.illum,0));return n>0||r>0&&g(t.blend)!==`tint`?t:void 0},E=()=>{if(f||p)return f;let e=w.poll();if(e===void 0)return;if(e===null){p=!0;return}let[n,r,i]=e,a=(e,n)=>t.getUniformLocation(e,n);return f={down:n,up:r,compose:i,vao:t.createVertexArray(),float:t.getExtension(`EXT_color_buffer_float`)!==null,d:{src:a(n,`uSrc`),texel:a(n,`uTexel`),outSize:a(n,`uOutSize`)},u:{src:a(r,`uSrc`),add:a(r,`uAdd`),texel:a(r,`uTexel`),outSize:a(r,`uOutSize`)},c:{bloom:a(i,`uBloom`),wide:a(i,`uWide`),mask:a(i,`uMask`),size:a(i,`uSize`),cloth:a(i,`uCloth`),gain:a(i,`uGain`),illum:a(i,`uIllum`),tint:a(i,`uTint`)},downs:[],ups:[]},t.useProgram(n),t.uniform1i(f.d.src,o),t.useProgram(r),t.uniform1i(f.u.src,o),t.uniform1i(f.u.add,s),t.useProgram(i),t.uniform1i(f.c.bloom,o),t.uniform1i(f.c.wide,s),t.uniform1i(f.c.mask,c),f},D=(e,n,r)=>{let i=t.createTexture();t.activeTexture(l),t.bindTexture(t.TEXTURE_2D,i),t.texStorage2D(t.TEXTURE_2D,1,e.float?t.RGBA16F:t.RGBA8,n,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0);let a=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,a),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0),{texture:i,framebuffer:a,width:n,height:r}},O=e=>{t.deleteTexture(e.texture),t.deleteFramebuffer(e.framebuffer)},k=(e,n,r,i)=>{let a=e.emit;if(a&&a.width===n&&a.height===r&&e.downs.length===i)return m.status();a&&(O(a),t.deleteRenderbuffer(a.depth)),e.downs.forEach(O),e.ups.forEach(O);let o=D(e,n,r),s=t.createRenderbuffer();t.bindRenderbuffer(t.RENDERBUFFER,s),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,n,r),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,s),t.bindRenderbuffer(t.RENDERBUFFER,null);let c=o.framebuffer?m.made(o.framebuffer):!1;e.emit={...o,depth:s},e.downs=[],e.ups=[];let l=n,u=r;for(let t=0;t<i;t+=1)l=Math.max(1,l>>1),u=Math.max(1,u>>1),e.downs.push(D(e,l,u)),t<i-1&&e.ups.push(D(e,l,u));return t.bindFramebuffer(t.FRAMEBUFFER,null),c},A=e=>{let t=E();return!t||(e&&S.want(),m.pending()?!1:m.status()!==void 0||k(t,1,1,1)!==void 0)},j,M=(n,r,i,a,o)=>{let s=j,{mainPass:c,u:l,pixelScale:u,widen:d,minRadius:f}=s,p=c.glowEmit??null;t.bindVertexArray(e.vao),t.enable(t.DEPTH_TEST),t.depthFunc(t.LESS),t.useProgram(s.clothPass.program),t.colorMask(!1,!1,!1,!1),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.colorMask(!0,!0,!0,!0),t.useProgram(c.program),t.uniform2f(l.viewport,r,i),t.uniform1f(l.pixelScale,u*n),t.uniform1f(l.widen,d*n),t.uniform1f(l.minRadius,f*n),t.uniform1i(p,1),t.enable(t.SAMPLE_ALPHA_TO_COVERAGE),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.uniform1i(l.mode,e.tubeMode),t.drawElements(t.TRIANGLES,s.tubeCount,t.UNSIGNED_INT,0),t.disable(t.CULL_FACE),s.capCount>0&&(t.uniform1i(l.mode,e.capMode),t.drawElements(t.TRIANGLES,s.capCount,t.UNSIGNED_INT,s.tubeCount*s.indexBytes)),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.disable(t.DEPTH_TEST),t.uniform2f(l.viewport,a,o),t.uniform1f(l.pixelScale,u),t.uniform1f(l.widen,d),t.uniform1f(l.minRadius,f),t.uniform1i(p,0)},N=(n,r,o,s,c)=>{let f=E();if(f){if(i(`glow`),!e.skipping()){let e=t.drawingBufferWidth,i=t.drawingBufferHeight,a=Number.isFinite(n.scale)?Math.max(1,n.scale):1,p=Math.max(1,Math.round(e/a)),m=Math.max(1,Math.round(i/a)),_=Math.min(h(n.radius,r,o,a),Math.max(1,Math.floor(Math.log2(Math.max(p,m))))),v=k(f,p,m,_)?f.emit:void 0;if(v){let r=Math.max(0,x(n.strength,0)),a=Math.max(0,x(n.illum,0)),o=g(n.blend);t.bindFramebuffer(t.FRAMEBUFFER,v.framebuffer),t.viewport(0,0,p,m),t.disable(t.SCISSOR_TEST),t.disable(t.BLEND),t.colorMask(!0,!0,!0,!0),t.depthMask(!0),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT);let h=p/e;c?(t.enable(t.DEPTH_TEST),t.depthFunc(t.LESS),c(h),t.disable(t.DEPTH_TEST)):M(h,p,m,e,i),t.bindVertexArray(f.vao),t.useProgram(f.down),t.activeTexture(l);let _=v;for(let e of f.downs)t.bindFramebuffer(t.FRAMEBUFFER,e.framebuffer),t.viewport(0,0,e.width,e.height),t.bindTexture(t.TEXTURE_2D,_.texture),t.uniform2f(f.d.texel,1/_.width,1/_.height),t.uniform2f(f.d.outSize,e.width,e.height),t.drawArrays(t.TRIANGLES,0,3),_=e;let y=f.downs.length;y>=2&&t.useProgram(f.up);for(let e=y-2;e>=0;--e){let n=e===y-2?f.downs[y-1]:f.ups[e+1],r=f.ups[e];t.bindFramebuffer(t.FRAMEBUFFER,r.framebuffer),t.viewport(0,0,r.width,r.height),t.activeTexture(l),t.bindTexture(t.TEXTURE_2D,n.texture),t.activeTexture(u),t.bindTexture(t.TEXTURE_2D,f.downs[e].texture),t.uniform2f(f.u.texel,1/n.width,1/n.height),t.uniform2f(f.u.outSize,r.width,r.height),t.drawArrays(t.TRIANGLES,0,3)}let b=y>=2?f.ups[0]:f.downs[0],S=Math.min(y-1,Math.max(0,y-3)),C=S<y-1?f.ups[S]:f.downs[S];t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,e,i),t.useProgram(f.compose),t.activeTexture(l),t.bindTexture(t.TEXTURE_2D,b.texture),t.activeTexture(u),t.bindTexture(t.TEXTURE_2D,C.texture),t.activeTexture(d),t.bindTexture(t.TEXTURE_2D,v.texture),t.uniform2f(f.c.size,e,i),t.uniform3f(f.c.cloth,s[0],s[1],s[2]),t.uniform1f(f.c.gain,r/y),t.uniform1f(f.c.illum,a/(y-S)),t.uniform1i(f.c.tint,+(o===`tint`)),t.enable(t.BLEND),t.blendEquation(t.FUNC_ADD),o===`tint`?t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA):o===`screen`?t.blendFuncSeparate(t.ONE_MINUS_DST_COLOR,t.ONE,t.ONE,t.ONE):t.blendFuncSeparate(t.ONE,t.ONE,t.ONE,t.ONE),t.drawArrays(t.TRIANGLES,0,3),t.disable(t.BLEND);for(let e of[d,u,l])t.activeTexture(e),t.bindTexture(t.TEXTURE_2D,null);t.activeTexture(t.TEXTURE0),t.bindVertexArray(null)}}a(`glow`)}},P=()=>{let{style:e,mainPass:t,litLight:n,transform:r,zoom:i,clothColor:a}=j,o=!e.band&&n?.emit===!0&&t.glowEmit?T(e):void 0;o&&N(o,r,i,a)},F=(t,n,r,i)=>{t.glow&&i&&N(t.glow,n,r,e.colorChannels(t.background),i)},I={after:P};return{ready:(e,t)=>e.band&&t!==`band`||!T(e)?!0:w.poll()!==void 0&&A(!0),bandAfter:e=>T(e)?F:void 0,warm:()=>[()=>{let e=w.warm();return e===void 0||m.pending()&&!m.settle()?!1:e===null||A(!1)}],begin:e=>{if(T(e.style))return j=e,I},failed:()=>!1}}var C=`
          <!-- P345(issue #664、計画 c32 の §1.1・§5.1): ネオンのつまみ。丸・帯のネオンで効く。上限なし(定義域の守りは描き手)。
               糸の色が光の色。暗い布で桃(例 #ff3c8c)にすると「自ら光る」が見える。 -->
          <div class="control">
            <label for="neon-intensity-control">ネオンの光の強さ</label>
            <input id="neon-intensity-control" data-param="neonIntensity" type="number" step="any" />
          </div>
          <div class="control">
            <label for="neon-white-control">ネオンの白への寄せ</label>
            <input id="neon-white-control" data-param="neonWhite" type="number" step="any" />
          </div>
          <div class="control">
            <label for="neon-core-mix-control">ネオンの芯の混ぜ</label>
            <input id="neon-core-mix-control" data-param="neonCoreMix" type="number" step="any" />
          </div>
          <div class="control">
            <label for="neon-core-control">ネオンの芯の鋭さ</label>
            <input id="neon-core-control" data-param="neonCore" type="number" step="any" />
          </div>
          <!-- P349(issue #665、計画 c32 の §3.1・§3.2・§5.1): 光彩(暈)と照らし。丸のネオンで効く(帯の光彩は後の項目)。上限なし
               (定義域の守りは描き手)。広がりは CSS px、解像度は放射の target の縦横を割る数。 -->
          <div class="control">
            <label for="glow-strength-control">光彩の強さ</label>
            <input id="glow-strength-control" data-param="glowStrength" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glow-blend-control">光彩の混ぜ</label>
            <select id="glow-blend-control" data-param="glowBlend"></select>
          </div>
          <div class="control">
            <label for="glow-illum-control">光彩の照らしの強さ</label>
            <input id="glow-illum-control" data-param="glowIllum" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glow-radius-control">光彩の広がり</label>
            <input id="glow-radius-control" data-param="glowRadius" type="number" step="any" />
          </div>
          <div class="control">
            <label for="glow-scale-control">光彩の解像度</label>
            <input id="glow-scale-control" data-param="glowScale" type="number" step="any" />
          </div>
`,w={neonIntensity:1.6,neonWhite:.6,neonCoreMix:.6,neonCore:1,glowStrength:1.2,glowBlend:`add`,glowIllum:.8,glowRadius:48,glowScale:2},T=e=>e,E=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,D=e=>{if(typeof e!=`string`||!/^#[0-9a-f]{6}$/i.test(e))return!1;let t=e.toLowerCase(),n=t.slice(1,3);return n!==t.slice(3,5)||n!==t.slice(5,7)},O=[...i,a(`素材をネオンにする`,({params:t})=>e(t)===`neon`,[`material`])],k=[...O,n(`ネオンの光の強さを 1 より大きくする`,({params:e})=>E(T(e).neonIntensity,w.neonIntensity)>1),n(`糸の色を無彩色以外にする`,({params:e})=>o(e)||D(e.threadColor),[`section`]),n(`帯の表の色か帯の裏の色を無彩色以外にする`,({params:e})=>!o(e)||D(e.bandFront)||D(e.bandBack),[`section`])],A=[...O,n(`ネオンの芯の混ぜを 0 より大きくする`,({params:e})=>E(T(e).neonCoreMix,w.neonCoreMix)>0)],j=O,M=[...j,a(`光彩の混ぜを寄せ以外にする`,({params:e})=>T(e).glowBlend!==`tint`,[`glowBlend`])],N=e=>E(T(e).glowStrength,w.glowStrength),P=[...j,n(`光彩の強さか光彩の照らしの強さを 0 より大きくする`,({params:e})=>N(e)>0||E(T(e).glowIllum,w.glowIllum)>0),n(`光彩の強さを 0 より大きくするか光彩の混ぜを寄せ以外にする`,({params:e})=>N(e)>0||T(e).glowBlend!==`tint`,[`glowBlend`])],F=`ネオンでは影にだけ効く`,I=`ネオンでは影と糸の高さにだけ効く`,L={keys:[`neonIntensity`,`neonWhite`,`neonCoreMix`,`neonCore`,`glowStrength`,`glowBlend`,`glowIllum`,`glowRadius`,`glowScale`],defaults:w,normalize:e=>({neonIntensity:E(e.neonIntensity,w.neonIntensity),neonWhite:E(e.neonWhite,w.neonWhite),neonCoreMix:E(e.neonCoreMix,w.neonCoreMix),neonCore:E(e.neonCore,w.neonCore),glowStrength:E(e.glowStrength,w.glowStrength),glowBlend:g(e.glowBlend),glowIllum:E(e.glowIllum,w.glowIllum),glowRadius:E(e.glowRadius,w.glowRadius),glowScale:E(e.glowScale,w.glowScale)}),style:(e,t)=>{let n=e;t.material={name:`neon`,intensity:n.neonIntensity,core:n.neonCore,coreMix:n.neonCoreMix,white:n.neonWhite},t.glow={strength:n.glowStrength,radius:n.glowRadius,illum:n.glowIllum,blend:n.glowBlend,scale:n.glowScale}},dependencies:{neonIntensity:O,neonWhite:k,neonCoreMix:O,neonCore:A,glowStrength:j,glowBlend:j,glowIllum:M,glowRadius:P,glowScale:P},notices:{shade:e=>e.webgl===!1?null:F,lightAzimuth:e=>e.webgl===!1?null:F,elevation:e=>e.webgl===!1?null:t(e.params)!==`line`&&r(e.params)===`gap`?I:F},units:{glowRadius:`px`,glowScale:`分の 1`},selects:{glowBlend:[[`add`,`足す`],[`screen`,`スクリーン`],[`tint`,`寄せ`]]},panels:[{slot:`material`,html:C}]},R=`${p}
vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  return neonEmit(uColor, neonProfile(clamp(dot(N, V), 0.0, 1.0)), ply);
}`,z=`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vWorld;

uniform vec4 uFront;
uniform vec4 uBack;
uniform vec4 uEye;
uniform float uNeonMean;
uniform float uReplayScale;
${p}
out vec4 outColor;

void main() {
  // 放射の target を縮めても、縁の被覆は画面の 1 px の幅で求める。
  float pixelScale = uReplayScale > 0.0 ? uReplayScale : 1.0;
  float edge = max(fwidth(vAcross) * pixelScale, 1e-6);
  float coverage = clamp((1.0 - abs(vAcross)) / edge, 0.0, 1.0);
  if (coverage <= 0.0) discard;
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - vWorld : uEye.xyz;
  vec4 surface = dot(vNormal, toEye) < 0.0 ? uBack : uFront;
  vec3 shaded = neonEmit(surface.rgb, uNeonMean, 1.0);
  float opacity = coverage * surface.a;
  outColor = vec4(shaded * opacity, opacity);
}`;s({name:`neon`,ui:L,mesh:{stages:S,light:{glsl:R,uniforms:[`uNeon`],emit:!0,apply:(e,[t],n)=>{if(!t)return;let r=f(n).neon;e.uniform4f(t,r[0],r[1],r[2],r[3])}}},band:{opaque:{vertex:`rubber`,fragment:z,unlit:!0,uniforms:[`uNeon`,`uNeonMean`],replayScaleUniform:`uReplayScale`,apply:(e,[t,n],r)=>{let i=f(r);e.uniform4f(t,i.neon[0],i.neon[1],i.neon[2],i.neon[3]),e.uniform1f(n,i.mean)}}}});