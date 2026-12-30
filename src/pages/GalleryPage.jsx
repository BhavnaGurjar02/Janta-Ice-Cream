import { useMemo, useState } from 'react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/galleryData';
import { GalleryHero } from '../components/gallery/GalleryHero';
import { GalleryFilterBar } from '../components/gallery/GalleryFilterBar';
import { GalleryGrid } from '../components/gallery/GalleryGrid';
import { GalleryLightbox } from '../components/gallery/GalleryLightbox';
import { GalleryCtaSection } from '../components/gallery/GalleryCtaSection';

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId);
    setLightboxIndex(null);
  };

  return (
    <>
      <GalleryHero />

      <GalleryFilterBar
        categories={GALLERY_CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      <section className="py-12 sm:py-16 bg-pure-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid items={visibleItems} onOpenLightbox={setLightboxIndex} />
        </div>
      </section>

      <GalleryCtaSection />

      <GalleryLightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
