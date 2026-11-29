# KanjiVG の data の出どころ

- 元: KanjiVG r20260714(KanjiVG, © Ulrich Apel, http://kanjivg.tagaini.net)
- license: CC BY-SA 3.0(https://creativecommons.org/licenses/by-sa/3.0/)。この dir の data にだけ及び、textweaving の code には及ばない(LICENSE を見よ)。
- 入力: kanjivg-20260714-all.zip(https://github.com/KanjiVG/kanjivg/releases/download/r20260714/kanjivg-20260714-all.zip、tag https://github.com/KanjiVG/kanjivg/releases/tag/r20260714)
  - sha256: 534bd222052f4960747ff624014e426b08052164a837b15044f58517e85e4db5
  - byte 数: 22,674,264
  - user が置いた日: 2026-11-29
  - 使った dir: 展開した kanji/(入力の dir の名: kanji)
- 変換: scripts/kanjivg-build.mts(git の版 49db79bc9a2e43ba7c8160926c1204576502fd11。CLI を走らせた worktree の HEAD で、この data を commit する前の版)

## 採った規則(改変の旨)

元の SVG を次のとおり変換(改変)した。

- 字は <cp>.svg ごとに 1 つ。<cp>-Insatsu.svg があればそれを使い form を Insatsu とし、無ければ <cp>.svg(form base)。他の変種は使わない。
- 画は path の id の -sN の N で並べる(欠番・重複・0 始まり・-sN の無い id はその字の失敗)。
- d を絶対座標の 3 次 Bézier に直す(S/s は直前の C/S の第 2 制御点の反射、L/l は退化した C)。M/m・C/c・S/s・L/l 以外の命令はその字の失敗。
- 座標は 109 の箱のまま 0.1 単位の整数(Math.round(v * 10))、y は下向きのまま。
- t は kvg:type の文字列(無ければ空)。各 json の license の欄に URI・帰属・改変の旨を記す。
- 字の形の注記(g の要素・部首など)と画の番号の位置(StrokeNumbers)は落とした。

## 結果

- 変換した字: 6703(Insatsu 19)
- 失敗した字: 0

## 失敗した字

- なし
