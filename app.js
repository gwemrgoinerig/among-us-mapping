import { maps } from './maps/index.js';
import { startPreview, stopPreview } from './preview.js';
import { ventArt } from './vent-art.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

// State
let currentMode = 'crewmate'; // 'crewmate' | 'impostor'
let pinnedId = null;
let dialogTarget = null;
let detailFocusOrigin = null;
let currentMap;
let ventsById;
let ventComponents;

// DOM Elements
const tabCrew = document.getElementById('tab-crewmate');
const tabImp = document.getElementById('tab-impostor');
const topbar = document.querySelector('.topbar');
const mapPicker = document.getElementById('map-picker');
const mapBadge = document.getElementById('map-badge');
const mapScroll = document.getElementById('map-scroll');
const mapWrapper = document.getElementById('map-wrapper');
const guideMap = document.getElementById('guide-map');
const background = document.getElementById('map-background');
const backgroundGradient = document.getElementById('space-bg');
const backgroundStops = backgroundGradient.querySelectorAll('stop');
const grid = document.getElementById('map-grid');
const mapEmpty = document.getElementById('map-empty');
const starsLayer = document.getElementById('stars-layer');
const corridorsLayer = document.getElementById('corridors-layer');
const roomsLayer = document.getElementById('rooms-layer');
const propsLayer = document.getElementById('props-layer');
const ventLinksLayer = document.getElementById('vent-links-layer');
const hotspotsLayer = document.getElementById('hotspots-layer');
const iconsLayer = document.getElementById('icons-layer');
const legendEl = document.getElementById('map-legend');

const dialogEl = document.getElementById('detail-dialog');
const dialogBadges = document.getElementById('dialog-badges');
const dialogTitle = document.getElementById('dialog-title');
const dialogSubtitle = document.getElementById('dialog-subtitle');
const dialogPreview = document.getElementById('dialog-preview');
const previewCanvas = document.getElementById('preview-canvas');
const dialogBody = document.getElementById('dialog-body');
const dialogFooter = document.getElementById('dialog-footer');
const dialogCloseBtn = document.getElementById('dialog-close');

const rulesBtn = document.getElementById('btn-rules');
const rulesModal = document.getElementById('rules-modal');
const rulesCloseBtn = document.getElementById('rules-close');
const mapRulesSection = document.getElementById('map-rules-section');
const mapRulesTitle = document.getElementById('map-rules-title');
const mapRules = document.getElementById('map-rules');
const narrowMap = window.matchMedia('(max-width: 768px)');

function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, String(value));
  }
  return el;
}

function renderBackground({ theme }) {
  backgroundStops[0].setAttribute('stop-color', theme.inner);
  backgroundStops[1].setAttribute('stop-color', theme.outer);
  guideMap.style.backgroundColor = theme.outer;
  grid.style.display = theme.grid ? '' : 'none';
  fitBackground();
}

function fitBackground() {
  const { viewBox: { width, height }, theme } = currentMap;
  // Keep the original map's background frame and star positions.
  const extend = currentMap !== maps[0];
  let extraX = 0;
  let extraY = 0;
  if (extend) {
    const { clientWidth, clientHeight } = guideMap;
    const scale = Math.min(clientWidth / width, clientHeight / height);
    if (scale > 0) {
      // Convert the letterbox to map coordinates and cover fractional CSS pixels.
      extraX = Math.max(0, (clientWidth / scale - width) / 2) + 1 / scale;
      extraY = Math.max(0, (clientHeight / scale - height) / 2) + 1 / scale;
    }
  }

  backgroundGradient.setAttribute('gradientUnits', extend ? 'userSpaceOnUse' : 'objectBoundingBox');
  backgroundGradient.setAttribute('cx', extend ? '.5' : '50%');
  backgroundGradient.setAttribute('cy', extend ? '.5' : '50%');
  backgroundGradient.setAttribute('r', extend ? '.7' : '70%');
  backgroundGradient.setAttribute('gradientTransform', extend ? `scale(${width} ${height})` : 'scale(1)');
  for (const rect of [background, grid]) {
    rect.setAttribute('x', -extraX);
    rect.setAttribute('y', -extraY);
    rect.setAttribute('width', width + 2 * extraX);
    rect.setAttribute('height', height + 2 * extraY);
  }
  starsLayer.replaceChildren();
  if (!theme.stars) return;

  // Use the same star positions as the original at 1200 × 720.
  const extraColumns = Math.ceil(extraX / width);
  const extraRows = Math.ceil(extraY / height);
  for (let row = -extraRows; row <= extraRows; row++) {
    for (let column = -extraColumns; column <= extraColumns; column++) {
      for (let i = 0; i < 85; i++) {
        const x = column * width + (((i * 197 + 43) % 1180) + 10) * (width / 1200);
        const y = row * height + (((i * 313 + 71) % 700) + 10) * (height / 720);
        const r = (i % 3 === 0) ? 1.6 : 0.9;
        if (x + r < -extraX || x - r > width + extraX || y + r < -extraY || y - r > height + extraY) continue;
        starsLayer.appendChild(createSvgEl('circle', {
          cx: x,
          cy: y,
          r,
          fill: i % 5 === 0 ? '#93c5fd' : '#e2e8f0'
        }));
      }
    }
  }
}

