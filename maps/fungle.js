// 地形の概略と操作点の出典は research/fungle.md。公開座標を基準に、
// 模式図のラベルや操作点が重ならないように部屋の輪郭とピンを調整しています。
const geometry = {
  corridors: [
    // ドロップシップの斜路と、カフェテリア東口から焚き火へ向かう道
    { shape: 'path', d: 'M 422 190 H 481 L 478 278 L 497 344 H 430 L 441 281 Z' },
    { shape: 'path', d: 'M 362 271 H 416 Q 439 276 449 302 L 469 351 L 426 367 L 407 323 H 362 Z' },
    // カフェテリアから遊び場への、海側・小屋側・二棟の隙間の道
    { shape: 'path', d: 'M 231 271 H 156 Q 123 271 123 302 L 106 444 H 136 L 154 306 Q 154 301 163 301 H 231 Z' },
    { shape: 'path', d: 'M 228 323 H 193 L 162 369 V 440 H 189 V 376 L 212 350 H 228 Z' },
    { shape: 'path', d: 'M 278 375 H 312 L 310 416 L 280 479 H 251 L 282 412 Z' },
    // 海岸路とジャングルの道はキッチンの屋外側の入口の手前で合流する。桟橋へはキッチンを経由する
    { shape: 'path', d: 'M 199 563 H 260 L 275 603 L 264 690 H 231 L 238 624 L 208 628 Z' },
    { shape: 'path', d: 'M 147 675 H 174 Q 193 675 203 695 L 215 718 H 247 V 749 H 199 L 175 709 H 147 Z' },
    { shape: 'path', d: 'M 249 585 L 305 547 L 374 528 L 410 498 L 458 523 L 392 562 L 325 571 L 262 625 Z' },
    { shape: 'path', d: 'M 247 602 L 314 604 L 391 619 L 455 622 L 516 598 L 580 601 L 594 639 L 536 641 L 464 653 L 398 639 L 313 632 L 245 628 Z' },
    // 浜の東側。保管庫の先はジップラインの乗り場、宿舎の北はベントのくぼみ
    { shape: 'path', d: 'M 569 367 L 615 367 L 669 378 L 731 382 V 424 L 662 416 L 608 410 L 569 416 Z' },
    { shape: 'path', d: 'M 817 272 H 868 L 856 327 H 820 Z' },
    { shape: 'path', d: 'M 627 403 L 683 432 H 810 L 826 457 L 814 495 H 766 L 755 448 L 680 444 L 616 421 Z' },
    { shape: 'path', d: 'M 530 424 L 592 445 L 579 484 L 524 464 Z' },
    { shape: 'rect', x: 721, y: 509, width: 45, height: 33 },
    // ミーティングルーム南東口とビーチの南端からジャングルへ。研究室は北口から入る行き止まり
    { shape: 'path', d: 'M 650 534 H 698 L 724 601 L 681 617 L 650 575 Z' },
    { shape: 'path', d: 'M 502 548 L 535 542 L 569 575 L 616 607 L 580 642 L 524 598 Z' },
    { shape: 'path', d: 'M 569 641 H 612 L 621 706 H 578 Z' },
    // 温室は花壇で南北に分かれ、両側の屋外道から各区画へ入る
    { shape: 'path', d: 'M 736 656 L 801 646 L 811 714 L 866 724 L 861 759 L 807 757 L 804 813 L 861 813 L 863 846 L 808 853 L 751 825 L 729 757 Z' },
    { shape: 'path', d: 'M 1029 655 L 1089 649 L 1134 710 L 1136 813 L 1119 862 L 1033 887 L 1017 855 L 1089 832 L 1095 776 L 1086 754 L 1007 754 L 1007 720 L 1083 720 Z' },
    { shape: 'path', d: 'M 1165 594 L 1202 603 L 1255 626 V 671 L 1203 650 L 1163 648 Z' },
    // 崖の台地と、低地に降りる西・東のはしご
    { shape: 'path', d: 'M 987 418 L 1033 404 L 1062 438 L 1011 458 H 987 Z' },
    { shape: 'path', d: 'M 1030 446 L 1067 459 L 1038 491 L 982 523 L 961 582 L 928 571 L 944 509 L 1002 476 Z' },
    { shape: 'path', d: 'M 1195 414 L 1255 408 V 447 L 1204 457 Z' },
    { shape: 'path', d: 'M 1218 440 L 1250 450 L 1246 515 L 1212 578 L 1175 565 L 1210 507 Z' },
    // 台地から小棚を経由して通信室へ。鉱山は小棚からの枝
    { shape: 'path', d: 'M 1170 368 L 1184 305 L 1221 312 L 1213 381 Z' },
    { shape: 'polygon', points: '1107,272 1198,270 1240,282 1263,306 1214,322 1154,312 1107,307' },
    { shape: 'path', d: 'M 1240 286 L 1273 240 L 1348 212 L 1357 179 H 1392 L 1402 218 L 1385 238 L 1297 270 L 1260 314 Z' },
    { shape: 'rect', x: 1139, y: 128, width: 74, height: 35, rx: 12 }
  ],
  rooms: [
    // ビーチの主区画と、屋外操作点を含む海岸路・保管庫下のくぼみ
    { id: 'beach', name: 'ビーチ', enName: 'Beach', shape: 'path',
      d: [
        'M 398 347 L 408 322 H 381 V 274 H 416 L 426 277 L 435 282 L 443 291 L 449 302 L 461 326 L 482 318 L 498 281 L 635 266 L 658 304 L 629 333 L 567 342 L 627 345 L 665 381 L 641 425 L 550 435 L 532 476 L 547 510 L 544 556 L 506 575 L 464 606 L 429 578 L 423 538 L 397 486 L 382 414 Z',
        'M 155 377 L 180 349 H 211 L 195 377 V 412 H 155 Z',
        'M 198 601 H 274 L 273 624 L 264 644 H 234 L 235 626 H 206 Z',
        'M 759 432 H 810 L 826 457 L 814 495 H 766 L 753 450 Z'
      ].join(' '),
      labelX: 522, labelY: 393 },
    { id: 'cafeteria', name: 'カフェテリア', enName: 'Cafeteria', shape: 'polygon',
      points: '232,233 357,233 378,254 378,356 358,386 239,386 219,366 219,256',
      labelX: 299, labelY: 295 },
    { id: 'communications', name: '通信室', enName: 'Communications', shape: 'polygon',
      points: '1215,71 1377,71 1402,94 1402,180 1384,198 1208,198 1192,176 1192,96',
      labelX: 1306, labelY: 127 },
    { id: 'dock', name: '桟橋', enName: 'Dock', shape: 'polygon',
      points: '38,645 159,645 159,708 39,708 24,693 24,661',
      labelX: 111, labelY: 667 },
    { id: 'dropship', name: 'ドロップシップ', enName: 'Dropship', shape: 'polygon',
      points: '385,57 489,44 524,72 533,164 493,209 416,219 378,188 362,97',
      labelX: 449, labelY: 105 },
    { id: 'greenhouse', name: '温室', enName: 'Greenhouse', shape: 'rect',
      x: 842, y: 711, width: 182, height: 150, rx: 12,
      labelX: 891, labelY: 785, subLabelY: 803 },
    // ジャングルの主区画と、温室の南を回り込む低地
    { id: 'jungle', name: 'ジャングル', enName: 'Jungle', shape: 'path',
      d: [
        'M 558 633 L 568 596 L 650 583 L 738 598 L 803 613 L 873 608 L 911 580 L 951 565 L 1069 575 L 1118 552 L 1188 560 L 1215 596 L 1196 645 L 1134 658 L 1065 688 L 1017 683 L 952 667 L 842 683 L 775 711 L 710 689 L 657 665 L 582 662 Z',
        'M 916 875 L 995 866 L 1042 876 L 1080 867 L 1119 837 L 1128 790 H 1171 L 1164 867 L 1134 908 L 1147 949 L 1090 971 L 1024 951 L 1014 914 L 929 910 L 910 894 Z'
      ].join(' '),
      labelX: 888, labelY: 620 },
    { id: 'kitchen', name: 'キッチン', enName: 'Kitchen', shape: 'polygon',
      points: '243,647 399,647 419,666 419,766 402,783 240,783 224,767 224,667',
      labelX: 321, labelY: 703 },
    { id: 'laboratory', name: '研究室', enName: 'Laboratory', shape: 'polygon',
      points: '529,685 666,685 688,705 688,797 669,819 527,819 507,800 507,708',
      labelX: 591, labelY: 775 },
    { id: 'lookout', name: '展望台', enName: 'Lookout', shape: 'polygon',
      points: '865,331 982,331 1005,357 1005,466 979,503 878,498 853,468 853,360',
      labelX: 923, labelY: 404 },
    { id: 'meeting-room', name: 'ミーティングルーム', enName: 'Meeting Room', shape: 'polygon',
      points: '573,447 711,447 739,475 739,530 719,552 579,552 553,531 553,476',
      labelX: 646, labelY: 468, subLabelY: 482 },
    { id: 'mining-pit', name: '鉱山', enName: 'Mining Pit', shape: 'polygon',
      points: '978,188 1100,188 1121,206 1130,279 1117,305 983,305 963,284 963,207',
      labelX: 1040, labelY: 263 },
    { id: 'reactor', name: '原子炉', enName: 'Reactor', shape: 'polygon',
      points: '1255,613 1408,613 1440,637 1440,729 1410,755 1266,755 1231,727 1231,643',
      labelX: 1378, labelY: 675 },
    { id: 'splash-zone', name: 'スプラッシュゾーン', enName: 'Splash Zone', shape: 'polygon',
      points: '106,448 141,416 247,415 292,453 296,580 280,600 210,600 191,587 116,581 94,550 87,490',
      labelX: 190, labelY: 438 },
    { id: 'storage', name: '保管庫', enName: 'Storage', shape: 'polygon',
      points: '710,308 823,308 839,326 839,415 823,430 702,430 686,408 686,329',
      labelX: 782, labelY: 365 },
    { id: 'the-cliffs', name: '崖', enName: 'The Cliffs', shape: 'polygon',
      points: '1043,377 1082,353 1183,348 1223,372 1240,406 1238,449 1196,472 1093,475 1043,463 1019,428',
      labelX: 1130, labelY: 429 },
    { id: 'the-dorm', name: '宿舎', enName: 'The Dorm', shape: 'rect',
      x: 751, y: 505, width: 119, height: 96, rx: 11,
      labelX: 810, labelY: 557 },
    { id: 'upper-engine', name: '上部エンジン', enName: 'Upper Engine', shape: 'polygon',
      points: '1262,345 1398,344 1437,371 1430,445 1393,484 1277,482 1245,450 1245,366',
      labelX: 1340, labelY: 406 }
  ],
  decor: [
    // 海岸と低地。装飾は操作点から離す
    { shape: 'path', d: 'M 39 343 Q 68 330 96 344 M 46 361 Q 72 350 100 362 M 27 539 Q 48 527 70 538 M 34 556 Q 56 545 76 557 M 57 741 Q 82 730 108 742', fill: 'none', stroke: '#72b0ab', 'stroke-width': 3, opacity: 0.42, 'stroke-linecap': 'round' },
    { shape: 'path', d: 'M 172 222 Q 227 194 309 204 M 87 607 Q 136 624 181 612 M 118 765 Q 160 768 195 798', fill: 'none', stroke: '#c4a57a', 'stroke-width': 5, opacity: 0.38, 'stroke-linecap': 'round' },
    { shape: 'path', d: 'M 307 832 Q 346 775 385 832 Z M 467 901 Q 498 846 529 901 Z M 696 903 Q 737 843 778 903 Z M 1195 823 Q 1230 756 1265 823 Z M 1285 905 Q 1323 845 1361 905 Z', fill: '#78506f', opacity: 0.44 },
    { shape: 'path', d: 'M 346 832 V 855 M 498 901 V 924 M 737 903 V 929 M 1230 823 V 855 M 1323 905 V 928', fill: 'none', stroke: '#c49c85', 'stroke-width': 7, opacity: 0.36, 'stroke-linecap': 'round' },
    { shape: 'path', d: 'M 976 94 L 1008 65 H 1086 L 1116 89 M 1080 124 L 1104 103 H 1146 M 1334 298 L 1390 281 L 1455 292 M 1448 433 L 1462 412 V 363', fill: 'none', stroke: '#b18870', 'stroke-width': 6, opacity: 0.49, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
    { roomId: 'beach', shape: 'circle', cx: 453, cy: 457, r: 24, fill: '#765445', stroke: '#a47b54', 'stroke-width': 2 },
    { roomId: 'meeting-room', shape: 'circle', cx: 645, cy: 504, r: 23, class: 'room-prop' },
    { roomId: 'splash-zone', shape: 'path', d: 'M 248 549 H 204 L 199 557 V 586 L 207 593 H 277 L 287 582 V 551 H 274', fill: 'none', stroke: '#718198', 'stroke-width': 3 },
    { roomId: 'greenhouse', shape: 'rect', x: 850, y: 767, width: 166, height: 42, rx: 9, fill: '#355347', stroke: '#658c72', 'stroke-width': 2 },
    { roomId: 'dropship', shape: 'path', d: 'M 381 90 L 399 74 L 477 64 L 503 83 M 499 183 L 479 198 H 429', fill: 'none', stroke: '#718198', 'stroke-width': 3, opacity: 0.6 },
    { roomId: 'mining-pit', shape: 'path', d: 'M 977 246 L 991 238 M 1003 291 H 1070 L 1082 286', fill: 'none', stroke: '#8793a8', 'stroke-width': 3, opacity: 0.7 },
    // 鉱山にかかる部分でケーブル線を切り、下の道との交差を示す。
    { shape: 'path', d: 'M 850 286 L 961 234 M 1099 170 L 1158 143', fill: 'none', stroke: '#e7bb77', 'stroke-width': 3, 'stroke-dasharray': '7 5', 'stroke-linecap': 'round' },
    // せり上がるキノコ壁の入口
    { shape: 'path', d: 'M 236 650 H 272 M 580 685 H 614 M 689 392 V 421 M 1003 419 V 448 M 1124 274 V 303 M 1234 639 V 669', fill: 'none', stroke: '#cc9173', 'stroke-width': 5, 'stroke-dasharray': '3 5', 'stroke-linecap': 'round' },
    // 通信室の西口（ジップライン側）と南東口（はしご側）
    { shape: 'path', d: 'M 1192 128 V 163 M 1358 196 H 1384', fill: 'none', stroke: '#cc9173', 'stroke-width': 5, 'stroke-dasharray': '3 5', 'stroke-linecap': 'round' }
  ]
};

const roomsById = new Map(geometry.rooms.map(room => [room.id, room]));

function roomLabel(roomId) {
  const { name, enName } = roomsById.get(roomId);
  return `${name} (${enName})`;
}

const common = '共通タスク';
const short = 'ショートタスク';
const long = 'ロングタスク';

function task(roomId, data) {
  return { roomId, room: roomLabel(roomId), visual: false, ...data };
}

const collectStick = {
  name: '枝を拾う（マシュマロの前半）', enName: 'Collect Stick',
  type: common, glyph: '🪵', preview: 'generic',
  description: '砂山を開いて小枝を拾います。拾ったら、ビーチ中央の焚き火でマシュマロを炙ります。',
  tip: '候補のうち自分のタスクマップで印が付いた砂山へ向かいましょう。'
};

const collectShells = {
  name: '貝殻を集める', enName: 'Collect Shells',
  type: short, glyph: '🐚', preview: 'generic',
  description: '薄い色の砂をこすって、隠れている貝殻を掘り出します。貝殻が見えたら拾いましょう。',
  tip: '候補のうち指定された 1 か所だけで完了します。'
};

const fixWiring = {
  name: '配線修理', enName: 'Fix Wiring', type: short, glyph: '⚡', preview: 'wiring',
  description: '左と右の同じ色・図形の電線をドラッグで 4 本つなぎます。',
  tip: 'ファングルではドロップシップか通信室の指定された 1 盤で完了します。'
};

const crankGenerator = {
  name: '発電機のクランクを回す', enName: 'Crank Generator',
  type: short, glyph: '⚙', preview: 'generic',
  description: '赤いハンドルをつかみ、矢印に沿って回し続けてゲージを満たします。',
  tip: '手を止めるとゲージが減るため、一定の速さで円を描きましょう。'
};

const emptyGarbage = {
  name: 'ゴミ出し', enName: 'Empty Garbage', type: short, glyph: '🗑', preview: 'generic',
  description: 'ゴミ袋をつかみ、ゴミ箱から上へ引き抜きます。'
};

const recordTemperature = {
  name: '気温を記録する', enName: 'Record Temperature', type: short, glyph: '🌡', preview: 'temperature',
  description: '矢印で記録値（Log）を変え、測定値（Reading）に合わせます。'
};

const tasks = [
  // 岸辺の候補。屋外のピンは道や浜のくぼみにも置く
  task('beach', { ...collectStick, id: 'stick-cafeteria', x: 426, y: 293 }),
  task('beach', { ...collectStick, id: 'stick-splash-zone', x: 175, y: 385, room: 'ビーチ（スプラッシュゾーン北側）' }),
  task('beach', { ...collectStick, id: 'stick-south-beach', x: 227, y: 606, room: 'ビーチ（スプラッシュゾーン南側）' }),
  task('beach', { ...collectStick, id: 'stick-meeting-room', x: 465, y: 588 }),
  task('beach', {
    id: 'roast-marshmallow', name: 'マシュマロを炙る', enName: 'Roast Marshmallow',
    type: common, x: 453, y: 457, glyph: '🔥', preview: 'generic',
    description: '枝を拾った後、ビーチの焚き火でクルー形のマシュマロを枝に刺して炙ります。光ったらタップして取り上げると完了です。',
    tip: '光ってからも置いたままにすると焦げます。焦げたら、焚き火でマシュマロを選ぶところからやり直しましょう。'
  }),
  task('splash-zone', { ...collectShells, id: 'shells-splash-zone', x: 172, y: 561 }),
  task('beach', { ...collectShells, id: 'shells-meeting-room', x: 501, y: 551 }),
  task('beach', { ...collectShells, id: 'shells-dropship', x: 627, y: 286, room: 'ビーチ（ドロップシップ方面）' }),
  task('beach', { ...collectShells, id: 'shells-storage', x: 804, y: 447, room: 'ビーチ（保管庫の下）' }),

  // 船・浜の施設
  task('dropship', { ...fixWiring, id: 'dropship-wiring', x: 416, y: 150 }),
  task('dropship', {
    id: 'dropship-parts', name: '部品を交換する（ドロップシップ）', enName: 'Replace Parts',
    type: common, x: 482, y: 165, glyph: '🔧', preview: 'generic',
    description: '上部エンジンで部品を拾う組み合わせでは、交換先はドロップシップとされています。交換先のケースで古い部品を捨て、対応する新品を取り付けます。',
    tip: '回収後に表示されるタスクマーカーで交換先を確かめましょう。'
  }),
  task('cafeteria', {
    ...emptyGarbage, id: 'cafeteria-garbage', x: 248, y: 350,
    tip: '袋を取り出した時点で完了します。続けて別の場所へ運ぶ必要はありません。'
  }),
  task('cafeteria', {
    id: 'cafeteria-water-jug', name: 'ウォーターボトルを取り換える（後半）', enName: 'Replace Water Jug',
    type: long, x: 350, y: 255, glyph: '💧', preview: 'waterJug',
    description: '保管庫で最初の移し替えを終えたら、カフェテリア右上の給水容器で赤いボタンを長押しし、水を最後まで移します。',
    tip: '逆さになっている容器が空になるまで押し続けましょう。'
  }),
  task('splash-zone', {
    id: 'build-sandcastle', name: '砂の城を作る', enName: 'Build Sandcastle',
    type: short, x: 143, y: 491, glyph: '🏰', preview: 'generic',
    description: '波打ち際の砂山で、緑のバケツをつかんで上へ引き上げます。',
    tip: 'バケツが砂から離れるまでドラッグしましょう。'
  }),
  task('splash-zone', {
    id: 'lift-weights', name: '重りを持ち上げる', enName: 'Lift Weights',
    type: short, x: 207, y: 478, glyph: '🏋', preview: 'generic',
    description: '長押しでゲージを伸ばし、緑の帯に入ったところで離します。3 回成功すると完了です。',
    tip: '長押ししすぎると緑の帯を通り過ぎるので、毎回ゲージを見ましょう。'
  }),
  task('splash-zone', {
    id: 'throw-frisbee', name: 'フリスビーを投げる', enName: 'Throw Frisbee',
    type: short, x: 221, y: 524, glyph: '🥏', preview: 'generic',
    description: '砂に埋まったフリスビーを選んで浮かせ、太陽に向けてドラッグして投げます。',
    tip: '先にフリスビーを浮かせてから、太陽の方へ滑らせましょう。'
  }),
  task('splash-zone', {
    ...emptyGarbage, id: 'splash-zone-garbage', x: 221, y: 572,
    tip: '小屋のゴミ箱のそばにはベントがあります。出入口も見ながら作業しましょう。'
  }),
  task('dock', {
    id: 'catch-fish', name: '魚を捕る', enName: 'Catch Fish',
    type: long, x: 69, y: 683, glyph: '🎣', preview: 'generic',
    description: '魚が食いついた吹き出しが出たらすぐ引き上げます。3 匹釣ったらキッチンへ運んで焼きます。',
    tip: '魚影が近づいただけでは引き上げず、吹き出しが出るのを待ちましょう。'
  }),
  task('kitchen', { ...crankGenerator, id: 'kitchen-generator', x: 369, y: 670 }),
  task('kitchen', {
    id: 'prep-vegetables', name: '野菜を切る', enName: 'Prep Vegetables',
    type: long, x: 255, y: 737, glyph: '🔪', preview: 'generic',
    description: '温室で収穫した野菜をまな板に載せ、1 本ずつ切って下ごしらえします。',
    tip: '野菜によって必要な回数が異なります。切り終わったら次の野菜を載せましょう。'
  }),
  task('kitchen', {
    id: 'cook-fish', name: '魚を焼く', enName: 'Cook Fish',
    type: long, x: 381, y: 747, glyph: '🐟', preview: 'generic',
    description: '桟橋で釣った 3 匹をグリルに並べます。片面が焼けたら裏返し、両面を焼いた魚を取り上げます。',
    tip: '片面の待ち時間は約 10 秒です。その間に近くの別タスクを進めても構いません。'
  }),
  task('storage', {
    id: 'storage-watering-can', name: 'じょうろを取る', enName: 'Water Plants (Collect Watering Can)',
    type: long, x: 724, y: 337, glyph: '🚿', preview: 'waterPlants',
    description: '保管庫の棚にある青いじょうろを選びます。拾ったら温室の植物に水をやります。',
    tip: 'じょうろが置かれる棚の位置は毎回同じとは限りません。棚を端から見ていきましょう。'
  }),
  task('storage', {
    id: 'storage-water-jug', name: 'ウォーターボトルを取り換える（前半）', enName: 'Replace Water Jug',
    type: long, x: 786, y: 331, glyph: '💧', preview: 'waterJug',
    description: '赤いボタンを長押しして、水を逆さの容器から立っている容器へ移します。次はカフェテリアです。',
    tip: '移し替えが済んだら、ビーチを通ってカフェテリアの給水容器へ向かいましょう。'
  }),
  task('storage', {
    id: 'storage-fuel', name: '燃料を移す', enName: 'Extract Fuel (Transfer Fuel)',
    type: long, x: 810, y: 401, glyph: '⛽', preview: 'fuel',
    description: '上部エンジンで燃料を回収した後、保管庫の燃料パネルでボタンを長押しして移し替えます。',
    tip: '通信室の近くにいるなら、ジップラインで保管庫へ移動できます。'
  }),
  task('the-dorm', {
    id: 'play-video-game', name: 'ビデオゲームをプレイする', enName: 'Play Video Game',
    type: short, x: 794, y: 524, glyph: '🎮', preview: 'asteroids',
    description: 'ゲーム機の画面に現れる小惑星を 20 個撃ち落とします。',
    tip: '小惑星が重なる前に、狙いやすいものから撃ちましょう。'
  }),

  // ジャングルの採取ピンは候補全体を案内する代表点
  task('jungle', {
    id: 'collect-samples', name: 'サンプルを集める', enName: 'Collect Samples',
    type: common, x: 751, y: 629, glyph: '🍄', preview: 'generic',
    description: '指定されたジャングルの採取地点でキノコ 2 個と結晶 1 個を拾い、研究室へ運びます。',
    tip: 'このピンは採取エリアの目安です。実際に拾う地点はゲーム内のタスクマップで確かめましょう。'
  }),
  task('jungle', {
    id: 'collect-critter-egg', name: '生き物を助ける（卵を拾う）', enName: 'Help Critter (Collect Egg)',
    type: long, x: 806, y: 655, glyph: '🥚', preview: 'generic',
    description: '指定された落ち葉をどけ、隠れている卵を拾います。卵は研究室の飼育箱に入れます。',
    tip: 'このピンは探索範囲の目安です。ゲーム内のマーカーで指定された落ち葉を探しましょう。'
  }),
  task('jungle', {
    id: 'jungle-hoist-supplies', name: '物資を巻き上げる（下段）', enName: 'Hoist Supplies',
    type: long, x: 1178, y: 592, glyph: '📦', preview: 'generic',
    description: 'はしご脇のロープを繰り返し引いて、荷箱を上まで持ち上げます。次は崖側の操作点です。',
    tip: '持ち上げ終えたら、はしごで登って次のロープのマーカーを探しましょう。'
  }),
  task('jungle', {
    id: 'monitor-mushroom', name: 'キノコを監視する', enName: 'Monitor Mushroom',
    type: short, x: 1047, y: 911, glyph: '🍄', preview: 'divert',
    description: '計器にある 4 つのスライダーを、それぞれ白い基準線まで動かします。',
    tip: 'ジャングル南東へ続く道をたどり、ベントの近くにある計器を探しましょう。'
  }),
  task('laboratory', {
    id: 'sort-samples', name: 'サンプルを仕分ける', enName: 'Sort Samples',
    type: common, x: 545, y: 718, glyph: '🧪', preview: 'sortSamples',
    description: 'ジャングルで拾ったキノコと結晶を、研究室で対応する瓶にドラッグして仕分けます。',
    tip: '瓶に描かれたキノコと結晶の目印を見てから入れましょう。'
  }),
  task('laboratory', {
    id: 'assemble-artifact', name: '遺物を組み合わせる', enName: 'Assemble Artifact',
    type: short, x: 533, y: 764, glyph: '🧩', preview: 'artifact',
    description: '破片 5 個を、形が合うよう下から積み上げて遺物を組み立てます。',
    tip: '一番下の破片を先に置くと、残りの向きや順番を決めやすくなります。'
  }),
  task('laboratory', {
    ...recordTemperature, id: 'laboratory-temperature', x: 636, y: 715,
    tip: '研究室では記録値を下げて合わせます。押す前に 2 つの数字を見比べましょう。'
  }),
  task('laboratory', {
    id: 'hatch-critter', name: '生き物を助ける（ふ化と世話）', enName: 'Help Critter (Hatch and Feed)',
    type: long, x: 586, y: 734, glyph: '🐣', preview: 'generic',
    description: 'ジャングルで拾った卵を飼育箱に置きます。ふ化したら餌と水を与えましょう。',
    tip: 'ふ化までは約 30 秒。卵を置いたら研究室周辺の別タスクを先に進められます。'
  }),
  task('greenhouse', {
    id: 'collect-vegetables', name: '野菜を収穫する', enName: 'Collect Vegetables',
    type: long, x: 922, y: 740, glyph: '🥕', preview: 'generic',
    description: '温室北側の株で野菜を長押しして 3 本引き抜きます。その後、キッチンのまな板で切ります。',
    tip: '温室の南側にいるときは、屋外の道を回って北側の入口へ向かいましょう。'
  }),
  task('greenhouse', {
    ...recordTemperature, id: 'greenhouse-temperature', x: 938, y: 833,
    tip: '温室では記録値を上げて合わせます。計器は温室の南側です。'
  }),
  task('greenhouse', {
    id: 'water-plants', name: '植物に水をやる', enName: 'Water Plants',
    type: long, x: 949, y: 785, glyph: '🌱', preview: 'waterPlants',
    description: '保管庫からじょうろを持ってきたら、温室で植物を 4 株選んで水をやります。',
    tip: 'ピンは温室内の目安です。ゲーム内の案内をたどり、水をやっていない株を探しましょう。'
  }),

  // 東の崖と原子炉
  task('lookout', {
    id: 'enter-id-code', name: 'IDコードの入力', enName: 'Enter ID Code',
    type: common, x: 925, y: 360, glyph: '🔢', preview: 'keypad',
    description: '財布から身分証を引き出し、カードに印字された数字をキー入力してチェックを押します。',
    tip: '通信妨害を直す端末とは別です。読みにくいときは、カードを最後まで引き出しましょう。'
  }),
  task('the-cliffs', {
    id: 'cliffs-hoist-supplies', name: '物資を巻き上げる（上段）', enName: 'Hoist Supplies',
    type: long, x: 1155, y: 374, glyph: '📦', preview: 'generic',
    description: 'ジャングル側で荷を持ち上げたら、崖の上部エンジン付近でもう一度ロープを引きます。',
    tip: '下段で作業した後は、次のロープの位置をタスクマップで確認しましょう。'
  }),
  task('mining-pit', {
    id: 'mine-ores', name: '鉱石を採掘する', enName: 'Mine Ores',
    type: long, x: 1002, y: 221, glyph: '⛏', preview: 'generic',
    description: '長押しでツルハシのゲージを伸ばし、緑に入ったところで離して岩を割ります。',
    tip: '必要な鉱石がそろえば完了です。残った岩をすべて割る必要はありません。'
  }),
  task('mining-pit', {
    id: 'polish-gem', name: '宝石を磨く', enName: 'Polish Gem',
    type: long, x: 1087, y: 229, glyph: '💎', preview: 'generic',
    description: '宝石の曇った部分を押さえてこすり、汚れを落とします。',
    tip: 'きれいになった面より、曇りが残っている角や端を重点的に磨きましょう。'
  }),
  task('upper-engine', {
    id: 'extract-fuel', name: '燃料を抽出する', enName: 'Extract Fuel',
    type: long, x: 1382, y: 368, glyph: '⛽', preview: 'fuel',
    description: '廃エンジンの抽出機でボタンを長押しし、携行缶を満タンにします。燃料は保管庫に運びます。',
    tip: 'ゲージが満ちてから出発し、保管庫でもう一度ボタン操作を行いましょう。'
  }),
  task('upper-engine', {
    id: 'upper-engine-parts', name: '部品を集める（上部エンジン）', enName: 'Collect Parts',
    type: common, x: 1307, y: 453, glyph: '🔩', preview: 'generic',
    description: '上部エンジンで回収する組み合わせでは、工具箱の部品を集めます。回収後の交換先はドロップシップとされています。',
    tip: '回収が済んだら、自分のタスクマップに示された交換先へ移動しましょう。'
  }),
  task('reactor', {
    ...recordTemperature, id: 'reactor-temperature', x: 1326, y: 682,
    tip: '原子炉では記録値を上げて合わせます。手形スキャナーとは別の端末です。'
  }),
  task('reactor', {
    id: 'reactor-parts', name: '部品を集める（原子炉）', enName: 'Collect Parts',
    type: common, x: 1351, y: 731, glyph: '🔩', preview: 'generic',
    description: '原子炉の下側にある青い工具箱を開け、部品を拾います。次に通信室で交換します。',
    tip: '工具箱を開けるだけで終わらないので、中の部品をすべて選びましょう。'
  }),
  task('communications', { ...fixWiring, id: 'communications-wiring', x: 1218, y: 106 }),
  task('communications', { ...crankGenerator, id: 'communications-generator', x: 1264, y: 99 }),
  task('communications', {
    id: 'communications-parts', name: '部品を交換する（通信室）', enName: 'Replace Parts',
    type: common, x: 1307, y: 92, glyph: '🔧', preview: 'generic',
    description: '原子炉で集めた部品を通信室の中央パネルに持ってきます。古い部品を右上のゴミ箱へドラッグし、同じ形の新品を取り付けます。',
    tip: '古い部品を外した場所を見ながら、新しい部品の向きと形を合わせましょう。'
  }),
  task('communications', {
    id: 'fix-antenna', name: 'アンテナを修理する', enName: 'Fix Antenna',
    type: short, x: 1361, y: 101, glyph: '📡', preview: 'align',
    description: '長押しでハンマーの強さを調整して放し、傾いたアンテナを中央に戻します。',
    tip: '中央に近付いたら、弱い打撃で少しずつ調整しましょう。'
  }),
  task('communications', {
    id: 'find-signal', name: '電波を探す', enName: 'Find Signal',
    type: short, x: 1239, y: 173, glyph: '📻', preview: 'sabComms',
    description: 'ダイヤルをゆっくり回し、左と右の波形を一致させます。',
    tip: '波形が近付いたら少しずつ動かしましょう。通信妨害の復旧には別のキー入力盤を使います。'
  })
];

const emergencyMeeting = 'ミーティングルーム中央の卓にある法螺貝で緊急会議を開けます。通信妨害や原子炉メルトダウン中は使えません。'
  + 'ドア閉鎖やキノコカオスだけなら、通常の使用条件を満たせば使えます。'
  + '死体の通報でも会議を開けます。通報で会議が始まると原子炉メルトダウンは解除されます。通信妨害は会議後も続きます。';

const reactorMeltdown = {
  roomId: 'reactor', room: roomLabel('reactor'), enName: 'Reactor Meltdown',
  category: '致命的サボタージュ（60秒）', critical: true, isDoor: false, timer: 60,
  glyph: '☢', preview: 'critical', previewLabel: 'REACTOR', previewHint: '2 台を同時に長押し',
  effect: '解除までの制限時間は 60 秒です。時間切れでインポスターが勝利します。妨害中は法螺貝を使えません。死体の通報で会議が始まると解除されます。',
  howToFix: '原子炉内にある 2 台の手形スキャナーを、2 人が別々に操作します。手形を同時に長押しすると解除されます。ピンの位置は室内での目安です。'
};

const communicationsSabotage = {
  enName: 'Comms Sabotaged', category: '情報妨害', critical: false, isDoor: false,
  glyph: '📡', preview: 'keypad',
  effect: 'タスク一覧、タスクへの案内矢印、タスクマップのマーカーが消え、全体のタスクの進み具合がゲージに表示されなくなります。エンジニアはベントを使えず、守護天使の保護と研究室のバイタルも使えなくなります。展望台の双眼鏡は使えます。法螺貝は使えず、死体の通報で会議を開いても通信妨害は続きます。'
};

function doorSabotage(roomId, x, y, effect, tip) {
  return {
    id: `door-${roomId}`, roomId, room: roomLabel(roomId),
    name: `ドア閉鎖（${roomsById.get(roomId).name}）`, enName: 'Door Sabotage',
    category: '移動妨害', critical: false, isDoor: true, x, y, glyph: '🚪', preview: 'mushroomDoor',
    effect,
    howToFix: '閉じた入口で、生えてくる小さなキノコを 6 個たたきます。キノコの壁が下がり、通れるようになります。',
    tip
  };
}

const sabotages = [
  { ...reactorMeltdown, id: 'sab-reactor-first', name: '原子炉メルトダウン（スキャナー①）',
    x: 1383, y: 643, tip: 'ビーチ側に人が集まっているときに発動すると、クルーを遠い原子炉へ向かわせられます。' },
  { ...reactorMeltdown, id: 'sab-reactor-second', name: '原子炉メルトダウン（スキャナー②）',
    x: 1409, y: 717, tip: '先に到着したら片方を押し続け、もう 1 人が空いているスキャナーに着くのを待ちましょう。' },
  { ...communicationsSabotage, id: 'sab-comms-communications', roomId: 'communications', room: roomLabel('communications'),
    name: '通信妨害（通信室）', x: 1370, y: 155,
    howToFix: '通信室のキー入力盤に表示された番号を入れて承認します。展望台側でも、バーが切れる前に番号を入れてもらいましょう。',
    tip: '保管庫側にいるときは、ジップラインで通信室側へ向かえます。展望台側は別の人と分担しましょう。' },
  { ...communicationsSabotage, id: 'sab-comms-lookout', roomId: 'lookout', room: roomLabel('lookout'),
    name: '通信妨害（展望台の復旧端末）', x: 971, y: 363,
    howToFix: '展望台にある通信妨害の復旧端末で、表示中の番号を入れて承認します。同じ猶予内に通信室側の承認も必要です。ピンは展望台内の目安です。',
    tip: 'タスクの「IDコードの入力」とは別の端末です。2 つの復旧端末を分担しましょう。' },
  {
    id: 'sab-mushroom-mixup', roomId: 'jungle', room: 'ジャングル（温室の南）',
    name: 'キノコカオス', enName: 'Mushroom Mixup', category: '視界妨害',
    critical: false, isDoor: false, x: 935, y: 888, glyph: '🍄', preview: 'mushroomMixup',
    effect: '紫の煙が出て、生存者の色と外見が短い間ランダムに変化します。クルーからは他のプレイヤーの名前も見えなくなります。',
    howToFix: '時間がたつと自動で解除され、外見と名前が元に戻ります。',
    tip: 'インポスターは目撃されたときの外見を隠すために使えます。クルーは煙が引くまで近くの相手との距離を取りましょう。'
  },
  doorSabotage('kitchen', 253, 666, 'キッチンの屋外側の入口をキノコの壁で塞ぎます。ビーチとジャングルからの道は、その入口の手前で合流します。', 'キッチンに向かうクルーを足止めできます。桟橋への道はキッチンを通ります。'),
  doorSabotage('laboratory', 598, 691, '研究室北口をキノコの壁で塞ぎ、ジャングル側からの出入りを止めます。', 'バイタルを確認したいクルーや、採取物を運んでいるクルーを遅らせられます。'),
  doorSabotage('lookout', 989, 435, '展望台の出入口をキノコの壁で塞ぎます。', '双眼鏡や通信妨害の復旧用入力盤へ向かうクルーを足止めできます。'),
  doorSabotage('mining-pit', 1108, 284, '鉱山の入口をキノコの壁で塞ぎます。', '鉱山の出入りを遅らせたいときに使いましょう。'),
  doorSabotage('reactor', 1248, 653, 'ジャングル側の原子炉入口をキノコの壁で塞ぎます。', '扉を先に閉めてから原子炉メルトダウンを起こすと、手形スキャナーへの到着を遅らせられます。メルトダウン開始後は新たに扉を閉められません。'),
  doorSabotage('storage', 711, 401, 'ビーチ側から保管庫へ入る出入口にキノコの壁がせり上がります。', '保管庫の仕事や、ジップラインへ向かうクルーを遅らせられます。'),
  doorSabotage('communications', 1201, 139, '通信室の西口（ジップライン側）と南東口（はしご側）の 2 枚が閉まります。通りたい入口で解除操作を行います。', 'ジップラインで着いたクルーや、崖の道から入力盤へ向かうクルーを足止めできます。')
];

const surveillance = [
  {
    id: 'lookout-binoculars', kind: 'binoculars', shape: 'circle',
    cx: 880, cy: 449, r: 15, preview: 'binoculars',
    title: '双眼鏡（展望台）', subtitle: 'Binoculars - Lookout', badge: '監視設備（共通）',
    description: '崖の上からビーチとジャングルを見渡せます。方向ボタンや移動キーで見る場所を動かします。',
    details: [
      '通信妨害中も使えます。高い崖の上など、展望台と同じ高さには視点が届きにくい場所があります。',
      'ビーチやジャングル入口など、通行が多い場所をしばらく追うと移動先が分かりやすくなります。'
    ]
  },
  {
    id: 'laboratory-vitals', kind: 'vitals', shape: 'circle',
    cx: 652, cy: 796, r: 15, preview: 'vitals',
    title: 'バイタル（研究室）', subtitle: 'Vitals - Laboratory', badge: '監視設備（共通）',
    description: 'クルーとインポスターを含め、各プレイヤーの生存・死亡・切断を確認できます。通信妨害中は使用できません。',
    details: [
      '前に見たときの表示と比べると、表示が変わった時間帯を絞れます。',
      '死者の居場所は表示されません。会議では目撃情報と組み合わせましょう。'
    ]
  }
];

const zipline = {
  kind: 'zipline', shape: 'circle', r: 15, preview: 'zipline', badge: 'ジップライン',
  description: 'ケーブルに乗り、ビーチ側の保管庫と崖上の通信室を直接行き来できます。',
  details: ['両端から使えます。降りた直後は同じ乗り場をすぐ使い直せないため、着地先の道も確認しましょう。']
};

function ladder(id, cx, cy, title, description, detail) {
  return {
    id, cx, cy, title, description, kind: 'ladder', shape: 'circle', r: 15,
    preview: 'ladder', subtitle: 'Ladder - The Cliffs', badge: 'はしご', details: [detail]
  };
}

const features = [
  {
    id: 'beach-spawn', kind: 'spawn', shape: 'circle', cx: 506, cy: 445, r: 15,
    glyph: '🔥', title: '開始地点（焚き火）', subtitle: 'Match Spawn - Beach', badge: '出現地点',
    description: '試合が始まると、全員がビーチ中央の焚き火の周りに出現します。',
    details: ['会議後はミーティングルームの卓の周りに集合します。開始地点を選ぶ操作はありません。']
  },
  {
    id: 'meeting-button', kind: 'button', shape: 'circle', cx: 645, cy: 504, r: 16,
    glyph: '🐚', title: '緊急会議の法螺貝', subtitle: 'Emergency Shell - Meeting Room', badge: '緊急会議',
    description: emergencyMeeting,
    details: ['会議を開ける残り回数とクールダウンはロビー設定によります。']
  },
  {
    id: 'meeting-spawn', kind: 'spawn', shape: 'circle', cx: 700, cy: 518, r: 15,
    title: '会議後の出現地点', subtitle: 'Meeting Spawn - Meeting Room', badge: '出現地点',
    description: '会議が終わると、生存者はミーティングルームの卓の周りから再開します。',
    details: ['卓の北西側はビーチ、東側は宿舎、南東側はジャングルにつながります。']
  },
  {
    ...zipline, id: 'storage-zipline', cx: 850, cy: 286,
    title: 'ジップライン（保管庫側）', subtitle: 'Zipline - Storage'
  },
  {
    ...zipline, id: 'communications-zipline', cx: 1158, cy: 143,
    title: 'ジップライン（通信室側）', subtitle: 'Zipline - Communications'
  },
  ladder('ladder-jungle-west', 977, 522, 'はしご（ジャングル西側）',
    'ジャングル北側と、展望台に近い崖の台地を行き来できます。',
    '展望台の双眼鏡や通信妨害の入力盤へ向かうときに使えます。'),
  ladder('ladder-jungle-east', 1221, 528, 'はしご（ジャングル東側）',
    '原子炉に近いジャングル側と、上部エンジンの近くにある台地を行き来できます。',
    'ジャングル側には物資巻き上げの操作点があります。'),
  ladder('ladder-cliff-shelf', 1199, 335, 'はしご（台地と小棚）',
    '崖の広い台地と、その一段上の小棚をつなぎます。',
    '小棚から通信室に向かうには、さらに通信室側のはしごを使います。'),
  ladder('ladder-communications', 1292, 256, 'はしご（通信室側）',
    '崖の小棚と、通信室南東口の外へ出る高い段を行き来できます。',
    'ミーティングルーム方面に戻るなら、通信室西側から保管庫へのジップラインも使えます。'),
  {
    id: 'cliff-visibility', kind: 'other', shape: 'circle', cx: 1103, cy: 386, r: 15,
    preview: 'generic', glyph: '⛰', title: '崖の高低差', subtitle: 'Elevation - The Cliffs', badge: 'マップの仕掛け',
    description: '崖の上からは低地を見下ろせます。高さが違う相手と視界に入る範囲が変わります。',
    details: ['台地へはジャングル北側のはしごから上がれます。']
  },
  {
    id: 'jungle-spore-mushrooms', kind: 'other', shape: 'circle', cx: 1114, cy: 778, r: 15,
    preview: 'generic', glyph: '🍄', title: '胞子を出すキノコ', subtitle: 'Spore Mushrooms - Jungle', badge: 'マップの仕掛け',
    description: 'ジャングルの小さな緑のキノコを踏むと、その場に煙が出て、煙の中の他のプレイヤーが見えなくなります。',
    details: ['煙は時間がたつと消え、キノコは再生します。ピンはジャングルに点在する仕掛けの目安です。']
  },
  {
    id: 'mushroom-door', kind: 'door', shape: 'circle', cx: 1348, cy: 187, r: 13,
    preview: 'mushroomDoor', glyph: '🍄', title: 'キノコの扉', subtitle: 'Mushroom Door - Communications', badge: '扉の仕掛け',
    description: 'ドア閉鎖で塞がれた入口を調べ、画面に現れる小さなキノコを 6 個たたくと、壁が下がります。',
    details: [
      '各入口で手動で開けます。操作の途中で画面を閉じると、最初からやり直しになります。',
      '扉を閉められる区域は通信室、キッチン、研究室、展望台、鉱山、原子炉、保管庫です。'
    ]
  }
];

const vents = [
  { id: 'v-communications', room: '通信室の外', x: 1374, y: 213, connects: ['v-lookout', 'v-reactor'] },
  { id: 'v-kitchen', room: 'キッチン南側', x: 306, y: 758, connects: ['v-jungle-lab'] },
  { id: 'v-lookout', room: '展望台', x: 957, y: 482, connects: ['v-communications', 'v-reactor'] },
  { id: 'v-storage-dorm', room: '保管庫と宿舎の間の浜', x: 786, y: 478, connects: ['v-cafeteria-beach', 'v-laboratory'] },
  { id: 'v-laboratory', room: '研究室', x: 652, y: 752, connects: ['v-storage-dorm', 'v-splash-zone'] },
  { id: 'v-reactor', room: '原子炉', x: 1304, y: 724, connects: ['v-communications', 'v-lookout'] },
  { id: 'v-jungle-lab', room: 'ジャングル西側（研究室の近く）', x: 752, y: 778, connects: ['v-kitchen', 'v-jungle-monitor'] },
  { id: 'v-jungle-monitor', room: 'ジャングル南東（監視パネルの近く）', x: 1109, y: 932, connects: ['v-jungle-lab'] },
  { id: 'v-splash-zone', room: 'スプラッシュゾーンの小屋', x: 266, y: 568, connects: ['v-laboratory', 'v-cafeteria-beach'] },
  { id: 'v-cafeteria-beach', room: 'カフェテリア外の浜', x: 389, y: 289, connects: ['v-storage-dorm', 'v-splash-zone'] }
].map(vent => ({ ...vent, preview: 'generic', glyph: '🌱' }));

const ventNetworks = [
  { id: 'beach-loop', label: 'ビーチ・スプラッシュゾーン・研究室（環状）',
    ventIds: ['v-cafeteria-beach', 'v-storage-dorm', 'v-laboratory', 'v-splash-zone'] },
  { id: 'jungle-chain', label: 'キッチン・ジャングル（直列）',
    ventIds: ['v-kitchen', 'v-jungle-lab', 'v-jungle-monitor'] },
  { id: 'east-triangle', label: '通信室・展望台・原子炉（三角）',
    ventIds: ['v-communications', 'v-lookout', 'v-reactor'] }
];

export default {
  id: 'fungle',
  name: 'The Fungle',
  nameJa: 'ファングル',
  badge: 'THE FUNGLE',
  viewBox: { width: 1500, height: 1000 },
  theme: { inner: '#394a3d', outer: '#0c302f', stars: false, grid: false },
  ventStyle: 'plant',
  rules: {
    emergencyButton: emergencyMeeting,
    criticalSabotages: '原子炉メルトダウンを手動で解除するには、60 秒以内に原子炉内の 2 台の手形スキャナーを 2 人で同時に長押しします。',
    notes: [
      '最初はビーチの焚き火、会議後はミーティングルームの卓の周りに出現します。',
      '通信妨害は通信室と展望台で分担して復旧します。キノコカオスは時間経過で収まります。',
      '植物のベントは通常、インポスターとエンジニアが使えます。通信妨害中はエンジニアが使えなくなります。',
      'ファングルでは外から見て完了を証明できるビジュアルタスクは確認されていません。',
      '地形と一部の操作点は模式図です。採取場所などはゲーム内のタスクマップで確認してください。'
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
