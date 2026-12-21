import { useMemo, useState } from 'react';
import { SearchX } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/menuData';
import { MenuHero } from '../components/menu/MenuHero';
import { MenuCategoryBar } from '../components/menu/MenuCategoryBar';
import { MenuSectionBlock } from '../components/menu/MenuSectionBlock';
import { MenuFooterNote } from '../components/menu/MenuFooterNote';
import { Button } from '../components/ui/Button';

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showGujarati, setShowGujarati] = useState(true);

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return MENU_CATEGORIES.filter((cat) =>
      activeCategory === 'all' ? true : cat.id === activeCategory
    )
      .map((cat) => {
        if (!query) return cat;

        const categoryMatches =
          cat.title.toLowerCase().includes(query) ||
          cat.gujaratiTitle.toLowerCase().includes(query);

        const items = categoryMatches
          ? cat.items
          : cat.items.filter(
              (item) =>
                item.name.toLowerCase().includes(query) ||
                item.gujarati.toLowerCase().includes(query)
            );

        return { ...cat, items };
      })
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, searchQuery]);

  const handleSelectCategory = (categoryId) => {
    setActiveCategory(categoryId);
    window.scrollTo({ top: 240, behavior: 'smooth' });
  };

  return (
    <>
      <MenuHero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showGujarati={showGujarati}
        onToggleGujarati={() => setShowGujarati((prev) => !prev)}
      />

      <MenuCategoryBar
        categories={MENU_CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      <section className="py-12 sm:py-16 bg-vanilla-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category) => (
              <MenuSectionBlock
                key={category.id}
                category={category}
                showGujarati={showGujarati}
              />
            ))
          ) : (
            <div className="mx-auto max-w-lg rounded-[2rem] bg-pure-white p-10 text-center border border-chocolate-brown/8 shadow-[var(--shadow-soft)]">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ice-cream-peach/75 text-chocolate-brown">
                <SearchX className="h-6 w-6" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-chocolate-brown">
                No matching items found
              </h2>
              <p className="mt-2 text-sm text-chocolate-brown/72">
                We couldn&apos;t find &ldquo;{searchQuery}&rdquo; in this view. Try
                another keyword or browse all categories.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      <MenuFooterNote />
    </>
  );
}
