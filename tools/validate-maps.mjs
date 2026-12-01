import * as nodeModule from 'node:module';

// Load the browser's .js ES modules without a package.json.
function load(url, context, nextLoad) {
  const format = url.startsWith('file:') && url.endsWith('.js') ? 'module' : context.format;
  return nextLoad(url, { ...context, format });
}

if (nodeModule.registerHooks) {
  nodeModule.registerHooks({ load });
} else {
  const loader = 'data:text/javascript,' + encodeURIComponent(`export ${load.toString()}`);
  if (nodeModule.register) {
    nodeModule.register(loader);
  } else {
    // Node 20.0–20.5 only exposes this hook through the CLI loader option.
    const loaderOption = `--experimental-loader=${loader}`;
    if (!process.execArgv.includes(loaderOption)) {
      const { spawnSync } = await import('node:child_process');
      const { fileURLToPath } = await import('node:url');
      const result = spawnSync(process.execPath, [
        '--no-warnings', loaderOption, fileURLToPath(import.meta.url)
      ], { stdio: 'inherit' });
      if (result.error) throw result.error;
      process.exit(result.status ?? 1);
    }
  }
}

const { maps } = await import('../maps/index.js');
const { previewTypes } = await import('../preview.js');
const { ventArt } = await import('../vent-art.js');
const ventStyles = ['grate', ...Object.keys(ventArt)];

const errors = [];
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isText = value => typeof value === 'string' && value.trim().length > 0;
const shapeNumbers = {
  rect: ['x', 'y'],
  circle: ['cx', 'cy'],
  polygon: [],
  path: []
};
const hotspotKinds = {
  surveillance: ['monitor', 'camera', 'admin', 'vitals', 'doorlog', 'binoculars'],
  features: ['button', 'ladder', 'platform', 'zipline', 'decon', 'spawn', 'door', 'other']
};

function check(condition, path, message) {
  if (!condition) errors.push(`${path}: ${message}`);
  return condition;
}

function record(value, path) {
  return check(isRecord(value), path, 'オブジェクトが必要です') ? value : {};
}

function array(value, path) {
  return check(Array.isArray(value), path, '配列が必要です') ? value : [];
}

function fields(item, keys, path, test = isText, expected = '空でない文字列') {
  for (const key of keys) check(test(item[key]), `${path}.${key}`, `${expected}が必要です`);
}

function uniqueId(id, ids, path) {
  if (!check(isText(id), path, '空でない id が必要です')) return;
  check(!ids.has(id), path, `id「${id}」が重複しています`);
  ids.add(id);
}

function shape(item, path, options = Object.keys(shapeNumbers)) {
  if (!check(options.includes(item.shape), `${path}.shape`, `${options.join(' / ')} のいずれかが必要です`)) return;
  fields(item, shapeNumbers[item.shape], path, Number.isFinite, '数値');
  if (item.shape === 'rect') {
    fields(item, ['width', 'height'], path, value => Number.isFinite(value) && value > 0, '正の数値');
  }
  if (item.shape === 'circle') {
    fields(item, ['r'], path, value => Number.isFinite(value) && value > 0, '正の数値');
  }
  if (item.shape === 'polygon') fields(item, ['points'], path);
  if (item.shape === 'path') fields(item, ['d'], path);
}

