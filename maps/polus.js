// Polus の模式図。配置と接続の根拠は research/polus.md。
const geometry = {
  corridors: [
    // 北の広場とドロップシップのランプ
    { shape: 'polygon', points: '348,290 438,252 519,264 583,260 646,228 701,227 748,226 775,248 782,278 796,328 727,339 683,301 609,311 520,327 455,323 403,349 348,344' },
    { shape: 'polygon', points: '507,215 562,215 574,284 495,284' },
    // 北の広場から左右の耐震装置へ
    { shape: 'polygon', points: '153,133 229,142 346,225 400,281 401,312 377,310 377,287 350,251 207,180 153,179' },
    { shape: 'polygon', points: '728,97 793,94 799,132 759,165 724,222 724,258 682,245 688,207 723,141' },
    // 電気室からセキュリティと O2 へ
    { shape: 'rect', x: 145, y: 374, width: 52, height: 36, rx: 4 },
    { shape: 'rect', x: 173, y: 433, width: 43, height: 162, rx: 5 },
    { shape: 'rect', x: 72, y: 683, width: 46, height: 42, rx: 4 },
    // 保管庫の西入口と、棟を囲む屋外の道
    { shape: 'polygon', points: '414,309 462,302 507,342 577,342 577,382 505,382 510,452 553,467 540,481 478,478 458,425 448,357' },
    { shape: 'polygon', points: '482,456 528,462 708,463 741,434 739,326 771,315 777,450 734,484 511,486' },
    // 研究室西口からオフィス東口へ。溶岩の西を回る
    { shape: 'polygon', points: '748,305 792,301 822,371 921,369 979,394 1000,464 993,567 881,569 881,527 948,525 955,473 938,426 908,412 782,418' },
    // 電気室東側から通信室・酸素ルームの間の屋外へ
    { shape: 'polygon', points: '386,323 430,339 418,409 359,440 313,483 296,518 308,643 274,675 248,652 248,506 274,451 348,431 377,416 382,384' },
    { shape: 'polygon', points: '310,424 372,413 447,419 498,450 500,478 473,470 443,449 348,451 303,463' },
    // 酸素ルーム南口と通信室南口
    { shape: 'polygon', points: '215,660 260,644 269,592 322,567 375,583 375,617 332,614 300,628 281,650 281,685 234,704 215,702' },
    // ウェポンルーム北口とオフィス／管理室の西入口
    { shape: 'polygon', points: '364,612 460,613 493,634 509,650 548,667 568,688 541,716 485,673 468,650 439,643 437,671 400,671 400,648 363,650' },
    { shape: 'polygon', points: '247,656 282,656 279,763 290,793 315,810 442,811 474,779 510,752 509,724 493,690 510,674 536,708 545,735 597,723 611,756 565,770 497,811 456,833 306,833 251,808 226,786 242,757' },
    { shape: 'polygon', points: '454,618 474,576 474,471 501,471 501,563 494,587 477,625' },
    // オフィス南側、管理室と西入口の共用動線
    { shape: 'polygon', points: '541,670 579,670 579,630 621,630 621,664 662,664 662,694 621,714 541,710' },
    { shape: 'rect', x: 679, y: 641, width: 53, height: 60, rx: 5 },
    // 研究室棟内の医務室・上部除染室への入口
    { shape: 'rect', x: 1085, y: 226, width: 57, height: 39, rx: 4 },
    { shape: 'rect', x: 1135, y: 314, width: 47, height: 34, rx: 4 },
    // 上下の除染室から標本室へ。地上の道と接触させない
    { shape: 'polygon', points: '1206,379 1243,379 1243,538 1214,570 1214,607 1177,607 1177,554 1206,524' },
    { shape: 'rect', x: 733, y: 723, width: 38, height: 48, rx: 4 },
    { shape: 'polygon', points: '803,773 1008,773 1036,749 1036,717 1074,717 1074,763 1023,811 803,811' }
  ],
  rooms: [
    {
      id: 'dropship', name: 'ドロップシップ', enName: 'Dropship',
      shape: 'polygon', points: '471,22 603,22 634,66 634,187 574,231 497,231 432,187 432,66',
      labelX: 533, labelY: 103
    },
    {
      id: 'electrical', name: '電気室', enName: 'Electrical',
      shape: 'polygon', points: '66,269 354,269 374,289 374,405 239,405 239,454 172,454 172,354 66,354',
      labelX: 215, labelY: 327
    },
    {
      id: 'security', name: 'セキュリティルーム', enName: 'Security',
      shape: 'rect', x: 23, y: 369, width: 146, height: 89, rx: 8,
      labelX: 96, labelY: 391
    },
    {
      id: 'o2', name: '酸素ルーム', enName: 'O2',
      shape: 'polygon', points: '28,486 162,486 162,576 236,576 236,690 201,707 47,707 28,683',
      labelX: 95, labelY: 562
    },
    {
      id: 'boiler-room', name: 'ボイラー室', enName: 'Boiler Room',
      shape: 'rect', x: 32, y: 713, width: 130, height: 106, rx: 9,
      labelX: 103, labelY: 764, subLabelY: 779
    },
    {
      id: 'communications', name: '通信室', enName: 'Communications',
      shape: 'polygon', points: '350,464 451,464 465,480 465,585 439,607 349,607 349,484',
      labelX: 405, labelY: 539
    },
    {
      id: 'weapons', name: 'ウェポンルーム', enName: 'Weapons',
      shape: 'polygon', points: '315,652 447,652 467,672 467,785 438,804 313,804 291,777 291,680',
      labelX: 379, labelY: 741
    },
    {
      id: 'storage', name: '保管庫', enName: 'Storage',
      shape: 'polygon', points: '554,345 569,333 709,333 726,352 726,441 710,455 554,455',
      labelX: 633, labelY: 407
    },
    {
      id: 'office', name: 'オフィス', enName: 'Office',
      shape: 'polygon', points: '507,492 874,492 897,515 897,637 881,653 583,653 583,638 507,638',
      labelX: 736, labelY: 575
    },
    {
      id: 'admin', name: '管理室', enName: 'Admin',
      shape: 'polygon', points: '635,682 784,682 795,698 795,731 709,731 709,812 619,812 619,705',
      labelX: 683, labelY: 713
    },
    {
      id: 'laboratory', name: '研究室', enName: 'Laboratory',
      shape: 'polygon', points: '833,183 1099,183 1099,297 1152,297 1152,353 996,353 996,329 773,329 773,296 817,296 817,217',
      labelX: 968, labelY: 279
    },
    {
      id: 'medbay', name: '医務室', enName: 'MedBay',
      shape: 'rect', x: 1120, y: 184, width: 161, height: 106, rx: 10,
      labelX: 1190, labelY: 254
    },
    {
      id: 'upper-decontamination', name: '上部除染室', enName: 'Upper Decontamination',
      shape: 'rect', x: 1165, y: 307, width: 130, height: 90, rx: 8,
      labelX: 1230, labelY: 364
    },
    {
      id: 'lower-decontamination', name: '下部除染室', enName: 'Lower Decontamination',
      shape: 'rect', x: 710, y: 751, width: 118, height: 81, rx: 8,
      labelX: 769, labelY: 772, subLabelY: 786
    },
    {
      id: 'specimen-room', name: '標本室', enName: 'Specimen Room',
      shape: 'polygon', points: '1051,577 1201,577 1224,600 1224,720 1208,742 1031,742 1031,601',
      labelX: 1135, labelY: 673
    }
  ],
  decor: [
    // 紫の岩地に積もった雪と、オフィス東側の溶岩
    { shape: 'path', d: 'M52 139Q98 115 137 143L124 170Q83 181 58 159Z', fill: '#d9e4f0', opacity: 0.22 },
    { shape: 'path', d: 'M253 80Q305 55 357 89L343 130Q280 145 259 120Z', fill: '#d9e4f0', opacity: 0.28 },
    { shape: 'path', d: 'M829 106Q897 67 974 95L981 130Q932 152 862 147Z', fill: '#d9e4f0', opacity: 0.26 },
    { shape: 'path', d: 'M1012 399L1061 376 1128 399 1163 434 1141 490 1104 522 1039 511 1005 475Z', fill: '#672a36', stroke: '#83434a', 'stroke-width': 4 },
    { shape: 'path', d: 'M1025 414L1061 392 1117 411 1146 439 1126 479 1099 503 1051 495 1023 470Z', fill: '#c95136' },
    { shape: 'path', d: 'M1048 432L1077 413 1120 435 1124 454 1098 479 1066 475 1043 461Z', fill: '#ec8c49' },
    { shape: 'path', d: 'M1264 550Q1286 530 1311 544L1311 586Q1284 591 1263 572Z', fill: '#d9e4f0', opacity: 0.24 },
    { shape: 'path', d: 'M883 824Q918 802 950 816L976 844H871Z', fill: '#d9e4f0', opacity: 0.24 },
    // コクピット窓、樹木、砲台、会議卓
    { roomId: 'dropship', shape: 'path', d: 'M471 68L488 52H580L597 68L584 77H484Z', fill: '#7891ab', opacity: 0.38 },
    { roomId: 'o2', shape: 'path', d: 'M45 536L58 514 70 536H62L74 549H42L53 536Z', fill: '#678775', opacity: 0.85 },
    { shape: 'path', d: 'M262 725L280 712 301 727V744L279 751 252 735Z', class: 'room-prop' },
    { roomId: 'office', shape: 'circle', cx: 611, cy: 543, r: 28, class: 'room-prop' },
    // 発電区画の柵とドリル区画の壁。唯一の開口に D1・D9 を置く
    { roomId: 'electrical', shape: 'path', d: 'M252 358H246V398H359V358H278',
      fill: 'none', stroke: '#7c91a7', 'stroke-width': 3 },
    { roomId: 'laboratory', shape: 'path', d: 'M837 300H819V221H892V300H869',
      fill: 'none', stroke: '#7c91a7', 'stroke-width': 3 },
    // 扉のない戸口では、通路に重なる敷居の線を開ける
    { shape: 'rect', x: 512, y: 227, width: 47, height: 8, class: 'corridor', style: 'stroke: none' },
    { shape: 'rect', x: 165, y: 379, width: 11, height: 25, class: 'corridor', style: 'stroke: none' },
    { shape: 'rect', x: 79, y: 704, width: 32, height: 13, class: 'corridor', style: 'stroke: none' },
    { shape: 'rect', x: 686, y: 649, width: 39, height: 8, class: 'corridor', style: 'stroke: none' },
    { shape: 'rect', x: 686, y: 678, width: 39, height: 8, class: 'corridor', style: 'stroke: none' },
    { shape: 'rect', x: 1095, y: 232, width: 29, height: 27, class: 'corridor', style: 'stroke: none' },
    // 12枚の封鎖扉。アイコンは妨害グループごとに1つ
    { shape: 'path', d: 'M374 299v28 M252 358h26 M178 454h33 M177 576h36 M236 665v30 M404 652h31 M350 586v20 M897 532v32 M552 672v36 M837 300h32 M773 300v25 M554 350v28',
      fill: 'none', stroke: '#9aaec1', 'stroke-width': 5, 'stroke-linecap': 'round' },
    // 除染室の4枚の戸
    { shape: 'path', d: 'M1165 318v26 M1210 397h29 M738 751h28 M828 780v24',
      fill: 'none', stroke: '#a5c3c9', 'stroke-width': 5, 'stroke-linecap': 'round' }
  ]
};

