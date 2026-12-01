// MIRA HQ の模式図とクラシックのデータ。位置と接続の根拠は research/mira.md。

const geometry = {
  corridors: [
    // 発射台と逆Y字の南西端。ロッカールーム・通信室・医務室への分岐を含む。
    { shape: 'polygon', points: [
      '228,821 300,821 376,908 480,908 480,888 524,888 524,908 566,908 621,860 621,665',
      '674,665 674,718 699,718 699,760 674,760 674,868 700,868 700,910 643,910',
      '589,957 353,957 274,867 228,867'
    ].join(' ') },

    // 除染室北の横廊下は原子炉と研究室の間だけをつなぐ。
    { shape: 'polygon', points: '423,491 542,491 542,537 523,537 523,576 473,576 473,537 423,537' },
    { shape: 'rect', x: 473, y: 784, width: 50, height: 31 }, // 除染室南の扉

    // 逆Y字の北端から温室へ。途中でオフィスと管理室に分かれる。
    { shape: 'polygon', points: '827,190 882,190 882,274 909,274 909,318 882,318 882,410 827,410 827,367 804,367 804,329 827,329' },

    { shape: 'rect', x: 925, y: 836, width: 48, height: 40 }, // カフェテリアから保管庫へ
    // バルコニーの左右のガラス扉。間には床を引かず、2か所だけで接続する。
    { shape: 'rect', x: 987, y: 895, width: 46, height: 53 },
    { shape: 'rect', x: 1151, y: 895, width: 46, height: 53 }
  ],
  rooms: [
    { id: 'launchpad', name: '発射台', enName: 'Launchpad', shape: 'polygon',
      points: '49,761 209,761 241,795 241,876 212,914 49,914 27,890 27,789',
      labelX: 151, labelY: 796 },
    { id: 'locker-room', name: 'ロッカールーム', enName: 'Locker Room', shape: 'rect',
      x: 374, y: 800, width: 179, height: 104, rx: 10, labelX: 464, labelY: 823 },
    { id: 'decontamination', name: '除染室', enName: 'Decontamination', shape: 'rect',
      x: 449, y: 559, width: 99, height: 232, rx: 7, labelX: 498, labelY: 663 },
    { id: 'reactor', name: '原子炉', enName: 'Reactor', shape: 'polygon',
      points: '278,386 413,386 439,414 439,554 412,582 278,582 250,554 250,414',
      labelX: 346, labelY: 429 },
    { id: 'laboratory', name: '研究室', enName: 'Laboratory', shape: 'polygon',
      points: '488,389 657,389 684,418 684,571 553,571 553,559 518,534 518,467 488,467',
      labelX: 589, labelY: 473 },
    { id: 'communications', name: '通信室', enName: 'Communications', shape: 'rect',
      x: 683, y: 690, width: 148, height: 130, rx: 11, labelX: 757, labelY: 760 },
    { id: 'medbay', name: '医務室', enName: 'MedBay', shape: 'rect',
      x: 683, y: 842, width: 150, height: 151, rx: 12, labelX: 754, labelY: 868 },

    // 廊下色を使い、部屋と同じ仕組みで日英ラベルを出す。
    { id: 'hallway', name: '逆Y字通路', enName: 'Hallway', shape: 'polygon', class: 'corridor',
      points: '827,388 882,388 882,509 1070,650 1070,730 1017,730 1017,678 854,552 674,690 621,690 621,661 827,509',
      labelX: 854, labelY: 524, subLabelY: 541 },
    { id: 'office', name: 'オフィス', enName: 'Office', shape: 'rect',
      x: 668, y: 222, width: 150, height: 157, rx: 12, labelX: 755, labelY: 290 },
    { id: 'admin', name: '管理室', enName: 'Admin', shape: 'rect',
      x: 891, y: 222, width: 157, height: 158, rx: 12, labelX: 960, labelY: 265 },
    { id: 'greenhouse', name: '温室', enName: 'Greenhouse', shape: 'polygon',
      points: '706,111 722,73 770,37 939,37 984,73 1003,111 1003,205 706,205',
      labelX: 863, labelY: 161 },
    { id: 'cafeteria', name: 'カフェテリア', enName: 'Cafeteria', shape: 'polygon',
      points: '967,714 1220,714 1250,744 1250,908 958,908 958,815 918,815 918,757',
      labelX: 1101, labelY: 795 },
    { id: 'storage', name: '保管庫', enName: 'Storage', shape: 'rect',
      x: 846, y: 831, width: 91, height: 111, rx: 9, labelX: 909, labelY: 872 },
    { id: 'balcony', name: 'バルコニー', enName: 'Balcony', shape: 'polygon',
      points: '961,931 1228,931 1254,957 1254,993 1230,1018 913,1018 895,992 895,976',
      labelX: 1136, labelY: 965 }
  ],
  decor: [
    // 発射台のドロップシップと燃料タンク。
    { roomId: 'launchpad', shape: 'polygon', points: '41,811 62,794 75,802 75,858 61,873 41,858', class: 'room-prop' },
    { roomId: 'launchpad', shape: 'rect', x: 46, y: 820, width: 24, height: 14, rx: 5, fill: '#82b6cc', opacity: 0.7 },
    { roomId: 'launchpad', shape: 'rect', x: 133, y: 875, width: 25, height: 24, rx: 5, fill: '#85703b', stroke: '#bea563' },

    { roomId: 'locker-room', shape: 'rect', x: 481, y: 865, width: 52, height: 22, rx: 4, class: 'room-prop' },
    { roomId: 'locker-room', shape: 'path', d: 'M 498 867 V 885 M 516 867 V 885', stroke: '#8797ad', fill: 'none' },
    { roomId: 'decontamination', shape: 'path', d: 'M 463 594 V 760 M 534 594 V 760',
      fill: 'none', stroke: '#bac7d6', opacity: 0.5, 'stroke-dasharray': '5 8', 'stroke-width': 2 },

    { roomId: 'reactor', shape: 'circle', cx: 368, cy: 509, r: 35, class: 'room-prop' },
    { roomId: 'reactor', shape: 'circle', cx: 368, cy: 509, r: 26, fill: '#0e4d63', stroke: '#67bdd1', 'stroke-width': 2 },
    { roomId: 'laboratory', shape: 'rect', x: 540, y: 402, width: 93, height: 22, rx: 4, class: 'room-prop' },
    { roomId: 'laboratory', shape: 'rect', x: 549, y: 539, width: 79, height: 21, rx: 4, class: 'room-prop' },

    { roomId: 'communications', shape: 'rect', x: 703, y: 700, width: 109, height: 23, rx: 4, class: 'room-prop' },
    { roomId: 'medbay', shape: 'rect', x: 698, y: 948, width: 23, height: 32, rx: 5, class: 'room-prop' },
    { roomId: 'medbay', shape: 'rect', x: 729, y: 948, width: 23, height: 32, rx: 5, class: 'room-prop' },
    { roomId: 'medbay', shape: 'circle', cx: 801, cy: 914, r: 22, class: 'room-prop' },

    { roomId: 'greenhouse', shape: 'circle', cx: 850, cy: 117, r: 29, fill: '#214f4b', stroke: '#77af9c', 'stroke-width': 2 },
    { roomId: 'greenhouse', shape: 'circle', cx: 850, cy: 117, r: 13, fill: '#af789c' },
    { roomId: 'greenhouse', shape: 'rect', x: 720, y: 147, width: 57, height: 31, rx: 5, fill: '#33584d', stroke: '#6a927a' },
    { roomId: 'greenhouse', shape: 'rect', x: 931, y: 147, width: 57, height: 31, rx: 5, fill: '#33584d', stroke: '#6a927a' },

    { roomId: 'cafeteria', shape: 'rect', x: 992, y: 842, width: 39, height: 34, rx: 5, fill: '#665548', stroke: '#9f8269' },
    { roomId: 'cafeteria', shape: 'rect', x: 1070, y: 826, width: 42, height: 32, rx: 5, fill: '#665548', stroke: '#9f8269' },
    { roomId: 'cafeteria', shape: 'rect', x: 1150, y: 835, width: 42, height: 32, rx: 5, fill: '#665548', stroke: '#9f8269' },
    { roomId: 'cafeteria', shape: 'rect', x: 1190, y: 872, width: 42, height: 25, rx: 5, fill: '#665548', stroke: '#9f8269' },
    { roomId: 'storage', shape: 'rect', x: 854, y: 842, width: 25, height: 87, rx: 4, class: 'room-prop' },
    { roomId: 'balcony', shape: 'path', d: 'M 940 993 L 954 971 M 949 971 Q 969 993 989 971 M 947 994 H 965',
      fill: 'none', stroke: '#839bad', 'stroke-width': 3, 'stroke-linecap': 'round' },

    // 部屋の輪郭を出入口の位置だけ開け、廊下との境目を抜いて見せる。
    { shape: 'path', d: [
      'M 241 825 V 863 M 483 904 H 521 M 683 722 V 756 M 683 872 V 906',
      'M 439 495 V 533 M 518 495 V 533 M 477 559 H 519 M 477 791 H 519 M 477 800 H 519',
      'M 831 205 H 878 M 818 333 V 363 M 891 278 V 314 M 831 388 H 878',
      'M 625 690 H 670 M 1021 714 H 1066 M 937 840 V 872 M 958 840 V 872',
      'M 991 908 H 1029 M 1155 908 H 1193 M 991 931 H 1029 M 1155 931 H 1193'
    ].join(' '), fill: 'none', stroke: '#243044', 'stroke-width': 5 },
    { shape: 'rect', x: 474, y: 554, width: 48, height: 8, rx: 2, fill: '#9ba9b9' },
    { shape: 'rect', x: 474, y: 788, width: 48, height: 8, rx: 2, fill: '#9ba9b9' },
    { shape: 'rect', x: 987, y: 914, width: 46, height: 8, rx: 2, fill: '#7dbece' },
    { shape: 'rect', x: 1151, y: 914, width: 46, height: 8, rx: 2, fill: '#7dbece' },

    // 床のセンサー位置を示す帯。
    { roomId: 'hallway', shape: 'path', d: 'M 832 429 H 877', fill: 'none', stroke: '#60a5fa', 'stroke-width': 5, opacity: 0.7 },
    { roomId: 'hallway', shape: 'path', d: 'M 703 600 L 730 636', fill: 'none', stroke: '#4ade80', 'stroke-width': 5, opacity: 0.7 },
    { roomId: 'hallway', shape: 'path', d: 'M 1001 608 L 974 644', fill: 'none', stroke: '#fb923c', 'stroke-width': 5, opacity: 0.7 }
  ]
};

