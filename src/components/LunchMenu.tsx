'use client';

import { useMemo, useState } from 'react';
import data from '@/data/lunch-menu.json';

type Nutrition = { serving: string; cal: number; fatCal: number; fat: number; satFat: number; transFat: number; chol: number; sodium: number; carb: number; fiber: number; sugar: number; protein: number };
type Item = { id: string; name: string; category: string; bread: string; description: string; vegetarian: boolean; nutFree: boolean; defaultPortion: string; portions: Record<string, Nutrition> };
const items = data.items as unknown as Item[];
const categories = ['All Lunch Items', ...Array.from(new Set(items.map(item => item.category)))];
const getPortion = (item: Item, size: string) => item.portions[size] ?? item.portions[item.defaultPortion] ?? Object.values(item.portions)[0];

export default function LunchMenu() {
  const [category, setCategory] = useState('All Lunch Items');
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<string[]>([]);
  const [sort, setSort] = useState('menu');
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [tray, setTray] = useState<{ id: number; item: Item; size: string }[]>([]);
  const filtered = useMemo(() => items.filter(item => {
    const n = getPortion(item, sizes[item.id] ?? item.defaultPortion);
    return (category === 'All Lunch Items' || item.category === category)
      && (!query || `${item.name} ${item.description} ${item.bread} ${item.category}`.toLowerCase().includes(query.toLowerCase()))
      && (!filters.includes('vegetarian') || item.vegetarian)
      && (!filters.includes('nutFree') || item.nutFree)
      && (!filters.includes('highProtein') || n.protein >= 25)
      && (!filters.includes('under500') || n.cal < 500);
  }).sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : sort === 'calAsc' ? getPortion(a, sizes[a.id] ?? a.defaultPortion).cal - getPortion(b, sizes[b.id] ?? b.defaultPortion).cal : sort === 'proDesc' ? getPortion(b, sizes[b.id] ?? b.defaultPortion).protein - getPortion(a, sizes[a.id] ?? a.defaultPortion).protein : items.indexOf(a) - items.indexOf(b)), [category, filters, query, sizes, sort]);
  const totals = tray.reduce((sum, entry) => {
    const n = getPortion(entry.item, entry.size);
    return { cal: sum.cal + n.cal, protein: sum.protein + n.protein, carb: sum.carb + n.carb, fat: sum.fat + n.fat, sodium: sum.sodium + n.sodium };
  }, { cal: 0, protein: 0, carb: 0, fat: 0, sodium: 0 });
  const toggleFilter = (filter: string) => setFilters(current => current.includes(filter) ? current.filter(value => value !== filter) : [...current, filter]);
  const addToTray = (item: Item, size = sizes[item.id] ?? item.defaultPortion) => setTray(current => [...current, { id: Date.now() + Math.random(), item, size }]);
  const reset = () => { setCategory('All Lunch Items'); setQuery(''); setFilters([]); setSort('menu'); };

  return <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <div className="mb-5 rounded-xl bg-[#2c4a22] px-4 py-3 text-center text-xs text-white sm:text-sm"><b className="text-[#d4a359]">OFFICIAL NUTRITION GUIDE</b> · Edition 1 (Effective 9/2/2026) · Mix &amp; Match any two half portions with You Pick Two®</div>
    <header className="rounded-3xl bg-gradient-to-br from-[#2c4a22] via-[#35532a] to-[#2b2118] p-6 text-[#faf7f2] shadow-lg sm:p-10">
      <p className="text-xs font-bold uppercase tracking-[.18em] text-[#e8bd74]">Warm Bakery-Cafe Classics · Nutrition Edition 9/2/2026</p>
      <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">Panera Bread® Lunch Menu</h1>
      <p className="mt-4 max-w-3xl leading-7 text-white/85">Explore Panera Bread lunch sandwiches, salads, soups, market bowls, sides, bakery items, and drinks. Compare portion sizes and nutrition, then build a lunch tray with live macro totals.</p>
      <div className="mt-6 flex flex-wrap gap-3"><a href="#lunch-menu" className="rounded-xl bg-[#d4a359] px-5 py-3 text-sm font-bold text-[#2b2118]">Explore lunch menu</a><a href="#lunch-tray" className="rounded-xl border border-white/35 px-5 py-3 text-sm font-semibold text-white">Build your lunch tray</a><a href="/nutrition-menu" className="rounded-xl border border-white/35 px-5 py-3 text-sm font-semibold text-white">Nutrition guide</a></div>
      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-5">{[['Calories', totals.cal], ['Protein', `${totals.protein}g`], ['Carbs', `${totals.carb}g`], ['Fat', `${totals.fat}g`], ['Sodium', `${totals.sodium}mg`]].map(([label, value]) => <div key={String(label)} className="rounded-xl bg-black/20 p-3 text-center"><b className="block text-lg">{value}</b><span className="text-xs text-white/75">{label}</span></div>)}</div>
    </header>

    <section id="lunch-menu" className="mt-9 scroll-mt-5">
      <div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#9b6b2d]">Lunch menu</p><h2 className="mt-2 font-serif text-3xl font-bold text-[#2c251d] sm:text-4xl">Find your lunch</h2><p className="mt-2 text-sm text-stone-600">Choose a portion on a card to update its calorie and macro summary. Open the nutrition details directly below each item.</p></div>
      <nav aria-label="Menu Categories" className="mt-5 flex gap-2 overflow-x-auto pb-2">{categories.map(value => <button key={value} onClick={() => setCategory(value)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${category === value ? 'bg-[#2c4a22] text-white' : 'border border-[#e6dfd5] bg-white text-[#2b2118]'}`}>{value}</button>)}</nav>
      <div className="mt-3 grid gap-3 rounded-2xl border border-[#e6dfd5] bg-white p-4 md:grid-cols-[1fr_14rem]"><input aria-label="Search lunch items" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search sandwiches, soups, salads, ingredients…" className="rounded-xl border border-[#e6dfd5] bg-[#faf7f2] px-4 py-3 text-sm"/><select aria-label="Sort menu" value={sort} onChange={e => setSort(e.target.value)} className="rounded-xl border border-[#e6dfd5] bg-[#faf7f2] px-4 py-3 text-sm"><option value="menu">Sort: Menu order</option><option value="name">Name: A to Z</option><option value="calAsc">Calories: low to high</option><option value="proDesc">Protein: high to low</option></select></div>
      <div className="mt-4 flex flex-wrap items-center gap-2"><span className="mr-1 text-xs font-bold uppercase tracking-wide text-stone-500">Dietary filters:</span>{[['highProtein','High protein (25g+)'],['under500','Under 500 cal'],['vegetarian','Vegetarian'],['nutFree','No nuts listed']].map(([key,label]) => <button key={key} aria-pressed={filters.includes(key)} onClick={() => toggleFilter(key)} className={`rounded-full px-3.5 py-2 text-xs font-semibold ${filters.includes(key) ? 'bg-[#2c4a22] text-white' : 'border border-[#e6dfd5] bg-white text-stone-700'}`}>{label}</button>)}</div>
      <p className="mt-4 text-sm text-stone-500">Showing {filtered.length} of {items.length} lunch items</p>
      {filtered.length ? <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(item => {
        const selected = sizes[item.id] ?? item.defaultPortion;
        const n = getPortion(item, selected);
        return <article key={item.id} className="rounded-2xl border border-[#e6dfd5] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-start justify-between gap-3"><div><span className="rounded-full bg-[#ebf0e8] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#2c4a22]">{item.category}</span><h3 className="mt-3 font-serif text-lg font-bold leading-snug text-[#2b2118]">{item.name}</h3></div><span aria-hidden="true" className="text-2xl">{item.category.includes('Sandwich') ? '🥪' : item.category.includes('Soup') ? '🥣' : item.category.includes('Salad') ? '🥗' : item.category.includes('Drink') ? '🥤' : '🍽️'}</span></div>
          <p className="mt-3 text-sm leading-6 text-stone-600">{item.description}</p><p className="mt-2 text-xs text-stone-500">Bread / size: {item.bread}</p>
          <div className="mt-4 flex flex-wrap gap-2">{Object.keys(item.portions).map(size => <button key={size} aria-pressed={selected === size} onClick={() => setSizes(current => ({ ...current, [item.id]: size }))} className={`rounded-lg border px-3 py-2 text-xs font-semibold ${selected === size ? 'border-[#2c4a22] bg-[#ebf0e8] text-[#2c4a22] ring-1 ring-[#2c4a22]' : 'border-[#e6dfd5] bg-white text-stone-700'}`}>{size} · {item.portions[size].cal} cal</button>)}</div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3"><span className="font-bold text-[#2c4a22]">{n.cal} calories</span><span className="text-sm text-stone-600">{n.protein}g protein · {n.sodium}mg sodium</span></div>
          <details className="mt-3 border-t border-stone-100 pt-3"><summary className="cursor-pointer text-sm font-bold text-[#2c4a22]">Nutrition facts &amp; serving sizes</summary><div className="mt-3 space-y-3">{Object.entries(item.portions).map(([size, value]) => <div key={size} className="rounded-xl border border-[#e6dfd5] bg-[#faf7f2] p-3"><div className="flex justify-between gap-2 border-b-2 border-[#2b2118] pb-2 text-sm font-bold"><span>{size} · {value.serving}</span><span>{value.cal} calories</span></div><div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-stone-700"><span>Calories from fat: {value.fatCal}</span><span>Total fat: {value.fat}g</span><span>Saturated fat: {value.satFat}g</span><span>Trans fat: {value.transFat}g</span><span>Cholesterol: {value.chol}mg</span><span>Sodium: {value.sodium}mg</span><span>Total carbohydrate: {value.carb}g</span><span>Dietary fiber: {value.fiber}g</span><span>Total sugars: {value.sugar}g</span><span>Protein: {value.protein}g</span></div><p className="mt-2 text-right text-[10px] font-semibold text-stone-500">% Daily Values are based on a 2,000 calorie diet.</p></div>)}</div></details>
          <div className="mt-3 flex flex-wrap gap-2">{item.vegetarian && <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-800">Vegetarian</span>}{item.nutFree && <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900">No nuts listed</span>}</div>
          <button onClick={() => addToTray(item)} className="mt-4 w-full rounded-xl bg-[#2c4a22] px-4 py-3 text-sm font-bold text-white hover:bg-[#3b5e2b]">Add {selected.toLowerCase()} to lunch tray</button>
        </article>;
      })}</div> : <div className="my-6 rounded-3xl border border-[#e6dfd5] bg-white px-4 py-12 text-center"><div className="mb-3 text-3xl">🥖</div><h3 className="font-serif text-xl font-bold">No menu items match your current filters</h3><p className="mt-1 text-sm text-stone-600">Try switching your dietary and search filters to explore the full 9/2/2026 Panera Bread lunch menu.</p><button onClick={reset} className="mt-4 rounded-full bg-[#2c4a22] px-5 py-2.5 text-sm font-semibold text-white">Reset all filters</button></div>}
    </section>

    <section id="lunch-tray" className="mt-12 scroll-mt-5 rounded-3xl border border-[#e6dfd5] bg-white p-6 shadow-sm sm:p-8"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#9b6b2d]">You Pick Two® &amp; Meal Planner</p><h2 className="mt-2 font-serif text-2xl font-bold text-[#2b2118]">My Lunch Tray</h2><p className="mt-2 text-sm text-stone-600">Add any two half or cup items to build a You Pick Two® pairing. Nutrition totals update as you add items.</p></div><button onClick={() => setTray([])} className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold">Reset tray</button></div>
      {tray.length === 0 ? <p className="mt-5 rounded-xl bg-[#faf7f2] p-4 text-sm text-stone-600">Your lunch tray is empty. Add items from the menu to see combined nutrition.</p> : <div className="mt-5 space-y-2">{tray.map(entry => { const n = getPortion(entry.item, entry.size); return <div key={entry.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#faf7f2] p-3 text-sm"><span><b>{entry.item.name}</b> · {entry.size} · {n.cal} cal · {n.protein}g protein</span><button aria-label={`Remove ${entry.item.name} from tray`} onClick={() => setTray(current => current.filter(row => row.id !== entry.id))} className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold">Remove</button></div>; })}</div>}
      <div className="mt-5 grid grid-cols-2 gap-2 text-center sm:grid-cols-5">{[['Calories', totals.cal],['Protein',`${totals.protein}g`],['Carbs',`${totals.carb}g`],['Fat',`${totals.fat}g`],['Sodium',`${totals.sodium}mg`]].map(([label,value]) => <div key={String(label)} className="rounded-xl bg-[#ebf0e8] p-3"><b className="block text-lg text-[#2c4a22]">{value}</b><span className="text-xs text-stone-600">{label}</span></div>)}</div>
      <p className="mt-4 rounded-xl bg-[#faf7f2] p-3 text-xs text-stone-600">A You Pick Two® pairing is typically any two eligible half or cup portions. Availability and eligibility may vary by café.</p>
    </section>

    <footer className="mt-12 rounded-2xl bg-[#2b2118] p-6 text-sm leading-6 text-stone-200"><h2 className="font-bold text-white">Nutrition information</h2><p className="mt-2">Nutrition figures are shown per serving according to the Panera Bread® Nutrition Guide, Edition 1, effective September 2, 2026. Daily Values are based on a 2,000 calorie diet. Customizations may change nutrition information.</p><p className="mt-3">Menu availability and portion options may vary by café. The supplied lunch guide does not list prices, so prices are not displayed here. Please check your local café for current pricing.</p><p className="mt-4 border-t border-white/15 pt-4 text-xs text-stone-300">© 2026 Panera Bread® Lunch Menu &amp; Interactive Nutrition Guide.</p></footer>
  </main>;
}
