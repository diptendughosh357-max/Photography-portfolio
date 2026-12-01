import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const ROOT = process.cwd();
const PLACEHOLDERS_DIR = path.join(ROOT, "public", "placeholders");
const IMAGES_DIR = path.join(ROOT, "public", "images");

const CATEGORIES = [
  "featured",
  "travel",
  "landscape",
  "street",
  "portrait",
  "architecture",
  "product",
  "food",
  "creative",
];

// Create the public/images/<category> folders with .gitkeep
for (const cat of CATEGORIES) {
  const dir = path.join(IMAGES_DIR, cat);
  fs.mkdirSync(dir, { recursive: true });
  const keepFile = path.join(dir, ".gitkeep");
  if (!fs.existsSync(keepFile)) {
    fs.writeFileSync(keepFile, "");
  }
}

fs.mkdirSync(PLACEHOLDERS_DIR, { recursive: true });

// Pure-Node PNG encoder with CRC32
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  const combined = Buffer.concat([typeBuf, data]);
  crcBuf.writeUInt32BE(crc32(combined), 0);
  return Buffer.concat([len, combined, crcBuf]);
}

function encodePNG(width, height, rgbBuffer) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB color type
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 3;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0; // filter type 0
    rgbBuffer.copy(raw, rowStart + 1, y * stride, (y + 1) * stride);
  }

  const compressed = zlib.deflateSync(raw, { level: 6 });

  return Buffer.concat([
    signature,
    makeChunk("IHDR", ihdr),
    makeChunk("IDAT", compressed),
    makeChunk("IEND", Buffer.alloc(0)),
  ]);
}

