import type { Metadata } from 'next';
import DinnerMenu from '@/components/DinnerMenu';

export const metadata: Metadata = {
  title: 'Panera Bread Dinner Menu 2026, Prices and Nutrition',
  description: 'Explore Panera Bread dinner items, portions, prices, calories, nutrition details, and You Pick Two pairings.',
  alternates: { canonical: '/dinner-menu' },
};

export default function DinnerMenuPage() { return <DinnerMenu />; }
