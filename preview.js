// 詳細ダイアログ用のアニメーションプレビュー（タスク・妨害・監視設備・ベントの実演）

let rafId = null;
let startTime = 0;

export const previewTypes = new Set([
  'card', 'wiring', 'garbage', 'transfer', 'asteroids', 'chart', 'steering',
  'o2filter', 'shields', 'fuel', 'divert', 'calibrate', 'align', 'reactorTask',
  'manifolds', 'scan', 'sample', 'sabLights', 'sabComms', 'critical', 'sabDoor',
  'camera', 'admin', 'vent', 'generic', 'keypad', 'switches', 'doorManual', 'vitals',
  'doorlog', 'binoculars', 'ladder', 'platform', 'zipline', 'decon', 'button'
]);

function resolvePreviewType({ id, preview, critical, timer }) {
  if (preview) return previewTypes.has(preview) ? preview : 'generic';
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

export function startPreview(canvas, item) {
  stopPreview();
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const type = resolvePreviewType(item);
  startTime = performance.now();

  const render = (now) => {
    const t = ((now - startTime) / 1000) % 4; // 4-second seamless loop
    const p = t / 4; // 0..1

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, w, h);

    drawScene(ctx, w, h, type, t, p, item);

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

function drawScene(ctx, w, h, type, t, p, item) {
  switch (type) {
    case 'card': {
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
      // Vent grate + impostor hopping in & out
      ctx.fillStyle = '#334155';
      ctx.fillRect(54, 72, 46, 24);
      ctx.fillRect(208, 72, 46, 24);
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
      for (let i = 0; i < 5; i++) {
        const x = 63 + i * 40;
        const on = p * 6 > i + 1;
        ctx.fillStyle = '#334155';
        ctx.fillRect(x, 36, 22, 68);
        ctx.fillStyle = on ? '#4ade80' : '#f87171';
        ctx.fillRect(x + 3, on ? 42 : 82, 16, 16);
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

    case 'generic': {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 32px sans-serif';
      ctx.fillText(item.glyph ?? '◆', w / 2, 72, w - 32);
      ctx.restore();
      ctx.fillStyle = '#334155';
      ctx.fillRect(64, 93, 180, 10);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(64, 93, p * 180, 10);
      break;
    }
  }
}