const common = '共通タスク';
const short = 'ショートタスク';
const long = 'ロングタスク';

const wiring = {
  name: '配線修理',
  enName: 'Fix Wiring',
  type: common,
  visual: false,
  glyph: '⚡',
  preview: 'wiring',
  description: '左右の同じ色・形の電線をつなぎます。電気室 → 酸素ルーム → オフィス → 上部除染室 → 研究室（上部除染室の入口側） → 研究室（トイレ）の順で、割り当てられた3か所を回ります。',
  tip: '順番は決まっていますが、どの3か所を使うかはタスク一覧で確認しましょう。'
};

const download = {
  name: 'データのダウンロード',
  enName: 'Download Data',
  type: long,
  visual: false,
  glyph: '⬇',
  preview: 'transfer',
  description: '指定された端末で「Download」を押し、転送が終わるのを待ちます。次に通信室の北側の端末でアップロードします。',
  tip: '電気室・酸素ルーム・オフィス・標本室・ウェポンルームのうち、割り当てられた1か所で始めます。'
};

const weatherNode = {
  enName: 'Fix Weather Node',
  visual: false,
  glyph: '🧩',
  preview: 'weatherNode',
  description: '屋外端末の迷路で、始点から終点まで線を通します。続いて研究室の盤で、修理したノードのスイッチを入れます。',
  tip: '修理したノードの名前を覚えておくと、研究室で対応するスイッチを見つけやすくなります。'
};

