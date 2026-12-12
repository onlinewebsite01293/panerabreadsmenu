import Image from 'next/image';
import Link from 'next/link';
import type { MenuItem } from '@/types/menu';
import { hasNutritionAndAllergenDetails, menuItems, slugify } from '@/lib/menu';
import JsonLd from '@/components/JsonLd';
import PricingNote from '@/components/PricingNote';

type Props = { item: MenuItem; categorySlug: string };

export default function MenuItemDetail({ item, categorySlug }: Props) {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://panerabreads-menus.com';
  const pageUrl = `${base}/menu/${categorySlug}/${item.slug}`;
  const nutritionRows: [string, string | number | undefined, string][] = [
    ['Serving size', item.nutrition?.servingSize, ''],
    ['Calories', item.nutrition?.calories ?? item.calories, typeof (item.nutrition?.calories ?? item.calories) === 'number' ? 'cal' : ''],
    ['Total fat', item.nutrition?.totalFat, 'g'],
    ['Saturated fat', item.nutrition?.saturatedFat, 'g'],
    ['Trans fat', item.nutrition?.transFat, 'g'],
    ['Cholesterol', item.nutrition?.cholesterol, 'mg'],
    ['Sodium', item.nutrition?.sodium, 'mg'],
    ['Total carbohydrates', item.nutrition?.totalCarbohydrates, 'g'],
    ['Dietary fiber', item.nutrition?.dietaryFiber, 'g'],
    ['Total sugars', item.nutrition?.totalSugars, 'g'],
    ['Protein', item.nutrition?.protein, 'g'],
  ].filter(([, value]) => value !== undefined) as [string, string | number, string][];
  const itemSchema = {
    '@context': 'https://schema.org',
    '@type': 'MenuItem',
    name: item.name,
    description: item.description,
    image: item.imageUrl,
    offers: { '@type': 'Offer', price: item.price.toFixed(2), priceCurrency: 'USD' },
    nutrition: { '@type': 'NutritionInformation', calories: typeof (item.nutrition?.calories ?? item.calories) === 'number' ? `${item.nutrition?.calories ?? item.calories} calories` : undefined, fatContent: item.nutrition?.totalFat ? `${item.nutrition.totalFat} g` : undefined, sodiumContent: item.nutrition?.sodium ? `${item.nutrition.sodium} mg` : undefined, proteinContent: item.nutrition?.protein ? `${item.nutrition.protein} g` : undefined, carbohydrateContent: item.nutrition?.totalCarbohydrates ? `${item.nutrition.totalCarbohydrates} g` : undefined },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Panera Bread Menu', item: `${base}/menu` },
      { '@type': 'ListItem', position: 2, name: item.category, item: `${base}/menu/${categorySlug}` },
      { '@type': 'ListItem', position: 3, name: item.name, item: pageUrl },
    ],
  };
  const related = menuItems.filter((candidate) => candidate.slug !== item.slug && slugify(candidate.category) === categorySlug && hasNutritionAndAllergenDetails(candidate)).slice(0, 4);

  return <main className="mx-auto min-h-[80vh] max-w-6xl px-5 py-12">
    <JsonLd data={itemSchema}/><JsonLd data={breadcrumbSchema}/>
    <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-stone-500"><Link href="/menu" className="hover:text-orange-600">Panera Bread Menu</Link><span>/</span><Link href={`/menu/${categorySlug}`} className="font-semibold text-orange-600 hover:underline">{item.category}</Link><span>/</span><span aria-current="page" className="font-semibold text-stone-900">{item.name}</span></nav>
    <article className="mt-7 grid overflow-hidden rounded-[32px] border border-orange-100 bg-white shadow-sm md:grid-cols-2">
      {item.imageUrl ? <Image src={item.imageUrl} alt={item.name} width={720} height={520} className="h-full min-h-80 w-full object-cover"/> : <div className="grid min-h-80 place-items-center bg-gradient-to-br from-orange-100 to-amber-200 text-[150px]">{item.emoji}</div>}
      <div className="p-8 md:p-10"><Link href={`/menu/${categorySlug}`} className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-700 hover:bg-orange-100">{item.category}{item.subcategory ? ` / ${item.subcategory}` : ''} · View category menu →</Link><h1 className="mt-5 text-4xl font-black leading-tight">{item.name}</h1><a className="mt-2 font-semibold text-stone-500" href="https://panerabreads-menus.com/">Panera Bread Full Menu</a><p className="mt-5 leading-7 text-stone-600">{item.description}</p><div className="mt-7 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-[#fbf8f2] p-4"><p className="text-xs font-bold uppercase tracking-wider text-stone-500">Menu price</p><b className="mt-1 block text-2xl text-orange-600">${item.price.toFixed(2)}</b></div><div className="rounded-2xl bg-[#fbf8f2] p-4"><p className="text-xs font-bold uppercase tracking-wider text-stone-500">Calories</p><b className="mt-1 block text-2xl">{item.calories}{typeof item.calories === 'number' && <small className="ml-1 text-sm">cal</small>}</b></div></div><PricingNote/><div className="mt-5 flex flex-wrap gap-2">{item.tags.map((tag) => <span key={tag} className="rounded-full bg-stone-100 px-3 py-1.5 text-xs font-bold">{tag}</span>)}</div></div>
    </article>
    <div className="mt-7 grid gap-6 md:grid-cols-2">
      <section className="rounded-3xl border border-orange-100 bg-white p-6"><p className="text-xs font-black uppercase tracking-[.18em] text-orange-600">Nutrition</p><h2 className="mt-2 text-2xl font-black">Nutrition facts</h2><p className="mt-1 text-sm text-stone-500">{item.nutrition?.servingSize ? `Per ${item.nutrition.servingSize}` : 'Per menu serving'}</p><table className="mt-4 w-full text-sm"><tbody>{nutritionRows.map(([label, value, unit]) => <tr key={label} className="border-t border-stone-100"><th className="py-2.5 text-left font-semibold text-stone-700">{label}</th><td className="py-2.5 text-right text-stone-600">{value}{unit && !(typeof value === 'string' && /(?:g|mg|cal|kcal)$/i.test(value.trim())) ? ` ${unit}` : ''}</td></tr>)}</tbody></table></section>
      <section className="rounded-3xl border border-orange-100 bg-white p-6"><p className="text-xs font-black uppercase tracking-[.18em] text-orange-600">Food information</p><h2 className="mt-2 text-2xl font-black">Allergens</h2>{item.allergens?.length ? <div className="mt-4 flex flex-wrap gap-2">{item.allergens.map((allergen) => <span key={allergen} className="rounded-full bg-amber-50 px-3 py-1.5 text-sm font-semibold text-amber-900">{allergen}</span>)}</div> : <p className="mt-3 text-sm text-stone-500">No allergen details provided.</p>}{item.allergenNotes && <p className="mt-4 rounded-xl bg-stone-50 p-3 text-sm leading-6 text-stone-600">{item.allergenNotes}</p>}<p className="mt-5 text-xs leading-5 text-stone-400">Nutrition and allergen details may vary by location and preparation. Confirm with the restaurant if you have a food allergy.</p></section>
    </div>
    {item.faqs?.length ? <section className="mt-14"><p className="text-xs font-black uppercase tracking-[.18em] text-orange-600">Quick answers</p><h2 className="mt-2 text-3xl font-black">Frequently asked questions</h2><div className="mt-5 space-y-3">{item.faqs.map((faq, index) => <details key={`${faq.question}-${index}`} className="rounded-2xl border border-orange-100 bg-white p-5"><summary className="cursor-pointer font-bold">{faq.question}</summary><p className="mt-3 leading-7 text-stone-600">{faq.answer}</p></details>)}</div></section> : null}
    {related.length > 0 && <section className="mt-14"><p className="text-xs font-black uppercase tracking-[.18em] text-orange-600">More to try</p><h2 className="mt-2 text-3xl font-black">Related menu items</h2><div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{related.map((candidate) => <Link key={candidate.slug} href={`/menu/${categorySlug}/${candidate.slug}`} className="group overflow-hidden rounded-3xl border border-orange-100 bg-white transition hover:-translate-y-1 hover:shadow-lg">{candidate.imageUrl ? <Image src={candidate.imageUrl} alt={candidate.name} width={420} height={260} className="h-44 w-full object-cover"/> : <div className="grid h-44 place-items-center bg-gradient-to-br from-orange-50 to-amber-100 text-6xl">{candidate.emoji}</div>}<div className="p-4"><h3 className="font-extrabold">{candidate.name}</h3><div className="mt-3 flex justify-between text-sm"><b className="text-orange-600">${candidate.price.toFixed(2)}</b><b>{candidate.calories}{typeof candidate.calories === 'number' ? ' cal' : ''}</b></div></div></Link>)}</div></section>}
  </main>;
}
