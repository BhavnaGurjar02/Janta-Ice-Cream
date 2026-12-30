import { HeroSection } from '../components/home/HeroSection';
import { MarqueeRibbon } from '../components/home/MarqueeRibbon';
import { CategoriesSection } from '../components/home/CategoriesSection';
import { SignatureFlavoursSection } from '../components/home/SignatureFlavoursSection';
import { HeritageSection } from '../components/home/HeritageSection';
import { CraftPromiseSection } from '../components/home/CraftPromiseSection';
import { GalleryPreviewSection } from '../components/home/GalleryPreviewSection';
import { CustomerReviewsSection } from '../components/home/CustomerReviewsSection';
import { VisitBannerSection } from '../components/home/VisitBannerSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeRibbon />
      <CategoriesSection />
      <SignatureFlavoursSection />
      <HeritageSection />
      <CraftPromiseSection />
      <GalleryPreviewSection />
      <CustomerReviewsSection />
      <VisitBannerSection />
    </>
  );
}
