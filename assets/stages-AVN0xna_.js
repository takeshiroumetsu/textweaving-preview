import{a as e,n as t,t as n}from"./invert4-Cy6j9gGf.js";function r(e,t,n,r){e.disable(e.DEPTH_TEST),e.uniform1i(t,0),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.ONE),n(),r?.(),e.uniform1i(t,1),e.blendFuncSeparate(e.ONE,e.ONE,e.ZERO,e.ONE),n()}var i=`#version 300 es
void main() {
  int k = gl_VertexID;
  gl_Position = vec4(k == 1 ? 3.0 : -1.0, k == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,a=(e,t)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uAbsorb;
uniform sampler2D uReflect;
${t}
out vec4 outColor;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  outColor = ${e} == 0
    ? vec4(exp(-texelFetch(uAbsorb, at, 0).rgb), 1.0)
    : vec4(texelFetch(uReflect, at, 0).rgb, 1.0);
}`,o=.25,s=1.42,c=(e,t,n)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${n.windowDeclaration}
uniform int uTexWidth;
uniform vec2 uViewport;
// ガラス: (照りの鋭さ, 屈折率 η, 線の数, ずれの角)。ここでは線の数(z)だけを使う(fragment と同じ宣言)。
uniform vec4 uGlassB;
flat out int vSegment;

vec4 winAt(int i) {
  return texelFetch(${n.windowSampler}, ivec2(i & ${e}, i >> ${t}), 0);
}

void main() {
  int slot = gl_VertexID / 6;
  int c = gl_VertexID - 6 * slot;
  int k = int(winAt(3 * slot + 1).z + 0.5);
  vec4 a0 = winAt(3 * k);
  vec4 a1 = (int(a0.w + 0.5) & 1) == 1 ? a0 : winAt(3 * k + 3);
  float h = max(a0.z, a1.z) + ${s.toFixed(2)};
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
}`,l=(e,t,n,r,i,a)=>`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
${a.windowDeclaration}
uniform sampler2D uPoints;
// P212(issue #413): 線の表(3 つ目の texel = (弧長の全長, 頭の点の番号, 尾の点の番号, 潜りが掛かる印))。針の点の面を引く。
uniform sampler2D uLines;
uniform int uTexWidth;
uniform vec2 uViewport;
uniform mat4 uInvViewProj;
uniform vec4 uEye;
${a.uniforms}
flat in int vSegment;
layout(location = 0) out vec4 outAbsorb;
layout(location = 1) out vec4 outReflect;

vec4 winAt(int i) {
  return texelFetch(${a.windowSampler}, ivec2(i & ${e}, i >> ${t}), 0);
}

vec4 pointAt(int i) {
  return texelFetch(uPoints, ivec2(i & ${e}, i >> ${t}), 0);
}

bool lastPoint(vec4 texel0) {
  return (int(texel0.w + 0.5) & 1) == 1;
}

${i}${n}
// P265: 管の環は潜りで傾けない。針の点の面から外へ出る幅は、環の半径を面の外向きに射影した長さ。
float tuckRingSpread(vec4 center, int point, vec4 plane) {
  float to = dot(pointAt(3 * point + 1).xy, plane.zw);
  return center.w * sqrt(max(0.0, 1.0 - to * to));
}

// P527: 切り口の交点が、窓の管(区間の円柱と点の球)の内にあるか。軸の両端では点の球を判じる。
bool insideTube(vec3 at, int lo, int hi) {
  vec4 a = winAt(3 * lo + 2);
  for (int k = lo; k <= hi; k++) {
    vec4 b = lastPoint(winAt(3 * k)) ? a : winAt(3 * k + 3 + 2);
    vec3 axis = b.xyz - a.xyz;
    float axis2 = dot(axis, axis);
    vec3 offset = at - a.xyz;
    float t = axis2 > 1e-12 ? clamp(dot(offset, axis) / axis2, 0.0, 1.0) : 0.0;
    vec3 radial = offset - t * axis;
    float r = mix(a.w, b.w, t);
    if (dot(radial, radial) <= r * r) return true;
    a = b;
  }
  return false;
}

// P212・P229: 門は管の VS・縁の帯と同じ。潜りと端の沈めの後の中心 i か j が、後の点 j の半径で決まる門に入れば切る。
// P527: 面を両端の環の出の大きい方だけ外へずらす。手前の交点が面の外なら、視線を奥へ戻して切り口を求める。
bool clipNeedleEntry(int i, int j, int lo, int hi, vec3 ray, inout vec3 entry, out vec3 cutNormal) {
  int line = int(pointAt(3 * i + 1).w + 0.5) >> 1;
  vec4 ci = winAt(3 * i + 2);
  vec4 cj = winAt(3 * j + 2);
  float reach = needleReach(cj.w);
  cutNormal = vec3(0.0);
  float retreat = 0.0;
  float limit = 1e30;
  for (int k = 0; k < 2; k++) {
    vec4 plane;
    if (!needleGateOfLine(line, k, ci.xyz, reach, plane) && !needleGateOfLine(line, k, cj.xyz, reach, plane)) continue;
    float spread = max(tuckRingSpread(ci, i, plane), tuckRingSpread(cj, j, plane));
    float beyond = beyondFace(plane, entry) - spread;
    float facing = dot(ray.xy, plane.zw);
    if (beyond > 0.0) {
      if (facing <= 1e-6) return false;
      float back = beyond / facing;
      if (back > retreat) {
        retreat = back;
        cutNormal = vec3(plane.zw, 0.0);
      }
    } else if (facing < 0.0) {
      // 片方の面へ戻した交点が、もう片方の面から外に出ないようにする。
      limit = min(limit, beyond / facing);
    }
  }
  if (retreat <= 0.0) return true;
  if (retreat > limit) return false;
  entry -= retreat * ray;
  return entry.z >= 0.0 && insideTube(entry, lo, hi);
}

