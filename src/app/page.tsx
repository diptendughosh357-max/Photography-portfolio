import { loadPortfolioCollection } from "@/lib/photos";
import { PortfolioExperience } from "@/components/PortfolioExperience";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const collection = loadPortfolioCollection();

  return (
    <PortfolioExperience
      heroPhoto={collection.heroPhoto}
      featuredPhotos={collection.featuredPhotos}
      allPhotos={collection.allPhotos}
      categoryCounts={collection.categoryCounts}
      categoryCovers={collection.categoryCovers}
    />
  );
}
