// The Skeld マップデータ定義（タスク・サボタージュ・監視設備・ベント）

const geometry = {
  corridors: [
    // Reactor vertical corridor
    { shape: 'rect', x: 130, y: 155, width: 70, height: 410, rx: 8 },
    // Reactor to Upper Engine
    { shape: 'rect', x: 180, y: 135, width: 80, height: 55 },
    // Reactor to Lower Engine
    { shape: 'rect', x: 180, y: 530, width: 80, height: 55 },
    // Upper Engine to Cafeteria (top corridor)
    { shape: 'rect', x: 330, y: 130, width: 190, height: 58 },
    // MedBay entrance
    { shape: 'rect', x: 385, y: 170, width: 52, height: 55 },
    // Security entrance
    { shape: 'rect', x: 185, y: 325, width: 55, height: 65 },
    // Lower Engine to Storage (bottom-left corridor)
    { shape: 'rect', x: 330, y: 530, width: 195, height: 58 },
    // Electrical entrance
    { shape: 'rect', x: 395, y: 470, width: 55, height: 70 },
    // Cafeteria to Admin/Storage vertical corridor
    { shape: 'rect', x: 590, y: 290, width: 60, height: 190 },
    // Admin entrance
    { shape: 'rect', x: 640, y: 365, width: 55, height: 55 },
    // Cafeteria to Weapons
    { shape: 'rect', x: 705, y: 130, width: 135, height: 58 },
    // Weapons to O2/Nav/Shields vertical corridor
    { shape: 'rect', x: 880, y: 195, width: 58, height: 330 },
    // O2 entrance
    { shape: 'rect', x: 815, y: 265, width: 75, height: 55 },
    // Nav entrance
    { shape: 'rect', x: 928, y: 330, width: 55, height: 65 },
    // Storage to Shields & Comms
    { shape: 'rect', x: 650, y: 530, width: 185, height: 58 },
    // Comms entrance
    { shape: 'rect', x: 720, y: 575, width: 55, height: 45 },
  ],
  rooms: [
    { id: 'reactor', name: '原子炉', enName: 'Reactor',
      shape: 'path', d: 'M 65 215 L 145 215 L 145 505 L 65 505 L 50 465 L 50 255 Z', labelX: 98, labelY: 360, subLabelY: 378 },
    { id: 'upper-engine', name: '上部エンジン', enName: 'Upper Engine',
      shape: 'rect', x: 215, y: 90, width: 130, height: 115, rx: 14, labelX: 280, labelY: 143, subLabelY: 161 },
    { id: 'lower-engine', name: '下部エンジン', enName: 'Lower Engine',
      shape: 'rect', x: 215, y: 515, width: 130, height: 115, rx: 14, labelX: 280, labelY: 568, subLabelY: 586 },
    { id: 'security', name: 'セキュリティ', enName: 'Security',
      shape: 'rect', x: 225, y: 280, width: 95, height: 150, rx: 10, labelX: 272, labelY: 345, subLabelY: 363 },
    { id: 'medbay', name: '医療室', enName: 'MedBay',
      shape: 'rect', x: 355, y: 215, width: 130, height: 135, rx: 12, labelX: 420, labelY: 278, subLabelY: 296 },
    { id: 'electrical', name: '電気室', enName: 'Electrical',
      shape: 'rect', x: 355, y: 380, width: 135, height: 120, rx: 12, labelX: 422, labelY: 436, subLabelY: 454 },
    { id: 'cafeteria', name: 'カフェテリア', enName: 'Cafeteria',
      shape: 'polygon', points: '545,80 695,80 735,120 735,260 695,300 545,300 505,260 505,120', labelX: 620, labelY: 138, subLabelY: 155 },
    { id: 'admin', name: '管理室', enName: 'Admin',
      shape: 'rect', x: 680, y: 335, width: 135, height: 115, rx: 12, labelX: 748, labelY: 380, subLabelY: 398 },
    { id: 'storage', name: '保管庫', enName: 'Storage',
      shape: 'polygon', points: '520,465 660,465 675,480 675,625 650,650 535,650 510,625 510,480', labelX: 592, labelY: 553, subLabelY: 571 },
    { id: 'weapons', name: 'ウェポンルーム', enName: 'Weapons',
      shape: 'polygon', points: '825,85 950,85 985,125 985,190 950,220 825,220', labelX: 900, labelY: 148, subLabelY: 166 },
    { id: 'o2', name: 'O2', enName: '酸素室',
      shape: 'rect', x: 755, y: 245, width: 95, height: 90, rx: 10, labelX: 802, labelY: 286, subLabelY: 303 },
    { id: 'navigation', name: 'ナビゲーション', enName: 'Navigation',
      shape: 'polygon', points: '970,285 1110,320 1135,362 1110,405 970,440', labelX: 1040, labelY: 357, subLabelY: 375 },
    { id: 'shields', name: 'シールド', enName: 'Shields',
      shape: 'polygon', points: '825,495 950,495 975,525 975,605 940,635 825,635', labelX: 898, labelY: 560, subLabelY: 578 },
    { id: 'comms', name: '通信室', enName: 'Communications',
      shape: 'rect', x: 695, y: 590, width: 115, height: 90, rx: 10, labelX: 752, labelY: 632, subLabelY: 650 },
  ],
  decor: [
    // Cafeteria Emergency Table
    { roomId: 'cafeteria', shape: 'circle', cx: 620, cy: 190, r: 32, class: 'room-prop' },
    { roomId: 'cafeteria', shape: 'circle', cx: 620, cy: 190, r: 10, fill: '#ef4444', opacity: 0.85 }
  ]
};

