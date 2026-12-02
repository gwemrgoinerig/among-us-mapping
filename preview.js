// 詳細ダイアログ用のアニメーションプレビュー（タスク・妨害・監視設備・ベントの実演）

import { ventArt } from './vent-art.js';

let rafId = null;
let startTime = 0;

export const previewTypes = new Set([
  'card', 'wiring', 'garbage', 'transfer', 'asteroids', 'chart', 'steering',
  'o2filter', 'shields', 'fuel', 'divert', 'calibrate', 'align', 'reactorTask',
  'manifolds', 'scan', 'sample', 'sabLights', 'sabComms', 'critical', 'sabDoor',
  'camera', 'admin', 'vent', 'generic', 'keypad', 'switches', 'doorManual', 'vitals',
  'doorlog', 'binoculars', 'ladder', 'platform', 'zipline', 'decon', 'button',
  'spawn', 'temperature', 'waterPlants', 'sortSamples', 'artifact', 'waterJug',
  'cleanVent', 'insertKeys', 'mushroomMixup', 'weatherNode', 'mushroomDoor', 'burger',
  'cameraSwitch', 'doorIdle', 'doorSwitches', 'doorSwipe', 'doorProximity', 'doorTap'
]);

const hotspotPreviews = {
  monitor: 'camera', camera: 'camera', admin: 'admin', vitals: 'vitals',
  doorlog: 'doorlog', binoculars: 'binoculars', ladder: 'ladder', platform: 'platform',
  zipline: 'zipline', decon: 'decon', button: 'button', spawn: 'spawn', door: 'doorIdle'
};

function resolvePreviewType({ id, preview, kind, critical, timer }) {
  if (preview) return previewTypes.has(preview) ? preview : 'generic';
  if (hotspotPreviews[kind]) return hotspotPreviews[kind];
  if (id.includes('garbage') || id.includes('chute')) return 'garbage';
  if (id.includes('download') || id.includes('upload')) return 'transfer';
  if (id.includes('wiring')) return 'wiring';
  if (id === 'weap-asteroids') return 'asteroids';
  if (id === 'nav-chart') return 'chart';
  if (id === 'nav-steering') return 'steering';
  if (id === 'o2-filter') return 'o2filter';
  if (id === 'shields-prime') return 'shields';
  if (id.includes('fuel')) return 'fuel';
  if (id === 'admin-card') return 'card';
  if (id === 'elec-divert') return 'divert';
  if (id === 'elec-calibrate') return 'calibrate';
  if (id.includes('align')) return 'align';
  if (id === 'reac-start') return 'reactorTask';
  if (id === 'reac-manifolds') return 'manifolds';
  if (id === 'med-scan') return 'scan';
  if (id === 'med-sample') return 'sample';

  if (id === 'sab-lights') return 'sabLights';
  if (id === 'sab-comms') return 'sabComms';
  if (id.startsWith('sab-o2') || id.startsWith('sab-reactor')) return 'critical';
  if (id.startsWith('door-')) return 'sabDoor';

  if (id.startsWith('cam-')) return 'camera';
  if (id === 'admin-table') return 'admin';
  if (id.startsWith('v-')) return 'vent';
  if (critical && timer) return 'critical';
  return 'generic';
}

export function startPreview(canvas, item, ventStyle) {
  stopPreview();
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const type = resolvePreviewType(item);
  const ventPaths = type === 'vent'
    ? ventArt[ventStyle]?.map(({ d, ...paint }) => ({ ...paint, path: new Path2D(d) }))
    : undefined;
  startTime = performance.now();

  const render = (now) => {
    // 4-second seamless loop. The first frame can be stamped slightly before startTime; never go below zero.
    const t = (Math.max(0, now - startTime) / 1000) % 4;
    const p = t / 4; // 0..1

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, w, h);

    drawScene(ctx, w, h, type, t, p, item, ventPaths);

    // Subtle "LIVE PREVIEW" badge
    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    ctx.fillRect(6, 6, 78, 16);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 9px sans-serif';
    ctx.fillText('▶ DEMO PLAY', 12, 17);

    rafId = requestAnimationFrame(render);
  };

  rafId = requestAnimationFrame(render);
}

export function stopPreview() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function drawSlidingDoor(ctx, x, opening) {
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x, 25, 112, 82);
  ctx.fillStyle = '#64748b';
  ctx.fillRect(x + 3, 28, 52 - opening, 76);
  ctx.fillRect(x + 57 + opening, 28, 52 - opening, 76);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, 25, 112, 82);
}

