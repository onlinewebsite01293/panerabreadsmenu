import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { menuItems, slugify } from '@/lib/menu';
import type { RestaurantPage } from '@/types/restaurant-page';

export const metadata: Metadata = {
  title: 'Panera Bread Menu Categories',
  description: 'Browse Panera Bread menu categories and featured menu pages.',
  alternates: { canonical: '/menu' },
};

const restaurantSlug = menuItems[0]?.restaurantSlug || slugify(menuItems[0]?.restaurant || 'panera-bread');
const categories = Array.from(new Set(menuItems.map((item) => item.category)))
  .sort((a, b) => a.localeCompare(b))
  .map((name) => {
    const items = menuItems.filter((item) => item.category === name);
    return { name, slug: slugify(name), items, thumbnail: items.find((item) => item.imageUrl) || items[0] };
  });

export default async function MenuPage() {
  await connection();
  const pageFile = path.join(process.cwd(), 'src', 'data', 'restaurant-pages.json');
  const allPages = JSON.parse(await readFile(pageFile, 'utf8')) as RestaurantPage[];
  const pages = allPages.filter((page) => page.restaurantSlug === restaurantSlug);

  return <main className="mx-auto min-h-screen max-w-7xl px-5 py-12">
    <nav aria-label="Breadcrumb" className="flex gap-2 text-sm text-stone-500"><Link href="/" className="hover:text-orange-600">Home</Link><span>/</span><span aria-current="page" className="font-semibold text-stone-900">Panera Bread Menu</span></nav>
    <header className="mt-7 rounded-[32px] bg-[#24160f] p-8 text-white sm:p-12">
      <p className="text-xs font-black uppercase tracking-[.2em] text-orange-300">Panera Bread</p>
      <h1 className="mt-2 text-4xl font-black sm:text-5xl">All Menu</h1>
      <p className="mt-3 max-w-2xl leading-7 text-stone-300">Browse all {menuItems.length} listed items by category, or open one of the featured menu pages.</p>
    </header>

    <section className="mt-12">
      <div className="mb-6"><p className="text-xs font-black uppercase tracking-[.2em] text-orange-600">Browse the menu</p><h2 className="mt-2 text-3xl font-black">Menu categories</h2></div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(({ name, slug, items, thumbnail }) => <Link key={slug} href={`/menu/${slug}`} className="group overflow-hidden rounded-3xl border border-orange-100 bg-white transition hover:-translate-y-1 hover:shadow-lg">
          <div className="relative grid h-52 place-items-center overflow-hidden bg-gradient-to-br from-orange-50 to-amber-100">
            {thumbnail.imageUrl ? <Image src={thumbnail.imageUrl} alt={`${name} menu`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-300 group-hover:scale-105"/> : <span className="text-7xl">{thumbnail.emoji}</span>}
            <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-stone-700">{items.length} items</span>
          </div>
          <div className="flex items-center justify-between p-5"><h3 className="text-xl font-black">{name}</h3><span aria-hidden="true" className="text-xl text-orange-600 transition group-hover:translate-x-1">→</span></div>
        </Link>)}
      </div>
    </section>

    {pages.length > 0 && <section className="mt-14">
      <div className="mb-6"><p className="text-xs font-black uppercase tracking-[.2em] text-orange-600">Featured pages</p><h2 className="mt-2 text-3xl font-black">More Panera Bread menus</h2></div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((page) => {
          const selectedItems = menuItems.filter((item) => page.itemSlugs.includes(item.slug));
          const thumbnail = menuItems.find((item) => item.slug === page.thumbnailItemSlug) || selectedItems.find((item) => item.imageUrl) || selectedItems[0];
          return <Link key={`${page.restaurantSlug}-${page.slug}`} href={`/menu/${page.restaurantSlug}/${page.slug}`} className="group overflow-hidden rounded-3xl border border-orange-100 bg-white transition hover:-translate-y-1 hover:shadow-lg">
            <div className="relative grid h-52 place-items-center overflow-hidden bg-gradient-to-br from-green-50 to-amber-100">
              {thumbnail?.imageUrl ? <Image src={thumbnail.imageUrl} alt={page.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-300 group-hover:scale-105"/> : <span className="text-7xl">{thumbnail?.emoji || '🍝'}</span>}
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-green-900">Panera Bread</span>
            </div>
            <div className="p-5"><h3 className="text-xl font-black">{page.title}</h3><p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">{page.description}</p><p className="mt-4 text-sm font-bold text-orange-600">Explore this page →</p></div>
          </Link>;
        })}
      </div>
    </section>}

    {process.env.NODE_ENV === 'development' && <Link href="/admin/restaurant-pages" className="mt-12 inline-flex rounded-full bg-stone-900 px-6 py-3 text-sm font-bold text-white hover:bg-orange-700">＋ Add restaurant page</Link>}
  </main>;
}