const CREW_TASKS = [
  // カフェテリア
  {
    id: 'caf-garbage',
    room: 'カフェテリア (Cafeteria)',
    name: 'ゴミ出し',
    enName: 'Empty Garbage',
    type: 'ロングタスク',
    visual: true,
    x: 690,
    y: 118,
    glyph: '🗑',
    description: 'レバーを下に引いてゴミを落とします。完了後は「保管庫」での最終ゴミ出しへ進みます。',
    tip: '2段階目の「保管庫」での作業は、他のプレイヤーから宇宙へゴミが放出される様子が見えるビジュアルタスクです！'
  },
  {
    id: 'caf-download',
    room: 'カフェテリア (Cafeteria)',
    name: 'データのダウンロード',
    enName: 'Download Data',
    type: 'ロングタスク',
    visual: false,
    x: 550,
    y: 118,
    glyph: '⬇',
    description: '「Download」ボタンを押してデータ受信を待ちます。完了後、「管理室」でアップロードが必要です。',
    tip: 'ダウンロード中は動けないため、周囲に怪しい人がいないか注意しましょう。'
  },
  {
    id: 'caf-wiring',
    room: 'カフェテリア (Cafeteria)',
    name: '配線修理',
    enName: 'Fix Wiring',
    type: '共通タスク',
    visual: false,
    x: 538,
    y: 245,
    glyph: '⚡',
    description: '左と右の同じ色の電線をドラッグで繋ぎます（全3箇所の部屋を巡回）。',
    tip: '共通タスクは全員が同じタスクを持っているか、誰も持っていないかのどちらかです。'
  },

  // ウェポンルーム
  {
    id: 'weap-asteroids',
    room: 'ウェポンルーム (Weapons)',
    name: '隕石を破壊する',
    enName: 'Clear Asteroids',
    type: 'ロングタスク',
    visual: true,
    x: 875,
    y: 122,
    glyph: '☄',
    description: 'レーダー画面に飛んでくる隕石を合計20個クリックして撃ち落とします。',
    tip: '作業中は船外に向けて砲台がレーザーを撃つため、他の人から無実を証明できるビジュアルタスクです！'
  },
  {
    id: 'weap-download',
    room: 'ウェポンルーム (Weapons)',
    name: 'データのダウンロード',
    enName: 'Download Data',
    type: 'ロングタスク',
    visual: false,
    x: 942,
    y: 122,
    glyph: '⬇',
    description: 'データをダウンロードし、完了後に「管理室」でアップロードします。',
    tip: 'タスクを途中でキャンセルしても、次回また最初からダウンロードになります。'
  },

  // ナビゲーション
  {
    id: 'nav-chart',
    room: 'ナビゲーション (Navigation)',
    name: '航路設定',
    enName: 'Chart Course',
    type: 'ショートタスク',
    visual: false,
    x: 1005,
    y: 320,
    glyph: '📍',
    description: '宇宙船のアイコンを点線のポイントに沿ってドラッグで動かします。',
    tip: '短時間で終わるため、素早く済ませて次の部屋へ移動しましょう。'
  },
  {
    id: 'nav-steering',
    room: 'ナビゲーション (Navigation)',
    name: '操縦安定化',
    enName: 'Stabilize Steering',
    type: 'ショートタスク',
    visual: false,
    x: 1088,
    y: 362,
    glyph: '🎯',
    description: 'ズレている照準をドラッグして中心のターゲットに合わせます。',
    tip: 'とても早く終わるタスクです。ナビゲーションは行き止まりなので背後に注意！'
  },
  {
    id: 'nav-download',
    room: 'ナビゲーション (Navigation)',
    name: 'データのダウンロード',
    enName: 'Download Data',
    type: 'ロングタスク',
    visual: false,
    x: 1005,
    y: 405,
    glyph: '⬇',
    description: 'データをダウンロードし、完了後に「管理室」へアップロードしに向かいます。',
    tip: 'ナビゲーションはベントが2つあるため、1人で作業するときは警戒しましょう。'
  },

  // O2
  {
    id: 'o2-filter',
    room: 'O2 (酸素室)',
    name: 'O2フィルター清掃',
    enName: 'Clean O2 Filter',
    type: 'ショートタスク',
    visual: false,
    x: 780,
    y: 270,
    glyph: '🍃',
    description: '吸気口に詰まった葉っぱを左側のダクトへドラッグして吸い出します。',
    tip: '全部の葉っぱを吸い込めば完了です。'
  },
  {
    id: 'o2-chute',
    room: 'O2 (酸素室)',
    name: 'ゴミ出し',
    enName: 'Empty Chute',
    type: 'ロングタスク',
    visual: true,
    x: 825,
    y: 315,
    glyph: '🗑',
    description: 'レバーを引いてゴミを落とします。完了後は「保管庫」で最終ゴミ出しを行います。',
    tip: '2段階目の保管庫での作業はビジュアルタスク（周囲から見える）です。'
  },

  // シールド
  {
    id: 'shields-prime',
    room: 'シールド (Shields)',
    name: 'シールドをプライムする',
    enName: 'Prime Shields',
    type: 'ショートタスク',
    visual: true,
    x: 865,
    y: 590,
    glyph: '🛡',
    description: '赤く光っている六角形パネルをすべてクリックして白色に戻します。',
    tip: '完了すると船外の下部ライトが点灯するため、ビジュアルタスクとして無実の証明に使えます！'
  },

  // 通信室
  {
    id: 'comms-download',
    room: '通信室 (Communications)',
    name: 'データのダウンロード',
    enName: 'Download Data',
    type: 'ロングタスク',
    visual: false,
    x: 752,
    y: 615,
    glyph: '⬇',
    description: 'データをダウンロードし、完了後に「管理室」でアップロードします。',
    tip: '通信室は行き止まりで死角になりやすいため注意しましょう。'
  },

  // 保管庫
  {
    id: 'stor-fuel',
    room: '保管庫 (Storage)',
    name: '燃料補給（給油）',
    enName: 'Fuel Engines',
    type: 'ロングタスク',
    visual: false,
    x: 555,
    y: 595,
    glyph: '⛽',
    description: 'ボタンを長押ししてガソリン缶を満タンにし、「上部エンジン」または「下部エンジン」へ運びます。',
    tip: '上部エンジンに入れた後、もう一度保管庫で給油して下部エンジンへ運ぶ必要があります（計4工程）。'
  },
  {
    id: 'stor-garbage',
    room: '保管庫 (Storage)',
    name: 'ゴミ出し（最終）',
    enName: 'Empty Garbage',
    type: 'ロングタスク',
    visual: true,
    x: 632,
    y: 595,
    glyph: '🗑',
    description: 'カフェテリアまたはO2から運んだゴミを、レバーを長押しして宇宙空間へ排出します。',
    tip: '他のプレイヤーに「今からゴミ捨てます」と見てもらえば、クルーであることが証明できます！'
  },
  {
    id: 'stor-wiring',
    room: '保管庫 (Storage)',
    name: '配線修理',
    enName: 'Fix Wiring',
    type: '共通タスク',
    visual: false,
    x: 545,
    y: 500,
    glyph: '⚡',
    description: '同じ色の電線同士をドラッグで繋ぎます。',
    tip: '保管庫の上側・左側の壁にあります。'
  },

  // 管理室
  {
    id: 'admin-card',
    room: '管理室 (Admin)',
    name: 'カードスワイプ',
    enName: 'Swipe Card',
    type: '共通タスク',
    visual: false,
    x: 785,
    y: 422,
    glyph: '💳',
    description: '財布からカードを取り出し、リーダーに「ちょうど良い速さ」で右へスワイプします。',
    tip: '早すぎても遅すぎても失敗します。一呼吸おいて一定のスピードで引くのがコツ！'
  },
  {
    id: 'admin-upload',
    room: '管理室 (Admin)',
    name: 'データのアップロード',
    enName: 'Upload Data',
    type: 'ロングタスク',
    visual: false,
    x: 715,
    y: 358,
    glyph: '⬆',
    description: '各地でダウンロードしてきたデータを「Upload」ボタンで送信します。',
    tip: 'ダウンロードタスクの最終地点は常に管理室です。'
  },

  // 電気室
  {
    id: 'elec-wiring',
    room: '電気室 (Electrical)',
    name: '配線修理',
    enName: 'Fix Wiring',
    type: '共通タスク',
    visual: false,
    x: 382,
    y: 408,
    glyph: '⚡',
    description: '同じ色の電線をドラッグで繋ぎます。',
    tip: '電気室は視界が悪くインポスターの定番キルスポットなので長居に注意！'
  },
  {
    id: 'elec-divert',
    room: '電気室 (Electrical)',
    name: '電力配分（起点）',
    enName: 'Divert Power',
    type: 'ショートタスク',
    visual: false,
    x: 425,
    y: 405,
    glyph: '🔌',
    description: '光っているスライダーを一番上まで上げ、その後指定された部屋でスイッチを受け取ります。',
    tip: '2段階のタスクですが、分類上はショートタスク扱いになります。'
  },
  {
    id: 'elec-calibrate',
    room: '電気室 (Electrical)',
    name: '配電盤調整',
    enName: 'Calibrate Distributor',
    type: 'ショートタスク',
    visual: false,
    x: 465,
    y: 412,
    glyph: '⚙',
    description: '回転する3つの円がそれぞれの基準点に重なるタイミングで順番にボタンを押します。',
    tip: '失敗すると1つ目からやり直しになるため、落ち着いてタイミングを合わせましょう。'
  },
  {
    id: 'elec-download',
    room: '電気室 (Electrical)',
    name: 'データのダウンロード',
    enName: 'Download Data',
    type: 'ロングタスク',
    visual: false,
    x: 462,
    y: 468,
    glyph: '⬇',
    description: 'データをダウンロードし、完了後に「管理室」へアップロードします。',
    tip: '電気室の奥で長時間動けなくなるため、他の人が近くにいる時にやるのが安全です。'
  },

  // 下部エンジン
  {
    id: 'low-align',
    room: '下部エンジン (Lower Engine)',
    name: 'エンジン出力調整',
    enName: 'Align Engine Output',
    type: 'ショートタスク',
    visual: false,
    x: 245,
    y: 595,
    glyph: '🔧',
    description: 'スライダーを上下に動かして、エンジンの角度を中央の点線に合わせます。',
    tip: '上部エンジンと下部エンジンの両方で調整する場合があります。'
  },
  {
    id: 'low-fuel',
    room: '下部エンジン (Lower Engine)',
    name: '燃料補給（注入）',
    enName: 'Fuel Engines',
    type: 'ロングタスク',
    visual: false,
    x: 312,
    y: 542,
    glyph: '⛽',
    description: '保管庫から持ってきた燃料をボタン長押しで下部エンジンに注ぎます。',
    tip: '燃料補給の最終ステップです。'
  },

  // 上部エンジン
  {
    id: 'up-align',
    room: '上部エンジン (Upper Engine)',
    name: 'エンジン出力調整',
    enName: 'Align Engine Output',
    type: 'ショートタスク',
    visual: false,
    x: 245,
    y: 120,
    glyph: '🔧',
    description: 'エンジンの角度を中央の線に合わせます。',
    tip: '素早く終わるショートタスクです。'
  },
  {
    id: 'up-fuel',
    room: '上部エンジン (Upper Engine)',
    name: '燃料補給（注入）',
    enName: 'Fuel Engines',
    type: 'ロングタスク',
    visual: false,
    x: 312,
    y: 175,
    glyph: '⛽',
    description: '保管庫から持ってきた燃料を上部エンジンに注ぎます。',
    tip: 'この後、もう一度保管庫へ戻って下部エンジン用の燃料を汲みます。'
  },

  // 原子炉
  {
    id: 'reac-start',
    room: '原子炉 (Reactor)',
    name: '原子炉の起動',
    enName: 'Start Reactor',
    type: 'ロングタスク',
    visual: false,
    x: 92,
    y: 265,
    glyph: '🧠',
    description: '左側のパネルが光った順番を覚え、右側のパネルで同じ順番に押します（全5段階）。',
    tip: '途中で会議が入っても、進めた段階は保存されるので安心してください。'
  },
  {
    id: 'reac-manifolds',
    room: '原子炉 (Reactor)',
    name: 'パネルのロック解除',
    enName: 'Unlock Manifolds',
    type: 'ショートタスク',
    visual: false,
    x: 92,
    y: 452,
    glyph: '🔢',
    description: 'ランダムに並んだ 1 から 10 までの数字を順番通りにクリックします。',
    tip: '1〜10を順番に押すだけのシンプルなタスクです。'
  },

  // 医療室
  {
    id: 'med-scan',
    room: '医療室 (MedBay)',
    name: 'スキャンをする',
    enName: 'Submit Scan',
    type: 'ロングタスク',
    visual: true,
    x: 392,
    y: 312,
    glyph: '🧬',
    description: 'スキャナーの中央に立ち、約10秒間身体スキャンを受けます。',
    tip: '緑色の光が上下に動くため、他の人から100%クルーであると証明できる最強のビジュアルタスクです！'
  },
  {
    id: 'med-sample',
    room: '医療室 (MedBay)',
    name: 'サンプル検査',
    enName: 'Inspect Sample',
    type: 'ロングタスク',
    visual: false,
    x: 452,
    y: 248,
    glyph: '🧪',
    description: '試験管に試薬を注いだ後、60秒待機し、色が赤く変わった異常サンプルを1本選びます。',
    tip: '60秒待っている間に他のタスクをこなしてから戻ってくるのが効率的です！'
  }
];