const roomLabels = Object.fromEntries(geometry.rooms.map(({ id, name, enName }) =>
  [id, `${name} (${enName})`]
));

const ventSites = [
  { id: 'v-balcony', roomId: 'balcony', room: 'バルコニー',
    x: 1038, y: 958, cleaning: { x: 1040, y: 996 }, connects: ['v-hallway', 'v-medbay'] },
  { id: 'v-hallway', roomId: 'hallway', room: 'カフェテリア前の通路',
    x: 1043, y: 668, cleaning: { x: 1043, y: 704 }, connects: ['v-balcony', 'v-admin'] },
  { id: 'v-reactor', roomId: 'reactor', room: '原子炉',
    x: 297, y: 557, cleaning: { x: 353, y: 556 }, connects: ['v-laboratory', 'v-decon', 'v-launchpad'] },
  { id: 'v-laboratory', roomId: 'laboratory', room: '研究室',
    x: 651, y: 458, cleaning: { x: 655, y: 505 }, connects: ['v-reactor', 'v-decon', 'v-office'] },
  { id: 'v-office', roomId: 'office', room: 'オフィス',
    x: 705, y: 258, cleaning: { x: 699, y: 304 }, connects: ['v-laboratory', 'v-admin', 'v-greenhouse'] },
  { id: 'v-admin', roomId: 'admin', room: '管理室',
    x: 995, y: 349, cleaning: { x: 1028, y: 331 }, connects: ['v-greenhouse', 'v-hallway', 'v-office'] },
  { id: 'v-greenhouse', roomId: 'greenhouse', room: '温室',
    x: 849, y: 96, cleaning: { x: 849, y: 57 }, connects: ['v-admin', 'v-office'] },
  { id: 'v-medbay', roomId: 'medbay', room: '医務室',
    x: 772, y: 954, cleaning: { x: 743, y: 925 }, connects: ['v-balcony', 'v-locker'] },
  { id: 'v-decon', roomId: 'decontamination', room: '除染室',
    x: 499, y: 766, cleaning: { x: 493, y: 728 }, connects: ['v-reactor', 'v-locker', 'v-laboratory'] },
  { id: 'v-locker', roomId: 'locker-room', room: 'ロッカールーム',
    x: 418, y: 879, cleaning: { x: 458, y: 879 }, connects: ['v-medbay', 'v-launchpad', 'v-decon'] },
  { id: 'v-launchpad', roomId: 'launchpad', room: '発射台',
    x: 86, y: 783, cleaning: { x: 86, y: 824 }, connects: ['v-reactor', 'v-locker'] }
];