function renderGeometry({ corridors, rooms, decor }) {
  corridorsLayer.replaceChildren(...corridors.map(({ shape, ...attrs }) =>
    createSvgEl(shape, { class: 'corridor', ...attrs })
  ));
  roomsLayer.replaceChildren();

  function appendDecor(roomId) {
    for (const { shape, roomId: decorRoomId, ...attrs } of decor) {
      if (decorRoomId === roomId) {
        roomsLayer.appendChild(createSvgEl(shape, { ...attrs, 'pointer-events': 'none' }));
      }
    }
  }

  for (const { id, name, enName, shape, labelX, labelY, subLabelY = labelY + 18, ...attrs } of rooms) {
    roomsLayer.appendChild(createSvgEl(shape, { class: 'room', ...attrs, 'data-room': id }));
    appendDecor(id);
    const label = createSvgEl('text', { x: labelX, y: labelY, class: 'room-label' });
    label.textContent = name;
    const subLabel = createSvgEl('text', { x: labelX, y: subLabelY, class: 'room-sublabel' });
    subLabel.textContent = enName;
    roomsLayer.append(label, subLabel);
  }
  appendDecor();
}

const propPaths = {
  vitals: 'M-9 -6H9V6H-9Z M-7 0H-4L-2 3L1 -4L3 0H7',
  doorlog: 'M-6 -8H6V8H-6Z M-3 -4H3 M-3 0H3 M-3 4H3',
  binoculars: 'M-9 2A4 4 0 1 0 -1 2A4 4 0 1 0 -9 2 M1 2A4 4 0 1 0 9 2A4 4 0 1 0 1 2 M-8 0L-5 -6H-2L-1 2H1L2 -6H5L8 0',
  button: 'M-9 -5H9V5H-9Z M-4 0A4 3 0 1 0 4 0A4 3 0 1 0 -4 0',
  ladder: 'M-5 -8V8 M5 -8V8 M-5 -5H5 M-5 0H5 M-5 5H5',
  platform: 'M-9 4H9 M-9 -4H9 M-4 -1H4V4H-4Z',
  zipline: 'M-9 -6L9 1 M0 -2V6 M-3 6H3',
  decon: 'M-9 -6H9V6H-9Z M-5 -5V5 M5 -5V5 M-2 -2L2 2 M-2 2L2 -2',
  spawn: 'M0 -8L8 0L0 8L-8 0Z M-3 0H3 M0 -3V3',
  door: 'M-7 8V-8H7V8Z M0 -8V8 M-3 0H-2 M2 0H3',
  other: 'M0 -7A7 7 0 1 0 0 7A7 7 0 1 0 0 -7 M0 -3V1 M0 4V4.2'
};

