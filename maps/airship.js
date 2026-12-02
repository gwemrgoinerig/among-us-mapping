/* The Airship のクラシックモード。配置と出典は research/airship.md を参照。 */

const geometry = {
  corridors: [
    // コックピット〜エンジンルームの幹線と通信室・武器庫への枝
    { shape: 'rect', x: 198, y: 464, width: 191, height: 34, rx: 5 },
    { shape: 'rect', x: 255, y: 448, width: 35, height: 35 },
    { shape: 'rect', x: 267, y: 484, width: 37, height: 51 },
    // 金庫室〜宿舎前通路〜昇降機左。宿舎前通路から下に降りるとエンジンルーム
    { shape: 'rect', x: 382, y: 236, width: 46, height: 32 },
    { shape: 'rect', x: 584, y: 246, width: 39, height: 31 },
    { shape: 'rect', x: 492, y: 326, width: 43, height: 61 },
    // 昇降機右上段〜アーカイブ〜ラウンジ。ラウンジ東端で南へ折れる
    { shape: 'rect', x: 906, y: 215, width: 53, height: 32 },
    { shape: 'rect', x: 1067, y: 206, width: 48, height: 35 },
    { shape: 'path', d: 'M1316 268H1353V312H1310V335H1277V280H1316Z' },
    // 中央幹線とシャワー室からアーカイブへの北枝
    { shape: 'rect', x: 601, y: 437, width: 51, height: 38 },
    { shape: 'rect', x: 904, y: 424, width: 61, height: 39 },
    { shape: 'rect', x: 986, y: 280, width: 40, height: 66 },
    // 換気室の両端。間に床はない
    { shape: 'rect', x: 1091, y: 418, width: 34, height: 29 },
    { shape: 'rect', x: 1200, y: 410, width: 42, height: 30 },
    // 武器庫〜キッチン〜肖像画ルーム〜セキュリティルーム
    { shape: 'path', d: 'M309 598H344V615H372V650H326V633H309Z' },
    { shape: 'rect', x: 522, y: 684, width: 45, height: 33 },
    { shape: 'rect', x: 642, y: 684, width: 31, height: 33 },
    // 南側の連絡路と貨物室への折り返し
    { shape: 'path', d: 'M795 663H813V648H845V682H822V697H795Z' },
    { shape: 'rect', x: 1030, y: 635, width: 57, height: 38 },
    { shape: 'path', d: 'M1300 581H1341V639H1300V621H1277V600H1300Z' },
    // 左右の船外はそれぞれ行き止まり
    { shape: 'rect', x: 299, y: 691, width: 50, height: 34 },
    { shape: 'rect', x: 198, y: 733, width: 36, height: 36 },
    { shape: 'rect', x: 765, y: 738, width: 35, height: 34 }
  ],
  rooms: [
    { id: 'cockpit', name: 'コックピット', enName: 'Cockpit', shape: 'polygon',
      points: '24,472 54,427 98,411 189,411 210,434 210,511 183,535 60,535',
      labelX: 126, labelY: 439 },
    { id: 'communications', name: '通信室', enName: 'Communications', shape: 'rect',
      x: 216, y: 367, width: 123, height: 96, rx: 10, labelX: 268, labelY: 394 },
    { id: 'armory', name: '武器庫', enName: 'Armory', shape: 'polygon',
      points: '224,516 360,516 400,548 400,578 359,619 290,619 224,575',
      labelX: 309, labelY: 566, subLabelY: 580 },
    { id: 'vault', name: '金庫室', enName: 'Vault', shape: 'polygon',
      points: '216,132 351,132 396,177 396,294 367,330 219,330 190,294 190,182',
      labelX: 290, labelY: 168 },
    { id: 'brig', name: '宿舎前通路', enName: 'Brig', shape: 'polygon',
      points: '414,205 588,205 602,220 602,300 558,300 558,343 465,343 465,308 414,308',
      labelX: 516, labelY: 244 },
    { id: 'engine-room', name: 'エンジンルーム', enName: 'Engine Room', shape: 'polygon',
      points: '433,371 585,371 621,406 621,562 592,590 431,590 431,520 370,520 370,416',
      labelX: 499, labelY: 420 },
    { id: 'kitchen', name: 'キッチン', enName: 'Kitchen', shape: 'polygon',
      points: '359,625 489,625 530,649 538,681 538,737 365,737 331,706 331,654',
      labelX: 431, labelY: 691 },
    { id: 'viewing-deck', name: '展望デッキ', enName: 'Viewing Deck', shape: 'polygon',
      points: '158,661 305,661 317,681 317,734 300,749 177,749 151,723 151,683',
      labelX: 256, labelY: 685, subLabelY: 702 },
    { id: 'meeting-room', name: 'ミーティングルーム', enName: 'Meeting Room', shape: 'polygon',
      points: '506,37 534,18 922,18 958,45 958,100 936,120 519,120 506,102',
      labelX: 737, labelY: 48 },
    { id: 'gap-room', name: '昇降機', enName: 'Gap Room', shape: 'path',
      d: 'M610 205H693V299L676 318H610Z M766 205H912L924 222V258H900V316L884 326H770L759 312V263H766Z',
      labelX: 730, labelY: 177, subLabelY: 193 },
    { id: 'main-hall', name: 'メインホール', enName: 'Main Hall', shape: 'polygon',
      points: '637,430 657,430 657,363 724,363 724,352 800,352 800,371 853,371 853,337 925,337 925,477 910,477 910,532 876,546 823,546 823,503 753,503 753,550 683,550 683,502 637,502',
      labelX: 777, labelY: 443 },
    { id: 'security', name: 'セキュリティルーム', enName: 'Security', shape: 'polygon',
      points: '678,624 787,624 808,649 808,734 790,751 665,751 653,737 653,649',
      labelX: 731, labelY: 674 },
    { id: 'electrical', name: '電気室', enName: 'Electrical', shape: 'polygon',
      points: '843,578 882,578 882,550 929,550 929,508 937,500 967,500 967,554 1038,554 1048,569 1048,682 1018,712 832,712 811,688 811,621',
      labelX: 967, labelY: 600, subLabelY: 616 },
    { id: 'records', name: 'アーカイブ', enName: 'Records', shape: 'polygon',
      points: '974,132 1041,132 1080,164 1100,208 1085,262 1052,299 972,299 940,272 928,218 941,172',
      labelX: 1011, labelY: 168 },
    { id: 'showers', name: 'シャワー室', enName: 'Showers', shape: 'polygon',
      points: '952,317 1052,317 1090,345 1104,398 1104,510 1078,536 991,536 973,518 973,492 943,492 943,350',
      labelX: 1017, labelY: 409 },
    { id: 'lounge', name: 'ラウンジ', enName: 'Lounge', shape: 'polygon',
      points: '1109,174 1151,151 1339,151 1360,177 1360,273 1338,292 1133,292 1109,263',
      labelX: 1214, labelY: 190 },
    { id: 'cargo-bay', name: '貨物室', enName: 'Cargo Bay', shape: 'polygon',
      points: '1213,323 1342,323 1399,360 1405,488 1376,577 1340,603 1195,603 1158,564 1158,469 1223,453 1223,388 1198,365',
      labelX: 1304, labelY: 402 },
    { id: 'medical', name: '診察室', enName: 'Medical', shape: 'polygon',
      points: '1067,631 1087,612 1244,612 1265,623 1360,623 1383,649 1383,728 1360,751 1092,751 1067,726',
      labelX: 1219, labelY: 658 },
    { id: 'ventilation', name: '換気室', enName: 'Ventilation', shape: 'path',
      d: 'M1114 391H1152V465H1114Z M1170 391H1207V451H1170Z',
      labelX: 1157, labelY: 358, subLabelY: 375 },
    { id: 'hall-of-portraits', name: '肖像画ルーム', enName: 'Hall of Portraits', shape: 'rect',
      x: 552, y: 668, width: 98, height: 65, rx: 5, labelX: 601, labelY: 694, subLabelY: 711 },
    { id: 'outside-west', name: '船外', enName: 'Outside', shape: 'polygon',
      points: '169,760 253,760 253,814 233,836 169,836',
      labelX: 211, labelY: 777, subLabelY: 791 },
    { id: 'outside-east', name: '船外', enName: 'Outside', shape: 'polygon',
      points: '731,764 810,764 810,836 750,836 731,818',
      labelX: 771, labelY: 781, subLabelY: 795 }
  ],
  decor: [
    // 船外の雲。地図の外周だけに置く。
    { shape: 'path', d: 'M29 121Q28 104 51 101Q57 80 80 92Q94 93 100 108Q123 103 129 122Z',
      fill: '#deeff9', opacity: 0.28 },
    { shape: 'path', d: 'M1165 83Q1171 61 1200 70Q1210 44 1237 56Q1256 53 1267 73Q1296 63 1320 83Z',
      fill: '#deeff9', opacity: 0.25 },
    { shape: 'path', d: 'M1214 806Q1226 787 1252 793Q1264 776 1286 785Q1306 779 1325 806Z',
      fill: '#deeff9', opacity: 0.25 },

    { roomId: 'cockpit', shape: 'path', d: 'M51 458L81 431H111',
      fill: 'none', stroke: '#7aa5be', 'stroke-width': 4, opacity: 0.65 },
    { roomId: 'vault', shape: 'polygon', points: '256,231 274,217 296,231 276,255',
      fill: '#a85572', stroke: '#c8849c', 'stroke-width': 2, opacity: 0.75 },
    { roomId: 'meeting-room', shape: 'rect', x: 689, y: 78, width: 92, height: 32, rx: 14,
      class: 'room-prop' },
    { roomId: 'engine-room', shape: 'rect', x: 412, y: 448, width: 74, height: 40, rx: 16,
      class: 'room-prop' },
    { roomId: 'engine-room', shape: 'rect', x: 460, y: 522, width: 73, height: 40, rx: 16,
      class: 'room-prop' },
    { roomId: 'kitchen', shape: 'rect', x: 380, y: 637, width: 105, height: 12, rx: 4,
      class: 'room-prop' },
    { roomId: 'records', shape: 'circle', cx: 1008, cy: 226, r: 29, class: 'room-prop' },
    { roomId: 'lounge', shape: 'path', d: 'M1249 247H1353M1251 217V270M1277 217V247M1304 217V247M1330 217V247',
      fill: 'none', stroke: '#64748b', 'stroke-width': 2, opacity: 0.7 },
    { roomId: 'cargo-bay', shape: 'rect', x: 1270, y: 459, width: 43, height: 30, rx: 4,
      class: 'room-prop' },
    { roomId: 'cargo-bay', shape: 'rect', x: 1308, y: 493, width: 48, height: 26, rx: 4,
      class: 'room-prop' },
    { roomId: 'main-hall', shape: 'path', d: 'M723 370V423M798 371V423M853 372V425M752 476V492',
      fill: 'none', stroke: '#64748b', 'stroke-width': 2, opacity: 0.65 },
    { roomId: 'electrical', shape: 'path', d: 'M847 623H885M901 623H931M956 623H992M1010 623H1034M880 624V646M880 668V701M948 625V640M948 663V701',
      fill: 'none', stroke: '#64748b', 'stroke-width': 2, opacity: 0.65 },
    { roomId: 'hall-of-portraits', shape: 'rect', x: 557, y: 679, width: 88, height: 42, rx: 5,
      fill: '#782f45', opacity: 0.45 },
    { roomId: 'gap-room', shape: 'path', d: 'M768 257H856M891 257H900',
      fill: 'none', stroke: '#64748b', 'stroke-width': 3 },
    // 通路が重なる部分だけ外壁の線を切り、出入口として見せる。
    { shape: 'path', d: `
      M210 466V495 M370 466V495 M257 463H287 M258 464H287 M270 498H301 M269 516H301
      M396 238V265 M414 238V265 M602 248V274 M610 248V274 M494 343H532 M494 371H532
      M924 224V244 M928.4 219.9L933.8 244 M1091.8 237.4L1099.5 209.9 M1109 208V238
      M1339.5 290.7L1349 282.5 M1279 292H1336 M1279 323H1307
      M621 439V472 M637 439V472 M925 426V460 M943 426V460 M988 299H1023 M988 317H1023
      M1104 420V444 M1114 420V444 M1223 412V437 M1207 412V437
      M311 619H357 M357.6 626.4L338.5 646.2 M361 625H369 M538 686V714 M552 686V714
      M650 686V714 M653 686V714 M808 665V694 M811 665V686 M1048 637V670 M1067 637V670
      M1279 603H1338 M1302 623H1338 M317 693V722 M331 693V704 M332.4 707.3L345.5 719.2
      M200 749H231 M200 760H231 M767 751H788 M767 764H797
    `, fill: 'none', stroke: '#243044', 'stroke-width': 5 },
    // はしごと足場の移動方向を示す。吹き抜けには通路の塗りを入れない。
    { shape: 'path', d: 'M649 117V205M857 232H900M884 233V271M887 532V571M692 229H765M692 247H765',
      fill: 'none', stroke: '#9ab3c7', 'stroke-width': 2, 'stroke-dasharray': '5 5' }
  ]
};