const vents = ventSites.map(({ cleaning, ...vent }) => vent);

const wiringPanels = [
  { roomId: 'storage', x: 869, y: 899, tip: '保管庫が割り当てられた場合は、ここが必ず1か所目です。' },
  { roomId: 'hallway', x: 650, y: 669, tip: '通信室前の配線は1か所目か2か所目です。次の行き先はタスク一覧で確認しましょう。' },
  { roomId: 'locker-room', x: 396, y: 846, tip: '研究室の配線も割り当てられていたら、ロッカールームを済ませてから除染室を通りましょう。' },
  { roomId: 'greenhouse', x: 812, y: 180, tip: '温室に行く前に、先に指定された端末で配線を終わらせましょう。' },
  { roomId: 'laboratory', x: 509, y: 420, tip: '研究室が割り当てられた場合は、ここが必ず最後です。' }
];

const powerReceivers = [
  { roomId: 'launchpad', x: 217, y: 812 },
  { roomId: 'medbay', x: 704, y: 924 },
  { roomId: 'communications', x: 708, y: 711 },
  { roomId: 'office', x: 794, y: 315 },
  // 研究室の受電盤は正確な室内位置が未確認。
  { roomId: 'laboratory', x: 650, y: 548 },
  { roomId: 'greenhouse', x: 744, y: 124 },
  { roomId: 'admin', x: 913, y: 243 },
  { roomId: 'cafeteria', x: 1005, y: 754 }
];