// Surveillance, feature and vent props.
function renderProps() {
  propsLayer.innerHTML = '';

  for (const item of [...currentMap.surveillance, ...currentMap.features]) {
    const kind = item.propType ?? item.kind;
    const propX = item.propX ?? (item.shape === 'rect' ? item.x + item.width / 2 : item.cx);
    const propY = item.propY ?? (item.shape === 'rect' ? item.y + item.height / 2 : item.cy);
    if (kind === 'monitor') {
      const g = createSvgEl('g', { 'pointer-events': 'none', opacity: '0.85' });
      g.appendChild(createSvgEl('rect', {
        x: propX - 18,
        y: propY - 12,
        width: 36,
        height: 24,
        rx: 3,
        fill: '#0f172a',
        stroke: '#64748b',
        'stroke-width': 1.5
      }));
      g.appendChild(createSvgEl('rect', {
        x: propX - 14,
        y: propY - 8,
        width: 12,
        height: 7,
        fill: '#38bdf8',
        opacity: '0.5'
      }));
      g.appendChild(createSvgEl('rect', {
        x: propX + 2,
        y: propY - 8,
        width: 12,
        height: 7,
        fill: '#38bdf8',
        opacity: '0.5'
      }));
      g.appendChild(createSvgEl('rect', {
        x: propX - 14,
        y: propY + 1,
        width: 12,
        height: 7,
        fill: '#38bdf8',
        opacity: '0.5'
      }));
      g.appendChild(createSvgEl('rect', {
        x: propX + 2,
        y: propY + 1,
        width: 12,
        height: 7,
        fill: '#38bdf8',
        opacity: '0.5'
      }));
      propsLayer.appendChild(g);
    } else if (kind === 'camera') {
      const g = createSvgEl('g', { 'pointer-events': 'none', opacity: '0.8' });
      g.appendChild(createSvgEl('rect', {
        x: propX - 8,
        y: propY - 5,
        width: 16,
        height: 10,
        rx: 2,
        fill: '#1e293b',
        stroke: '#94a3b8',
        'stroke-width': 1.2
      }));
      g.appendChild(createSvgEl('circle', {
        cx: propX + 4,
        cy: propY,
        r: 2.2,
        fill: '#ef4444'
      }));
      propsLayer.appendChild(g);
    } else if (kind === 'admin') {
      const g = createSvgEl('g', { 'pointer-events': 'none', opacity: '0.85' });
      g.appendChild(createSvgEl('rect', {
        x: propX - 24,
        y: propY - 12,
        width: 48,
        height: 24,
        rx: 4,
        fill: '#064e3b',
        stroke: '#34d399',
        'stroke-width': 1.5
      }));
      g.appendChild(createSvgEl('line', {
        x1: propX - 16,
        y1: propY,
        x2: propX + 16,
        y2: propY,
        stroke: '#6ee7b7',
        'stroke-width': 1.5,
        'stroke-dasharray': '4 3'
      }));
      propsLayer.appendChild(g);
    } else {
      propsLayer.appendChild(createSvgEl('path', {
        d: propPaths[kind],
        transform: `translate(${propX} ${propY})`,
        fill: 'none',
        stroke: kind === 'button' ? '#f87171' : '#cbd5e1',
        'stroke-width': 1.5,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'pointer-events': 'none',
        opacity: '0.85'
      }));
    }
  }

  const art = ventArt[currentMap.ventStyle];
  for (const vent of currentMap.vents) {
    if (art) {
      const g = createSvgEl('g', {
        transform: `translate(${vent.x} ${vent.y})`,
        'pointer-events': 'none'
      });
      g.append(...art.map(({ d, fill, stroke }) => createSvgEl('path', {
        d, fill, stroke, 'stroke-width': 1.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
      })));
      propsLayer.appendChild(g);
      continue;
    }

    const g = createSvgEl('g', { 'pointer-events': 'none', opacity: '0.65' });
    g.appendChild(createSvgEl('rect', {
      x: vent.x - 11,
      y: vent.y - 8,
      width: 22,
      height: 16,
      rx: 2,
      fill: '#1e293b',
      stroke: '#64748b',
      'stroke-width': 1.2
    }));
    for (let offset = -5; offset <= 5; offset += 5) {
      g.appendChild(createSvgEl('line', {
        x1: vent.x - 7,
        y1: vent.y + offset,
        x2: vent.x + 7,
        y2: vent.y + offset,
        stroke: '#94a3b8',
        'stroke-width': 1.2
      }));
    }
    propsLayer.appendChild(g);
  }
}

