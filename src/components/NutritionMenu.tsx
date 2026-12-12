'use client';

import { useMemo, useState } from 'react';
import data from '@/data/nutrition.json';

type Item = (typeof data)[number];
const categories = Array.from(new Set(data.map((item) => item.category))).sort((a, b) => a.localeCompare(b));
const fields: [keyof Item, string, string][] = [
  ['totalFat', 'Total fat', 'g'], ['satFat', 'Saturated fat', 'g'], ['transFat', 'Trans fat', 'g'],
  ['cholesterol', 'Cholesterol', 'mg'], ['sodium', 'Sodium', 'mg'], ['carbs', 'Total carbohydrates', 'g'],
  ['fiber', 'Dietary fiber', 'g'], ['sugars', 'Total sugars', 'g'], ['protein', 'Protein', 'g'], ['caffeine', 'Caffeine', 'mg'],
];

export default function NutritionMenu() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All categories');
  const [sort, setSort] = useState('menu');
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.filter((item) => (category === 'All categories' || item.category === category) && (!q || `${item.name} ${item.category} ${item.serving}`.toLowerCase().includes(q)))
      .slice().sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : sort === 'calories-low' ? a.calories - b.calories : sort === 'calories-high' ? b.calories - a.calories : a.id - b.id);
  }, [query, category, sort]);

  return <main className="mx-auto max-w-7xl px-5 py-10 sm:py-14">
    <header className="rounded-3xl bg-[#4a5d23] p-7 text-white shadow-md sm:p-10"><p className="text-xs font-bold uppercase tracking-[.2em] text-amber-200">Effective September 2, 2026 · Edition 1</p><h1 className="mt-3 text-3xl font-black sm:text-5xl">Panera Bread Nutrition Guide</h1><p className="mt-4 max-w-3xl leading-7 text-stone-100">Search Panera Bread menu nutrition by item or category. Open any item to see its serving size and complete nutrition details.</p><p className="mt-4 text-sm font-semibold text-amber-100">{data.length} menu items</p></header>
    <section className="mt-7 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5" aria-label="Search and filter nutrition items"><div className="grid gap-3 md:grid-cols-[1fr_15rem_13rem]"><label className="sr-only" htmlFor="nutrition-search">Search nutrition items</label><input id="nutrition-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search menu items…" className="rounded-xl border border-stone-300 bg-[#faf7f0] px-4 py-3 text-sm outline-none focus:border-[#4a5d23] focus:ring-2 focus:ring-[#4a5d23]/15"/><label className="sr-only" htmlFor="nutrition-category">Filter by category</label><select id="nutrition-category" value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-xl border border-stone-300 bg-[#faf7f0] px-4 py-3 text-sm"><option>All categories</option>{categories.map((c) => <option key={c}>{c}</option>)}</select><label className="sr-only" htmlFor="nutrition-sort">Sort items</label><select id="nutrition-sort" value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-xl border border-stone-300 bg-[#faf7f0] px-4 py-3 text-sm"><option value="menu">Sort: Menu order</option><option value="name">Name: A to Z</option><option value="calories-low">Calories: low to high</option><option value="calories-high">Calories: high to low</option></select></div><p className="mt-3 text-xs text-stone-500">Showing {visible.length} of {data.length} items</p></section>
    <section className="mt-7 space-y-3" aria-label="Nutrition menu items">{visible.map((item) => <details key={item.id} className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 sm:p-5"><span className="min-w-0"><span className="block text-xs font-semibold uppercase tracking-wide text-[#4a5d23]">{item.category}</span><span className="mt-1 block font-bold text-stone-900">{item.name}</span><span className="mt-1 block text-xs text-stone-500">Serving: {item.serving}</span></span><span className="flex shrink-0 items-center gap-3"><span className="text-right"><b className="block text-xl text-[#4a5d23]">{item.calories}</b><small className="text-stone-500">calories</small></span><span className="grid h-8 w-8 place-items-center rounded-full bg-[#eef2e6] font-bold text-[#4a5d23] transition group-open:rotate-180">⌄</span></span></summary><div className="border-t border-stone-200 bg-[#faf7f0] p-4 sm:p-5"><div className="mx-auto max-w-xl border-2 border-black bg-white p-4 text-black"><h2 className="text-2xl font-black">Nutrition Facts</h2><p className="border-b-8 border-black py-2 text-sm">Serving size {item.serving}</p><div className="flex items-end justify-between border-b-4 border-black py-2"><span className="font-bold">Calories</span><strong className="text-3xl">{item.calories}</strong></div>{fields.map(([key, label, unit]) => { const value = item[key]; return value === null || value === undefined ? null : <div key={key} className="flex justify-between border-b border-stone-400 py-1.5 text-sm"><span>{label}</span><b>{String(value)}{unit ? ` ${unit}` : ''}</b></div>; })}</div><p className="mt-4 text-xs leading-5 text-stone-500">Nutrition values are shown as listed in the supplied guide and may vary by location, serving size, or customization.</p></div></details>)}{visible.length===0&&<p className="rounded-2xl border border-stone-200 bg-white p-8 text-center text-stone-600">No items match those filters. Try another search or category.</p>}</section>
  </main>;
}