const tasks = [
  // 発射台
  {
    id: 'launchpad-fuel', roomId: 'launchpad', x: 113, y: 887,
    name: 'エンジンに燃料を供給する', enName: 'Fuel Engines', type: 'ショートタスク',
    glyph: '⛽', preview: 'fuel',
    description: '燃料タンク前の端末で、注入ボタンをメーターが満タンになるまで長押しします。発射台の1か所で完了します。',
    tip: '試合開始時に済ませると、会議後に発射台まで戻る手間が省けます。'
  },
  {
    id: 'launchpad-diagnostics', roomId: 'launchpad', x: 199, y: 861,
    name: '診断を行う', enName: 'Run Diagnostics', type: 'ショートタスク',
    glyph: '🛠', preview: 'generic',
    description: '右側の診断端末で点滅しているボタンを押します。約90秒後に同じ端末を開き、赤く表示された異常箇所を押します。',
    tip: '診断中は端末を離れられるので、開始直後にボタンを押して他のタスクを進めましょう。'
  },

  // 原子炉
  {
    id: 'reactor-start', roomId: 'reactor', x: 366, y: 502,
    name: '原子炉を起動する', enName: 'Start Reactor', type: 'ロングタスク',
    glyph: '🔋', preview: 'reactorTask',
    description: '左側のパネルで光ったマスを覚え、同じ順番で右側のマスを押します。パターンは各ラウンドで1つずつ増え、5回正解すると完了です。',
    tip: '前のラウンドの順番はそのままです。最後に増えたマスに注目しましょう。'
  },
  {
    id: 'reactor-manifolds', roomId: 'reactor', x: 313, y: 470,
    name: 'マニホールドをアンロックする', enName: 'Unlock Manifolds', type: 'ショートタスク',
    glyph: '🔢', preview: 'manifolds',
    description: '原子炉の西側にある端末で、ランダムに並んだボタンを1から10まで順番に押します。',
    tip: 'パネルを開いたら先に1と2を見つけておくと、押し始めやすくなります。'
  },
  {
    id: 'reactor-divert', roomId: 'reactor', x: 298, y: 519,
    name: '電力を変換する（送電）', enName: 'Divert Power', type: 'ロングタスク／ショートタスク',
    glyph: '⚡', preview: 'divert',
    description: '原子炉の送電盤で光っているレバーを上げます。その後、指定された発射台・医務室・通信室・オフィス・研究室・温室・管理室・カフェテリアのいずれかで電力を受け取ります。',
    tip: '研究室行きはショート、他の7行き先はロングです。原子炉へ行ったときに、同じ部屋のタスクとまとめましょう。'
  },

  // 研究室
  {
    id: 'laboratory-artifact', roomId: 'laboratory', x: 583, y: 424,
    name: '遺物を組み合わせる', enName: 'Assemble Artifact', type: 'ショートタスク',
    glyph: '💎', preview: 'generic',
    description: '北側の作業台で、5つの破片をドラッグして縦長の結晶を復元します。',
    tip: '土台を先に置き、断面の形が合う破片を下から重ねましょう。'
  },
  {
    id: 'laboratory-samples', roomId: 'laboratory', x: 586, y: 547,
    name: '標本を分類する', enName: 'Sort Samples', type: 'ショートタスク',
    glyph: '🧪', preview: 'generic',
    description: '南側の作業台で、標本を動物・植物・鉱物の3つの箱へドラッグします。',
    tip: '箱の絵を先に確認し、見分けやすい標本から入れていきましょう。'
  },

  // 医務室・オフィス
  {
    id: 'medbay-scan', roomId: 'medbay', x: 801, y: 914,
    name: 'スキャンを実行する', enName: 'Submit Scan', type: 'ロングタスク', visual: true,
    glyph: '🧬', preview: 'scan',
    description: '医務室の東側にあるスキャン台を使い、約10秒間その場でスキャンを受けます。',
    tip: 'MIRA HQで唯一のビジュアルタスクです。可視タスクが有効なら、緑色のスキャン演出を仲間に見てもらえます。'
  },
  {
    id: 'office-process-data', roomId: 'office', x: 789, y: 244,
    name: 'データを処理する', enName: 'Process Data', type: 'ショートタスク',
    glyph: '💾', preview: 'transfer',
    description: 'オフィスの端末で処理を開始し、進捗が100%になるまで待ちます。この端末だけで完了します。',
    tip: 'オフィスに来たついでに済ませておきましょう。待機中は室内のベントにも注意！'
  },

  // 管理室
  {
    id: 'admin-id-code', roomId: 'admin', x: 913, y: 299,
    name: 'IDコードを入力する', enName: 'Enter ID Code', type: '共通タスク',
    glyph: '🔑', preview: 'keypad',
    description: '財布からカードを出し、表示された番号をキーパッドに入力してチェックを押します。',
    tip: 'タスクの端末は入口寄りです。近くではアドミン卓も使えるので、立ち位置だけで作業中かどうかを判断しないようにしましょう。'
  },
  {
    id: 'admin-chart', roomId: 'admin', x: 1014, y: 244,
    name: '船の進路を決める', enName: 'Chart Course', type: 'ショートタスク',
    glyph: '📍', preview: 'chart',
    description: '管理室の北東にある端末で、船のアイコンを点線上の中継点に沿って順番にドラッグします。',
    tip: '途中で点を飛ばさず、最後の点に届くまで船をドラッグしましょう。'
  },
  {
    id: 'admin-shields', roomId: 'admin', x: 953, y: 350,
    name: 'シールドを準備する', enName: 'Prime Shields', type: 'ショートタスク',
    glyph: '🛡', preview: 'shields',
    description: 'アドミン卓の南側で、赤く光っている六角形をすべて押して白くします。',
    tip: '白いマスは触らなくて大丈夫です。MIRA HQでは外から点灯を確認する可視演出はありません。'
  },

  // 温室と保管庫
  {
    id: 'greenhouse-o2-filter', roomId: 'greenhouse', x: 802, y: 123,
    name: '酸素フィルターを清掃する', enName: 'Clean O2 Filter', type: 'ショートタスク',
    glyph: '🍃', preview: 'o2filter',
    description: '温室のガラス容器の左にあるフィルターを開き、落ち葉をすべて左側の排出口へドラッグします。',
    tip: '葉を出口まで運び切ってから、次の葉に取りかかりましょう。'
  },
  {
    id: 'storage-watering-can', roomId: 'storage', x: 868, y: 854,
    name: '植物に水をやる（じょうろを取る）', enName: 'Water Plants (Get Watering Can)', type: 'ロングタスク',
    glyph: '💧', preview: 'generic',
    description: '保管庫の棚を調べ、青いじょうろをクリックして取ります。次に温室の鉢植えへ向かいます。',
    tip: 'カフェテリアに来たときにじょうろを取っておくと、温室までの往復が減ります。'
  },
  {
    id: 'greenhouse-water-plants', roomId: 'greenhouse', x: 957, y: 127,
    name: '植物に水をやる（鉢に水をやる）', enName: 'Water Plants', type: 'ロングタスク',
    glyph: '🪴', preview: 'generic',
    description: '保管庫でじょうろを取った後、温室の鉢植えの端末を開き、鉢を一つずつクリックして水をやります。',
    tip: 'すべての鉢に水をやると完了です。温室のほかのタスクと一緒に済ませましょう。'
  },

  // カフェテリアとバルコニー
  {
    id: 'cafeteria-garbage', roomId: 'cafeteria', x: 1103, y: 752,
    name: 'ごみ箱を空にする', enName: 'Empty Garbage', type: 'ショートタスク',
    glyph: '🗑', preview: 'garbage',
    description: 'カフェテリアのごみ処理器で、右側のレバーを下に引いたまま、ごみがすべて落ちるまで待ちます。',
    tip: '作業はこの1か所で完了します。ごみを排出する可視演出はありません。'
  },
  {
    id: 'cafeteria-beverage', roomId: 'cafeteria', x: 1197, y: 752,
    name: '飲み物を買う', enName: 'Buy Beverage', type: 'ショートタスク',
    glyph: '🥤', preview: 'generic',
    description: '自販機の右下に描かれた飲み物を商品棚で探し、棚に書かれた英数字を入力して確定します。',
    tip: '容器の色だけで迷ったら、缶や箱の形も見比べましょう。'
  },
  {
    id: 'balcony-asteroids', roomId: 'balcony', x: 928, y: 985,
    name: '小惑星を一掃する', enName: 'Clear Asteroids', type: 'ロングタスク',
    glyph: '☄', preview: 'asteroids',
    description: 'バルコニー西側の端末で、画面を横切る小惑星を20個クリックして撃ち落とします。',
    tip: '中断しても撃墜数は残ります。MIRA HQでは周囲から砲撃の可視演出は見えません。'
  },
  {
    id: 'balcony-weather', roomId: 'balcony', x: 1218, y: 972,
    name: '気象を調べる', enName: 'Measure Weather', type: 'ショートタスク',
    glyph: '🌤', preview: 'generic',
    description: 'バルコニーの東端にある観測機器で「Begin」を押し、測定が終わるまで数秒待ちます。',
    tip: '小惑星のタスクもあるときは、一度の訪問で両方を済ませましょう。'
  },

  ...wiringPanels.map(({ roomId, x, y, tip }) => ({
    id: `${roomId}-wiring`, roomId, x, y,
    room: roomId === 'hallway' ? '通信室前の通路 (Hallway)' : roomLabels[roomId],
    name: '配線を修理する', enName: 'Fix Wiring', type: '共通タスク',
    glyph: '⚡', preview: 'wiring',
    description: '左右で色や記号が同じ線を4組つなぎます。保管庫 → 通信室前の通路 → ロッカールーム → 温室 → 研究室の並びから指定された3か所を、この順序で回ります。',
    tip
  })),

  ...powerReceivers.map(({ roomId, x, y }) => ({
    id: `${roomId}-accept-power`, roomId, x, y,
    name: '電力を変換する（受電）', enName: 'Accept Diverted Power',
    type: roomId === 'laboratory' ? 'ショートタスク' : 'ロングタスク',
    glyph: '🔌', preview: 'generic',
    description: '原子炉で送電した後、指定された1か所の受電盤を開き、中央の接点を押して完了します。',
    tip: roomId === 'laboratory'
      ? '研究室行きはショートタスクです。受電マーカーは研究室内のおおよその位置を示しています。'
      : 'この部屋が受電先なら、先に原子炉で送電してから来ましょう。'
  })),

  ...ventSites.map(({ id, roomId, room, cleaning }) => ({
    id: `clean-${id}`, roomId, room, ...cleaning,
    name: 'ベントを清掃する', enName: 'Clean Vent', type: 'ショートタスク',
    glyph: '🧹', preview: 'generic',
    description: '割り当てられたベントを開き、中のごみをすべて画面の外へドラッグします。清掃中はそのベントが使えなくなり、中にいたプレイヤーは外に出されます。',
    tip: '候補はマップ上の11基で、作業は指定された1基だけです。押し出されたプレイヤーがエンジニアの場合もあります。'
  }))
].map(task => ({
  visual: false,
  room: roomLabels[task.roomId],
  ...task
}));