// Surveillance and feature hotspots in both modes, vents in Impostor mode.
function renderHotspots() {
  hotspotsLayer.innerHTML = '';

  for (const item of [...currentMap.surveillance, ...currentMap.features]) {
    const attrs = {
      class: 'hotspot-area',
      'data-id': item.id,
      tabindex: '0',
      role: 'button',
      'aria-label': item.title
    };
    let el;
    if (item.shape === 'rect') {
      el = createSvgEl('rect', {
        x: item.x,
        y: item.y,
        width: item.width,
        height: item.height,
        rx: 6,
        ...attrs
      });
    } else {
      el = createSvgEl('circle', {
        cx: item.cx,
        cy: item.cy,
        r: item.r,
        ...attrs
      });
    }

    attachInteractiveEvents(el, item.id, () => buildHotspotDialog(item, currentMap.features.includes(item)));
    hotspotsLayer.appendChild(el);
  }

  // Vent hotspots (Impostor mode only)
  if (currentMode === 'impostor') {
    for (const vent of currentMap.vents) {
      const el = createSvgEl('circle', {
        cx: vent.x,
        cy: vent.y,
        r: 20,
        class: 'hotspot-area vent-hotspot',
        'data-id': vent.id,
        tabindex: '0',
        role: 'button',
        'aria-label': `${vent.room}のベント`
      });

      attachInteractiveEvents(el, vent.id, () => buildVentDialog(vent));
      hotspotsLayer.appendChild(el);
    }
  }
}

// Traverse each connected component in data order, visiting each undirected edge once.
function buildVentComponents(vents) {
  const components = [];
  const visited = new Set();
  const edgesSeen = new Set();

  function visit(vent, component) {
    if (visited.has(vent.id)) return;
    visited.add(vent.id);
    component.ids.add(vent.id);
    for (const id of vent.connects) {
      const edgeKey = JSON.stringify([vent.id, id].sort());
      if (edgesSeen.has(edgeKey)) continue;
      const peer = ventsById.get(id);
      edgesSeen.add(edgeKey);
      component.edges.push([vent, peer]);
      visit(peer, component);
    }
  }

  for (const vent of vents) {
    if (visited.has(vent.id)) continue;
    const component = { ids: new Set(), edges: [] };
    visit(vent, component);
    components.push(component);
  }
  return components;
}

function renderAllVentLinks(activeVentId = null) {
  ventLinksLayer.innerHTML = '';
  if (currentMode !== 'impostor') return;

  const nearby = new Set(ventsById.get(activeVentId)?.connects);
  nearby.add(activeVentId);
  for (const { ids, edges } of ventComponents) {
    const isActive = ids.has(activeVentId);
    // Keep the original map's highlight for its fully connected groups.
    const originalHighlight = currentMap === maps[0] && nearby.size === ids.size;
    for (const [a, b] of edges) {
      const direct = a.id === activeVentId || b.id === activeVentId;
      const emphasis = isActive ? (direct || originalHighlight ? ' active' : ' related') : '';
      ventLinksLayer.appendChild(
        createSvgEl('line', {
          x1: a.x,
          y1: a.y,
          x2: b.x,
          y2: b.y,
          class: `vent-link-line${emphasis}`
        })
      );
    }

    if (isActive) {
      for (const id of ids) {
        const v = ventsById.get(id);
        ventLinksLayer.appendChild(
          createSvgEl('circle', {
            cx: v.x,
            cy: v.y,
            r: 16,
            class: nearby.has(id) ? 'vent-link-ring' : 'vent-link-ring related'
          })
        );
      }
    }
  }
}

function clearVentLinksIfUnpinned() {
  if (!ventsById.has(pinnedId)) {
    renderAllVentLinks();
  }
}