const roomsById = new Map(geometry.rooms.map(room => [room.id, room]));

function atRoom(roomId, item) {
  const { name, enName } = roomsById.get(roomId);
  return { roomId, room: `${name} (${enName})`, ...item };
}

function task(roomId, id, x, y, details) {
  return atRoom(roomId, { id, x, y, visual: false, ...details });
}

const common = '共通タスク';
const short = 'ショートタスク';
const long = 'ロングタスク';

const vents = [
  { id: 'vent-vault', roomId: 'vault', room: '金庫室', x: 259, y: 242, connects: ['vent-cockpit'] },
  { id: 'vent-cockpit', roomId: 'cockpit', room: 'コックピット', x: 44, y: 470, connects: ['vent-vault', 'vent-viewing-deck'] },
  { id: 'vent-viewing-deck', roomId: 'viewing-deck', room: '展望デッキ', x: 190, y: 712, connects: ['vent-cockpit'] },
  { id: 'vent-engine-room', roomId: 'engine-room', room: 'エンジンルーム', x: 553, y: 493, connects: ['vent-kitchen', 'vent-main-hall-south'] },
  { id: 'vent-kitchen', roomId: 'kitchen', room: 'キッチン', x: 490, y: 651, connects: ['vent-engine-room', 'vent-main-hall-south'] },
  { id: 'vent-main-hall-south', roomId: 'main-hall', room: 'メインホール（南）', x: 709, y: 520, connects: ['vent-engine-room', 'vent-kitchen'] },
  { id: 'vent-main-hall-north', roomId: 'main-hall', room: 'メインホール（北）', x: 775, y: 367, connects: ['vent-gap-right', 'vent-gap-left'] },
  { id: 'vent-gap-right', roomId: 'gap-room', room: '昇降機（右下段）', x: 838, y: 300, connects: ['vent-main-hall-north', 'vent-gap-left'] },
  { id: 'vent-gap-left', roomId: 'gap-room', room: '昇降機（左）', x: 635, y: 289, connects: ['vent-main-hall-north', 'vent-gap-right'] },
  { id: 'vent-showers', roomId: 'showers', room: 'シャワー室', x: 1085, y: 481, connects: ['vent-records', 'vent-cargo-bay'] },
  { id: 'vent-records', roomId: 'records', room: 'アーカイブ', x: 1065, y: 247, connects: ['vent-showers', 'vent-cargo-bay'] },
  { id: 'vent-cargo-bay', roomId: 'cargo-bay', room: '貨物室', x: 1244, y: 517, connects: ['vent-showers', 'vent-records'] }
];

