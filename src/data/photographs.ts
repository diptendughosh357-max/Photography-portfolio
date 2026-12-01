export type PhotoCategory =
  | "travel"
  | "landscape"
  | "street"
  | "portrait"
  | "architecture"
  | "product"
  | "food"
  | "creative";

export type AspectRatioType = "portrait" | "landscape" | "square" | "wide";

export interface Photograph {
  id: string;
  src: string;
  category: PhotoCategory;
  title?: string;
  description?: string;
  alt: string;
  aspectRatio: AspectRatioType;
  width: number;
  height: number;
  featured: boolean;
  isPlaceholder?: boolean;
  slotLabel?: string;
  dropFolder?: string;
}

export interface CategoryMeta {
  slug: PhotoCategory;
  index: string;
  title: string;
  shortDescription: string;
  dropFolder: string;
  coverPlaceholder: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "travel",
    index: "01",
    title: "Travel",
    shortDescription:
      "Quiet observations, open roads, and passing atmospheres gathered along the way.",
    dropFolder: "public/images/travel/",
    coverPlaceholder: "/placeholders/travel-01.png",
  },
  {
    slug: "landscape",
    index: "02",
    title: "Landscape & Nature",
    shortDescription:
      "Natural light, shifting skies, and organic forms shaped by weather and stillness.",
    dropFolder: "public/images/landscape/",
    coverPlaceholder: "/placeholders/landscape-01.png",
  },
  {
    slug: "street",
    index: "03",
    title: "Street",
    shortDescription:
      "Unscripted everyday intersections, shadow play, and brief human presence.",
    dropFolder: "public/images/street/",
    coverPlaceholder: "/placeholders/street-01.png",
  },
  {
    slug: "portrait",
    index: "04",
    title: "Portrait",
    shortDescription:
      "Natural expressions and quiet character studies shaped by available light.",
    dropFolder: "public/images/portrait/",
    coverPlaceholder: "/placeholders/portrait-01.png",
  },
  {
    slug: "architecture",
    index: "05",
    title: "Architecture",
    shortDescription:
      "Geometry, structural rhythm, surface texture, and light across built forms.",
    dropFolder: "public/images/architecture/",
    coverPlaceholder: "/placeholders/architecture-01.png",
  },
  {
    slug: "product",
    index: "06",
    title: "Product",
    shortDescription:
      "Controlled framing, material detail, and deliberate still-life compositions.",
    dropFolder: "public/images/product/",
    coverPlaceholder: "/placeholders/product-01.png",
  },
  {
    slug: "food",
    index: "07",
    title: "Food",
    shortDescription:
      "Warm textures, tabletop atmosphere, and visual storytelling around culinary craft.",
    dropFolder: "public/images/food/",
    coverPlaceholder: "/placeholders/food-01.png",
  },
  {
    slug: "creative",
    index: "08",
    title: "Creative & Conceptual",
    shortDescription:
      "Visual experiments with perspective, reflections, contrast, and mood.",
    dropFolder: "public/images/creative/",
    coverPlaceholder: "/placeholders/creative-01.png",
  },
];

/**
 * Optional metadata overrides keyed by public image path
 * (e.g. "/images/street/evening-light.jpg").
 * Add entries here if you want to attach an optional title, description,
 * alt text, or featured flag to specific photographs placed in public/images/.
 */
export const PHOTOGRAPH_METADATA_OVERRIDES: Record<
  string,
  Partial<Pick<Photograph, "title" | "description" | "alt" | "featured">>
> = {};

/**
 * Archival placeholder entries displayed only when a category folder under
 * public/images/ does not yet contain original photographs.
 * Kept strictly separate in public/placeholders/ so no stock image is ever
 * presented as Diptendu Ghosh's original work.
 */
export const PLACEHOLDER_HERO: Photograph = {
  id: "placeholder-hero-lead",
  src: "/placeholders/hero-lead.png",
  category: "street",
  alt: "Archival exhibition placeholder waiting for lead photograph in public/images/featured/",
  aspectRatio: "wide",
  width: 1600,
  height: 1000,
  featured: true,
  isPlaceholder: true,
  slotLabel: "LEAD FRAME · PLACEHOLDER",
  dropFolder: "public/images/featured/",
};