const IMPOSTOR_SABOTAGES = [
  {
    id: 'sab-lights',
    room: '電気室 (Electrical)',
    name: '停電',
    enName: 'Fix Lights',
    category: '視界妨害',
    critical: false,
    isDoor: false,
    x: 422,
    y: 472,
    glyph: '💡',
    effect: 'クルー全員の視界が自分の周囲ごくわずかに狭まります（インポスターの視界は通常のまま維持）。',
    howToFix: '電気室にある配電盤のスイッチをすべて ON（緑色）に切り替えると復旧します。',
    tip: 'クルーが視界を失い電気室に集まりやすくなるため、暗闇に紛れてキルしたり、人混みの中で犯人を隠したりできる最も強力な妨害です。'
  },
  {
    id: 'sab-comms',
    room: '通信室 (Communications)',
    name: '通信妨害',
    enName: 'Communications Sabotaged',
    category: '情報妨害',
    critical: false,
    isDoor: false,
    x: 752,
    y: 658,
    glyph: '📡',
    effect: 'クルーのタスク一覧と案内矢印が消え、セキュリティの「監視カメラ」と管理室の「アドミン」も使用不能になります。',
    howToFix: '通信室のダイヤルを回し、赤い波形が上の基準波形と重なって緑ランプが点く位置に合わせます。',
    tip: '監視カメラやアドミンで監視しているクルーを追い払いたい時や、タスクの残り状況を見えなくしたい時に有効です。'
  },
  {
    id: 'sab-o2-room',
    room: 'O2 (酸素室)',
    name: '酸素枯渇 (O2)',
    enName: 'Oxygen Depleted',
    category: '致命的サボタージュ（30秒）',
    critical: true,
    timer: 30,
    previewLabel: 'O2',
    previewHint: '2箇所に暗証番号を入力!',
    isDoor: false,
    x: 802,
    y: 268,
    glyph: '☠',
    effect: '30秒のカウントダウンが始まり、時間内に解除できないとインポスターの即勝利となります。',
    howToFix: '「O2」と「管理室」の2箇所にあるキーパッドに、付箋に書かれた5桁の暗証番号を入力します（両方入力が必要）。',
    tip: 'マップ右側にクルーを集めたい時や、人数が少なくなった終盤に2箇所同時解除を強要して時間切れを狙えます。'
  },
  {
    id: 'sab-o2-admin',
    room: '管理室 (Admin)',
    name: '酸素枯渇 (O2) - 管理室側パネル',
    enName: 'Oxygen Depleted (Admin)',
    category: '致命的サボタージュ（30秒）',
    critical: true,
    timer: 30,
    previewLabel: 'O2',
    previewHint: '2箇所に暗証番号を入力!',
    isDoor: false,
    x: 712,
    y: 422,
    glyph: '☠',
    effect: 'O2サボタージュ発動時、O2とこの管理室パネルの2箇所を両方解除しないとゲームオーバーになります。',
    howToFix: 'パネルの右上に貼られた付箋の5桁の数字をキーパッドに入力してチェックを押します。',
    tip: 'O2側だけでなく管理室側にも必ず解除しに来るクルーがいるため、待ち伏せや分断に利用できます。'
  },
  {
    id: 'sab-reactor-top',
    room: '原子炉 (Reactor) - 上側',
    name: '原子炉メルトダウン',
    enName: 'Reactor Meltdown',
    category: '致命的サボタージュ（30秒）',
    critical: true,
    timer: 30,
    previewLabel: 'MELTDOWN',
    previewHint: '2人同時に長押しで解除!',
    isDoor: false,
    x: 112,
    y: 245,
    glyph: '☢',
    effect: '30秒のカウントダウンが始まり、時間内に解除できないとインポスターの即勝利となります。',
    howToFix: '原子炉の上下にある2つのハンドスキャナーに「2人同時に」手を置いて長押しする必要があります。',
    tip: 'マップ左端に全員を呼び寄せられるため、右側の死体から目をそらしたい時に非常に有効です。'
  },
  {
    id: 'sab-reactor-bottom',
    room: '原子炉 (Reactor) - 下側',
    name: '原子炉メルトダウン（下側パネル）',
    enName: 'Reactor Meltdown (Lower)',
    category: '致命的サボタージュ（30秒）',
    critical: true,
    timer: 30,
    previewLabel: 'MELTDOWN',
    previewHint: '2人同時に長押しで解除!',
    isDoor: false,
    x: 112,
    y: 475,
    glyph: '☢',
    effect: '原子炉メルトダウン発動時、上下2つのパネルを同時に長押ししないと解除できません。',
    howToFix: '上側パネルと下側パネルそれぞれに1人ずつ立ち、同時に手をかざします。',
    tip: '1人では絶対に解除できないため、生存人数が少ない場面では非常に強力な勝ち筋になります。'
  },
  // ドア閉鎖（7部屋）
  {
    id: 'door-cafeteria',
    room: 'カフェテリア',
    name: 'ドア閉鎖 (カフェテリア)',
    enName: 'Door Sabotage',
    category: '移動妨害',
    critical: false,
    isDoor: true,
    x: 620,
    y: 288,
    glyph: '🚪',
    effect: 'カフェテリアの出入口（上・右・下の3箇所）を約10秒間すべて閉鎖します。',
    howToFix: '約10秒経過すると自動で開きます（解除作業は不要）。',
    tip: '緊急会議ボタンを押されるのを防いだり、カフェテリア内にターゲットを閉じ込めてキルする時に使います。'
  },
  {
    id: 'door-upper-engine',
    room: '上部エンジン',
    name: 'ドア閉鎖 (上部エンジン)',
    enName: 'Door Sabotage',
    category: '移動妨害',
    critical: false,
    isDoor: true,
    x: 280,
    y: 196,
    glyph: '🚪',
    effect: '上部エンジンの出入口を約10秒間閉鎖します。',
    howToFix: '約10秒経過すると自動で開きます。',
    tip: 'キル後の逃走時間を稼ぐため、通路や部屋を封鎖したい時に使います。'
  },
  {
    id: 'door-lower-engine',
    room: '下部エンジン',
    name: 'ドア閉鎖 (下部エンジン)',
    enName: 'Door Sabotage',
    category: '移動妨害',
    critical: false,
    isDoor: true,
    x: 280,
    y: 525,
    glyph: '🚪',
    effect: '下部エンジンの出入口を約10秒間閉鎖します。',
    howToFix: '約10秒経過すると自動で開きます。',
    tip: '追手から逃げる際や、エンジン内で単独キルした後に足止めとして使えます。'
  },
  {
    id: 'door-security',
    room: 'セキュリティ',
    name: 'ドア閉鎖 (セキュリティ)',
    enName: 'Door Sabotage',
    category: '移動妨害',
    critical: false,
    isDoor: true,
    x: 225,
    y: 355,
    glyph: '🚪',
    effect: 'セキュリティの入口ドアを約10秒間閉鎖します。',
    howToFix: '約10秒経過すると自動で開きます。',
    tip: 'カメラを見ているクルーを部屋に閉じ込めてキルし、ベントから逃走するコンボが強力です。'
  },
  {
    id: 'door-medbay',
    room: '医療室',
    name: 'ドア閉鎖 (医療室)',
    enName: 'Door Sabotage',
    category: '移動妨害',
    critical: false,
    isDoor: true,
    x: 410,
    y: 215,
    glyph: '🚪',
    effect: '医療室の入口ドアを約10秒間閉鎖します。',
    howToFix: '約10秒経過すると自動で開きます。',
    tip: '医療室でスキャンやサンプル検査中のクルーを閉じ込め、外から見られない状態でキルできます。'
  },
  {
    id: 'door-electrical',
    room: '電気室',
    name: 'ドア閉鎖 (電気室)',
    enName: 'Door Sabotage',
    category: '移動妨害',
    critical: false,
    isDoor: true,
    x: 422,
    y: 498,
    glyph: '🚪',
    effect: '電気室の入口ドアを約10秒間閉鎖します。',
    howToFix: '約10秒経過すると自動で開きます。',
    tip: '電気室は外から中が見えないため、ドアを閉めてキル→ベントで脱出する定番ルートです。'
  },
  {
    id: 'door-storage',
    room: '保管庫',
    name: 'ドア閉鎖 (保管庫)',
    enName: 'Door Sabotage',
    category: '移動妨害',
    critical: false,
    isDoor: true,
    x: 592,
    y: 472,
    glyph: '🚪',
    effect: '保管庫の出入口（左・上・右の3箇所）を約10秒間閉鎖します。',
    howToFix: '約10秒経過すると自動で開きます。',
    tip: 'マップ中央の通行を遮断して、死体発見を遅らせたりクルーを分断できます。'
  }
];