const waterValve = {
  enName: 'Open Waterways',
  type: long,
  visual: false,
  glyph: '💧',
  preview: 'generic',
  description: 'バルブを反時計回りに回し、水が満ちるまで待ちます。ボイラー室の2か所とオフィス南西の屋外の1か所で行います。',
  tip: '3か所はどの順番で開いても構いません。近いバルブから回りましょう。'
};

const temperature = {
  name: '気温を記録する',
  enName: 'Record Temperature',
  type: short,
  visual: false,
  glyph: '🌡',
  preview: 'temperature',
  description: '上下ボタンを押して、左の数値を右に表示された気温に合わせます。端末は研究室と溶岩のそばにあり、指定された方で行います。',
  tip: '数字が離れているときは長押しし、近づいたら1回ずつ押しましょう。'
};

const tasks = [
  // ドロップシップと北側の屋外
  {
    id: 'dropship-chart', roomId: 'dropship', room: 'ドロップシップ (Dropship)',
    name: '航路設定', enName: 'Chart Course', type: short, visual: false,
    x: 506, y: 45, glyph: '📍', preview: 'chart',
    description: '画面の船をドラッグし、線に沿って経由点を順に通ります。',
    tip: '経由点が反応したのを確かめてから、次の点へ進みましょう。'
  },
  {
    id: 'dropship-keys', roomId: 'dropship', room: 'ドロップシップ (Dropship)',
    name: '鍵を差し込む', enName: 'Insert Keys', type: common, visual: false,
    x: 560, y: 45, glyph: '🔑', preview: 'insertKeys',
    description: '鍵を光っている鍵穴へドラッグして差し込み、90度回します。',
    tip: '割り当てられていれば、試合開始直後に船を出る前に済ませられます。'
  },
  {
    id: 'fuel-east', room: '屋外 (Outside) - ドロップシップ右側',
    name: '燃料補給（注入）', enName: 'Fuel Engines (Right)', type: long, visual: false,
    x: 711, y: 224, glyph: '⛽', preview: 'fuel',
    description: '保管庫で缶を満たしてから右側のエンジンへ運び、ボタンを長押しして給油します。次に保管庫で缶を満たし直します。',
    tip: '右側への給油が終わったら、保管庫に戻って左側の分を用意しましょう。'
  },
  {
    id: 'fuel-west', room: '屋外 (Outside) - ドロップシップ左側',
    name: '燃料補給（注入）', enName: 'Fuel Engines (Left)', type: long, visual: false,
    x: 346, y: 228, glyph: '⛽', preview: 'fuel',
    description: '右側に給油した後、保管庫で満たし直した缶を使い、左側のエンジンへ給油します。ボタンを長押しすると燃料が入ります。',
    tip: '左側の給油が最後の工程です。'
  },
  { ...weatherNode, id: 'weather-ca', room: '屋外 (Outside) - ドロップシップと研究室の間',
    name: '気象ノードを修理する（CA）', type: short, x: 750, y: 237 },

  // 西側の電気室・酸素ルーム・ボイラー室
  { ...wiring, id: 'electrical-wiring', roomId: 'electrical', room: '電気室 (Electrical)', x: 123, y: 288 },
  { ...download, id: 'electrical-download', roomId: 'electrical', room: '電気室 (Electrical)', x: 227, y: 289 },
  {
    id: 'o2-tree', roomId: 'o2', room: '酸素ルーム (O2) - 樹木室',
    name: '木を監視する', enName: 'Monitor Tree', type: short, visual: false,
    x: 65, y: 506, glyph: '🌳', preview: 'divert',
    description: '4本のスライダーを動かして、それぞれの色の目盛りの高さにそろえます。',
    tip: '1色ずつ合わせると調整漏れを防げます。'
  },
  { ...download, id: 'o2-download', roomId: 'o2', room: '酸素ルーム (O2) - 樹木室', x: 118, y: 505 },
  { ...wiring, id: 'o2-wiring', roomId: 'o2', room: '酸素ルーム (O2) - 主室', x: 210, y: 600 },
  {
    id: 'o2-canisters', roomId: 'o2', room: '酸素ルーム (O2) - キャニスター区画',
    name: 'キャニスターをいっぱいにする', enName: 'Fill Canisters', type: short, visual: false,
    x: 65, y: 620, glyph: '🫙', preview: 'generic',
    description: '画面上の容器をノズルにつなぎ、満タンになったら外します。同じ操作を2本行います。',
    tip: '1本目が満杯になったことを確かめてから、2本目に交換しましょう。'
  },
  {
    id: 'o2-garbage', roomId: 'o2', room: '酸素ルーム (O2) - 主室',
    name: 'ゴミ出し', enName: 'Empty Garbage', type: short, visual: false,
    x: 181, y: 648, glyph: '🗑', preview: 'garbage',
    description: 'レバーを下に引き、画面内のゴミがすべて落ちるまで押さえます。作業はこの端末で完了します。',
    tip: '可視タスクが有効なら、医務室の「スキャンをする」かウェポンルームの「隕石を破壊する」を仲間に見てもらえます。'
  },
  {
    id: 'boiler-water-jug', roomId: 'boiler-room', room: 'ボイラー室 (Boiler Room) - 北西',
    name: 'ウォーターボトルを取り換える（ボイラー室）', enName: 'Replace Water Jug (Boiler Room)', type: long, visual: false,
    x: 58, y: 733, glyph: '🚰', preview: 'waterJug',
    description: '赤いボタンを長押しして、片方の容器からもう片方へ水を移します。その後はオフィス西側の給水器へ向かいます。',
    tip: '水路を開くタスクもあれば、同じ部屋のバルブを先に回しておくと戻る手間が省けます。'
  },
  { ...waterValve, id: 'water-boiler-east', roomId: 'boiler-room', room: 'ボイラー室 (Boiler Room) - 東側',
    name: '水路を開く（ボイラー室・東）', x: 132, y: 799 },
  { ...waterValve, id: 'water-boiler-west', roomId: 'boiler-room', room: 'ボイラー室 (Boiler Room) - 西側',
    name: '水路を開く（ボイラー室・西）', x: 58, y: 799 },
  { ...weatherNode, id: 'weather-tb', room: '屋外 (Outside) - 酸素ルームと通信室の間',
    name: '気象ノードを修理する（TB）', type: long, x: 282, y: 500 },
  { ...weatherNode, id: 'weather-iro', room: '屋外 (Outside) - ボイラー室とウェポンルームの間',
    name: '気象ノードを修理する（IRO）', type: long, x: 243, y: 787 },

  // 通信室・ウェポンルーム・保管庫
  {
    id: 'communications-wifi', roomId: 'communications', room: '通信室 (Communications) - 北西',
    name: 'Wi-Fiを再起動する', enName: 'Reboot Wifi', type: long, visual: false,
    x: 379, y: 488, glyph: '📶', preview: 'generic',
    description: 'レバーを下げて60秒のカウントダウンを始めます。時間が過ぎたら同じ端末でレバーを上げます。',
    tip: 'カウントが始まったら、待ち時間に近くのタスクを進めましょう。'
  },
  {
    id: 'communications-upload', roomId: 'communications', room: '通信室 (Communications) - 北側',
    name: 'データのアップロード', enName: 'Upload Data', type: long, visual: false,
    x: 422, y: 488, glyph: '⬆', preview: 'transfer',
    description: '割り当てられた端末でダウンロードを終えた後、通信室で「Upload」を押し、転送完了まで待ちます。',
    tip: '通信室に寄るほかの用事とまとめると、遠回りを減らせます。'
  },
  {
    id: 'weapons-asteroids', roomId: 'weapons', room: 'ウェポンルーム (Weapons) - 西側',
    name: '隕石を破壊する', enName: 'Clear Asteroids', type: short, visual: true,
    x: 328, y: 696, glyph: '☄', preview: 'asteroids',
    description: '画面を横切る小惑星を狙い、合計20個を撃ち落とします。',
    tip: '可視タスクが有効なら、ウェポンルームの西側にある砲台の発射を仲間に見てもらえます。'
  },
  { ...download, id: 'weapons-download', roomId: 'weapons', room: 'ウェポンルーム (Weapons) - 東側', x: 442, y: 696 },
  {
    id: 'storage-fuel', roomId: 'storage', room: '保管庫 (Storage)',
    name: '燃料補給（給油）', enName: 'Fuel Engines (Fuel Can)', type: long, visual: false,
    x: 652, y: 363, glyph: '⛽', preview: 'fuel',
    description: '保管庫でボタンを長押しして燃料缶を満たし、ドロップシップ右側のエンジンへ運びます。保管庫で補充して、今度は左側へ運びます。',
    tip: '保管庫 → 右側 → 保管庫 → 左側の4工程です。'
  },
  { ...weatherNode, id: 'weather-gi', room: '屋外 (Outside) - 電気室と保管庫の間',
    name: '気象ノードを修理する（GI）', type: long, x: 469, y: 396 },
  { ...weatherNode, id: 'weather-pd', room: '屋外 (Outside) - ウェポンルーム南東',
    name: '気象ノードを修理する（PD）', type: long, x: 489, y: 795 },

  // オフィス・管理室棟の周辺
  {
    id: 'office-water-jug', roomId: 'office', room: 'オフィス (Office) - 西側の給水器',
    name: 'ウォーターボトルを取り換える（オフィス）', enName: 'Replace Water Jug (Office)', type: long, visual: false,
    x: 536, y: 515, glyph: '🚰', preview: 'waterJug',
    description: 'ボイラー室で水を用意してから、オフィスの給水器で赤いボタンを長押しして水を移します。',
    tip: 'オフィスへ向かう前に、ボイラー室の工程が済んでいるか確認しましょう。'
  },
  { ...wiring, id: 'office-wiring', roomId: 'office', room: 'オフィス (Office) - 西側', x: 532, y: 582 },
  {
    id: 'office-card', roomId: 'office', room: 'オフィス (Office) - 東側北壁',
    name: 'カードスワイプ', enName: 'Swipe Card', type: common, visual: false,
    x: 760, y: 519, glyph: '💳', preview: 'card',
    description: '財布からカードを取り出し、読み取り機の左から右へ一定の速さで通します。',
    tip: '失敗メッセージを見て、次のスワイプを少し速く、または遅くしてみましょう。'
  },
  {
    id: 'office-boarding-pass', roomId: 'office', room: 'オフィス (Office) - カードとバイタルの間',
    name: '搭乗券をスキャンする', enName: 'Scan Boarding Pass', type: common, visual: false,
    x: 806, y: 519, glyph: '🎫', preview: 'card',
    description: '左の矢印を押して搭乗券を出し、裏返してから赤い読み取り面に置きます。',
    tip: '読み取れないときは、バーコードの面が見えているか確かめましょう。'
  },
  { ...download, id: 'office-download', roomId: 'office', room: 'オフィス (Office) - 東側北壁、バイタルの右隣', x: 882, y: 526 },
  { ...waterValve, id: 'water-outside', room: '屋外 (Outside) - オフィス／管理室棟の南西',
    name: '水路を開く（屋外）', x: 582, y: 746 },
  { ...temperature, id: 'outside-temperature', room: '屋外 (Outside) - 溶岩溜まりのそば', x: 975, y: 491 },

  // 研究室・医務室・上部除染室
  {
    id: 'laboratory-drill', roomId: 'laboratory', room: '研究室 (Laboratory) - 西側のドリル区画',
    name: 'ドリルを修理する', enName: 'Repair Drill', type: short, visual: false,
    x: 870, y: 246, glyph: '🛠', preview: 'generic',
    description: '研究室の西側にあるドリル区画へ南の扉から入ります。パネルの赤い感嘆符を、すべて消えるまで繰り返し押します。',
    tip: '1か所ずつ消していくと、残った印を見つけやすくなります。'
  },
  {
    id: 'laboratory-weather-switches', roomId: 'laboratory', room: '研究室 (Laboratory) - 西寄り',
    name: '気象ノードを修理する（スイッチ盤）', enName: 'Fix Weather Node (Switch Panel)',
    type: 'ショートタスク／ロングタスク', visual: false, x: 911, y: 234, glyph: '🔌', preview: 'switches',
    description: '屋外で指定ノードの迷路を解いてから、ここで対応するスイッチを入れます。CA・MLGはショート、GI・IRO・PD・TBはロングです。',
    tip: '屋外で作業したノードのラベルが点滅するので、同じ名前を盤で探しましょう。'
  },
  { ...temperature, id: 'laboratory-temperature', roomId: 'laboratory', room: '研究室 (Laboratory) - 北寄り', x: 967, y: 232 },
  {
    id: 'laboratory-telescope', roomId: 'laboratory', room: '研究室 (Laboratory) - 医務室寄りの北壁',
    name: '望遠鏡を調整する', enName: 'Align Telescope', type: short, visual: false,
    x: 1044, y: 209, glyph: '🔭', preview: 'steering',
    description: '望遠鏡を動かし、右下の見本と同じ天体を視野の中央に捉えます。',
    tip: '目標に近づくほど音の間隔が短くなります。'
  },
  { ...wiring, id: 'laboratory-entry-wiring', roomId: 'laboratory', room: '研究室 (Laboratory) - 上部除染室入口のそば', x: 1130, y: 324 },
  { ...wiring, id: 'laboratory-toilet-wiring', roomId: 'laboratory', room: '研究室 (Laboratory) - トイレ', x: 1019, y: 331 },
  { ...wiring, id: 'upper-decon-wiring', roomId: 'upper-decontamination', room: '上部除染室 (Upper Decontamination) - 北壁', x: 1267, y: 328 },
  {
    id: 'medbay-sample', roomId: 'medbay', room: '医務室 (MedBay) - 北壁側',
    name: 'サンプル検査', enName: 'Inspect Sample', type: long, visual: false,
    x: 1148, y: 207, glyph: '🧪', preview: 'sample',
    description: 'ボタンを押して検査を始めます。60秒後に同じ端末に戻り、赤くなった試験管の下のボタンを押します。',
    tip: '待ち時間に研究室の別のタスクを済ませましょう。'
  },
  {
    id: 'medbay-scan', roomId: 'medbay', room: '医務室 (MedBay) - 東側の丸い台',
    name: 'スキャンをする', enName: 'Submit Scan', type: short, visual: true,
    x: 1244, y: 254, glyph: '✚', preview: 'scan',
    description: '円形の台に乗り、約10秒間スキャンが完了するのを待ちます。台は1人ずつ使います。',
    tip: '可視タスクが有効なら、そばにいる仲間にもスキャンの光が見えます。'
  },
  { ...weatherNode, id: 'weather-mlg', room: '屋外 (Outside) - 研究室南、溶岩の北側',
    name: '気象ノードを修理する（MLG）', type: short, x: 942, y: 402 },

  // 標本室
  {
    id: 'specimen-reactor', roomId: 'specimen-room', room: '標本室 (Specimen Room) - 北西側',
    name: '原子炉の起動', enName: 'Start Reactor', type: long, visual: false,
    x: 1071, y: 605, glyph: '⚛', preview: 'reactorTask',
    description: '左の画面で光るマスの順番を覚え、右のボタンで同じ順番を入力します。光るマスが1つずつ増え、5段階で完了します。',
    tip: 'それまでの順番を思い出しながら、最後に追加されたマスを覚えましょう。'
  },
  {
    id: 'specimen-manifolds', roomId: 'specimen-room', room: '標本室 (Specimen Room) - 西側',
    name: 'パネルのロック解除', enName: 'Unlock Manifolds', type: short, visual: false,
    x: 1057, y: 651, glyph: '🔢', preview: 'manifolds',
    description: '並びがばらばらになっているボタンを、1から10まで順番に押します。',
    tip: 'ボタンを押しながら次に押す数字を探すと、スムーズに進められます。'
  },
  {
    id: 'specimen-artifacts', roomId: 'specimen-room', room: '標本室 (Specimen Room) - 北側',
    name: '遺物を保管する', enName: 'Store Artifacts', type: short, visual: false,
    x: 1132, y: 610, glyph: '💎', preview: 'artifact',
    description: '左の4つの遺物をドラッグし、右側のケースの形が合うくぼみに入れます。',
    tip: '輪郭がはっきり違う遺物からしまうと、残りを見分けやすくなります。'
  },
  { ...download, id: 'specimen-download', roomId: 'specimen-room', room: '標本室 (Specimen Room) - 北東側', x: 1187, y: 607 }
];