const ventNetworks = [
  { id: 'western-vents', label: '金庫室 ⇔ コックピット ⇔ 展望デッキ',
    ventIds: ['vent-vault', 'vent-cockpit', 'vent-viewing-deck'] },
  { id: 'engine-vents', label: 'エンジンルーム・キッチン・メインホール南（三角）',
    ventIds: ['vent-engine-room', 'vent-kitchen', 'vent-main-hall-south'] },
  { id: 'gap-vents', label: '昇降機左・昇降機右・メインホール北（三角）',
    ventIds: ['vent-main-hall-north', 'vent-gap-right', 'vent-gap-left'] },
  { id: 'eastern-vents', label: 'シャワー室・アーカイブ・貨物室（三角）',
    ventIds: ['vent-showers', 'vent-records', 'vent-cargo-bay'] }
];

const wiring = {
  name: '配線修理', enName: 'Fix Wiring', type: common, glyph: '⚡', preview: 'wiring',
  description: '左の電線を、右側の同じ色・記号の端子へつなぎます。指定された3枚の配線盤で作業します。'
};

const receivePower = {
  name: '電力配分（受電）', enName: 'Accept Diverted Power', type: short, glyph: '⚡', preview: 'divert',
  description: '電気室で電力を送った後、指定された部屋の受電パネルを開き、中央のスイッチを倒します。',
  tip: '送電後にタスク一覧を開いて、7候補のうち自分の受電先を確かめましょう。'
};

const collectGarbage = {
  name: 'ゴミ出し', enName: 'Empty Garbage', type: long, glyph: '🗑', preview: 'garbage',
  description: '指定された部屋のゴミ箱で、袋を上へ引き抜きます。その後、ミーティングルームの排出口でゴミを捨てます。',
  tip: '袋を引き上げてもゴミ箱が付いてくるときは、左右に揺すって外しましょう。袋を回収したらミーティングルームへ向かいます。'
};

const refuelEngine = {
  name: '燃料補給（注入）', enName: 'Fuel Engines', type: long, glyph: '⛽', preview: 'fuel',
  description: '貨物室で満たした燃料缶を、エンジンルームの指定された給油口に運びます。ボタンを長押しして燃料を注ぎます。',
  tip: '給油口は2基のエンジンにあります。割り当てられた方はマップの目印で確かめられます。'
};