const reactorMeltdown = {
  roomId: 'reactor',
  category: '致命的サボタージュ（45秒）', critical: true, isDoor: false, timer: 45,
  glyph: '☢', preview: 'critical', previewLabel: 'MELTDOWN', previewHint: '2人で左右の端末を同時に長押し',
  effect: '45秒のカウントダウンが始まり、時間内に解除できなければインポスターの勝利です。',
  tip: '原子炉までの徒歩ルートには除染室があります。北棟やカフェテリアにいるクルーを西へ誘導したいときに有効です。'
};

const oxygenDepleted = {
  category: '致命的サボタージュ（45秒）', critical: true, isDoor: false, timer: 45,
  glyph: '☠', preview: 'critical', previewLabel: 'O2', previewHint: '温室と発射台前廊下でコード入力',
  effect: '酸素が減り始め、45秒以内に2か所で解除できなければインポスターの勝利です。',
  tip: '温室と発射台前廊下は離れているので、集まっているクルーを北と南西に分けたいときに有効です。'
};

const commsSabotaged = {
  category: '情報妨害', critical: false, isDoor: false,
  glyph: '📡', preview: 'keypad',
  effect: 'クルーのタスク一覧・案内・進捗バーが見えなくなり、アドミンとドアログが止まります。蓄積済みのドアログも消去され、科学者の携帯バイタルが使えなくなります。',
  tip: '通過記録を消し、直前のベント移動をドアログで追われにくくしたいときに使えます。'
};

