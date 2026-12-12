import Link from 'next/link';
import { menuItems, slugify } from '@/lib/menu';
import RestaurantPageForm from '@/components/RestaurantPageForm';

export const metadata = { title: 'Add a Restaurant Page', description: 'Create a restaurant menu landing page with categories, items, and FAQs.', robots: { index: false, follow: false } };

export default function NewRestaurantPage() {
  const restaurants = [...new Map(menuItems.map(item => [item.restaurantSlug || slugify(item.restaurant), { slug: item.restaurantSlug || slugify(item.restaurant), name: item.restaurant }])).values()];
  return <main className="mx-auto max-w-4xl px-5 py-12"><Link href="/admin/menu" className="text-sm font-bold text-orange-600">← Manage menus</Link><p className="mt-7 text-xs font-black uppercase tracking-[.2em] text-orange-600">Restaurant landing pages</p><h1 className="mt-2 text-4xl font-black">Add a restaurant page</h1><p className="mb-7 mt-3 text-stone-500">Create a page such as <b>/menu/panera-bread/2-for-25</b>, with its own copy, menu sections, FAQs, and a thumbnail. Created pages appear as cards on <b>/menu</b>.</p><RestaurantPageForm restaurants={restaurants} items={menuItems}/></main>;
}
