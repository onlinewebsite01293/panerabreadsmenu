import type { MenuFaq } from '@/types/menu';

export type RestaurantPage = {
  restaurantSlug: string;
  restaurantName: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  categorySlugs: string[];
  itemSlugs: string[];
  thumbnailItemSlug?: string;
  faqs: MenuFaq[];
};
