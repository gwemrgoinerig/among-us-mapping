const numberPattern = /[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/y;
const spacePattern = /[ \t\r\n]*/y;
const pathArguments = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };

class SvgReader {
  constructor(source) {
    this.source = source;
    this.offset = 0;
  }

  get next() {
    return this.source[this.offset] ?? '';
  }

  space() {
    spacePattern.lastIndex = this.offset;
    spacePattern.exec(this.source);
    this.offset = spacePattern.lastIndex;
  }

  fail(reason) {
    throw new Error(`${reason}（文字 ${this.offset + 1}）`);
  }

  number(separator, flag = false) {
    const start = this.offset;
    this.space();
    if (separator !== 'none' && this.next === ',') {
      this.offset++;
      this.space();
    }
    if (separator === 'required' && start === this.offset) this.fail('座標の間に区切りが必要です');
    if (flag) {
      const value = this.next;
      if (value !== '0' && value !== '1') this.fail('円弧のフラグには 0 または 1 が必要です');
      this.offset++;
      return Number(value);
    }
    numberPattern.lastIndex = this.offset;
    const match = numberPattern.exec(this.source);
    if (!match || !Number.isFinite(Number(match[0]))) this.fail('有限の数値が必要です');
    this.offset = numberPattern.lastIndex;
    return Number(match[0]);
  }
}

export function parsePolygon(source) {
  const reader = new SvgReader(source);
  const points = [];
  reader.space();
  while (reader.next) {
    const x = reader.number(points.length ? 'required' : 'none');
    const y = reader.number('required');
    points.push([x, y]);
    const afterPoint = reader.offset;
    reader.space();
    if (reader.next) reader.offset = afterPoint;
  }
  if (points.length < 3) reader.fail('3 組以上の座標が必要です');
  return { outlines: [points], curved: false };
}

export function parsePath(source) {
  const reader = new SvgReader(source);
  const outlines = [];
  let command = '';
  let point = [0, 0];
  let outline = null;
  let curved = false;
  reader.space();
  if (!/^[Mm]$/.test(reader.next)) reader.fail('パスは M または m で始まる必要があります');

  while (reader.next) {
    const explicit = /[a-z]/i.test(reader.next);
    if (explicit) {
      command = reader.next;
      reader.offset++;
    }
    const type = command.toUpperCase();
    if (!Object.hasOwn(pathArguments, type)) reader.fail('パスのコマンドが不正です');
    if (type === 'Z') {
      // A subsequent drawing command starts at the just-closed subpath's origin.
      if (outline) point = outline[0];
      outline = null;
      command = '';
    } else {
      const args = Array.from({ length: pathArguments[type] }, (_, index) =>
        reader.number(explicit && index === 0 ? 'none' : 'optional', type === 'A' && (index === 3 || index === 4))
      );
      const [x, y] = point;
      const relative = type !== command;
      if (type === 'H') point = [args[0] + (relative ? x : 0), y];
      else if (type === 'V') point = [x, args[0] + (relative ? y : 0)];
      else point = [args.at(-2) + (relative ? x : 0), args.at(-1) + (relative ? y : 0)];
      if (!point.every(Number.isFinite)) reader.fail('パスで計算した座標が不正です');

      if (type === 'M') {
        outline = [point];
        outlines.push(outline);
        command = relative ? 'l' : 'L';
      } else {
        if (!outline) {
          outline = [[x, y]];
          outlines.push(outline);
        }
        outline.push(point);
        if (type !== 'L' && type !== 'H' && type !== 'V') curved = true;
      }
    }
    reader.space();
  }
  return { outlines, curved };
}

function outlineDistance(outlines, x, y, evenOdd) {
  let winding = 0;
  let nearest = Infinity;
  for (const points of outlines) {
    // SVG fills each subpath with an implicit closing segment.
    let [ax, ay] = points.at(-1);
    for (const [bx, by] of points) {
      const dx = bx - ax;
      const dy = by - ay;
      const cross = dx * (y - ay) - dy * (x - ax);
      if (ay <= y && by > y && cross > 0) winding++;
      if (ay > y && by <= y && cross < 0) winding--;
      const lengthSquared = dx * dx + dy * dy;
      const along = lengthSquared ? ((x - ax) * dx + (y - ay) * dy) / lengthSquared : 0;
      const closest = Math.max(0, Math.min(1, along));
      nearest = Math.min(nearest, Math.hypot(x - ax - closest * dx, y - ay - closest * dy));
      ax = bx;
      ay = by;
    }
  }
  const inside = evenOdd ? winding % 2 !== 0 : winding !== 0;
  return inside ? 0 : nearest;
}

export function distanceToRoom(room, outline, x, y) {
  if (room.shape === 'rect') {
    return Math.hypot(Math.max(0, room.x - x, x - room.x - room.width),
      Math.max(0, room.y - y, y - room.y - room.height));
  }
  if (room.shape === 'circle') return Math.max(0, Math.hypot(x - room.cx, y - room.cy) - room.r);
  if (outline && !outline.curved) return outlineDistance(outline.outlines, x, y, room['fill-rule'] === 'evenodd');
}
