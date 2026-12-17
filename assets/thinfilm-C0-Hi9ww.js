import{Tt as e,a as t,k as n,s as r}from"./dependencies-BQjvoscg.js";import{i,n as a}from"./invert4-Cy6j9gGf.js";import{n as o,t as s}from"./stages-DU3xIUhs.js";var c=Array.from({length:41},(e,t)=>380+10*t),l=[650,532,450],u=[[1,0,0],[0,1,0],[0,0,1]],d=[.2126729,.7151522,.072175],f=e=>Number.isFinite(e)?Math.max(3,Math.min(41,Math.round(e))):8;function p(e,t,n,r){let i=(e-t)/(e<t?n:r);return Math.exp(-.5*i*i)}var m=c.map(e=>[1.056*p(e,599.8,37.9,31)+.362*p(e,442,16,26.7)-.065*p(e,501.1,20.4,26.2),.821*p(e,568.8,46.9,40.5)+.286*p(e,530.9,16.3,31.1),1.217*p(e,437,11.8,36)+.681*p(e,459,26,13.8)]),h=m.map(([e,t,n])=>Math.max(0,e+t+n)),g=h.reduce((e,t)=>e+t,0);function _(e){let t=f(e);if(t===3)return{lambda:[...l],weight:u.map(e=>[...e])};let n=[],r=[],i=0,a=0;for(let e=0;e<t;e+=1){let o=i,s=e===t-1,l=c.length-(t-e-1),u=g*(e+1)/t,d=[0,0,0],f=0,p=0;do{let e=h[i];f+=e,p+=e*c[i],a+=e;for(let e=0;e<3;e+=1)d[e]+=m[i][e];i+=1}while(i<l&&(s||a+h[i]/2<=u));let _=f>0?p/f:c[o],v=c[o];for(let e=o+1;e<i;e+=1)Math.abs(c[e]-_)<Math.abs(v-_)&&(v=c[e]);n.push(v),r.push(d)}return{lambda:n,weight:r}}function v([e,t,n]){return[3.2404542*e-1.5371385*t-.4985314*n,-.969266*e+1.8760108*t+.041556*n,.0556434*e-.2040259*t+1.0572252*n]}function y(e,t){if(!Number.isFinite(t)||t<=1)return;let n=Number.isFinite(e)?Math.min(1,Math.max(0,e)):1,r=Math.sqrt((1-1/t)*(1+1/t)+(n/t)**2),i=(n/t-r)/(n/t+r),a=(n-r/t)/(n+r/t),o=i*i,s=a*a;return{optical:t*r,ss:o,pp:s,sBase:(1-o)**2,pBase:(1-s)**2}}function b(e,t){let n=Math.sin(e),r=4*n*n,i=t.ss*r,a=t.pp*r;return .5*((t.sBase+i>0?i/(t.sBase+i):0)+(t.pBase+a>0?a/(t.pBase+a):0))}function x(e,t){let n=e*t;return Number.isFinite(n)?n:t%(2*Math.PI/e)*e}function S(e,t,n,r){if(!(t>0&&Number.isFinite(t)&&e>0&&Number.isFinite(e)))return 0;let i=y(n,r);if(!i)return 0;let a=2*Math.PI/e*i.optical;return Number.isFinite(a)?b(x(a,t),i):0}function C(e,t,n){if(!(Number.isFinite(e)&&e>0&&Number.isFinite(t)&&t>1))return 1;let{lambda:r,weight:i}=_(n),a=0,o=0;for(let n=0;n<r.length;n+=1){let s=r.length===3?d[n]:i[n][1],c=S(r[n],e,1,t);a+=s*(1-c)**2,o+=s}return Math.min(1,Math.max(0,a/o))}function w(e,t){let{lambda:n,weight:r}=_(t),i=n.length===3?r:r.map(v),a=i.reduce((e,[t,n,r])=>[e[0]+t,e[1]+n,e[2]+r],[0,0,0]),o=i.map(([e,t,n])=>[e/a[0],t/a[1],n/a[2]]);return t=>{let r=y(t,e),i=n.map(e=>2*Math.PI/e*(r?.optical??0));return(e,{reflect:t,back:n,transmit:a})=>{if(t.fill(0),n.fill(0),a.fill(1),r&&e>0&&Number.isFinite(e)){a.fill(0);for(let s=0;s<i.length;s+=1){let c=b(x(i[s],e),r),l=(1-c)**2,u=c*l,d=o[s];for(let e=0;e<3;e+=1)t[e]+=d[e]*c,n[e]+=d[e]*u,a[e]+=d[e]*l}for(let e=0;e<3;e+=1)t[e]=Math.max(0,t[e]),n[e]=Math.max(0,n[e]),a[e]=Math.max(0,a[e])}}}}var T=1500,E=2251,D=320,O=D*3,k=`
uniform highp sampler2D uThinfilmTable;
void thinfilmRead(float d, float c, out vec3 reflectRgb, out vec3 backRgb, out vec3 transmitRgb) {
  if (!(d > 0.0)) {
    reflectRgb = vec3(0.0);
    backRgb = vec3(0.0);
    transmitRgb = vec3(1.0);
    return;
  }
  float x = (clamp(d / ${T}.0, 0.0, 1.0) * 2250.0 + 0.5) / ${E}.0;
  float cosine = c >= 0.0 ? min(c, 1.0) : 0.0;
  float y = sqrt(cosine) * 319.0 + 0.5;
  reflectRgb = texture(uThinfilmTable, vec2(x, y / ${O}.0)).rgb;
  backRgb = texture(uThinfilmTable, vec2(x, (y + ${D}.0) / ${O}.0)).rgb;
  transmitRgb = texture(uThinfilmTable, vec2(x, (y + ${2*D}.0) / ${O}.0)).rgb;
}
`;function A(e){let t=e.createTexture(),n,r;return{get texture(){return t},update(i,a){let o=f(a);if(!t||Object.is(n,i)&&r===o)return!1;let s=new Float32Array(4*E*O),c=4*E*D,l={reflect:[0,0,0],back:[0,0,0],transmit:[1,1,1]},u=w(i,o);for(let e=0;e<D;e+=1){let t=u((e/319)**2);for(let n=0;n<E;n+=1){t(n*T/2250,l);let r=4*(e*E+n);s.set(l.reflect,r),s.set(l.back,r+c),s.set(l.transmit,r+2*c)}}return e.bindTexture(e.TEXTURE_2D,t),r===void 0&&(e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,E,O),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)),e.texSubImage2D(e.TEXTURE_2D,0,0,0,E,O,e.RGBA,e.FLOAT,s),e.bindTexture(e.TEXTURE_2D,null),n=i,r=o,!0},dispose(){t&&e.deleteTexture(t),t=null}}}var j={thinfilmThickness:420,thinfilmJitter:160,thinfilmEta:1.33,thinfilmWaves:8},M=Object.keys(j),N=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,P=[...t,r(`素材を薄膜にする`,({params:e})=>n(e)===`thinfilm`,[`material`])],F={keys:M,defaults:j,normalize:e=>({thinfilmThickness:N(e.thinfilmThickness,j.thinfilmThickness),thinfilmJitter:N(e.thinfilmJitter,j.thinfilmJitter),thinfilmEta:N(e.thinfilmEta,j.thinfilmEta),thinfilmWaves:f(N(e.thinfilmWaves,j.thinfilmWaves))}),style:(e,t)=>{let n=e;t.material={name:`thinfilm`,thickness:n.thinfilmThickness,jitter:n.thinfilmJitter,eta:n.thinfilmEta,waves:n.thinfilmWaves}},dependencies:Object.fromEntries(M.map(e=>[e,P])),coreGates:{bandFace:e=>e.webgl===!1},units:{thinfilmThickness:`nm`,thinfilmJitter:`±nm`},panels:[{slot:`material`,html:`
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
    `}]},I=4,L=`#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in float aAcross;
layout(location = 3) in float aDepth;
layout(location = ${I}) in float aFilmPhase;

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
}`,R=`#version 300 es
precision highp float;

in vec3 vNormal;
in float vAcross;
in vec3 vWorld;
in float vFilmPhase;

uniform vec4 uEye;
uniform int uPass;
uniform vec3 uThinfilmThickness;
${k}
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
  vec3 reflection;
  vec3 farWall;
  vec3 tubeTransmission;
  thinfilmRead(thickness, abs(dot(N, V)), reflection, farWall, tubeTransmission);
  vec3 transmission = clamp(vec3(1.0) - reflection, 0.0, 1.0);
  outColor = uPass == 0
    ? vec4(mix(vec3(1.0), transmission, coverage), 1.0)
    : vec4(reflection * coverage, 0.0);
}`,z=({gl:e,baseProgramOf:t,uniformOf:n,attributes:r,eyeUniform:s})=>{let c=()=>{let r=t(L,R),i=e.createBuffer(),a=A(e);if(!i||!a.texture){e.deleteBuffer(i),a.dispose(),e.deleteProgram(r);return}let o=e=>n(r,e);return{program:r,phaseBuffer:i,table:a,view:o(`uView`),proj:o(`uProj`),eye:o(`uEye`),pass:o(`uPass`),thickness:o(`uThinfilmThickness`),sampler:o(`uThinfilmTable`)}},l,u=!1,d=()=>{if(!l&&!u){try{l=c()}catch{}u=!l}return l!==void 0},f=new Float32Array,p=0,m=0,h=j.thinfilmEta,g=!1,_=a.transmitAbsorb;return{singleSheet:!0,baseSource:()=>!l&&!u?[L,R]:void 0,baseReady:()=>l!==void 0,ensureBase:d,flatSources:()=>[],boxSources:()=>[],unavailable:()=>u,begin(e,t){let n=t.thickness??j.thinfilmThickness,r=t.jitter??j.thinfilmJitter;p=Number.isFinite(n)?n:0,m=Number.isFinite(r)?Math.max(0,r):0,h=t.eta??j.thinfilmEta,g=Number.isFinite(n)&&Number.isFinite(h)&&h>1&&p+m>0},wantsScatter:()=>!1,ensureBoxFace:()=>!1,boxResult:()=>{},prepareFace:d,shadowAlpha:()=>+!!g,drawFace({items:t,points:n,indexCount:a,camera:c,view32:u,proj32:d},v){if(!l)return;let{center:y}=t;f.length<n*2&&(f=new Float32Array(n*2));for(let e=0;e<t.count;e+=1){let n=t.start[e],r=t.arcOrigin?.[e]??0;for(let i=n;i<t.start[e+1];i+=1){let t=i*3;i>n&&(r+=Math.hypot(y[t]-y[t-3],y[t+1]-y[t-2],y[t+2]-y[t-1])),f[2*i]=f[2*i+1]=.06*r+2.39996323*e}}r(0),e.bindBuffer(e.ARRAY_BUFFER,l.phaseBuffer),e.bufferData(e.ARRAY_BUFFER,f.subarray(0,n*2),e.DYNAMIC_DRAW),e.vertexAttribPointer(I,1,e.FLOAT,!1,0,0),e.enableVertexAttribArray(I),e.useProgram(l.program),e.uniformMatrix4fv(l.view,!1,u),e.uniformMatrix4fv(l.proj,!1,d),s(l.eye,c,c.view);let b=Math.max(1,Math.max(Math.abs(p),m)/T);e.uniform3f(l.thickness,g?p/b:0,g?m/b:0,Math.min(b,1e34)),e.activeTexture(i(e,_)),l.table.update(h,v.waves??j.thinfilmWaves),e.bindTexture(e.TEXTURE_2D,l.table.texture),e.uniform1i(l.sampler,_),o(e,l.pass,()=>e.drawElements(e.TRIANGLES,a,e.UNSIGNED_INT,0)),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.disableVertexAttribArray(I),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE)}}},B=F.defaults;function V(e){let{gl:t}=e,n=e.unit.texture[1],r;return s(e,{shader:{windowSampler:`uRoundWindow`,windowDeclaration:`uniform sampler2D uRoundWindow;`,composeSelector:`uRoundCompose`,composeDeclaration:`uniform int uRoundCompose;`,uniforms:`${k}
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
  outReflect = vec4((reflection + farWall) * coverage, 0.0);
`},uniforms:e=>{t.uniform1i(e(`uThinfilmTable`),a.transmitAbsorb);let i=e(`uThinfilmThickness`);return({style:e})=>{let a=e.material?.thickness??B.thinfilmThickness,o=e.material?.jitter??B.thinfilmJitter,s=Number.isFinite(a)?a:0,c=Number.isFinite(o)?Math.max(0,o):0,l=Math.max(1,Math.max(Math.abs(s),c)/T);t.uniform3f(i,s/l,c/l,Math.min(l,1e34)),t.activeTexture(n),t.bindTexture(t.TEXTURE_2D,r?.texture??null)}},prepare:({style:e})=>(r??=A(t),r.texture?(t.activeTexture(n),r.update(e.material?.eta??B.thinfilmEta,e.material?.waves??B.thinfilmWaves),t.activeTexture(t.TEXTURE0),!0):!1)})}e({name:`thinfilm`,mesh:{stages:V},band:{strategy:z},traits:{cameraFast:!1,tablePlay:!1,shadowClear:e=>C(e.thickness??B.thinfilmThickness,e.eta??B.thinfilmEta,e.waves??B.thinfilmWaves)},ui:F});