function drawScene(ctx, w, h, type, t, p, item, ventPaths) {
  switch (type) {
    case 'card': {
      if (item.enName === 'Scan Boarding Pass') {
        const flipped = p > 0.28;
        const scan = Math.max(0, Math.min(1, (p - 0.45) * 2.6));
        ctx.fillStyle = '#334155';
        ctx.fillRect(181, 28, 79, 76);
        ctx.fillStyle = scan === 1 ? '#166534' : '#7f1d1d';
        ctx.fillRect(189, 36, 63, 60);
        const x = 61 + scan * 133;
        const width = 52 * Math.max(0.1, Math.abs(1 - 2 * Math.min(1, p * 1.8)));
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(x + (52 - width) / 2, 50, width, 32);
        if (flipped && width > 20) {
          ctx.fillStyle = '#0f172a';
          for (let i = 0; i < 6; i++) {
            ctx.fillRect(x + 26 - width / 3 + i * width / 9, 57, 2, 18);
          }
        }
        break;
      }
      // Card reader slot
      ctx.fillStyle = '#334155';
      ctx.fillRect(34, 24, 240, 28);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(44, 35, 220, 6);
      // Status LED
      const ok = p > 0.65;
      ctx.fillStyle = ok ? '#22c55e' : '#ef4444';
      ctx.beginPath();
      ctx.arc(256, 31, 4, 0, Math.PI * 2);
      ctx.fill();
      // Swiping card
      const slide = Math.min(1, p / 0.65);
      const cx = 42 + slide * 175;
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(cx, 54, 62, 42);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(cx + 6, 62, 16, 20);
      ctx.fillStyle = '#475569';
      ctx.fillRect(cx + 26, 64, 30, 5);
      ctx.fillRect(cx + 26, 74, 22, 4);
      ctx.fillStyle = ok ? '#4ade80' : '#94a3b8';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(ok ? 'ACCEPTED ✓' : 'SWIPE CARD →', 110, 116);
      break;
    }

    case 'wiring': {
      const colors = ['#ef4444', '#3b82f6', '#eab308', '#ec4899'];
      const leftY = [28, 54, 80, 106];
      const rightY = [80, 28, 106, 54];
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = colors[i];
        ctx.fillRect(28, leftY[i] - 5, 16, 10);
        ctx.fillRect(w - 44, rightY[i] - 5, 16, 10);
        const wireP = Math.max(0, Math.min(1, (p * 4 - i * 0.8)));
        if (wireP > 0) {
          ctx.strokeStyle = colors[i];
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(44, leftY[i]);
          ctx.lineTo(44 + (w - 88) * wireP, leftY[i] + (rightY[i] - leftY[i]) * wireP);
          ctx.stroke();
        }
      }
      break;
    }

    case 'garbage': {
      // Chute & stars
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(70, 18, 130, 96);
      // Lever
      const pull = Math.min(1, p * 2);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(235, 35);
      ctx.lineTo(235, 35 + pull * 55);
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(235, 35 + pull * 55, 9, 0, Math.PI * 2);
      ctx.fill();
      // Falling trash
      for (let i = 0; i < 6; i++) {
        const ty = 30 + ((p * 180 + i * 22) % 85);
        const tx = 95 + (i * 19) % 85;
        ctx.fillStyle = i % 2 === 0 ? '#a3e635' : '#cbd5e1';
        ctx.fillRect(tx, ty, 12, 9);
      }
      break;
    }

    case 'transfer': {
      // Left & Right folders
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(42, 36, 46, 34);
      ctx.fillRect(220, 36, 46, 34);
      // Flying packet
      const fx = 96 + ((p * 2.5) % 1) * 116;
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(fx, 46, 14, 16);
      // Progress bar
      ctx.strokeStyle = '#475569';
      ctx.strokeRect(54, 92, 200, 14);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(56, 94, Math.min(196, p * 196), 10);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText(`${Math.floor(p * 100)}%`, 144, 120);
      break;
    }

    case 'asteroids': {
      // Radar grid
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.25)';
      ctx.strokeRect(44, 18, 220, 96);
      const ax = 190 - (p * 100);
      const ay = 40 + Math.sin(p * 6) * 20;
      const hit = p > 0.5 && p < 0.62;
      // Asteroid
      if (!hit) {
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.arc(ax, ay, 14, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(ax, ay, 18, 0, Math.PI * 2);
        ctx.fill();
      }
      // Crosshair & laser
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(ax, ay, 18, 0, Math.PI * 2);
      ctx.stroke();
      if (p > 0.45 && p < 0.58) {
        ctx.strokeStyle = '#22c55e';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(154, 114);
        ctx.lineTo(ax, ay);
        ctx.stroke();
      }
      break;
    }

    case 'chart': {
      const pts = [[55, 86], [115, 48], [185, 78], [250, 42]];
      ctx.strokeStyle = '#64748b';
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      pts.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.stroke();
      ctx.setLineDash([]);
      const seg = Math.min(2, Math.floor(p * 3));
      const local = (p * 3) - seg;
      const sx = pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * local;
      const sy = pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * local;
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(sx, sy, 8, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'steering': {
      ctx.strokeStyle = '#475569';
      ctx.beginPath();
      ctx.arc(154, 66, 40, 0, Math.PI * 2);
      ctx.stroke();
      const ox = (1 - p) * 38 * Math.cos(p * 5);
      const oy = (1 - p) * 28 * Math.sin(p * 5);
      ctx.strokeStyle = p > 0.8 ? '#22c55e' : '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(154 + ox, 66 + oy, 10, 0, Math.PI * 2);
      ctx.moveTo(154 + ox - 15, 66 + oy);
      ctx.lineTo(154 + ox + 15, 66 + oy);
      ctx.moveTo(154 + ox, 66 + oy - 15);
      ctx.lineTo(154 + ox, 66 + oy + 15);
      ctx.stroke();
      break;
    }

    case 'o2filter': {
      // Vent chute on left
      ctx.fillStyle = '#334155';
      ctx.fillRect(28, 30, 32, 72);
      for (let i = 0; i < 4; i++) {
        const lx = 240 - ((p * 220 + i * 45) % 190);
        const ly = 42 + i * 16;
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.ellipse(lx, ly, 9, 5, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'shields': {
      const hex = [[118, 46], [154, 46], [190, 46], [136, 78], [172, 78]];
      hex.forEach(([hx, hy], i) => {
        const active = p * 5 > i;
        ctx.fillStyle = active ? '#f8fafc' : '#ef4444';
        ctx.beginPath();
        ctx.arc(hx, hy, 13, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }

    case 'fuel': {
      ctx.strokeStyle = '#94a3b8';
      ctx.strokeRect(114, 24, 80, 84);
      const fh = Math.min(80, p * 80);
      ctx.fillStyle = '#eab308';
      ctx.fillRect(116, 106 - fh, 76, fh);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('FUELING...', 122, 122);
      break;
    }

    case 'divert': {
      if (item.enName === 'Accept Diverted Power') {
        const connected = p > 0.5;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(66, 30, 176, 72);
        ctx.strokeStyle = connected ? '#4ade80' : '#fbbf24';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(85, 66);
        ctx.lineTo(144, 66);
        ctx.lineTo(connected ? 166 : 164, connected ? 66 : 51);
        ctx.moveTo(167, 66);
        ctx.lineTo(223, 66);
        ctx.stroke();
        break;
      }
      if (item.enName === 'Monitor Tree' || item.enName === 'Monitor Mushroom') {
        [53, 72, 46, 63].forEach((target, i) => {
          const x = 80 + i * 44;
          const slide = Math.max(0, Math.min(1, p * 5 - i));
          ctx.fillStyle = '#334155';
          ctx.fillRect(x, 32, 12, 70);
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(x - 7, target, 26, 2);
          ctx.fillStyle = slide === 1 ? '#4ade80' : '#fbbf24';
          ctx.fillRect(x - 3, 88 + (target - 91) * slide, 18, 8);
        });
        break;
      }
      for (let i = 0; i < 5; i++) {
        const x = 66 + i * 42;
        ctx.fillStyle = '#334155';
        ctx.fillRect(x, 28, 12, 74);
        const y = i === 2 ? 90 - p * 56 : 75;
        ctx.fillStyle = i === 2 ? '#fbbf24' : '#94a3b8';
        ctx.fillRect(x - 5, y, 22, 10);
      }
      break;
    }

    case 'calibrate': {
      [78, 154, 230].forEach((cx, i) => {
        const locked = p > (i + 1) * 0.28;
        const ang = locked ? 0 : t * (3 + i);
        ctx.strokeStyle = locked ? '#22c55e' : '#38bdf8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, 66, 22, ang, ang + Math.PI * 1.4);
        ctx.stroke();
      });
      break;
    }

    case 'align': {
      ctx.strokeStyle = '#475569';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(40, 66);
      ctx.lineTo(268, 66);
      ctx.stroke();
      ctx.setLineDash([]);
      const angle = (1 - Math.min(1, p * 1.3)) * 0.6;
      ctx.save();
      ctx.translate(154, 66);
      ctx.rotate(angle);
      ctx.fillStyle = p > 0.75 ? '#22c55e' : '#38bdf8';
      ctx.fillRect(-45, -14, 90, 28);
      ctx.restore();
      break;
    }

    case 'reactorTask': {
      const seq = [0, 4, 8, 2];
      const activeIdx = Math.floor(p * 4);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const idx = r * 3 + c;
          const lit = seq[activeIdx] === idx;
          ctx.fillStyle = lit ? '#38bdf8' : '#1e293b';
          ctx.fillRect(108 + c * 32, 22 + r * 32, 26, 26);
        }
      }
      break;
    }

    case 'manifolds': {
      for (let i = 0; i < 10; i++) {
        const c = i % 5;
        const r = Math.floor(i / 5);
        const done = p * 10 > i;
        ctx.fillStyle = done ? '#22c55e' : '#334155';
        ctx.fillRect(62 + c * 38, 30 + r * 40, 30, 30);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(String(i + 1), 73 + c * 38, 50 + r * 40);
      }
      break;
    }

    case 'scan': {
      // Crewmate silhouette + sweeping green laser
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(138, 38, 32, 52);
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(146, 46, 22, 12);
      const scanY = 34 + Math.abs(Math.sin(p * Math.PI * 2)) * 62;
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(114, scanY);
      ctx.lineTo(194, scanY);
      ctx.stroke();
      ctx.fillStyle = '#4ade80';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('SCANNING... OK', 112, 114);
      break;
    }

    case 'sample': {
      for (let i = 0; i < 5; i++) {
        const x = 74 + i * 36;
        ctx.strokeStyle = '#94a3b8';
        ctx.strokeRect(x, 30, 18, 68);
        ctx.fillStyle = i === 3 && p > 0.55 ? '#ef4444' : '#38bdf8';
        const fh = Math.min(52, p * 90);
        ctx.fillRect(x + 2, 96 - fh, 14, fh);
      }
      break;
    }

    // Sabotages
    case 'sabLights': {
      // Darkness closing in then restoring
      const dark = p < 0.6;
      ctx.fillStyle = dark ? '#020617' : '#1e293b';
      ctx.fillRect(0, 0, w, h);
      const radius = dark ? 26 : 140;
      const grad = ctx.createRadialGradient(154, 66, 4, 154, 66, radius);
      grad.addColorStop(0, 'rgba(250, 204, 21, 0.35)');
      grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(144, 52, 20, 28);
      ctx.fillStyle = dark ? '#f87171' : '#4ade80';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(dark ? 'LIGHTS OUT!' : 'LIGHTS FIXED', 114, 116);
      break;
    }

    case 'sabComms': {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 20; x < 288; x += 4) {
        const y = 66 + Math.sin(x * 0.08 + t * 4) * 22;
        x === 20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = '#fca5a5';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('COMMS SABOTAGED', 98, 114);
      break;
    }

    case 'critical': {
      const flash = Math.sin(t * 10) > 0;
      if (flash) {
        ctx.fillStyle = 'rgba(220, 38, 38, 0.28)';
        ctx.fillRect(0, 0, w, h);
      }
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 20px sans-serif';
      const { timer, previewLabel = 'CRITICAL', previewHint = '' } = item;
      const sec = timer - Math.floor(p * timer);
      const label = timer ? `${previewLabel}: ${sec}s` : previewLabel;
      ctx.fillText(label, 82, 70, w - 92);
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(previewHint, 84, 100, w - 94);
      break;
    }

    case 'sabDoor': {
      const closed = p < 0.7;
      const offset = closed ? 0 : (p - 0.7) * 180;
      ctx.fillStyle = '#475569';
      ctx.fillRect(30, 20, 122 - offset, 92);
      ctx.fillRect(156 + offset, 20, 122 - offset, 92);
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(closed ? 'DOOR LOCKED' : 'OPENING...', 114, 124);
      break;
    }

    case 'camera': {
      // 4-split CCTV feed
      [[24, 24], [158, 24], [24, 72], [158, 72]].forEach(([x, y]) => {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(x, y, 124, 40);
        ctx.strokeStyle = '#475569';
        ctx.strokeRect(x, y, 124, 40);
      });
      if (Math.sin(t * 6) > 0) {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(272, 14, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#f87171';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('REC', 246, 17);
      break;
    }

    case 'cameraSwitch': {
      ctx.save();
      const feed = Math.min(5, Math.floor(p * 6));
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(59, 25, 190, 80);
      ctx.fillStyle = ['#34465a', '#355054', '#43475d', '#4d485c', '#3d5149', '#484e55'][feed];
      ctx.fillRect(65, 31, 178, 68);
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.strokeRect(65, 31, 178, 68);
      const corner = 85 + feed * 24;
      ctx.beginPath();
      ctx.moveTo(65, 81);
      ctx.lineTo(corner, 61);
      ctx.lineTo(corner, 32);
      ctx.moveTo(corner, 61);
      ctx.lineTo(243, 80);
      ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(84 + ((feed * 27 + t * 21) % 132), 77, 11, 13);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('◀', 38, 69);
      ctx.fillText('▶', 259, 69);
      ctx.fillText(`CAM ${feed + 1} / 6`, 122, 120);
      ctx.restore();
      break;
    }

    case 'admin': {
      // Mini rooms + blinking silhouettes
      ctx.strokeStyle = '#34d399';
      ctx.strokeRect(36, 26, 70, 40);
      ctx.strokeRect(120, 26, 70, 40);
      ctx.strokeRect(204, 26, 70, 40);
      const jump = p > 0.5;
      ctx.fillStyle = '#34d399';
      ctx.fillRect(jump ? 230 : 62, 40, 14, 18);
      ctx.fillRect(148, 40, 14, 18);
      ctx.fillStyle = '#6ee7b7';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText(jump ? 'ベント移動を検知!' : '各部屋の人数を表示', 100, 98);
      break;
    }

    case 'vent': {
      // Vent openings + impostor hopping in & out
      if (ventPaths) {
        for (const x of [77, 231]) {
          ctx.save();
          ctx.translate(x, 84);
          ctx.scale(1.5, 1.2);
          ctx.lineWidth = 1.3;
          ctx.lineJoin = 'round';
          ctx.lineCap = 'round';
          for (const { path, fill, stroke } of ventPaths) {
            if (fill !== 'none') {
              ctx.fillStyle = fill;
              ctx.fill(path);
            }
            ctx.strokeStyle = stroke;
            ctx.stroke(path);
          }
          ctx.restore();
        }
      } else {
        ctx.fillStyle = '#334155';
        ctx.fillRect(54, 72, 46, 24);
        ctx.fillRect(208, 72, 46, 24);
      }
      ctx.strokeStyle = '#fb7185';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(100, 84);
      ctx.lineTo(208, 84);
      ctx.stroke();
      ctx.setLineDash([]);
      const ix = p < 0.5 ? 70 : 224;
      const iy = p < 0.5 ? 44 + p * 40 : 64 - (p - 0.5) * 40;
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(ix, iy, 16, 22);
      break;
    }

    case 'keypad': {
      const code = '52734';
      const entered = Math.min(code.length, Math.floor(p * 7));
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(107, 24, 94, 102);
      ctx.fillStyle = '#4ade80';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(code.slice(0, entered).padEnd(code.length, '·'), 132, 41);
      for (let i = 0; i < 12; i++) {
        const x = 119 + (i % 3) * 24;
        const y = 48 + Math.floor(i / 3) * 18;
        const key = '123456789×0✓'[i];
        ctx.fillStyle = key === code[entered - 1] ? '#0369a1' : '#334155';
        ctx.fillRect(x, y, 22, 16);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 10px sans-serif';
        ctx.fillText(key, x + 8, y + 12);
      }
      break;
    }

    case 'switches': {
      const numbered = item.enName === 'Reset Breakers';
      const count = numbered ? 7 : 5;
      for (let i = 0; i < count; i++) {
        const x = numbered ? 38 + i * 35 : 63 + i * 40;
        const on = p * (count + 1) > i + 1;
        ctx.fillStyle = '#334155';
        ctx.fillRect(x, 36, 22, 68);
        ctx.fillStyle = on ? '#4ade80' : '#f87171';
        const up = numbered ? !on : on;
        ctx.fillRect(x + 3, up ? 42 : 82, 16, 16);
        if (numbered) {
          ctx.fillStyle = '#e2e8f0';
          ctx.font = 'bold 11px monospace';
          ctx.fillText(String(i + 1), x + 8, 118);
        }
      }
      break;
    }

    case 'doorManual': {
      const pull = Math.min(1, p * 1.8);
      const opening = Math.max(0, (p - 0.55) * 76);
      ctx.fillStyle = '#475569';
      ctx.fillRect(76, 27, 56 - opening, 78);
      ctx.fillRect(135 + opening, 27, 56 - opening, 78);
      ctx.fillStyle = '#334155';
      ctx.fillRect(222, 32, 28, 68);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(226, 39 + 44 * pull, 20, 12);
      break;
    }

    case 'doorIdle': {
      ctx.save();
      drawSlidingDoor(ctx, 98, 0);
      ctx.restore();
      break;
    }

    case 'doorSwitches': {
      ctx.save();
      const flipped = Math.min(4, Math.floor(p * 6));
      const opening = Math.min(39, Math.max(0, (p - 2 / 3) * 140));
      drawSlidingDoor(ctx, 49, opening);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(177, 34, 83, 66);
      for (let i = 0; i < 8; i++) {
        const x = 184 + (i % 4) * 19;
        const y = 39 + Math.floor(i / 4) * 29;
        const needsFlip = i % 2 === 0;
        const on = !needsFlip || i / 2 < flipped;
        ctx.fillStyle = '#475569';
        ctx.fillRect(x, y, 13, 23);
        ctx.fillStyle = on ? '#4ade80' : '#f87171';
        ctx.fillRect(x + 2, y + (on ? 3 : 12), 9, 8);
      }
      ctx.restore();
      break;
    }

    case 'doorSwipe': {
      ctx.save();
      const accepted = p >= 0.68;
      drawSlidingDoor(ctx, 45, Math.min(40, Math.max(0, (p - 0.68) * 140)));
      ctx.fillStyle = '#334155';
      ctx.fillRect(189, 24, 62, 77);
      ctx.fillStyle = accepted ? '#4ade80' : '#f87171';
      ctx.fillRect(229, 30, 13, 6);
      const y = 30 + 56 * Math.min(1, p / 0.68);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(199, y, 34, 21);
      ctx.fillStyle = '#0369a1';
      ctx.fillRect(204, y + 4, 6, 14);
      ctx.restore();
      break;
    }

    case 'doorProximity': {
      ctx.save();
      const approach = Math.min(1, p / 0.35);
      const crossing = Math.min(1, Math.max(0, (p - 0.35) * 2));
      const opening = Math.min(42, Math.max(0, (p - 0.35) * 180));
      drawSlidingDoor(ctx, 116, opening);
      const x = 57 + 53 * approach + 113 * crossing;
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(x, 61, 15, 25);
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(x + 7, 64, 9, 7);
      ctx.restore();
      break;
    }

    case 'doorTap': {
      ctx.save();
      const open = Math.max(0, Math.min(1, (p - 0.45) * 3.8));
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(110, 26, 88, 80);
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.moveTo(113, 28);
      ctx.lineTo(191 - open * 61, 28 + open * 10);
      ctx.lineTo(191 - open * 61, 104 - open * 10);
      ctx.lineTo(113, 104);
      ctx.fill();
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(179 - open * 55, 64, 5, 5);
      if (p > 0.18 && p < 0.46) {
        ctx.strokeStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(182, 66, 6 + p * 19, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      break;
    }

    case 'vitals': {
      for (let i = 0; i < 3; i++) {
        const x = 42 + i * 76;
        const alive = i !== 1 || p < 0.55;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(x, 37, 70, 57);
        ctx.strokeStyle = alive ? '#4ade80' : '#f87171';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 6, 60);
        if (alive) {
          const peak = x + 20 + (p * 18 + i * 5) % 18;
          ctx.lineTo(peak - 5, 60);
          ctx.lineTo(peak, 47);
          ctx.lineTo(peak + 5, 70);
        }
        ctx.lineTo(x + 64, 60);
        ctx.stroke();
        ctx.fillStyle = ctx.strokeStyle;
        ctx.font = 'bold 10px sans-serif';
        ctx.fillText(alive ? 'ALIVE' : 'DEAD', x + 19, 85);
      }
      break;
    }

    case 'doorlog': {
      const entries = ['青  北のセンサー', '黄  南西のセンサー', '赤  南東のセンサー'];
      entries.slice(0, Math.min(entries.length, 1 + Math.floor(p * 3))).forEach((entry, i) => {
        const y = 26 + i * 28;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(54, y, 200, 24);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(entry, 66, y + 16);
      });
      break;
    }

    case 'binoculars': {
      for (const x of [116, 192]) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, 66, 39, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = '#1e3a34';
        ctx.fillRect(x - 39, 27, 78, 78);
        ctx.fillStyle = '#647d54';
        ctx.fillRect(x - 39, 73, 78, 32);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(x - 38 + p * 72, 59, 13, 18);
        ctx.restore();
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      break;
    }

    case 'ladder': {
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(131, 24, 4, 86);
      ctx.fillRect(174, 24, 4, 86);
      for (let y = 32; y <= 104; y += 14) ctx.fillRect(135, y, 39, 3);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(146, 90 - p * 62, 16, 20);
      break;
    }

    case 'platform': {
      ctx.fillStyle = '#475569';
      ctx.fillRect(37, 80, 53, 22);
      ctx.fillRect(218, 80, 53, 22);
      const x = 70 + p * 124;
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(x, 80, 44, 10);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(x + 14, 59, 16, 21);
      break;
    }

    case 'zipline': {
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(44, 30);
      ctx.lineTo(264, 82);
      ctx.stroke();
      const x = 52 + p * 204;
      const y = 32 + p * 48;
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(x - 2, y, 4, 12);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(x - 8, y + 10, 16, 20);
      break;
    }

    case 'decon': {
      const open = p < 0.25 || p > 0.75;
      ctx.strokeStyle = '#64748b';
      ctx.strokeRect(66, 36, 176, 60);
      ctx.fillStyle = '#475569';
      ctx.fillRect(66, 36, 11, p < 0.25 ? 15 : 60);
      ctx.fillRect(231, 36, 11, p > 0.75 ? 15 : 60);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(78 + p * 136, 58, 15, 22);
      if (!open) {
        ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
        for (let i = 0; i < 9; i++) {
          ctx.beginPath();
          ctx.arc(90 + i * 16, 46 + (p * 120 + i * 13) % 41, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }

    case 'button': {
      const pressed = p > 0.5;
      ctx.fillStyle = '#475569';
      ctx.fillRect(98, 75, 112, 27);
      ctx.fillStyle = pressed ? '#be123c' : '#ef4444';
      ctx.fillRect(127, pressed ? 66 : 56, 54, pressed ? 9 : 19);
      ctx.fillStyle = pressed ? '#fef08a' : '#cbd5e1';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(pressed ? 'EMERGENCY MEETING' : 'PRESS BUTTON', pressed ? 91 : 110, 117);
      break;
    }

    case 'spawn': {
      const arrival = Math.min(1, Math.max(0, (p - 0.25) * 3));
      const pads = item.subtitle === 'Spawn Point' ? [63, 154, 245] : [154];
      for (const x of pads) {
        ctx.strokeStyle = x === 154 && p > 0.2 ? '#4ade80' : '#475569';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(x, 92, 31, 11, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (p > 0.25) {
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(143, 49 + arrival * 13, 22, 30);
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(152, 53 + arrival * 13, 13, 9);
      }
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(p > 0.25 ? 'SPAWN' : 'NEXT ROUND', p > 0.25 ? 133 : 116, 117);
      break;
    }

    case 'temperature': {
      const target = 18;
      const logged = target - Math.max(0, 5 - Math.floor(p * 8));
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(49, 29, 210, 75);
      ctx.font = 'bold 11px sans-serif';
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('LOG', 82, 46);
      ctx.fillText('READING', 179, 46);
      ctx.font = 'bold 22px monospace';
      ctx.fillStyle = logged === target ? '#4ade80' : '#fbbf24';
      ctx.fillText(`${logged}°`, 74, 78);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(`${target}°`, 180, 78);
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('▲', 130, 66);
      ctx.fillText('▼', 130, 90);
      break;
    }

    case 'waterPlants': {
      const collecting = item.enName?.includes('Watering Can');
      const step = Math.min(3, Math.floor(p * 5));
      const canX = collecting ? 125 + p * 40 : 48 + step * 53;
      const canY = collecting ? 65 - p * 22 : 32;
      if (collecting) {
        ctx.fillStyle = '#475569';
        ctx.fillRect(71, 87, 166, 6);
      } else {
        for (let i = 0; i < 4; i++) {
          const x = 78 + i * 53;
          ctx.fillStyle = i < p * 5 - 0.3 ? '#4ade80' : '#507256';
          ctx.beginPath();
          ctx.ellipse(x - 4, 79, 7, 4, 0.65, 0, Math.PI * 2);
          ctx.ellipse(x + 5, 77, 7, 4, -0.65, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#b46a4a';
          ctx.fillRect(x - 9, 85, 18, 16);
        }
        ctx.fillStyle = '#bae6fd';
        for (let i = 0; i < 3; i++) {
          ctx.fillRect(canX + 30 + i * 2, 54 + (p * 175 + i * 7) % 20, 2, 5);
        }
      }
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(canX, canY, 23, 16);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.strokeRect(canX - 6, canY + 2, 7, 10);
      ctx.beginPath();
      ctx.moveTo(canX + 21, canY + 12);
      ctx.lineTo(canX + 34, canY + 3);
      ctx.stroke();
      break;
    }

    case 'sortSamples': {
      const colors = ['#fbbf24', '#4ade80', '#c4b5fd'];
      for (let i = 0; i < colors.length; i++) {
        const x = 73 + i * 81;
        ctx.fillStyle = '#263449';
        ctx.fillRect(x - 25, 72, 50, 33);
        ctx.strokeStyle = colors[i];
        ctx.strokeRect(x - 25, 72, 50, 33);
        const slide = Math.max(0, Math.min(1, p * 4 - i));
        ctx.fillStyle = colors[i];
        ctx.beginPath();
        ctx.arc(236 - i * 81 + (x - (236 - i * 81)) * slide, 39 + slide * 49, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'artifact': {
      const store = item.enName === 'Store Artifacts';
      const pieces = store ? 4 : 5;
      for (let i = 0; i < pieces; i++) {
        const targetX = store ? 191 + (i % 2) * 37 : 154;
        const targetY = store ? 49 + Math.floor(i / 2) * 33 : 94 - i * 14;
        const startX = 62 + i * 17;
        const startY = i % 2 ? 67 : 51;
        const slide = Math.max(0, Math.min(1, p * (pieces + 1) - i));
        ctx.strokeStyle = '#475569';
        ctx.strokeRect(targetX - 14, targetY - 7, 28, 14);
        ctx.fillStyle = ['#38bdf8', '#7dd3fc', '#818cf8', '#a78bfa', '#c4b5fd'][i];
        const x = startX + (targetX - startX) * slide;
        const y = startY + (targetY - startY) * slide;
        ctx.beginPath();
        ctx.moveTo(x - 13, y + 6);
        ctx.lineTo(x - 8 - i, y - 6);
        ctx.lineTo(x + 8, y - 6);
        ctx.lineTo(x + 13, y + 6);
        ctx.closePath();
        ctx.fill();
      }
      break;
    }

    case 'waterJug': {
      const transfer = Math.min(1, Math.max(0, p * 1.4 - 0.15));
      for (const [x, level] of [[66, 1 - transfer], [190, transfer]]) {
        ctx.strokeStyle = '#94a3b8';
        ctx.strokeRect(x, 36, 52, 64);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(x + 3, 97 - level * 57, 46, level * 57);
      }
      ctx.strokeStyle = transfer > 0 && transfer < 1 ? '#38bdf8' : '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(118, 52);
      ctx.lineTo(190, 52);
      ctx.stroke();
      ctx.fillStyle = '#f87171';
      ctx.beginPath();
      ctx.arc(154, 85, transfer > 0 ? 7 : 9, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'cleanVent': {
      ctx.fillStyle = '#334155';
      ctx.fillRect(82, 29, 145, 77);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(89, 36, 131, 63);
      for (let i = 0; i < 3; i++) {
        const drag = Math.max(0, p * 4 - i);
        if (drag >= 1) continue;
        const x = 115 + i * 27;
        ctx.fillStyle = ['#cbd5e1', '#a3e635', '#fbbf24'][i];
        ctx.fillRect(x + (245 - x) * drag, 64 - i * 7 + 29 * drag, 12, 9);
      }
      break;
    }

    case 'insertKeys': {
      ctx.fillStyle = '#334155';
      ctx.fillRect(170, 30, 64, 72);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(185, 44, 31, 45);
      const slide = Math.min(1, p * 2);
      ctx.save();
      ctx.translate(200, 66);
      ctx.rotate(Math.max(0, p * 2 - 1) * Math.PI / 2);
      const x = -44 - (1 - slide) * 82;
      ctx.fillStyle = slide === 1 ? '#4ade80' : '#fbbf24';
      ctx.fillRect(x, -5, 44, 10);
      ctx.fillRect(x + 23, 4, 7, 6);
      ctx.fillRect(x + 35, 4, 6, 6);
      ctx.beginPath();
      ctx.arc(x, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }

    case 'mushroomMixup': {
      const mixed = p > 0.3 && p < 0.83;
      if (mixed) {
        ctx.fillStyle = 'rgba(168, 85, 247, 0.26)';
        for (let i = 0; i < 6; i++) {
          ctx.beginPath();
          ctx.arc(42 + 44 * i, 57 + 10 * Math.sin(t * 4 + i), 26, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      const colors = ['#f87171', '#38bdf8', '#fbbf24'];
      for (let i = 0; i < colors.length; i++) {
        const x = 75 + i * 66;
        ctx.fillStyle = colors[(i + (mixed ? 1 : 0)) % colors.length];
        ctx.fillRect(x, 62, 24, 30);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(x + 9, 65, 15, 8);
      }
      ctx.fillStyle = '#e9d5ff';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText(mixed ? 'MUSHROOM MIXUP' : 'ORIGINAL COLORS', 99, 115);
      break;
    }

    case 'weatherNode': {
      const route = [[58, 89], [101, 89], [101, 43], [164, 43], [164, 80], [247, 80]];
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 14;
      ctx.beginPath();
      route.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
      ctx.moveTo(101, 66);
      ctx.lineTo(67, 66);
      ctx.moveTo(164, 61);
      ctx.lineTo(203, 61);
      ctx.lineTo(203, 38);
      ctx.moveTo(211, 80);
      ctx.lineTo(211, 104);
      ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(54, 85, 8, 8);
      ctx.fillRect(243, 76, 8, 8);
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(...route[0]);
      for (let i = 1; i < route.length; i++) {
        const slide = Math.max(0, Math.min(1, p * route.length - i + 1));
        if (slide === 0) break;
        const [x, y] = route[i - 1];
        ctx.lineTo(x + (route[i][0] - x) * slide, y + (route[i][1] - y) * slide);
      }
      ctx.stroke();
      break;
    }

    case 'mushroomDoor': {
      const hits = Math.min(6, Math.floor(p * 8));
      ctx.fillStyle = '#475569';
      const side = hits < 6 ? 58 : Math.max(10, 58 - 170 * (p - 0.75));
      ctx.fillRect(87, 30, side, 70);
      ctx.fillRect(221 - side, 30, side, 70);
      for (let i = hits; i < 6; i++) {
        const x = 104 + (i % 3) * 42;
        const y = 51 + Math.floor(i / 3) * 28;
        ctx.fillStyle = '#e9d5ff';
        ctx.fillRect(x - 3, y, 6, 9);
        ctx.fillStyle = '#c084fc';
        ctx.beginPath();
        ctx.ellipse(x, y, 10, 6, 0, Math.PI, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'burger': {
      const ingredients = ['#eba563', '#864b37', '#ef6464', '#65a30d', '#eba563'];
      ctx.fillStyle = '#64748b';
      ctx.fillRect(101, 107, 106, 5);
      for (let i = 0; i < ingredients.length; i++) {
        const slide = Math.max(0, Math.min(1, p * 6 - i));
        if (slide === 0) break;
        ctx.fillStyle = ingredients[i];
        const y = 33 + (99 - i * 10 - 33) * slide;
        ctx.fillRect(119, y, 70, 9);
      }
      break;
    }

    case 'generic': {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 32px sans-serif';
      ctx.fillText(item.glyph ?? '◆', w / 2, 72, w - 32);
      const name = item.enName ?? item.subtitle ?? item.title ?? '';
      ctx.font = '11px sans-serif';
      ctx.fillStyle = '#cbd5e1';
      let label = name;
      if (ctx.measureText(label).width > w - 32) {
        const characters = [...label];
        do {
          characters.pop();
          label = characters.join('') + '…';
        } while (characters.length && ctx.measureText(label).width > w - 32);
      }
      ctx.fillText(label, w / 2, 91, w - 32);
      ctx.restore();
      ctx.fillStyle = '#334155';
      ctx.fillRect(64, 102, 180, 10);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(64, 102, p * 180, 10);
      break;
    }
  }
}