// 4. Render Visible Icons (Tasks or Sabotages)
function renderIcons() {
  iconsLayer.innerHTML = '';

  if (currentMode === 'crewmate') {
    for (const task of currentMap.tasks) {
      const classes = ['map-icon-group', 'task-icon'];
      if (task.visual) classes.push('visual-task');

      const g = createSvgEl('g', {
        class: classes.join(' '),
        'data-id': task.id,
        tabindex: '0',
        role: 'button',
        'aria-label': `${task.room} ${task.name}`
      });

      g.appendChild(createSvgEl('circle', {
        cx: task.x,
        cy: task.y,
        r: 14,
        class: 'icon-bg',
        filter: 'url(#glow-cyan)'
      }));

      const text = createSvgEl('text', {
        x: task.x,
        y: task.y + 0.5,
        class: 'icon-glyph'
      });
      text.textContent = task.glyph;
      g.appendChild(text);

      attachInteractiveEvents(g, task.id, () => buildTaskDialog(task));
      iconsLayer.appendChild(g);
    }
  } else {
    for (const sab of currentMap.sabotages) {
      const classes = ['map-icon-group', 'sabotage-icon'];
      if (sab.critical) classes.push('critical-sabotage');
      if (sab.isDoor) classes.push('door-sabotage');

      const g = createSvgEl('g', {
        class: classes.join(' '),
        'data-id': sab.id,
        tabindex: '0',
        role: 'button',
        'aria-label': `${sab.room} ${sab.name}`
      });

      g.appendChild(createSvgEl('circle', {
        cx: sab.x,
        cy: sab.y,
        r: sab.isDoor ? 12 : 15,
        class: 'icon-bg',
        filter: 'url(#glow-red)'
      }));

      const text = createSvgEl('text', {
        x: sab.x,
        y: sab.y + 0.5,
        class: 'icon-glyph'
      });
      text.textContent = sab.glyph;
      g.appendChild(text);

      attachInteractiveEvents(g, sab.id, () => buildSabotageDialog(sab));
      iconsLayer.appendChild(g);
    }
  }
}

// 5. Event Binding Helper (Hover + Click/Tap)
function attachInteractiveEvents(el, id, getDialogData) {
  const isVent = ventsById.has(id);
  el.addEventListener('mouseenter', () => {
    if (pinnedId || rulesModal.open) return;
    if (isVent) renderAllVentLinks(id);
    openDialog(getDialogData(), el, false);
  });

  el.addEventListener('mouseleave', () => {
    if (pinnedId) return;
    if (isVent) clearVentLinksIfUnpinned();
    closeDialog();
  });

  function togglePin(fromKeyboard) {
    if (pinnedId === id) {
      unpinAndClose();
      return;
    }
    clearSelectedHighlight();
    pinnedId = id;
    detailFocusOrigin = fromKeyboard ? el : null;
    el.classList.add('selected');
    if (isVent) renderAllVentLinks(id);
    else if (currentMode === 'impostor') clearVentLinksIfUnpinned();
    openDialog(getDialogData(), el, true);
    if (fromKeyboard) dialogCloseBtn.focus({ preventScroll: true });
  }

  el.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePin(false);
  });

  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!e.repeat) togglePin(true);
    }
  });
}

// Dialog Content Builders
function buildTaskDialog(task) {
  const badges = [
    { text: task.type, cls: task.type === '共通タスク' ? 'badge-common' : 'badge-crew' }
  ];
  if (task.visual) {
    badges.push({ text: 'ビジュアルタスク（可視）', cls: 'badge-visual' });
  }

  return {
    badges,
    item: task,
    title: `${task.name}（${task.enName}）`,
    subtitle: `場所: ${task.room}`,
    sections: [
      { label: 'やり方', text: task.description },
      { label: 'ポイント', text: task.tip }
    ],
    footer: 'クリックで固定 / もう一度クリックまたは×で閉じる'
  };
}

function buildSabotageDialog(sab) {
  const badges = [
    { text: sab.category, cls: sab.critical ? 'badge-critical' : 'badge-imp' }
  ];

  return {
    badges,
    item: sab,
    title: `${sab.name}（${sab.enName}）`,
    subtitle: `対象エリア: ${sab.room}`,
    sections: [
      { label: '妨害の効果', text: sab.effect },
      { label: '解除場所・方法', text: sab.howToFix },
      { label: '使いどころのコツ', text: sab.tip }
    ],
    footer: 'クリックで固定 / もう一度クリックまたは×で閉じる'
  };
}