function validateMap(value, path) {
  const map = record(value, path);
  fields(map, ['name', 'nameJa', 'badge'], path);
  if ('ventStyle' in map) {
    check(ventStyles.includes(map.ventStyle), `${path}.ventStyle`, `${ventStyles.join(' / ')} のいずれかが必要です`);
  }

  const viewBox = record(map.viewBox, `${path}.viewBox`);
  fields(viewBox, ['width', 'height'], `${path}.viewBox`, value => Number.isFinite(value) && value > 0, '正の数値');
  function point(x, y, at) {
    check(Number.isFinite(x) && Number.isFinite(y) && x >= 0 && y >= 0 &&
      x <= viewBox.width && y <= viewBox.height, at, `座標 (${x}, ${y}) が viewBox の外か不正です`);
  }

  const theme = record(map.theme, `${path}.theme`);
  fields(theme, ['inner', 'outer'], `${path}.theme`);
  fields(theme, ['stars', 'grid'], `${path}.theme`, value => typeof value === 'boolean', '真偽値');

  const geometry = record(map.geometry, `${path}.geometry`);
  const roomIds = new Set();
  const rooms = array(geometry.rooms, `${path}.geometry.rooms`);
  for (const [index, entry] of rooms.entries()) {
    const at = `${path}.geometry.rooms[${index}]`;
    const room = record(entry, at);
    uniqueId(room.id, roomIds, `${at}.id`);
    fields(room, ['name', 'enName'], at);
    fields(room, ['labelX', 'labelY'], at, Number.isFinite, '数値');
    if ('subLabelY' in room) fields(room, ['subLabelY'], at, Number.isFinite, '数値');
    shape(room, at);
  }

  function roomReference(item, at) {
    if ('roomId' in item) check(roomIds.has(item.roomId), `${at}.roomId`, `部屋「${item.roomId}」が存在しません`);
  }

  const corridors = array(geometry.corridors, `${path}.geometry.corridors`);
  const decor = array(geometry.decor, `${path}.geometry.decor`);
  for (const [key, entries] of Object.entries({ corridors, decor })) {
    for (const [index, entry] of entries.entries()) {
      const at = `${path}.geometry.${key}[${index}]`;
      const item = record(entry, at);
      shape(item, at);
      if (key === 'decor') roomReference(item, at);
    }
  }

  const itemIds = new Set();
  const vents = new Map();
  let populated = rooms.length + corridors.length + decor.length > 0;
  for (const key of ['tasks', 'sabotages', 'surveillance', 'features', 'vents']) {
    const items = array(map[key], `${path}.${key}`);
    populated ||= items.length > 0;
    for (const [index, entry] of items.entries()) {
      const at = `${path}.${key}[${index}]`;
      const item = record(entry, at);
      uniqueId(item.id, itemIds, `${at}.id`);
      roomReference(item, at);
      if ('preview' in item) check(previewTypes.has(item.preview), `${at}.preview`, `型「${item.preview}」が存在しません`);

      if (key in hotspotKinds) {
        fields(item, ['title', 'subtitle', 'badge', 'description'], at);
        const kinds = hotspotKinds[key];
        check(kinds.includes(item.kind), `${at}.kind`, `${kinds.join(' / ')} のいずれかが必要です`);
        if ('propType' in item) {
          check(kinds.includes(item.propType), `${at}.propType`, 'この配列で使用できる kind が必要です');
        }
        if ('propX' in item || 'propY' in item) point(item.propX, item.propY, `${at}.propX / propY`);
        for (const detail of array(item.details, `${at}.details`)) {
          check(isText(detail), `${at}.details`, '空でない文字列が必要です');
        }
        shape(item, at, ['rect', 'circle']);
        if (item.shape === 'rect') {
          point(item.x, item.y, at);
          point(item.x + item.width, item.y + item.height, `${at} 右下`);
        } else if (item.shape === 'circle') {
          point(item.cx - item.r, item.cy - item.r, `${at} 左上`);
          point(item.cx + item.r, item.cy + item.r, `${at} 右下`);
        }
        continue;
      }

      point(item.x, item.y, at);
      if (key === 'vents') {
        fields(item, ['room'], at);
        const connects = array(item.connects, `${at}.connects`);
        vents.set(item.id, { at, connects });
        continue;
      }

      fields(item, ['room', 'name', 'enName', 'glyph', 'tip'], at);
      if (key === 'tasks') {
        fields(item, ['type', 'description'], at);
        fields(item, ['visual'], at, value => typeof value === 'boolean', '真偽値');
      } else {
        fields(item, ['category', 'effect', 'howToFix'], at);
        fields(item, ['critical', 'isDoor'], at, value => typeof value === 'boolean', '真偽値');
        if ('timer' in item) fields(item, ['timer'], at, value => Number.isInteger(value) && value > 0, '正の整数');
        fields(item, ['previewLabel', 'previewHint'].filter(field => field in item), at);
      }
    }
  }

  for (const [id, { at, connects }] of vents) {
    const targets = new Set();
    for (const peerId of connects) {
      uniqueId(peerId, targets, `${at}.connects`);
      check(peerId !== id, `${at}.connects`, '自分自身には接続できません');
      if (check(vents.has(peerId), `${at}.connects`, `ベント「${peerId}」が存在しません`)) {
        check(vents.get(peerId).connects.includes(id), `${at}.connects`, `「${peerId}」から「${id}」への接続がありません`);
      }
    }
  }

  if ('ventNetworks' in map) {
    const networks = array(map.ventNetworks, `${path}.ventNetworks`);
    const networkIds = new Set();
    for (const [index, entry] of networks.entries()) {
      const at = `${path}.ventNetworks[${index}]`;
      const network = record(entry, at);
      uniqueId(network.id, networkIds, `${at}.id`);
      fields(network, ['label'], at);
      for (const id of array(network.ventIds, `${at}.ventIds`)) {
        check(vents.has(id), `${at}.ventIds`, `ベント「${id}」が存在しません`);
      }
    }
  }

  if (populated || 'rules' in map) {
    const at = `${path}.rules`;
    const rules = record(map.rules, at);
    fields(rules, ['emergencyButton', 'criticalSabotages'], at);
    for (const note of array(rules.notes, `${at}.notes`)) {
      check(isText(note), `${at}.notes`, '空でない文字列が必要です');
    }
  }
}

const mapIds = new Set();
for (const [index, map] of maps.entries()) {
  const path = isText(map?.id) ? map.id : `maps[${index}]`;
  uniqueId(map?.id, mapIds, `${path}.id`);
  validateMap(map, path);
}
if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`${maps.length} マップの検査に合格しました（${maps.map(map => map.id).join(', ')}）。`);
}
