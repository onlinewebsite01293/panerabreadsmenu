import Image from 'next/image';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import { hasNutritionAndAllergenDetails, menuItems, slugify } from '@/lib/menu';
import JsonLd from '@/components/JsonLd';
import PricingNote from '@/components/PricingNote';

type Props = { params: Promise<{ slug: string }> };
function itemsForCategory(slug: string) { return menuItems.filter((item) => slugify(item.category) === slug); }
const sandwichFaqs = [
  { question: 'What sandwiches are on Panera Bread’s menu?', answer: 'Panera offers a range of hot and cold sandwiches, including chicken melts, grilled cheese, deli-style sandwiches, and vegetarian options. Popular examples include the Toasted Italiano, Ciabatta Cheesesteak, Chipotle Chicken Avocado Melt, and Bacon Turkey Bravo.' },
  { question: 'Can I get a half sandwich at Panera?', answer: 'Yes. Many Panera sandwiches are available in half portions, and some can also be ordered as part of a “You Pick Two” combination. Exact availability and pricing can differ by café.' },
  { question: 'How much do Panera sandwiches cost?', answer: 'Prices vary by location, sandwich size, and customizations. Recent menu listings generally place sandwiches roughly between about $7 and $14, so check your local Panera or the Panera app for the current price.' },
  { question: 'Are there vegetarian sandwich options?', answer: 'Yes. Panera has vegetarian choices such as the Toasted Garden Caprese and Mediterranean Veggie, though availability may vary by café.' },
  { question: 'Can I customize a Panera sandwich?', answer: 'Yes. You can usually customize bread, remove or add ingredients, and choose a side such as a baguette, chips, or apple. Panera notes that customizing an order may affect the nutrition information shown.' },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug === 'panera-bread') permanentRedirect('/menu');
  const items = itemsForCategory(slug);
  if (!items.length) return { title: 'Menu category not found' };
  const title = `${items[0].restaurant} ${items[0].category} Menu`;
  const description = items.find((item) => item.categoryDescription?.trim())?.categoryDescription || `Browse ${items.length} ${items[0].restaurant} ${items[0].category} menu items with prices, calories, and photos.`;
  return { title, description, alternates: { canonical: `/menu/${slug}` }, openGraph: { type: 'website', url: `/menu/${slug}`, title, description, images: items[0].imageUrl ? [items[0].imageUrl] : [] } };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  if (slug === 'panera-bread') permanentRedirect('/menu');
  const items = itemsForCategory(slug);
  if (!items.length) notFound();
  const category = items[0].category;
  const categoryDescription = items.find((item) => item.categoryDescription?.trim())?.categoryDescription;
  const isBreakfast = slug === 'breakfast';
  const isBakery = slug === 'bakery';
  const listSchema = { '@context': 'https://schema.org', '@type': 'ItemList', name: `${items[0].restaurant} ${category} Menu`, numberOfItems: items.length, itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, ...(hasNutritionAndAllergenDetails(item) ? { url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://panerabreads-menus.com'}/menu/${slug}/${item.slug}` } : {}) })) };
  const isSandwiches = slug === 'sandwiches';
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: sandwichFaqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) };

  return <main className="mx-auto min-h-screen max-w-7xl px-5 py-12">
    <JsonLd data={listSchema}/>
    {isSandwiches && <JsonLd data={faqSchema}/>}
    <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-stone-500"><Link href="/menu" className="hover:text-orange-600">Panera Bread Menu</Link><span>/</span><span aria-current="page" className="font-semibold text-stone-900">{category}</span></nav>
    <header className="mb-9 mt-6 rounded-[32px] bg-[#24160f] p-8 text-white sm:p-12"><p className="text-xs font-black uppercase tracking-[.2em] text-orange-300">Panera Bread menu</p><h1 className="mt-2 text-4xl font-black sm:text-5xl">{category} Menu</h1>{categoryDescription && <p className="mt-3 max-w-3xl leading-7 text-stone-300">{categoryDescription}</p>}<p className="mt-3 text-stone-300">{items.length} item{items.length === 1 ? '' : 's'} in {category}</p></header>
    <PricingNote/>
    {isSandwiches && <figure className="mb-10 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm"><Image src="/images/categories/sandwiches-category.jpg" alt="Grilled toasted sandwich with tomato, greens, and melted cheese" width={1280} height={720} priority className="h-auto w-full object-cover"/></figure>}
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((item) => { const card = <><div className="flex items-start justify-between gap-3"><h2 className="font-extrabold leading-6 text-stone-900">{item.name}</h2><span className="shrink-0 font-bold text-[#a65312]">${item.price.toFixed(2)}</span></div>{item.subcategory && <p className="mt-2 text-xs font-semibold text-stone-500">{item.subcategory}</p>}<p className="mt-3 text-sm text-stone-600">{item.calories}{typeof item.calories === 'number' ? ' calories' : ''}</p></>; const className = 'rounded-2xl border border-stone-200 bg-white p-5'; return hasNutritionAndAllergenDetails(item) ? <Link key={item.slug} href={`/menu/${slug}/${item.slug}`} className={`${className} transition hover:-translate-y-0.5 hover:border-amber-500 hover:shadow-sm`}>{card}</Link> : <article key={item.slug} className={className}>{card}<p className="mt-3 border-t border-stone-100 pt-3 text-xs text-stone-500">Nutrition and allergen details are not available for this item yet.</p></article>; })}</div>
    {isBreakfast && <figure className="mt-12 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm"><Image src="/images/panera-bread-breakfast-menu.webp" alt="Panera Bread breakfast menu with item prices and calories" width={1122} height={1402} sizes="(max-width: 768px) 100vw, 896px" className="mx-auto h-auto w-full max-w-4xl object-contain" /></figure>}
    {isBakery && <figure className="mt-12 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm"><Image src="/images/panera-bread-bakery-menu.webp" alt="Panera Bread bakery menu with item prices and calories" width={1024} height={1536} sizes="(max-width: 768px) 100vw, 896px" className="mx-auto h-auto w-full max-w-4xl object-contain" /></figure>}
    {isSandwiches && <>
      <figure className="mt-12 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm"><Image src="/images/categories/sandwiches-menu.webp" alt="Panera Bread sandwiches menu with hot and cold sandwich listings, prices, and calories" width={1536} height={1024} className="h-auto w-full object-contain"/></figure>
      <section className="mt-14" aria-labelledby="sandwich-faq-heading"><p className="text-xs font-black uppercase tracking-[.18em] text-orange-600">Common questions</p><h2 id="sandwich-faq-heading" className="mt-2 text-3xl font-black">Panera Bread Sandwiches FAQs</h2><div className="mt-6 space-y-3">{sandwichFaqs.map((faq) => <details key={faq.question} className="rounded-2xl border border-orange-100 bg-white p-5"><summary className="cursor-pointer font-bold text-stone-900">{faq.question}</summary><p className="mt-3 leading-7 text-stone-600">{faq.answer}</p></details>)}</div></section>
    </>}
  </main>;
}