function buildHotspotDialog(item, isFeature) {
  return {
    badges: [{ text: item.badge, cls: 'badge-common' }],
    item,
    title: item.title,
    subtitle: item.subtitle,
    sections: [
      { label: '仕様', text: item.description },
      { label: 'ポイント・注意点', list: item.details }
    ],
    footer: isFeature
      ? '※ マップの仕掛けはクルー・インポスター共通で確認できます'
      : '※ 監視設備はクルー・インポスター共通で確認できます'
  };
}

function buildVentDialog(vent) {
  const network = currentMap.ventNetworks?.find((entry) => entry.ventIds.includes(vent.id));
  const peers = currentMap.vents.filter((v) => vent.connects.includes(v.id))
    .map((v) => v.room)
    .join(' / ');
  const details = [
    'インポスターが使えます。クルーは、役職が有効な試合の「エンジニア」だけが使えます（通信妨害の間は使えません）。',
    'ベント内に潜伏している間は姿が見えませんが、キルクールダウンは一時停止します。'
  ];
  if (currentMap.surveillance.some(({ kind }) => kind === 'admin')) {
    details.push('アドミンで人数が数えられる部屋どうしを移動すると、人数が一瞬で移ったように見えることがあります。');
  }

  return {
    badges: [{ text: 'ベント（通気口）', cls: 'badge-imp' }],
    item: { preview: 'vent', ...vent },
    title: `${vent.room}のベント`,
    subtitle: network ? `接続グループ: ${network.label}` : 'ベント（通気口）',
    sections: [
      { label: '移動先', text: peers ? `${peers} へ瞬間移動できます（マップ上の点線で表示中）。` : '接続先はありません。' },
      { label: 'ベントの仕様', list: details }
    ],
    footer: 'クリックで固定 / 他の場所をクリックで閉じる'
  };
}

// Open & Position Dialog
function openDialog(data, targetEl, isPinned) {
  dialogBadges.innerHTML = '';
  for (const b of data.badges) {
    const span = document.createElement('span');
    span.className = `badge ${b.cls}`;
    span.textContent = b.text;
    dialogBadges.appendChild(span);
  }

  dialogTitle.textContent = data.title;
  dialogSubtitle.textContent = data.subtitle;

  dialogBody.innerHTML = '';
  for (const sec of data.sections) {
    const wrap = document.createElement('div');
    const label = document.createElement('div');
    label.className = 'dialog-section-label';
    label.textContent = sec.label;
    wrap.appendChild(label);

    if (sec.text) {
      const p = document.createElement('p');
      p.textContent = sec.text;
      wrap.appendChild(p);
    }
    if (sec.list) {
      const ul = document.createElement('ul');
      ul.style.paddingLeft = '16px';
      for (const liText of sec.list) {
        const li = document.createElement('li');
        li.textContent = liText;
        ul.appendChild(li);
      }
      wrap.appendChild(ul);
    }
    dialogBody.appendChild(wrap);
  }

  dialogFooter.textContent = isPinned ? `📌 固定表示中 — ${data.footer}` : data.footer;
  dialogTarget = targetEl;
  dialogEl.classList.toggle('pinned', isPinned);
  dialogEl.classList.remove('hidden');
  dialogEl.scrollTop = 0;

  dialogPreview.classList.remove('hidden');
  startPreview(previewCanvas, data.item, currentMap.ventStyle);

  positionDialog(targetEl);
  if (isPinned && narrowMap.matches) revealSheetTarget(targetEl);
}

function positionDialog(targetEl) {
  if (pinnedId && narrowMap.matches) {
    dialogEl.style.left = '';
    dialogEl.style.top = '';
    return;
  }

  const rect = targetEl.getBoundingClientRect();
  const dialogRect = dialogEl.getBoundingClientRect();
  const margin = 14;
  const maxTop = window.innerHeight - dialogRect.height - 12;
  const minTop = Math.min(topbar.getBoundingClientRect().bottom + 8, maxTop);

  let left = rect.right + margin;
  let top = rect.top + rect.height / 2 - dialogRect.height / 2;
  if (left + dialogRect.width > window.innerWidth - 12) {
    left = rect.left - dialogRect.width - margin;
  }
  if (left < 12) {
    left = Math.max(12, (window.innerWidth - dialogRect.width) / 2);
    if (narrowMap.matches) {
      const below = rect.bottom + margin;
      const above = rect.top - margin - dialogRect.height;
      if (below <= maxTop) top = below;
      else if (above >= minTop) top = above;
    }
  }

  top = Math.max(Math.min(top, maxTop), minTop, 12);

  dialogEl.style.left = `${Math.round(left)}px`;
  dialogEl.style.top = `${Math.round(top)}px`;
}

