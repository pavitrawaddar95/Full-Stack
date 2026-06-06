import type { Product } from '../types';

export const products: Product[] = [
  {
    id: 'atlas-lens',
    name: 'Atlas Lens',
    description: 'A premium all-purpose lens built for creators and explorers who need crisp clarity in every condition.',
    price: 249,
    category: 'Camera',
    rating: 4.8,
    image: '/assets/lens.svg',
    tags: ['photo', 'travel', 'pro'],
  },
  {
    id: 'zen-tracker',
    name: 'Zen Tracker',
    description: 'Lightweight wearable with advanced health metrics, daily habit reminders, and battery life built to last.',
    price: 179,
    category: 'Wearables',
    rating: 4.6,
    image: '/assets/tracker.svg',
    tags: ['fitness', 'wellness', 'daily'],
  },
  {
    id: 'nova-sound',
    name: 'Nova Sound',
    description: 'Immersive wireless speaker system designed for balanced audio, rich bass, and seamless multi-room playback.',
    price: 329,
    category: 'Audio',
    rating: 4.9,
    image: '/assets/speaker.svg',
    tags: ['audio', 'premium', 'home'],
  },
  {
    id: 'glide-stand',
    name: 'Glide Stand',
    description: 'Ergonomic workstation stand that elevates productivity for hybrids, designers, and remote teams.',
    price: 119,
    category: 'Workspace',
    rating: 4.5,
    image: '/assets/stand.svg',
    tags: ['workspace', 'comfort', 'office'],
  },
];
