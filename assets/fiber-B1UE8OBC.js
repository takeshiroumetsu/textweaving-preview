import{St as e,a as t,i as n,k as r,l as i,o as a,s as o}from"./dependencies-EtGRUZ8W.js";import"./frames-B2cZrUJy.js";function s(e,t){if(e.length<1||e[0]!==0||e[e.length-1]!==t)return!1;for(let t=1;t<e.length;t+=1){let n=e[t];if(!Number.isInteger(n)||!(n>e[t-1]))return!1}return!0}function c(e,t,n){if(n!==`section`)return e>0?[[0,e]]:[];let r=[];if(s(t,e))for(let e=0;e+1<t.length;e+=1)r.push([t[e],t[e+1]]);else for(let t=0;t<e;t+=1)r.push([t,t+1]);return r}function l(e){let t=Math.floor(e.needles.length/4),n=new Uint8Array(t),r=new Int8Array(t).fill(1),i=new Float64Array(t),a=new Uint8Array(t),o=[],{needles:s,lengths:l,order:u}=e,d=e=>Number.isInteger(e)&&e>=0&&e<t,f=e=>{let t=e<l.length?l[e]:0;return Number.isFinite(t)&&t>0?t:0};for(let[t,l]of c(u.length,e.starts,e.group)){let e=-1,c=0,p=0,m=0;for(let h=t;h<l;h+=1){let t=u[h];if(!d(t))continue;let l=s[4*t],g=s[4*t+1],_=s[4*t+2],v=s[4*t+3],y=0,b=0;if(e<0)a[t]=1,o.push({line:t,x:l,y:g});else{let e=Math.hypot(l-c,g-p),t=Math.hypot(_-c,v-p);y=+(t<e),b=m+(y===1?t:e)}n[t]=y,r[t]=y===0?1:-1,i[t]=b,m=b+f(t),c=y===0?_:l,p=y===0?v:g,e=t}}return{entry:n,sign:r,s0:i,groupFirst:a,exits:o}}var u=`// P355: 漏れの光の RGB = L·(1 − e^(−a/L))·色、L = 1/max_ch(色)(src/render/fiber.ts の fiberLeakColor と同じ式)。
vec3 fiberLeakColor(vec3 color, float amount) {
  float m = max(color.r, max(color.g, color.b));
  if (!(amount > 0.0) || !(m > 0.0)) return vec3(0.0);
  float limit = 1.0 / m;
  float x = amount / limit;
  // 1 − e^(−x): 小さい x は級数(桁落ちを避ける)。x が大きい(+∞ を含む)と e^(−x) → 0。
  float g = limit * (x < 1e-3 ? x * (1.0 - 0.5 * x) : 1.0 - exp(-min(x, 80.0)));
  return g * color;
}
`;function d(e){let t=e=>typeof e==`number`&&Number.isFinite(e)?e:0;return{fiber:[t(e.tint),t(e.rim),t(e.leak),0],leak:[t(e.bendRadius),t(e.leakWidth),t(e.exit),t(e.exitWidth)]}}var f=`// P358: 出口の光の形(src/render/fiber.ts の fiberExitProfile と同じ式)。
float fiberExitProfile(float x, float width) {
  if (isnan(x) || !(width > 0.0)) return 0.0;
  if (x <= 0.0) return 1.0;
  float t = min(x / width, 10.0);
  return exp(-t * t);
}
`,p=(e,t,n)=>`uniform vec4 uFiberLeak;

float fiberKernel(float x) {
  float a = 1.0 - x * x;
  return a > 0.0 ? 0.75 * a : 0.0;
}

// P352: 点 p(弧長 s)の κ̄ = Σ α_i·K((s − s_i)/w)/w。src/render/fiber.ts の fiberKappaBar と同じ式(窓は p ± 48 点)。
float fiberKappaBar(int p, float s, float r) {
  float w = uFiberLeak.y * r;
  if (!(w > 0.0) || isinf(w)) return 0.0;
  int lt = ${e} * tuckLineOf(p) + 2;
  vec4 le = texelFetch(uLines, ivec2(lt & ${t}, lt >> ${n}), 0);
  float total = le.x;
  int head = int(le.y + 0.5);
  int tail = int(le.z + 0.5);
  if (tail <= head || !(total > 0.0)) return 0.0;
  float span = tail - head >= 2 ? tuckSpan(r, uTuck, total) : 0.0;
  int lo = max(head, p - 48);
  int hi = min(tail, p + 48);
  float sum = 0.0;
  vec4 a = fetchPoint(lo * 3);
  vec3 prevDir = vec3(0.0);
  bool hasPrev = false;
  for (int q = lo + 1; q <= hi; q++) {
    vec4 b = fetchPoint(q * 3);
    vec3 e = b.xyz - a.xyz;
    float l = length(e);
    if (l > 1e-12) {
      vec3 dir = e / l;
      // 折れ: 区間の始めの点 a の弧長(潜りの区間 d ≤ span の外だけ)。
      if (hasPrev && a.w > span && total - a.w > span) {
        sum += acos(clamp(dot(prevDir, dir), -1.0, 1.0)) * fiberKernel((s - a.w) / w);
      }
      // 潜りの角(頭: a.w ≤ span < b.w、尾: a.w < L − span ≤ b.w)。
      if (a.w <= span && span < b.w) sum += acos(clamp(dir.z, -1.0, 1.0)) * fiberKernel((s - span) / w);
      if (a.w < total - span && total - span <= b.w) sum += acos(clamp(-dir.z, -1.0, 1.0)) * fiberKernel((s - total + span) / w);
      prevDir = dir;
      hasPrev = true;
      a = b;
    }
  }
  return sum / w;
}

// P352: 漏れの密度 max(0, κ̄ − 1/R_c)。src/render/fiber.ts の fiberLeakDensity と同じ守り。
float fiberLeakDensity(float kappa, float r, float bendRadius) {
  if (!(kappa > 0.0) || !(bendRadius > 0.0)) return 0.0;
  float critical = bendRadius * r;
  if (!(critical > 0.0)) return 0.0;
  return isinf(critical) ? kappa : max(0.0, kappa - 1.0 / critical);
}
`,m=`flat out int vTuckGate;
`,h=`vec3 tangentAt(int q) {
`,g=`  vTuckGate = 0;
  if (uMode == `,_=`  tuckFrame(p, r, center, t, u, mark);
`,v=`  vWorld = world;
  vHeight = world.z;
}`;function y(e,t,n,r){for(let t of[m,h,g,_,v])if(e.split(t).length!==2)throw Error(`fiber vertex shader: anchor not unique: ${t}`);return e.replace(m,`${m}// P352: 光ファイバーの点ごとの曲がりの漏れ(半径あたり)。\nout float vLeak;\n// P358: 出口(グループの最初の線の入りの端の針の点)の (x, y, 自分の半径 r, 出口を持つ線なら 1・ほか 0) と、布の下の消し。\nflat out vec4 vExitAt;\nout float vExitFade;\n// P358: 光の路の表(線ごとに (グループの最初の線の印, 向きの符号, 入りの端の S, 入りの端 0 頭・1 尾))。\nuniform sampler2D uFiberPath;\n`).replace(h,`${p(t,n,r)}\n${h}`).replace(g,`  vLeak = 0.0;\n  vExitAt = vec4(0.0);\n  vExitFade = 0.0;\n${g}`).replace(_,`${_}  float fiberZ = center.z;\n`).replace(v,`  vWorld = world;
  vHeight = world.z;
  // P352: 点 p の弧長(沈めの前)で κ̄、閾、布の下の消し(潜りで下ろした中心の高さ。沈めの前)。
  vLeak = fiberLeakDensity(fiberKappaBar(p, c.w, r), r, uFiberLeak.x) * r * smoothstep(-r, 0.0, fiberZ);
  // P358: グループの最初の線(光の路の表の x)だけ、入りの端(w = 0 頭・1 尾)の針の点(その端の点の沈める前の xy。伸び縮みで
  // 動かない)と自分の半径を渡す。FS が針の点からの xy の距離の核で出口の光を置く(糸は針の点からほぼ真上へ立つので、弧長の核では
  // 上から見て針の点の 1 画素へ潰れる)。
  int fiberLine = tuckLineOf(p);
  vec4 fiberRoute = texelFetch(uFiberPath, ivec2(fiberLine & ${n}, fiberLine >> ${r}), 0);\n  if (fiberRoute.x > 0.5 && r > 0.0) {\n    int fiberLt = ${t} * fiberLine + 2;\n    vec4 fiberLe = texelFetch(uLines, ivec2(fiberLt & ${n}, fiberLt >> ${r}), 0);\n    int fiberEnd = fiberRoute.w > 0.5 ? int(fiberLe.z + 0.5) : int(fiberLe.y + 0.5);\n    vExitAt = vec4(fetchPoint(fiberEnd * 3).xy, r, 1.0);\n    vExitFade = smoothstep(-r, 0.0, fiberZ);\n  }\n}`)}var b=e=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform int uMode;