function closeDialog(restoreFocus = true) {
  const origin = detailFocusOrigin;
  detailFocusOrigin = null;
  dialogTarget = null;
  stopPreview();
  dialogEl.classList.add('hidden');
  if (restoreFocus && origin?.isConnected) origin.focus({ preventScroll: true });
}

function mapViewport() {
  const { left, top } = mapScroll.getBoundingClientRect();
  return { left, top, right: left + mapScroll.clientWidth, bottom: top + mapScroll.clientHeight };
}

function revealSheetTarget(targetEl) {
  const target = targetEl.getBoundingClientRect();
  const viewport = mapViewport();
  if (target.left < viewport.left) mapScroll.scrollLeft += target.left - viewport.left;
  else if (target.right > viewport.right) mapScroll.scrollLeft += target.right - viewport.right;
  if (target.top < viewport.top) mapScroll.scrollTop += target.top - viewport.top;
  else if (target.bottom > viewport.bottom) mapScroll.scrollTop += target.bottom - viewport.bottom;
}

function updateDialogPosition() {
  if (!dialogTarget) return;
  const target = dialogTarget.getBoundingClientRect();
  const viewport = mapViewport();
  if (target.right <= viewport.left || target.left >= viewport.right ||
      target.bottom <= viewport.top || target.top >= viewport.bottom) {
    unpinAndClose();
    return;
  }
  positionDialog(dialogTarget);
}

function clearSelectedHighlight() {
  document.querySelectorAll('.selected').forEach((node) => node.classList.remove('selected'));
}

function unpinAndClose(restoreFocus = true) {
  pinnedId = null;
  clearSelectedHighlight();
  renderAllVentLinks(null);
  closeDialog(restoreFocus);
}

// Legend Renderer
function renderLegend() {
  const { tasks, sabotages, surveillance, features, vents } = currentMap;
  legendEl.replaceChildren();

  function addItem(label, color, critical = false) {
    const item = document.createElement('div');
    item.className = 'legend-item';
    const symbol = document.createElement('span');
    symbol.className = color ? 'legend-dot' : 'legend-ghost';
    if (color) symbol.style.backgroundColor = color;
    if (critical) symbol.style.boxShadow = '0 0 0 2px #fef08a';
    const text = document.createElement('span');
    text.textContent = label;
    item.append(symbol, text);
    legendEl.appendChild(item);
  }

  if (currentMode === 'crewmate') {
    if (tasks.some(task => !task.visual)) addItem('通常タスク', '#0ea5e9');
    if (tasks.some(task => task.visual)) addItem('ビジュアルタスク（可視）', '#10b981');
  } else {
    const critical = sabotages.filter(sab => sab.critical);
    const timers = new Set(critical.map(sab => sab.timer));
    const timer = critical[0]?.timer;
    const criticalLabel = timers.size === 1 && timer ? `致命的サボタージュ（${timer}秒）` : '致命的サボタージュ';
    if (sabotages.some(sab => !sab.critical && !sab.isDoor)) addItem('通常サボタージュ', '#e11d48');
    if (critical.length) addItem(criticalLabel, '#dc2626', true);
    if (sabotages.some(sab => sab.isDoor)) addItem('ドア閉鎖', '#d97706');
    if (vents.length) addItem('ベント（点線は直接のつながり）', '#fb7185');
  }
  if (surveillance.length || features.length) addItem('監視設備・マップの仕掛け（触ると説明）');
  legendEl.hidden = legendEl.childElementCount === 0;
}