const seismic = {
  category: '致命的サボタージュ（60秒）',
  critical: true,
  isDoor: false,
  timer: 60,
  glyph: '⚠',
  preview: 'critical',
  previewLabel: 'SEISMIC',
  previewHint: '左右で2人同時に長押し！',
  effect: '60秒のカウントダウンが始まり、時間内に解除できなければインポスターの勝利になります。死体の通報で会議が始まると、耐震装置の故障も解除されます。'
};

const doorSabotage = {
  enName: 'Door Sabotage',
  category: '移動妨害',
  critical: false,
  isDoor: true,
  glyph: '🚪',
  preview: 'doorSwitches',
  howToFix: '閉まっている扉を調べ、8個のスイッチのうち赤く示された4個を切り替えます。扉は手動で開けるまで閉まっています。'
};

const sabotages = [
  {
    ...seismic, id: 'sab-seismic-west', room: '屋外 (Outside) - ドロップシップ左側',
    name: '耐震装置故障（左側）', enName: 'Reset Seismic Stabilizers (West)', x: 195, y: 158,
    howToFix: '左の手形パネルを押し続けます。別の1人がドロップシップ右側のパネルを同時に押すと解除できます。',
    tip: 'クルーが南側に集まっているときは、北の左右に人を分けられます。'
  },
  {
    ...seismic, id: 'sab-seismic-east', room: '屋外 (Outside) - ドロップシップ右側',
    name: '耐震装置故障（右側）', enName: 'Reset Seismic Stabilizers (East)', x: 770, y: 132,
    howToFix: '右の手形パネルを押し続けます。別の1人がドロップシップ左側のパネルを同時に押すと解除できます。',
    tip: '会議卓のあるオフィスから離れた位置に向かわせることができます。'
  },
  {
    id: 'sab-lights', roomId: 'electrical', room: '電気室 (Electrical) - 東側の発電区画',
    name: '停電', enName: 'Fix Lights', category: '視界妨害', critical: false, isDoor: false,
    x: 324, y: 375, glyph: '💡', preview: 'sabLights',
    effect: 'クルーの視界が狭くなります。インポスターの視界は維持されます。',
    howToFix: '電気室東側の発電区画に柵の扉から入り、遮断器を1人で操作してランプをすべて緑にそろえます。',
    tip: '屋外を横断するクルー同士の視認を難しくし、発電区画に人を集められます。'
  },
  {
    id: 'sab-comms', room: '屋外 (Outside) - 通信室北東のアンテナ',
    name: '通信妨害', enName: 'Comms Sabotaged', category: '情報妨害', critical: false, isDoor: false,
    x: 466, y: 473, glyph: '📡', preview: 'sabComms',
    effect: 'クルーのタスク一覧とタスクへの案内矢印が消え、全体のタスク進捗がゲージに表示されなくなります。アドミン・監視カメラ・バイタルやエンジニアのベントは使えません。タスク端末は引き続き操作できます。',
    howToFix: '通信室の北東にある屋外アンテナを1人で調べ、ダイヤルを回して波形が重なり赤ランプが消える位置に合わせます。',
    tip: 'カメラで移動を追われているときや、バイタルで生存（OK）から死亡（DED）に変わる瞬間を見られそうなときに使えます。'
  },
  {
    ...doorSabotage, id: 'door-electrical', roomId: 'electrical', room: '電気室 (Electrical)',
    name: 'ドア閉鎖（電気室）', x: 349, y: 313,
    effect: '電気室の東口、発電区画の柵の出入口、酸素ルームへの廊下の北扉を閉めます。',
    tip: '停電時に重ねると、遮断器までの移動に手間をかけられます。'
  },
  {
    ...doorSabotage, id: 'door-o2', roomId: 'o2', room: '酸素ルーム (O2)',
    name: 'ドア閉鎖（酸素ルーム）', x: 214, y: 675,
    effect: '電気室への廊下の南扉と、屋外への南東口を閉めます。',
    tip: '電気室と酸素ルームで別々に封鎖できるので、廊下の両端を閉められます。'
  },
  {
    ...doorSabotage, id: 'door-communications', roomId: 'communications', room: '通信室 (Communications)',
    name: 'ドア閉鎖（通信室）', x: 374, y: 581,
    effect: '通信室の南西の出入口を閉めます。',
    tip: 'アップロードや Wi-Fi の再起動で立ち寄るクルーの足を止められます。'
  },
  {
    ...doorSabotage, id: 'door-weapons', roomId: 'weapons', room: 'ウェポンルーム (Weapons)',
    name: 'ドア閉鎖（ウェポンルーム）', x: 416, y: 668,
    effect: 'ウェポンルームの北寄りの出入口を閉めます。',
    tip: '出入口が1つなので、タスク中のプレイヤーが屋外へ戻るのを遅らせられます。'
  },
  {
    ...doorSabotage, id: 'door-storage', roomId: 'storage', room: '保管庫 (Storage)',
    name: 'ドア閉鎖（保管庫）', x: 575, y: 364,
    effect: '保管庫の西側の出入口を閉めます。',
    tip: 'エンジンへの給油で燃料缶を取りに戻るプレイヤーを足止めできます。'
  },
  {
    ...doorSabotage, id: 'door-office', roomId: 'office', room: 'オフィス (Office)',
    name: 'ドア閉鎖（オフィス）', x: 876, y: 612,
    effect: 'オフィスの東口と、管理室との共用通路から屋外へ出る西口の2枚を閉めます。',
    tip: '緊急会議ボタンやバイタルへ向かうプレイヤーに、扉の解除を強いられます。'
  },
  {
    ...doorSabotage, id: 'door-laboratory', roomId: 'laboratory', room: '研究室 (Laboratory)',
    name: 'ドア閉鎖（研究室）', x: 816, y: 314,
    effect: '研究室の西入口と、ドリル区画の南側にある出入口を閉めます。上部除染室のドアは除染の手順に沿って動きます。',
    tip: '研究室の西入口で足止めできます。標本室から上部除染室を通って研究室へ入る経路も意識しましょう。'
  }
];