uniform vec3 uLight;
uniform vec3 uColor;
uniform vec4 uShading;
uniform vec4 uEye;
uniform vec4 uFiber;
// P358: z = 出口の光の強さ(光の路が無い frame では 0)、w = 出口の光の核の幅(糸の半径の倍数)。
uniform vec4 uFiberLeak;

in vec3 vNormal;
in vec3 vWorld;
centroid in float vHeight;
in float vLeak;
flat in vec4 vExitAt;
in float vExitFade;
out vec4 outColor;

${u}
${f}
void main() {
  if (uMode == ${e}) {
    outColor = vec4(0.0);
    return;
  }
  // 布の面(世界の z = 0)より下は描かない(掛けの回で布を暗くしない)。
  if (vHeight < 0.0) discard;
  vec3 N = normalize(vNormal);
  vec3 V = normalize(uEye.w > 0.5 ? uEye.xyz - vWorld : uEye.xyz);
  if (dot(N, V) < 0.0) N = -N;
  float nv = clamp(dot(N, V), 0.0, 1.0);
  float F = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
  vec3 body = mix(vec3(1.0), uColor, clamp(uFiber.x, 0.0, 1.0));
  if (uFiber.w < 0.5) {
    outColor = vec4(body * (1.0 - 0.5 * F), 1.0);
    return;
  }
  float nl = dot(N, uLight);
  float ground = uShading.x + uShading.y * max(nl, 0.0);
  vec3 H = normalize(uLight + V);
  float gloss = pow(max(dot(N, H), 0.0), max(uShading.w, 1.0)) * smoothstep(-0.2, 0.2, nl);
  // P358: 放射 = 曲がりの漏れ + 出口の光(量を足してから同じ頭打ちで色にする。光の色 = 糸の色)。
  float emit = max(uFiber.z, 0.0) * max(vLeak, 0.0);
  if (vExitAt.w > 0.5) {
    emit += max(uFiberLeak.z, 0.0) * fiberExitProfile(length(vWorld.xy - vExitAt.xy) / vExitAt.z, uFiberLeak.w) * clamp(vExitFade, 0.0, 1.0);
  }
  vec3 add = max(uFiber.y, 0.0) * (F * ground * body + vec3(gloss)) + fiberLeakColor(uColor, emit);
  outColor = vec4(add, 0.0);
}
`;function x(e){let{gl:t,lazySet:n,texels:r,passBegin:i,passEnd:a}=e,o=e.unit.index[1],s=e.unit.texture[1],c=y(e.vertexShader,r.perLine,r.mask,r.shift),u=b(e.clothMode),f,p=!1,m=n([[u,c]],e=>e,()=>{try{return[e.createProgram(u,void 0,c)]}catch{return null}}),h=()=>{if(f||p)return f;let n=m.poll();if(n===void 0)return;if(!n){p=!0;return}let r=e.passOf(n[0]),i=t.getUniformLocation(n[0],`uFiber`),a=t.getUniformLocation(n[0],`uFiberLeak`),s=t.getUniformLocation(n[0],`uFiberPath`);return r.applyMaterial=e=>{let n=d(e);t.uniform4f(i,n.fiber[0],n.fiber[1],n.fiber[2],0),t.uniform4f(a,n.leak[0],n.leak[1],n.leak[2],n.leak[3]),t.uniform1i(s,o)},f={pass:r,body:i,leak:a},f},g=null,_=0,v,x=(e,t)=>{let n=t.count;if(e.length!==4*n)return!1;for(let r=0;r<n;r+=1){let n=t.start[r],i=t.start[r+1]-1;if(i<n){if(e[4*r]!==0||e[4*r+1]!==0||e[4*r+2]!==0||e[4*r+3]!==0)return!1}else if(!Object.is(e[4*r],t.center[3*n])||!Object.is(e[4*r+1],t.center[3*n+1])||!Object.is(e[4*r+2],t.center[3*i])||!Object.is(e[4*r+3],t.center[3*i+1]))return!1}return!0},S=(e,n)=>{let i=e.count;if(g??=t.createTexture(),t.activeTexture(s),t.bindTexture(t.TEXTURE_2D,g),_===0&&g&&(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)),n===void 0||n.l0.length!==i||i===0||!g)return t.activeTexture(t.TEXTURE0),!1;let a=typeof n.group==`string`?n.group:`all`,o=v;if(!(o!==void 0&&o.order===n.order&&o.starts===n.starts&&o.l0===n.l0&&o.group===a&&x(o.needles,e))){let o=new Float64Array(4*i),s=new Float64Array(i),c=n.mode===`ratio`;for(let t=0;t<i;t+=1){let r=e.start[t],i=e.start[t+1]-1;i>=r&&(o[4*t]=e.center[3*r],o[4*t+1]=e.center[3*r+1],o[4*t+2]=e.center[3*i],o[4*t+3]=e.center[3*i+1]);let a=n.l0[t],l=t<n.stretches.length?n.stretches[t]:0;s[t]=c?a*(1+l):a+l*n.unit}let u=l({needles:o,lengths:s,order:n.order,starts:n.starts,group:a}),d=Math.max(1,Math.ceil(i/r.width)),f=new Float32Array(r.width*d*4);for(let e=0;e<i;e+=1)f[4*e]=u.groupFirst[e],f[4*e+1]=u.sign[e],f[4*e+2]=u.s0[e],f[4*e+3]=u.entry[e];d!==_&&(t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,r.width,d,0,t.RGBA,t.FLOAT,null),_=d),t.texSubImage2D(t.TEXTURE_2D,0,0,0,r.width,d,t.RGBA,t.FLOAT,f),v={order:n.order,starts:n.starts,l0:n.l0,group:a,needles:o}}return t.activeTexture(t.TEXTURE0),!0},C,w,T={plyNormal:!1},E=()=>{let n=w,r=C;e.clothStage(),i(`tube`);let o=S(n.items,n.play?.flow??n.items.flow),c=e.useWithUniforms(r.pass),l=d(n.style.material??{});o||t.uniform4f(r.leak,l.leak[0],l.leak[1],0,l.leak[3]),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.enable(t.DEPTH_TEST),t.depthFunc(t.LESS),t.depthMask(!1),t.enable(t.BLEND);for(let i=0;i<2;i+=1){let a=i===1;a?t.blendFuncSeparate(t.ONE,t.ONE,t.ZERO,t.ONE):t.blendFuncSeparate(t.DST_COLOR,t.ZERO,t.ZERO,t.ONE),t.uniform4f(r.body,l.fiber[0],l.fiber[1],l.fiber[2],+!!a),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.uniform1i(c.mode,e.tubeMode),e.skipping()||t.drawElements(t.TRIANGLES,n.tubeCount,t.UNSIGNED_INT,0),t.disable(t.CULL_FACE),n.capCount>0&&(t.uniform1i(c.mode,e.capMode),e.skipping()||t.drawElements(t.TRIANGLES,n.capCount,t.UNSIGNED_INT,n.tubeCount*n.indexBytes))}t.depthMask(!0),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.bindVertexArray(null),t.activeTexture(s),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),a(`tube`)},D={body:void 0};return{ready:()=>m.poll()!==void 0,warm:()=>[()=>m.warm()!==void 0],begin:e=>(w=e,C=void 0,D.body=void 0,D),pass:()=>(C=h(),D.body=C?E:void 0,C?T:void 0),failed:()=>!e.isBandFrame()&&p}}var S=`
          <!-- P352(issue #666): 光ファイバーのつまみ(素材が光ファイバーのときだけ効く。影の透けの外は断面が丸のときだけ)。 -->
          <div class="control">
            <label for="fiber-tint-control">光ファイバーの胴の染め</label>
            <input id="fiber-tint-control" data-param="fiberTint" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-rim-control">光ファイバーの縁の照り</label>
            <input id="fiber-rim-control" data-param="fiberRim" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-leak-control">光ファイバーの曲がりの漏れ</label>
            <input id="fiber-leak-control" data-param="fiberLeak" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-bend-radius-control">光ファイバーの漏れの臨界の半径</label>
            <input id="fiber-bend-radius-control" data-param="fiberBendRadius" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-leak-width-control">光ファイバーの漏れの幅</label>
            <input id="fiber-leak-width-control" data-param="fiberLeakWidth" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-shadow-clear-control">光ファイバーの影の透け</label>
            <input id="fiber-shadow-clear-control" data-param="fiberShadowClear" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-exit-control">光ファイバーの出口の光</label>
            <input id="fiber-exit-control" data-param="fiberExit" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-exit-width-control">光ファイバーの出口の光の幅</label>
            <input id="fiber-exit-width-control" data-param="fiberExitWidth" type="number" step="any" />
          </div>
`,C={fiberTint:.25,fiberRim:.35,fiberLeak:5,fiberBendRadius:3,fiberLeakWidth:2,fiberShadowClear:.5,fiberExit:1,fiberExitWidth:1.5},w=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,T=[...t,o(`素材を光ファイバーにする`,({params:e})=>r(e)===`fiber`,[`material`])],E=[...T,n],D=[...E,a(`光ファイバーの曲がりの漏れを 0 より大きくする`,({params:e})=>w(e.fiberLeak,C.fiberLeak)>0)],O=i(`光ファイバー以外の素材でだけ効く。光ファイバーの毛は後の項目`,()=>!1),k={keys:Object.keys(C),defaults:C,normalize:e=>({fiberTint:w(e.fiberTint,C.fiberTint),fiberRim:w(e.fiberRim,C.fiberRim),fiberLeak:w(e.fiberLeak,C.fiberLeak),fiberBendRadius:w(e.fiberBendRadius,C.fiberBendRadius),fiberLeakWidth:w(e.fiberLeakWidth,C.fiberLeakWidth),fiberShadowClear:w(e.fiberShadowClear,C.fiberShadowClear),fiberExit:w(e.fiberExit,C.fiberExit),fiberExitWidth:w(e.fiberExitWidth,C.fiberExitWidth)}),style:(e,t)=>{let n=e;t.material={name:`fiber`,tint:n.fiberTint,rim:n.fiberRim,leak:n.fiberLeak,bendRadius:n.fiberBendRadius,leakWidth:n.fiberLeakWidth,shadowClear:n.fiberShadowClear,exit:n.fiberExit,exitWidth:n.fiberExitWidth}},dependencies:{fiberTint:E,fiberRim:E,fiberLeak:E,fiberBendRadius:D,fiberLeakWidth:D,fiberShadowClear:T,fiberExit:E,fiberExitWidth:E},coreGates:{hairWorks:[O]},notices:{stretchGroup:e=>e.webgl!==!1&&n.holds(e)&&w(e.params.fiberExit,C.fiberExit)>0?`光ファイバーでは出口の数も変える`:null},panels:[{slot:`material`,html:S}]};e({name:`fiber`,mesh:{stages:x},traits:{roundHair:!1,flow:!0,shadowClear:e=>e.shadowClear},ui:k});