const sabotages = [
  {
    ...reactorMeltdown,
    id: 'sab-reactor-west', room: '原子炉 (Reactor) - 左側', x: 274, y: 472,
    name: '原子炉メルトダウン（左側）', enName: 'Reactor Meltdown (West)',
    howToFix: '原子炉左側の手形を長押しします。別のプレイヤーが右側の手形も同時に長押しすると解除できます。'
  },
  {
    ...reactorMeltdown,
    id: 'sab-reactor-east', room: '原子炉 (Reactor) - 右側', x: 411, y: 538,
    name: '原子炉メルトダウン（右側）', enName: 'Reactor Meltdown (East)',
    howToFix: '原子炉右側の手形を長押しします。左側を押すプレイヤーとタイミングを合わせましょう。'
  },
  {
    ...oxygenDepleted,
    id: 'sab-o2-greenhouse', roomId: 'greenhouse', room: roomLabels.greenhouse, x: 896, y: 120,
    name: '酸素枯渇（温室側）', enName: 'Oxygen Depleted (Greenhouse)',
    howToFix: '温室の酸素設備で、表示された5桁のコードを入力して確定します。発射台前廊下でも入力が必要です。順不同で、時間内なら1人で両方を解除できます。'
  },
  {
    ...oxygenDepleted,
    id: 'sab-o2-launchpad-hall', room: '発射台前廊下 (Launchpad Hallway)', x: 296, y: 846,
    name: '酸素枯渇（発射台前廊下側）', enName: 'Oxygen Depleted (Launchpad Hallway)',
    howToFix: '発射台と医務室の間の廊下にある端末で、表示された5桁のコードを入力して確定します。温室側の端末でも入力が必要です。'
  },
  {
    id: 'sab-lights', roomId: 'office', room: roomLabels.office, x: 744, y: 247,
    name: '停電', enName: 'Fix Lights', category: '視界妨害', critical: false, isDoor: false,
    glyph: '💡', preview: 'switches',
    effect: 'クルーの視界が狭くなります。インポスターの視界は通常どおりです。',
    howToFix: 'オフィスの配電盤を開き、5つのスイッチのランプがすべて緑になるように切り替えます。1人で解除できます。',
    tip: '逆Y字でクルーがどの枝に進んだか見えにくくしたいときや、オフィスに人を集めたいときに向いています。'
  },
  {
    ...commsSabotaged,
    id: 'sab-comms-communications', roomId: 'communications', room: roomLabels.communications, x: 750, y: 711,
    name: '通信妨害（通信室側）', enName: 'Comms Sabotaged (Communications)',
    howToFix: '通信室の無線端末で表示された5桁のコードを入力し、確定します。コードが切り替わる前にオフィス側でも入力する必要があるため、各部屋に1人ずつ向かいましょう。'
  },
  {
    ...commsSabotaged,
    id: 'sab-comms-office', roomId: 'office', room: roomLabels.office, x: 785, y: 354,
    name: '通信妨害（オフィス側）', enName: 'Comms Sabotaged (Office)',
    howToFix: 'オフィスの無線端末で表示された5桁のコードを入力し、確定します。コードは約10秒ごとに変わるため、通信室側のプレイヤーと入力のタイミングを合わせましょう。'
  }
];

