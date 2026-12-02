import { maps } from './maps/index.js';
import { startPreview, stopPreview } from './preview.js';
import { ventArt } from './vent-art.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

// State
let currentMode = 'crewmate'; // 'crewmate' | 'impostor'
let mapOnly = false; // hide every marker and show only the floor plan and the room names
let pinnedId = null;
let dialogTarget = null;
let detailFocusOrigin = null;
let currentMap;
let ventsById;
let ventComponents;

// DOM Elements
const tabCrew = document.getElementById('tab-crewmate');
const tabImp = document.getElementById('tab-impostor');
const mapOnlyBtn = document.getElementById('btn-map-only');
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
const rulesCard = rulesModal.querySelector('.modal-card');
const rulesHeader = rulesModal.querySelector('.modal-header');
const rulesCloseBtn = document.getElementById('rules-close');
const rulesJumpButtons = rulesModal.querySelectorAll('[data-rules-jump]');
const rulesMapJump = rulesModal.querySelector('[data-rules-jump="rules-current-title"]');
const mapRulesSection = document.getElementById('map-rules-section');
const mapRulesTitle = document.getElementById('map-rules-title');
const mapRules = document.getElementById('map-rules');
const rulesMapFigure = document.getElementById('rules-map-figure');
const rulesMiniMap = document.getElementById('rules-mini-map');
const rulesMiniTitle = document.getElementById('rules-mini-title');
const rulesMiniDesc = document.getElementById('rules-mini-desc');
const rulesMiniGeometry = document.getElementById('rules-mini-geometry');
const rulesMiniMarkers = document.getElementById('rules-mini-markers');
const rulesMiniKey = document.querySelectorAll('#rules-mini-key [data-marker]');
const rulesMiniPlaces = document.getElementById('rules-mini-places');
const rulesSamples = rulesModal.querySelectorAll('[data-map-sample]');
const rulesGuideItems = rulesModal.querySelectorAll('[data-guide-kind]');
const rulesMotionSections = rulesModal.querySelectorAll('[data-rules-animate]');
const rulesFlow = document.getElementById('rules-flow-title').parentElement;
const rulesFlowList = rulesFlow.querySelector('.rules-flow');
const reducedRulesMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const narrowRulesFlow = window.matchMedia('(max-width: 640px)');
const narrowMap = window.matchMedia('(max-width: 768px)');

let rulesVisibility;

function updateRulesMotion() {
  rulesVisibility?.disconnect();
  rulesVisibility = undefined;
  const allTargets = [...rulesMotionSections, rulesFlowList];
  const targets = !rulesModal.open || reducedRulesMotion.matches ? []
    : narrowRulesFlow.matches ? allTargets.filter(target => target !== rulesFlow) : [...rulesMotionSections];
  for (const target of allTargets) {
    if (!targets.includes(target)) target.classList.remove('rules-animating');
  }
  if (!targets.length) return;

  const headerHeight = Math.ceil(rulesHeader.getBoundingClientRect().height);
  const flowTarget = narrowRulesFlow.matches ? rulesFlowList : rulesFlow;
  const flowHeight = flowTarget.getBoundingClientRect().height;
  const visibleHeight = rulesCard.clientHeight - headerHeight;
  const visibleFraction = visibleHeight > 0 && visibleHeight < flowHeight ? visibleHeight / flowHeight : 1;
  const flowThreshold = (narrowRulesFlow.matches ? 0.9 : 0.6) * visibleFraction;
  rulesVisibility = new IntersectionObserver((entries, observer) => {
    if (observer !== rulesVisibility || !rulesModal.open || reducedRulesMotion.matches) return;
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      const threshold = target === flowTarget ? flowThreshold : 0.2;
      target.classList.toggle('rules-animating', isIntersecting && intersectionRatio >= threshold);
    }
  }, { root: rulesCard, rootMargin: `-${headerHeight}px 0px 0px 0px`, threshold: [0.2, flowThreshold] });
  for (const target of targets) rulesVisibility.observe(target);
}

function jumpToRulesHeading(id) {
  const heading = document.getElementById(id);
  const visibleTop = rulesCard.getBoundingClientRect().top + rulesCard.clientTop + rulesHeader.getBoundingClientRect().height;
  rulesCard.scrollTop += heading.getBoundingClientRect().top - visibleTop - 8;
  heading.focus({ preventScroll: true });
}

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

