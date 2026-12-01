# Diptendu Ghosh — Photography Portfolio

An editorial, exhibition-inspired photography portfolio website for **Diptendu Ghosh**, a photographer based in India exploring mobile photography since 2020.

## Tech Stack

- **Framework**: Next.js (App Router) + React + TypeScript
- **Styling**: Tailwind CSS (`@tailwindcss/postcss`)
- **Animation**: Framer Motion (with `prefers-reduced-motion` support)
- **Icons**: Lucide React
- **Typography**: Self-hosted `Cormorant Garamond`, `Plus Jakarta Sans`, and `JetBrains Mono` via `@fontsource` and `next/font/local`

## Project Structure

```text
├── public/
│   ├── images/                # Place your original photographs here
│   │   ├── featured/          # Lead hero photograph & featured highlights
│   │   ├── travel/
│   │   ├── landscape/
│   │   ├── street/
│   │   ├── portrait/
│   │   ├── architecture/
│   │   ├── product/
│   │   ├── food/
│   │   └── creative/
│   └── placeholders/          # Archival darkroom placeholder plates (kept separate)
├── scripts/
│   └── generate-placeholders.mjs
└── src/
    ├── app/
    │   ├── api/contact/route.ts
    │   ├── globals.css
    │   ├── icon.svg
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── AboutSection.tsx
    │   ├── ContactSection.tsx
    │   ├── CustomCursor.tsx
    │   ├── EquipmentSection.tsx
    │   ├── FeaturedGallery.tsx
    │   ├── Footer.tsx
    │   ├── HeroSection.tsx
    │   ├── InstagramSection.tsx
    │   ├── IntroScreen.tsx
    │   ├── Lightbox.tsx
    │   ├── MasonryGallery.tsx
    │   ├── Navbar.tsx
    │   ├── PhotoFrame.tsx
    │   ├── PhotographyCategories.tsx
    │   ├── PhotographyJourney.tsx
    │   ├── PhotographyPhilosophy.tsx
    │   ├── PortfolioExperience.tsx
    │   └── ScrollProgress.tsx
    ├── data/
    │   ├── photographer.ts    # Bio, journey, philosophy, equipment, links
    │   └── photographs.ts     # Category definitions, overrides & placeholder schema
    └── lib/
        ├── photos.ts          # Automatic folder scanner & image dimension reader
        └── utils.ts
```

## Adding Your Photographs

1. Drop `.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif` files into any folder inside `public/images/`:
   - `public/images/featured/` (the first image becomes the Hero lead photograph)
   - `public/images/travel/`
   - `public/images/landscape/`
   - `public/images/street/`
   - `public/images/portrait/`
   - `public/images/architecture/`
   - `public/images/product/`
   - `public/images/food/`
   - `public/images/creative/`
2. The site automatically detects images placed in these folders, reads their natural dimensions (`width`/`height`) for the masonry layout, preserves original colors/composition, and replaces the archival placeholders for that category.
3. Optional: add custom `title`, `description`, `alt`, or `featured` flags per image path inside `PHOTOGRAPH_METADATA_OVERRIDES` in `src/data/photographs.ts`.

## Running Locally

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production and start the production server:

```bash
npm run build
npm run start
```
