'use client';

import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import type { MenuFaq, MenuItem } from '@/types/menu';
import { slugify } from '@/lib/menu';

type Restaurant = { slug: string; name: string };
const input = 'mt-2 w-full rounded-xl border border-orange-100 bg-[#fffdf9] px-4 py-3 outline-none focus:border-orange-400';

export default function RestaurantPageForm({ restaurants, items }: { restaurants: Restaurant[]; items: MenuItem[] }) {
  const [restaurantSlug, setRestaurantSlug] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [thumbnailItemSlug, setThumbnailItemSlug] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [pageTitle, setPageTitle] = useState('');
  const restaurant = restaurants.find(entry => entry.slug === restaurantSlug);
  const restaurantItems = useMemo(() => items.filter(item => item.restaurantSlug === restaurantSlug || (!item.restaurantSlug && slugify(item.restaurant) === restaurantSlug)), [items, restaurantSlug]);
  const categories = [...new Map(restaurantItems.map(item => [slugify(item.category), item.category])).entries()];
  const chosenItems = restaurantItems.filter(item => selectedItems.includes(item.slug));

  function chooseRestaurant(value: string) {
    setRestaurantSlug(value); setSelectedCategories([]); setSelectedItems([]); setThumbnailItemSlug('');
  }

  function toggleCategory(category: string) {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(current => current.filter(x => x !== category));
      const removedItemSlugs = restaurantItems.filter(item => slugify(item.category) === category).map(item => item.slug);
      setSelectedItems(current => current.filter(slug => !removedItemSlugs.includes(slug)));
      if (removedItemSlugs.includes(thumbnailItemSlug)) setThumbnailItemSlug('');
    } else setSelectedCategories(current => [...current, category]);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const formElement = event.currentTarget; setBusy(true); setMessage('');
    try {
      const form = new FormData(formElement);
      form.set('restaurantSlug', restaurantSlug);
      form.set('restaurantName', restaurant?.name || '');
      form.set('categorySlugs', JSON.stringify(selectedCategories));
      form.set('itemSlugs', JSON.stringify(selectedItems));
      form.set('thumbnailItemSlug', thumbnailItemSlug);
      const faqs: MenuFaq[] = [1, 2, 3, 4, 5].map(n => ({ question: String(form.get(`faqQuestion${n}`) || '').trim(), answer: String(form.get(`faqAnswer${n}`) || '').trim() })).filter(faq => faq.question && faq.answer);
      form.set('faqs', JSON.stringify(faqs));
      const response = await fetch('/api/restaurant-pages', { method: 'POST', body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not save the page.');
      setMessage(`Page created: /menu/${restaurantSlug}/${result.slug}. It now appears on /menu.`);
      formElement.reset(); setSelectedCategories([]); setSelectedItems([]); setThumbnailItemSlug(''); setPageTitle('');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Could not save the page.'); }
    finally { setBusy(false); }
  }

  return <form onSubmit={submit} className="space-y-6 rounded-3xl border border-orange-100 bg-white p-6 shadow-sm sm:p-8">
    <section><h2 className="font-black">Page details</h2><div className="mt-4 grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-bold sm:col-span-2">Restaurant<select required value={restaurantSlug} onChange={event => chooseRestaurant(event.target.value)} className={input}><option value="">Select a restaurant</option>{restaurants.map(entry => <option key={entry.slug} value={entry.slug}>{entry.name}</option>)}</select></label>
      <label className="text-sm font-bold sm:col-span-2">Page title<input name="title" required value={pageTitle} onChange={event => setPageTitle(event.target.value)} placeholder="2 for $25" className={input}/></label>
      <p className="sm:col-span-2 text-xs text-stone-500">URL preview: <b>/menu/{restaurantSlug || 'restaurant'}/{slugify(pageTitle) || 'page-slug'}</b></p>
      <label className="text-sm font-bold sm:col-span-2">Short SEO description<textarea name="description" required minLength={20} maxLength={300} rows={2} placeholder="Describe this menu or offer for search results." className={input}/></label>
      <label className="text-sm font-bold sm:col-span-2">Page content<textarea name="content" required rows={6} placeholder="Explain the offer, what is included, ordering details, and useful information." className={input}/></label>
    </div></section>
    <section className="rounded-2xl border border-stone-100 p-5"><h2 className="font-black">Menu categories and items</h2><p className="mt-1 text-sm text-stone-500">Choose the restaurant categories to show on this page, then select the items to feature.</p>
      {!restaurant && <p className="mt-4 text-sm text-stone-500">Select a restaurant to load its menu.</p>}
      {restaurant && categories.length === 0 && <p className="mt-4 text-sm text-stone-500">No menu items exist for this restaurant yet. Add its menu items first.</p>}
      {categories.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{categories.map(([key, label]) => <button type="button" key={key} onClick={() => toggleCategory(key)} className={`rounded-full px-4 py-2 text-sm font-bold ${selectedCategories.includes(key) ? 'bg-orange-500 text-white' : 'bg-orange-50 text-orange-800'}`}>{label}</button>)}</div>}
      {selectedCategories.map(category => <fieldset key={category} className="mt-5 rounded-xl bg-stone-50 p-4"><legend className="px-2 font-bold">{restaurantItems.find(item => slugify(item.category) === category)?.category || category}</legend><div className="mt-2 grid gap-2 sm:grid-cols-2">{restaurantItems.filter(item => slugify(item.category) === category).map(item => <label key={item.slug} className="flex items-start gap-2 rounded-lg bg-white p-3 text-sm"><input type="checkbox" checked={selectedItems.includes(item.slug)} onChange={event => { const checked = event.target.checked; setSelectedItems(current => checked ? [...current, item.slug] : current.filter(slug => slug !== item.slug)); if (!checked && thumbnailItemSlug === item.slug) setThumbnailItemSlug(''); }} className="mt-1 accent-orange-500"/><span><b>{item.name}</b><span className="block text-xs text-stone-500">${item.price.toFixed(2)} · {item.calories} cal</span></span></label>)}</div></fieldset>)}
      {chosenItems.length > 0 && <p className="mt-4 text-xs text-stone-500">Selected {chosenItems.length} menu item{chosenItems.length === 1 ? '' : 's'}.</p>}
      {chosenItems.length > 0 && <label className="mt-4 block text-sm font-bold">Thumbnail for this page card <span className="font-normal text-stone-400">(optional)</span><select value={thumbnailItemSlug} onChange={event => setThumbnailItemSlug(event.target.value)} className={input}><option value="">Use the first selected item</option>{chosenItems.map(item => <option key={item.slug} value={item.slug}>{item.name}{item.imageUrl ? ' · has image' : ''}</option>)}</select><span className="mt-1 block text-xs font-normal text-stone-500">The item photo or emoji will appear on the Panera Bread Menu page.</span></label>}
    </section>
    <section className="rounded-2xl border border-stone-100 p-5"><h2 className="font-black">Frequently asked questions <span className="font-normal text-stone-400">(optional, up to 5)</span></h2><div className="mt-4 space-y-3">{[1,2,3,4,5].map(n => <div key={n} className="grid gap-3 rounded-xl bg-stone-50 p-4"><label className="text-sm font-semibold">Question {n}<input name={`faqQuestion${n}`} placeholder="What is included in this offer?" className={input}/></label><label className="text-sm font-semibold">Answer {n}<textarea name={`faqAnswer${n}`} rows={2} placeholder="Add a helpful answer" className={input}/></label></div>)}</div></section>
    <p className="rounded-xl bg-amber-50 p-4 text-xs leading-5 text-amber-900">Saving is enabled on localhost development. New pages are stored in this project and must be included in your next deployment.</p>
    {message && <p role="status" className="rounded-xl bg-green-50 p-4 text-sm text-green-800">{message}</p>}
    <button disabled={busy || !restaurantSlug} className="rounded-full bg-orange-500 px-7 py-3 font-bold text-white hover:bg-orange-600 disabled:opacity-60">{busy ? 'Saving…' : 'Create restaurant page'}</button>
  </form>;
}
