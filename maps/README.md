# マップデータの書き方

各 `maps/<id>.js` でマップを `export default` します。項目の実例は [skeld.js](./skeld.js) を参照してください。

- `id` は URL の `#map=polus` などに使います。`name` は英語名、`nameJa` は日本語名、`badge` は上部の短い表示名です。`theme` は背景の中心色 `inner`、外側の色 `outer`、星と格子の有無 `stars`、`grid` を持ちます。
- `rules` の `emergencyButton`、`criticalSabotages`、`notes`（文字列の配列）は基本ルールに表示されます。データが空の雛形では `rules` を省略できます。
- 基本ルールの縮小図には `features` の `button`・`spawn` と `critical: true` の妨害を表示します。`button` の仕掛けを持たないマップでは `rules.emergencyButtonPosition`（`{ x, y }`）で会議ボタンの位置だけを指定できます。
- `geometry` の `corridors`、`rooms`、`decor` は `shape` と SVG 属性を直に持ちます。`rect` は `x, y, width, height`、`circle` は `cx, cy, r`、`polygon` は `points`、`path` は `d` を指定します。部屋に `id, name, enName, labelX, labelY` を設定します。副ラベルの Y 座標 `subLabelY` は省略時に `labelY + 18` です。`decor` の `roomId` を指定すると、その部屋の図形とラベルの間に描画します。省略時は全室のラベルを描いた後に置きます。
- `tasks` は `id, room, name, enName, type, visual, x, y, glyph, description, tip` を持ちます。`sabotages` は `id, room, name, enName, category, critical, isDoor, x, y, glyph, effect, howToFix, tip` を持ちます。`room` は表示用の文字列です。任意の `roomId` は `geometry.rooms` の `id` を参照します。
- `surveillance` と `features` は同じ形で、`id, kind, shape, title, subtitle, badge, description, details`（文字列の配列）と図形属性を持ちます。範囲は `rect` または `circle` で指定します。絵の位置は既定で図形の中央です。`propX` と `propY` で位置を、`propType` で同じ配列内の別の `kind` の絵を指定できます。任意の `glyph` は汎用プレビューに使います。
- `surveillance.kind` は `monitor`、`camera`、`admin`、`vitals`、`doorlog`、`binoculars`。`features.kind` は `button`、`ladder`、`platform`、`zipline`、`decon`、`spawn`、`door`、`other` です。
- `vents` の各項目は `id, room, x, y, connects` を持ちます。直接つながる相手の ID を双方の `connects` に書きます。任意の `ventNetworks`（`id, label, ventIds`）はダイアログのグループ名に使います。
- マップの `ventStyle` は `grate`（既定の格子）、`hole`（亀裂のある穴）、`plant`（植物）から選べます。地図上の絵と `vent` プレビューの両方に反映されます。
- 座標の原点は左上です。アイコンとベントの中心、ホットスポットの範囲全体、`propX, propY` は `0..viewBox.width`、`0..viewBox.height` に収めます。タスク・妨害・監視設備・仕掛け・ベントの ID は、同じマップ内で一意にします。
- `roomId` があるタスク・妨害・監視設備・仕掛け・ベントでは、座標がその部屋の内側にあることを確認します。ホットスポットは図形の中心を使い、縁から 12 単位まで許容します。部屋の外に置く意図が本文から分かる入口や屋外の操作点には `outsideRoom: true` を指定できます。`roomId` の参照と viewBox の検査はその場合も行います。

## プレビュー

`preview` に型を指定できます。監視設備と仕掛けでは、指定を省くと `camera`・`monitor` → `camera`、`door` → `doorIdle`、`admin`・`vitals`・`doorlog`・`binoculars`・`ladder`・`platform`・`zipline`・`decon`・`button`・`spawn` → 同名の型になります。

該当する型がなければ従来の ID 規則を使い、最後に `generic` で英語名（`enName`、`subtitle`、`title` の順）と進捗を描画します。ベントの既定は `vent`、`critical: true` で `timer` を持つ妨害の既定は `critical` です。致命的サボタージュでは `timer`（秒、正の整数）、`previewLabel`（短い英字）、`previewHint`（短い日本語）を設定します。

- 共通・設備・仕掛け — `generic`、`keypad`、`switches`、`doorManual`、`camera`、`admin`、`vitals`、`doorlog`、`binoculars`、`ladder`、`platform`、`zipline`、`decon`、`button`、`vent`、`spawn`
- カメラと扉 — `cameraSwitch`（6方向を1画面ずつ切替）、`doorIdle`（操作なし）、`doorSwitches`（スイッチ）、`doorSwipe`（カードを上から下に通す）、`doorProximity`（近づくと開く）、`doorTap`（調べると開く）
- 妨害 — `critical`、`sabLights`、`sabComms`、`sabDoor`、`mushroomMixup`（キノコカオス）、`mushroomDoor`（キノコをたたいて開ける扉）
- タスク — `card`、`wiring`、`garbage`、`transfer`、`asteroids`、`chart`、`steering`、`o2filter`、`shields`、`fuel`、`divert`、`calibrate`、`align`、`reactorTask`、`manifolds`、`scan`、`sample`
- タスク（追加分） — `temperature`（気温を合わせる）、`waterPlants`（じょうろの回収・水やり）、`sortSamples`（標本の仕分け）、`artifact`（遺物の組み立て・保管）、`waterJug`（水を移す）、`cleanVent`（ベントからごみを出す）、`insertKeys`（鍵を差して回す）、`weatherNode`（気象ノードの迷路）、`burger`（具材を順に重ねる）

## 検査

リポジトリのルートで `node tools/validate-maps.mjs` を実行します。必須項目、ID、座標、参照、プレビューの型に加え、SVG の `points`・`d` の書式と部屋の内外を検査します。内外判定は `rect`・`circle`・`polygon` と直線のみの `path`（`M`・`L`・`H`・`V`・`Z`、相対座標も可）が対象です。曲線を含む部屋のパスは、書式を検査したうえで内外判定の省略を通知します。

`critical: true` の妨害には `timer`・`previewLabel`・`previewHint` が必須です。`ventNetworks` に名前を付ける場合、各グループの `ventIds` は直接・間接につながる全ベントを一度ずつ含めます。問題があれば一覧を表示し、終了コード 1 を返します。
