import{D as e,a as t,i as n,o as r,wt as i}from"./dependencies-C1lV60HO.js";var a=`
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
`,o=`uniform vec3 uRubber;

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
}`,s=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t,c=e=>[s(e.gloss,0),Math.max(0,s(e.sharpness,0)),s(e.rim,0)],l=(e,t,n)=>{e.uniform3f(t,...c(n))},u={rubberGloss:.3,rubberSharpness:4,rubberRim:.2},d=[...n,r(`素材をゴムにする`,({params:t})=>e(t)===`rubber`,[`material`])],f={keys:[`rubberGloss`,`rubberSharpness`,`rubberRim`],defaults:u,normalize:e=>({rubberGloss:s(e.rubberGloss,u.rubberGloss),rubberSharpness:s(e.rubberSharpness,u.rubberSharpness),rubberRim:s(e.rubberRim,u.rubberRim)}),style:(e,t)=>{let n=e;t.material={name:`rubber`,gloss:n.rubberGloss,sharpness:n.rubberSharpness,rim:n.rubberRim}},dependencies:{rubberGloss:d,rubberSharpness:[...d,t(`ゴムの照りの強さを 0 以外にする`,({params:e})=>s(e.rubberGloss,u.rubberGloss)!==0)],rubberRim:d},panels:[{slot:`material`,html:a}]};i({name:`rubber`,ui:f,mesh:{light:{glsl:o,uniforms:[`uRubber`],apply:(e,[t],n)=>{t&&l(e,t,n)}}},band:{opaque:{vertex:`rubber`,fragment:`core-rubber`,uniforms:[`uRubber`],apply:(e,[t],n)=>l(e,t,n)}}});