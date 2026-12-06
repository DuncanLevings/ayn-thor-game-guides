// One-off: generates app/public/icons/*.png (PWA install icons) without image dependencies.
// Design: black background, accent rounded tile with three checklist rows. Run: npx tsx scripts/gen-icons.ts
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const OUT = path.resolve(import.meta.dirname, '../app/public/icons');
const ACCENT = [0x8a, 0xb4, 0xf8];
const DARK = [0x0b, 0x0d, 0x12];

function crc32(buf: Buffer): number {
  let c = ~0;
  for (const b of buf) {
    c ^= b;
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}

function chunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}

function png(size: number, pixel: (x: number, y: number) => number[]): Buffer {
  const raw = Buffer.alloc(size * (size * 3 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 3 + 1)] = 0;
    for (let x = 0; x < size; x++) {
      const [r, g, b] = pixel(x, y);
      const i = y * (size * 3 + 1) + 1 + x * 3;
      raw[i] = r; raw[i + 1] = g; raw[i + 2] = b;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0)),
  ]);
}

function inRoundRect(x: number, y: number, x0: number, y0: number, x1: number, y1: number, r: number): boolean {
  if (x < x0 || x > x1 || y < y0 || y > y1) return false;
  const cx = Math.max(x0 + r, Math.min(x, x1 - r));
  const cy = Math.max(y0 + r, Math.min(y, y1 - r));
  return (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
}

function icon(size: number): Buffer {
  const u = size / 16; // design grid 16×16, content within the maskable safe zone
  return png(size, (x, y) => {
    if (!inRoundRect(x, y, 3 * u, 3 * u, 13 * u, 13 * u, 1.6 * u)) return [0, 0, 0];
    for (const row of [5, 7.5, 10]) {
      const dot = (x - 5.2 * u) ** 2 + (y - (row + 0.5) * u) ** 2 <= (0.55 * u) ** 2;
      const bar = inRoundRect(x, y, 6.6 * u, row * u, 11.2 * u, (row + 1) * u, 0.5 * u);
      if (dot || bar) return DARK;
    }
    return ACCENT;
  });
}

fs.mkdirSync(OUT, { recursive: true });
for (const size of [192, 512]) fs.writeFileSync(path.join(OUT, `icon-${size}.png`), icon(size));
fs.writeFileSync(path.join(OUT, 'icon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect width="16" height="16" fill="#000"/><rect x="3" y="3" width="10" height="10" rx="1.6" fill="#8ab4f8"/><g fill="#0b0d12"><circle cx="5.2" cy="5.5" r=".55"/><circle cx="5.2" cy="8" r=".55"/><circle cx="5.2" cy="10.5" r=".55"/><rect x="6.6" y="5" width="4.6" height="1" rx=".5"/><rect x="6.6" y="7.5" width="4.6" height="1" rx=".5"/><rect x="6.6" y="10" width="4.6" height="1" rx=".5"/></g></svg>\n`);
console.log('icons written to', OUT);
