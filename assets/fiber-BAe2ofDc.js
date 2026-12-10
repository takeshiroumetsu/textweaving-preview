import{St as e,a as t,i as n,k as r,l as i,o as a,s as o}from"./dependencies-DSMj8K3g.js";import"./frames-B2cZrUJy.js";function s(e,t,n){let r=e*n;if(!Number.isFinite(r)||!Number.isFinite(t)||t<=0)return 0;let i=r%t;if(i>=0)return i||0;let a=t+i;return a<t?a:0}var c=(e,t,n)=>`
uniform sampler2D uFiberPrefix;
uniform sampler2D uFiberPointPrefix;
uniform int uFiberScanStep;
uniform int uFiberPointCount;

ivec2 fiberTexel(int i) {
  return ivec2(i & ${t}, i >> ${n});
}

vec4 fiberLineEnds(int line) {
  return texelFetch(uLines, fiberTexel(${e} * line + 2), 0);
}

float fiberReadArc(sampler2D table, int i) {
  uvec4 b = uvec4(round(texelFetch(table, fiberTexel(i), 0) * 255.0));
  return uintBitsToFloat(b.x | (b.y << 8u) | (b.z << 16u) | (b.w << 24u));
}

float fiberPointArc(int p, float arc) {
  return uFiberPointCount > 0 ? fiberReadArc(uFiberPointPrefix, p) : arc;
}

// 線上の弧長と同じ表から、最後の点の弧長を取る。
float fiberArcLength(vec4 ends) {
  if (ends.z <= ends.y) return 0.0;
  int p = int(ends.z + 0.5);
  return fiberPointArc(p, texelFetch(uPoints, fiberTexel(3 * p), 0).w);
}
`,l=e=>`
uniform sampler2D uFiberPath;
uniform int uFiberOrderRow;
uniform int uFiberOrderCount;
uniform bool uFiberScanPoints;

int fiberPointLine(int p) {
  return int(texelFetch(uPoints, fiberTexel(3 * p + 1), 0).w + 0.5) >> 1;
}

float fiberScanPoint(int p) {
  if (p >= uFiberPointCount) return 0.0;
  if (uFiberScanStep == 0) {
    if (p == 0 || fiberPointLine(p - 1) != fiberPointLine(p)) return 0.0;
    vec3 at = texelFetch(uPoints, fiberTexel(3 * p), 0).xyz;
    vec3 prev = texelFetch(uPoints, fiberTexel(3 * (p - 1)), 0).xyz;
    return distance(at, prev);
  }
  float s = fiberReadArc(uFiberPrefix, p);
  int before = p - uFiberScanStep;
  if (before >= 0 && fiberPointLine(before) == fiberPointLine(p)) s += fiberReadArc(uFiberPrefix, before);
  return s;
}

float fiberScanOrder(ivec2 xy, int i) {
  if (i >= uFiberOrderCount) return 0.0;
  // 運針順の texel = (前の線、布の下の距離、区画の始まり、未使用)。
  vec3 route = texelFetch(uFiberPath, xy + ivec2(0, uFiberOrderRow), 0).xyz;
  float s = 0.0;
  if (uFiberScanStep == 0) {
    if (route.x >= 0.0) s = fiberArcLength(fiberLineEnds(int(route.x))) + route.y;
  } else {
    s = fiberReadArc(uFiberPrefix, i);
    int before = i - uFiberScanStep;
    if (before >= int(route.z)) s += fiberReadArc(uFiberPrefix, before);
  }
  return s;
}

vec4 fiberScan() {
  ivec2 xy = ivec2(gl_FragCoord.xy);
  int i = xy.x + xy.y * ${e};
  float s = uFiberScanPoints ? fiberScanPoint(i) : fiberScanOrder(xy, i);
  // WebGL2 の RGBA8 で float のビットを保つ。
  uint bits = floatBitsToUint(s);
  uvec4 bytes = (uvec4(bits) >> uvec4(0u, 8u, 16u, 24u)) & uvec4(255u);
  return vec4(bytes) / 255.0;
}
`;function u(e,t,n){let r=null,i,a=0,o=null;return(s,c,l)=>{if(e.activeTexture(n),l&&o)return e.bindTexture(e.TEXTURE_2D,o),e.activeTexture(e.TEXTURE0),o;if(r??=e.createFramebuffer(),!i){let t=e.createTexture(),n=e.createTexture();t&&n?i=[t,n]:(e.deleteTexture(t),e.deleteTexture(n))}if(!r||!i)return e.activeTexture(e.TEXTURE0),null;let u=Math.ceil(c/t);if(u>a){for(let n of i)e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,t,u,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);a=u}let d=e.isEnabled(e.DITHER);e.disable(e.DITHER),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.disable(e.SCISSOR_TEST),e.colorMask(!0,!0,!0,!0),e.bindFramebuffer(e.FRAMEBUFFER,r),e.viewport(0,0,t,u);let f=1;for(let t=0;t<c;t=t===0?1:2*t){let n=1-f;e.bindTexture(e.TEXTURE_2D,i[f]),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i[n],0),e.uniform1i(s,t),e.drawArrays(e.TRIANGLES,0,3),f=n}return e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.enable(e.DEPTH_TEST),d&&e.enable(e.DITHER),e.uniform1i(s,-1),o=i[f],e.bindTexture(e.TEXTURE_2D,o),e.activeTexture(e.TEXTURE0),o}}function d(e,t){if(e.length<1||e[0]!==0||e[e.length-1]!==t)return!1;for(let t=1;t<e.length;t+=1){let n=e[t];if(!Number.isInteger(n)||!(n>e[t-1]))return!1}return!0}function f(e,t,n){if(n!==`section`)return e>0?[[0,e]]:[];let r=[];if(d(t,e))for(let e=0;e+1<t.length;e+=1)r.push([t[e],t[e+1]]);else for(let t=0;t<e;t+=1)r.push([t,t+1]);return r}function p(e){let t=Math.floor(e.needles.length/4),n=new Uint8Array(t),r=new Int8Array(t).fill(1),i=new Float64Array(t),a=new Uint8Array(t),o=[],s=new Int32Array(t).fill(-1),c=[],{needles:l,lengths:u,order:d}=e,p=e=>Number.isInteger(e)&&e>=0&&e<t,m=e=>{let t=e<u.length?u[e]:0;return Number.isFinite(t)&&t>0?t:0};for(let[t,u]of f(d.length,e.starts,e.group)){let e=c.length,f=-1,h=0,g=0,_=0;for(let v=t;v<u;v+=1){let t=d[v];if(!p(t))continue;let u=l[4*t],y=l[4*t+1],b=l[4*t+2],x=l[4*t+3],S=0,C=0;if(f<0)a[t]=1,o.push({line:t,x:u,y});else{let e=Math.hypot(u-h,y-g),t=Math.hypot(b-h,x-g);S=+(t<e),C=S===1?t:e}let w=_+C;n[t]=S,r[t]=S===0?1:-1,i[t]=w,s[t]=c.length,c.push({prev:f,gap:C,start:e}),_=w+m(t),h=S===0?b:u,g=S===0?x:y,f=t}}return{entry:n,sign:r,s0:i,groupFirst:a,exits:o,position:s,steps:c}}var m=`// P355: 漏れの光の RGB = L·(1 − e^(−a/L))·色、L = 1/max_ch(色)(src/render/fiber.ts の fiberLeakColor と同じ式)。
vec3 fiberLeakColor(vec3 color, float amount) {
  float m = max(color.r, max(color.g, color.b));
  if (!(amount > 0.0) || !(m > 0.0)) return vec3(0.0);
  float limit = 1.0 / m;
  float x = amount / limit;
  // 1 − e^(−x): 小さい x は級数(桁落ちを避ける)。x が大きい(+∞ を含む)と e^(−x) → 0。
  float g = limit * (x < 1e-3 ? x * (1.0 - 0.5 * x) : 1.0 - exp(-min(x, 80.0)));
  return g * color;
}
`;function h(e){let t=e=>typeof e==`number`&&Number.isFinite(e)?e:0;return{fiber:[t(e.tint),t(e.rim),t(e.leak),0],leak:[t(e.bendRadius),t(e.leakWidth),t(e.exit),t(e.exitWidth)]}}var g=`// P358: 出口の光の形(src/render/fiber.ts の fiberExitProfile と同じ式)。
float fiberExitProfile(float x, float width) {
  if (isnan(x) || !(width > 0.0)) return 0.0;
  if (x <= 0.0) return 1.0;
  float t = min(x / width, 10.0);
  return exp(-t * t);
}
`,_=(e,t,n)=>`uniform vec4 uFiberLeak;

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
`,v=`flat out int vTuckGate;
`,y=`vec3 tangentAt(int q) {
`,b=`  vTuckGate = 0;
  if (uMode == `,x=`  tuckFrame(p, r, center, t, u, mark);
`,S=`  vWorld = world;
  vHeight = world.z;
}`;function C(e,t,n,r){for(let t of[v,y,b,x,S])if(e.split(t).length!==2)throw Error(`fiber vertex shader: anchor not unique: ${t}`);return e.replace(v,`${v}// P352: 光ファイバーの点ごとの曲がりの漏れ(半径あたり)。\nout float vLeak;\n// P358: 出口(グループの最初の線の入りの端の針の点)の (x, y, 自分の半径 r, 出口を持つ線なら 1・ほか 0) と、布の下の消し。\nflat out vec4 vExitAt;\nout float vExitFade;\n// 光の路の表(区画の最初の印、向き、運針順での番地、入りの端)。\nuniform sampler2D uFiberPath;\nuniform vec4 uFiberFlow;\nout float vFiberS;\n`).replace(y,`${c(t,n,r)}\n${_(t,n,r)}\n${y}`).replace(b,`  vLeak = 0.0;
  vExitAt = vec4(0.0);
  vExitFade = 0.0;
  vFiberS = 0.0;
  if (uFiberScanStep >= 0) {
    int k = gl_VertexID;
    gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
    return;\n  }\n${b}`).replace(x,`${x}  float fiberZ = center.z;\n`).replace(S,`  vWorld = world;
  vHeight = world.z;
  // P352: 点 p の弧長(沈めの前)で κ̄、閾、布の下の消し(潜りで下ろした中心の高さ。沈めの前)。
  vLeak = fiberLeakDensity(fiberKappaBar(p, c.w, r), r, uFiberLeak.x) * r * smoothstep(-r, 0.0, fiberZ);
  // P358: グループの最初の線(光の路の表の x)だけ、入りの端(w = 0 頭・1 尾)の針の点(その端の点の沈める前の xy。伸び縮みで
  // 動かない)と自分の半径を渡す。FS が針の点からの xy の距離の核で出口の光を置く(糸は針の点からほぼ真上へ立つので、弧長の核では
  // 上から見て針の点の 1 画素へ潰れる)。
  int fiberLine = tuckLineOf(p);
  vec4 fiberRoute = texelFetch(uFiberPath, fiberTexel(fiberLine), 0);
  vec4 fiberLe = fiberLineEnds(fiberLine);
  if (uFiberFlow.x > 0.0) {
    float s0 = fiberRoute.z < 0.0 ? 0.0 : fiberReadArc(uFiberPrefix, int(fiberRoute.z));
    float along = fiberPointArc(p, c.w) + (arc - c.w);
    vFiberS = s0 + (fiberRoute.y < 0.0 ? fiberArcLength(fiberLe) - along : along);
  }
  if (fiberRoute.x > 0.5 && r > 0.0) {
    int fiberEnd = fiberRoute.w > 0.5 ? int(fiberLe.z + 0.5) : int(fiberLe.y + 0.5);
    vExitAt = vec4(fetchPoint(fiberEnd * 3).xy, r, 1.0);
    vExitFade = smoothstep(-r, 0.0, fiberZ);
  }
}`)}var w=(e,t)=>`#version 300 es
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
// 粒の明るさ、位相、間隔、長さ(位相以降は px)。
uniform vec4 uFiberFlow;
uniform sampler2D uLines;
uniform sampler2D uPoints;

in vec3 vNormal;
in vec3 vWorld;
centroid in float vHeight;
in float vLeak;
flat in vec4 vExitAt;
in float vExitFade;
in float vFiberS;
out vec4 outColor;

${m}
${g}
${c(t.perLine,t.mask,t.shift)}
${l(t.width)}
void main() {
  if (uFiberScanStep >= 0) {
    outColor = fiberScan();
    return;
  }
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
  if (uFiberFlow.x > 0.0 && uFiberFlow.z > 0.0 && uFiberFlow.w > 0.0) {
    float a = mod(vFiberS + uFiberFlow.y, uFiberFlow.z);
    float d = min(a, uFiberFlow.z - a) / uFiberFlow.w;
    emit += uFiberFlow.x * exp(-d * d);
  }
  vec3 add = max(uFiber.y, 0.0) * (F * ground * body + vec3(gloss)) + fiberLeakColor(uColor, emit);
  outColor = vec4(add, 0.0);
}
`;function T(e){let{gl:t,lazySet:n,texels:r,passBegin:i,passEnd:a}=e,o=e.unit.index[1],c=e.unit.texture[1],l=e.unit.texture[2],d=e.unit.texture[0],f=u(t,r.width,l),m=u(t,r.width,l),g=C(e.vertexShader,r.perLine,r.mask,r.shift),_=w(e.clothMode,r),v,y=!1,b=n([[_,g]],e=>e,()=>{try{return[e.createProgram(_,void 0,g)]}catch{return null}}),x=()=>{if(v||y)return v;let n=b.poll();if(n===void 0)return;if(!n){y=!0;return}let r=e.passOf(n[0]),i=t.getUniformLocation(n[0],`uFiber`),a=t.getUniformLocation(n[0],`uFiberLeak`),s=t.getUniformLocation(n[0],`uFiberFlow`),c=t.getUniformLocation(n[0],`uFiberPath`),l=t.getUniformLocation(n[0],`uFiberPrefix`),u=t.getUniformLocation(n[0],`uFiberScanStep`),d=t.getUniformLocation(n[0],`uFiberOrderRow`),f=t.getUniformLocation(n[0],`uFiberOrderCount`),p=t.getUniformLocation(n[0],`uFiberPointPrefix`),m=t.getUniformLocation(n[0],`uFiberPointCount`),g=t.getUniformLocation(n[0],`uFiberScanPoints`);return r.applyMaterial=n=>{let r=h(n);t.uniform4f(i,r.fiber[0],r.fiber[1],r.fiber[2],0),t.uniform4f(a,r.leak[0],r.leak[1],r.leak[2],r.leak[3]),t.uniform1i(c,o),t.uniform1i(l,e.unit.index[2]),t.uniform1i(p,e.unit.index[0]),t.uniform1i(u,-1),t.uniform1i(m,0)},v={pass:r,body:i,leak:a,flow:s,scanStep:u,orderRow:d,orderCount:f,pointCount:m,scanPoints:g},v},S=null,T=0,E=0,D=0,O,k=(e,t)=>{let n=t.count;if(e.length!==4*n)return!1;for(let r=0;r<n;r+=1){let n=t.start[r],i=t.start[r+1]-1;if(i<n){if(e[4*r]!==0||e[4*r+1]!==0||e[4*r+2]!==0||e[4*r+3]!==0)return!1}else if(!Object.is(e[4*r],t.center[3*n])||!Object.is(e[4*r+1],t.center[3*n+1])||!Object.is(e[4*r+2],t.center[3*i])||!Object.is(e[4*r+3],t.center[3*i+1]))return!1}return!0},A=(e,n,i)=>{let a=e.count;if(S??=t.createTexture(),t.activeTexture(c),t.bindTexture(t.TEXTURE_2D,S),T===0&&S&&(t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)),n===void 0||n.l0.length!==a||a===0||!S)return t.activeTexture(t.TEXTURE0),!1;let o=typeof n.group==`string`?n.group:`all`,s=O;if(!(s!==void 0&&(i||s.order===n.order&&s.starts===n.starts&&s.l0===n.l0&&s.group===o&&k(s.needles,e)))){let i=new Float64Array(4*a);for(let t=0;t<a;t+=1){let n=e.start[t],r=e.start[t+1]-1;r>=n&&(i[4*t]=e.center[3*n],i[4*t+1]=e.center[3*n+1],i[4*t+2]=e.center[3*r],i[4*t+3]=e.center[3*r+1])}let s=p({needles:i,lengths:[],order:n.order,starts:n.starts,group:o});E=Math.ceil(a/r.width),D=s.steps.length;let c=E+Math.ceil(D/r.width),l=new Float32Array(r.width*c*4);for(let e=0;e<a;e+=1)l[4*e]=s.groupFirst[e],l[4*e+1]=s.sign[e],l[4*e+2]=s.position[e],l[4*e+3]=s.entry[e];let u=E*r.width*4;for(let e=0;e<D;e+=1){let{prev:t,gap:n,start:r}=s.steps[e],i=u+4*e;l[i]=t,l[i+1]=n,l[i+2]=r}c!==T&&(t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,r.width,c,0,t.RGBA,t.FLOAT,null),T=c),t.texSubImage2D(t.TEXTURE_2D,0,0,0,r.width,c,t.RGBA,t.FLOAT,l),O={order:n.order,starts:n.starts,l0:n.l0,group:o,needles:i}}return t.activeTexture(t.TEXTURE0),!0},j,M,N={plyNormal:!1},P=()=>{let n=M,r=j,o=A(n.items,n.play?.flow??n.items.flow,n.reuseGeometry),u=e.useWithUniforms(r.pass),p=h(n.style.material??{});o||t.uniform4f(r.leak,p.leak[0],p.leak[1],0,p.leak[3]);let{flowGain:g=0,flowSpeed:_=0,flowSpacing:v=0,flowLength:y=0}=n.style.material??{},b=v*n.width,x=y*n.width,S=null;if(o&&!n.style.band&&Number.isFinite(g)&&g>0&&Number.isFinite(b)&&b>0&&Number.isFinite(x)&&x>0){let e=n.play!==void 0&&!n.play.cameraOnly;if(e){let e=n.items.start[n.items.count];t.uniform1i(r.pointCount,e),t.uniform1i(r.scanPoints,1),S=m(r.scanStep,e,!1),t.uniform1i(r.scanPoints,0),S?(t.activeTexture(d),t.bindTexture(t.TEXTURE_2D,S),t.activeTexture(t.TEXTURE0)):t.uniform1i(r.pointCount,0)}n.reuseGeometry||(t.uniform1i(r.orderRow,E),t.uniform1i(r.orderCount,D));let i=(!e||S!==null)&&(D===0||f(r.scanStep,D,n.reuseGeometry)!==null),a=s(_*n.width,b,performance.now()/1e3);t.uniform4f(r.flow,i?g:0,a,b,x)}else t.uniform4f(r.flow,0,0,0,0);e.clothStage(),i(`tube`),t.useProgram(r.pass.program),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.enable(t.DEPTH_TEST),t.depthFunc(t.LESS),t.depthMask(!1),t.enable(t.BLEND);for(let i=0;i<2;i+=1){let a=i===1;a?t.blendFuncSeparate(t.ONE,t.ONE,t.ZERO,t.ONE):t.blendFuncSeparate(t.DST_COLOR,t.ZERO,t.ZERO,t.ONE),t.uniform4f(r.body,p.fiber[0],p.fiber[1],p.fiber[2],+!!a),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.uniform1i(u.mode,e.tubeMode),e.skipping()||t.drawElements(t.TRIANGLES,n.tubeCount,t.UNSIGNED_INT,0),t.disable(t.CULL_FACE),n.capCount>0&&(t.uniform1i(u.mode,e.capMode),e.skipping()||t.drawElements(t.TRIANGLES,n.capCount,t.UNSIGNED_INT,n.tubeCount*n.indexBytes))}t.depthMask(!0),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.bindVertexArray(null),t.activeTexture(c),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(l),t.bindTexture(t.TEXTURE_2D,null),S&&(t.activeTexture(d),t.bindTexture(t.TEXTURE_2D,null)),t.activeTexture(t.TEXTURE0),a(`tube`)},F={body:void 0};return{ready:()=>b.poll()!==void 0,animate:e=>{let{flowGain:t=0,flowSpeed:n=0}=e.material??{};return!e.band&&!y&&Number.isFinite(t)&&t>0&&Number.isFinite(n)&&n!==0},warm:()=>[()=>b.warm()!==void 0],begin:e=>(M=e,j=void 0,F.body=void 0,F),pass:()=>(j=x(),F.body=j?P:void 0,j?N:void 0),failed:()=>!e.isBandFrame()&&y}}var E=`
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
          <div class="control">
            <label for="fiber-flow-gain-control">光ファイバーの粒の明るさ</label>
            <input id="fiber-flow-gain-control" data-param="fiberFlowGain" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-flow-speed-control">光ファイバーの流れの速さ</label>
            <input id="fiber-flow-speed-control" data-param="fiberFlowSpeed" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-flow-spacing-control">光ファイバーの粒の間隔</label>
            <input id="fiber-flow-spacing-control" data-param="fiberFlowSpacing" type="number" step="any" />
          </div>
          <div class="control">
            <label for="fiber-flow-length-control">光ファイバーの粒の長さ</label>
            <input id="fiber-flow-length-control" data-param="fiberFlowLength" type="number" step="any" />
          </div>
`,D={fiberTint:.25,fiberRim:.35,fiberLeak:5,fiberBendRadius:3,fiberLeakWidth:2,fiberShadowClear:.5,fiberExit:1,fiberExitWidth:1.5,fiberFlowGain:2,fiberFlowSpeed:6,fiberFlowSpacing:30,fiberFlowLength:.8},O=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,k=[...t,o(`素材を光ファイバーにする`,({params:e})=>r(e)===`fiber`,[`material`])],A=[...k,n],j=[...A,a(`光ファイバーの曲がりの漏れを 0 より大きくする`,({params:e})=>O(e.fiberLeak,D.fiberLeak)>0)],M=[...A,a(`光ファイバーの粒の明るさを 0 より大きくする`,({params:e})=>O(e.fiberFlowGain,D.fiberFlowGain)>0)],N=i(`光ファイバー以外の素材でだけ効く。光ファイバーの毛は後の項目`,()=>!1),P={keys:Object.keys(D),defaults:D,normalize:e=>({fiberTint:O(e.fiberTint,D.fiberTint),fiberRim:O(e.fiberRim,D.fiberRim),fiberLeak:O(e.fiberLeak,D.fiberLeak),fiberBendRadius:O(e.fiberBendRadius,D.fiberBendRadius),fiberLeakWidth:O(e.fiberLeakWidth,D.fiberLeakWidth),fiberShadowClear:O(e.fiberShadowClear,D.fiberShadowClear),fiberExit:O(e.fiberExit,D.fiberExit),fiberExitWidth:O(e.fiberExitWidth,D.fiberExitWidth),fiberFlowGain:O(e.fiberFlowGain,D.fiberFlowGain),fiberFlowSpeed:O(e.fiberFlowSpeed,D.fiberFlowSpeed),fiberFlowSpacing:O(e.fiberFlowSpacing,D.fiberFlowSpacing),fiberFlowLength:O(e.fiberFlowLength,D.fiberFlowLength)}),style:(e,t)=>{let n=e;t.material={name:`fiber`,tint:n.fiberTint,rim:n.fiberRim,leak:n.fiberLeak,bendRadius:n.fiberBendRadius,leakWidth:n.fiberLeakWidth,shadowClear:n.fiberShadowClear,exit:n.fiberExit,exitWidth:n.fiberExitWidth,flowGain:n.fiberFlowGain,flowSpeed:n.fiberFlowSpeed,flowSpacing:n.fiberFlowSpacing,flowLength:n.fiberFlowLength}},dependencies:{fiberTint:A,fiberRim:A,fiberLeak:A,fiberBendRadius:j,fiberLeakWidth:j,fiberShadowClear:k,fiberExit:A,fiberExitWidth:A,fiberFlowGain:A,fiberFlowSpeed:M,fiberFlowSpacing:M,fiberFlowLength:M},coreGates:{hairWorks:[N]},notices:{stretchGroup:e=>e.webgl!==!1&&n.holds(e)&&O(e.params.fiberExit,D.fiberExit)>0?`光ファイバーでは出口の数も変える`:null},panels:[{slot:`material`,html:E}]};e({name:`fiber`,mesh:{stages:T},traits:{roundHair:!1,flow:!0,shadowClear:e=>e.shadowClear},ui:P});