// 両モード共通：監視設備（透過ホットスポット）
const SURVEILLANCE_HOTSPOTS = [
  {
    id: 'cam-monitor',
    kind: 'camera',
    shape: 'rect',
    x: 245,
    y: 288,
    width: 55,
    height: 44,
    propType: 'monitor',
    propX: 272,
    propY: 308,
    title: '監視カメラ モニター（セキュリティ）',
    subtitle: 'Security Cameras',
    badge: '監視設備（共通）',
    description: 'セキュリティのモニターを調べると、マップ上の4箇所の通路（医療室前・セキュリティ前・管理室前・ナビ前）の映像をリアルタイムで確認できます。',
    details: [
      '誰かがカメラを見ている間は、各カメラの「赤いランプ」が点滅して周囲にバレます。',
      '通信妨害（Comms）が発動すると映像が見られなくなります。',
      '【ヒント】インポスターはカメラの赤ランプが点いている通路でのキルを避けましょう。'
    ]
  },
  {
    id: 'cam-medbay',
    kind: 'camera',
    shape: 'circle',
    cx: 382,
    cy: 162,
    r: 22,
    propType: 'camera',
    propX: 382,
    propY: 162,
    title: '監視カメラ ①（医療室〜カフェテリア通路）',
    subtitle: 'Camera - Upper Hallway',
    badge: '監視カメラ',
    description: '上部エンジン〜医療室〜カフェテリアを繋ぐ通路を映すカメラです。',
    details: [
      '赤いランプが点滅している時は、誰かがセキュリティで監視しています。',
      '医療室やカフェテリアに出入りするプレイヤーのアリバイ確認に使われます。'
    ]
  },
  {
    id: 'cam-security',
    kind: 'camera',
    shape: 'circle',
    cx: 175,
    cy: 358,
    r: 22,
    propType: 'camera',
    propX: 175,
    propY: 358,
    title: '監視カメラ ②（原子炉〜セキュリティ通路）',
    subtitle: 'Camera - West Hallway',
    badge: '監視カメラ',
    description: '原子炉・上部エンジン・下部エンジン・セキュリティの交差通路を映すカメラです。',
    details: [
      '赤いランプが点滅している時は監視中です。',
      '原子炉やエンジン方面への出入りを監視できます。'
    ]
  },
  {
    id: 'cam-admin',
    kind: 'camera',
    shape: 'circle',
    cx: 620,
    cy: 365,
    r: 22,
    propType: 'camera',
    propX: 620,
    propY: 365,
    title: '監視カメラ ③（管理室〜保管庫通路）',
    subtitle: 'Camera - Central Hallway',
    badge: '監視カメラ',
    description: 'カフェテリア〜管理室〜保管庫を繋ぐ中央通路を映すカメラです。',
    details: [
      '赤いランプが点滅している時は監視中です。',
      '人通りが多いため、誰がどこへ向かったか把握しやすいカメラです。'
    ]
  },
  {
    id: 'cam-nav',
    kind: 'camera',
    shape: 'circle',
    cx: 910,
    cy: 362,
    r: 22,
    propType: 'camera',
    propX: 910,
    propY: 362,
    title: '監視カメラ ④（ナビゲーション前通路）',
    subtitle: 'Camera - East Hallway',
    badge: '監視カメラ',
    description: 'ウェポンルーム〜O2〜ナビゲーション〜シールドを繋ぐ右側通路を映すカメラです。',
    details: [
      '赤いランプが点滅している時は監視中です。',
      'ナビゲーションやO2への出入りを監視できます。'
    ]
  },
  {
    id: 'admin-table',
    kind: 'admin',
    shape: 'rect',
    x: 720,
    y: 400,
    width: 60,
    height: 40,
    propType: 'admin',
    propX: 750,
    propY: 420,
    title: 'アドミン（管理室マップ）',
    subtitle: 'Admin Table',
    badge: '監視設備（共通）',
    description: '管理室の中央テーブルを使うと、全14の部屋に「今何人のプレイヤーがいるか」をリアルタイムで把握できます。',
    details: [
      '通路にいるプレイヤーは表示されません（部屋の中のみ）。また色や生死も分かりません（死体も1人としてカウント）。',
      '部屋から別の部屋へ「人数が瞬間移動」したら、ベント移動が起きた証拠になります！',
      '通信妨害（Comms）中はマップがノイズになり使用できません。'
    ]
  }
];