const surveillance = [
  {
    id: 'admin-table', kind: 'admin', roomId: 'admin', shape: 'rect',
    x: 980, y: 276, width: 49, height: 28, preview: 'admin',
    title: 'アドミン（管理室の地図）', subtitle: 'Admin Table', badge: '監視設備（共通）',
    description: '管理室のテーブルを使うと、表示対象の各部屋に何人いるかがリアルタイムで分かります。',
    details: [
      '死体も1人分として数えます。プレイヤーの名前・色・生死や、廊下にいる人数は分かりません。',
      '離れた部屋で表示人数が一瞬で移ったら、ベント移動の手掛かりです。目撃情報やドアログと合わせて確認しましょう。',
      '通信妨害中は使用できません。'
    ]
  },
  {
    id: 'comms-doorlog', kind: 'doorlog', roomId: 'communications', shape: 'circle',
    cx: 797, cy: 712, r: 16, preview: 'doorlog',
    title: 'ドアログ（通信室）', subtitle: 'Doorlog', badge: '監視設備（共通）',
    description: '通信室の北東の端末で、誰が逆Y字通路の北・南西・南東のどのセンサーを通過したか、最新20件の履歴を確認できます。',
    details: [
      '同じ人が同じセンサーを続けて通った場合、約5秒以内の再通過は記録されません。',
      '通信妨害で端末が使えなくなり、それまでの履歴も消去されます。',
      '一人ずつ履歴を追い、通った枝を目撃情報と照合しましょう。すぐ引き返した場合や、エンジニアがベントを使った場合も記録が飛んで見えます。'
    ]
  }
];

const sensors = [
  { id: 'north-sensor', cx: 854, cy: 429, title: '北の通過センサー', subtitle: 'North Sensor',
    description: '逆Y字の北枝、オフィス・管理室・温室へ向かう廊下にあります。' },
  { id: 'southwest-sensor', cx: 717, cy: 618, title: '南西の通過センサー', subtitle: 'Southwest Sensor',
    description: '逆Y字の南西枝にあります。この先は通信室・医務室・発射台や、ロッカールームから除染室を通る研究区画につながります。' },
  { id: 'southeast-sensor', cx: 988, cy: 626, title: '南東の通過センサー', subtitle: 'Southeast Sensor',
    description: '逆Y字の南東枝、カフェテリア・保管庫・バルコニーへ向かう側にあります。' }
];

const balconyDoors = [
  { id: 'balcony-door-west', cx: 1010, title: 'バルコニーの自動扉（西）', subtitle: 'Balcony Door (West)' },
  { id: 'balcony-door-east', cx: 1174, title: 'バルコニーの自動扉（東）', subtitle: 'Balcony Door (East)' }
];