const resetBreaker = {
  name: 'ブレーカーをリセットする', enName: 'Reset Breakers', type: long, glyph: '🔌', preview: 'switches',
  description: '電気室にある7台の表示を読み、番号1から7の順にレバーを下ろします。順番を間違えると最初からやり直しです。',
  tip: '番号と現在の開通ルートを覚えておくと、閉じた内部扉を回り込みやすくなります。'
};

const download = {
  name: 'データのダウンロード', enName: 'Download Data', glyph: '⬇', preview: 'transfer',
  description: '「Download」を押して受信完了を待ちます。次に展望デッキ側かセキュリティルーム側の船外でアップロードします。',
  tip: '次に向かう部屋に近い方の船外を選ぶと、移動をまとめられます。'
};

const upload = {
  name: 'データのアップロード', enName: 'Upload Data', type: 'ショート／ロングタスク', glyph: '⬆', preview: 'transfer',
  description: 'ダウンロードを済ませたら、端末を動かして電波が入る位置を探し、そのまま送信の完了を待ちます。船外のアップロード端末は、展望デッキ側とセキュリティルーム側のどちらか一方で十分です。',
  tip: 'アンテナが3本立つ位置で送信が速くなります。ショートかロングかは最初のダウンロード場所で決まります。'
};

const tasks = [
  // 配線番号の順で3地点を巡る。
  ...[
    ['viewing-deck', 288, 726, 'ここが割り当てられていれば最初の配線です。'],
    ['engine-room', 389, 423, '展望デッキが割り当てられていれば、そちらを先に済ませます。'],
    ['main-hall', 902, 399, '北東の小部屋に寄ってから中央の通路に戻れます。'],
    ['showers', 966, 342, '入口付近の配線を済ませてから、シャワー奥の作業を回れます。'],
    ['lounge', 1163, 174, 'トイレにも用事があるなら、ラウンジでの作業をまとめましょう。'],
    ['cargo-bay', 1350, 355, '次の配線が残っていれば、ミーティングルームの目印を確認しましょう。'],
    ['meeting-room', 871, 51, 'ミーティングルームが割り当てられていれば最後の配線です。']
  ].map(([roomId, x, y, tip]) => task(roomId, `wiring-${roomId}`, x, y, { ...wiring, tip })),
  task('meeting-room', 'enter-id', 921, 88, {
    name: 'IDコードを入力する', enName: 'Enter Id Code', type: common, glyph: '🔢', preview: 'keypad',
    description: '財布のカードを出し、書かれている5桁の数字をキーパッドに入力して確定します。',
    tip: 'ミーティングルームでは配線やゴミ出しも一緒に済ませると、はしごの往復を減らせます。'
  }),

  // 清掃のピンは、対象の通気口と見分けられるよう隣へずらす。
  ...[
    [218, 245], [83, 475], [217, 721], [556, 535], [494, 699], [729, 478],
    [771, 402], [796, 300], [672, 286], [1061, 510], [1042, 274], [1270, 549]
  ].map(([x, y], index) => {
    const vent = vents[index];
    return task(vent.roomId, `clean-${vent.id}`, x, y, {
      room: vent.room,
      name: 'ベントを清掃する', enName: 'Clean Vent', type: short, glyph: '🧹', preview: 'cleanVent',
      description: `${vent.room}の指定されたベントを開き、中のごみを取り除きます。清掃中はその口を使えず、先に中にいたプレイヤーは押し出されます。`,
      tip: '同じ部屋にベントが2つある場合は、タスクの目印を確認しましょう。ベントを使っていた人がエンジニアの可能性もあります。'
    });
  }),
  task('lounge', 'clean-toilet', 1308, 255, {
    name: 'トイレを掃除する', enName: 'Clean Toilet', type: short, glyph: '🚽', preview: 'generic',
    description: 'ラウンジ東側の4個室から指定された便器を探し、ラバーカップを上下させて圧力ゲージを満たします。',
    tip: '東側の個室は、扉を調べると開けられます。'
  }),
  task('main-hall', 'decontaminate', 873, 359, {
    name: '除染する', enName: 'Decontaminate', type: short, glyph: '🚿', preview: 'decon',
    description: 'メインホール北東の小室で装置を使い、汚染表示が0%になるまで待ちます。',
    tip: 'シャワー室へ進む途中で、北東の小部屋に寄っておきましょう。'
  }),
  task('electrical', 'divert-power', 950, 522, {
    name: '電力配分（起点）', enName: 'Divert Power', type: short, glyph: '⚡', preview: 'divert',
    description: '電気室の配電盤で指定先のスライダーを上げます。次に、指定された部屋で受電スイッチを操作します。',
    tip: '受電先はコックピット・武器庫・エンジンルーム・ミーティングルーム・昇降機・シャワー室・メインホールのうち1か所です。'
  }),
  ...[
    ['cockpit', 188, 475], ['armory', 248, 537], ['engine-room', 422, 399],
    ['meeting-room', 826, 87], ['gap-room', 878, 302], ['showers', 966, 462],
    ['main-hall', 659, 476]
  ].map(([roomId, x, y]) => task(roomId, `receive-power-${roomId}`, x, y, receivePower)),
  task('vault', 'dress-mannequin', 359, 293, {
    name: 'マネキンに服を着せる', enName: 'Dress Mannequin', type: short, glyph: '🎩', preview: 'generic',
    description: '見本を見ながら、マネキンの服や帽子を同じ組み合わせにそろえます。',
    tip: '似た服が並んでいるときは色と形の両方を確認しましょう。'
  }),
  task('showers', 'fix-shower', 1023, 350, {
    name: 'シャワーを修理する', enName: 'Fix Shower', type: short, glyph: '🔨', preview: 'generic',
    description: '長押しで強さをため、離して曲がったシャワーヘッドを叩きます。所定の向きに戻れば完了です。',
    tip: '狙った位置に近づいたら、短めに押して強さを調整しましょう。'
  }),
  task('kitchen', 'make-burger', 431, 649, {
    name: 'バーガーを作る', enName: 'Make Burger', type: short, glyph: '🍔', preview: 'burger',
    description: '注文票を見て、皿に具材を下から順番に重ねます。',
    tip: '上下のバンズや、同じ具材が何枚あるかを先に見ておきましょう。'
  }),
  task('showers', 'pick-up-towels', 1018, 470, {
    name: 'タオルを拾う（回収）', enName: 'Pick Up Towels', type: short, glyph: '🧺', preview: 'generic',
    description: 'シャワー室の床で反応するタオル8枚を拾います。集めたら同じ部屋のかごに持っていきます。',
    tip: '部屋の端から順番に見ていくと、残り1枚を探しやすくなります。'
  }),
  task('showers', 'basket-towels', 1081, 402, {
    name: 'タオルを拾う（かごへ）', enName: 'Pick Up Towels', type: short, glyph: '🧺', preview: 'generic',
    description: 'タオルを8枚集めたら、シャワー室のかごを調べ、回収したタオルを1枚ずつ中へ入れます。',
    tip: 'ピンはかごの目安です。タスクの目印が示すかごを調べましょう。'
  }),
  task('vault', 'polish-ruby', 341, 228, {
    name: 'ルビーを磨く', enName: 'Polish Ruby', type: short, glyph: '💎', preview: 'generic',
    description: '金庫室のルビーの表面をこすり、曇った部分をすべて磨きます。',
    tip: '光沢が出たら、次の曇りへ指やカーソルを移しましょう。'
  }),
  task('armory', 'collect-pistols', 281, 599, {
    name: '銃を片付ける（回収）', enName: 'Put Away Pistols', type: short, glyph: '📦', preview: 'generic',
    description: '武器庫の南側の台で拳銃を4丁拾い、近くの壁ラックへ運びます。',
    tip: '先に4丁すべて拾ってからラックを調べると手早く進められます。'
  }),
  task('armory', 'rack-pistols', 246, 575, {
    name: '銃を片付ける（収納）', enName: 'Put Away Pistols', type: short, glyph: '📦', preview: 'generic',
    description: '武器庫の回収台から左に曲がった小区画で、拾った拳銃4丁をラックの輪郭に合わせて置きます。',
    tip: '収納画面を開く前に、台から拾い終えているか確かめましょう。'
  }),
  task('armory', 'collect-rifles', 292, 535, {
    name: 'ライフルを片付ける（回収）', enName: 'Put Away Rifles', type: short, glyph: '📦', preview: 'generic',
    description: '武器庫の北側の台でライフル2丁を拾い、同じ区画の壁ラックに運びます。',
    tip: '拳銃の台と作業が分かれています。タスク名を確認してから拾いましょう。'
  }),
  task('armory', 'rack-rifles', 334, 535, {
    name: 'ライフルを片付ける（収納）', enName: 'Put Away Rifles', type: short, glyph: '📦', preview: 'generic',
    description: '拾ったライフル2丁を、北側の壁ラックの輪郭にそれぞれ合わせます。',
    tip: '置き場所の輪郭を見て、形が合うところへ動かしましょう。'
  }),
  task('records', 'collect-records', 1008, 222, {
    name: '記録を分類する（取り出し）', enName: 'Sort Records', type: short, glyph: '📁', preview: 'generic',
    description: 'アーカイブの中央卓から書類を1冊取り、光っている棚や引き出しへ運びます。合計4冊を1冊ずつ運びます。',
    tip: '1冊を片付けるたびに中央卓へ戻り、次の書類を取ります。'
  }),
  task('records', 'file-records', 967, 192, {
    name: '記録を分類する（収納）', enName: 'Sort Records', type: short, glyph: '📁', preview: 'generic',
    description: '中央卓で受け取った書類を、アーカイブ内の指定された棚か引き出しへ戻します。ピンは収納先の目安です。',
    tip: '収納先は書類によって変わります。光っている箇所を手がかりにしましょう。'
  }),
  task('cockpit', 'stabilize-steering', 123, 478, {
    name: '操縦安定化', enName: 'Stabilize Steering', type: short, glyph: '🧭', preview: 'steering',
    description: '操縦輪の角度を緑の輪郭に合わせ、スロットルを矢印の位置まで動かします。',
    tip: '片方を合わせたら、もう一方の目印を確認しましょう。'
  }),

  task('electrical', 'calibrate-distributor', 921, 568, {
    name: '配電盤調整', enName: 'Calibrate Distributor', type: long, glyph: '⚙', preview: 'calibrate',
    description: '回転する接点が目印に重なったところでボタンを押し、上から3段をそろえます。',
    tip: 'うまく合わないときは、まず一周見てタイミングをつかみましょう。'
  }),
  task('main-hall', 'develop-photos', 827, 397, {
    name: '写真を現像する', enName: 'Develop Photos', type: long, glyph: '📷', preview: 'generic',
    description: '暗室の容器に写真3枚を入れます。60秒たったら同じ端末に戻り、写真を取り出します。',
    tip: '移動の前に写真を入れて、待ち時間に近くのタスクを済ませましょう。'
  }),
  ...[
    ['kitchen', 373, 651], ['main-hall', 693, 391], ['showers', 1071, 352],
    ['lounge', 1215, 258], ['medical', 1338, 695]
  ].map(([roomId, x, y]) => task(roomId, `garbage-${roomId}`, x, y, collectGarbage)),
  task('meeting-room', 'garbage-disposal', 563, 87, {
    name: 'ゴミ出し（最終）', enName: 'Empty Garbage', type: long, glyph: '🗑', preview: 'garbage',
    description: '指定された部屋で袋を回収した後、ミーティングルーム西側でレバーを下げ、ゴミが出切るまで保持します。',
    tip: '排出口ははしごを上がった側にあります。前段の回収でゴミ箱が付いてきたら、袋を左右に揺すって外しましょう。ゴミ出しの完了演出でクルーの証明はできません。'
  }),
  task('cargo-bay', 'fuel-can', 1373, 458, {
    name: '燃料補給（給油）', enName: 'Fuel Engines', type: long, glyph: '⛽', preview: 'fuel',
    description: '貨物室の燃料缶を調べ、ボタンを長押しして燃料を入れます。その後、エンジンルームへ運びます。',
    tip: '燃料を入れた後、マップで指定された給油口を確認してから出発しましょう。'
  }),
  task('engine-room', 'fuel-upper-engine', 465, 473, refuelEngine),
  task('engine-room', 'fuel-lower-engine', 495, 545, refuelEngine),
  // パネルの位置は固定。番号は試合ごとに表示を読む。
  ...[
    ['southwest', 915, 681], ['southeast', 996, 680], ['east', 973, 642],
    ['center', 928, 630], ['west', 845, 642], ['north', 1009, 584], ['west-center', 880, 664]
  ].map(([position, x, y]) => task('electrical', `reset-breaker-${position}`, x, y, resetBreaker)),
  task('security', 'rewind-tapes', 725, 719, {
    name: 'テープを巻き戻す', enName: 'Rewind Tapes', type: long, glyph: '⏪', preview: 'generic',
    description: 'メモに表示された時刻を見て、巻き戻し・早送りでテープの位置を合わせます。目標の前後約1秒で一時停止します。',
    tip: '目標に近づいたら短く操作し、通り過ぎないようにしましょう。'
  }),
  task('ventilation', 'fans-read-code', 1188, 425, {
    room: '換気室（貨物室側）',
    name: 'ファンを回す（コード確認）', enName: 'Start Fans', type: long, glyph: '🌀', preview: 'generic',
    description: '貨物室側の端末でコードを表示し、4つの記号の並びを覚えます。入力端末はシャワー室側にあります。',
    tip: '色と順番をセットで覚えると、船内を回っている間も思い出しやすくなります。'
  }),
  task('ventilation', 'fans-enter-code', 1133, 440, {
    room: '換気室（シャワー室側）',
    name: 'ファンを回す（コード入力）', enName: 'Start Fans', type: long, glyph: '🌀', preview: 'generic',
    description: '貨物室側で見た記号を、シャワー室側の端末で同じ並びにそろえます。',
    tip: '正面の吹き抜けは渡れません。アーカイブとラウンジを経由して反対側へ回れます。'
  }),
  task('cargo-bay', 'unlock-safe', 1378, 498, {
    name: '金庫を開錠する', enName: 'Unlock Safe', type: long, glyph: '🔐', preview: 'generic',
    description: '矢印の方向にダイヤルを回し、指定された数字を順に3つ合わせます。最後に横のレバーを回して開けます。',
    tip: '数字の近くではゆっくり回し、方向を変えるときもダイヤルを離さず進めましょう。'
  }),

  ...[
    ['vault', 226, 288, long], ['brig', 444, 281, long], ['gap-room', 894, 229, long],
    ['records', 1057, 193, long], ['cargo-bay', 1236, 363, long],
    ['armory', 375, 551, short], ['cockpit', 83, 514, short], ['communications', 315, 389, short],
    ['medical', 1106, 664, short], ['viewing-deck', 196, 682, short]
  ].map(([roomId, x, y, type]) => task(roomId, `download-${roomId}`, x, y, { ...download, type })),
  task('outside-west', 'upload-west', 211, 815, { ...upload, room: '船外（展望デッキ側）' }),
  task('outside-east', 'upload-east', 771, 817, { ...upload, room: '船外（セキュリティルーム側）' })
];