export const PLACEHOLDER_PHOTOGRAPHS: Photograph[] = [
  {
    id: "ph-travel-01",
    src: "/placeholders/travel-01.png",
    category: "travel",
    alt: "Travel photography placeholder plate — add original photo to public/images/travel/",
    aspectRatio: "landscape",
    width: 1400,
    height: 933,
    featured: true,
    isPlaceholder: true,
    slotLabel: "TRV — 01",
    dropFolder: "public/images/travel/",
  },
  {
    id: "ph-travel-02",
    src: "/placeholders/travel-02.png",
    category: "travel",
    alt: "Travel photography placeholder plate — add original photo to public/images/travel/",
    aspectRatio: "portrait",
    width: 960,
    height: 1200,
    featured: false,
    isPlaceholder: true,
    slotLabel: "TRV — 02",
    dropFolder: "public/images/travel/",
  },
  {
    id: "ph-landscape-01",
    src: "/placeholders/landscape-01.png",
    category: "landscape",
    alt: "Landscape & Nature photography placeholder plate — add original photo to public/images/landscape/",
    aspectRatio: "landscape",
    width: 1440,
    height: 960,
    featured: true,
    isPlaceholder: true,
    slotLabel: "LND — 01",
    dropFolder: "public/images/landscape/",
  },
  {
    id: "ph-landscape-02",
    src: "/placeholders/landscape-02.png",
    category: "landscape",
    alt: "Landscape & Nature photography placeholder plate — add original photo to public/images/landscape/",
    aspectRatio: "portrait",
    width: 960,
    height: 1200,
    featured: false,
    isPlaceholder: true,
    slotLabel: "LND — 02",
    dropFolder: "public/images/landscape/",
  },
  {
    id: "ph-street-01",
    src: "/placeholders/street-01.png",
    category: "street",
    alt: "Street photography placeholder plate — add original photo to public/images/street/",
    aspectRatio: "portrait",
    width: 960,
    height: 1200,
    featured: true,
    isPlaceholder: true,
    slotLabel: "STR — 01",
    dropFolder: "public/images/street/",
  },
  {
    id: "ph-street-02",
    src: "/placeholders/street-02.png",
    category: "street",
    alt: "Street photography placeholder plate — add original photo to public/images/street/",
    aspectRatio: "landscape",
    width: 1400,
    height: 933,
    featured: false,
    isPlaceholder: true,
    slotLabel: "STR — 02",
    dropFolder: "public/images/street/",
  },
  {
    id: "ph-portrait-01",
    src: "/placeholders/portrait-01.png",
    category: "portrait",
    alt: "Portrait photography placeholder plate — add original photo to public/images/portrait/",
    aspectRatio: "portrait",
    width: 960,
    height: 1200,
    featured: true,
    isPlaceholder: true,
    slotLabel: "PRT — 01",
    dropFolder: "public/images/portrait/",
  },
  {
    id: "ph-portrait-02",
    src: "/placeholders/portrait-02.png",
    category: "portrait",
    alt: "Portrait photography placeholder plate — add original photo to public/images/portrait/",
    aspectRatio: "square",
    width: 1080,
    height: 1080,
    featured: false,
    isPlaceholder: true,
    slotLabel: "PRT — 02",
    dropFolder: "public/images/portrait/",
  },
  {
    id: "ph-architecture-01",
    src: "/placeholders/architecture-01.png",
    category: "architecture",
    alt: "Architecture photography placeholder plate — add original photo to public/images/architecture/",
    aspectRatio: "portrait",
    width: 960,
    height: 1200,
    featured: true,
    isPlaceholder: true,
    slotLabel: "ARC — 01",
    dropFolder: "public/images/architecture/",
  },
  {
    id: "ph-architecture-02",
    src: "/placeholders/architecture-02.png",
    category: "architecture",
    alt: "Architecture photography placeholder plate — add original photo to public/images/architecture/",
    aspectRatio: "landscape",
    width: 1400,
    height: 933,
    featured: false,
    isPlaceholder: true,
    slotLabel: "ARC — 02",
    dropFolder: "public/images/architecture/",
  },
  {
    id: "ph-product-01",
    src: "/placeholders/product-01.png",
    category: "product",
    alt: "Product photography placeholder plate — add original photo to public/images/product/",
    aspectRatio: "square",
    width: 1080,
    height: 1080,
    featured: false,
    isPlaceholder: true,
    slotLabel: "PRD — 01",
    dropFolder: "public/images/product/",
  },
  {
    id: "ph-product-02",
    src: "/placeholders/product-02.png",
    category: "product",
    alt: "Product photography placeholder plate — add original photo to public/images/product/",
    aspectRatio: "landscape",
    width: 1400,
    height: 933,
    featured: false,
    isPlaceholder: true,
    slotLabel: "PRD — 02",
    dropFolder: "public/images/product/",
  },
  {
    id: "ph-food-01",
    src: "/placeholders/food-01.png",
    category: "food",
    alt: "Food photography placeholder plate — add original photo to public/images/food/",
    aspectRatio: "portrait",
    width: 960,
    height: 1200,
    featured: false,
    isPlaceholder: true,
    slotLabel: "FOD — 01",
    dropFolder: "public/images/food/",
  },
  {
    id: "ph-food-02",
    src: "/placeholders/food-02.png",
    category: "food",
    alt: "Food photography placeholder plate — add original photo to public/images/food/",
    aspectRatio: "square",
    width: 1080,
    height: 1080,
    featured: false,
    isPlaceholder: true,
    slotLabel: "FOD — 02",
    dropFolder: "public/images/food/",
  },
  {
    id: "ph-creative-01",
    src: "/placeholders/creative-01.png",
    category: "creative",
    alt: "Creative & Conceptual photography placeholder plate — add original photo to public/images/creative/",
    aspectRatio: "portrait",
    width: 960,
    height: 1200,
    featured: true,
    isPlaceholder: true,
    slotLabel: "CRT — 01",
    dropFolder: "public/images/creative/",
  },
  {
    id: "ph-creative-02",
    src: "/placeholders/creative-02.png",
    category: "creative",
    alt: "Creative & Conceptual photography placeholder plate — add original photo to public/images/creative/",
    aspectRatio: "landscape",
    width: 1400,
    height: 933,
    featured: false,
    isPlaceholder: true,
    slotLabel: "CRT — 02",
    dropFolder: "public/images/creative/",
  },
];