// Deterministic PRNG for organic silver-halide film grain
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clampByte(v) {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

/**
 * Renders an atmospheric darkroom study plate with subtle chiaroscuro light,
 * organic film grain, and hairline optical framing lines.
 */
function generatePlate({
  filename,
  width,
  height,
  base,
  glow,
  accent,
  cx,
  cy,
  radius,
  diagonal,
  seed,
}) {
  const buf = Buffer.alloc(width * height * 3);
  const rand = mulberry32(seed);
  const margin = Math.max(18, Math.round(Math.min(width, height) * 0.045));

  for (let y = 0; y < height; y++) {
    const ny = y / height;
    for (let x = 0; x < width; x++) {
      const nx = x / width;
      const idx = (y * width + x) * 3;

      // Primary light pool (elliptical chiaroscuro falloff)
      const dx = (nx - cx) / radius;
      const dy = (ny - cy) / (radius * 1.15);
      const distSq = dx * dx + dy * dy;
      const light = Math.exp(-distSq * 1.9);

      // Secondary directional light wash
      const dirWash = Math.max(
        0,
        1 - Math.abs(nx * diagonal.x + ny * diagonal.y - diagonal.offset) * 1.65
      );
      const secondary = Math.pow(dirWash, 2.2) * 0.45;

      // Vignette darkening toward edges
      const vx = (nx - 0.5) * 2;
      const vy = (ny - 0.5) * 2;
      const vignette = 1 - Math.min(0.65, (vx * vx + vy * vy) * 0.38);

      // Subtle organic film grain
      const grain = (rand() - 0.5) * 9.5;

      let r =
        (base[0] + glow[0] * light + accent[0] * secondary) * vignette + grain;
      let g =
        (base[1] + glow[1] * light + accent[1] * secondary) * vignette + grain;
      let b =
        (base[2] + glow[2] * light + accent[2] * secondary) * vignette + grain;

      // Subtle architectural hairline frame inside the plate
      const onBorderX =
        (x === margin || x === width - 1 - margin) &&
        y >= margin &&
        y <= height - 1 - margin;
      const onBorderY =
        (y === margin || y === height - 1 - margin) &&
        x >= margin &&
        x <= width - 1 - margin;

      if (onBorderX || onBorderY) {
        r = r * 0.72 + 220 * 0.28;
        g = g * 0.72 + 210 * 0.28;
        b = b * 0.72 + 195 * 0.28;
      }

      // Subtle center rule / viewfinder tick marks
      const midX = Math.floor(width / 2);
      const midY = Math.floor(height / 2);
      const isCenterCross =
        (Math.abs(x - midX) <= 10 && y === midY) ||
        (Math.abs(y - midY) <= 10 && x === midX);

      if (isCenterCross) {
        r = r * 0.65 + 200 * 0.35;
        g = g * 0.65 + 169 * 0.35;
        b = b * 0.65 + 126 * 0.35;
      }

      buf[idx] = clampByte(r);
      buf[idx + 1] = clampByte(g);
      buf[idx + 2] = clampByte(b);
    }
  }

  const png = encodePNG(width, height, buf);
  fs.writeFileSync(path.join(PLACEHOLDERS_DIR, filename), png);
}

const plates = [
  {
    filename: "hero-lead.png",
    width: 1600,
    height: 1000,
    base: [10, 10, 12],
    glow: [58, 48, 38],
    accent: [28, 32, 38],
    cx: 0.64,
    cy: 0.44,
    radius: 0.42,
    diagonal: { x: 0.7, y: 0.35, offset: 0.62 },
    seed: 101,
  },
  {
    filename: "travel-01.png",
    width: 1400,
    height: 933,
    base: [11, 14, 18],
    glow: [52, 64, 78],
    accent: [76, 56, 38],
    cx: 0.56,
    cy: 0.48,
    radius: 0.45,
    diagonal: { x: 0.4, y: 0.85, offset: 0.55 },
    seed: 201,
  },
  {
    filename: "travel-02.png",
    width: 960,
    height: 1200,
    base: [14, 13, 12],
    glow: [68, 55, 42],
    accent: [34, 42, 48],
    cx: 0.45,
    cy: 0.38,
    radius: 0.42,
    diagonal: { x: 0.8, y: 0.3, offset: 0.5 },
    seed: 202,
  },
  {
    filename: "landscape-01.png",
    width: 1440,
    height: 960,
    base: [10, 15, 13],
    glow: [46, 62, 54],
    accent: [64, 58, 44],
    cx: 0.5,
    cy: 0.52,
    radius: 0.48,
    diagonal: { x: 0.15, y: 0.95, offset: 0.48 },
    seed: 301,
  },
  {
    filename: "landscape-02.png",
    width: 960,
    height: 1200,
    base: [12, 14, 16],
    glow: [54, 62, 58],
    accent: [42, 46, 38],
    cx: 0.52,
    cy: 0.42,
    radius: 0.44,
    diagonal: { x: 0.5, y: 0.7, offset: 0.6 },
    seed: 302,
  },
  {
    filename: "street-01.png",
    width: 960,
    height: 1200,
    base: [10, 10, 11],
    glow: [74, 70, 64],
    accent: [35, 34, 32],
    cx: 0.38,
    cy: 0.42,
    radius: 0.34,
    diagonal: { x: 0.85, y: 0.45, offset: 0.58 },
    seed: 401,
  },
  {
    filename: "street-02.png",
    width: 1400,
    height: 933,
    base: [11, 11, 12],
    glow: [66, 58, 48],
    accent: [40, 40, 44],
    cx: 0.68,
    cy: 0.5,
    radius: 0.38,
    diagonal: { x: 0.75, y: 0.5, offset: 0.7 },
    seed: 402,
  },
  {
    filename: "portrait-01.png",
    width: 960,
    height: 1200,
    base: [14, 11, 10],
    glow: [74, 56, 44],
    accent: [38, 30, 26],
    cx: 0.5,
    cy: 0.36,
    radius: 0.36,
    diagonal: { x: 0.65, y: 0.6, offset: 0.52 },
    seed: 501,
  },
  {
    filename: "portrait-02.png",
    width: 1080,
    height: 1080,
    base: [12, 11, 11],
    glow: [64, 54, 48],
    accent: [30, 28, 30],
    cx: 0.46,
    cy: 0.42,
    radius: 0.4,
    diagonal: { x: 0.5, y: 0.75, offset: 0.5 },
    seed: 502,
  },
  {
    filename: "architecture-01.png",
    width: 960,
    height: 1200,
    base: [12, 13, 15],
    glow: [56, 58, 62],
    accent: [32, 34, 38],
    cx: 0.35,
    cy: 0.3,
    radius: 0.46,
    diagonal: { x: 0.9, y: 0.25, offset: 0.45 },
    seed: 601,
  },
  {
    filename: "architecture-02.png",
    width: 1400,
    height: 933,
    base: [13, 13, 14],
    glow: [62, 60, 56],
    accent: [26, 28, 32],
    cx: 0.62,
    cy: 0.45,
    radius: 0.42,
    diagonal: { x: 0.25, y: 0.9, offset: 0.55 },
    seed: 602,
  },
  {
    filename: "product-01.png",
    width: 1080,
    height: 1080,
    base: [9, 9, 10],
    glow: [68, 62, 54],
    accent: [30, 28, 25],
    cx: 0.5,
    cy: 0.46,
    radius: 0.32,
    diagonal: { x: 0.6, y: 0.6, offset: 0.54 },
    seed: 701,
  },
  {
    filename: "product-02.png",
    width: 1400,
    height: 933,
    base: [10, 10, 11],
    glow: [58, 56, 52],
    accent: [36, 32, 28],
    cx: 0.42,
    cy: 0.48,
    radius: 0.36,
    diagonal: { x: 0.7, y: 0.5, offset: 0.52 },
    seed: 702,
  },
  {
    filename: "food-01.png",
    width: 960,
    height: 1200,
    base: [15, 11, 9],
    glow: [78, 56, 34],
    accent: [42, 30, 22],
    cx: 0.52,
    cy: 0.44,
    radius: 0.38,
    diagonal: { x: 0.5, y: 0.75, offset: 0.54 },
    seed: 801,
  },
  {
    filename: "food-02.png",
    width: 1080,
    height: 1080,
    base: [14, 11, 10],
    glow: [70, 52, 36],
    accent: [36, 28, 22],
    cx: 0.48,
    cy: 0.5,
    radius: 0.4,
    diagonal: { x: 0.65, y: 0.55, offset: 0.56 },
    seed: 802,
  },
  {
    filename: "creative-01.png",
    width: 960,
    height: 1200,
    base: [12, 10, 15],
    glow: [58, 46, 68],
    accent: [72, 54, 42],
    cx: 0.55,
    cy: 0.4,
    radius: 0.38,
    diagonal: { x: 0.8, y: 0.45, offset: 0.6 },
    seed: 901,
  },
  {
    filename: "creative-02.png",
    width: 1400,
    height: 933,
    base: [11, 12, 15],
    glow: [52, 56, 68],
    accent: [68, 52, 44],
    cx: 0.44,
    cy: 0.52,
    radius: 0.42,
    diagonal: { x: 0.4, y: 0.8, offset: 0.58 },
    seed: 902,
  },
];

for (const plate of plates) {
  generatePlate(plate);
}

console.log(
  `Generated ${plates.length} archival darkroom placeholder plates in public/placeholders/`
);