const camera = {
  kind: 'camera',
  shape: 'circle',
  r: 14,
  badge: '監視カメラ',
  glyph: '📹',
  details: [
    'セキュリティルームのモニターで、この方向の映像に切り替えられます。',
    '通信妨害中は映像を確認できません。'
  ]
};

const surveillance = [
  {
    id: 'security-monitor', roomId: 'security', kind: 'monitor',
    shape: 'rect', x: 83, y: 416, width: 45, height: 30,
    title: '監視カメラ モニター（セキュリティ）', subtitle: 'Security Cameras',
    badge: '監視設備（共通）', glyph: '📹', preview: 'cameraSwitch',
    description: 'セキュリティルームの端末で、屋外の6方向の映像をリアルタイムで確認できます。左右の矢印で1画面ずつ切り替えます。',
    details: [
      '映像は East、Central、Northeast、South、Southwest、Northwest の6方向です。地図のカメラマーカーは設置位置の目安です。',
      '停電中も映像を見られます。通信妨害中はモニターを使えません。',
      '入口を通ったプレイヤーがどちらへ向かったか、次の映像と合わせて確認しましょう。'
    ]
  },
  {
    ...camera, id: 'cam-east', cx: 928, cy: 512,
    title: '監視カメラ（東）', subtitle: 'Camera - East',
    description: 'オフィス東口の外と、溶岩溜まりへ向かう屋外の道を映します。'
  },
  {
    ...camera, id: 'cam-central', cx: 492, cy: 512,
    title: '監視カメラ（中央）', subtitle: 'Camera - Central',
    description: '通信室とオフィスの西側の間にある屋外の道を映します。'
  },
  {
    ...camera, id: 'cam-northeast', cx: 786, cy: 282,
    title: '監視カメラ（北東）', subtitle: 'Camera - Northeast',
    description: '研究室西側の入口と、その手前の屋外を映します。'
  },
  {
    ...camera, id: 'cam-south', cx: 560, cy: 653,
    title: '監視カメラ（南）', subtitle: 'Camera - South',
    description: 'オフィス西側から管理室・屋外へ続く動線を映します。'
  },
  {
    ...camera, id: 'cam-southwest', cx: 177, cy: 725,
    title: '監視カメラ（南西）', subtitle: 'Camera - Southwest',
    description: '酸素ルーム南東と、ボイラー室側の屋外を映します。'
  },
  {
    ...camera, id: 'cam-northwest', cx: 387, cy: 286,
    title: '監視カメラ（北西）', subtitle: 'Camera - Northwest',
    description: '電気室東口の外と、ドロップシップ左側の屋外へ向かう道を映します。'
  },
  {
    id: 'admin-table', roomId: 'admin', kind: 'admin',
    shape: 'rect', x: 724, y: 692, width: 50, height: 27,
    title: 'アドミン（管理室マップ）', subtitle: 'Admin Table',
    badge: '監視設備（共通）', preview: 'admin',
    description: '管理室の卓を使うと、表示対象の部屋に今何人いるかが分かります。プレイヤーの名前や色は表示されません。',
    details: [
      '屋外や廊下は表示されず、ボイラー室・上部除染室・下部除染室にも個別の人数表示がありません。',
      '死体も表示の対象です。バイタルで死亡を確認した直後の人数と照合すると、探す場所を絞れます。',
      '通信妨害中は使えません。'
    ]
  },
  {
    id: 'office-vitals', roomId: 'office', kind: 'vitals',
    shape: 'circle', cx: 849, cy: 517, r: 15,
    title: 'バイタル（オフィス）', subtitle: 'Vitals',
    badge: '監視設備（共通）', preview: 'vitals',
    description: 'オフィス東側で各プレイヤーの生存状況を色ごとに確認できます。',
    details: [
      'OK は生存、DED は今のラウンド中の死亡、D/C は離脱や以前の会議までの脱落を示します。',
      '生存（OK）から死亡（DED）に変わる瞬間を見たら、会議で目撃情報と照合しましょう。',
      '通信妨害中は使えません。'
    ]
  }
];

