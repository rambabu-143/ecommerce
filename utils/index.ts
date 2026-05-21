import { ImageSourcePropType } from 'react-native';

// ── Product data (single source of truth for all tabs) ──────────────────────

export interface Product {
  id: string;
  title: string;
  price: string;
  category: string;
  image: ImageSourcePropType;
}

export const products: Product[] = [
  { id: '1', title: 'Hooded Jacket',  price: '$99.99', category: 'Jackets', image: require('../assets/images/one.jpg') },
  { id: '2', title: 'Casual Shirt',   price: '$49.99', category: 'T-Shirts', image: require('../assets/images/two.jpg') },
  { id: '3', title: 'Skinny Jeans',   price: '$79.99', category: 'Pants',   image: require('../assets/images/three.jpg') },
  { id: '4', title: 'Ragged Jeans',   price: '$20.78', category: 'Pants',   image: require('../assets/images/one.jpg') },
  { id: '5', title: 'Summer Dress',   price: '$59.99', category: 'Dress',   image: require('../assets/images/two.jpg') },
  { id: '6', title: 'Ankle Boots',    price: '$89.99', category: 'Boots',   image: require('../assets/images/three.jpg') },
];

// ── Onboarding slides ────────────────────────────────────────────────────────

export interface Slide {
    id: string;
    title: string;
    titleColor: string; // Add this line
    image: ImageSourcePropType;
    description: string;
}

export const slides: Slide[] = [
    {
        id: '1',
        title: 'Seamless Shopping Experience',
        titleColor: 'text-gold', // Add this line
        image: require('../assets/images/a.png'),
        description: 'Discover a world of fashion at your fingertips',
    },
    {
        id: '2',
        title: 'Wishlist: Where Fashion Dreams Begin',
        titleColor: 'text-gold', // Add this line
        image: require('../assets/images/b.png'),
        description: 'Save your favorite items for later',
    },
    {
        id: '3',
        title: 'Swift and Reliable Delivery',
        titleColor: 'text-gold', // Add this line
        image: require('../assets/images/c.png'),
        description: 'Get your fashion finds delivered quickly',
    },
];