const crashCourse = {
  enName: 'Avert Crash Course', category: '致命的サボタージュ（90秒）', critical: true, isDoor: false,
  timer: 90, preview: 'critical', previewLabel: 'CRASH', previewHint: '昇降機の左右でコードを入力', glyph: '⚠',
  effect: '飛行船が衝突コースに入り、90秒のカウントダウンが始まります。時間内に解除できないとインポスターの勝ちです。',
  tip: '昇降機の両岸にクルーを分けられます。足場が反対側にあると、船内を回って別の解除地点に向かうことになります。'
};

const crashInputWindow = '片側でコードを確定してから約10秒以内に、反対側でも確定します。通常は2人で左右を分担します。';

const lights = {
  name: '停電', enName: 'Fix Lights', category: '視界妨害', critical: false, isDoor: false,
  glyph: '💡', preview: 'switches',
  effect: 'クルーの視界が大きく狭まります。インポスターの視界は維持されます。',
  tip: '暗い間は人の移動が見つかりにくくなります。クルー側は最寄りの配電盤へ向かいましょう。'
};

const doors = {
  enName: 'Door Sabotage', category: '移動妨害', critical: false, isDoor: true,
  glyph: '🚪', preview: 'doorSwipe',
  howToFix: '閉じた扉を調べ、読み取り部にカードを上から下へ一定の速さで通します。扉は時間経過では開かず、閉じた扉ごとに操作します。'
};

