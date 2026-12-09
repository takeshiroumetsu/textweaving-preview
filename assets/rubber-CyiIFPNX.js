import{r as e,t}from"./sheen-BiUi-unl.js";import{D as n,Mt as r,a as i,r as a}from"./dependencies-DHyWz9dt.js";var o=`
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
`,s=`uniform vec3 uRubber;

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
}`,c=`uniform vec3 uHairRubber;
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
${t}`,l=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,u=e=>[l(e.gloss,0),Math.max(0,l(e.sharpness,0)),l(e.rim,0)],d=(e,t,n)=>{e.uniform3f(t,...u(n))},f={rubberGloss:.3,rubberSharpness:4,rubberRim:.2},p=[...a,i(`素材をゴムにする`,({params:e})=>n(e)===`rubber`,[`material`])];r({name:`rubber`,ui:{keys:[`rubberGloss`,`rubberSharpness`,`rubberRim`],defaults:f,normalize:e=>({rubberGloss:l(e.rubberGloss,f.rubberGloss),rubberSharpness:l(e.rubberSharpness,f.rubberSharpness),rubberRim:l(e.rubberRim,f.rubberRim)}),style:(e,t)=>{let n=e;t.material={name:`rubber`,gloss:n.rubberGloss,sharpness:n.rubberSharpness,rim:n.rubberRim}},dependencies:{rubberGloss:p,rubberSharpness:p,rubberRim:p},panels:[{slot:`material`,html:o}]},mesh:{light:{glsl:s,uniforms:[`uRubber`],apply:(e,[t],n)=>{t&&d(e,t,n)}}},band:{opaque:{vertex:`rubber`,fragment:`core-rubber`,uniforms:[`uRubber`],apply:(e,[t],n)=>d(e,t,n)}},hair:{sheen:{glsl:c,uniforms:[`uHairRubber`],values:e=>({uHairRubber:u(e)})}}});