import { CoffeeShop } from '../types';

const MOCK_NAMES = [
  'Bean & Brew',
  'Daily Grind',
  'Espresso Lab',
  'Morning Roast',
  'Caffeine Fix',
  'The Coffee House',
  'Brewed Awakening',
  'Steamy Cups',
];

export const searchCoffeeShops = async (
  latitude: number,
  longitude: number,
  radiusMiles: number = 5
): Promise<CoffeeShop[]> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Generate random shops around the center point
  return MOCK_NAMES.map((name, index) => {
    // Random offset within roughly 0.02 degrees (~1-2 miles)
    const latOffset = (Math.random() - 0.5) * 0.04;
    const lngOffset = (Math.random() - 0.5) * 0.04;

    return {
      id: `shop-${index}`,
      name,
      address: `${Math.floor(Math.random() * 900) + 100} Main St`,
      latitude: latitude + latOffset,
      longitude: longitude + lngOffset,
      rating: 4.0 + Math.random(),
      distance: Math.random() * 2,
    };
  });
};
