import data from '@/data/restaurant-pages.json';
import type { RestaurantPage } from '@/types/restaurant-page';

export const restaurantPages = data as RestaurantPage[];
export function findRestaurantPage(restaurantSlug: string, slug: string) {
  return restaurantPages.find(page => page.restaurantSlug === restaurantSlug && page.slug === slug);
}
