export const BRAND = {
  name: 'Real Janta Ice Cream',
  shortName: 'Janta Ice Cream',
  tagline: 'The Real Test of... Ice Creams...',
  badge: "Town's Famous",
  established: '1995',
  // Original logo uploaded by the owner lives at public/images/logo.png
  logoPath: '/images/logo.png',
  hasLogoFile: true,
  isVegetarian: true,
  acceptsBulkOrders: true,
  shortDescription:
    'Town’s famous 100% vegetarian ice cream parlour serving handcrafted scoops, falooda, cold coco, lassi, and matla kulfi at Kamrej Char Rasta, Surat since 1995.',
  address: 'Shop No. C-29, Laxmi Residency, Kamrej Char Rasta - Surat.',
  phones: ['+91 95372 02480', '+91 94268 65231', '+91 79844 33616'],
  email: 'govindsinghdarbar47@gmail.com',
  facebookHandle: '@realjantaicecream44',
  facebookUrl: 'https://www.facebook.com/realjantaicecream44',
  website: 'www.realjantaicecream.com',
  websiteUrl: 'https://www.realjantaicecream.com',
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
  'Surat Cold Coco',
  'Handcrafted Since 1995',
  'We Accept Bulk Orders',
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

export const ABOUT_STORY_CHAPTERS = [
  {
    id: 'ch-1',
    step: '1995',
    title: 'Where Our Story Began',
    description:
      'Started in 1995 with a simple goal—serve rich, honest, 100% vegetarian ice cream that makes every evening outing feel special.',
    tint: 'bg-ice-cream-peach/65',
  },
  {
    id: 'ch-2',
    step: 'Craft',
    title: 'Authentic Flavours & Variety',
    description:
      'From Janta Special and Kesar Pista tubs to traditional Matla Kulfi, Special Falooda, Surat-style Cold Coco, Lassi, and fresh seasonal fruit varieties.',
    tint: 'bg-strawberry-pink/45',
  },
  {
    id: 'ch-3',
    step: 'Community',
    title: "Kamrej's Familiar Sweet Stop",
    description:
      'Known across the neighbourhood as Town’s Famous, our parlour at Laxmi Residency, Kamrej Char Rasta welcomes families, students, and friends every day.',
    tint: 'bg-soft-mint/65',
  },
  {
    id: 'ch-4',
    step: 'Celebrations',
    title: 'Bulk Orders for Every Occasion',
    description:
      'Whether it is a wedding, birthday, festival, or family gathering, we accept bulk orders so everyone can enjoy the real taste of Janta Ice Cream together.',
    tint: 'bg-pure-white',
  },
];

export const ABOUT_VALUES = [
  {
    id: 'veg',
    icon: 'Leaf',
    title: '100% Vegetarian',
    description: 'Every scoop, falooda, shake, kulfi, and seasonal cup is proudly vegetarian.',
    tint: 'bg-soft-mint/70',
  },
  {
    id: 'quality',
    icon: 'Award',
    title: 'Timeless Taste Since 1995',
    description: 'Decades of consistent flavours that grandparents, parents, and kids all enjoy.',
    tint: 'bg-ice-cream-peach/65',
  },
  {
    id: 'variety',
    icon: 'Sparkles',
    title: 'Something For Everyone',
    description: 'Classic creamery tubs, Surat Cold Coco, thick lassi, falooda, fruit salads, and cones.',
    tint: 'bg-strawberry-pink/45',
  },
  {
    id: 'honest',
    icon: 'Heart',
    title: 'Honest Parlour Hospitality',
    description: 'Straightforward counter prices and warm service at every single visit.',
    tint: 'bg-vanilla-cream',
  },
];

// Featured sample testimonials styled after real menu favourites; replace with verified customer quotes anytime.
export const CUSTOMER_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Priya Patel',
    initials: 'PP',
    location: 'Kamrej, Surat',
    favourite: 'Janta Special & Falooda',
    rating: 5,
    quote:
      'Our family has been coming here on summer evenings for years. Janta Special and Rajbhog Falooda always taste rich, and consistently delicious.',
    tint: 'bg-ice-cream-peach/60',
    avatarBg: 'bg-chocolate-brown text-vanilla-cream',
  },
  {
    id: 'rev-2',
    name: 'Rohan Desai',
    initials: 'RD',
    location: 'Laxmi Residency, Surat',
    favourite: 'Cold Coco',
    rating: 5,
    quote:
      'Thick, chilled Cold Coco with ice cream on top is my go-to stop after work. Honest prices and friendly service every single time.',
    tint: 'bg-pure-white',
    avatarBg: 'bg-strawberry-pink text-chocolate-brown',
  },
  {
    id: 'rev-3',
    name: 'Meena Shah',
    initials: 'MS',
    location: 'Kamrej Char Rasta',
    favourite: 'Matla Kulfi',
    rating: 5,
    quote:
      'The Mawa Rabdi and Kesar Pista Matla Kulfi remind us of childhood treats. It is wonderful to have a 100% vegetarian parlour the whole family trusts.',
    tint: 'bg-soft-mint/65',
    avatarBg: 'bg-chocolate-brown text-vanilla-cream',
  },
  {
    id: 'rev-4',
    name: 'Hitesh Parmar',
    initials: 'HP',
    location: 'Surat',
    favourite: 'Bulk Orders · 1 Ltr Tubs',
    rating: 5,
    quote:
      'We booked bulk 1 Ltr tubs of Kesar Pista and American Dryfruit for a family function. Everything was fresh, neatly packed, and loved by all our guests.',
    tint: 'bg-strawberry-pink/40',
    avatarBg: 'bg-pure-white text-chocolate-brown',
  },
  {
    id: 'rev-5',
    name: 'Kajal Joshi',
    initials: 'KJ',
    location: 'Kamrej, Surat',
    favourite: 'Kesar Mango Lassi',
    rating: 5,
    quote:
      'Their Special Lassi and Fresh Seasonal varieties are so refreshing. Tender Coconut and Mango Tukda never disappoint.',
    tint: 'bg-vanilla-cream',
    avatarBg: 'bg-ice-cream-peach text-chocolate-brown',
  },
  {
    id: 'rev-6',
    name: 'Ankit Solanki',
    initials: 'AS',
    location: 'Surat',
    favourite: 'Kaju Anjeer Shake',
    rating: 5,
    quote:
      'Great variety in one place—from simple cones for kids to rich Kaju Badam shakes and falooda for elders. Truly town’s famous!',
    tint: 'bg-pure-white',
    avatarBg: 'bg-soft-mint text-chocolate-brown',
  },
];