const emergencyButtonAvailability = '停電・通信妨害・耐震装置の故障中は緊急会議ボタンを押せません。扉の閉鎖中は押せます。';
const bodyReportEffect = '死体の通報でも会議を開けます。通報で会議が始まると耐震装置の故障は解除されますが、停電と通信妨害は会議後も続きます。';

const features = [
  {
    id: 'emergency-button', roomId: 'office', kind: 'button', shape: 'circle', cx: 611, cy: 543, r: 17,
    title: '緊急会議ボタン', subtitle: 'Emergency Button - Office',
    badge: 'マップの仕掛け', preview: 'button',
    description: 'オフィス西側のテーブルでボタンを押すと、緊急会議を開けます。',
    details: [
      emergencyButtonAvailability,
      bodyReportEffect,
      '1人が押せる回数と会議後の待ち時間はロビー設定に従います。'
    ]
  },
  {
    id: 'spawn-dropship', roomId: 'dropship', kind: 'spawn', shape: 'circle', cx: 530, cy: 153, r: 15,
    title: '試合開始地点', subtitle: 'Starting Spawn - Dropship',
    badge: '出現地点', glyph: '🚀',
    description: '試合開始時は、全員がマップ北のドロップシップ内に出現します。南のランプから屋外に出られます。',
    details: ['標準の Classic では出現地点は固定です。「鍵を差し込む」や「航路設定」が割り当てられていれば、ドロップシップを出る前に済ませられます。']
  },
  {
    id: 'spawn-office', roomId: 'office', kind: 'spawn', shape: 'circle', cx: 662, cy: 550, r: 15,
    title: '会議後の出現地点', subtitle: 'Meeting Spawn - Office',
    badge: '出現地点', glyph: '◆',
    description: '緊急会議や死体通報による会議が終わると、オフィスの会議テーブル付近に集合します。',
    details: ['東口は溶岩側の屋外へ、西側の通路は管理室や南西の屋外へ続きます。']
  },
  {
    id: 'upper-decon', roomId: 'upper-decontamination', kind: 'decon', shape: 'circle', cx: 1200, cy: 330, r: 15,
    title: '上部除染室', subtitle: 'Upper Decontamination - Laboratory',
    badge: 'マップの仕掛け', preview: 'decon',
    description: '上部除染室は研究室の東側から標本室へ向かう途中にあります。扉を操作して入り、霧が出た後に反対側の扉が開いたら通れます。',
    details: ['標本室まで南に長い屋内通路が続きます。移動前に標本室で行うタスクをまとめて確認しましょう。']
  },
  {
    id: 'lower-decon', roomId: 'lower-decontamination', kind: 'decon', shape: 'circle', cx: 769, cy: 812, r: 14,
    title: '下部除染室', subtitle: 'Lower Decontamination - Admin',
    badge: 'マップの仕掛け', preview: 'decon',
    description: '下部除染室は管理室の南側から標本室へ通じます。霧が出た後、反対側の扉が開くと東へ進めます。',
    details: ['標本室に着いた後は同じ道で戻るか、上部除染室を通って研究室へ抜けられます。']
  },
  {
    id: 'manual-door', kind: 'door', shape: 'circle', cx: 552, cy: 693, r: 16,
    title: '手動で開ける扉', subtitle: 'Manual Doors - Office West Entrance',
    badge: 'マップの仕掛け', preview: 'doorSwitches',
    description: '封鎖された扉は、近づいて操作し、8個のうち赤い4個のスイッチを切り替えると開けられます。',
    details: [
      'この西口を含め、電気室・酸素ルーム・ウェポンルーム・通信室・オフィス・研究室・保管庫の計12枚が封鎖の対象です。',
      '開けるには手動での操作が必要です。上部除染室と下部除染室の扉は除染の手順に沿って動きます。'
    ]
  },
  {
    id: 'stabilizer-west', kind: 'other', shape: 'circle', cx: 166, cy: 131, r: 14,
    title: '左の耐震装置', subtitle: 'Seismic Stabilizer - West',
    badge: 'マップの仕掛け', glyph: '✋', preview: 'generic',
    description: 'ドロップシップの左側にある屋外の耐震装置です。故障時は手形パネルを長押しします。',
    details: ['60秒以内に、右側の装置を担当するもう1人と同時に押すと解除できます。']
  },
  {
    id: 'stabilizer-east', kind: 'other', shape: 'circle', cx: 751, cy: 97, r: 14,
    title: '右の耐震装置', subtitle: 'Seismic Stabilizer - East',
    badge: 'マップの仕掛け', glyph: '✋', preview: 'generic',
    description: 'ドロップシップの右側にある屋外の耐震装置です。故障時は手形パネルを長押しします。',
    details: ['60秒以内に、左側の装置を担当するもう1人と同時に押すと解除できます。']
  },
  {
    id: 'ground-holes', kind: 'other', shape: 'circle', cx: 286, cy: 193, r: 15,
    title: '地面の穴（ベント）', subtitle: 'Vent Holes',
    badge: 'マップの仕掛け', glyph: '◉', preview: 'vent',
    description: 'Polus のベントは地面に開いた穴で、12か所が4系統に分かれています。インポスターと、役職が有効な場合のエンジニアが使えます。',
    details: ['インポスター表示で穴を選ぶと、直接移動できる穴と系統が分かります。']
  },
  {
    id: 'lava-pool', kind: 'other', shape: 'circle', cx: 1093, cy: 452, r: 17,
    title: '溶岩溜まり', subtitle: 'Lava Pool - Outside',
    badge: 'マップの仕掛け', glyph: '🌋', preview: 'generic',
    description: 'オフィス東の屋外にある目印です。会議の投票で追放されたプレイヤーが溶岩へ落ちる演出があります。',
    details: ['地上の道は溶岩の西側を通ります。そばの屋外端末で気温を記録する場合があります。']
  }
];