function renderMapRules({ name, nameJa, rules }) {
  mapRulesTitle.textContent = `${name}（${nameJa}）`;
  mapRules.replaceChildren();
  const lines = [rules?.emergencyButton, rules?.criticalSabotages, ...(rules?.notes ?? [])].filter(Boolean);
  mapRulesSection.hidden = lines.length === 0;
  for (const line of lines) {
    const li = document.createElement('li');
    li.textContent = line;
    mapRules.appendChild(li);
  }
}

function mapFromHash() {
  const id = new URLSearchParams(location.hash.slice(1)).get('map');
  return maps.find(map => map.id === id) ?? maps[0];
}

function setMap(map) {
  if (map === currentMap) return;
  pinnedId = null;
  closeDialog(false);
  if (rulesModal.open) rulesModal.close();

  currentMap = map;
  ventsById = new Map(map.vents.map(vent => [vent.id, vent]));
  ventComponents = buildVentComponents(map.vents);

  for (const button of mapPicker.children) {
    button.setAttribute('aria-pressed', String(button.dataset.map === map.id));
  }
  mapBadge.textContent = map.badge;
  document.title = `Among Us マップガイド - ${map.name}`;
  guideMap.setAttribute('aria-label', `${map.name} マップ`);
  guideMap.setAttribute('viewBox', `0 0 ${map.viewBox.width} ${map.viewBox.height}`);
  mapWrapper.style.setProperty('--map-ratio', `${map.viewBox.width} / ${map.viewBox.height}`);
  mapScroll.scrollLeft = 0;
  mapScroll.scrollTop = 0;
  mapEmpty.hidden = [
    ...Object.values(map.geometry), map.tasks, map.sabotages, map.surveillance, map.features, map.vents
  ].some(items => items.length > 0);
  mapWrapper.classList.toggle('empty', !mapEmpty.hidden);

  renderBackground(map);
  renderGeometry(map.geometry);
  renderProps();
  renderHotspots();
  renderIcons();
  renderAllVentLinks();
  renderLegend();
  renderMapRules(map);
}

function renderMapPicker() {
  for (const map of maps) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'map-btn';
    button.dataset.map = map.id;
    button.setAttribute('aria-controls', 'guide-map');
    button.textContent = map.name;
    const nameJa = document.createElement('span');
    nameJa.className = 'map-btn-ja';
    nameJa.textContent = map.nameJa;
    button.appendChild(nameJa);
    button.addEventListener('click', () => {
      setMap(map);
      const hash = `#map=${map.id}`;
      if (location.hash !== hash) history.replaceState(history.state, '', hash);
    });
    mapPicker.appendChild(button);
  }
}

// Mode Switching
function setMode(mode) {
  if (currentMode === mode) return;
  currentMode = mode;

  tabCrew.classList.toggle('active', mode === 'crewmate');
  tabImp.classList.toggle('active', mode === 'impostor');
  tabCrew.setAttribute('aria-selected', String(mode === 'crewmate'));
  tabImp.setAttribute('aria-selected', String(mode === 'impostor'));

  unpinAndClose(false);
  renderHotspots();
  renderIcons();
  renderAllVentLinks();
  renderLegend();
}

// Event Listeners
tabCrew.addEventListener('click', () => setMode('crewmate'));
tabImp.addEventListener('click', () => setMode('impostor'));
dialogCloseBtn.addEventListener('click', () => unpinAndClose());

guideMap.addEventListener('click', () => {
  if (pinnedId) unpinAndClose();
});

window.addEventListener('hashchange', () => setMap(mapFromHash()));
window.addEventListener('resize', () => {
  if (pinnedId && narrowMap.matches) revealSheetTarget(dialogTarget);
  updateDialogPosition();
});
mapScroll.addEventListener('scroll', updateDialogPosition);

rulesBtn.addEventListener('click', () => {
  unpinAndClose(false);
  rulesModal.showModal();
});
rulesCloseBtn.addEventListener('click', () => rulesModal.close());
rulesModal.addEventListener('click', (e) => {
  if (e.target === rulesModal) rulesModal.close();
});
rulesModal.addEventListener('close', () => rulesBtn.focus({ preventScroll: true }));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !rulesModal.open) unpinAndClose();
});

// Initialize
renderMapPicker();
setMap(mapFromHash());
new ResizeObserver(() => fitBackground()).observe(guideMap);
