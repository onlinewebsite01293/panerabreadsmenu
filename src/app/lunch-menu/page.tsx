import type { Metadata } from 'next';
import LunchMenu from '@/components/LunchMenu';

export const metadata: Metadata = {
  title: 'Panera Bread Lunch Menu 2026 | Portions & Nutrition',
  description: 'Explore Panera Bread lunch items, portion sizes, calories, and nutrition details, with search, dietary filters, and a You Pick Two meal planner.',
  alternates: { canonical: '/lunch-menu' },
};

export default function LunchMenuPage() { return <LunchMenu />; }
