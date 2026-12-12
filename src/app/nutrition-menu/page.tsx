import type { Metadata } from 'next';
import NutritionMenu from '@/components/NutritionMenu';

export const metadata: Metadata = {
  title: 'Panera Bread Nutrition Menu',
  description: 'Explore Panera Bread menu nutrition, calories, serving sizes, fat, carbohydrates, sodium, protein, and more.',
  alternates: { canonical: '/nutrition-menu' },
};

export default function NutritionMenuPage() {
  return <NutritionMenu />;
}
