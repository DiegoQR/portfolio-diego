import { Buffer } from 'node:buffer';
import { mkdirSync, writeFileSync, writeSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const width = 1200;
const height = 630;
const pixels = Buffer.alloc(width * height * 3);
const colors = {
  ink: [17, 27, 46],
  grid: [25, 42, 64],
  frame: [58, 78, 100],
  muted: [158, 177, 192],
  paper: [242, 235, 221],
  teal: [69, 214, 192],
  orange: [232, 121, 82],
};

const glyphs = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01111', '10000', '10000', '10111', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  J: ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '10101', '01010'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  ',': ['00000', '00000', '00000', '00000', '00110', '00100', '01000'],
  '.': ['00000', '00000', '00000', '00000', '00000', '00110', '00110'],
  '/': ['00001', '00010', '00010', '00100', '01000', '01000', '10000'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};

function setPixel(x, y, color) {
  if (x < 0 || x >= width || y < 0 || y >= height) return;
  const offset = (y * width + x) * 3;
  pixels[offset] = color[0];
  pixels[offset + 1] = color[1];
  pixels[offset + 2] = color[2];
}

function drawRect(x, y, rectWidth, rectHeight, color) {
  for (let row = y; row < y + rectHeight; row += 1) {
    for (let column = x; column < x + rectWidth; column += 1) setPixel(column, row, color);
  }
}

function drawLine(x1, y1, x2, y2, color) {
  let x = Math.round(x1);
  let y = Math.round(y1);
  const targetX = Math.round(x2);
  const targetY = Math.round(y2);
  const distanceX = Math.abs(targetX - x);
  const stepX = x < targetX ? 1 : -1;
  const distanceY = -Math.abs(targetY - y);
  const stepY = y < targetY ? 1 : -1;
  let error = distanceX + distanceY;

  while (true) {
    setPixel(x, y, color);
    if (x === targetX && y === targetY) break;
    const doubledError = 2 * error;
    if (doubledError >= distanceY) {
      error += distanceY;
      x += stepX;
    }
    if (doubledError <= distanceX) {
      error += distanceX;
      y += stepY;
    }
  }
}

function drawCircle(centerX, centerY, radius, color, filled = false) {
  const innerRadius = Math.max(0, radius - 1);
  for (let y = -radius; y <= radius; y += 1) {
    for (let x = -radius; x <= radius; x += 1) {
      const distance = x * x + y * y;
      if (distance <= radius * radius && (filled || distance >= innerRadius * innerRadius)) {
        setPixel(centerX + x, centerY + y, color);
      }
    }
  }
}

function drawEllipse(centerX, centerY, radiusX, radiusY, angle, color, start = 0, end = Math.PI * 2) {
  const steps = Math.ceil((end - start) * 420);
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  let previousPoint;

  for (let index = 0; index <= steps; index += 1) {
    const theta = start + ((end - start) * index) / steps;
    const ellipseX = radiusX * Math.cos(theta);
    const ellipseY = radiusY * Math.sin(theta);
    const point = {
      x: centerX + ellipseX * cosine - ellipseY * sine,
      y: centerY + ellipseX * sine + ellipseY * cosine,
    };
    if (previousPoint) drawLine(previousPoint.x, previousPoint.y, point.x, point.y, color);
    previousPoint = point;
  }
}

function drawText(text, x, y, scale, color) {
  for (const character of text) {
    const glyph = glyphs[character === 'Ñ' ? 'N' : character];
    if (!glyph) throw new Error(`Unsupported preview-image character: ${character}`);

    if (character === 'Ñ') {
      drawLine(x + scale, y - scale, x + scale * 2, y - scale * 2, color);
      drawLine(x + scale * 2, y - scale * 2, x + scale * 4, y - scale, color);
    }
    glyph.forEach((row, rowIndex) => {
      [...row].forEach((pixel, columnIndex) => {
        if (pixel === '1') drawRect(x + columnIndex * scale, y + rowIndex * scale, scale, scale, color);
      });
    });
    x += scale * 6;
  }
}

function pngChunk(type, data) {
  const typeBuffer = Buffer.from(type, 'ascii');
  const chunk = Buffer.alloc(data.length + 12);
  chunk.writeUInt32BE(data.length, 0);
  typeBuffer.copy(chunk, 4);
  data.copy(chunk, 8);
  const crcInput = Buffer.concat([typeBuffer, data]);
  let crc = 0xffffffff;
  for (const byte of crcInput) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  chunk.writeUInt32BE((crc ^ 0xffffffff) >>> 0, data.length + 8);
  return chunk;
}

for (let offset = 0; offset < pixels.length; offset += 3) {
  pixels[offset] = colors.ink[0];
  pixels[offset + 1] = colors.ink[1];
  pixels[offset + 2] = colors.ink[2];
}

for (let x = 48; x <= 812; x += 48) drawLine(x, 54, x, 576, colors.grid);
for (let y = 54; y <= 576; y += 48) drawLine(48, y, 812, y, colors.grid);

drawLine(36, 36, 1164, 36, colors.frame);
drawLine(36, 594, 1164, 594, colors.frame);
drawLine(36, 36, 36, 594, colors.frame);
drawLine(1164, 36, 1164, 594, colors.frame);

drawEllipse(980, 315, 178, 240, 0.32, [41, 74, 100]);
drawEllipse(980, 315, 196, 112, -0.57, colors.teal);
drawEllipse(980, 315, 180, 68, 0.72, [46, 113, 119]);
drawEllipse(980, 315, 190, 132, 0.38, colors.orange, 4.35, 4.8);
drawLine(760, 315, 1164, 315, [41, 74, 100]);
drawLine(980, 56, 980, 574, [41, 74, 100]);
drawCircle(980, 315, 67, [31, 66, 81]);
drawCircle(980, 315, 4, colors.teal, true);
drawCircle(1138, 232, 6, colors.orange, true);
drawCircle(732, 431, 4, colors.paper, true);
drawCircle(1006, 493, 3, colors.teal, true);
drawCircle(817, 127, 3, colors.paper, true);

for (const [x, y] of [[684, 130], [1072, 112], [1120, 420], [762, 520], [1044, 548], [1150, 161]]) {
  drawCircle(x, y, 1, colors.muted, true);
}

drawRect(84, 96, 4, 27, colors.orange);
drawText('PORTFOLIO', 102, 94, 4, colors.teal);
drawText('DIEGO', 84, 205, 14, colors.paper);
drawText('QUIÑONES', 84, 330, 14, colors.paper);
drawRect(84, 475, 46, 3, colors.orange);
drawText('SOFTWARE DEVELOPER', 84, 495, 5, colors.teal);
drawText('COCHABAMBA, BOLIVIA', 84, 558, 3, colors.muted);

const scanlines = Buffer.alloc(height * (width * 3 + 1));
for (let row = 0; row < height; row += 1) {
  const rowOffset = row * (width * 3 + 1);
  scanlines[rowOffset] = 0;
  pixels.copy(scanlines, rowOffset + 1, row * width * 3, (row + 1) * width * 3);
}

const header = Buffer.alloc(13);
header.writeUInt32BE(width, 0);
header.writeUInt32BE(height, 4);
header[8] = 8;
header[9] = 2;

const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  pngChunk('IHDR', header),
  pngChunk('IDAT', deflateSync(scanlines, { level: 9 })),
  pngChunk('IEND', Buffer.alloc(0)),
]);

const outputPath = resolve(dirname(fileURLToPath(import.meta.url)), '../public/og-image.png');
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, png);
writeSync(1, `Generated ${width}×${height} social preview at ${outputPath}\n`);
