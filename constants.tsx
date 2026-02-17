
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Onyx Silk Overcoat',
    price: 450,
    description: 'A masterpiece of minimalism. This overcoat features Italian silk lining and a structured silhouette designed for the modern metropolitan.',
    category: 'Men',
    images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800', 'https://images.unsplash.com/photo-1544923246-77307dd654ca?auto=format&fit=crop&q=80&w=800'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black'],
    stock: 12,
    isNew: true
  },
  {
    id: '2',
    name: 'Alabaster Knit Dress',
    price: 320,
    description: 'Ethereal and effortless. Our signature knit dress offers a sculpting fit with breathable sustainable fibers.',
    category: 'Women',
    images: ['https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800', 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=800'],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Beige', 'White'],
    stock: 8,
    isBestSeller: true
  },
  {
    id: '3',
    name: 'Vibecheck Essential Hoodie',
    price: 180,
    description: 'Heavyweight organic cotton with a luxury drop-shoulder fit. The ultimate streetwear staple.',
    category: 'Men',
    images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Gray', 'Black'],
    stock: 25,
    isNew: true
  },
  {
    id: '4',
    name: 'Pleated Slate Trousers',
    price: 240,
    description: 'Refined tailoring meets everyday comfort. These pleated trousers feature a wide-leg cut and premium wool blend.',
    category: 'Women',
    images: ['https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800'],
    sizes: ['24', '26', '28', '30'],
    colors: ['Slate Gray'],
    stock: 15,
    isBestSeller: true
  },
  {
    id: '5',
    name: 'Cashmere Shell Top',
    price: 210,
    description: 'Ultra-soft Mongolian cashmere in a minimal shell silhouette. Layer it or wear it alone for sheer elegance.',
    category: 'Women',
    images: ['https://images.unsplash.com/photo-1539109132314-34755249ff95?auto=format&fit=crop&q=80&w=800'],
    sizes: ['XS', 'S', 'M'],
    colors: ['Cream'],
    stock: 5,
    isNew: true
  },
  {
    id: '6',
    name: 'Raw Indigo Denim',
    price: 275,
    description: 'Japanese selvedge denim that ages uniquely with every wear. A lifelong companion for your wardrobe.',
    category: 'Men',
    images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800'],
    sizes: ['30', '32', '34', '36'],
    colors: ['Indigo'],
    stock: 20
  }
];
