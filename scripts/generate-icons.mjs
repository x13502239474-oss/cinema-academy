import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function renderCinemaIcon(size) {
  const pixels = Buffer.alloc(size * size * 4);
  const bg = [7, 11, 20];
  const surface = [13, 20, 34];
  const gold = [212, 175, 95];
  const silver = [241, 244, 249];

  const cx = size / 2;
  const cy = size * 0.48;
  const outerR = size * 0.30;
  const ringThick = Math.max(3, size * 0.022);
  const hubR = size * 0.065;
  const holeDist = size * 0.165;
  const holeR = size * 0.045;
  const pad = size * 0.09;
  const borderW = Math.max(2, size * 0.012);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      let col = bg;

      const inInnerFrame = x >= pad && x <= size - pad && y >= pad && y <= size - pad;
      if (inInnerFrame) {
        col = surface;
        const onBorder =
          x < pad + borderW ||
          x > size - pad - borderW ||
          y < pad + borderW ||
          y > size - pad - borderW;
        if (onBorder) col = [108, 92, 56];
      }

      // Film sprockets left & right
      const sprocketLeft = x >= size * 0.125 && x <= size * 0.165;
      const sprocketRight = x >= size * 0.835 && x <= size * 0.875;
      if ((sprocketLeft || sprocketRight) && y >= size * 0.18 && y <= size * 0.82) {
        const mod = (y - size * 0.18) % (size * 0.11);
        if (mod < size * 0.055) {
          col = [125, 106, 65];
        }
      }

      // Reel circle
      const dx = x - cx;
      const dy = y - cy;
      const d = Math.hypot(dx, dy);

      if (d <= outerR) {
        col = bg;
        if (Math.abs(d - outerR) <= ringThick) {
          col = gold;
        } else if (Math.abs(d - outerR * 0.72) <= Math.max(1.2, size * 0.005)) {
          const angle = Math.atan2(dy, dx);
          if (Math.sin(angle * 16) > 0) col = silver;
        } else if (d <= hubR) {
          col = gold;
        } else {
          for (let k = 0; k < 5; k++) {
            const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
            const hx = cx + Math.cos(a) * holeDist;
            const hy = cy + Math.sin(a) * holeDist;
            const hd = Math.hypot(x - hx, y - hy);
            if (hd <= holeR) {
              col = surface;
              if (Math.abs(hd - holeR) <= Math.max(1.5, size * 0.007)) {
                col = gold;
              }
            }
          }
        }
      }

      // Subtle gold bar accent below reel
      if (
        y >= size * 0.835 &&
        y <= size * 0.855 &&
        x >= size * 0.30 &&
        x <= size * 0.70
      ) {
        col = gold;
      }

      pixels[idx] = col[0];
      pixels[idx + 1] = col[1];
      pixels[idx + 2] = col[2];
      pixels[idx + 3] = 255;
    }
  }

  const rawRows = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) {
    rawRows[y * (size * 4 + 1)] = 0;
    pixels.copy(rawRows, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = zlib.deflateSync(rawRows, { level: 9 });
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    sig,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

const outDir = path.resolve(process.cwd(), 'public', 'icons');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'icon-192.png'), renderCinemaIcon(192));
fs.writeFileSync(path.join(outDir, 'icon-512.png'), renderCinemaIcon(512));
fs.writeFileSync(path.join(outDir, 'apple-touch-icon.png'), renderCinemaIcon(180));
console.log('Generated PWA PNG icons in', outDir);