const sabotages = [
  atRoom('gap-room', {
    ...crashCourse, id: 'crash-left', room: '昇降機（左）', name: '衝突コースを回避する（左）', x: 627, y: 232,
    howToFix: `ミーティングルームに上るはしごの左にある端末を開き、表示された5桁のコードを入力して確定します。${crashInputWindow}`
  }),
  atRoom('gap-room', {
    ...crashCourse, id: 'crash-right', room: '昇降機（右下段）', name: '衝突コースを回避する（右）', x: 795, y: 269,
    howToFix: `昇降機の右岸ではしごを降り、配電盤やベント近くの端末で表示された5桁のコードを入力して確定します。${crashInputWindow}`
  }),
  ...[
    ['viewing-deck', 277, 726, '展望デッキの配電盤'],
    ['gap-room', 881, 302, '昇降機右下段の配電盤'],
    ['cargo-bay', 1300, 350, '貨物室の配電盤']
  ].map(([roomId, x, y, panel]) => atRoom(roomId, {
    ...lights, id: `lights-${roomId}`, x, y,
    howToFix: `${panel}で、5つのスイッチをすべて点灯させます。昇降機右下段・展望デッキ・貨物室のうち1か所を直せば解除できます。操作状態は3台で共通です。`
  })),
  atRoom('communications', {
    id: 'comms-sabotaged', name: '通信妨害', enName: 'Comms Sabotaged', category: '情報妨害',
    critical: false, isDoor: false, x: 249, y: 434, glyph: '📡', preview: 'sabComms',
    effect: 'クルーのタスク一覧と地図のタスクの目印が見えなくなり、タスクへの案内矢印が消えます。進行ゲージで全体のタスクの進み具合を確認できなくなります。両方のアドミン、監視カメラ、バイタルが止まり、エンジニアはベントを使えなくなります。',
    howToFix: '通信室の無線機を調べ、つまみを回して波形を合わせます。1人で解除できます。妨害中もタスク自体は進められます。',
    tip: '監視カメラを見ているクルーを止めたいときや、バイタルで死亡を把握されるのを遅らせたいときに使えます。'
  }),
  // この6箇所は妨害の操作区画。ピンは個々の扉の座標を示さない。
  ...[
    ['brig', 432, 237, '金庫室側とエンジンルーム側', '金庫室へ向かうクルーを足止めしたいときに使えます。'],
    ['kitchen', 344, 714, '展望デッキ側と武器庫側', '先にキッチンの扉を閉め、その後に停電を起こすと、展望デッキへ向かうクルーを足止めできます。'],
    ['main-hall', 906, 442, 'エンジンルーム側とシャワー室側', '中央の東西ルートを通るクルーを足止めできます。'],
    ['medical', 1089, 641, '電気室側と貨物室側', '下側の連絡路を進むクルーを遅らせたいときに使えます。'],
    ['records', 1046, 281, 'シャワー室側', 'シャワー室からアーカイブへ向かうクルーを足止めできます。']
  ].map(([roomId, x, y, exits, tip]) => {
    const { name } = roomsById.get(roomId);
    return atRoom(roomId, {
      ...doors,
      id: `door-${roomId}`, x, y, name: `ドア閉鎖（${name}）`,
      effect: `閉鎖される扉の例は、${exits}の扉です。`,
      tip
    });
  }),
  {
    ...doors, id: 'door-west-hall', name: 'ドア閉鎖（西側横通路）', room: '西側横通路（通信室前）', x: 330, y: 480,
    effect: '閉鎖される扉の例は、西側横通路からエンジンルームや武器庫へ通じる扉です。',
    tip: '西側の横通路からエンジンルームへ向かうクルーを足止めできます。'
  }
];