// インポスター専用：ベント情報（透過ホットスポット）
const VENT_NETWORKS = [
  { id: 'west-tri', label: '電気室 ⇔ 医療室 ⇔ セキュリティ（三角ネットワーク）',
    ventIds: ['v-elec', 'v-med', 'v-sec'] },
  { id: 'east-tri', label: 'カフェテリア ⇔ 管理室 ⇔ シールド〜ナビ通路（三角ネットワーク）',
    ventIds: ['v-caf', 'v-admin', 'v-hall'] },
  { id: 'reac-up', label: '原子炉（上側） ⇔ 上部エンジン',
    ventIds: ['v-reac-up', 'v-up-eng'] },
  { id: 'reac-low', label: '原子炉（下側） ⇔ 下部エンジン',
    ventIds: ['v-reac-low', 'v-low-eng'] },
  { id: 'weap-nav', label: 'ウェポンルーム ⇔ ナビゲーション（上側）',
    ventIds: ['v-weap', 'v-nav-up'] },
  { id: 'shield-nav', label: 'シールド ⇔ ナビゲーション（下側）',
    ventIds: ['v-shield', 'v-nav-low'] },
];

const VENTS = [
  // 電気・医療・セキュリティ三角
  { id: 'v-elec', room: '電気室', x: 376, y: 472, connects: ['v-med', 'v-sec'] },
  { id: 'v-med', room: '医療室', x: 376, y: 242, connects: ['v-sec', 'v-elec'] },
  { id: 'v-sec', room: 'セキュリティ', x: 245, y: 404, connects: ['v-elec', 'v-med'] },

  // カフェ・管理・通路三角
  { id: 'v-caf', room: 'カフェテリア', x: 702, y: 248, connects: ['v-admin', 'v-hall'] },
  { id: 'v-admin', room: '管理室', x: 702, y: 396, connects: ['v-hall', 'v-caf'] },
  { id: 'v-hall', room: 'シールド〜ナビ間通路', x: 910, y: 465, connects: ['v-caf', 'v-admin'] },

  // 原子炉上・上部エンジン
  { id: 'v-reac-up', room: '原子炉（上側）', x: 72, y: 295, connects: ['v-up-eng'] },
  { id: 'v-up-eng', room: '上部エンジン', x: 240, y: 174, connects: ['v-reac-up'] },

  // 原子炉下・下部エンジン
  { id: 'v-reac-low', room: '原子炉（下側）', x: 72, y: 425, connects: ['v-low-eng'] },
  { id: 'v-low-eng', room: '下部エンジン', x: 240, y: 545, connects: ['v-reac-low'] },

  // ウェポンルーム・ナビ上
  { id: 'v-weap', room: 'ウェポンルーム', x: 952, y: 190, connects: ['v-nav-up'] },
  { id: 'v-nav-up', room: 'ナビゲーション（上側）', x: 1038, y: 318, connects: ['v-weap'] },

  // シールド・ナビ下
  { id: 'v-shield', room: 'シールド', x: 945, y: 525, connects: ['v-nav-low'] },
  { id: 'v-nav-low', room: 'ナビゲーション（下側）', x: 1038, y: 408, connects: ['v-shield'] }
];

export default {
  id: 'skeld',
  name: 'The Skeld',
  nameJa: 'スケルド',
  badge: 'THE SKELD',
  viewBox: { width: 1200, height: 720 },
  theme: { inner: '#11192e', outer: '#050811', stars: true, grid: true },
  rules: {
    emergencyButton: 'カフェテリアの緊急会議ボタン',
    emergencyButtonPosition: { x: 620, y: 190 },
    criticalSabotages: '致命的サボタージュ（原子炉・O2）が起きたら最優先で解除しよう。',
    notes: []
  },
  geometry,
  tasks: CREW_TASKS,
  sabotages: IMPOSTOR_SABOTAGES,
  surveillance: SURVEILLANCE_HOTSPOTS,
  features: [],
  vents: VENTS,
  ventNetworks: VENT_NETWORKS
};
