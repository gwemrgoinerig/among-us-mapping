import {
  CREW_TASKS,
  IMPOSTOR_SABOTAGES,
  SURVEILLANCE_HOTSPOTS,
  VENT_GROUPS,
  VENTS
} from './data.js';
import { startPreview, stopPreview } from './preview.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

// State
let currentMode = 'crewmate'; // 'crewmate' | 'impostor'
let pinnedId = null;

// DOM Elements
const tabCrew = document.getElementById('tab-crewmate');
const tabImp = document.getElementById('tab-impostor');
const starsLayer = document.getElementById('stars-layer');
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
const skeldMap = document.getElementById('skeld-map');

function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, String(value));
  }
  return el;
}

// 1. Render background stars
function renderStars() {
  const count = 85;
  for (let i = 0; i < count; i++) {
    const x = ((i * 197 + 43) % 1180) + 10;
    const y = ((i * 313 + 71) % 700) + 10;
    const r = (i % 3 === 0) ? 1.6 : 0.9;
    starsLayer.appendChild(
      createSvgEl('circle', {
        cx: x,
        cy: y,
        r,
        fill: i % 5 === 0 ? '#93c5fd' : '#e2e8f0'
      })
    );
  }
}

// 2. Render subtle map props (Cameras, Monitor, Admin Table, Vent Grates)
function renderProps() {
  propsLayer.innerHTML = '';

  // Surveillance props (always visible subtly on the map)
  for (const item of SURVEILLANCE_HOTSPOTS) {
    if (item.propType === 'monitor') {
      const g = createSvgEl('g', { 'pointer-events': 'none', opacity: '0.85' });
      g.appendChild(createSvgEl('rect', {
        x: item.propX - 18,
        y: item.propY - 12,
        width: 36,
        height: 24,
        rx: 3,
        fill: '#0f172a',
        stroke: '#64748b',
        'stroke-width': 1.5
      }));
      g.appendChild(createSvgEl('rect', {
        x: item.propX - 14,
        y: item.propY - 8,
        width: 12,
        height: 7,
        fill: '#38bdf8',
        opacity: '0.5'
      }));
      g.appendChild(createSvgEl('rect', {
        x: item.propX + 2,
        y: item.propY - 8,
        width: 12,
        height: 7,
        fill: '#38bdf8',
        opacity: '0.5'
      }));
      g.appendChild(createSvgEl('rect', {
        x: item.propX - 14,
        y: item.propY + 1,
        width: 12,
        height: 7,
        fill: '#38bdf8',
        opacity: '0.5'
      }));
      g.appendChild(createSvgEl('rect', {
        x: item.propX + 2,
        y: item.propY + 1,
        width: 12,
        height: 7,
        fill: '#38bdf8',
        opacity: '0.5'
      }));
      propsLayer.appendChild(g);
    } else if (item.propType === 'camera') {
      const g = createSvgEl('g', { 'pointer-events': 'none', opacity: '0.8' });
      g.appendChild(createSvgEl('rect', {
        x: item.propX - 8,
        y: item.propY - 5,
        width: 16,
        height: 10,
        rx: 2,
        fill: '#1e293b',
        stroke: '#94a3b8',
        'stroke-width': 1.2
      }));
      g.appendChild(createSvgEl('circle', {
        cx: item.propX + 4,
        cy: item.propY,
        r: 2.2,
        fill: '#ef4444'
      }));
      propsLayer.appendChild(g);
    } else if (item.propType === 'admin') {
      const g = createSvgEl('g', { 'pointer-events': 'none', opacity: '0.85' });
      g.appendChild(createSvgEl('rect', {
        x: item.propX - 24,
        y: item.propY - 12,
        width: 48,
        height: 24,
        rx: 4,
        fill: '#064e3b',
        stroke: '#34d399',
        'stroke-width': 1.5
      }));
      g.appendChild(createSvgEl('line', {
        x1: item.propX - 16,
        y1: item.propY,
        x2: item.propX + 16,
        y2: item.propY,
        stroke: '#6ee7b7',
        'stroke-width': 1.5,
        'stroke-dasharray': '4 3'
      }));
      propsLayer.appendChild(g);
    }
  }

  // Vent grates (subtle floor grates)
  for (const vent of VENTS) {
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

// 3. Render Transparent Hotspots (Surveillance in both modes, Vents in Impostor mode)
function renderHotspots() {
  hotspotsLayer.innerHTML = '';

  // Surveillance hotspots (both modes)
  for (const item of SURVEILLANCE_HOTSPOTS) {
    let el;
    if (item.shape === 'rect') {
      el = createSvgEl('rect', {
        x: item.x,
        y: item.y,
        width: item.width,
        height: item.height,
        rx: 6,
        class: 'hotspot-area',
        'data-id': item.id
      });
    } else {
      el = createSvgEl('circle', {
        cx: item.cx,
        cy: item.cy,
        r: item.r,
        class: 'hotspot-area',
        'data-id': item.id
      });
    }

    attachInteractiveEvents(el, item.id, () => buildSurveillanceDialog(item));
    hotspotsLayer.appendChild(el);
  }

  // Vent hotspots (Impostor mode only)
  if (currentMode === 'impostor') {
    for (const vent of VENTS) {
      const el = createSvgEl('circle', {
        cx: vent.x,
        cy: vent.y,
        r: 20,
        class: 'hotspot-area vent-hotspot',
        'data-id': vent.id
      });

      attachInteractiveEvents(
        el,
        vent.id,
        () => buildVentDialog(vent),
        () => showVentLinks(vent.group),
        () => clearVentLinksIfUnpinned()
      );
      hotspotsLayer.appendChild(el);
    }
  }
}

function renderAllVentLinks(activeGroupId = null) {
  ventLinksLayer.innerHTML = '';
  if (currentMode !== 'impostor') return;

  for (const groupId of Object.keys(VENT_GROUPS)) {
    const peers = VENTS.filter((v) => v.group === groupId);
    if (peers.length < 2) continue;
    const isActive = groupId === activeGroupId;

    for (let i = 0; i < peers.length; i++) {
      const a = peers[i];
      const b = peers[(i + 1) % peers.length];
      if (peers.length === 2 && i === 1) break;
      ventLinksLayer.appendChild(
        createSvgEl('line', {
          x1: a.x,
          y1: a.y,
          x2: b.x,
          y2: b.y,
          class: isActive ? 'vent-link-line active' : 'vent-link-line'
        })
      );
    }

    if (isActive) {
      for (const v of peers) {
        ventLinksLayer.appendChild(
          createSvgEl('circle', {
            cx: v.x,
            cy: v.y,
            r: 16,
            class: 'vent-link-ring'
          })
        );
      }
    }
  }
}

function showVentLinks(groupId) {
  renderAllVentLinks(groupId);
}

function clearVentLinksIfUnpinned() {
  if (!pinnedId || !pinnedId.startsWith('v-')) {
    renderAllVentLinks(null);
  }
}

// 4. Render Visible Icons (Tasks or Sabotages)
function renderIcons() {
  iconsLayer.innerHTML = '';

  if (currentMode === 'crewmate') {
    for (const task of CREW_TASKS) {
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
    for (const sab of IMPOSTOR_SABOTAGES) {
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
function attachInteractiveEvents(el, id, getDialogData, onEnterExtra, onLeaveExtra) {
  el.addEventListener('mouseenter', () => {
    if (pinnedId && pinnedId !== id) return;
    if (onEnterExtra) onEnterExtra();
    openDialog(getDialogData(), el, false);
  });

  el.addEventListener('mouseleave', () => {
    if (pinnedId) return;
    if (onLeaveExtra) onLeaveExtra();
    closeDialog();
  });

  el.addEventListener('click', (e) => {
    e.stopPropagation();
    if (pinnedId === id) {
      unpinAndClose();
      return;
    }
    clearSelectedHighlight();
    pinnedId = id;
    el.classList.add('selected');
    if (onEnterExtra) onEnterExtra();
    openDialog(getDialogData(), el, true);
  });

  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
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
    id: task.id,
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
    id: sab.id,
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

function buildSurveillanceDialog(item) {
  return {
    badges: [{ text: item.badge, cls: 'badge-common' }],
    id: item.id,
    title: item.title,
    subtitle: item.subtitle,
    sections: [
      { label: '仕様', text: item.description },
      { label: 'ポイント・注意点', list: item.details }
    ],
    footer: '※ 監視設備はクルー・インポスター共通で確認できます'
  };
}

function buildVentDialog(vent) {
  const group = VENT_GROUPS[vent.group];
  const peers = VENTS.filter((v) => v.group === vent.group && v.id !== vent.id)
    .map((v) => v.room)
    .join(' / ');

  return {
    badges: [{ text: 'ベント（通気口）', cls: 'badge-imp' }],
    id: vent.id,
    title: `${vent.room}のベント`,
    subtitle: `接続グループ: ${group.label}`,
    sections: [
      { label: '移動先', text: `${peers} へ瞬間移動できます（マップ上の点線で表示中）。` },
      {
        label: 'ベントの仕様',
        list: [
          'インポスターのみ使用できます（通常クルーは使用不可）。',
          'ベント内に潜伏している間は姿が見えませんが、キルクールダウンは一時停止します。',
          '管理室のアドミンでは「部屋間の瞬間移動」として見えるため注意が必要です。'
        ]
      }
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
  dialogEl.classList.remove('hidden');

  if (data.id) {
    dialogPreview.classList.remove('hidden');
    startPreview(previewCanvas, data.id);
  } else {
    dialogPreview.classList.add('hidden');
    stopPreview();
  }

  positionDialog(targetEl);
}

function positionDialog(targetEl) {
  const rect = targetEl.getBoundingClientRect();
  const dialogRect = dialogEl.getBoundingClientRect();
  const margin = 14;

  let left = rect.right + margin;
  if (left + dialogRect.width > window.innerWidth - 12) {
    left = rect.left - dialogRect.width - margin;
  }
  if (left < 12) {
    left = Math.max(12, (window.innerWidth - dialogRect.width) / 2);
  }

  let top = rect.top + rect.height / 2 - dialogRect.height / 2;
  if (top + dialogRect.height > window.innerHeight - 12) {
    top = window.innerHeight - dialogRect.height - 12;
  }
  if (top < 66) {
    top = 66;
  }

  dialogEl.style.left = `${Math.round(left)}px`;
  dialogEl.style.top = `${Math.round(top)}px`;
}

function closeDialog() {
  stopPreview();
  dialogEl.classList.add('hidden');
}

function clearSelectedHighlight() {
  document.querySelectorAll('.selected').forEach((node) => node.classList.remove('selected'));
}

function unpinAndClose() {
  pinnedId = null;
  clearSelectedHighlight();
  renderAllVentLinks(null);
  closeDialog();
}

// Legend Renderer
function renderLegend() {
  if (currentMode === 'crewmate') {
    legendEl.innerHTML = `
      <div class="legend-item"><span class="legend-dot" style="background:#0ea5e9"></span>通常タスク</div>
      <div class="legend-item"><span class="legend-dot" style="background:#10b981"></span>ビジュアルタスク（可視）</div>
      <div class="legend-item"><span class="legend-ghost"></span>カメラ・管理室（周辺を触ると説明表示）</div>
    `;
  } else {
    legendEl.innerHTML = `
      <div class="legend-item"><span class="legend-dot" style="background:#e11d48"></span>通常サボタージュ</div>
      <div class="legend-item"><span class="legend-dot" style="background:#dc2626; box-shadow:0 0 0 2px #fef08a"></span>致命的サボタージュ（30秒）</div>
      <div class="legend-item"><span class="legend-dot" style="background:#d97706"></span>ドア閉鎖</div>
      <div class="legend-item"><span class="legend-dot" style="background:#fb7185"></span>ベント（常に表示）</div>
      <div class="legend-item"><span class="legend-ghost"></span>カメラ・管理室（周辺を触ると説明表示）</div>
    `;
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

  unpinAndClose();
  renderHotspots();
  renderIcons();
  renderAllVentLinks();
  renderLegend();
}

// Event Listeners
tabCrew.addEventListener('click', () => setMode('crewmate'));
tabImp.addEventListener('click', () => setMode('impostor'));
dialogCloseBtn.addEventListener('click', unpinAndClose);

skeldMap.addEventListener('click', () => {
  if (pinnedId) unpinAndClose();
});

rulesBtn.addEventListener('click', () => rulesModal.classList.remove('hidden'));
rulesCloseBtn.addEventListener('click', () => rulesModal.classList.add('hidden'));
rulesModal.addEventListener('click', (e) => {
  if (e.target === rulesModal) rulesModal.classList.add('hidden');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    rulesModal.classList.add('hidden');
    unpinAndClose();
  }
});

// Initialize
renderStars();
renderProps();
renderHotspots();
renderIcons();
renderLegend();
