# Adding Your Photographs

Place your original photographs into the matching folder inside `public/images/`:

- `public/images/featured/` — Lead hero photograph and selected featured highlights
- `public/images/travel/` — Travel Photography
- `public/images/landscape/` — Landscape & Nature Photography
- `public/images/street/` — Street Photography
- `public/images/portrait/` — Portrait Photography
- `public/images/architecture/` — Architecture Photography
- `public/images/product/` — Product Photography
- `public/images/food/` — Food Photography
- `public/images/creative/` — Creative & Conceptual Photography

## Automatic Loading & Optional Metadata

1. **Drop-in auto-discovery**: Simply placing `.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif` files into any folder above automatically displays them on the site and replaces the placeholder plates for that folder. Original colors and compositions are preserved without filters.
2. **Optional titles, captions, or ordering**: Edit `src/data/photographs.ts` (`PHOTOGRAPH_METADATA_OVERRIDES` or `CURATED_PHOTOGRAPHS`) to attach optional `title`, `description`, `alt`, or `featured` flags by image path (e.g. `"/images/street/morning-walk.jpg"`).