float circleArea(float x) {
  return 0.5 * (x * sqrt(max(0.0, 1.0 - x * x)) + asin(clamp(x, -1.0, 1.0)));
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

// 区間 (a, b) の画面の距離 − (r(t) + 0.71)。0 以下なら画素は区間の届く内(自分の区間の判定と持ち主の判定で同じ式)。
float reachGap(vec4 a, vec4 b, vec2 q) {
  vec2 d = b.xy - a.xy;
  float l = dot(d, d);
  float t = l > 1e-12 ? clamp(dot(q - a.xy, d) / l, 0.0, 1.0) : 0.0;
  return length(q - (a.xy + t * d)) - (mix(a.z, b.z, t) + 0.71);
}

void main() {
  vec2 q = gl_FragCoord.xy;
  int k = vSegment;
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
  // 窓の中で d − r(和集合の符号つきの距離)が最小の区間 m。端の点は区間に依らず同じ値になるよう、clamp した所は点そのものを使う。
  int m = k;
  float tm = 0.0;
  float dm = 0.0;
  float rm = 1.0;
  vec2 off = vec2(1.0, 0.0);
  float best = 1e30;
  // P123: s(厚み)は窓の中の d / r の最小(連続)。d − r が最小の区間の d / r は、遠近で r が点ごとに違うと区間の切り替わりで跳ぶ。
  // r が線の中で同じなら(fov 0)、d / r の最小の区間は d − r の最小の区間と同じ(神託と同じ値)。
  float sMin = 1.0;
  // 画素の視線(近い面の世界の点と、目への向き)。
  vec4 nearH = uInvViewProj * vec4(q / uViewport * 2.0 - 1.0, -1.0, 1.0);
  vec3 origin = nearH.xyz / nearH.w;
  vec3 toEye = uEye.w > 0.5 ? uEye.xyz - origin : uEye.xyz;
  float toEyeLength = length(toEye);
  vec3 ray = toEyeLength > 1e-9 ? toEye / toEyeLength : vec3(0.0, 0.0, 1.0);
  // P123(issue #221): 見える面は、視線と窓の capsule(区間の円柱 + 両端の点の球)の交点のうち目に最も近いもの。
  // 画面の d − r が最小の区間 m は被覆と s(厚み)にだけ使う。端で糸が布へ立つと、端の近くの区間・点が画面で重なり、
  // m の切り替わりで接線・弧長・軸の点が跳んで扇の線になっていた(画面の距離は高さを知らない)。窓の中の順に依らず同じ値。
  float hitAlong = -1e30;
  int hitPoint = -1;
  int hitSegment = -1;
  float hitT = 0.0;
  // P128(issue #232): 画面の d − r の最小と capsule の交点を、窓の 1 回のループで求める(texel は区間ごとに 1 度だけ読む)。
  // P139: 区間 j の終わりの点の texel は、区間 j + 1 の始まりの点の texel(窓は線の中で連続)。読んだものを次の番へ渡す。
  vec4 aNext = winAt(3 * lo);
  vec4 paNext = winAt(3 * lo + 2);
  for (int j = lo; j <= hi; j++) {
    vec4 a = aNext;
    vec4 pa = paNext;
    bool jLast = lastPoint(a);
    vec4 b = jLast ? a : winAt(3 * j + 3);
    vec4 pb = jLast ? pa : winAt(3 * j + 3 + 2);
    aNext = b;
    paNext = pb;
    vec2 e2d = b.xy - a.xy;
    float e2 = dot(e2d, e2d);
    float tq = e2 > 1e-12 ? clamp(dot(q - a.xy, e2d) / e2, 0.0, 1.0) : 0.0;
    vec2 c = tq <= 0.0 ? a.xy : tq >= 1.0 ? b.xy : a.xy + tq * e2d;
    float r = tq <= 0.0 ? a.z : tq >= 1.0 ? b.z : mix(a.z, b.z, tq);
    vec2 o = q - c;
    float d = length(o);
    sMin = min(sMin, d / max(r, 1e-6));
    if (d - r < best) {
      best = d - r;
      m = j;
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
      if (e == 1 && (jLast || j < hi)) break;
      vec4 pe = e == 0 ? pa : pb;
      vec3 oc = origin - pe.xyz;
      float bq = dot(oc, ray);
      float dq = bq * bq - (dot(oc, oc) - pe.w * pe.w);
      if (dq >= 0.0) {
        float al = -bq + sqrt(dq);
        if (al > hitAlong) {
          hitAlong = al;
          hitPoint = j + e;
          hitSegment = -1;
        }
      }
    }
    if (jLast) continue;
    vec3 axis = pb.xyz - pa.xyz;
    float axis2 = dot(axis, axis);
    if (axis2 <= 1e-12) continue;
    vec3 ta = axis * inversesqrt(axis2);
    vec3 offsetAcross = (origin - pa.xyz) - dot(origin - pa.xyz, ta) * ta;
    vec3 rayAcross = ray - dot(ray, ta) * ta;
    float qa = dot(rayAcross, rayAcross);
    if (qa <= 1e-12) continue;
    float qb = dot(offsetAcross, rayAcross);
    // 半径は区間の中で線形。中ほどの半径で解き、交点の t の半径で 1 度解き直す。
    float rr = 0.5 * (pa.w + pb.w);
    float tj = -1.0;
    float al = 0.0;
    bool ok = false;
    for (int it = 0; it < 2; it++) {
      float disc = qb * qb - qa * (dot(offsetAcross, offsetAcross) - rr * rr);
      ok = disc >= 0.0;
      if (!ok) break;
      al = (-qb + sqrt(disc)) / qa;
      tj = dot(origin + al * ray - pa.xyz, axis) / axis2;
      // P139: 両端の半径が同じなら、解き直しても同じ半径(中ほどの半径のまま)。
      if (pa.w == pb.w) break;
      rr = mix(pa.w, pb.w, clamp(tj, 0.0, 1.0));
    }
    if (ok && tj >= 0.0 && tj <= 1.0 && al > hitAlong) {
      hitAlong = al;
      hitPoint = -1;
      hitSegment = j;
      hitT = tj;
    }
  }
  // 被覆(画素から m への最近点の向きで、台形の分布の面積。D2)。
  vec2 dir = dm > 1e-6 ? abs(off / dm) : vec2(1.0, 0.0);
  float coverage = pixelBelow(rm - dm, max(dir.x, dir.y), min(dir.x, dir.y));
  if (coverage <= 0.0) discard;
  vec4 m0 = winAt(3 * m);
  bool mLast = lastPoint(m0);
  int endPoint = (tm <= 0.0 || mLast) ? m : tm >= 1.0 ? m + 1 : -1;
  vec3 entry;
  vec3 axisPoint;
  vec3 T;
  float arc;
  float rw;
  bool hit = hitPoint >= 0 || hitSegment >= 0;
  // 線の端の点の球の、外へ向く向き(線の内の点・区間では 0。点 1 つの線では全体を球にする印 capWhole)。
  vec3 capOut = vec3(0.0);
  bool capWhole = false;
  if (hitPoint >= 0) {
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
    vec4 a1 = winAt(3 * hitSegment + 3 + 2);
    rw = mix(a0.w, a1.w, hitT);
    entry = origin + hitAlong * ray;
    axisPoint = mix(a0.xyz, a1.xyz, hitT);
    T = mix(pointAt(3 * hitSegment + 1).xyz, pointAt(3 * hitSegment + 4).xyz, hitT);
    arc = mix(pointAt(3 * hitSegment).w, pointAt(3 * hitSegment + 3).w, hitT);
  } else if (endPoint >= 0) {
    // 端: 点を中心にした半径 r の球と視線の交点(目に近い方)。T・弧長・r はその点のもの。
    vec4 ae = winAt(3 * endPoint + 2);
    rw = ae.w;
    vec3 oc = origin - ae.xyz;
    float bq = dot(oc, ray);
    float dq = bq * bq - (dot(oc, oc) - rw * rw);
    entry = origin + (dq >= 0.0 ? -bq + sqrt(dq) : -bq) * ray;
    axisPoint = ae.xyz;
    T = pointAt(3 * endPoint + 1).xyz;
    arc = pointAt(3 * endPoint).w;
  } else {
    // 区間の内: 区間の軸のまわりの半径 r の円柱と視線の交点(目に近い方。当たらなければ軸に最も近づく点)。
    vec4 a0 = winAt(3 * m + 2);
    vec4 a1 = winAt(3 * m + 3 + 2);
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
      along = disc >= 0.0 ? (-qb + sqrt(disc)) / qa : -qb / qa;
    }
    entry = origin + along * ray;
    axisPoint = a0.xyz + dot(entry - a0.xyz, tangentAxis) * tangentAxis;
    T = mix(pointAt(3 * m + 1).xyz, pointAt(3 * m + 4).xyz, tm);
    arc = mix(pointAt(3 * m).w, pointAt(3 * m + 3).w, tm);
  }
  // 布の切り口: 交点が布の面(z = 0)より下なら書かない。
  if (entry.z < 0.0) discard;
  int needleI = hitPoint >= 0 ? hitPoint : hitSegment >= 0 ? hitSegment : endPoint >= 0 ? endPoint : m;
  int needleJ = hitPoint >= 0 || endPoint >= 0 && hitSegment < 0 || lastPoint(winAt(3 * needleI)) ? needleI : needleI + 1;
  vec3 cutNormal;
  if (!clipNeedleEntry(needleI, needleJ, lo, hi, ray, entry, cutNormal)) discard;
${i?`  int line = int(pointAt(3 * needleI + 1).w + 0.5) >> 1;
  vec3 sewArc = sewArcOf(line);
  if (sewArc.z > 0.5) arc = sewArc.x + sewArc.y * arc;
`:``}  float tangentLength = length(T);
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
  vec3 radial = entry - axisPoint;
  float radialLength = length(radial);
  if (dot(cutNormal, cutNormal) > 0.0) {
    N = cutNormal;
  } else if (hit && radialLength > 1e-9) {
    vec3 g = radial / radialLength;
    vec3 gp = g - dot(g, T) * T;
    float gpLength = length(gp);
    vec3 n = (capWhole || dot(g, capOut) > 0.0 || gpLength < 1e-6) ? g : gp / gpLength;
    vec3 nPerp = n - dot(n, V) * V;
    float sigma = min(length(nPerp), 1.0);
    vec3 dir = sigma > 1e-6 ? nPerp / length(nPerp) : vec3(0.0);
    float g0 = clamp(sigma - 0.5 * inv, -1.0, 1.0);
    float g1 = clamp(sigma + 0.5 * inv, -1.0, 1.0);
    float gMean = 0.5 * (g0 + g1);
    float gFront = g1 - g0 > 1e-4
      ? (circleArea(g1) - circleArea(g0)) / (g1 - g0)
      : sqrt(max(0.0, 1.0 - gMean * gMean));
    N = normalize(gMean * dir + gFront * V);
  }
  ${a.shade(i,r)}
}`,u=.71,d=new Float64Array,f=new Float64Array,p=new Float64Array;function m(e,t,n,r,i,a){if(r<=0)return;let o=n[r];p.length<o&&(d=new Float64Array(o),f=new Float64Array(o),p=new Float64Array(o));let s=u+i;for(let i=0;i<r;i+=1){let r=n[i],o=n[i+1];for(let n=r;n<o;n+=1){let r=n+1<o?n+1:n,i=e[2*n],c=e[2*n+1],l=e[2*r],u=e[2*r+1],m=l-i,h=u-c,g=t[n],_=t[r];d[n]=.5*(i+l),f[n]=.5*(c+u),p[n]=.5*Math.sqrt(m*m+h*h)+(g>_?g:_)+s,a[2*n]=n,a[2*n+1]=n}for(let e=r;e<o;e+=1){let t=d[e],n=f[e],r=p[e],i=a[2*e+1];for(let s=e+1;s<o;s+=1){let o=d[s]-t,c=f[s]-n,l=r+p[s];o*o+c*c<=l*l&&(i=s,e<a[2*s]&&(a[2*s]=e))}a[2*e+1]=i}}}function h(e,t,n,r){for(let i=0;i<t;i+=1){let t=e[i],a=e[i+1];for(let e=t;e<a;e+=1)r[e]=n?t+a-1-e:e}}var g=new Float32Array([1,1,1,1]),_=new Float32Array([-1,-1,-1,-1]);function v(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function y(r,u){let{gl:d,createProgram:f,lazySet:p,wantedWaiter:y,passBegin:b,passEnd:x}=r,[S,C,w]=r.unit.texture,{width:T,mask:E,shift:D}=r.texels,{shader:O,caustics:k}=u,A=l(E,D,r.needleGateGlsl,r.plyMaxTilt,``,O),j=c(E,D,O),M=a(O.composeSelector,O.composeDeclaration),N=!1,P=e=>{let t=t=>d.getUniformLocation(e,t);return{line:e,u:{texWidth:t(`uTexWidth`),viewport:t(`uViewport`),invViewProj:t(`uInvViewProj`),eye:t(`uEye`),light:t(`uLight`),color:t(`uColor`),ply:t(`uPly`),plyNormal:t(`uPlyNormal`),glass:t(`uGlass`),glassB:t(`uGlassB`),glassC:t(`uGlassC`)}}},F=e=>{let n=t=>d.getUniformLocation(e.line,t);d.useProgram(e.line),d.uniform1i(n(O.windowSampler),t.transmitWindow),d.uniform1i(n(`uPoints`),t.points),d.uniform1i(n(`uLines`),t.lines),e.bindOptics=u.uniforms?.(n)},I,L=r.framebufferCheck(),ee=y(L),R=()=>{N=!0},te=(e,t,n)=>{if(e.width===t&&e.height===n)return L.status();e.absorb&&d.deleteTexture(e.absorb),e.reflect&&d.deleteTexture(e.reflect),e.depth&&d.deleteRenderbuffer(e.depth),d.bindFramebuffer(d.FRAMEBUFFER,e.framebuffer),d.activeTexture(C);let r=[d.createTexture(),d.createTexture()],i=[d.COLOR_ATTACHMENT0,d.COLOR_ATTACHMENT1];r.forEach((e,r)=>{d.bindTexture(d.TEXTURE_2D,e),d.texStorage2D(d.TEXTURE_2D,1,d.RGBA16F,t,n),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.NEAREST),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.NEAREST),d.framebufferTexture2D(d.FRAMEBUFFER,i[r],d.TEXTURE_2D,e,0)}),d.bindTexture(d.TEXTURE_2D,null),d.activeTexture(d.TEXTURE0);let a=d.createRenderbuffer();d.bindRenderbuffer(d.RENDERBUFFER,a),d.renderbufferStorage(d.RENDERBUFFER,d.DEPTH_COMPONENT24,t,n),d.framebufferRenderbuffer(d.FRAMEBUFFER,d.DEPTH_ATTACHMENT,d.RENDERBUFFER,a),d.bindRenderbuffer(d.RENDERBUFFER,null);let o=L.made(e.framebuffer);return d.bindFramebuffer(d.FRAMEBUFFER,null),e.absorb=r[0],e.reflect=r[1],e.depth=a,e.width=t,e.height=n,o},z=p([[A,j],[M,i]],e=>({programs:e,shaders:[]}),()=>{let e=[],t=[];try{t.push(f(A,e,j)),t.push(f(M,e,i))}catch{for(let t of e)d.deleteShader(t);for(let e of t)d.deleteProgram(e);return null}return{programs:t,shaders:e}}),B=(e=d.drawingBufferWidth,n=d.drawingBufferHeight)=>{if(N)return;if(!I){let e=z.poll();if(e===void 0)return;if(!e)return R();let{programs:n,shaders:r}=e,i=d.getExtension(`EXT_color_buffer_float`),a=d.getExtension(`EXT_color_buffer_half_float`),o=i||a?d.createFramebuffer():null;if(!o){for(let e of r)d.deleteShader(e);for(let e of n)d.deleteProgram(e);return R()}let[s,c]=n;I={...P(s),compose:c,framebuffer:o,absorb:null,reflect:null,depth:null,width:-1,height:-1,which:d.getUniformLocation(c,O.composeSelector)},F(I),d.useProgram(c),d.uniform1i(d.getUniformLocation(c,`uAbsorb`),t.transmitAbsorb),d.uniform1i(d.getUniformLocation(c,`uReflect`),t.transmitReflect),d.useProgram(null)}let r=te(I,e,n);if(r===void 0)return;if(r)return I;let i=I;return i.absorb&&d.deleteTexture(i.absorb),i.reflect&&d.deleteTexture(i.reflect),i.depth&&d.deleteRenderbuffer(i.depth),d.deleteFramebuffer(i.framebuffer),d.deleteProgram(i.line),d.deleteProgram(i.compose),I=void 0,R()},ne=[null,null,null],re=[0,0,0],V=2,H=new Float32Array,U=new Float64Array,W=new Float64Array,G=new Int32Array,K=new Int32Array,ie=new Float32Array(16),ae=new Float64Array(16),oe=[{gpu:void 0,failed:!1},{gpu:void 0,failed:!1}],q=(e=!1)=>{if(!k)return null;let t=J();if(!t.set){let e=k.fragment(r.causticExact),n=k.vertex(r.vertexShader);t.set=p([[e,n]],e=>e[0],()=>{try{return f(e,void 0,n)}catch{return null}})}return e?t.set.warm():t.set.poll()},J=()=>oe[+!!r.causticExact],se=()=>{let e=J();if(e.gpu||e.failed)return e.gpu;let n=q();if(n===void 0)return;if(n===null){e.failed=!0;return}let i=e=>d.getUniformLocation(n,e),a={...r.passOf(n),c:{phase:i(`uCausticPhase`),light:i(`uCausticLight`),optics:i(`uCausticOptics`),color:i(`uCausticColor`),samples:i(`uCausticSamples`),kappa:i(`uCausticKappa`),cloth:i(`uCausticCloth`),bend:i(`uCausticBend`),dispersion:i(`uCausticDispersion`),opacity:i(`uCausticOpacity`)}};return d.useProgram(n),d.uniform1i(i(`uCausticDark`),t.transmitAbsorb),d.uniform1i(i(`uCausticBright`),t.transmitReflect),d.useProgram(null),e.gpu=a,a},ce=(e,t)=>{let{items:i,style:a,camera:c,thread:l,values:u,center:f}=t;b(`glass-target`);let p=i.start[i.count],g=d.drawingBufferWidth,_=d.drawingBufferHeight;W.length<p&&(W=new Float64Array(p),G=new Int32Array(p*2),K=new Int32Array(p));let y=r.edgeScreen,E=r.edgeReach;for(let e=0;e<p;e+=1)W[e]=E[e]-r.edgeFringe;m(y,W,i.start,i.count,o,G),h(i.start,i.count,r.reverseSegments,K);let D=Math.max(1,Math.ceil(p*3/T));H.length<T*D*4&&(H=new Float32Array(T*D*4));let O=H,k=1/0,A=1/0,j=-1/0,M=-1/0;for(let e=0;e<i.count;e+=1){let t=i.start[e],n=i.start[e+1];for(let r=t;r<n;r+=1){let t=r===n-1,i=t?r:r+1,a=r*3*4;O[a]=y[r*2],O[a+1]=y[r*2+1],O[a+2]=W[r],O[a+3]=2*e+ +!!t,O[a+4]=G[r*2],O[a+5]=G[r*2+1],O[a+6]=K[r],O[a+7]=0,O[a+8]=U[r*4],O[a+9]=U[r*4+1],O[a+10]=U[r*4+2],O[a+11]=U[r*4+3];let o=(Math.max(W[r],W[i])+s)*Math.SQRT2;for(let e of[r,i]){let t=y[e*2],n=y[e*2+1];t-o<k&&(k=t-o),t+o>j&&(j=t+o),n-o<A&&(A=n-o),n+o>M&&(M=n+o)}}}let N=Math.max(0,Math.floor(k)),P=Math.max(0,Math.floor(A)),F=Math.min(g,Math.ceil(j)),I=Math.min(_,Math.ceil(M));V=(V+1)%3,d.activeTexture(S);let L=ne[V];if(L?d.bindTexture(d.TEXTURE_2D,L):(L=d.createTexture(),ne[V]=L,d.bindTexture(d.TEXTURE_2D,L),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.NEAREST),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.NEAREST),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE)),D>re[V]&&(d.texImage2D(d.TEXTURE_2D,0,d.RGBA32F,T,D,0,d.RGBA,d.FLOAT,null),re[V]=D),d.texSubImage2D(d.TEXTURE_2D,0,0,0,T,D,d.RGBA,d.FLOAT,O),d.activeTexture(d.TEXTURE0),F>N&&I>P){let o=F-N,s=I-P;d.bindFramebuffer(d.FRAMEBUFFER,e.framebuffer),d.drawBuffers([d.COLOR_ATTACHMENT0,d.COLOR_ATTACHMENT1]),d.viewport(0,0,g,_),d.enable(d.SCISSOR_TEST),d.scissor(N,P,o,s),d.colorMask(!0,!0,!0,!0),d.depthMask(!0),d.clearColor(0,0,0,0),d.clearDepth(1),r.skipping()||d.clear(d.COLOR_BUFFER_BIT|d.DEPTH_BUFFER_BIT),d.useProgram(e.line);for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1){let n=0;for(let r=0;r<4;r+=1)n+=c.proj[r*4+t]*c.view[e*4+r];ae[e*4+t]=n}n(ae,ie);let m=c.view;if(d.uniform1i(e.u.texWidth,T),d.uniform2f(e.u.viewport,g,_),d.uniformMatrix4fv(e.u.invViewProj,!1,ie),c.fov>0?d.uniform4f(e.u.eye,f.x+m[2]*c.eye,f.y+m[6]*c.eye,m[10]*c.eye,1):d.uniform4f(e.u.eye,m[2],m[6],m[10],0),e.bindOptics)d.uniform4f(e.u.glassB,0,0,i.count,0),e.bindOptics(t);else{let t=a.light?.dir??{x:-Math.SQRT1_2,y:-Math.SQRT1_2},n=a.light?.elevation??Math.PI/4,o=a.material,s=a.plyNormal;d.uniform3f(e.u.light,t.x*Math.cos(n),t.y*Math.cos(n),Math.sin(n)),d.uniform3f(e.u.color,l[0],l[1],l[2]),d.uniform4f(e.u.ply,u.ply,u.plyPitch,u.plyContrast,u.plySlope),d.uniform4f(e.u.plyNormal,s?v(s.gain,0):0,s?r.plyProfileCode(s.profile):0,s?v(s.notch,0):0,+!!s),d.uniform4f(e.u.glass,v(o?.tint,0),v(o?.edge,1),v(o?.mirror,0),v(o?.gloss,0));let c=o?.dispersionMode===`shift`;d.uniform4f(e.u.glassB,v(o?.sharpness,1),v(o?.eta,1),i.count,c?v(o?.secondShift,0):0),d.uniform4f(e.u.glassC,v(o?.dispersion,0),v(o?.secondGloss,0),v(o?.secondWidth,0),+!!c)}d.activeTexture(S),d.bindTexture(d.TEXTURE_2D,L),d.activeTexture(d.TEXTURE0),d.disable(d.CULL_FACE),d.disable(d.SAMPLE_ALPHA_TO_COVERAGE),d.enable(d.BLEND),d.blendFunc(d.ONE,d.ONE),d.enable(d.DEPTH_TEST),d.depthFunc(d.NOTEQUAL),d.depthMask(!0),r.skipping()||d.drawArrays(d.TRIANGLES,0,6*p)}x(`glass-target`),b(`glass-compose`),F>N&&I>P&&(d.bindFramebuffer(d.FRAMEBUFFER,null),d.disable(d.DEPTH_TEST),d.useProgram(e.compose),d.activeTexture(C),d.bindTexture(d.TEXTURE_2D,e.absorb),d.activeTexture(w),d.bindTexture(d.TEXTURE_2D,e.reflect),d.uniform1i(e.which,0),d.blendFuncSeparate(d.ZERO,d.SRC_COLOR,d.ZERO,d.ONE),r.skipping()||d.drawArrays(d.TRIANGLES,0,3),d.uniform1i(e.which,1),d.blendFuncSeparate(d.ONE,d.ONE,d.ZERO,d.ONE),r.skipping()||d.drawArrays(d.TRIANGLES,0,3)),d.bindFramebuffer(d.FRAMEBUFFER,null),d.disable(d.SCISSOR_TEST),d.viewport(0,0,g,_);for(let e of[w,C,S])d.activeTexture(e),d.bindTexture(d.TEXTURE_2D,null);d.activeTexture(d.TEXTURE0),d.colorMask(!0,!0,!0,!0),d.blendFuncSeparate(d.ONE,d.ONE_MINUS_SRC_ALPHA,d.ZERO,d.ONE),d.disable(d.CULL_FACE),d.disable(d.SAMPLE_ALPHA_TO_COVERAGE),d.depthMask(!0),d.depthFunc(d.LESS),d.disable(d.BLEND),d.disable(d.DEPTH_TEST),d.bindVertexArray(null),x(`glass-compose`)},le=(e,t,n)=>{let{style:i,light:a,clothColor:o,thread:s,dir:c,elevation:l}=n;b(`caustic-min`);let u=i.material,f=r.useWithUniforms(e);d.uniform1i(f.mode,r.shadowMode),d.uniform3f(e.c.light,c.x*Math.cos(l),c.y*Math.cos(l),Math.sin(l)),d.uniform4f(e.c.optics,v(u?.eta,1),v(u?.tint,0),v(u?.causticGain,1),+!!r.causticZero),d.uniform3f(e.c.color,s[0],s[1],s[2]);let p=v(u?.causticSamples,k.samples);d.uniform1i(e.c.samples,Math.min(2147483647,Math.max(1,Math.round(p)))),d.uniform2f(e.c.kappa,a.kappa,a.kappaDark),d.uniform4f(e.c.cloth,o[0],o[1],o[2],o[3]),d.uniform1f(e.c.opacity,1),d.uniform1f(e.c.bend,v(u?.causticBend,1)),d.uniform1f(e.c.dispersion,v(u?.dispersion,0)),d.bindFramebuffer(d.FRAMEBUFFER,t.framebuffer),d.drawBuffers([d.COLOR_ATTACHMENT0,d.COLOR_ATTACHMENT1]),d.disable(d.SCISSOR_TEST),d.colorMask(!0,!0,!0,!0),r.skipping()||(d.clearBufferfv(d.COLOR,0,g),d.clearBufferfv(d.COLOR,1,_)),d.activeTexture(C),d.bindTexture(d.TEXTURE_2D,null),d.activeTexture(w),d.bindTexture(d.TEXTURE_2D,null),d.activeTexture(d.TEXTURE0),d.disable(d.DEPTH_TEST),d.enable(d.BLEND),d.blendEquation(d.MIN),d.uniform1i(e.c.phase,k.phaseMin),r.skipping()||r.drawStrips(),d.blendEquation(d.FUNC_ADD),x(`caustic-min`),b(`caustic-compose`),d.bindFramebuffer(d.FRAMEBUFFER,null),d.disable(d.BLEND),d.activeTexture(C),d.bindTexture(d.TEXTURE_2D,t.absorb),d.activeTexture(w),d.bindTexture(d.TEXTURE_2D,t.reflect),d.uniform1i(e.c.phase,k.phaseCompose),r.skipping()||r.drawStrips(),d.bindTexture(d.TEXTURE_2D,null),d.activeTexture(C),d.bindTexture(d.TEXTURE_2D,null),d.activeTexture(d.TEXTURE0),d.enable(d.BLEND),d.enable(d.DEPTH_TEST),x(`caustic-compose`)},Y,ue=(e=!1)=>{if(!Y){let e=l(E,D,r.needleGateGlsl,r.plyMaxTilt,r.sewArcGlsl,O),t=([e])=>{let t=P(e);return F(t),d.useProgram(null),t};Y=p([[e,j]],t,()=>{try{return t([f(e,void 0,j)])}catch{return null}})}return e?Y.warm():Y.poll()},X,Z,Q,de=e=>(U.length<e*4&&(U=new Float64Array(e*4)),U),fe=()=>{let e=Q,t=Z;return!e||!t?!1:(le(e,t,X),r.drawHairShadowAfterCompose(pe),!0)},pe=()=>{d.useProgram(Q.program),d.bindVertexArray(r.vao),d.bindFramebuffer(d.FRAMEBUFFER,null),d.viewport(0,0,d.drawingBufferWidth,d.drawingBufferHeight),d.blendEquation(d.FUNC_ADD),d.blendFuncSeparate(d.ONE,d.ONE_MINUS_SRC_ALPHA,d.ZERO,d.ONE),d.colorMask(!0,!0,!0,!0),d.enable(d.BLEND),d.enable(d.DEPTH_TEST)},me=(e,t)=>{let n=Q,i=Z,a=r.colorChannels(X.style.print.color);return d.bindFramebuffer(d.FRAMEBUFFER,null),d.viewport(0,0,d.drawingBufferWidth,d.drawingBufferHeight),d.disable(d.DEPTH_TEST),d.activeTexture(C),d.bindTexture(d.TEXTURE_2D,i.absorb),d.activeTexture(w),d.bindTexture(d.TEXTURE_2D,i.reflect),d.activeTexture(d.TEXTURE0),d.useProgram(n.program),d.bindVertexArray(r.vao),d.uniform1i(n.c.phase,k.phaseCompose),d.uniform4f(n.c.cloth,a[0],a[1],a[2],a[3]),d.uniform1f(n.c.opacity,e),d.enable(d.STENCIL_TEST),e<1?(d.stencilMask(2),d.stencilFunc(d.EQUAL,3,1),d.stencilOp(d.KEEP,d.KEEP,d.REPLACE),d.colorMask(!1,!1,!1,!1),d.disable(d.BLEND),r.skipping()||r.drawStrips(),d.colorMask(!0,!0,!0,!0),d.useProgram(t.program),d.bindVertexArray(t.vao),d.stencilMask(0),d.stencilFunc(d.EQUAL,1,3),d.stencilOp(d.KEEP,d.KEEP,d.KEEP),d.uniform1i(t.cover,1),d.uniform4f(t.color,a[0],a[1],a[2],e),d.enable(d.BLEND),d.blendFuncSeparate(d.ONE,d.ONE_MINUS_SRC_ALPHA,d.ZERO,d.ONE),r.skipping()||d.drawArrays(d.TRIANGLES,0,3),d.useProgram(n.program),d.bindVertexArray(r.vao),d.stencilMask(2),d.stencilFunc(d.NOTEQUAL,0,2),d.stencilOp(d.KEEP,d.KEEP,d.ZERO),d.blendFuncSeparate(d.ONE,d.ONE_MINUS_SRC_ALPHA,d.ZERO,d.ONE),r.drawReverseStrip()):(d.stencilMask(0),d.stencilFunc(d.NOTEQUAL,0,1),d.stencilOp(d.KEEP,d.KEEP,d.KEEP),d.enable(d.BLEND),d.blendFuncSeparate(d.ONE,d.ZERO,d.ZERO,d.ONE),r.skipping()||r.drawStrips()),d.stencilMask(0),d.stencilFunc(d.NOTEQUAL,0,1),d.stencilOp(d.KEEP,d.KEEP,d.KEEP),d.bindVertexArray(t.vao),d.useProgram(t.program),!0},$={axis:de,keepAlpha:!1,noShadowSplit:!0,transmit:void 0,shadow:fe,print:void 0,body:()=>{let e=X,t=Z,n=e.hairFrame;n&&r.drawHairAtTubeDepth(n,!0),ce(t,e),n&&r.drawHairAtTubeDepth(n,!1)}},he={sewProgramsReady:e=>N||ue(e)!==void 0,ready:t=>{let n=!0,r=z.poll();return r===void 0?n=!1:r&&(ee.want(),B()===void 0&&!N&&(n=!1),k&&e(t).kappa>0&&q()===void 0&&(n=!1)),n},warm:()=>{if(!k)return[];let e=!1,t;return[()=>{let n=z.warm();if(n===void 0)return!1;if(n===null||N)return e=!0,!0;if(L.pending()&&!L.settle())return!1;let r=B(1,1);return r===void 0&&!N?!1:(e=!0,t=r,!0)},r.lastStep(()=>e?!t||N?!0:!r.inputActive()&&(ge(t.line,t,null),t=void 0,!0):!1),r.lastStep(()=>{let t=q(!0);return t===void 0?!1:t===null?!0:e?!I||N||J().gpu?!0:!r.inputActive()&&(ge(t,I,r.vao,!0),!0):!1})]},begin:e=>{if(X=e,Z=B(),Z&&e.items.arcOrigin!==void 0){let e=ue();e&&(Z={...Z,...e})}if(Q=k&&Z&&e.light.kappa>0?se():void 0,Z)return u.prepare?.(e)===!1?R():($.keepAlpha=Q!==void 0,$.transmit=u.transmit?.(e.style),$.print=Q&&e.style.print?me:void 0,$)},failed:()=>N||J().failed},ge=(e,n,r,i=!1)=>{if(!d.isContextLost?.()){d.bindFramebuffer(d.FRAMEBUFFER,n.framebuffer),d.drawBuffers([d.COLOR_ATTACHMENT0,d.COLOR_ATTACHMENT1]),d.viewport(0,0,1,1);for(let e of[S,C,w])d.activeTexture(e),d.bindTexture(d.TEXTURE_2D,null);if(d.activeTexture(d.TEXTURE0),d.useProgram(e),i)for(let n of[`uPoints`,`uShadowPoints`,`uLines`,`uOrderTex`,`uCausticDark`,`uCausticBright`])d.uniform1i(d.getUniformLocation(e,n),t.transmitAbsorb);d.bindVertexArray(r),d.drawArrays(d.TRIANGLES,0,3),d.flush(),d.bindVertexArray(null),d.useProgram(null),d.bindFramebuffer(d.FRAMEBUFFER,null),d.viewport(0,0,d.drawingBufferWidth,d.drawingBufferHeight)}};return he}export{r as n,y as t};