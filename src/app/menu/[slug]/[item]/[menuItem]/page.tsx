import { notFound, permanentRedirect } from 'next/navigation';
import { hasNutritionAndAllergenDetails, menuItems, slugify } from '@/lib/menu';
import type { Metadata } from 'next';

type Props = { params: Promise<{ slug: string; item: string; menuItem: string }> };

function findLegacyItem(slug: string, category: string, itemSlug: string) {
  return menuItems.find((item) => (item.restaurantSlug || slugify(item.restaurant)) === slug && slugify(item.category) === category && item.slug === itemSlug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, item, menuItem } = await params;
  const found = findLegacyItem(slug, item, menuItem);
  if (found && hasNutritionAndAllergenDetails(found)) permanentRedirect(`/menu/${slugify(found.category)}/${found.slug}`);
  return { title: 'Menu item not found' };
}

export default async function LegacyMenuItem({ params }: Props) {
  const { slug, item, menuItem } = await params;
  const found = findLegacyItem(slug, item, menuItem);
  if (!found || !hasNutritionAndAllergenDetails(found)) notFound();
  permanentRedirect(`/menu/${slugify(found.category)}/${found.slug}`);
}