const vents = [
  { id: 'v-electrical', roomId: 'electrical', room: '電気室の西側廊下', x: 88, y: 329, connects: ['v-node-tb', 'v-o2'] },
  { id: 'v-node-tb', room: '電気室南東の屋外（TB方面）', x: 248, y: 465, connects: ['v-electrical', 'v-o2'] },
  { id: 'v-o2', roomId: 'o2', room: '酸素ルームの樹木室', x: 145, y: 535, connects: ['v-electrical', 'v-node-tb'] },
  { id: 'v-outside-comms', room: '通信室南口の外', x: 400, y: 624, connects: ['v-office', 'v-storage'] },
  { id: 'v-office', roomId: 'office', room: 'オフィス西側', x: 528, y: 621, connects: ['v-outside-comms', 'v-storage'] },
  { id: 'v-storage', roomId: 'storage', room: '保管庫東側', x: 696, y: 396, connects: ['v-outside-comms', 'v-office'] },
  { id: 'v-admin', roomId: 'admin', room: '管理室南西', x: 644, y: 794, connects: ['v-node-mlg', 'v-outside-admin'] },
  { id: 'v-outside-admin', room: '管理室南西の外壁側', x: 598, y: 791, connects: ['v-admin'] },
  { id: 'v-node-mlg', room: '研究室南の屋外（MLG付近）', x: 977, y: 387, connects: ['v-admin', 'v-lab-bathroom'] },
  { id: 'v-lab-bathroom', roomId: 'laboratory', room: '研究室のトイレ', x: 1071, y: 330, connects: ['v-node-mlg'] },
  { id: 'v-electrical-north', room: '電気室北東の屋外（左耐震装置側）', x: 317, y: 260, connects: ['v-node-ca'] },
  { id: 'v-node-ca', room: '研究室西の屋外（CA付近）', x: 744, y: 275, connects: ['v-electrical-north'] }
];

