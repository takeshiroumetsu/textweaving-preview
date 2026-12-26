import{Tt as e}from"./dependencies-BSh_OfzZ.js";import{a as t,o as n}from"./invert4-BGb-Wpc1.js";function r(){return typeof document>`u`||document.visibilityState===`visible`}var i;function a(){return r()?Promise.resolve():i??=new Promise(e=>{let t=()=>{r()&&(document.removeEventListener(`visibilitychange`,t),window.removeEventListener(`pageshow`,t),i=void 0,e())};document.addEventListener(`visibilitychange`,t),window.addEventListener(`pageshow`,t)})}function o(e){return!r()&&(a().then(e),!0)}var s=`textweaving.drawLog`,c=`textweaving.hiddenWork`,l=50,u=15e3,d=[`visibility`,`focus`,`visibleAt`,`sinceChange`,`gpu`,`lostAtCreate`,`hiddenWork`,`agent`],f=[`program`,`stage`,`fallback`,`layout`,`used`,`count`,`took`,`stack`,...d],p=new WeakMap,m=new WeakMap,h=new WeakSet,g=new WeakSet,_=[],v,y,b=0,x,S=!1,C=!1,w=!1,T,E=!1,D,O=0,k,ee=!1;function A(e){if(E)return;E=!0,D=r()?0:void 0;let t=null;try{t=sessionStorage.getItem(c),k=t??void 0}catch{}let n=()=>{O=performance.now(),r()&&(D??=O)},i=!1;window.addEventListener(`pagehide`,()=>{i=!0}),document.addEventListener(`visibilitychange`,()=>{if(n(),!(i||r())){k=[...new Set([...t?.split(` `).filter(e=>e===`warm`||e===`stitch`)??[],...e()])].join(` `)||`none`;try{sessionStorage.setItem(c,k)}catch{}}}),window.addEventListener(`pageshow`,e=>{e.persisted&&(i=!1),n()})}function te(){let e=navigator.userAgent,t=e.match(/(?:iPhone OS|CPU OS|Mac OS X) ([\d_]+)/);return[t?`${/iPhone|iPad|iPod/.test(e)?`iOS`:`macOS`} ${t[1].replaceAll(`_`,`.`)}`:e.match(/Android [\d.]+|Windows NT [\d.]+|Linux/)?.[0],e.match(/(?:Edg|Chrome|CriOS|Firefox|FxiOS)\/[\d.]+/)?.[0]??(e.includes(`Safari/`)?e.match(/Version\/([\d.]+)/)?.[0].replace(`Version/`,`Safari `)??`Safari`:void 0)].filter(Boolean).join(` `).slice(0,59)||`OS・ブラウザ不明`}function ne(e,t){p.has(e.canvas)&&m.set(e.canvas,{gpu:`context`,lostAtCreate:String(t)})}function j(e,t,n){let r=m.get(e.canvas);!r||r.gpu===`drawn`||r.gpu===`first-draw`&&t===`shader`||e.isContextLost()||(r.gpu=t,r.program=n)}function M(){try{let e=JSON.parse(sessionStorage.getItem(s)??`[]`);if(Array.isArray(e))return e.filter(e=>e&&typeof e.event==`string`&&typeof e.canvas==`string`&&typeof e.seconds==`string`&&typeof e.message==`string`&&f.every(t=>e[t]===void 0||typeof e[t]==`string`)&&(e.times===void 0||typeof e.times==`number`))}catch{}}function N(){if(!y){let e=M()??[];y=e.slice(-50),b=y.length,e.length>l&&re(y)}return y}function re(e){try{sessionStorage.setItem(s,JSON.stringify(e)),b=e.length}catch{}}function P(e){let t={...e,seconds:(performance.now()/1e3).toFixed(3)},n=N();n.push(t),n.length>l&&(n.shift(),b=Math.max(0,b-1)),t.times!==void 0&&(x=t),re(n),T?.update(t,!1)}var F=(e,t)=>{let n=performance.now(),r=window.setTimeout(()=>{P({event:`slow`,canvas:`敷き`,layout:e,message:`stitchLayout=${e} ${u/1e3} 秒で未完了`})},u),i=()=>window.clearTimeout(r);return t.addEventListener(`abort`,i,{once:!0}),r=>{if(i(),t.removeEventListener(`abort`,i),!r)return;let{used:a,count:o,fieldFailure:s}=r;if(!s&&o!==0&&e===`flat`)return;let c=((performance.now()-n)/1e3).toFixed(3);if(s){let{stage:e,reason:t}=s;P({event:`field`,canvas:e,stage:e,fallback:`flat`,message:`${t||`理由は不明`} → 平行`})}(o===0||e!==`flat`)&&P({event:`stitches`,canvas:`敷き`,layout:e,used:a,count:String(o),took:c,message:`stitchLayout=${e}${a===e?``:` → ${a}`} stitches=${o} (${c} 秒)`})}};function ie(e){try{return String(e)}catch{return`値を文字列にできない`}}function I(e,t,n){let r=t instanceof Error?t.message:n||ie(t),i=t instanceof Error&&typeof t.stack==`string`?t.stack.split(/\r?\n/).filter(e=>e.trim()):[];i.length&&i[0]===ie(t)&&i.shift();let a=i.slice(0,2).map(e=>e.trim()).join(`
`),o=N(),s=o.at(-1);s&&s===x&&s.event===e&&s.message===r&&s.stack===a?(s.times=(s.times??1)+1,re(o),T?.update(s,!0)):P({event:e,canvas:`頁`,message:r,stack:a,times:1})}function ae(e,t){_.push({key:e,value:t}),_.length>5&&_.shift()}function oe(e){let{material:t,stitchLayout:n}=e.params;v={material:t,stitchLayout:n,threads:e.items.length}}function se(e,t){p.set(e,t);let n=n=>{if(n.type===`webglcontextrestored`){g.delete(e);let t=m.get(e);if(t&&(t.gpu=`context`,t.program=void 0),h.delete(e))return}if(h.has(e))return;let r=n.statusMessage??``;n.type===`webglcontextlost`?L(e,r):P({event:n.type,canvas:t,message:r})};e.addEventListener(`webglcontextcreationerror`,n),e.addEventListener(`webglcontextlost`,n),e.addEventListener(`webglcontextrestored`,n)}function L(e,t=``){let n=p.get(e);if(!n||h.has(e)||g.has(e))return;g.add(e);let r=document.visibilityState,i=String(document.hasFocus()),a=D===void 0?void 0:(D/1e3).toFixed(3),o=((performance.now()-O)/1e3).toFixed(3),s=ee?void 0:te();ee=!0;let c=m.get(e),l=[t.slice(0,96),r,`focus=${i}`,a===void 0?``:`visible=${a}s`,`切替+${o}s`,c?.gpu,c?.lostAtCreate===void 0?``:`作成時喪失=${c.lostAtCreate===`true`?`有`:`無`}`,k===void 0?``:`裏=${k}`,s];for(let{key:e,value:t}of _)l.push(`${e}=${String(t).replace(/\s+/g,` `).slice(0,32)}`);if(v){let{material:e,stitchLayout:t,threads:n}=v;l.push(`material=${e}`,`stitchLayout=${t}`,`threads=${n}`)}P({event:`webglcontextlost`,canvas:n,...c,visibility:r,focus:i,visibleAt:a,sinceChange:o,hiddenWork:k,agent:s,message:l.filter(Boolean).join(` `)})}function ce(e){h.add(e)}function le(e){let t=e.canvas;return p.has(t)&&!h.has(t)&&!e.isContextLost()}function R(e,t,n,r){let i=p.get(e.canvas);if(!i||!le(e))return;let a=r?.slice(0,240).replace(/\s+/g,` `).trim();P({event:`shader`,canvas:i,program:t,message:a?`${n} ${a}`:n})}function ue(){let e=document.getElementById(`display-controls`),t=document.getElementById(`draw-unavailable`);if(!e||!t||T)return;let n=document.createElement(`ol`);n.id=`draw-log`,n.setAttribute(`role`,`list`);let r=document.createElement(`button`);r.type=`button`,r.textContent=`描きの記録を見せる`,r.setAttribute(`aria-controls`,n.id);let i=!1,a=document.createElement(`span`),o=()=>{let o=w||x!==void 0;o&&(i=!1);let s=o||S;t.hidden=!S,C&&!a.parentElement?(a.textContent=` Safari（ブラウザ）を完全に終えてから開き直すと、描けることがあります。`,t.append(a)):C||a.remove(),r.hidden=s||!n.childElementCount,n.hidden=!n.childElementCount||!(s||i),r.setAttribute(`aria-expanded`,String(i)),s||!n.childElementCount?(n.previousElementSibling!==t&&t.after(n),n.hidden||(n.scrollTop=n.scrollHeight)):n.parentElement!==e&&e.append(n)},s=new WeakMap,c=e=>{let{event:t,canvas:r,seconds:i,message:a,program:o,stage:c,fallback:l,layout:u,used:f,count:p,took:m,stack:h,times:g}=e,_=s.get(e)??document.createElement(`li`);_.dataset.event=t,_.dataset.canvas=r,_.dataset.seconds=i;for(let[e,t]of Object.entries({program:o,stage:c,fallback:l,layout:u,used:f,count:p,took:m,times:g}))t!==void 0&&(_.dataset[e]=String(t));for(let t of d)e[t]!==void 0&&(_.dataset[t]=e[t]);_.textContent=[`${i} 秒`,r,t,o,a,h?.replace(/\n/g,` · `),g!==void 0&&g>1?`× ${g}`:``].filter(Boolean).join(` `),_.parentElement||(s.set(e,_),n.append(_))};r.addEventListener(`click`,()=>{i=!i,o()});for(let e of N())c(e);n.childElementCount&&e.append(r),o(),T={show:o,update(t,i){n.childElementCount||e.append(r),c(t),!i&&n.childElementCount>l&&n.firstElementChild?.remove(),o()}},window.addEventListener(`error`,e=>I(`error`,e.error,e.message)),window.addEventListener(`unhandledrejection`,e=>I(`unhandledrejection`,e.reason)),window.addEventListener(`pageshow`,t=>{if(!t.persisted)return;let i=M();if(!i)return;let a=N().slice(b);y=[...i,...a].slice(-50),b=y.length-a.length,i.length+a.length>l&&re(y),y.length&&!r.isConnected&&e.append(r),y.length||r.remove(),n.replaceChildren();for(let e of y)c(e);o()})}function z(e){S!==e&&(S=e,T?.show())}function de(e){C=e,T?.show()}function fe(e){w!==e&&(w=e,T?.show())}var B=37297,pe=new WeakMap,me=new WeakSet,V=new WeakSet,H=new WeakMap,U=new WeakSet;function W(e,t){if(H.has(e))return;let n=new Map;H.set(e,n);let r=()=>{n.clear(),pe.delete(e)};e.canvas?.addEventListener?.(`webglcontextrestored`,r,{signal:t}),t?.addEventListener(`abort`,()=>{r(),H.delete(e)},{once:!0})}function G(e,t,n){let r=t===e.VERTEX_SHADER?H.get(e):void 0,i=r?.get(n);if(i)return i;let a=e.createShader(t);return a?(e.shaderSource(a,n),e.compileShader(a),r&&(r.set(n,a),U.add(a)),a):null}function K(e){return U.has(e)}function q(e,t){K(t)||e.deleteShader(t)}function J(e){let t=pe.get(e);return t===void 0&&(t=e.getExtension(`KHR_parallel_shader_compile`)!==null,pe.set(e,t)),t}function Y(e){return me.has(e)?!1:J(e)||V.has(e)}function X(e){me.add(e)}function he(e){return me.has(e)}function Z(e){V.add(e)}function ge(e){return V.has(e)&&!me.has(e)&&!J(e)}var _e=!1,ve;function ye(){if(_e)return!1;_e=!0;let e=()=>{_e=!1};return ve===void 0&&(ve=typeof MessageChannel==`function`?new MessageChannel:null,ve&&(ve.port1.onmessage=e)),ve?ve.port2.postMessage(0):setTimeout(e,0),!0}var Q=new WeakSet,be=new WeakMap,xe=new WeakSet;function Se(e,t){if(ge(e)){if(Q.has(t))return!0;if(!ye())return!1;if(e.getProgramParameter(t,e.LINK_STATUS)===!0)for(let n of be.get(t)??[])e.getShaderParameter(n,e.COMPILE_STATUS)||xe.add(t);return Q.add(t),!0}return e.getProgramParameter(t,B)===!0}function Ce(e,t,n,r,i){j(e,`shader`,i??`program`);let a=e.createProgram();if(!a)return null;let o=[];for(let[r,i]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=G(e,r,i);if(!t)break;o.push(t),e.attachShader(a,t)}if(o.length!==2){for(let t of o)q(e,t);return e.deleteProgram(a),null}return r(a),be.set(a,o.filter(e=>!K(e))),{program:a,shaders:o,name:i}}function we(e,t,n){let r=e.getShaderInfoLog(t);return R(e,n,`compile`,r),r}function Te(e,t,n){let r=e.getProgramInfoLog(t);return R(e,n,`link`,r),r}function Ee(e,t,n){le(e)&&we(e,t,n)}function De(e,t,n,r=[]){if(le(e)){for(let t of r)!K(t)&&!e.getShaderParameter(t,e.COMPILE_STATUS)&&we(e,t,n);Te(e,t,n)}}function Oe(e,t){return j(e,`shader`,t.name??`program`),!Y(e)||Se(e,t.program)}function ke(e,t){let{program:n,shaders:r,name:i=`program`}=t,a=``,o=e.getProgramParameter(n,e.LINK_STATUS);if(!o||xe.has(n)){let t=Q.has(n)?be.get(n)??r:r;for(let n of t)e.getShaderParameter(n,e.COMPILE_STATUS)||(a?Ee(e,n,i):a=`shader: ${we(e,n,i)??``}`);!o&&a&&De(e,n,i),a||=o?`shader: compile に失敗`:`program: ${Te(e,n,i)??``}`}for(let t of r)q(e,t);return a?(e.deleteProgram(n),{program:null,error:a}):{program:n,error:a}}function Ae(e,t){let n,r,i=()=>r===void 0&&n!=null,a=()=>{if(r!==void 0)return r;if(!Y(e))return r=t.sync(),r;if(n===void 0&&(n=t.start()),n===null)return r=null,r;if(!Oe(e,n))return;let{program:i,error:a}=ke(e,n);return n=void 0,i?(r=t.adopt(i),r):(t.failed?.(a),r=null,r)};return{poll:a,pending:i,settle:()=>(i()&&a(),!i()),peek:()=>r,reset:()=>{n=void 0,r=void 0}}}var je=.001,Me=Math.sqrt(3)/2,Ne=1e-4;function Pe(e){return!Number.isFinite(e)||!(e>0)?0:Math.tan(Math.min(e,Math.PI/2))}function Fe({z:e,elevation:t,size:n,dir:r,normal:i}){let a=Pe(n),o=Math.sin(t);if(!(e>0)||!Number.isFinite(e)||!(o>0)||!(a>0))return 0;let s=i.x*r.x+i.y*r.y,c=-i.x*r.y+i.y*r.x,l=e*a/o*Math.sqrt(c*c+s*s/(o*o));return Number.isFinite(l)?l:0}function Ie(e,t,n){if(!(e>0&&t>0&&n>0)||!Number.isFinite(n))return[0,0];let r=Me*(e*t/n);return[r,r/n]}var Le=e=>{let t=String(e);return/e/i.test(t)?e.toFixed(20).replace(/0+$/,``):t.includes(`.`)?t:`${t}.0`},Re=`
// P87: 画素(1×1 の箱)のうち、画面の向き (a, b)(|n.x|, |n.y|、a ≥ b)の座標が t より小さい部分の面積(台形の分布の累積)。
float pixelBelow(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  float mid = 0.5 * (a - b);
  if (t <= -lo) return 0.0;
  if (t >= lo) return 1.0;
  if (b < ${Le(Ne)}) return clamp(0.5 + t / a, 0.0, 1.0);
  if (t < -mid) return (t + lo) * (t + lo) / (2.0 * a * b);
  if (t > mid) return 1.0 - (lo - t) * (lo - t) / (2.0 * a * b);
  return 0.5 + t / a;
}
`,ze=`
// P125: 足跡の関数(src/render/footprint.ts と同じ式・同じ定数)。
const float PENUMBRA_W_MIN = ${Le(je)};${Re}\
// P125: pixelBelow の原始関数の t ≤ 0 の側。
float pixelBelowIntegralNeg(float t, float a, float b) {
  float lo = 0.5 * (a + b);
  if (t <= -lo) return 0.0;
  if (b < ${Le(Ne)}) {
    float h = clamp(0.5 + t / a, 0.0, 1.0);
    return 0.5 * a * h * h;
  }
  float mid = 0.5 * (a - b);
  if (t < -mid) {
    float u = t + lo;
    return u * u * u / (6.0 * a * b);
  }
  return b * b / (6.0 * a) + 0.5 * (t + mid) + (t - mid) * (t + mid) / (2.0 * a);
}
// P125: P(t) = ∫ pixelBelow。P(t) = t + P(−t)。
float pixelBelowIntegral(float t, float a, float b) {
  return t > 0.0 ? t + pixelBelowIntegralNeg(-t, a, b) : pixelBelowIntegralNeg(t, a, b);
}
// P125: 対ごとの差 P(c + w) − P(c − w)(場合を分けて桁落ちを避ける)。
float pairDifference(float c, float w, float a, float b) {
  float lo = 0.5 * (a + b);
  float minus = c - w;
  float plus = c + w;
  if (minus >= lo) return 2.0 * w;
  if (plus <= -lo) return 0.0;
  if (plus >= lo) return 2.0 * w - pixelBelowIntegral(w - c, a, b);
  if (minus <= -lo) return pixelBelowIntegral(plus, a, b);
  return pixelBelowIntegral(plus, a, b) - pixelBelowIntegral(minus, a, b);
}
// P125: 半影の被覆(箱 ⊗ 足跡 ⊗ 帯)。x は軸からの距離、r は帯の半幅、w は光源の像の箱の半幅(すべて device px)。
float penumbraCoverage(float x, float r, float w, float a, float b) {
  if (!(w >= PENUMBRA_W_MIN)) return pixelBelow(r - x, a, b) - pixelBelow(-r - x, a, b);
  float inner = pairDifference(r - x, w, a, b);
  float outer = pairDifference(-r - x, w, a, b);
  return clamp((inner - outer) / (2.0 * w), 0.0, 1.0);
}
`,Be=`
float plateFresnel(float ci, float eta) {
  if (eta == 1.0) return 0.0;
  float s2 = (1.0 - ci * ci) / (eta * eta);
  if (!(s2 < 1.0)) return 1.0;
  float ct = sqrt(1.0 - s2);
  float rs = (ci - eta * ct) / (ci + eta * ct);
  float rp = (eta * ci - ct) / (eta * ci + ct);
  return clamp(0.5 * (rs * rs + rp * rp), 0.0, 1.0);
}
float plateTransmittance(float cosI, float eta, float color, float tint) {
  float ci = clamp(cosI, 0.0, 1.0);
  float F = plateFresnel(ci, eta);
  if (!(F < 1.0)) return 0.0;
  float ct = sqrt(max(0.0, 1.0 - (1.0 - ci * ci) / (eta * eta)));
  float e = tint / max(ct, 1e-3);
  float absorb;
  if (color == 1.0 || e == 0.0) absorb = 1.0;
  else if (color > 0.0) absorb = pow(color, e);
  else absorb = 0.0;
  return clamp((1.0 - F) * (1.0 - F) * absorb, 0.0, 1.0);
}
`,Ve=1e30;function He(e){return typeof e!=`number`||!Number.isFinite(e)||!(e>0)?0:Math.min(e,Ve)}function Ue(e,t){let n=e.count>0?e.start[e.count]:0,r=t&&t.length>=n*3?t:new Float64Array(n*3),i=e.center,a=e.bandNormal;if(!a)return r.fill(0,0,n*3),r;for(let t=0;t<e.count;t+=1){let n=e.start[t],o=e.start[t+1]-1;for(let e=n;e<=o;e+=1){let t=e>n?e-1:e,s=e<o?e+1:e,c=Math.hypot(i[s*3]-i[t*3],i[s*3+1]-i[t*3+1],i[s*3+2]-i[t*3+2]),l=0,u=0,d=0;Number.isFinite(c)&&c>=1e-12&&(l=(a[s*3]-a[t*3])/c,u=(a[s*3+1]-a[t*3+1])/c,d=(a[s*3+2]-a[t*3+2])/c,Number.isFinite(l)&&Number.isFinite(u)&&Number.isFinite(d)||(l=0,u=0,d=0)),r[e*3]=l,r[e*3+1]=u,r[e*3+2]=d}}return r}var We=`
const float THICK_X_MAX = 1e6;
vec3 thickReach(float d, float vpp, float vb, vec3 etaC) {
  vec3 eta = max(etaC, vec3(1e-3));
  vec3 cosT = sqrt(clamp(vec3(1.0) - vec3(vpp) / (eta * eta), 0.0, 1.0));
  return min(vec3(d * abs(vb)) / (eta * max(cosT, vec3(1e-3))), vec3(THICK_X_MAX));
}
vec3 thickMask(float e, vec3 w, float delta) {
  vec3 overlap = min(vec3(e + 0.5 * delta), w) - vec3(max(e - 0.5 * delta, 0.0));
  return clamp(overlap, 0.0, delta) / delta;
}
// P149(D5): 長さの向きの横の進み x_T,c = clamp(−d·(Vp·T)/(η_c·max(cosθt_c, 1e-3)), ±X_MAX)(x_c を 2 乗しない)。
vec3 thickGhostOffset(float d, float vpp, float vt, vec3 etaC) {
  vec3 eta = max(etaC, vec3(1e-3));
  vec3 cosT = sqrt(clamp(vec3(1.0) - vec3(vpp) / (eta * eta), 0.0, 1.0));
  return clamp(vec3(-d * vt) / (eta * max(cosT, vec3(1e-3))), vec3(-THICK_X_MAX), vec3(THICK_X_MAX));
}
// P149: 裏の面の法線 N′ = normalize(N + S·x_T)。長さが 1e-9 以下か大きすぎる(有限でない)ときは N。
vec3 thickGhostNormal(vec3 n, vec3 slope, float xt) {
  vec3 g = n + slope * xt;
  float l = length(g);
  return (l > 1e-9 && l < 1e30) ? g / l : n;
}
float thickWallFresnel(float vb, float etaC) {
  float eta = max(etaC, 1e-3);
  if (eta == 1.0) return 0.0;
  float a = abs(vb);
  float ci = min(1.0, a / eta);
  float s2 = a < eta ? max(0.0, eta * eta - a * a) : 0.0;
  if (!(s2 < 1.0)) return 1.0;
  float ct = sqrt(1.0 - s2);
  float mu = 1.0 / eta;
  float rs = (ci - mu * ct) / (ci + mu * ct);
  float rp = (mu * ci - ct) / (mu * ci + ct);
  return clamp(0.5 * (rs * rs + rp * rp), 0.0, 1.0);
}
`,Ge=.5,Ke=.5,qe=0,Je=1,Ye=2,Xe=3;function Ze(e,t,n,r){let i=e.band,a=e.bandNormal,o=e.count>0&&i&&a?e.start[e.count]:0,s=Number.isFinite(t)?Math.max(0,t):0,c=He(n),l=0;if(o>0)for(let t=0;t<e.count;t+=1)l+=Math.max(0,e.start[t+1]-e.start[t]-1);let u=2*l*6,d=2*l*6,f={points:o,thickness:r&&r.thickness.length>=o?r.thickness:new Float64Array(o),position:r&&r.position.length>=24*o?r.position:new Float64Array(24*o),normal:r&&r.normal.length>=24*o?r.normal:new Float64Array(24*o),tangent:r&&r.tangent.length>=24*o?r.tangent:new Float64Array(24*o),across:r&&r.across.length>=8*o?r.across:new Float64Array(8*o),index:r&&r.index.length>=u+d?r.index:new Uint32Array(u+d),faceIndexCount:u,wallIndexCount:d};if(o===0||!i||!a)return f;let p=e.center,{thickness:m,position:h,normal:g,tangent:_,across:v,index:y}=f;v.fill(0,0,8*o);let b=e=>_[(qe*o+e)*6],x=e=>_[(qe*o+e)*6+1],S=e=>_[(qe*o+e)*6+2];for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let e=n;e<=r;e+=1){let t=e>n?e-1:e,i=e<r?e+1:e,a=p[i*3]-p[t*3],s=p[i*3+1]-p[t*3+1],c=p[i*3+2]-p[t*3+2],l=Math.hypot(a,s,c);l>1e-12&&Number.isFinite(l)?(a/=l,s/=l,c/=l):(a=1,s=0,c=0);let u=(qe*o+e)*6;_[u]=a,_[u+1]=s,_[u+2]=c}}for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let e=n;e<=r;e+=1){let t=c;if(c>0){let i=e>n?e-1:e,o=e<r?e+1:e,s=Math.hypot(p[o*3]-p[i*3],p[o*3+1]-p[i*3+1],p[o*3+2]-p[i*3+2]);if(s>=1e-12&&Number.isFinite(s)){let n=((b(o)-b(i))*a[e*3]+(x(o)-x(i))*a[e*3+1]+(S(o)-S(i))*a[e*3+2])/s;Number.isFinite(n)&&n>0&&(t=Math.min(c,Ge/n))}}m[e]=t}if(c>0){for(let e=n+1;e<=r;e+=1){let t=Math.hypot(p[e*3]-p[(e-1)*3],p[e*3+1]-p[(e-1)*3+1],p[e*3+2]-p[(e-1)*3+2]),n=m[e-1]+Ke*t;n<m[e]&&(m[e]=n)}for(let e=r-1;e>=n;--e){let t=Math.hypot(p[(e+1)*3]-p[e*3],p[(e+1)*3+1]-p[e*3+1],p[(e+1)*3+2]-p[e*3+2]),n=m[e+1]+Ke*t;n<m[e]&&(m[e]=n)}}}let C=(e,t,n,r,i)=>{e[t*3]=n,e[t*3+1]=r,e[t*3+2]=i},w=(e,t,n)=>{e[t*3]=e[n*3],e[t*3+1]=e[n*3+1],e[t*3+2]=e[n*3+2]},T=(e,t,n)=>(e*o+t)*2+n;for(let e=0;e<o;e+=1){let t=p[e*3],n=p[e*3+1],r=p[e*3+2],o=i[e*3]*s,c=i[e*3+1]*s,l=i[e*3+2]*s,u=a[e*3],d=a[e*3+1],f=a[e*3+2],v=m[e],y=b(e),E=x(e),D=S(e);for(let a=0;a<2;a+=1){let s=a===0?1:-1,p=T(Je,e,a),m=T(qe,e,a);C(h,p,t+s*o,n+s*c,Math.max(0,r+s*l)),C(h,m,t+s*o+v*u,n+s*c+v*d,Math.max(0,r+s*l+v*f)),C(g,p,u,d,f),C(g,m,u,d,f);let _=a===0?Ye:Xe;w(h,T(_,e,0),p),w(h,T(_,e,1),m);for(let t=0;t<2;t+=1)C(g,T(_,e,t),s*i[e*3],s*i[e*3+1],s*i[e*3+2])}for(let t=0;t<4;t+=1)for(let n=0;n<2;n+=1)C(_,T(t,e,n),y,E,D)}let E=0;for(let t of[qe,Je,Ye,Xe])for(let n=0;n<e.count;n+=1)for(let r=e.start[n];r+1<e.start[n+1];r+=1){let e=T(t,r,0),n=T(t,r,1),i=T(t,r+1,0),a=T(t,r+1,1);y[E]=e,y[E+1]=n,y[E+2]=i,y[E+3]=i,y[E+4]=n,y[E+5]=a,E+=6}return f}var Qe=1e6,$e=e=>Number.isInteger(e)?`${e}.0`:String(e),et=`
// float32 の有限の上限(比べの形の守り。isnan・isinf に頼らない)。
const float SHADOW_FLOAT_MAX = 3.4e38;

float shadowHypot(vec2 v) {
  float m = max(abs(v.x), abs(v.y));
  return m > 0.0 && m <= SHADOW_FLOAT_MAX ? m * length(v / m) : m;
}

float shadowLightImage(float z, vec2 n, vec4 penumbra) {
  float t = penumbra.x;
  float s = penumbra.y;
  if (!(z > 0.0) || !(z <= SHADOW_FLOAT_MAX) || !(s > 0.0) || !(t > 0.0)) return 0.0;
  float along = dot(n, penumbra.zw) / s;
  float across = -n.x * penumbra.w + n.y * penumbra.z;
  float b = (z * t / s) * sqrt(across * across + along * along);
  return b >= 0.0 ? b : 0.0;
}

float shadowBoxHalfWidth(float z, vec2 n, vec4 penumbra) {
  return ${$e(Me)} * shadowLightImage(z, n, penumbra);
}

float shadowBlurPx(float z, vec2 n, vec4 penumbra, float px) {
  return px > 0.0 ? min(shadowBoxHalfWidth(z, n, penumbra) * px, ${$e(Qe)}) : 0.0;
}

float shadowBlurWorld(float z, vec2 n, vec4 penumbra, float limit) {
  float w = min(shadowBoxHalfWidth(z, n, penumbra), limit);
  return w > 0.0 && w <= SHADOW_FLOAT_MAX ? w : 0.0;
}

float shadowHalfWidth(float r, float blur, float fringe, float side, bool inner, vec2 a, vec2 s, vec2 c) {
  float halfWidth = r + blur + fringe;
  if (blur > 0.0 && inner) {
    vec2 e1 = s - a;
    vec2 e2 = c - s;
    float turn = e1.x * e2.y - e1.y * e2.x;
    if (side * turn > 0.0) {
      float bend = shadowHypot(e1) * shadowHypot(e2) * shadowHypot(c - a) / (2.0 * abs(turn));
      halfWidth = min(halfWidth, max(r + fringe, bend));
    }
  }
  return halfWidth;
}
`,tt=`// P125: 影の被覆 = 硬い帯を画素の箱と光源の像の箱(半幅 vBlurPx)で畳んだ面積。w < PENUMBRA_W_MIN では edgeCoverage と同じ式。
float shadowCoverage() {
  vec2 grad = vec2(dFdx(vAcrossPx), dFdy(vAcrossPx));
  float gradLength = length(grad);
  vec2 axis = gradLength > 1e-6 ? abs(grad / gradLength) : vec2(1.0, 0.0);
  float wide = max(axis.x, axis.y);
  float thin = min(axis.x, axis.y);
  return penumbraCoverage(vAcrossPx, vRadiusPx, vBlurPx, wide, thin);
}`;function nt(e,t){let n=Math.cos(e),r=Math.sin(e),i=Math.cos(t),a=Math.sin(t);return new Float64Array([i,-a,0,n*a,n*i,-r,r*a,r*i,n])}function rt(e){return e===void 0||e.tilt===0&&e.turn===0&&(e.zoom===void 0||e.zoom===1)}function it(e){let t=Math.log2(e);if(!Number.isInteger(e)||e<1||!Number.isInteger(t)||t>30)throw Error(`表の texture の幅は正の整数の 2 の冪であること: ${e}`);return{mask:e-1,shift:t}}var at=7,ot=Float32Array.BYTES_PER_ELEMENT,st=`#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aAcross;
layout(location = 3) in float aDepth;
/** P122: 帯のガラスの影の、もとの帯の面の法線(items.bandNormal)。ガラスの影の draw の間だけ有効。 */
layout(location = 5) in vec3 aPlateNormal;

uniform mat4 uView;
uniform mat4 uProj;
/** P126: 1 のとき画面いっぱいの三角形(布が不透明でないときの影の混ぜ)。 */
uniform int uFill;

out vec3 vNormal;
out float vAcross;
out vec3 vPlateNormal;

void main() {
  vNormal = aNormal;
  vAcross = aAcross;
  vPlateNormal = aPlateNormal;
  if (uFill == 1) {
    int k = gl_VertexID;
    gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
    return;
  }
  vec4 clip = uProj * (uView * vec4(aPosition, 1.0));
  clip.z = (aDepth * 2.0 - 1.0) * clip.w;
  gl_Position = clip;
}`,ct=`#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aAcross;
layout(location = 3) in float aDepth;
layout(location = 4) in vec3 aTangent;

uniform mat4 uView;
uniform mat4 uProj;

out vec3 vNormal;
out float vAcross;
out vec3 vTangent;
out vec3 vWorld;

void main() {
  vNormal = aNormal;
  vAcross = aAcross;
  vTangent = aTangent;
  vWorld = aPosition;
  vec4 clip = uProj * (uView * vec4(aPosition, 1.0));
  clip.z = (aDepth * 2.0 - 1.0) * clip.w;
  gl_Position = clip;
}`,lt=1024,{mask:ut,shift:dt}=it(lt),ft=16384,pt=6,mt=`#version 300 es
precision highp float;
precision highp int;

uniform mat4 uView;
uniform mat4 uProj;
uniform int uFaceBase;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxValues;
uniform highp sampler2D uBoxCorners;
uniform highp sampler2D uBoxRange;
// P164: 厚みのガラスの FS の uThick(x 厚み・y 帯の半幅・z 'plate'・w 1 = 箱の枝)。不透明の箱の program では 0。
uniform vec4 uThick;

out vec3 vNormal;
out float vAcross;
out vec3 vPlateNormal;
out vec3 vTangent;
out vec3 vWorld;
out vec3 vSlope;
out vec2 vPlate;
flat out float vFace;
invariant gl_Position;

vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${ut}, texel >> ${dt}), 0);
}

void main() {
  int face = gl_InstanceID + uFaceBase;
  int i = gl_VertexID >> 1;
  int side = gl_VertexID & 1;
  vec3 b = boxTexel(uBoxPoints, 3 * i + 1).xyz;
  vec4 p2 = boxTexel(uBoxPoints, 3 * i + 2);
  // 角の番号 = 2·(表か) + (−b の側か)。表・裏の side 0 = +b の縁、壁の side 0 = 裏の辺・side 1 = 表の辺。
  bool wall = face >= 2;
  int minus = wall ? face - 2 : side;
  int lifted = wall ? side : (face == 0 ? 1 : 0);
  vec3 corner = boxTexel(uBoxCorners, 4 * i + 2 * lifted + minus).xyz;
  bool transmitting = uThick.w > 0.5;
  vNormal = wall ? (face == 2 ? b : -b) : (transmitting && face == 1 ? -p2.xyz : p2.xyz);
  float across0 = face == 0 || face == 2 ? 1.0 : -1.0;
  vAcross = transmitting ? (side == 0 ? across0 : -across0) : 0.0;
  vPlateNormal = p2.xyz;
  vTangent = boxTexel(uBoxValues, 2 * i).xyz;
  vWorld = corner;
  // P164: 厚み t_i は K0.w、S 裏 は (K1.w, K2.w, K3.w)、S 表 は Q1.xyz。
  float t = boxTexel(uBoxCorners, 4 * i).w;
  float hw = uThick.y;
  vPlate = wall ? vec2(0.5 * t, 2.0 * hw) : vec2(hw, t);
  vSlope = face == 0
    ? boxTexel(uBoxValues, 2 * i + 1).xyz
    : face == 1
      ? vec3(boxTexel(uBoxCorners, 4 * i + 1).w, boxTexel(uBoxCorners, 4 * i + 2).w, boxTexel(uBoxCorners, 4 * i + 3).w)
      : vec3(0.0);
  vFace = float(face);
  vec4 range = texelFetch(uBoxRange, ivec2(0, 0), 0);
  vec4 eye = uView * vec4(corner, 1.0);
  float depth;
  if (range.w > 0.0) {
    depth = p2.w + range.w * (0.5 - 0.45 * (range.x > 0.0 ? corner.z / range.x : 0.0));
  } else {
    float span = range.y - range.z;
    float scale = span > 1e-9 && span <= 3.4e38 ? 0.98 / span : 0.0;
    float mapped = scale == 0.0 ? 0.5 : 0.01 + (range.y - eye.z) * scale;
    depth = abs(mapped) <= 3.4e38 ? mapped : 0.5;
  }
  vec4 clip = uProj * eye;
  clip.z = (depth * 2.0 - 1.0) * clip.w;
  gl_Position = clip;
}`,ht=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,gt=`
const float BOX_FLOAT_MAX = 3.4e38;
out vec4 outColor;
vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${ut}, texel >> ${dt}), 0);
}
int boxFragmentTexel() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  return p.y * ${lt} + p.x;
}
// Math.hypot の写し(大きな成分の 2 乗で溢れない)。成分に有限でない数があれば有限でない数か NaN を返す。
float boxLength(vec3 v) {
  float m = max(max(abs(v.x), abs(v.y)), abs(v.z));
  return m > 0.0 && m <= BOX_FLOAT_MAX ? m * length(v / m) : m;
}
bool boxFinite3(vec3 v) {
  return abs(v.x) <= BOX_FLOAT_MAX && abs(v.y) <= BOX_FLOAT_MAX && abs(v.z) <= BOX_FLOAT_MAX;
}
`,_t=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform int uTexels;
uniform float uDepth;
uniform float uRho;
${gt}
vec3 boxCenter(int i) {
  return boxTexel(uBoxPoints, 3 * i).xyz;
}
vec3 boxTangent(int i, int first, int last) {
  int prev = i > first ? i - 1 : i;
  int next = i < last ? i + 1 : i;
  vec3 d = boxCenter(next) - boxCenter(prev);
  float l = boxLength(d);
  return l > 1e-12 && l <= BOX_FLOAT_MAX ? d / l : vec3(1.0, 0.0, 0.0);
}
void main() {
  int j = boxFragmentTexel();
  if (j >= uTexels) {
    outColor = vec4(0.0);
    return;
  }
  int i = j >> 1;
  vec4 p0 = boxTexel(uBoxPoints, 3 * i);
  int first = int(p0.w);
  int last = int(boxTexel(uBoxPoints, 3 * i + 1).w);
  int prev = i > first ? i - 1 : i;
  int next = i < last ? i + 1 : i;
  float l = boxLength(boxCenter(next) - boxCenter(prev));
  bool usable = l >= 1e-12 && l <= BOX_FLOAT_MAX;
  if ((j & 1) == 0) {
    float cap = uDepth;
    if (uDepth > 0.0 && usable) {
      vec3 N = boxTexel(uBoxPoints, 3 * i + 2).xyz;
      float kappa = dot(boxTangent(next, first, last) - boxTangent(prev, first, last), N) / l;
      if (kappa > 0.0 && kappa <= BOX_FLOAT_MAX) cap = min(uDepth, uRho / kappa);
    }
    outColor = vec4(boxTangent(i, first, last), cap);
  } else {
    vec3 s = vec3(0.0);
    if (usable) {
      vec3 v = (boxTexel(uBoxPoints, 3 * next + 2).xyz - boxTexel(uBoxPoints, 3 * prev + 2).xyz) / l;
      if (boxFinite3(v)) s = v;
    }
    float ds = i > first ? boxLength(p0.xyz - boxCenter(i - 1)) : 0.0;
    outColor = vec4(s, ds);
  }
}`,vt=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxValues;
uniform highp sampler2D uBoxSpan;
uniform int uCount;
uniform int uStride;
uniform float uSlope;
${gt}
void main() {
  int i = boxFragmentTexel();
  if (i >= uCount) {
    outColor = vec4(0.0);
    return;
  }
  if (uStride == 0) {
    outColor = vec4(boxTexel(uBoxValues, 2 * i).w, boxTexel(uBoxValues, 2 * i + 1).w, 0.0, 0.0);
    return;
  }
  int first = int(boxTexel(uBoxPoints, 3 * i).w);
  int last = int(boxTexel(uBoxPoints, 3 * i + 1).w);
  vec4 self = boxTexel(uBoxSpan, i);
  float t = self.x;
  float D = self.y;
  if (i - uStride >= first) {
    vec4 back = boxTexel(uBoxSpan, i - uStride);
    float reach = back.x + uSlope * self.y;
    if (reach < t) t = reach;
    D = self.y + back.y;
  }
  if (i + uStride <= last) {
    vec4 ahead = boxTexel(uBoxSpan, i + uStride);
    float reach = ahead.x + uSlope * ahead.y;
    if (reach < t) t = reach;
  }
  outColor = vec4(t, D, 0.0, 0.0);
}`,yt=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxSpan;
uniform int uTexels;
uniform float uHalfWidth;
${gt}
void main() {
  int j = boxFragmentTexel();
  if (j >= uTexels) {
    outColor = vec4(0.0);
    return;
  }
  int i = j >> 2;
  int k = j & 3;
  vec4 p0 = boxTexel(uBoxPoints, 3 * i);
  vec4 p1 = boxTexel(uBoxPoints, 3 * i + 1);
  vec3 N = boxTexel(uBoxPoints, 3 * i + 2).xyz;
  float t = boxTexel(uBoxSpan, i).x;
  float side = (k & 1) == 0 ? 1.0 : -1.0;
  vec3 corner = p0.xyz + side * (p1.xyz * uHalfWidth);
  if (k >= 2) corner += t * N;
  corner.z = max(0.0, corner.z);
  float w = t;
  if (k > 0) {
    int first = int(p0.w);
    int last = int(p1.w);
    int prev = i > first ? i - 1 : i;
    int next = i < last ? i + 1 : i;
    vec3 Np = boxTexel(uBoxPoints, 3 * prev + 2).xyz;
    vec3 Nn = boxTexel(uBoxPoints, 3 * next + 2).xyz;
    vec3 chord = boxTexel(uBoxPoints, 3 * next).xyz + boxTexel(uBoxSpan, next).x * Nn - (boxTexel(uBoxPoints, 3 * prev).xyz + boxTexel(uBoxSpan, prev).x * Np);
    float l = boxLength(chord);
    vec3 s = vec3(0.0);
    if (l >= 1e-12 && l <= BOX_FLOAT_MAX) {
      vec3 v = -(Nn - Np) / l;
      if (boxFinite3(v)) s = v;
    }
    w = k == 1 ? s.x : k == 2 ? s.y : s.z;
  }
  outColor = vec4(corner, w);
}`,$=32,bt=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxCorners;
uniform int uCount;
uniform vec4 uRow;
uniform int uFinal;
uniform float uSlotSign;
${gt}
void main() {
  ivec2 o = ivec2(gl_FragCoord.xy);
  float infinity = uintBitsToFloat(0x7f800000u);
  float z = 0.0;
  float hi = -infinity;
  float lo = infinity;
  for (int dy = 0; dy < ${$}; dy++) {
    int row = (o.y * ${$} + dy) * ${lt} + o.x * ${$};
    if (row >= uCount) break;
    for (int dx = 0; dx < ${$}; dx++) {
      int i = row + dx;
      if (i >= uCount) break;
      for (int k = 0; k < 4; k++) {
        vec3 p = boxTexel(uBoxCorners, 4 * i + k).xyz;
        if (p.z > z) z = p.z;
        float depth = dot(uRow.xyz, p) + uRow.w;
        if (depth > hi) hi = depth;
        if (depth < lo) lo = depth;
      }
    }
  }
  outColor = vec4(z, hi, lo, uFinal == 1 ? uSlotSign : 0.0);
}`,xt=`#version 300 es
precision highp float;
precision highp int;
uniform highp sampler2D uBoxStage;
uniform ivec2 uSize;
uniform int uFinal;
uniform float uSlotSign;
out vec4 outColor;
void main() {
  ivec2 o = ivec2(gl_FragCoord.xy);
  float infinity = uintBitsToFloat(0x7f800000u);
  float z = 0.0;
  float hi = -infinity;
  float lo = infinity;
  for (int dy = 0; dy < ${$}; dy++) {
    int y = o.y * ${$} + dy;
    if (y >= uSize.y) break;
    for (int dx = 0; dx < ${$}; dx++) {
      int x = o.x * ${$} + dx;
      if (x >= uSize.x) break;
      vec4 v = texelFetch(uBoxStage, ivec2(x, y), 0);
      if (v.x > z) z = v.x;
      if (v.y > hi) hi = v.y;
      if (v.z < lo) lo = v.z;
    }
  }
  outColor = vec4(z, hi, lo, uFinal == 1 ? uSlotSign : 0.0);
}`,St=`#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aAcross;
layout(location = 3) in float aDepth;

uniform mat4 uView;
uniform mat4 uProj;

out vec3 vNormal;
out float vAcross;
out vec3 vWorld;

void main() {
  vNormal = aNormal;
  vAcross = aAcross;
  vWorld = aPosition;
  vec4 clip = uProj * (uView * vec4(aPosition, 1.0));
  clip.z = (aDepth * 2.0 - 1.0) * clip.w;
  gl_Position = clip;
}`,Ct=`#version 300 es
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
uniform vec3 uRubber;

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
  float base = uAmbient + uDiffuse * max(0.0, dot(N, uLight));
  vec3 halfway = uLight + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-6 ? halfway / halfwayLength : V;
  float highlight = uRubber.x * pow(max(dot(N, halfway), 1e-6), uRubber.y);
  float facing = clamp(abs(dot(N, V)), 0.0, 1.0);
  float fresnel = 0.04 + 0.96 * pow(1.0 - facing, 5.0);
  float rim = uRubber.z * fresnel * base;
  vec3 shaded = clamp(surface.rgb * base + vec3(highlight + rim), 0.0, 1.0);
  float opacity = coverage * surface.a;
  outColor = vec4(shaded * opacity, opacity);
}`,wt=`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vPlateNormal;

uniform int uShadow;
/**
 * P122: 帯のガラスの影の板(η, Δη, tint, 1 = ガラスの影・0 = 標準の影)。ガラスの影の draw の間だけ w = 1(終われば 0 へ戻す)。
 */
uniform vec4 uPlate;
uniform vec4 uShadowColor;
uniform float uShadowAlpha;
/**
 * P126: 布の色と alpha。uShadow は 1 = 布が不透明な影(布からの混ぜ。描き手が MIN・MAX)、3 = 布が不透明でない影(alpha だけ。
 * 描き手が MAX で溜める)、2 = 画面いっぱいの混ぜ(alpha は布の alpha)、0 = 帯の面。
 */
uniform vec4 uCloth;
uniform vec4 uFront;
/** P73: 帯の裏の色(dot(N, 視線) < 0 の面)。 */
uniform vec4 uBack;
uniform vec3 uLight;
/** P52: 見る人の向き(世界の座標、V の 3 行目)。真上は (0, 0, 1)。 */
uniform vec3 uViewDir;
uniform float uAmbient;
uniform float uDiffuse;

out vec4 outColor;

// P126: 足跡の関数(src/render/footprint.ts の FOOTPRINT_GLSL をそのまま埋める)。
${ze}
// P122: 板の透過(src/render/plate.ts の PLATE_GLSL = plateTransmittance の写し)。
${Be}
/**
 * P122: 帯のガラスの影の τ_c(R・G・B)。帯の面の法線 N(0 なら +z)と光 L で cosθi = |N·L|、光の当たる面の色(N·L ≥ 0 なら表、
 * < 0 なら裏)、η_c = max(η + Δη·(−1, 0, +1), 1e-3)。標準の影(uPlate.w = 0)は 0。
 */
vec3 plateTau() {
  if (!(uPlate.w > 0.5)) return vec3(0.0);
  float normalLength = length(vPlateNormal);
  vec3 N = normalLength > 1e-9 ? vPlateNormal / normalLength : vec3(0.0, 0.0, 1.0);
  float nl = dot(N, uLight);
  vec3 surface = nl >= 0.0 ? uFront.rgb : uBack.rgb;
  float cosI = abs(nl);
  vec3 etaC = max(vec3(uPlate.x) + uPlate.y * vec3(-1.0, 0.0, 1.0), vec3(1e-3));
  return vec3(
    plateTransmittance(cosI, etaC.r, surface.r, uPlate.z),
    plateTransmittance(cosI, etaC.g, surface.g, uPlate.z),
    plateTransmittance(cosI, etaC.b, surface.b, uPlate.z));
}
// P126: 1 つの縁(座標 c より内側)を画素の箱と光源の像の箱(半幅 w)で畳んだ面積。2 つの縁の w が同じなら、内と外の差は
// penumbraCoverage と同じ。w < PENUMBRA_W_MIN では pixelBelow(丸の今の影の縁)。
float edgeInside(float c, float w, float a, float b) {
  if (!(w >= PENUMBRA_W_MIN)) return pixelBelow(c, a, b);
  return pairDifference(c, w, a, b) / (2.0 * w);
}

void main() {
  if (uShadow == 1 || uShadow == 3) {
    // P126: vAcross は影の帯の法線の向きの座標(世界の単位)、vNormal = (半幅 h, + の縁の w, − の縁の w)(世界の単位)。
    // 画面の勾配の長さ(1 device px あたりの世界の単位)で device px へ直す。uShadow は uniform なので dFdx も画素の組でそろう。
    vec2 grad = vec2(dFdx(vAcross), dFdy(vAcross));
    float perPx = length(grad);
    if (!(perPx > 1e-12)) discard;
    vec2 axis = abs(grad / perPx);
    float wide = max(axis.x, axis.y);
    float thin = min(axis.x, axis.y);
    float x = vAcross / perPx;
    float h = vNormal.x / perPx;
    float shadowCoverage = clamp(
      edgeInside(h - x, vNormal.y / perPx, wide, thin) - edgeInside(-h - x, vNormal.z / perPx, wide, thin), 0.0, 1.0);
    if (!(shadowCoverage > 0.0)) discard;
    // P122: 帯のガラスの影は channel ごとに (1 − τ_c) を掛ける(out_c = ρ_c(1 − κ′·cov·(1 − τ_c)))。標準の影は τ = 0。
    vec3 tau = plateTau();
    vec3 shadowOpacity = shadowCoverage * uShadowColor.a * uShadowAlpha * (vec3(1.0) - tau);
    if (uShadow == 1) {
      // 布が不透明: 布の色を影の色へ 濃さ × 被覆 だけ混ぜた色(描き手が MIN・MAX で合わせる)。
      outColor = vec4(mix(uCloth.rgb, uShadowColor.rgb, shadowOpacity), 1.0);
    } else {
      // 布が不透明でない(uShadow 3): alpha だけに出す(描き手が MAX で被覆の最大を溜め、後で 1 度だけ混ぜる)。
      // alpha は 1 枚なので、ガラスの影は channel の平均で近似する(τ = 0 では標準と同じ)。
      outColor = vec4(0.0, 0.0, 0.0, (shadowOpacity.r + shadowOpacity.g + shadowOpacity.b) / 3.0);
    }
    return;
  }
  if (uShadow == 2) {
    // P126: 画面いっぱいの三角形(溜めた alpha の割合で影の色を 1 度だけ混ぜ、alpha を布の alpha へ戻す)。
    outColor = vec4(uShadowColor.rgb, uCloth.a);
    return;
  }
  // 縁の anti-aliasing: 幅の向きの座標 across(縁で ±1)の 1 画素あたりの変化で縁をぼかす。
  float edge = max(fwidth(vAcross), 1e-6);
  float coverage = clamp((1.0 - abs(vAcross)) / edge, 0.0, 1.0);
  if (coverage <= 0.0) discard;
  float normalLength = length(vNormal);
  vec3 normal = normalLength > 1e-9 ? vNormal / normalLength : vec3(0.0, 0.0, 1.0);
  // P52: 見る人に見える面の向き(裏が見える所では N を視線の側へ返す。真上では視線 = +z で今の normal.z < 0 と同じ)。
  // P73: 裏が見える所は帯の裏の色で塗る。
  vec4 surface = uFront;
  if (dot(normal, uViewDir) < 0.0) {
    normal = -normal;
    surface = uBack;
  }
  float diffuse = max(0.0, dot(normal, uLight));
  // 丸の標準と同じ形の明るさ(拡散だけ。P107 で照りを外した)。
  float brightness = uAmbient + uDiffuse * diffuse;
  float opacity = coverage * surface.a;
  outColor = vec4(surface.rgb * brightness * opacity, opacity);
}`;function Tt(e,t=st,n=wt,r,i=`band/plain`){j(e,`shader`,i);let a=(t,n)=>{let a=G(e,t,n);if(!a)throw Error(`Unable to create WebGL band shader`);if(!e.getShaderParameter(a,e.COMPILE_STATUS)){let t=we(e,a,i)??`WebGL band shader compilation failed`;throw q(e,a),r?.add(n),Error(t)}return a},o=a(e.VERTEX_SHADER,t),s;try{s=a(e.FRAGMENT_SHADER,n)}catch(t){throw q(e,o),t}let c=e.createProgram();if(!c)throw q(e,o),e.deleteShader(s),Error(`Unable to create WebGL band program`);if(e.attachShader(c,o),e.attachShader(c,s),e.linkProgram(c),q(e,o),e.deleteShader(s),!e.getProgramParameter(c,e.LINK_STATUS)){let t=Te(e,c,i)??`WebGL band program link failed`;throw e.deleteProgram(c),Error(t)}return c}function Et(e,t,n,r){j(e,`shader`,r);let i=G(e,e.VERTEX_SHADER,t),a=G(e,e.FRAGMENT_SHADER,n),o=i&&a?e.createProgram():null;if(!i||!a||!o)throw i&&q(e,i),a&&e.deleteShader(a),Error(`Unable to create WebGL band program`);return e.attachShader(o,i),e.attachShader(o,a),e.linkProgram(o),{name:r,program:o,vertex:i,fragment:a,vertexSource:t,fragmentSource:n}}function Dt(e,t,n,r){j(e,`shader`,r);let{program:i,vertex:a,fragment:o}=t,s=e.getProgramParameter(i,e.LINK_STATUS),c=``;if(!s){for(let[i,s]of[[a,t.vertexSource],[o,t.fragmentSource]])e.getShaderParameter(i,e.COMPILE_STATUS)||(n.add(s),c?Ee(e,i,r):c=we(e,i,r)??``);c?De(e,i,r):c=Te(e,i,r)??``}if(q(e,a),e.deleteShader(o),!s)throw e.deleteProgram(i),Error(c||`WebGL band program link failed`);return i}function Ot(e,t){q(e,t.vertex),e.deleteShader(t.fragment),e.deleteProgram(t.program)}var kt=t=>e(t)?.band?.opaque,At=e=>kt(e)!==void 0,jt=e=>e.vertex===`tangent`?ct:St,Mt=e=>e.fragment===`core-rubber`?Ct:e.fragment,Nt=Math.PI/4,Pt=-Math.SQRT1_2,Ft=-Math.SQRT1_2,It=1.5,Lt=1e6,Rt=1e30,zt=e=>Number.isInteger(e)?`${e}.0`:String(e),Bt=`#version 300 es
precision highp float;
precision highp int;
layout(location = 5) in vec3 aPlateNormal;

uniform mat4 uView;
uniform mat4 uProj;
uniform highp sampler2D uBoxPoints;
uniform highp sampler2D uBoxCorners;
uniform highp sampler2D uBoxRange;
uniform vec4 uShadowLight;
uniform vec4 uShadowLens;

out vec3 vNormal;
out float vAcross;
out vec3 vPlateNormal;
// 影の頂点の世界の位置 (x, y, 0)(既定の帯の FS は読まない。transform feedback の網が読む)。
out vec3 vWorld;

// SHADOW_SHIFT_MAX(TS の同名の定数 1e30)。
const float SHADOW_SHIFT_MAX = 1e30;

// P240(issue #464): 影の帯の式(SHADOW_FLOAT_MAX・shadowHypot・光源の像・半影の箱の半幅・帯の半幅と曲がりの内側の抑え)は
// src/render/shadowBand.ts の SHADOW_BAND_GLSL をそのまま埋める(糸の影の VS と 1 か所の式)。
${et}

vec4 boxTexel(highp sampler2D table, int texel) {
  return texelFetch(table, ivec2(texel & ${ut}, texel >> ${dt}), 0);
}
// 角 k(0 = 裏 +b・1 = 裏 −b・2 = 表 +b・3 = 表 −b)を光で布へ落とした点 (x, y) と、その角の z。
vec3 dropped(int i, int k) {
  vec3 p = boxTexel(uBoxCorners, 4 * i + k).xyz;
  float offset = p.z == 0.0 ? 0.0 : p.z / uShadowLight.z;
  return vec3(p.xy - uShadowLight.xy * offset, p.z);
}
// d = 0 の影の縁の 2 点(裏の角)の中点。
vec2 center0(int i) {
  return 0.5 * (dropped(i, 0).xy + dropped(i, 1).xy);
}
// 影の中心線の接線の左の法線(接線が無ければ + の縁への向き、それも無ければ (0, 1))。
vec2 leftNormal(vec2 before, vec2 after, vec2 center, vec2 plus) {
  vec2 t = after - before;
  float l = shadowHypot(t);
  if (l > 1e-12) return vec2(-t.y / l, t.x / l);
  vec2 e = plus - center;
  float el = shadowHypot(e);
  return el > 1e-12 ? e / el : vec2(0.0, 1.0);
}
void pick(vec3 q, vec2 c, vec2 n, inout float hi, inout float lo, inout vec3 plus, inout vec3 minus) {
  float a = dot(q.xy - c, n);
  if (a > hi) {
    hi = a;
    plus = q;
  }
  if (a < lo) {
    lo = a;
    minus = q;
  }
}
// 点 j の影の縁の 2 点(4 隅の影のうち n₀ の向きの最大・最小。z はその角の高さ)。
void edgesOf(int j, int first, int last, out vec3 plus, out vec3 minus) {
  int prev = j > first ? j - 1 : j;
  int next = j < last ? j + 1 : j;
  vec3 e0 = dropped(j, 0);
  vec2 c = 0.5 * (e0.xy + dropped(j, 1).xy);
  vec2 n = leftNormal(center0(prev), center0(next), c, e0.xy);
  if (dot(e0.xy - c, n) < 0.0) n = -n;
  float infinity = uintBitsToFloat(0x7f800000u);
  float hi = -infinity;
  float lo = infinity;
  plus = e0;
  minus = e0;
  pick(e0, c, n, hi, lo, plus, minus);
  pick(dropped(j, 2), c, n, hi, lo, plus, minus);
  pick(dropped(j, 1), c, n, hi, lo, plus, minus);
  pick(dropped(j, 3), c, n, hi, lo, plus, minus);
}
// 布の上の点 at での、向き n の 1 世界単位あたりの device px(投影の微分)。
float pixelsPerWorld(vec2 at, vec2 n) {
  vec4 p = uProj * (uView * vec4(at, 0.0, 1.0));
  vec4 d = uProj * (uView * vec4(n, 0.0, 0.0));
  float cw = max(p.w, 1e-6);
  vec2 s = vec2(
    (d.x * cw - p.x * d.w) / (cw * cw) * 0.5 * uShadowLens.z,
    (d.y * cw - p.y * d.w) / (cw * cw) * 0.5 * uShadowLens.w);
  float ppw = shadowHypot(s);
  return ppw >= 0.0 && ppw <= SHADOW_FLOAT_MAX ? ppw : 0.0;
}

void main() {
  int i = gl_VertexID >> 1;
  int side = gl_VertexID & 1;
  vPlateNormal = aPlateNormal;
  vec4 p0 = boxTexel(uBoxPoints, 3 * i);
  int first = int(p0.w);
  int last = int(boxTexel(uBoxPoints, 3 * i + 1).w);
  int prev = i > first ? i - 1 : i;
  int next = i < last ? i + 1 : i;
  vec3 prevPlus;
  vec3 prevMinus;
  vec3 plus;
  vec3 minus;
  vec3 nextPlus;
  vec3 nextMinus;
  edgesOf(prev, first, last, prevPlus, prevMinus);
  edgesOf(i, first, last, plus, minus);
  edgesOf(next, first, last, nextPlus, nextMinus);
  vec2 before = 0.5 * (prevPlus.xy + prevMinus.xy);
  vec2 c = 0.5 * (plus.xy + minus.xy);
  vec2 after = 0.5 * (nextPlus.xy + nextMinus.xy);
  vec2 left = leftNormal(before, after, c, plus.xy);
  float h = dot(plus.xy - c, left);
  vec2 n = (h < 0.0 ? -1.0 : 1.0) * left;
  h = abs(h) <= SHADOW_FLOAT_MAX ? abs(h) : 0.0;
  float ppw = pixelsPerWorld(c, n);
  float fringe = ppw > 0.0 ? min(${zt(It)} / ppw, SHADOW_SHIFT_MAX) : 0.0;
  float blurLimit = ppw > 0.0 ? min(${zt(Lt)} / ppw, SHADOW_SHIFT_MAX) : SHADOW_SHIFT_MAX;
  // 光 = (tan 光源の大きさ, sin 仰角, 光の水平の向き x, y)(SHADOW_BAND_GLSL の penumbra の並び)。
  vec4 penumbra = vec4(uShadowLens.xy, uShadowLight.xy);
  float wPlus = shadowBlurWorld(plus.z, n, penumbra, blurLimit);
  float wMinus = shadowBlurWorld(minus.z, n, penumbra, blurLimit);
  float outward = side == 0 ? 1.0 : -1.0;
  float w = side == 0 ? wPlus : wMinus;
  vec2 o = outward * n;
  // 帯の半幅 h + w + fringe と、曲がりの内側の抑え(3 点の外接円の半径。h + fringe より狭めない。線の端の点は抑えない)。
  float ext = shadowHalfWidth(h, w, fringe, dot(o, left), i > first && i < last, before, c, after);
  vec2 at = (side == 0 ? plus.xy : minus.xy) + o * (ext - h);
  vNormal = vec3(h, wPlus, wMinus);
  vAcross = outward * ext;
  vec4 range = texelFetch(uBoxRange, ivec2(0, 0), 0);
  float depth = boxTexel(uBoxPoints, 3 * i + 2).w + 0.5 * abs(range.w);
  vWorld = vec3(at, 0.0);
  vec4 clip = uProj * (uView * vec4(vWorld, 1.0));
  clip.z = (depth * 2.0 - 1.0) * clip.w;
  gl_Position = clip;
}`,Vt=[_t,vt,yt,bt,xt];function Ht(r,i=!1){let a=r.getExtension(`KHR_parallel_shader_compile`)!==null||ge(r),o=(e,t)=>{let n=r.getUniformLocation(e,t);if(n===null)throw Error(`WebGL band uniform ${t} is unavailable`);return n},s=e=>{let t=t=>o(e,t);return{program:e,view:t(`uView`),proj:t(`uProj`),shadow:t(`uShadow`),shadowColor:t(`uShadowColor`),shadowAlpha:t(`uShadowAlpha`),cloth:t(`uCloth`),fill:t(`uFill`),front:t(`uFront`),back:t(`uBack`),light:t(`uLight`),viewDir:t(`uViewDir`),ambient:t(`uAmbient`),diffuse:t(`uDiffuse`),plate:t(`uPlate`)}},c=i?void 0:s(Tt(r)),l=r.createVertexArray(),u=r.createBuffer(),d=r.createBuffer(),f=r.createBuffer();if(!l||!u||!d||!f)throw Error(`Unable to create WebGL band buffers`);r.bindVertexArray(l),r.bindBuffer(r.ARRAY_BUFFER,u),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,d);for(let e=0;e<4;e+=1)r.enableVertexAttribArray(e);r.bindVertexArray(null);let p=new Float32Array,m=new Float32Array,h=new Float64Array,g=new Float64Array,_=new Float32Array(16),v=new Float32Array(16),y=0,b=-1,x=-1,S,C=e=>{let t=at*ot,n=e*t;r.bindBuffer(r.ARRAY_BUFFER,u),r.vertexAttribPointer(0,3,r.FLOAT,!1,t,n),r.vertexAttribPointer(1,3,r.FLOAT,!1,t,n+3*ot),r.vertexAttribPointer(2,1,r.FLOAT,!1,t,n+6*ot),r.bindBuffer(r.ARRAY_BUFFER,f),r.vertexAttribPointer(3,1,r.FLOAT,!1,ot,e*ot)},w=new Map,T=new Set,E=(e,t)=>`${e}\u0000${t}`,D=(e,t,n)=>{let i=E(e,t);if(!(w.has(i)||T.has(e)||T.has(t)))try{w.set(i,Et(r,e,t,n))}catch{}},O=(e,t,n)=>{let i=E(e,t),a=w.get(i);if(a)return w.delete(i),Dt(r,a,T,n);if(T.has(e)||T.has(t))throw Error(`WebGL band shader compilation failed`);return Tt(r,e,t,T,n)},k=(e,t,n)=>{let i=E(e,t),a=w.get(i);return a?(w.delete(i),Dt(r,a,T,n)):Tt(r,e,t,void 0,n)},ee=()=>(c??=s(k(st,wt,`band/plain`)),c),A=(e,t)=>{let n=E(e,t),i=w.get(n);i&&(w.delete(n),Ot(r,i))},te=new Float32Array,ne=(e,t,n)=>({program:n,view:t(`uView`),proj:t(`uProj`),front:t(`uFront`),back:t(`uBack`),light:e.unlit?void 0:t(`uLight`),eye:t(`uEye`),ambient:e.unlit?void 0:t(`uAmbient`),diffuse:e.unlit?void 0:t(`uDiffuse`),locs:e.uniforms.map(t)}),M=new Map,N=new Set,re=e=>{if(e===void 0)return;let t=kt(e);if(!t)return;let n=M.get(e);if(n||N.has(e))return n;let i;try{i=k(jt(t),Mt(t),`band/${e}`)}catch{N.add(e);return}let a;if(t.tangent){let t=r.createBuffer();if(!t){r.deleteProgram(i),N.add(e);return}a=t}let s;try{s=ne(t,e=>o(i,e),i)}catch{a&&r.deleteBuffer(a),r.deleteProgram(i),N.add(e);return}return a&&(s.tangentBuffer=a),M.set(e,s),s},P=e=>e!==void 0&&M.has(e),F=e=>N.has(e),ie=e=>e&&re(e.name)?e.name:`standard`,I=0,ae=-1,oe=new Float64Array,se=new Float64Array,L=new Float64Array,ce=new Float64Array,le=!1,R=(e,t,n)=>{for(let r=0;r<n;r+=1)if(!Object.is(e[r],t[r]))return!1;return!0},ue=(e,t,n)=>{let r=e.length>=n?e:new Float64Array(n);for(let e=0;e<n;e+=1)r[e]=t[e];return r},z=e=>{let t=e.count>0?e.start[e.count]:0,n=e.band,r=e.bandNormal,i=n!==void 0&&r!==void 0;ae===e.count&&le===i&&R(oe,e.start,e.count+1)&&R(se,e.center,t*3)&&(!i||R(L,n,t*3)&&R(ce,r,t*3))||(I+=1,ae=e.count,le=i,oe=ue(oe,e.start,e.count+1),se=ue(se,e.center,t*3),i&&(L=ue(L,n,t*3),ce=ue(ce,r,t*3)))},de=0,fe,B=-1,pe=e=>{B!==de&&(B=de,z(e))},me=!1,V,H=!1,U,W=!1,G,K=!1,q=new Map,J=new Set,Y=(e,t,n)=>{let i;try{i=O(mt,t,e)}catch{return}try{return n(e=>o(i,e),i)}catch{r.deleteProgram(i);return}},X=e=>({faceBase:e(`uFaceBase`),points:e(`uBoxPoints`),values:e(`uBoxValues`),corners:e(`uBoxCorners`),range:e(`uBoxRange`)}),he=()=>(U||W||(U=Y(`band/box/plain`,wt,(e,t)=>({program:t,view:e(`uView`),proj:e(`uProj`),shadow:e(`uShadow`),shadowColor:e(`uShadowColor`),shadowAlpha:e(`uShadowAlpha`),cloth:e(`uCloth`),front:e(`uFront`),back:e(`uBack`),light:e(`uLight`),viewDir:e(`uViewDir`),ambient:e(`uAmbient`),diffuse:e(`uDiffuse`),box:X(e)})),W=!U),U),Z=e=>(t,n)=>({...ne(e,t,n),box:X(t)}),_e=()=>(G||K||(G=Y(`band/box/rubber`,Ct,Z({uniforms:[`uRubber`]})),K=!G),G),ve=e=>{let t=kt(e);if(!t)return;if(t.fragment===`core-rubber`)return _e();let n=q.get(e);if(n||J.has(e))return n;let r=Y(`band/box/${e}`,t.fragment,Z(t));return r?q.set(e,r):J.add(e),r},ye=e=>kt(e)?.fragment===`core-rubber`?G:q.get(e),Q=e=>kt(e)?.fragment===`core-rubber`?G!==void 0||K:q.has(e)||J.has(e),be,xe=!1,Ce=()=>{if(be||xe)return be;let e;try{e=O(Bt,wt,`band/box/shadow`)}catch{xe=!0;return}let t=t=>o(e,t);try{be={program:e,view:t(`uView`),proj:t(`uProj`),shadow:t(`uShadow`),shadowColor:t(`uShadowColor`),shadowAlpha:t(`uShadowAlpha`),cloth:t(`uCloth`),front:t(`uFront`),back:t(`uBack`),light:t(`uLight`),viewDir:t(`uViewDir`),ambient:t(`uAmbient`),diffuse:t(`uDiffuse`),plate:t(`uPlate`),points:t(`uBoxPoints`),corners:t(`uBoxCorners`),range:t(`uBoxRange`),shadowLight:t(`uShadowLight`),shadowLens:t(`uShadowLens`)}}catch{r.deleteProgram(e),xe=!0;return}return be},we=(e,t=!1,n=[])=>{let r=(e,t)=>{n.push([e,t])},i=e===null?void 0:kt(e);if(i&&e!==null&&!Q(e)&&r(mt,Mt(i)),e===`standard`&&!U&&!W&&r(mt,wt),e!==`standard`||t||G||K||r(mt,Ct),!V&&!H)for(let e of Vt)r(ht,e);return!be&&!xe&&r(Bt,wt),n},Te=(e,t=!1,n)=>{for(let[r,[i,a]]of we(e,t,n).entries())D(i,a,`band/box/${r+1}`)},Ee=e=>{let t=[],n=e===null?void 0:kt(e);if(n&&e!==null&&!Q(e)&&t.push([mt,Mt(n)]),e===`standard`&&!U&&!W&&t.push([mt,wt]),!V&&!H)for(let e of Vt)t.push([ht,e]);return!be&&!xe&&t.push([Bt,wt]),t},De=e=>{for(let[t,[n,r]]of Ee(e).entries())D(n,r,`band/flat/${t+1}`)},Oe=(e,t)=>{let n=w.get(E(e,t));return n?(j(r,`shader`,n.name),!Se(r,n.program)):!1},ke=(e,t)=>{for(let[n,[r,i]]of e.entries())D(r,i,`band/${t}/${n+1}`);let n=!1;for(let[t,r]of e)Oe(t,r)&&(n=!0);return n},Ae=!1,je,Ne,Ie,Le=(e,i,a)=>{if(!a||i||H||xe||W||K||N.size>0||J.size>0||!r.getExtension(`EXT_color_buffer_float`)||a.forceAlphaShadow===!0||!e.background)return!0;let o=a.color(e.background),s=n(o,t(e)),c=[0,1,2].every(e=>s[e]<=o[e]),l=[0,1,2].every(e=>s[e]>=o[e]);return!(o[3]>=1&&(c||l))},Re=(e,t,n)=>{let r=t?.name,i=[],a=Ut(r),o=!c&&Le(e,a,n);o&&i.push([st,wt]);let s=r===void 0?void 0:kt(r);s&&r!==void 0&&!P(r)&&!F(r)&&i.push([jt(s),Mt(s)]);let l=a?.baseSource(t);if(l&&i.push(l),ke(i,`base`))return!1;o&&ee(),s&&re(r),a?.ensureBase(t);let u=!(He(e.band?.thickness)>0),d=[];if(a&&t)a.baseReady(t)?u?d.push(...Ee(null),...a.flatSources(e,t)):a.singleSheet?d.push(...a.flatSources(e,t)):d.push(...we(null,!1,a.boxSources(a.wantsScatter(e),t))):u&&d.push(...Ee(`standard`));else{let e=r!==void 0&&P(r)?r:`standard`;d.push(...u?Ee(e):we(e))}return!ke(d,u?`flat`:`box`)},ze=e=>{if(!a)return!1;let t=Oe,n=e===null?void 0:kt(e);return n&&e!==null&&!Q(e)&&t(mt,Mt(n))||e===`standard`&&!U&&!W&&t(mt,wt)||!V&&!H&&Vt.some(e=>t(ht,e))?!0:!be&&!xe&&t(Bt,wt)},Be=()=>{if(V||H)return V;if(!r.getExtension(`EXT_color_buffer_float`)){for(let e of Vt)A(ht,e);H=!0;return}let e=[],t=(t,n,i)=>{let a=O(ht,n,`band/box/${t}`);return e.push(a),{program:a,u:Object.fromEntries(i.map(e=>[e,r.getUniformLocation(a,e)]))}},n;try{n={valuesPass:t(`values`,_t,[`uBoxPoints`,`uTexels`,`uDepth`,`uRho`]),spanPass:t(`span`,vt,[`uBoxPoints`,`uBoxValues`,`uBoxSpan`,`uCount`,`uStride`,`uSlope`]),cornerPass:t(`corner`,yt,[`uBoxPoints`,`uBoxSpan`,`uTexels`,`uHalfWidth`]),reduceFirst:t(`reduceFirst`,bt,[`uBoxCorners`,`uCount`,`uRow`,`uFinal`,`uSlotSign`]),reduceNext:t(`reduceNext`,xt,[`uBoxStage`,`uSize`,`uFinal`,`uSlotSign`])}}catch{for(let t of e)r.deleteProgram(t);for(let e of Vt)A(ht,e);H=!0;return}let i=r.createVertexArray(),a=r.createVertexArray(),o=r.createFramebuffer(),s=Array.from({length:10},()=>r.createTexture());if(!i||!a||!o||s.some(e=>!e)){i&&r.deleteVertexArray(i),a&&r.deleteVertexArray(a),o&&r.deleteFramebuffer(o);for(let e of s)e&&r.deleteTexture(e);for(let t of e)r.deleteProgram(t);H=!0;return}r.bindVertexArray(i),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,d),r.activeTexture(Ve[0]);for(let e of s)r.bindTexture(r.TEXTURE_2D,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST);r.bindTexture(r.TEXTURE_2D,null),r.activeTexture(r.TEXTURE0),r.bindVertexArray(l);let c=s,u=e=>({texture:c[e],width:0,rows:0}),f=Number(r.getParameter(r.MAX_TEXTURE_SIZE));return V={vao:i,points:{textures:c.slice(0,3),rows:[0,0,0],turn:2,texels:3,data:new Float32Array},values:u(3),corners:u(4),range:u(5),spans:[u(6),u(7)],stages:[u(8),u(9)],framebuffer:o,passVao:a,...n,maxRows:Number.isFinite(f)&&f>0?Math.min(f,ft):ft},V},Ve=[r.TEXTURE6,r.TEXTURE7,r.TEXTURE8,r.TEXTURE9],Ue=(e,t,n)=>{e.turn=(e.turn+1)%3;let i=e.texels===0?1:lt;r.activeTexture(Ve[t]),r.bindTexture(r.TEXTURE_2D,e.textures[e.turn]),e.rows[e.turn]!==n&&(r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,i,n,0,r.RGBA,r.FLOAT,null),e.rows[e.turn]=n),r.texSubImage2D(r.TEXTURE_2D,0,0,0,i,n,r.RGBA,r.FLOAT,e.data,0)},We=(e,t)=>Math.max(1,Math.ceil(e*t/lt)),qe=(e,t)=>{let n=4*lt*t;return e.data.length<n&&(e.data=new Float32Array(n)),e.data},Je=(e,t,n)=>{(e.width!==t||e.rows!==n)&&(r.activeTexture(Ve[0]),r.bindTexture(r.TEXTURE_2D,e.texture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,t,n,0,r.RGBA,r.FLOAT,null),e.width=t,e.rows=n)},Ye=-1,Xe=NaN,Ze=NaN,Qe=0,$e=e=>{let t=0;for(let n=0;n<e.count;n+=1)t=Math.max(t,e.start[n+1]-e.start[n]);let n=0;for(;2**n<t;)n+=1;return n},et=(e,t,n,i,a,o,s,c)=>{pe(t);let l=t.band,u=t.bandNormal,d=t.center,f=1/(t.count+1),p=Ye===I&&Object.is(Xe,i)&&Object.is(Ze,a)&&Qe===n,m=We(1,n);if(!p){let r=qe(e.points,We(3,n));for(let e=0;e<t.count;e+=1){let n=t.start[e],i=t.start[e+1]-1,a=1-(e+1)*f;for(let e=n;e<=i;e+=1){for(let t=0;t<3;t+=1)r[e*12+t]=d[e*3+t],r[e*12+4+t]=l[e*3+t],r[e*12+8+t]=u[e*3+t];r[e*12+3]=n,r[e*12+7]=i,r[e*12+11]=a}}Ue(e.points,0,We(3,n)),Je(e.values,lt,We(2,n)),Je(e.corners,lt,We(4,n)),Je(e.spans[0],lt,m),Je(e.spans[1],lt,m)}let h=[],g=Math.ceil(lt/$),_=Math.ceil(m/$);for(h.push([g,_]);g>1||_>1;)g=Math.ceil(g/$),_=Math.ceil(_/$),h.push([g,_]);let v=h.length-1,y=t=>t===v?e.range:e.stages[t&1];h.forEach(([e,t],n)=>Je(y(n),e,t));let b=(e,t)=>{r.activeTexture(Ve[e]),r.bindTexture(r.TEXTURE_2D,t)},x=e=>{r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e.texture,0),r.viewport(0,0,e.width,e.rows)},S=(e,t,n)=>{r.useProgram(e.program),n(e.u),x(t),r.drawArrays(r.TRIANGLES,0,3)};r.bindFramebuffer(r.FRAMEBUFFER,e.framebuffer),r.disable(r.BLEND),r.disable(r.DEPTH_TEST),r.bindVertexArray(e.passVao);let C=e.points.textures[e.points.turn];if(!p){let o=He(a);b(0,C),S(e.valuesPass,e.values,e=>{r.uniform1i(e.uBoxPoints,pt),r.uniform1i(e.uTexels,2*n),r.uniform1f(e.uDepth,o),r.uniform1f(e.uRho,Ge)}),b(1,e.values.texture);let s=$e(t),c=1;for(let t=-1;t<s;t+=1){let i=1-c;b(2,e.spans[c].texture),S(e.spanPass,e.spans[i],e=>{r.uniform1i(e.uBoxPoints,pt),r.uniform1i(e.uBoxValues,7),r.uniform1i(e.uBoxSpan,8),r.uniform1i(e.uCount,n),r.uniform1i(e.uStride,t<0?0:2**t),r.uniform1f(e.uSlope,Ke)}),c=i}b(2,e.spans[c].texture),S(e.cornerPass,e.corners,e=>{r.uniform1i(e.uBoxPoints,pt),r.uniform1i(e.uBoxSpan,8),r.uniform1i(e.uTexels,4*n),r.uniform1f(e.uHalfWidth,i)}),Ye=I,Xe=i,Ze=a,Qe=n}let w=o?f:-f;b(2,e.corners.texture),S(e.reduceFirst,y(0),e=>{r.uniform1i(e.uBoxCorners,8),r.uniform1i(e.uCount,n),r.uniform4f(e.uRow,s[2],s[6],s[10],s[14]),r.uniform1i(e.uFinal,+(v===0)),r.uniform1f(e.uSlotSign,w)});for(let t=1;t<=v;t+=1){let n=y(t-1);b(3,n.texture),S(e.reduceNext,y(t),e=>{r.uniform1i(e.uBoxStage,9),r.uniform2i(e.uSize,n.width,n.rows),r.uniform1i(e.uFinal,+(t===v)),r.uniform1f(e.uSlotSign,w)})}r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight),r.enable(r.BLEND),c&&r.enable(r.DEPTH_TEST),b(0,C),b(1,e.values.texture),b(2,e.corners.texture),b(3,e.range.texture),r.activeTexture(r.TEXTURE0),tt=[C,e.values.texture,e.corners.texture,e.range.texture]},tt=[],nt=()=>{tt.forEach((e,t)=>{r.activeTexture(Ve[t]),r.bindTexture(r.TEXTURE_2D,e)}),r.activeTexture(r.TEXTURE0)},it=()=>{for(let e=0;e<4;e+=1)r.activeTexture(Ve[e]),r.bindTexture(r.TEXTURE_2D,null);r.activeTexture(r.TEXTURE0)},ct=(e,t)=>{r.uniform1i(e.points,pt),r.uniform1i(e.values,7),r.uniform1i(e.corners,8),r.uniform1i(e.range,9),r.uniform1i(e.faceBase,t)},ut=(e,t)=>{if(e.count!==b||t!==x||!S)return!1;if(S===e.start)return!0;for(let t=0;t<=e.count;t+=1)if(S[t]!==e.start[t])return!1;return!0},dt=(e,t)=>{let n=0;for(let t=0;t<e.count;t+=1)n+=Math.max(0,e.start[t+1]-e.start[t]-1);let i=new Uint32Array(n*6),a=0;for(let t=0;t<e.count;t+=1)for(let n=e.start[t];n+1<e.start[t+1];n+=1){let e=n*2;i[a]=e,i[a+1]=e+1,i[a+2]=e+2,i[a+3]=e+2,i[a+4]=e+1,i[a+5]=e+3,a+=6}r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,d),r.bufferData(r.ELEMENT_ARRAY_BUFFER,i,r.STATIC_DRAW),y=a,b=e.count,x=t,S=Uint32Array.from(e.start.subarray(0,e.count+1))},gt=(e,t,n,i,a,o,s)=>{let c=t.light?.size??0,l={x:a,y:o},u=r.drawingBufferWidth,d=r.drawingBufferHeight,f=n.view,m=n.proj,_=(e,t,n,r)=>{let i=0;for(let a=0;a<4;a+=1){let o=m[a*4+e];o!==0&&(i+=o*(f[a]*t+f[4+a]*n+f[12+a]*r))}return i},v=(e,t,n,r)=>{let i=_(0,e,t,1),a=_(1,e,t,1),o=Math.max(_(3,e,t,1),1e-6),s=_(0,n,r,0),c=_(1,n,r,0),l=_(3,n,r,0),f=(s*o-i*l)/(o*o)*.5*u,p=(c*o-a*l)/(o*o)*.5*d,m=Math.hypot(f,p);return Number.isFinite(m)?m:0},y=e=>.5*(h[e*4]+h[e*4+2]),b=e=>.5*(h[e*4+1]+h[e*4+3]);for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let e=n;e<=r;e+=1){let t=e>n?e-1:e,a=e<r?e+1:e,o=y(e),u=b(e),d=h[e*4],f=h[e*4+1],m=y(a)-y(t),_=b(a)-b(t),x=Math.hypot(m,_),S=0,C=1;if(x>1e-12)S=-_/x,C=m/x;else{let e=Math.hypot(d-o,f-u);e>1e-12&&(S=(d-o)/e,C=(f-u)/e)}let w=(d-o)*S+(f-u)*C,T=w<0?-1:1,E=T*S,D=T*C;w=Number.isFinite(w)?Math.abs(w):0;let O=v(o,u,E,D),k=O>0?Math.min(It/O,Rt):0,ee=O>0?Math.min(Lt/O,Rt):Rt,A=e=>{let t=Fe({z:g[e],elevation:i,size:c,dir:l,normal:{x:E,y:D}}),n=Math.min(Me*t,ee);return Number.isFinite(n)&&n>0?n:0},te=A(e*2),ne=A(e*2+1),j=1/0,M=0;if(e>n&&e<r){let e=o-y(t),n=u-b(t),r=y(a)-o,i=b(a)-u;M=e*i-n*r,M!==0&&(j=Math.hypot(e,n)*Math.hypot(r,i)*x/(2*Math.abs(M)))}for(let t=0;t<2;t+=1){let n=t===0?1:-1,r=e*2+t,i=t===0?te:ne,a=n*E,o=n*D,c=w+i+k;i>0&&(a*S+o*C)*M>0&&(c=Math.min(c,Math.max(w+k,j)));let l=c-w,u=s+r*at;p[u]=h[r*2]+a*l,p[u+1]=h[r*2+1]+o*l,p[u+3]=w,p[u+4]=te,p[u+5]=ne,p[u+6]=n*c}}}},St=(e,t,n)=>{let i=t.proj[11];if(i!==0){let a=-n[12],o=-n[13],s=-t.proj[15]/i-n[14];r.uniform4f(e,n[0]*a+n[1]*o+n[2]*s,n[4]*a+n[5]*o+n[6]*s,n[8]*a+n[9]*o+n[10]*s,1)}else r.uniform4f(e,n[2],n[6],n[10],0)},zt=new Map,Ht={gl:r,uniformOf:o,boxLocations:X,boxSamplers:ct,baseProgramOf:(e,t)=>k(e,t,`band/material`),programOf:(e,t)=>O(e,t,`band/material`),createBoxProgram:(e,t)=>Y(`band/box/material`,e,t),releaseBoxUnits:it,attributes:C,eyeUniform:St,shapeVersion(e){return pe(e),I}},Ut=t=>{let n=e(t)?.band?.strategy;if(!n)return;let r=zt.get(n);if(r)return r;let i=n(Ht);return zt.set(n,i),i},Wt=e=>{let t=Be();return t&&We(4,e)<=t.maxRows&&Ce()?t:void 0},Gt=(e,t,n)=>{let{box:i,program:a}=e;t===1&&(i.flatThick===void 0&&(i.flatThick=r.getUniformLocation(a,`uThick`)),r.uniform4f(i.flatThick,0,n,0,1)),r.drawElementsInstanced(r.TRIANGLES,y,r.UNSIGNED_INT,0,t),t===1&&i.flatThick&&r.uniform4f(i.flatThick,0,0,0,0)},Kt,qt,Jt,Yt,Xt,Zt,Qt=e=>{let t=qt??Kt;t&&(r.useProgram(t.program),Zt!==void 0&&t.replayScale===void 0&&(t.replayScale=r.getUniformLocation(t.program,Zt)),t.replayScale&&r.uniform1f(t.replayScale,e),qt?(r.bindVertexArray(Jt),nt(),Gt(qt,Yt,Xt),it()):(r.bindVertexArray(l),Kt?.tangentBuffer&&r.enableVertexAttribArray(4),r.drawElements(r.TRIANGLES,y,r.UNSIGNED_INT,0),Kt?.tangentBuffer&&r.disableVertexAttribArray(4)),t.replayScale&&r.uniform1f(t.replayScale,0),r.bindVertexArray(null))};return{opaqueUnavailable:e=>F(e),boxWallUnavailable:()=>me,strategyUnavailable:t=>{let n=e(t)?.band?.strategy;return n!==void 0&&(zt.get(n)?.unavailable()??!1)},provisional:()=>fe!==void 0,linkSettled:()=>fe===void 0||!ze(fe),prebakeTable:(e,t)=>Ut(e)?.prebakeTable?.(t)??!0,warm(e,t){let n=e?.name,i=w.size,a=Ut(n);a?!a.singleSheet&&a.baseReady()&&Te(null,!0,a.boxSources(t===!0)):n!==void 0&&At(n)?P(n)?Te(n,!0):F(n)&&Te(`standard`,!0):Te(`standard`,!0),w.size>i&&r.flush()},ready(e,t,n){return!i||(je=e,Ne=t,Ie=n,Ae=!Re(e,t,n),Ae&&r.flush(),!Ae)},pending:()=>Ae,settle(){return Ae&&je&&(Ae=!Re(je,Ne,Ie)),!Ae},draw(e,i,a,o,s,c,d){Kt=void 0,qt=void 0;let b=He(i.band?.thickness),x=Ut(c?.name),S=x?.singleSheet?b/2:0;x&&c&&x.begin(i,c,b),me=!1,fe=void 0;let w=e.band,T=e.bandNormal;if(!w||!T||!i.band)return;de+=1;let E=e.start[e.count],D=Math.max(0,i.band.width)/2,O=i.light?.dir.x??Pt,k=i.light?.dir.y??Ft,A=i.light?.elevation??Nt,ne=Math.tan(A);r.bindVertexArray(l),r.bindBuffer(r.ARRAY_BUFFER,u);let j=E*4*at;p.length<j&&(p=new Float32Array(j),r.bufferData(r.ARRAY_BUFFER,p.byteLength,r.DYNAMIC_DRAW)),ut(e,E)||dt(e,E);let M=s.view,N=i.view,P=rt(N)||N===void 0;m.length<E*4&&(m=new Float32Array(E*4)),h.length<E*4&&(h=new Float64Array(E*4)),g.length<E*2&&(g=new Float64Array(E*2));let F,I,ae,oe,se=!(b>0);if(se&&y>0){let e=x?.ensureBase(c)===!0;e||(F=ie(c)),De(F??null);let t=!1;ze(F??null)?fe=F??null:t=e?!0:F!==void 0&&At(F)?ve(F)!==void 0:he()!==void 0;let n=t?Wt(E):void 0;e?oe=n:I=n}b>0&&!x?.singleSheet&&y>0&&(x?x.ensureBase(c)&&(Te(null,!1,x.boxSources(x.wantsScatter(i),c)),x.ensureBoxFace()&&(ae=Wt(E)),x.boxResult(ae!==void 0)):(F=ie(c),Te(F),(At(F)?ve(F)!==void 0:he()!==void 0&&_e()!==void 0)&&(I=Wt(E)),me=!I));let L=I??ae??oe,ce=!I&&!ae;if(ce){let t=0;for(let n=0;n<E;n+=1){let r=n*3+2,i=e.center[r]+D+(S===0?0:S*T[r]);i>t&&(t=i)}let n=1/(e.count+1),a=E*2*at,o=1/0,c=-1/0;for(let r=0;r<e.count;r+=1){let i=1-(r+1)*n;for(let s=e.start[r];s<e.start[r+1];s+=1){let r=s*3,l=e.center[r],u=e.center[r+1],d=e.center[r+2];S!==0&&(l+=S*T[r],u+=S*T[r+1],d+=S*T[r+2]);let f=w[s*3]*D,_=w[s*3+1]*D,v=w[s*3+2]*D;for(let e=0;e<2;e+=1){let r=e===0?1:-1,y=l+r*f,b=u+r*_,x=Math.max(0,d+r*v),S=(s*2+e)*at,C=a+S,w=x===0?0:x/ne;p[S]=y,p[S+1]=b,p[S+2]=x;let D=s*2+e;if(P)m[D]=i+n*(.5-.45*(t>0?x/t:0));else{let e=M[2]*y+M[6]*b+M[10]*x+M[14];m[D]=e,e<o&&(o=e),e>c&&(c=e)}m[E*2+D]=i+n*.5,h[D*2]=y-O*w,h[D*2+1]=b-k*w,g[D]=x,p[S+3]=T[s*3],p[S+4]=T[s*3+1],p[S+5]=T[s*3+2],p[S+6]=r,p[C+2]=0}}}if(L||gt(e,i,s,A,O,k,a),!P&&E>0){let e=c-o,t=Number.isFinite(e)&&e>1e-9?.98/e:0;for(let e=0;e<E*2;e+=1)m[e]=t===0?.5:.01+(c-m[e])*t}j>0&&r.bufferSubData(r.ARRAY_BUFFER,0,p,0,j),r.bindBuffer(r.ARRAY_BUFFER,f),r.bufferData(r.ARRAY_BUFFER,m.subarray(0,E*4),r.DYNAMIC_DRAW)}let le=c?kt(c.name):void 0,R=le?re(c?.name):void 0,ue=x?.prepareFace(ae!==void 0)===!0;if((R?.tangentBuffer||ue&&x?.tangent)&&ce){te.length<E*6&&(te=new Float32Array(E*6));for(let t=0;t<e.count;t+=1){let n=e.start[t],r=e.start[t+1]-1;for(let t=n;t<=r;t+=1){let i=t>n?t-1:t,a=t<r?t+1:t,o=e.center[a*3]-e.center[i*3],s=e.center[a*3+1]-e.center[i*3+1],c=e.center[a*3+2]-e.center[i*3+2],l=Math.hypot(o,s,c);l>1e-12?(o/=l,s/=l,c/=l):(o=1,s=0,c=0);for(let e=0;e<2;e+=1){let n=(t*2+e)*3;te[n]=o,te[n+1]=s,te[n+2]=c}}}}for(let e=0;e<16;e+=1)_[e]=s.view[e],v[e]=s.proj[e];let z=a(i.background),B=n(z,t(i)),pe=[0,1,2].every(e=>B[e]<=z[e]),V=[0,1,2].every(e=>B[e]>=z[e]),H=d?.forceAlphaShadow!==!0&&z[3]>=1&&(pe||V),W=c&&ue?x?.prepareColors?.(i.band,c,a):void 0,K=ue?x?.shadowAlpha?.()??1:1,q=W?.face??a(i.band.front),J=W?.face??(i.band.back===void 0?q:a(i.band.back)),Y=W?.shadow??q,X=W?.shadow??J,Z=Math.cos(A),ge,Q=()=>{let e=ee();return r.useProgram(e.program),ge!==e&&(ge=e,r.uniformMatrix4fv(e.view,!1,_),r.uniformMatrix4fv(e.proj,!1,v),r.uniform4f(e.shadowColor,B[0],B[1],B[2],B[3]),r.uniform1f(e.shadowAlpha,K),r.uniform4f(e.cloth,z[0],z[1],z[2],z[3]),r.uniform4f(e.front,Y[0],Y[1],Y[2],Y[3]),r.uniform4f(e.back,X[0],X[1],X[2],X[3]),r.uniform3f(e.light,O*Z,k*Z,Math.sin(A)),r.uniform3f(e.viewDir,M[2],M[6],M[10]),r.uniform1f(e.ambient,o.ambient),r.uniform1f(e.diffuse,o.diffuse)),e};if(r.enable(r.BLEND),r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE),r.enable(r.DEPTH_TEST),r.depthMask(!0),y>0){r.disable(r.DEPTH_TEST);let t=ue&&c&&d?.causticZero!==!0&&x?.shadowPlate?x:void 0,n=L?be:void 0;if(L&&n){et(L,e,E,D,b,P,M,!1),r.bindVertexArray(L.vao);let a=n;r.useProgram(a.program),r.uniformMatrix4fv(a.view,!1,_),r.uniformMatrix4fv(a.proj,!1,v),r.uniform4f(a.shadowColor,B[0],B[1],B[2],B[3]),r.uniform1f(a.shadowAlpha,K),r.uniform4f(a.cloth,z[0],z[1],z[2],z[3]),r.uniform4f(a.front,Y[0],Y[1],Y[2],Y[3]),r.uniform4f(a.back,X[0],X[1],X[2],X[3]),r.uniform3f(a.light,O*Z,k*Z,Math.sin(A)),r.uniform3f(a.viewDir,M[2],M[6],M[10]),r.uniform1f(a.ambient,o.ambient),r.uniform1f(a.diffuse,o.diffuse),r.uniform1i(a.points,pt),r.uniform1i(a.corners,8),r.uniform1i(a.range,9),r.uniform4f(a.shadowLight,O,k,ne,0),r.uniform4f(a.shadowLens,Pe(i.light?.size??0),Math.sin(A),r.drawingBufferWidth,r.drawingBufferHeight),r.uniform1i(a.shadow,H?1:3),c&&t?.shadowPlate?.(e,c,a.plate)}else{let n=Q();r.uniform1i(n.shadow,H?1:3),C(E*2),c&&t?.shadowPlate?.(e,c,n.plate)}let a=(e,t)=>{let i=d?.joinShadow;i&&(i({alphaOnly:e,equation:t,cloth:z,shadow:B}),r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight),L&&n?(r.useProgram(n.program),r.bindVertexArray(L.vao),nt()):(Q(),r.bindVertexArray(l)),r.enable(r.BLEND),r.disable(r.DEPTH_TEST),r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE),r.blendEquation(t),r.colorMask(!e,!e,!e,!0))};if(H)r.blendEquation(pe?r.MIN:r.MAX),r.drawElements(r.TRIANGLES,y,r.UNSIGNED_INT,0),a(!1,pe?r.MIN:r.MAX),r.blendEquation(r.FUNC_ADD);else{r.colorMask(!1,!1,!1,!0),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.blendEquation(r.MAX),r.drawElements(r.TRIANGLES,y,r.UNSIGNED_INT,0),a(!0,r.MAX),r.blendEquation(r.FUNC_ADD),r.colorMask(!0,!0,!0,!0),r.blendFuncSeparate(r.DST_ALPHA,r.ONE_MINUS_DST_ALPHA,d?.forceAlphaShadow?r.ZERO:r.ONE,d?.forceAlphaShadow?r.ONE:r.ZERO),n&&t&&r.uniform4f(n.plate,0,0,0,0);let e=Q();r.uniform1i(e.shadow,2),r.uniform1i(e.fill,1),r.drawArrays(r.TRIANGLES,0,3),r.uniform1i(e.fill,0),r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE)}t&&(r.disableVertexAttribArray(5),n?H&&r.uniform4f(n.plate,0,0,0,0):r.uniform4f(Q().plate,0,0,0,0)),oe&&(it(),r.bindVertexArray(l)),d?.afterShadow?.(),r.bindVertexArray(l),r.enable(r.DEPTH_TEST),r.clear(r.DEPTH_BUFFER_BIT),r.depthFunc(r.LESS);let u=e=>{r.useProgram(e.program),r.uniformMatrix4fv(e.view,!1,_),r.uniformMatrix4fv(e.proj,!1,v),r.uniform4f(e.front,q[0],q[1],q[2],q[3]),r.uniform4f(e.back,J[0],J[1],J[2],J[3]),e.light&&r.uniform3f(e.light,O*Z,k*Z,Math.sin(A)),St(e.eye,s,M),e.ambient&&r.uniform1f(e.ambient,o.ambient),e.diffuse&&r.uniform1f(e.diffuse,o.diffuse)},f=(e,t,n)=>{u(e),t.apply(r,e.locs,n)},p=se?1:4;if(I){r.bindVertexArray(I.vao);let e=F===void 0?void 0:kt(F),t=e&&F!==void 0?ye(F):void 0;if(e&&t&&c)f(t,e,c),ct(t.box,0),Gt(t,p,D),d?.replayFace&&(qt=t,Jt=I.vao,Yt=p,Xt=D,Zt=e.replayScaleUniform);else if(U&&(se||G)){let e=U;r.useProgram(e.program),r.uniformMatrix4fv(e.view,!1,_),r.uniformMatrix4fv(e.proj,!1,v),r.uniform4f(e.shadowColor,B[0],B[1],B[2],B[3]),r.uniform1f(e.shadowAlpha,1),r.uniform4f(e.cloth,z[0],z[1],z[2],z[3]),r.uniform4f(e.front,Y[0],Y[1],Y[2],Y[3]),r.uniform4f(e.back,X[0],X[1],X[2],X[3]),r.uniform3f(e.light,O*Z,k*Z,Math.sin(A)),r.uniform3f(e.viewDir,M[2],M[6],M[10]),r.uniform1f(e.ambient,o.ambient),r.uniform1f(e.diffuse,o.diffuse),r.uniform1i(e.shadow,0),ct(e.box,0),Gt(e,se?1:2,D),!se&&G&&(u(G),r.uniform3f(G.locs[0],0,1,0),ct(G.box,2),r.drawElementsInstanced(r.TRIANGLES,y,r.UNSIGNED_INT,0,2))}it()}else le&&R&&c?(f(R,le,c),C(0),R.tangentBuffer&&(r.bindBuffer(r.ARRAY_BUFFER,R.tangentBuffer),r.bufferData(r.ARRAY_BUFFER,te.subarray(0,E*6),r.DYNAMIC_DRAW),r.vertexAttribPointer(4,3,r.FLOAT,!1,3*ot,0),r.enableVertexAttribArray(4)),r.drawElements(r.TRIANGLES,y,r.UNSIGNED_INT,0),R.tangentBuffer&&r.disableVertexAttribArray(4),d?.replayFace&&(Kt=R,Zt=le.replayScaleUniform)):x&&ue&&c?x.drawFace({items:e,points:E,halfWidth:D,indexCount:y,vao:l,boxVao:ae?.vao,tangents:te,camera:s,view32:_,proj32:v,lightX:O,lightY:k,elevation:A,lighting:o,cloth:z,front:q,back:J},c):(r.uniform1i(Q().shadow,0),C(0),r.drawElements(r.TRIANGLES,y,r.UNSIGNED_INT,0))}else d?.afterShadow?.(),r.bindVertexArray(l);return r.disable(r.DEPTH_TEST),r.bindVertexArray(null),Kt||qt?Qt:void 0}}}export{a as $,he as A,L as B,ke as C,Se as D,Te as E,Ce as F,F as G,ae as H,Z as I,fe as J,de as K,ge as L,De as M,q as N,Y as O,W as P,r as Q,ue as R,G as S,Ae as T,j as U,ce as V,oe as W,A as X,se as Y,o as Z,Le as _,rt as a,X as b,tt as c,Ue as d,He as f,Ne as g,Re as h,it as i,Ee as j,Oe as k,Ze as l,ze as m,ct as n,nt as o,Me as p,z as q,Ht as r,et as s,mt as t,We as u,Ie as v,K as w,we as x,Pe as y,ne as z};