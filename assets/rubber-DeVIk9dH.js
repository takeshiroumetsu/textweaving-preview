import{n as e,t}from"./sheen-BQEkY0qT.js";import{Tt as n,a as r,k as i,o as a,s as o}from"./dependencies-C-SI1OB2.js";var s=`
          <div class="control">
            <label for="rubber-gloss-control">ゴムの照りの強さ</label>
            <input id="rubber-gloss-control" data-param="rubberGloss" type="number" step="any" />
          </div>
          <div class="control">
            <label for="rubber-sharpness-control">ゴムの照りの鋭さ</label>
            <input id="rubber-sharpness-control" data-param="rubberSharpness" type="number" step="any" />
          </div>
          <div class="control">
            <label for="rubber-rim-control">ゴムの縁の照り</label>
            <input id="rubber-rim-control" data-param="rubberRim" type="number" step="any" />
          </div>
`,c=`uniform vec3 uRubber;

vec3 shadeThread(vec3 N, vec3 T, vec3 V, float ply) {
  float base = uShading.x + uShading.y * max(0.0, dot(N, uLight));
  vec3 halfway = uLight + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-6 ? halfway / halfwayLength : V;
  float highlight = uRubber.x * pow(max(dot(N, halfway), 1e-6), uRubber.y);
  float facing = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = 0.04 + 0.96 * pow(1.0 - facing, 5.0);
  float rim = uRubber.z * fresnel * base;
  return clamp(uColor * base * ply + vec3(highlight + rim), 0.0, 1.0);
}`,l=`uniform vec3 uHairRubber;
${e}
vec4 hairSheenAt(vec3 N, vec3 T, vec3 L, vec3 V, vec3 color, vec2 shading) {
  float base = shading.x + shading.y * max(0.0, dot(N, L));
  vec3 halfway = L + V;
  float halfwayLength = length(halfway);
  halfway = halfwayLength > 1e-6 ? halfway / halfwayLength : V;
  float highlight = uHairRubber.x * pow(max(dot(N, halfway), 1e-6), uHairRubber.y);
  float facing = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = 0.04 + 0.96 * pow(1.0 - facing, 5.0);
  float rim = uHairRubber.z * fresnel * base;
  return vec4(vec3(highlight + rim), 1.0);
}
${t}`,u=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,d=e=>[u(e.gloss,0),Math.max(0,u(e.sharpness,0)),u(e.rim,0)],f=(e,t,n)=>{e.uniform3f(t,...d(n))},p={rubberGloss:.3,rubberSharpness:4,rubberRim:.2},m=[...r,o(`素材をゴムにする`,({params:e})=>i(e)===`rubber`,[`material`])],h={keys:[`rubberGloss`,`rubberSharpness`,`rubberRim`],defaults:p,normalize:e=>({rubberGloss:u(e.rubberGloss,p.rubberGloss),rubberSharpness:u(e.rubberSharpness,p.rubberSharpness),rubberRim:u(e.rubberRim,p.rubberRim)}),style:(e,t)=>{let n=e;t.material={name:`rubber`,gloss:n.rubberGloss,sharpness:n.rubberSharpness,rim:n.rubberRim}},dependencies:{rubberGloss:m,rubberSharpness:[...m,a(`ゴムの照りの強さを 0 以外にする`,({params:e})=>u(e.rubberGloss,p.rubberGloss)!==0)],rubberRim:m},panels:[{slot:`material`,html:s}]};n({name:`rubber`,ui:h,mesh:{light:{glsl:c,uniforms:[`uRubber`],apply:(e,[t],n)=>{t&&f(e,t,n)}}},band:{opaque:{vertex:`rubber`,fragment:`core-rubber`,uniforms:[`uRubber`],apply:(e,[t],n)=>f(e,t,n)}},hair:{sheen:{glsl:l,uniforms:[`uHairRubber`],values:e=>({uHairRubber:d(e)})}}});