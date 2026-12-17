import{A as e,Tt as t,a as n,f as r,k as i,m as a,o,s}from"./dependencies-BQjvoscg.js";import{n as c}from"./sheen-BUseoCc_.js";var l=(e,t,n)=>Math.min(n,Math.max(t,e));function u(e){let t=1,n=e;for(;n<30;)t*=(n+.5)/n,n+=1;let r=1/n,i=1+r*(-1/8+r*(1/128+r*(5/1024+-21/32768*r)));return t/(Math.sqrt(n)*i)}function d(e){return e===0?1:Math.min(1,Math.sqrt(Math.PI)/2*u(e/2+1))}function f(e,t){let n=Math.max(Number.isFinite(e)?e:0,0),r=l(Number.isFinite(t)?t:0,0,1);return 1-r+r*d(n)}function p(e){let t=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,n=[t(e.intensity,0),t(e.core,0),t(e.coreMix,0),t(e.white,0)];return{neon:n,mean:f(n[1],n[2])}}var m=`uniform vec4 uNeon;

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
`,h=e=>Number.isFinite(e)&&e>0?e:1;function g(e,t,n,r){if(!(Number.isFinite(e)&&e>0))return 1;let i=Number.isFinite(r)?Math.max(r,1):1,a=e*h(t)*h(n)/(1*i),o=Math.ceil(Math.log2(a));return Number.isFinite(o)?Math.max(1,o):1}function _(e){return e===`screen`||e===`tint`?e:`add`}var v=`#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,y=`#version 300 es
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
}`,b=`#version 300 es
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
}`,x=`#version 300 es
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
}`,S=(e,t)=>Number.isFinite(e)?e:t,C=`#version 300 es
precision highp float;
uniform sampler2D uSrc;
out vec4 outColor;
void main() {
  outColor = texelFetch(uSrc, ivec2(gl_FragCoord.xy), 0);
}`;function w(e){let{gl:t,lazySet:n,wantedWaiter:r,passBegin:i,passEnd:a}=e,[o,s,c]=e.unit.index,[l,u,d]=e.unit.texture,f,p=!1,m=e.framebufferCheck(),h=r(m),w=e.framebufferCheck(),T=r(w),E=e.framebufferCheck(),D=r(E),O=[y,b,x],k=n(O.map(e=>[e,v]),e=>e,()=>{let n=[],r=[];try{for(let t of O)r.push(e.createProgram(t,n,v));return r}catch{for(let e of n)t.deleteShader(e);for(let e of r)t.deleteProgram(e);return null}}),A=e=>{let t=e.glow;if(!t||e.material?.name!==`neon`)return;let n=Math.max(0,S(t.strength,0)),r=Math.max(0,S(t.illum,0));return n>0||r>0&&_(t.blend)!==`tint`?t:void 0},j=e=>({program:e,src:t.getUniformLocation(e,`uSrc`)}),M=()=>n([[C,v]],([e])=>j(e),()=>{let n=[];try{return j(e.createProgram(C,n,v))}catch{for(let e of n)t.deleteShader(e);return null}}),N,P,F,I=null,L=e=>{I=`毛の光彩を描けなかった（${e}）`},R=e=>{t.deleteFramebuffer(e.draw),t.deleteFramebuffer(e.resolve),t.deleteTexture(e.color),t.deleteTexture(e.emission);for(let n of e.buffers)t.deleteRenderbuffer(n)},z=()=>{t.bindFramebuffer(t.FRAMEBUFFER,null);let e=Number(t.getParameter(t.SAMPLES)),n=t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA8,t.SAMPLES),r=t.getInternalformatParameter(t.RENDERBUFFER,t.DEPTH24_STENCIL8,t.SAMPLES),i=n&&r?n.filter(e=>e>0&&r.includes(e)):void 0,a=i?i.find(t=>t<=e)??i.at(-1):1;if(!a){F=`RGBA8 と DEPTH24_STENCIL8 に共通の MSAA 標本数がない`;return}let o=t.createFramebuffer(),s=t.createFramebuffer(),c=t.createTexture(),l=t.createTexture(),u=t.createRenderbuffer(),d=t.createRenderbuffer(),f=t.createRenderbuffer();if(!o||!s||!c||!l||!u||!d||!f){for(let e of[o,s])t.deleteFramebuffer(e);for(let e of[c,l])t.deleteTexture(e);for(let e of[u,d,f])t.deleteRenderbuffer(e);F=`描画先の資源を確保できない`}else return{draw:o,resolve:s,color:c,emission:l,buffers:[u,d,f],samples:a,width:0,height:0}},B=(e,n,r)=>{t.activeTexture(l);for(let i of[e.color,e.emission])t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,n,r,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);if(t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),e.buffers.forEach((i,a)=>{t.bindRenderbuffer(t.RENDERBUFFER,i),t.renderbufferStorageMultisample(t.RENDERBUFFER,e.samples,a<2?t.RGBA8:t.DEPTH24_STENCIL8,n,r)}),t.bindRenderbuffer(t.RENDERBUFFER,null),e.width===0){let[n,r,i]=e.buffers;t.bindFramebuffer(t.FRAMEBUFFER,e.draw),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,n),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.RENDERBUFFER,r),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,i),t.bindFramebuffer(t.FRAMEBUFFER,e.resolve),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.color,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT1,t.TEXTURE_2D,e.emission,0)}e.width=n,e.height=r},V=e=>{let n=e.fuzz?.amount;if(n===void 0||!Number.isFinite(n)||n<=0||!A(e))return;if(F){L(F);return}if(!W()){p&&L(`光彩の program を作れない`);return}let r=(N??=M()).poll();if(!r){r===null&&L(`画面へ写す program を作れない`);return}if(T.want(),D.want(),P??=z(),!P){L(F??`描画先を作れない`);return}let i=t.drawingBufferWidth,a=t.drawingBufferHeight;(P.width!==i||P.height!==a)&&(B(P,i,a),w.reset(),E.reset(),t.bindFramebuffer(t.FRAMEBUFFER,P.draw),w.made(P.draw),t.bindFramebuffer(t.FRAMEBUFFER,P.resolve),E.made(P.resolve),t.bindFramebuffer(t.FRAMEBUFFER,null));let o=w.status()===!1;if(o||E.status()===!1){let e=(o?w:E).failureStatus();F=`${o?`MSAA の描画先（${P.samples} 標本）`:`標本を解く転送先`}の framebuffer が不完全 (0x${e?.toString(16)??`?`})`,w.reset(),E.reset(),R(P),P=void 0,L(F)}else return w.status()&&E.status()?P.draw:void 0},H=(e,n)=>{t.bindFramebuffer(t.READ_FRAMEBUFFER,e.draw),t.readBuffer(n?t.COLOR_ATTACHMENT1:t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,e.resolve),t.drawBuffers(n?[t.NONE,t.COLOR_ATTACHMENT1]:[t.COLOR_ATTACHMENT0]),t.blitFramebuffer(0,0,e.width,e.height,0,0,e.width,e.height,t.COLOR_BUFFER_BIT,t.NEAREST)},U=e=>{let n=N?.poll();n&&(t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),H(e,!1),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,e.width,e.height),t.bindVertexArray(null),t.useProgram(n.program),t.activeTexture(l),t.bindTexture(t.TEXTURE_2D,e.color),t.uniform1i(n.src,o),t.drawArrays(t.TRIANGLES,0,3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0))},W=()=>{if(f||p)return f;let e=k.poll();if(e===void 0)return;if(e===null){p=!0;return}let[n,r,i]=e,a=(e,n)=>t.getUniformLocation(e,n);return f={down:n,up:r,compose:i,vao:t.createVertexArray(),float:t.getExtension(`EXT_color_buffer_float`)!==null,d:{src:a(n,`uSrc`),texel:a(n,`uTexel`),outSize:a(n,`uOutSize`)},u:{src:a(r,`uSrc`),add:a(r,`uAdd`),texel:a(r,`uTexel`),outSize:a(r,`uOutSize`)},c:{bloom:a(i,`uBloom`),wide:a(i,`uWide`),mask:a(i,`uMask`),size:a(i,`uSize`),cloth:a(i,`uCloth`),gain:a(i,`uGain`),illum:a(i,`uIllum`),tint:a(i,`uTint`)},downs:[],ups:[]},t.useProgram(n),t.uniform1i(f.d.src,o),t.useProgram(r),t.uniform1i(f.u.src,o),t.uniform1i(f.u.add,s),t.useProgram(i),t.uniform1i(f.c.bloom,o),t.uniform1i(f.c.wide,s),t.uniform1i(f.c.mask,c),f},G=(e,n,r)=>{let i=t.createTexture();t.activeTexture(l),t.bindTexture(t.TEXTURE_2D,i),t.texStorage2D(t.TEXTURE_2D,1,e.float?t.RGBA16F:t.RGBA8,n,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0);let a=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,a),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0),{texture:i,framebuffer:a,width:n,height:r}},K=e=>{t.deleteTexture(e.texture),t.deleteFramebuffer(e.framebuffer)},q=(e,n,r,i)=>{let a=e.emit;if(a&&a.width===n&&a.height===r&&e.downs.length===i)return m.status();a&&(K(a),t.deleteRenderbuffer(a.depth)),e.downs.forEach(K),e.ups.forEach(K);let o=G(e,n,r),s=t.createRenderbuffer();t.bindRenderbuffer(t.RENDERBUFFER,s),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,n,r),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,s),t.bindRenderbuffer(t.RENDERBUFFER,null);let c=o.framebuffer?m.made(o.framebuffer):!1;e.emit={...o,depth:s},e.downs=[],e.ups=[];let l=n,u=r;for(let t=0;t<i;t+=1)l=Math.max(1,l>>1),u=Math.max(1,u>>1),e.downs.push(G(e,l,u)),t<i-1&&e.ups.push(G(e,l,u));return t.bindFramebuffer(t.FRAMEBUFFER,null),c},J=e=>{let t=W();return!t||(e&&h.want(),m.pending()?!1:m.status()!==void 0||q(t,1,1,1)!==void 0)},Y,X=(n,r,i,a,o)=>{let s=Y,{mainPass:c,u:l,pixelScale:u,widen:d,minRadius:f}=s,p=c.glowEmit??null;t.bindVertexArray(e.vao),t.enable(t.DEPTH_TEST),t.depthFunc(t.LESS),t.useProgram(s.clothPass.program),t.colorMask(!1,!1,!1,!1),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.colorMask(!0,!0,!0,!0),t.useProgram(c.program),t.uniform2f(l.viewport,r,i),t.uniform1f(l.pixelScale,u*n),t.uniform1f(l.widen,d*n),t.uniform1f(l.minRadius,f*n),t.uniform1i(p,1),t.enable(t.SAMPLE_ALPHA_TO_COVERAGE),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.uniform1i(l.mode,e.tubeMode),t.drawElements(t.TRIANGLES,s.tubeCount,t.UNSIGNED_INT,0),t.disable(t.CULL_FACE),s.capCount>0&&(t.uniform1i(l.mode,e.capMode),t.drawElements(t.TRIANGLES,s.capCount,t.UNSIGNED_INT,s.tubeCount*s.indexBytes)),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.disable(t.DEPTH_TEST),t.uniform2f(l.viewport,a,o),t.uniform1f(l.pixelScale,u),t.uniform1f(l.widen,d),t.uniform1f(l.minRadius,f),t.uniform1i(p,0)},Z=(n,r,o,s,c,f)=>{let p=W();if(p){if(i(`glow`),!e.skipping()){let e=t.drawingBufferWidth,i=t.drawingBufferHeight,a=Number.isFinite(n.scale)?Math.max(1,n.scale):1,h=Math.max(1,Math.round(e/a)),v=Math.max(1,Math.round(i/a)),y=Math.min(g(n.radius,r,o,a),Math.max(1,Math.floor(Math.log2(Math.max(h,v))))),b=q(p,h,v,y)?p.emit:void 0;if(!b&&f&&m.status()===!1&&L(`縮小した放射の framebuffer が不完全`),b){let r=Math.max(0,S(n.strength,0)),a=Math.max(0,S(n.illum,0)),o=_(n.blend);t.bindFramebuffer(t.FRAMEBUFFER,b.framebuffer),t.viewport(0,0,h,v),t.disable(t.SCISSOR_TEST),t.disable(t.BLEND),t.colorMask(!0,!0,!0,!0),t.depthMask(!0),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT);let m=h/e;c?(t.enable(t.DEPTH_TEST),t.depthFunc(t.LESS),c(m),t.disable(t.DEPTH_TEST)):X(m,h,v,e,i),f&&(H(f,!0),t.bindFramebuffer(t.FRAMEBUFFER,b.framebuffer),t.bindVertexArray(p.vao),t.useProgram(p.down),t.activeTexture(l),t.bindTexture(t.TEXTURE_2D,f.emission),t.uniform2f(p.d.texel,h===e?0:1/e,v===i?0:1/i),t.uniform2f(p.d.outSize,h,v),t.enable(t.BLEND),t.blendEquation(t.FUNC_ADD),t.blendFuncSeparate(t.ONE,t.ONE,t.ONE,t.ONE_MINUS_SRC_ALPHA),t.drawArrays(t.TRIANGLES,0,3),t.disable(t.BLEND)),t.bindVertexArray(p.vao),t.useProgram(p.down),t.activeTexture(l);let g=b;for(let e of p.downs)t.bindFramebuffer(t.FRAMEBUFFER,e.framebuffer),t.viewport(0,0,e.width,e.height),t.bindTexture(t.TEXTURE_2D,g.texture),t.uniform2f(p.d.texel,1/g.width,1/g.height),t.uniform2f(p.d.outSize,e.width,e.height),t.drawArrays(t.TRIANGLES,0,3),g=e;let y=p.downs.length;y>=2&&t.useProgram(p.up);for(let e=y-2;e>=0;--e){let n=e===y-2?p.downs[y-1]:p.ups[e+1],r=p.ups[e];t.bindFramebuffer(t.FRAMEBUFFER,r.framebuffer),t.viewport(0,0,r.width,r.height),t.activeTexture(l),t.bindTexture(t.TEXTURE_2D,n.texture),t.activeTexture(u),t.bindTexture(t.TEXTURE_2D,p.downs[e].texture),t.uniform2f(p.u.texel,1/n.width,1/n.height),t.uniform2f(p.u.outSize,r.width,r.height),t.drawArrays(t.TRIANGLES,0,3)}let x=y>=2?p.ups[0]:p.downs[0],C=Math.min(y-1,Math.max(0,y-3)),w=C<y-1?p.ups[C]:p.downs[C];t.bindFramebuffer(t.FRAMEBUFFER,f?.draw??null),t.viewport(0,0,e,i),t.useProgram(p.compose),t.activeTexture(l),t.bindTexture(t.TEXTURE_2D,x.texture),t.activeTexture(u),t.bindTexture(t.TEXTURE_2D,w.texture),t.activeTexture(d),t.bindTexture(t.TEXTURE_2D,b.texture),t.uniform2f(p.c.size,e,i),t.uniform3f(p.c.cloth,s[0],s[1],s[2]),t.uniform1f(p.c.gain,r/y),t.uniform1f(p.c.illum,a/(y-C)),t.uniform1i(p.c.tint,+(o===`tint`)),t.enable(t.BLEND),t.blendEquation(t.FUNC_ADD),o===`tint`?t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA):o===`screen`?t.blendFuncSeparate(t.ONE_MINUS_DST_COLOR,t.ONE,t.ONE,t.ONE):t.blendFuncSeparate(t.ONE,t.ONE,t.ONE,t.ONE),t.drawArrays(t.TRIANGLES,0,3),t.disable(t.BLEND);for(let e of[d,u,l])t.activeTexture(e),t.bindTexture(t.TEXTURE_2D,null);t.activeTexture(t.TEXTURE0),t.bindVertexArray(null)}}a(`glow`)}},Q=e=>{let{style:t,mainPass:n,litLight:r,transform:i,zoom:a,clothColor:o}=Y,s=!t.band&&r?.emit===!0&&n.glowEmit?A(t):void 0,c=e?P:void 0;s&&Z(s,i,a,o,void 0,c),c&&U(c)},$=(t,n,r,i,a)=>{let o=a?P:void 0;t.glow&&i&&Z(t.glow,n,r,e.colorChannels(t.background),i,o),o&&U(o)},ee={after:Q};return{ready:(e,t)=>e.band&&t!==`band`||!A(e)?!0:k.poll()!==void 0&&J(!0),hairTarget:V,bandAfter:e=>(I=null,A(e)?$:void 0),warm:()=>[()=>{let e=k.warm();return e===void 0||m.pending()&&!m.settle()?!1:e===null||J(!1)}],begin:e=>{if(I=null,A(e.style))return Y=e,ee},failed:()=>!1,hairMaterialNote:()=>I}}var T=`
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
`,E={neonIntensity:1.6,neonWhite:.6,neonCoreMix:.6,neonCore:1,glowStrength:1.2,glowBlend:`add`,glowIllum:.8,glowRadius:48,glowScale:2},D=e=>e,O=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,k=e=>{if(typeof e!=`string`||!/^#[0-9a-f]{6}$/i.test(e))return!1;let t=e.toLowerCase(),n=t.slice(1,3);return n!==t.slice(3,5)||n!==t.slice(5,7)},A=[...n,s(`素材をネオンにする`,({params:e})=>i(e)===`neon`,[`material`])],j=[...A,o(`ネオンの光の強さを 1 より大きくする`,({params:e})=>O(D(e).neonIntensity,E.neonIntensity)>1),o(`糸の色を無彩色以外にする`,({params:e})=>a(e)||k(e.threadColor),[`section`]),o(`帯の表の色か帯の裏の色を無彩色以外にする`,({params:e})=>!a(e)||k(e.bandFront)||k(e.bandBack),[`section`])],M=[...A,o(`ネオンの芯の混ぜを 0 より大きくする`,({params:e})=>O(D(e).neonCoreMix,E.neonCoreMix)>0)],N=A,P=[...N,s(`光彩の混ぜを寄せ以外にする`,({params:e})=>D(e).glowBlend!==`tint`,[`glowBlend`])],F=e=>O(D(e).glowStrength,E.glowStrength),I=[...N,o(`光彩の強さか光彩の照らしの強さを 0 より大きくする`,({params:e})=>F(e)>0||O(D(e).glowIllum,E.glowIllum)>0),o(`光彩の強さを 0 より大きくするか光彩の混ぜを寄せ以外にする`,({params:e})=>F(e)>0||D(e).glowBlend!==`tint`,[`glowBlend`])],L=`ネオンでは影にだけ効く`,R=`ネオンでは影と糸の高さにだけ効く`,z={keys:[`neonIntensity`,`neonWhite`,`neonCoreMix`,`neonCore`,`glowStrength`,`glowBlend`,`glowIllum`,`glowRadius`,`glowScale`],defaults:E,normalize:e=>({neonIntensity:O(e.neonIntensity,E.neonIntensity),neonWhite:O(e.neonWhite,E.neonWhite),neonCoreMix:O(e.neonCoreMix,E.neonCoreMix),neonCore:O(e.neonCore,E.neonCore),glowStrength:O(e.glowStrength,E.glowStrength),glowBlend:_(e.glowBlend),glowIllum:O(e.glowIllum,E.glowIllum),glowRadius:O(e.glowRadius,E.glowRadius),glowScale:O(e.glowScale,E.glowScale)}),style:(e,t)=>{let n=e;t.material={name:`neon`,intensity:n.neonIntensity,core:n.neonCore,coreMix:n.neonCoreMix,white:n.neonWhite},t.glow={strength:n.glowStrength,radius:n.glowRadius,illum:n.glowIllum,blend:n.glowBlend,scale:n.glowScale}},dependencies:{neonIntensity:A,neonWhite:j,neonCoreMix:A,neonCore:M,glowStrength:N,glowBlend:N,glowIllum:P,glowRadius:I,glowScale:I},coreGates:{hairSelfShadow:()=>!1,hairRootDark:s(`素材をネオン以外にする`,({params:e})=>i(e)!==`neon`,[`material`])},notices:{shade:e=>e.webgl===!1?null:L,lightAzimuth:e=>e.webgl===!1?null:L,elevation:t=>t.webgl===!1?null:e(t.params)!==`line`&&r(t.params)===`gap`?R:L},units:{glowRadius:`px`,glowScale:`分の 1`},selects:{glowBlend:[[`add`,`足す`],[`screen`,`スクリーン`],[`tint`,`寄せ`]]},panels:[{slot:`material`,html:T}]},B=`${m}
vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  return neonEmit(uColor, neonProfile(clamp(dot(N, V), 0.0, 1.0)), ply);
}`,V=`${c}${m}
uniform float uNeonMean;

vec4 hairSheen(vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading, vec2 across) {
  return vec4(neonEmit(color, uNeonMean, 1.0), 0.0);
}
`,H=`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vWorld;

uniform vec4 uFront;
uniform vec4 uBack;
uniform vec4 uEye;
uniform float uNeonMean;
uniform float uReplayScale;
${m}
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
}`;t({name:`neon`,ui:z,hair:{sheen:{glsl:V,uniforms:[`uNeon`,`uNeonMean`],values:e=>{let{neon:t,mean:n}=p(e);return{uNeon:t,uNeonMean:[n]}}}},mesh:{stages:w,light:{glsl:B,uniforms:[`uNeon`],emit:!0,apply:(e,[t],n)=>{if(!t)return;let r=p(n).neon;e.uniform4f(t,r[0],r[1],r[2],r[3])}}},band:{opaque:{vertex:`rubber`,fragment:H,unlit:!0,uniforms:[`uNeon`,`uNeonMean`],replayScaleUniform:`uReplayScale`,apply:(e,[t,n],r)=>{let i=p(r);e.uniform4f(t,i.neon[0],i.neon[1],i.neon[2],i.neon[3]),e.uniform1f(n,i.mean)}}}});