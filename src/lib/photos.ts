import fs from "node:fs";
import path from "node:path";
import {
  CATEGORIES,
  PHOTOGRAPH_METADATA_OVERRIDES,
  PLACEHOLDER_HERO,
  PLACEHOLDER_PHOTOGRAPHS,
  type AspectRatioType,
  type PhotoCategory,
  type Photograph,
} from "@/data/photographs";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function inferAspectRatio(width: number, height: number): AspectRatioType {
  const ratio = width / height;
  if (ratio >= 1.55) return "wide";
  if (ratio >= 1.12) return "landscape";
  if (ratio <= 0.88) return "portrait";
  return "square";
}

/**
 * Reads image dimensions from PNG, JPEG, or WebP headers without external dependencies.
 */
function readImageDimensions(filePath: string): { width: number; height: number } {
  try {
    const fd = fs.openSync(filePath, "r");
    const buf = Buffer.alloc(65536);
    const bytesRead = fs.readSync(fd, buf, 0, buf.length, 0);
    fs.closeSync(fd);

    if (bytesRead < 24) return { width: 1200, height: 1500 };

    // PNG signature
    if (
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47
    ) {
      const width = buf.readUInt32BE(16);
      const height = buf.readUInt32BE(20);
      if (width > 0 && height > 0) return { width, height };
    }

    // WebP RIFF header
    if (
      buf.toString("ascii", 0, 4) === "RIFF" &&
      buf.toString("ascii", 8, 12) === "WEBP"
    ) {
      const chunk = buf.toString("ascii", 12, 16);
      if (chunk === "VP8X" && bytesRead >= 30) {
        const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
        const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
        if (width > 0 && height > 0) return { width, height };
      } else if (chunk === "VP8 " && bytesRead >= 30) {
        const width = buf.readUInt16LE(26) & 0x3fff;
        const height = buf.readUInt16LE(28) & 0x3fff;
        if (width > 0 && height > 0) return { width, height };
      } else if (chunk === "VP8L" && bytesRead >= 25) {
        const b1 = buf[21];
        const b2 = buf[22];
        const b3 = buf[23];
        const b4 = buf[24];
        const width = 1 + (((b2 & 0x3f) << 8) | b1);
        const height = 1 + (((b4 & 0xf) << 10) | (b3 << 2) | ((b2 & 0xc0) >> 6));
        if (width > 0 && height > 0) return { width, height };
      }
    }

    // JPEG SOF markers
    if (buf[0] === 0xff && buf[1] === 0xd8) {
      let offset = 2;
      while (offset + 9 < bytesRead) {
        if (buf[offset] !== 0xff) {
          offset++;
          continue;
        }
        const marker = buf[offset + 1];
        if (
          marker === 0xc0 ||
          marker === 0xc1 ||
          marker === 0xc2 ||
          marker === 0xc3
        ) {
          const height = buf.readUInt16BE(offset + 5);
          const width = buf.readUInt16BE(offset + 7);
          if (width > 0 && height > 0) return { width, height };
        }
        const segLen = buf.readUInt16BE(offset + 2);
        if (segLen < 2) break;
        offset += 2 + segLen;
      }
    }
  } catch {
    // Fallback below if unreadable
  }
  return { width: 1200, height: 1500 };
}

function scanFolder(
  folderName: string,
  category: PhotoCategory,
  defaultFeatured: boolean
): Photograph[] {
  const dirPath = path.join(process.cwd(), "public", "images", folderName);
  if (!fs.existsSync(dirPath)) return [];

  const files = fs
    .readdirSync(dirPath)
    .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const categoryLabel =
    CATEGORIES.find((c) => c.slug === category)?.title ?? category;

  return files.map((file, idx) => {
    const absPath = path.join(dirPath, file);
    const publicSrc = `/images/${folderName}/${file}`;
    const { width, height } = readImageDimensions(absPath);
    const override = PHOTOGRAPH_METADATA_OVERRIDES[publicSrc] ?? {};

    return {
      id: `${folderName}-${idx}-${file}`,
      src: publicSrc,
      category,
      title: override.title,
      description: override.description,
      alt:
        override.alt ??
        `${categoryLabel} photograph by Diptendu Ghosh (${idx + 1})`,
      aspectRatio: inferAspectRatio(width, height),
      width,
      height,
      featured: override.featured ?? defaultFeatured,
      isPlaceholder: false,
    };
  });
}

export interface PortfolioCollection {
  heroPhoto: Photograph;
  featuredPhotos: Photograph[];
  allPhotos: Photograph[];
  categoryCounts: Record<PhotoCategory, number>;
  categoryCovers: Record<PhotoCategory, Photograph>;
  hasRealPhotos: boolean;
}

export function loadPortfolioCollection(): PortfolioCollection {
  const featuredDirPhotos = scanFolder("featured", "street", true);
  const categoryPhotos: Photograph[] = [];

  for (const cat of CATEGORIES) {
    const found = scanFolder(cat.slug, cat.slug, false);
    if (found.length > 0) {
      categoryPhotos.push(...found);
    } else {
      const placeholders = PLACEHOLDER_PHOTOGRAPHS.filter(
        (p) => p.category === cat.slug
      );
      categoryPhotos.push(...placeholders);
    }
  }

  const realCategoryPhotos = categoryPhotos.filter((p) => !p.isPlaceholder);
  const hasRealPhotos =
    featuredDirPhotos.length > 0 || realCategoryPhotos.length > 0;

  const heroPhoto = featuredDirPhotos[0] ?? PLACEHOLDER_HERO;

  const explicitFeatured = [
    ...featuredDirPhotos,
    ...categoryPhotos.filter((p) => p.featured),
  ];

  // Ensure featured gallery always has a curated asymmetric spread (6 items)
  const featuredPhotos =
    explicitFeatured.length > 0
      ? explicitFeatured.slice(0, 6)
      : PLACEHOLDER_PHOTOGRAPHS.filter((p) => p.featured).slice(0, 6);

  const categoryCounts = {} as Record<PhotoCategory, number>;
  const categoryCovers = {} as Record<PhotoCategory, Photograph>;

  for (const cat of CATEGORIES) {
    const items = categoryPhotos.filter((p) => p.category === cat.slug);
    const realCount = items.filter((p) => !p.isPlaceholder).length;
    categoryCounts[cat.slug] = realCount > 0 ? realCount : items.length;
    categoryCovers[cat.slug] = items[0];
  }

  return {
    heroPhoto,
    featuredPhotos,
    allPhotos: categoryPhotos,
    categoryCounts,
    categoryCovers,
    hasRealPhotos,
  };
}
