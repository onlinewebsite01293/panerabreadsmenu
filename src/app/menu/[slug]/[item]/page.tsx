import Link from 'next/link';
import Image from 'next/image';
import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import { hasNutritionAndAllergenDetails, menuItems, slugify } from '@/lib/menu';
import { findRestaurantPage } from '@/lib/restaurant-pages';
import JsonLd from '@/components/JsonLd';
import PricingNote from '@/components/PricingNote';
import RestaurantMenuCategories from '@/components/RestaurantMenuCategories';
import MenuItemDetail from '@/components/MenuItemDetail';

type Props = { params: Promise<{ slug: string; item: string }> };
function restaurantSlug(x: (typeof menuItems)[number]) { return x.restaurantSlug || slugify(x.restaurant); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, item } = await params;
  const page = findRestaurantPage(slug, item);
  if (page) return { title: `${page.title} | ${page.restaurantName} Menu`, description: page.description, alternates: { canonical: `/menu/${slug}/${item}` }, openGraph: { type: 'website', url: `/menu/${slug}/${item}`, title: `${page.title} | ${page.restaurantName} Menu`, description: page.description } };
  if (slug === 'panera-bread') permanentRedirect(`/menu/${item}`);
  const menuItem = menuItems.find(x => slugify(x.category) === slug && x.slug === item);
  if (!menuItem || !hasNutritionAndAllergenDetails(menuItem)) return { title: 'Menu item not found', robots: { index: false, follow: false } };
  const title = `${menuItem.name} | ${menuItem.restaurant} ${menuItem.category} Menu`;
  const description = `${menuItem.name} at ${menuItem.restaurant}: ${menuItem.calories} calories, priced at $${menuItem.price.toFixed(2)}. ${menuItem.description}`;
  return { title, description, alternates: { canonical: `/menu/${slug}/${item}` }, openGraph: { type: 'website', url: `/menu/${slug}/${item}`, title, description, images: menuItem.imageUrl ? [menuItem.imageUrl] : [] }, twitter: { card: menuItem.imageUrl ? 'summary_large_image' : 'summary', title, description, images: menuItem.imageUrl ? [menuItem.imageUrl] : [] } };
}

export default async function CategoryMenu({ params }: Props) {
  const { slug, item } = await params;
  const landing = findRestaurantPage(slug, item);
  if (landing) {
    const restaurantItems = menuItems.filter(x => restaurantSlug(x) === slug);
    const sections = landing.categorySlugs.map(category => ({ key: category, title: restaurantItems.find(x => slugify(x.category) === category)?.category || category, items: restaurantItems.filter(x => slugify(x.category) === category && landing.itemSlugs.includes(x.slug)) }));
    const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://panerabreads-menus.com';
    const breadcrumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ name: 'Panera Bread Menu', item: `${base}/menu`, position: 1 }, { name: landing.title, item: `${base}/menu/${slug}/${item}`, position: 2 }].map(x => ({ '@type': 'ListItem', ...x })) };
    const faqSchema = landing.faqs.length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: landing.faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) } : null;
    return <main className="mx-auto min-h-screen max-w-7xl px-5 py-12"><JsonLd data={breadcrumbs}/>{faqSchema && <JsonLd data={faqSchema}/>}<nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-stone-500"><Link href="/menu" className="hover:text-orange-600">Panera Bread Menu</Link><span>/</span><span aria-current="page" className="font-semibold text-stone-900">{landing.title}</span></nav><header className="mt-7 rounded-[32px] bg-[#24160f] p-8 text-white sm:p-12"><p className="text-xs font-black uppercase tracking-[.2em] text-orange-300">{landing.restaurantName} menu</p><h1 className="mt-3 text-4xl font-black sm:text-5xl">{landing.title}</h1><p className="mt-3 text-stone-300">{landing.description}</p></header><article className="prose prose-stone mt-8 max-w-none whitespace-pre-line leading-8">{landing.content}</article><PricingNote/>{sections.filter(section => section.items.length).map(section => <section key={section.key} className="mt-12"><h2 className="border-b border-orange-200 pb-3 text-3xl font-black">{section.title}</h2><div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{section.items.map(x => { const content = <>{x.imageUrl ? <Image src={x.imageUrl} alt={x.name} width={480} height={300} className="h-48 w-full object-cover"/> : <div className="grid h-48 place-items-center bg-orange-50 text-6xl">{x.emoji}</div>}<div className="p-5"><h3 className="font-extrabold">{x.name}</h3><p className="mt-2 text-sm text-stone-500">${x.price.toFixed(2)} · {x.calories} calories</p><p className="mt-3 text-sm leading-6 text-stone-600">{x.description}</p></div></>; const cardClass = "group overflow-hidden rounded-3xl border border-orange-100 bg-white"; return hasNutritionAndAllergenDetails(x) ? <Link key={x.slug} href={`/menu/${slugify(x.category)}/${x.slug}`} className={`${cardClass} hover:shadow-lg`}>{content}</Link> : <article key={x.slug} className={cardClass}>{content}<p className="mx-5 mb-5 border-t border-stone-100 pt-3 text-xs text-stone-500">Nutrition and allergen details are not available for this item yet.</p></article>; })}</div></section>)}{landing.faqs.length > 0 && <section className="mt-14"><h2 className="text-3xl font-black">Frequently asked questions</h2><div className="mt-5 space-y-3">{landing.faqs.map((faq, index) => <details key={`${faq.question}-${index}`} className="rounded-2xl border border-orange-100 bg-white p-5"><summary className="cursor-pointer font-bold">{faq.question}</summary><p className="mt-3 leading-7 text-stone-600">{faq.answer}</p></details>)}</div></section>}<div className="mt-14"><RestaurantMenuCategories restaurantSlug={slug} restaurantName={landing.restaurantName}/></div></main>;
  }
  if (slug === 'panera-bread') permanentRedirect(`/menu/${item}`);
  const menuItem = menuItems.find(x => slugify(x.category) === slug && x.slug === item);
  if (!menuItem || !hasNutritionAndAllergenDetails(menuItem)) notFound();
  return <MenuItemDetail item={menuItem} categorySlug={slug}/>;
}
