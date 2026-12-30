import { AboutHero } from '../components/about/AboutHero';
import { AboutStatsStrip } from '../components/about/AboutStatsStrip';
import { OurStorySection } from '../components/about/OurStorySection';
import { AboutValuesSection } from '../components/about/AboutValuesSection';
import { BulkOrdersSection } from '../components/about/BulkOrdersSection';
import { ParlourIdentityCard } from '../components/about/ParlourIdentityCard';

export function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStatsStrip />
      <OurStorySection />
      <AboutValuesSection />
      <BulkOrdersSection />
      <ParlourIdentityCard />
    </>
  );
}