const features = [
  {
    id: 'cafeteria-meeting-button', kind: 'button', roomId: 'cafeteria', shape: 'circle',
    cx: 1011, cy: 859, r: 16, preview: 'button',
    title: '緊急会議ボタン', subtitle: 'Emergency Button', badge: 'マップの仕掛け',
    description: 'カフェテリア左側のテーブルにあるボタンです。押すとその場で緊急会議を開けます。',
    details: [
      '使える回数と会議後のクールダウンはルーム設定で変わります。',
      'サボタージュが発動している間はボタンを押せません。死体の通報は可能です。'
    ]
  },
  {
    id: 'spawn-launchpad', kind: 'spawn', roomId: 'launchpad', shape: 'circle',
    cx: 149, cy: 845, r: 16, glyph: '📍', preview: 'generic',
    title: '試合開始の出現場所', subtitle: 'Initial Spawn', badge: 'マップの仕掛け',
    description: '試合開始時は全員が発射台に集まって出現します。',
    details: [
      '開始位置の選択はありません。ここで燃料補給や診断を始められます。',
      '会議後の出現場所はカフェテリアです。'
    ]
  },
  {
    id: 'spawn-cafeteria', kind: 'spawn', roomId: 'cafeteria', shape: 'circle',
    cx: 1070, cy: 851, r: 16, glyph: '📍', preview: 'generic',
    title: '会議後の出現場所', subtitle: 'Meeting Spawn', badge: 'マップの仕掛け',
    description: '緊急会議や死体通報による会議が終わると、生存者はカフェテリアに集まります。',
    details: [
      '開始時の出現場所は発射台、会議後はカフェテリアに固定されています。'
    ]
  },
  {
    id: 'decontamination-chamber', kind: 'decon', roomId: 'decontamination', shape: 'circle',
    cx: 498, cy: 613, r: 19, preview: 'decon',
    title: '除染室と両端の扉', subtitle: 'Decontamination', badge: 'マップの仕掛け',
    description: 'ロッカールームと原子炉・研究室の間にあるエアロックです。入口脇のボタンを押して入り、噴霧が終わると反対側の扉が自動で開きます。',
    details: [
      '南北のどちらからも通れます。内側にも扉のボタンがあります。',
      '原子炉メルトダウンのときは、噴霧が終わるまでの待ち時間も見込んで向かいましょう。'
    ]
  },
  ...balconyDoors.map(door => ({
    ...door, kind: 'door', roomId: 'balcony', shape: 'circle', cy: 918, r: 16,
    badge: 'マップの仕掛け', glyph: '🚪', preview: 'generic',
    description: 'カフェテリアとバルコニーを結ぶガラス扉です。近づくと自動で開きます。',
    details: [
      'カフェテリアの南に同じ仕組みの扉が2枚あります。',
      'マップ上に扉閉鎖サボタージュはありません。'
    ]
  })),
  ...sensors.map(sensor => ({
    ...sensor, kind: 'other', roomId: 'hallway', shape: 'circle', r: 16,
    badge: 'マップの仕掛け', glyph: '◉', preview: 'generic',
    details: [
      '生存者がここを通過すると通信室のドアログに記録されます。',
      'センサーは通過したことを記録します。向かった方向は前後の通過履歴から判断しましょう。'
    ]
  }))
];

export default {
  id: 'mira',
  name: 'MIRA HQ',
  nameJa: 'ミラHQ',
  badge: 'MIRA HQ',
  viewBox: { width: 1280, height: 1040 },
  theme: { inner: '#adcfe0', outer: '#557d9c', stars: false, grid: false },
  rules: {
    emergencyButton: '緊急会議ボタンはカフェテリアの左側。試合開始時は発射台、会議後はカフェテリアに出現します。',
    criticalSabotages: '原子炉メルトダウン・酸素枯渇は既定45秒。原子炉は2人で同時に操作し、酸素は温室と発射台前廊下でコードを入力します。',
    notes: [
      'オフィスで停電を修理します。通信妨害はオフィスと通信室の両方で解除し、ドアログの履歴が消えます。',
      '逆Y字の3つの通過センサーは、通信室のドアログから確認できます。各部屋の人数は管理室のアドミンに表示されます。',
      '扉閉鎖サボタージュはありません。除染室は扉脇のボタンで入り、バルコニーのガラス扉は近づくと開きます。',
      '11基のベントが一つにつながっています。クルー側もエンジニア役職ならベントを利用できます。',
      'マーカーは操作するエリアの目安です。見分けやすいように同じエリア内で位置を調整しています。'
    ]
  },
  geometry,
  tasks,
  sabotages,
  surveillance,
  features,
  vents,
  ventNetworks: [{
    id: 'mira-vent-network',
    label: 'MIRA HQ 全域（11基・単一ネットワーク）',
    ventIds: vents.map(({ id }) => id)
  }]
};