const admin = {
  kind: 'admin', shape: 'rect', width: 52, height: 28, subtitle: 'Admin Table',
  badge: '監視設備（共通）', preview: 'admin',
  description: '各部屋にいる人数をリアルタイムで確認できます。データはコックピットとアーカイブのどちらからでも見られます。',
  details: [
    '名前や色は表示されません。死体やベント内のプレイヤーも人数に含まれます。',
    '人数の変化は、カメラや目撃情報と合わせて確かめましょう。',
    '通信妨害中は使えません。'
  ]
};

function camera(roomId, id, title, cx, cy, description) {
  return {
    roomId, id, title, kind: 'camera', shape: 'circle', cx, cy, r: 12,
    subtitle: 'Security Camera', badge: '監視カメラ', glyph: '📷', description,
    details: [
      '映像はセキュリティルームのモニターで確認できます。通信妨害中は映像が止まります。',
      '赤いランプは監視中の目印です。カメラの位置と視野は模式図での目安です。'
    ]
  };
}

const surveillance = [
  { ...admin, id: 'admin-cockpit', roomId: 'cockpit', title: 'アドミン（コックピット）', x: 126, y: 503 },
  { ...admin, id: 'admin-records', roomId: 'records', title: 'アドミン（アーカイブ）', x: 969, y: 261 },
  {
    id: 'security-monitor', roomId: 'security', kind: 'monitor', shape: 'rect', x: 757, y: 701, width: 43, height: 29,
    title: '監視カメラ モニター（セキュリティルーム）', subtitle: 'Security Cameras',
    badge: '監視設備（共通）', glyph: '📷', preview: 'cameraSwitch',
    description: 'エンジンルーム、金庫室、アーカイブ、セキュリティルーム、貨物室、ミーティングルームの映像を、左右のボタンで1画面ずつ切り替えます。',
    details: [
      '設置物は7基あり、切り替えて見られる映像は6画面です。アーカイブ付近にはカメラが2基あります。',
      '切り替え中はほかの場所を見落とすので、確認したい出入口を絞りましょう。',
      '誰かがモニターを使っている間は赤いランプが点滅します。通信妨害中は映像が見られません。'
    ]
  },
  camera('engine-room', 'cam-engine', '監視カメラ（エンジンルーム）', 395, 478,
    '主に西側の出入口と、その近くのエンジン側を確認できるとされています。'),
  camera('vault', 'cam-vault', '監視カメラ（金庫室）', 379, 253,
    '宿舎前通路から入る右側の出入口や、ルビー付近が画面に入るとされています。'),
  camera('records', 'cam-records-west', '監視カメラ（アーカイブ・昇降機側）', 949, 232,
    '昇降機側の設置物です。アーカイブの画面は主に卓や書架の周りを映すとされています。'),
  camera('records', 'cam-records-east', '監視カメラ（アーカイブ・ラウンジ側）', 1085, 214,
    'ラウンジ側の設置物です。モニターのアーカイブ映像は1画面で、各設置物に対応する視野の詳細は確認できていません。'),
  camera('security', 'cam-security', '監視カメラ（セキュリティルーム）', 675, 721,
    '西側の出入口と室内、電気室へ続く通路の一部を確認できるとされています。'),
  camera('cargo-bay', 'cam-cargo', '監視カメラ（貨物室）', 1182, 536,
    '貨物室の左側の階段と出入口を含む範囲が映るとされています。'),
  camera('meeting-room', 'cam-meeting', '監視カメラ（ミーティングルーム）', 620, 99,
    '西端にあるはしごの上や、近くのゴミ排出口が映るとされています。'),
  {
    id: 'vitals-medical', roomId: 'medical', kind: 'vitals', shape: 'circle', cx: 1121, cy: 716, r: 14,
    title: 'バイタル（診察室）', subtitle: 'Vitals', badge: '監視設備（共通）', preview: 'vitals',
    description: '診察室のモニターで、プレイヤーごとの生存・死亡・切断などの状態を確認できます。',
    details: [
      '死亡表示に変わった頃を覚えて、会議で最後の目撃情報と照らし合わせましょう。',
      '通信妨害中は使えません。'
    ]
  }
];