function createEquipmentProp(item, propX = item.propX ?? (item.shape === 'rect' ? item.x + item.width / 2 : item.cx),
  propY = item.propY ?? (item.shape === 'rect' ? item.y + item.height / 2 : item.cy)) {
  const kind = item.propType ?? item.kind;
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
    return g;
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
    return g;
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
    return g;
  } else {
    return createSvgEl('path', {
      d: propPaths[kind],
      transform: `translate(${propX} ${propY})`,
      fill: 'none',
      stroke: kind === 'button' ? '#f87171' : '#cbd5e1',
      'stroke-width': 1.5,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'pointer-events': 'none',
      opacity: '0.85'
    });
  }
}

function createVentProp(vent, style) {
  const art = ventArt[style];
  if (art) {
    const g = createSvgEl('g', {
      transform: `translate(${vent.x} ${vent.y})`,
      'pointer-events': 'none'
    });
    g.append(...art.map(({ d, fill, stroke }) => createSvgEl('path', {
      d, fill, stroke, 'stroke-width': 1.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    })));
    return g;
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
  return g;
}

function renderProps() {
  const equipment = [...currentMap.surveillance, ...currentMap.features].map(item => createEquipmentProp(item));
  const vents = currentMap.vents.map(vent => createVentProp(vent, currentMap.ventStyle));
  propsLayer.replaceChildren(...equipment, ...vents);
}

function createEquipmentHotspot(item, attrs) {
  if (item.shape === 'rect') {
    return createSvgEl('rect', { x: item.x, y: item.y, width: item.width, height: item.height, rx: 6, ...attrs });
  }
  return createSvgEl('circle', { cx: item.cx, cy: item.cy, r: item.r, ...attrs });
}

function createVentHotspot(vent, attrs = {}) {
  return createSvgEl('circle', { cx: vent.x, cy: vent.y, r: 20, class: 'hotspot-area vent-hotspot', ...attrs });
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
    const el = createEquipmentHotspot(item, attrs);

    attachInteractiveEvents(el, item.id, () => buildHotspotDialog(item, currentMap.features.includes(item)));
    hotspotsLayer.appendChild(el);
  }

  // Vent hotspots (Impostor mode only)
  if (currentMode === 'impostor') {
    for (const vent of currentMap.vents) {
      const el = createVentHotspot(vent, {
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

function createMapIcon(item, isTask, attrs = {}) {
  const classes = ['map-icon-group', isTask ? 'task-icon' : 'sabotage-icon'];
  if (isTask && item.visual) classes.push('visual-task');
  if (!isTask && item.critical) classes.push('critical-sabotage');
  if (!isTask && item.isDoor) classes.push('door-sabotage');

  const icon = createSvgEl('g', { class: classes.join(' '), ...attrs });
  const bg = createSvgEl('circle', {
    cx: item.x,
    cy: item.y,
    r: isTask ? 14 : item.isDoor ? 12 : 15,
    class: 'icon-bg',
    filter: isTask ? 'url(#glow-cyan)' : 'url(#glow-red)'
  });
  const glyph = createSvgEl('text', { x: item.x, y: item.y + 0.5, class: 'icon-glyph' });
  glyph.textContent = item.glyph;
  icon.append(bg, glyph);
  return icon;
}

function renderIcons() {
  const isTask = currentMode === 'crewmate';
  const items = isTask ? currentMap.tasks : currentMap.sabotages;
  iconsLayer.replaceChildren(...items.map(item => {
    const icon = createMapIcon(item, isTask, {
      'data-id': item.id,
      tabindex: '0',
      role: 'button',
      'aria-label': `${item.room} ${item.name}`
    });
    attachInteractiveEvents(icon, item.id, () => isTask ? buildTaskDialog(item) : buildSabotageDialog(item));
    return icon;
  }));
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
  if (mapOnly) {
    // Keep the row, so the map does not change size, and say why the markers are gone.
    const note = document.createElement('div');
    note.className = 'legend-item';
    note.textContent = 'マップのみを表示中（目印を隠しています）';
    legendEl.appendChild(note);
    legendEl.hidden = false;
    return;
  }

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

function renderRulesMiniMap({ name, viewBox: { width, height }, theme, geometry, features, sabotages, rules }) {
  const { corridors, rooms } = geometry;
  rulesMapFigure.hidden = corridors.length === 0 && rooms.length === 0;
  rulesMiniMap.setAttribute('viewBox', `0 0 ${width} ${height}`);
  rulesMiniMap.style.backgroundColor = theme.outer;
  rulesMiniTitle.textContent = `${name} の縮小マップ`;

  const corridorShapes = corridors.map(({ shape, ...attrs }) => createSvgEl(shape, { class: 'corridor', ...attrs }));
  const roomShapes = rooms.map(({ shape, id, name, enName, labelX, labelY, subLabelY, ...attrs }) =>
    createSvgEl(shape, { class: 'room', ...attrs })
  );
  rulesMiniGeometry.replaceChildren(...corridorShapes, ...roomShapes);
  const leaders = createSvgEl('g');
  rulesMiniMarkers.replaceChildren(leaders);
  rulesMiniPlaces.replaceChildren();

  const meetings = [];
  const spawns = [];
  for (const feature of features) {
    if (feature.kind !== 'button' && feature.kind !== 'spawn') continue;
    const x = feature.shape === 'circle' ? feature.cx : feature.x + feature.width / 2;
    const y = feature.shape === 'circle' ? feature.cy : feature.y + feature.height / 2;
    const markers = feature.kind === 'button' ? meetings : spawns;
    markers.push({ x, y, title: feature.title });
  }
  if (!meetings.length && rules?.emergencyButtonPosition) {
    meetings.push({ ...rules.emergencyButtonPosition, title: rules.emergencyButton });
  }
  const critical = sabotages.filter(item => item.critical)
    .map(({ x, y, name, room }) => ({ x, y, title: name, room }));
  const groups = { meeting: meetings, critical, spawn: spawns };
  const anchors = [...meetings, ...critical, ...spawns];
  const size = Math.max(width, height) * 0.024;
  const radius = width * 0.027;
  const placed = [];
  let number = 0;

  for (const key of rulesMiniKey) {
    const type = key.dataset.marker;
    const markers = groups[type];
    key.hidden = markers.length === 0;
    if (!markers.length) continue;
    for (const { x, y, title, room } of markers) {
      const group = createSvgEl('g');
      const label = createSvgEl('title');
      label.textContent = room ? `${title}（場所 ${room}）` : title;
      group.append(label, createSvgEl('use', {
        href: `#rules-pin-${type}`,
        x: x - size / 2,
        y: y - size / 2,
        width: size,
        height: size
      }));
      rulesMiniMarkers.appendChild(group);
      if (type === 'meeting') continue;

      number += 1;
      // Place the number near its pin, with space for the other pins and numbers.
      const position = placeRulesMapNumber(x, y, width, height, radius, size / 2, anchors, placed);
      placed.push(position);
      const badge = createSvgEl('g', { class: `rules-map-number rules-map-number-${type}` });
      leaders.appendChild(createSvgEl('line', {
        x1: x, y1: y, x2: position.x, y2: position.y,
        class: `rules-map-leader rules-map-number-${type}`, 'stroke-width': width * 0.003
      }));
      const disc = createSvgEl('circle', { cx: position.x, cy: position.y, r: radius, 'stroke-width': width * 0.004 });
      const text = createSvgEl('text', { x: position.x, y: position.y, 'font-size': width * 0.041, dy: '0.05em' });
      text.textContent = number;
      badge.append(disc, text);
      rulesMiniMarkers.appendChild(badge);
      const row = document.createElement('li');
      const keyNumber = document.createElement('span');
      keyNumber.className = `rules-place-number rules-map-number-${type}`;
      keyNumber.textContent = number;
      const details = document.createElement('span');
      details.className = 'rules-place-details';
      const keyName = document.createElement('span');
      keyName.className = 'rules-place-name';
      keyName.textContent = title.replace(/^出現候補（(.+)）$/, '$1');
      details.appendChild(keyName);
      if (room) {
        const roomLabel = document.createElement('span');
        roomLabel.className = 'rules-place-room';
        roomLabel.textContent = room;
        details.appendChild(roomLabel);
      }
      row.append(keyNumber, details);
      rulesMiniPlaces.appendChild(row);
    }
  }
  const meetingLocation = meetings.length
    ? rules?.emergencyButton?.split('。', 1)[0] || meetings.map(marker => marker.title).join('、')
    : '';
  rulesMiniDesc.textContent = [
    meetingLocation,
    number > 0 ? '番号の地点は直後の一覧を参照' : ''
  ].filter(Boolean).map(text => `${text}。`).join('');
  rulesMiniPlaces.hidden = number === 0;
}

function placeRulesMapNumber(x, y, width, height, radius, pinRadius, anchors, placed) {
  const margin = radius * 1.25;
  const step = (radius + pinRadius) * 1.12;
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  for (let ring = 1; ring <= 8; ring++) {
    for (let direction = 0; direction < 12; direction++) {
      const angle = -Math.PI / 2 + direction * Math.PI / 6;
      const spot = { x: x + Math.cos(angle) * step * ring, y: y + Math.sin(angle) * step * ring };
      if (spot.x < margin || spot.x > width - margin || spot.y < margin || spot.y > height - margin) continue;
      if (anchors.some(pin => distance(pin, spot) < step)) continue;
      if (placed.some(label => distance(label, spot) < radius * 2.3)) continue;
      return spot;
    }
  }
  return { x: Math.max(margin, Math.min(width - margin, x)), y: Math.max(margin, Math.min(height - margin, y)) };
}

function renderRulesSamples(map) {
  const task = map.tasks.find(item => !item.visual);
  const visual = map.tasks.find(item => item.visual);
  const scan = maps[0].tasks.find(item => item.id === 'med-scan');
  const sabotage = map.sabotages.find(item => !item.critical && !item.isDoor);
  const critical = map.sabotages.find(item => item.critical);
  const door = map.sabotages.find(item => item.isDoor);
  const equipment = map.surveillance[0] ?? map.features[0];
  const available = { task, visual, sabotage, critical, door, vent: map.vents.length, 'equipment-focus': equipment };
  for (const item of rulesGuideItems) item.hidden = !available[item.dataset.guideKind];
  const items = { task, visual, scan, sabotage, critical, door: door ?? maps[0].sabotages.find(item => item.isDoor) };
  const center = { x: 0, y: 0 };
  for (const sample of rulesSamples) {
    const type = sample.dataset.mapSample;
    sample.replaceChildren();
    if (type === 'vent') {
      sample.append(createVentProp(center, map.ventStyle), createVentHotspot(center));
    } else if (type === 'equipment' || type === 'equipment-focus') {
      if (!equipment) continue;
      sample.appendChild(createEquipmentProp(equipment, 0, 0));
      if (type === 'equipment-focus') {
        const shape = equipment.shape === 'rect'
          ? { shape: 'rect', x: -equipment.width / 2, y: -equipment.height / 2, width: equipment.width, height: equipment.height }
          : { shape: 'circle', cx: 0, cy: 0, r: equipment.r };
        sample.appendChild(createEquipmentHotspot(shape, { class: 'hotspot-area rules-hotspot-demo' }));
      }
    } else if (items[type]) {
      sample.appendChild(createMapIcon({ ...items[type], ...center }, ['task', 'visual', 'scan'].includes(type)));
    }
  }
}

function renderMapRules(map) {
  const { name, nameJa, rules } = map;
  const rows = [
    [rules?.emergencyButton, 'circle-dot'],
    [rules?.criticalSabotages, 'flame'],
    ...(rules?.notes ?? []).map(note => [note, 'map-pin'])
  ].filter(([text]) => text);
  mapRulesTitle.textContent = `${name}（${nameJa}）`;
  mapRules.replaceChildren();
  mapRulesSection.hidden = rows.length === 0;
  rulesMapJump.hidden = mapRulesSection.hidden;
  if (!rows.length) return;
  for (const [text, iconName] of rows) {
    const li = document.createElement('li');
    const icon = document.createElement('span');
    icon.className = 'rules-icon';
    icon.dataset.icon = iconName;
    icon.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = text;
    li.append(icon, label);
    mapRules.appendChild(li);
  }
  renderRulesMiniMap(map);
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
  renderRulesSamples(map);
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

// Map only: the markers stay rendered and CSS hides them, so switching back is instant.
function setMapOnly(on) {
  if (mapOnly === on) return;
  mapOnly = on;
  mapOnlyBtn.setAttribute('aria-pressed', String(on));
  guideMap.classList.toggle('map-only', on);
  if (on) unpinAndClose(false);
  renderLegend();
}

// Choosing a side shows its markers again, also from the map-only view.
function showMode(mode) {
  setMapOnly(false);
  setMode(mode);
}

// Event Listeners
tabCrew.addEventListener('click', () => showMode('crewmate'));
tabImp.addEventListener('click', () => showMode('impostor'));
mapOnlyBtn.addEventListener('click', () => setMapOnly(!mapOnly));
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
  rulesCard.scrollTop = 0;
  updateRulesMotion();
});
rulesCloseBtn.addEventListener('click', () => rulesModal.close());
rulesModal.addEventListener('click', (e) => {
  if (e.target === rulesModal) rulesModal.close();
});
rulesModal.addEventListener('close', () => {
  updateRulesMotion();
  rulesBtn.focus({ preventScroll: true });
});
reducedRulesMotion.addEventListener('change', updateRulesMotion);
window.addEventListener('resize', updateRulesMotion);
for (const button of rulesJumpButtons) {
  button.addEventListener('click', () => jumpToRulesHeading(button.dataset.rulesJump));
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !rulesModal.open) unpinAndClose();
});

// Initialize
renderMapPicker();
setMap(mapFromHash());
new ResizeObserver(() => fitBackground()).observe(guideMap);