const ventNetworks = [
  { id: 'west', label: '電気室・TB方面の屋外・酸素ルーム',
    ventIds: ['v-electrical', 'v-node-tb', 'v-o2'] },
  { id: 'central', label: '通信室南口の外・オフィス・保管庫',
    ventIds: ['v-outside-comms', 'v-office', 'v-storage'] },
  { id: 'laboratory-admin', label: '研究室トイレ ⇔ MLG付近 ⇔ 管理室 ⇔ 管理室南西の外',
    ventIds: ['v-lab-bathroom', 'v-node-mlg', 'v-admin', 'v-outside-admin'] },
  { id: 'north', label: '電気室北東の屋外 ⇔ 研究室西の屋外',
    ventIds: ['v-electrical-north', 'v-node-ca'] }
];

export default {
  id: 'polus',
  name: 'Polus',
  nameJa: 'ポーラス',
  badge: 'POLUS',
  viewBox: { width: 1360, height: 880 },
  theme: { inner: '#3c334e', outer: '#211b30', stars: false, grid: false },
  ventStyle: 'hole',
  rules: {
    emergencyButton: `オフィス西側のテーブルに緊急会議ボタンがあります。${emergencyButtonAvailability}${bodyReportEffect}`,
    criticalSabotages: '耐震装置が故障したら、60秒以内にドロップシップ左右のパネルを2人で同時に長押ししましょう。',
    notes: [
      '試合開始時はドロップシップ、会議後はオフィスに出現します。',
      '標本室へは、上部除染室または下部除染室を経由します。',
      '閉鎖された扉は赤い4個のスイッチを切り替えて開けます。',
      '地面の穴はインポスターとエンジニアが使えます。'
    ]
  },
  geometry,
  tasks,
  sabotages,
  surveillance,
  features,
  vents,
  ventNetworks
};