function feature(roomId, id, kind, cx, cy, title, subtitle, description, details, preview = kind) {
  return { roomId, id, kind, shape: 'circle', cx, cy, r: 13, title, subtitle,
    badge: 'マップの仕掛け', description, details, preview };
}

const emergencyButtonAvailability = '停電・通信妨害・衝突回避の間はボタンを押せません。扉の閉鎖だけなら押せます。';
const meetingByReport = '死体の通報でも会議を開けます。通報で会議が始まると衝突コースの妨害は解除されます。停電と通信妨害は会議後も続きます。';

const features = [
  feature('meeting-room', 'emergency-button', 'button', 735, 94, '緊急会議ボタン', 'Emergency Button',
    `ミーティングルーム中央のボタンで緊急会議を開けます。${emergencyButtonAvailability}`,
    ['昇降機の左岸から長いはしごを登ります。', meetingByReport]),
  {
    ...feature('gap-room', 'ladder-meeting', 'ladder', 649, 160, 'ミーティングルームのはしご', 'Ladder',
      '昇降機の左岸とミーティングルームの西端を上下に結びます。',
      ['端に近づいて使うと昇降できます。上側には会議ボタンとゴミ排出口があります。']),
    outsideRoom: true
  },
  feature('gap-room', 'ladder-gap', 'ladder', 877, 263, '昇降機右岸のはしご', 'Ladder',
    '右岸上段と、配電盤や衝突回避端末のある下段を上下に結びます。',
    ['アーカイブへの通路や足場の乗り口は上段側にあります。']),
  feature('main-hall', 'ladder-electrical', 'ladder', 887, 551, 'メインホールと電気室のはしご', 'Ladder',
    'メインホール南東の小区画から、電気室北側へ降りられます。',
    ['電気室の中は試合ごとに通れる扉が変わるため、上り口への帰り道も覚えておきましょう。']),
  {
    ...feature('gap-room', 'moving-platform', 'platform', 730, 238, '昇降機の移動足場', 'Moving Platform',
      '吹き抜けを横切り、左右の岸を結ぶ1人用の足場です。足場がいる岸で使えます。',
      ['試合開始時は左岸にあり、乗って渡ると反対岸に残ります。会議後もその岸にあります。',
        '反対側から呼び戻せません。足場がない側からは、メインホールとシャワー室の方を回れます。']),
    outsideRoom: true
  },
  feature('electrical', 'electrical-maze', 'other', 1032, 616, '電気室の内部扉', 'Electrical Maze',
    '電気室内の扉は、試合ごとに開閉の組み合わせが変わります。',
    ['閉じた内部扉は開けられません。開いている別の小区画を経由します。',
      'ブレーカーの番号順と、歩ける経路は別々に確認しましょう。'], 'generic'),
  {
    id: 'card-door', kind: 'door', shape: 'circle', cx: 287, cy: 506, r: 13,
    title: 'カードで開ける扉（武器庫への通路）', subtitle: 'Door Swipe', badge: 'マップの仕掛け', preview: 'doorSwipe',
    description: '西側横通路から武器庫へ下る枝にある扉です。ドア閉鎖で閉じたら、カードを上から下へスワイプして開けます。',
    details: ['カードは一定の速さで通しましょう。', '閉じた扉ごとに解除が必要です。']
  },
  feature('lounge', 'toilet-stalls', 'door', 1340, 222, 'ラウンジの個室扉', 'Toilet Stalls',
    'ラウンジ東側に4つのトイレ個室があります。扉を調べると開きます。',
    ['「トイレを掃除する」は、タスクの目印で指定された個室で行います。'], 'doorTap'),
  feature('main-hall', 'decon-room', 'decon', 909, 355, '除染用の小室', 'Decontamination',
    'メインホール北東の小室に、ショートタスクの除染装置があります。',
    ['シャワー室へ向かうには、メインホールの東側の通路を使います。']),
  feature('ventilation', 'ventilation-gap', 'other', 1160, 393, '換気室の吹き抜け', 'Ventilation Gap',
    '換気室はシャワー室側と貨物室側に分かれています。2つの端末はそれぞれ行き止まりにあります。',
    ['ファンを回すときは貨物室側でコードを見て、船内を回ってシャワー室側の端末に入力します。'], 'generic'),

  ...[
    ['kitchen', 388, 719], ['brig', 570, 271], ['engine-room', 600, 519],
    ['main-hall', 786, 477], ['records', 951, 271], ['cargo-bay', 1325, 572]
  ].map(([roomId, x, y]) => {
    const { name } = roomsById.get(roomId);
    return feature(roomId, `spawn-${roomId}`, 'spawn', x, y, `出現候補（${name}）`, 'Spawn Point',
      '試合開始時と会議後は、候補6地点のうち提示された3地点から出現先を選べます。',
      ['10秒以内に選ばない場合、提示された3地点のいずれかに出現します。',
        '残っているタスクに近い出現先を選ぶと移動を減らせます。']);
  })
];

export default {
  id: 'airship',
  name: 'The Airship',
  nameJa: 'エアシップ',
  badge: 'THE AIRSHIP',
  viewBox: { width: 1440, height: 848 },
  theme: { inner: '#497b98', outer: '#263c56', stars: false, grid: false },
  rules: {
    emergencyButton: `緊急会議ボタンはミーティングルーム中央。昇降機の左岸からはしごで上がります。${emergencyButtonAvailability}${meetingByReport}`,
    criticalSabotages: `衝突コース全体の制限は90秒です。昇降機の左右の端末で5桁のコードを入力します。${crashInputWindow}`,
    notes: [
      '開始時と会議後は、候補6か所のうち示された3か所から出現先を選べます。',
      '閉鎖された扉はカードを上から下へスワイプして開きます。停電は3つの配電盤のうち1か所を直せば解除できます。',
      'このマップにビジュアルタスクはありません。エンジニアもベントを使えます。',
      '地図は位置と接続を示す模式図です。端末や扉のピンは通路やラベルに重ならない範囲で位置を調整しています。'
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
