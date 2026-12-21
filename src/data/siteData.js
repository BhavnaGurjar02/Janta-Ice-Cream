export const BRAND = {
  name: 'Janta Ice Cream',
  tagline: 'Since 1995',
  established: '1995',
  // Place the original logo image at public/images/brand/janta-logo.png
  // and flip hasLogoFile to true to display it across Navbar & Footer.
  logoPath: '/images/brand/janta-logo.png',
  hasLogoFile: false,
  shortDescription:
    'Handcrafted scoops, traditional kulfi, and timeless creamy desserts brought to families with pure ingredients and warm hospitality since 1995.',
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'About Us', path: '/about' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact Us', path: '/contact' },
];

export const MARQUEE_ITEMS = [
  'Classic Scoops',
  'Traditional Kulfi',
  'Royal Falooda',
  'Fresh Fruit Creams',
  'Rich Chocolate Fudge',
  'Handcrafted Since 1995',
  'Family Celebrations',
  '100% Vegetarian',
];

export const HOME_CATEGORIES = [
  {
    id: 'classic-scoops',
    title: 'Classic Scoops',
    subtitle: 'Velvety everyday favourites scooped fresh in crisp waffle cones and cups.',
    badge: 'Parlour Staples',
    image: '/images/categories/classic-scoops.jpg',
    bgClass: 'bg-ice-cream-peach/70',
    accentClass: 'bg-pure-white/88',
    to: '/menu',
  },
  {
    id: 'royal-falooda',
    title: 'Sundaes & Falooda',
    subtitle: 'Layered indulgences crowned with rose syrup, nuts, and creamy scoops.',
    badge: 'House Specials',
    image: '/images/categories/sundae-falooda.jpg',
    bgClass: 'bg-strawberry-pink/55',
    accentClass: 'bg-pure-white/88',
    to: '/menu',
  },
  {
    id: 'strawberry-cream',
    title: 'Berry & Cream',
    subtitle: 'Sweet strawberry ribbons folded into our smooth, rich vanilla base.',
    badge: 'Guest Favourite',
    image: '/images/flavours/strawberry-cream.jpg',
    bgClass: 'bg-pure-white',
    accentClass: 'bg-strawberry-pink/50',
    to: '/menu',
  },
  {
    id: 'mango-specials',
    title: 'Fruit Delights',
    subtitle: 'Sun-ripened Alphonso mango and seasonal fruit creams made with care.',
    badge: 'Seasonal Joy',
    image: '/images/flavours/alphonso-mango.jpg',
    bgClass: 'bg-soft-mint/70',
    accentClass: 'bg-pure-white/88',
    to: '/menu',
  },
];

// Tasting profile notes intentionally omit invented product prices until the official menu is provided.
export const FLAVOUR_PROFILES = [
  {
    id: 'vanilla-classic',
    name: 'Classic Creamery',
    eyebrow: 'Timeless Base',
    description:
      'Smooth, comforting vanilla and rich malai crafted for guests who love clean, nostalgic flavour in every spoonful.',
    notes: ['Silky dairy finish', 'Crisp waffle cones', 'All-age favourite'],
    image: '/images/hero/hero-scoops.jpg',
    swatchBg: 'bg-ice-cream-peach/70',
    dotColor: 'bg-[#f4d7b0]',
  },
  {
    id: 'royal-indian',
    name: 'Heritage Specials',
    eyebrow: 'Indian Tradition',
    description:
      'Rose-kissed falooda layers, roasted nuts, and slow-inspired Indian dessert traditions suited for evening outings and celebrations.',
    notes: ['Layered falooda glasses', 'Crunchy nut toppings', 'Festive richness'],
    image: '/images/categories/sundae-falooda.jpg',
    swatchBg: 'bg-strawberry-pink/55',
    dotColor: 'bg-strawberry-pink',
  },
  {
    id: 'fresh-fruit',
    name: 'Fresh Fruit Creams',
    eyebrow: 'Bright & Refreshing',
    description:
      'Vibrant mango and berry swirls balanced with sweet cream—light, aromatic, and refreshing on warm afternoons.',
    notes: ['Alphonso mango cream', 'Strawberry compote swirl', 'Refreshing finish'],
    image: '/images/flavours/alphonso-mango.jpg',
    swatchBg: 'bg-soft-mint/70',
    dotColor: 'bg-[#f4c063]',
  },
];

export const CRAFT_PROMISES = [
  {
    id: 'pure-milk',
    icon: 'Milk',
    title: 'Pure Dairy Base',
    description: 'Prepared with wholesome milk and rich cream for that unmistakable creamy melt.',
    tint: 'bg-vanilla-cream',
  },
  {
    id: 'hygiene',
    icon: 'ShieldCheck',
    title: 'Hygienic Preparation',
    description: 'Clean, carefully monitored standards for every batch we scoop and serve.',
    tint: 'bg-pure-white',
  },
  {
    id: 'heritage',
    icon: 'Award',
    title: 'Trusted Since 1995',
    description: 'More than three decades of bringing families together over timeless desserts.',
    tint: 'bg-ice-cream-peach/65',
  },
  {
    id: 'fresh-daily',
    icon: 'Sparkles',
    title: 'Scooped Fresh Daily',
    description: 'Served cold, smooth, and inviting every single time you visit our parlour.',
    tint: 'bg-strawberry-pink/45',
  },
];

export const HERITAGE_PILLARS = [
  'Time-honoured family recipes perfected since 1995',
  '100% vegetarian creamery treats crafted for every generation',
  'Thoughtful balance of classic Indian flavours and modern favourites',
];

export const GALLERY_PREVIEW = [
  {
    id: 'gal-1',
    src: '/images/home/heritage-craft.jpg',
    alt: 'Freshly churned bowls of vanilla, mango, strawberry, and pistachio ice cream on marble counter',
    caption: 'Morning Display Counter',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'gal-2',
    src: '/images/flavours/strawberry-cream.jpg',
    alt: 'Fresh strawberry cream ice cream scoops with ripe strawberries',
    caption: 'Strawberry Cream',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-3',
    src: '/images/categories/classic-scoops.jpg',
    alt: 'Double scoop waffle cone with vanilla and strawberry ice cream',
    caption: 'Crisp Waffle Cones',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-4',
    src: '/images/hero/hero-scoops.jpg',
    alt: 'Assorted handcrafted ice cream scoops in a waffle bowl',
    caption: 'Four-Flavour Waffle Bowl',
    span: 'md:col-span-2 md:row-span-1',
  },
];
