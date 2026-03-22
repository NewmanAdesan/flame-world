export interface ProductCategory {
  emoji: string;
  title: string;
  desc: string;
  points: string[];
}

export const productCategories: ProductCategory[] = [
  {
    emoji: '🍬',
    title: 'Confectionery',
    desc: 'Popular everyday sweets and impulse-purchase favourites ideal for checkout displays and quick sales turnover.',
    points: ['Checkout display-ready lines', 'High impulse purchase rate', 'Consistent year-round demand'],
  },
  {
    emoji: '⚡',
    title: 'Energy Drinks',
    desc: 'High-demand energy beverages that remain strong sellers in convenience retail environments across all demographics.',
    points: ['Among the highest-velocity lines in convenience', 'Wide demographic appeal', 'Regular repeat purchases'],
  },
  {
    emoji: '🥤',
    title: 'Soft Drinks',
    desc: 'Popular soft drink lines that customers expect to find on the shelves of every convenience store, every time.',
    points: ['Customer expectation staples', 'Strong seasonal and year-round volume', 'Broad flavour range available'],
  },
  {
    emoji: '🧴',
    title: 'Personal Care',
    desc: 'Essential toiletries including deodorants and everyday hygiene products — needs-based purchases with reliable demand.',
    points: ['Need-driven purchases — consistent demand', 'Strong basket add-on potential', 'Broad customer base'],
  },
  {
    emoji: '🔌',
    title: 'Mobile Accessories',
    desc: 'Chargers and everyday phone accessories that provide reliable counter and display sales opportunities for retailers.',
    points: ['High-margin add-on sales', 'Universal customer need', 'Compact — minimal shelf space required'],
  },
  {
    emoji: '📦',
    title: 'Everyday Essentials',
    desc: 'Fast-moving consumer goods customers buy regularly — the core of any well-stocked convenience store.',
    points: ['Habitual repeat purchases', 'Broad customer relevance', 'Keeps customers coming back'],
  },
];
