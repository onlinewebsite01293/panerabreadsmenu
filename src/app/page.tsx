import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { menuItems, slugify } from '@/lib/menu';

export const metadata: Metadata = {
  title: { absolute: 'Panera Bread Menu 2026 | Full Menu with Prices' },
  description: 'Browse Panera Bread menu items with prices, calories, categories, and subcategories.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'Panera Bread Menu 2026 | Full Menu with Prices',
    description: 'Browse Panera Bread menu items with prices, calories, categories, and subcategories.',
  },
  twitter: {
    card: 'summary',
    title: 'Panera Bread Menu 2026 | Full Menu with Prices',
    description: 'Browse Panera Bread menu items with prices, calories, categories, and subcategories.',
  },
};

const categories = Array.from(new Set(menuItems.map((item) => item.category)))
  .sort((a, b) => {
    const priority = ['Breakfast', 'Sandwiches'];
    const aPriority = priority.indexOf(a);
    const bPriority = priority.indexOf(b);
    if (aPriority !== -1 || bPriority !== -1) {
      return (aPriority === -1 ? priority.length : aPriority) - (bPriority === -1 ? priority.length : bPriority);
    }
    return a.localeCompare(b);
  });

const categoryDetails: Record<string, { icon: string; description: string }> = {
  'Breakfast Egg Sandwiches': { icon: '🍳', description: 'Egg sandwiches, soufflés, and hearty breakfast favorites.' },
  Breakfast: { icon: '🔍', description: 'Bagels, egg sandwiches, soufflés & more.' },
  Sandwiches: { icon: '🥪', description: 'Hot and cold sandwiches on artisan bread.' },
  'Soups & Mac': { icon: '🥣', description: 'Broccoli Cheddar, Tomato, Chicken Noodle & more.' },
  Salads: { icon: '🥗', description: 'Fresh salads with flavorful ingredients.' },
  Bakery: { icon: '🍪', description: 'Cookies, brownies, pastries & breads.' },
  Beverages: { icon: '☕', description: 'Coffee, tea, smoothies & lemonades.' },
  'Sides & Spreads': { icon: '🥖', description: 'Bakery sides, spreads, and extras.' },
  'Market Bowls': { icon: '🍲', description: 'Warm bowls with grains, vegetables, and proteins.' },
  Kids: { icon: '🧃', description: 'Kid-friendly meals and sides.' },
  'Value Duets': { icon: '🍽️', description: 'Pair a half sandwich or salad with a cup of soup.' },
  'Family Feast Value Meals': { icon: '📦', description: 'Family-sized meals made for sharing.' },
};

const states = [['Florida',195],['California',193],['Ohio',133],['New York',127],['Texas',120],['Pennsylvania',113],['Illinois',112],['Virginia',94],['North Carolina',88],['Michigan',81],['New Jersey',81]] as const;
const popularItems = [
  ['Bacon Double Take', '$6.99', '510 kcal'],
  ['Bacon Turkey Bravo', '$8.99', '720 kcal'],
  ['Broccoli Cheddar Soup', 'From $8.49', '360 kcal'],
  ['Chicken Noodle Soup', '$22.99 ($5.75/person)', '430 kcal'],
  ['Chipotle Chicken Avocado Melt', '$9.99', '760 kcal'],
  ['Cinnamon Crunch Bagel', '$2.29', '420 kcal'],
  ['Fuji Apple Chicken Salad', '$11.99', '560 kcal'],
  ['Greek Yogurt with Mixed Berries Parfait', '$5.99', '250 kcal'],
  ['Green Goddess Chicken Cobb Salad', '$13.59', '510 kcal'],
  ['Mac & Cheese', '$10.59', '960 kcal'],
  ['Tuna Salad Sandwich', '$12.39', '550 kcal'],
] as const;
const cities = [['Charlotte','North Carolina',13],['Jacksonville','Florida',12],['Chicago','Illinois',12],['Orlando','Florida',12],['New York','New York',11],['San Antonio','Texas',10],['Washington','District of Columbia',10],['Columbus','Ohio',10],['Miami','Florida',10],['Pittsburgh','Pennsylvania',9]] as const;
const holidays = [['Jan 1',"New Year's Day",'Thursday','Regular Hours'],['Jan 19','Martin Luther King Day','Monday','Regular Hours'],['Feb 16',"Presidents' Day",'Monday','Regular Hours'],['Apr 3','Good Friday','Friday','Regular Hours'],['Apr 5','Easter','Sunday','Regular Hours'],['May 25','Memorial Day','Monday','Regular Hours'],['Jul 4','Independence Day','Saturday','Regular Hours'],['Sep 7','Labor Day','Monday','Regular Hours'],['Oct 12','Columbus Day','Monday','Regular Hours'],['Nov 11','Veterans Day','Wednesday','Regular Hours'],['Nov 25','Day Before Thanksgiving','Wednesday','Regular Hours'],['Nov 26','Thanksgiving','Thursday','Closed'],['Nov 27','Black Friday','Friday','Regular Hours'],['Dec 24','Christmas Eve','Thursday','Regular Hours'],['Dec 25','Christmas Day','Friday','Closed'],['Dec 31',"New Year's Eve",'Thursday','Regular Hours']] as const;

export default async function Home({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = '' } = await searchParams;
  const query = q.trim().toLowerCase();
  const visibleItems = query ? menuItems.filter((item) => `${item.name} ${item.category} ${item.subcategory || ''}`.toLowerCase().includes(query)) : menuItems;
  return <main className="mx-auto max-w-7xl px-5 pb-12 pt-0">
    <section className="relative left-1/2 right-1/2 -ml-[50vw] w-screen overflow-hidden bg-stone-100 shadow-sm">
      <div aria-hidden="true" className="absolute inset-0 bg-[url('/images/bgheader1.jpg')] bg-cover bg-[center_58%]" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/10 sm:via-white/65" />
      <div className="relative mx-auto flex min-h-[420px] max-w-7xl items-center px-5 py-14 sm:min-h-[500px] sm:px-8 sm:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.24em] text-emerald-900">Your Panera menu guide</p>
          <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight text-stone-950 sm:text-6xl">Panera Menu with Prices and Calories</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-stone-800 sm:text-lg">Explore {menuItems.length} menu items by category, compare listed prices, and check calorie information before you order.</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#menu-categories" className="rounded-full bg-[#173b32] px-6 py-3 font-bold text-white transition hover:bg-[#245447]">Explore the menu <span aria-hidden="true">↓</span></a><a href="#menu-search" className="rounded-full border border-stone-500 bg-white/70 px-6 py-3 font-bold text-stone-900 transition hover:bg-white">Search menu</a></div>
        </div>
      </div>
    </section>

    <section id="menu-search" className="mt-8 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="menu-search-heading">
      <div className="mb-4"><h2 id="menu-search-heading" className="text-xl font-black text-stone-900">Find a menu item</h2><p className="mt-1 text-sm text-stone-600">Search by item name, category, or subcategory.</p></div>
      <form action="/" method="get" role="search" className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="menu-query">Search the Panera menu</label>
        <input id="menu-query" name="q" type="search" defaultValue={q} placeholder="Try ‘sandwich’, ‘soup’, or ‘bagel’" className="min-w-0 flex-1 rounded-xl border border-stone-300 px-4 py-3 text-stone-900 outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-100" />
        <button className="rounded-xl bg-[#173b32] px-7 py-3 font-bold text-white hover:bg-[#245447]">Search menu</button>
        {q && <Link href="/" className="rounded-xl border border-stone-300 px-5 py-3 text-center font-semibold text-stone-700 hover:bg-stone-50">Clear</Link>}
      </form>
      {q && <p className="mt-3 text-sm text-stone-600">Showing {visibleItems.length} result{visibleItems.length === 1 ? '' : 's'} for “{q}”.</p>}
    </section>

    <nav aria-label="Related menu guides" className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-xl bg-[#fbf8f2] px-5 py-4 text-sm font-bold text-red-700">
      <Link href="/catering-menu" className="hover:underline">Catering Menu <span aria-hidden="true">→</span></Link>
      <Link href="/lunch-menu" className="hover:underline">Lunch Menu <span aria-hidden="true">→</span></Link>
      <Link href="/dinner-menu" className="hover:underline">Dinner Menu <span aria-hidden="true">→</span></Link>
      <Link href="/nutrition-menu" className="hover:underline">Nutrition Menu <span aria-hidden="true">→</span></Link>
      <Link href="/panera-hours" className="hover:underline">Panera Hours <span aria-hidden="true">→</span></Link>
      <Link href="#menu-categories" className="hover:underline">Browse menu categories <span aria-hidden="true">→</span></Link>
    </nav>

    <section id="menu-categories" className="mt-10 scroll-mt-6" aria-labelledby="menu-categories-heading">
      <div className="text-center"><h2 id="menu-categories-heading" className="text-3xl font-black tracking-tight text-stone-950 sm:text-4xl">Explore the Panera Bread Menu</h2><p className="mt-3 text-base text-stone-600">Everything on the Panera Bread menu, organized by category.</p>{q && <p className="mt-2 text-sm text-stone-500">Your search matches {visibleItems.length} menu item{visibleItems.length === 1 ? '' : 's'}. Choose a category to browse.</p>}</div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[
        ...categories.map((category) => ({ category, href: `/menu/${slugify(category)}`, ...(categoryDetails[category] || { icon: '🍴', description: 'Browse menu items, prices, and calorie information.' }) })),
        { category: 'Catering', href: '/catering-menu', icon: '📦', description: 'Box lunches, trays, and group orders.' },
      ].map(({ category, href, icon, description }) => <Link key={category} href={href} className="group rounded-2xl border border-[#e5ded5] bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173b32]"><span aria-hidden="true" className="text-3xl">{icon}</span><h3 className="mt-4 text-lg font-bold text-stone-950 group-hover:text-[#b8452e]">{category}</h3><p className="mt-2 text-base leading-6 text-stone-600">{description}</p></Link>)}</div>
    </section>

    <section className="mt-14" aria-labelledby="popular-menu-items-heading">
      <div className="mb-5"><p className="text-xs font-bold uppercase tracking-[.18em] text-amber-700">Guest favorites</p><h2 id="popular-menu-items-heading" className="mt-2 text-3xl font-black text-stone-950 sm:text-4xl">Popular Panera Bread Menu Items</h2><p className="mt-2 text-sm text-stone-600">A quick look at popular picks, listed prices, and calories.</p></div>
      <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm"><table className="w-full min-w-[520px] text-left text-sm"><thead className="bg-[#173b32] text-white"><tr><th scope="col" className="px-5 py-4 font-bold">Menu Item</th><th scope="col" className="px-5 py-4 font-bold">Price</th><th scope="col" className="px-5 py-4 font-bold">Calories</th></tr></thead><tbody>{popularItems.map(([name, price, calories]) => <tr key={name} className="border-t border-stone-100 even:bg-[#fbf8f2]"><th scope="row" className="px-5 py-4 font-semibold text-stone-900">{name}</th><td className="px-5 py-4 whitespace-nowrap text-stone-700">{price}</td><td className="px-5 py-4 whitespace-nowrap text-stone-700">{calories}</td></tr>)}</tbody></table></div>
    </section>

    <section aria-label="Full Panera Bread menu image" className="mt-14 border-t border-stone-200 pt-10">
      <Image src="/images/panera-bread-menu.webp" alt="Panera Bread menu with items, prices, and calories" width={1024} height={1536} sizes="(max-width: 768px) 100vw, 896px" className="mx-auto h-auto w-full max-w-4xl rounded-2xl border border-stone-200 shadow-sm" />
    </section>

    <div className="mt-16 space-y-14 border-t border-stone-200 pt-12">
      <section><h2 className="text-3xl font-black">About Panera Bread</h2><div className="mt-4 max-w-4xl space-y-4 leading-7 text-stone-700"><p>Panera Bread is an American fast-casual bakery-café chain known for soups, salads, sandwiches, mac and cheese, pastries and fresh bread.</p><p>The company started in 1981 in St. Louis, Missouri, as the Saint Louis Bread Company. Ron Shaich’s company acquired it in 1993 and later rebranded it Panera Bread. JAB Holding Company took Panera private in 2017.</p></div></section>

      <section><h2 className="text-3xl font-black">Panera Bread locations by state</h2><p className="mt-2 text-sm text-stone-600">Location counts from the supplied content.</p><div className="mt-5 overflow-x-auto rounded-2xl border border-stone-200"><table className="w-full text-left text-sm"><thead className="bg-stone-100"><tr><th className="p-3">Rank</th><th className="p-3">State</th><th className="p-3">Locations</th></tr></thead><tbody>{states.map(([state,count],i)=><tr key={state} className="border-t border-stone-100"><td className="p-3">{i<9?i+1:10}</td><td className="p-3">{state}</td><td className="p-3">{count}</td></tr>)}</tbody></table></div></section>

      <section><h2 className="text-3xl font-black">Cities with the most Panera Bread locations</h2><div className="mt-5 overflow-x-auto rounded-2xl border border-stone-200"><table className="w-full text-left text-sm"><thead className="bg-stone-100"><tr><th className="p-3">Rank</th><th className="p-3">City</th><th className="p-3">State</th><th className="p-3">Locations</th></tr></thead><tbody>{cities.map(([city,state,count],i)=><tr key={city} className="border-t border-stone-100"><td className="p-3">{i+1}</td><td className="p-3">{city}</td><td className="p-3">{state}</td><td className="p-3">{count}</td></tr>)}</tbody></table></div></section>

      <section><h2 className="text-3xl font-black">Panera Bread holiday hours</h2><p className="mt-2 text-sm text-stone-600">The supplied schedule lists these 2026 holiday hours. Hours can vary by café; confirm with your local location.</p><div className="mt-5 overflow-x-auto rounded-2xl border border-stone-200"><table className="w-full text-left text-sm"><thead className="bg-stone-100"><tr><th className="p-3">Date</th><th className="p-3">Holiday</th><th className="p-3">Day</th><th className="p-3">Schedule</th></tr></thead><tbody>{holidays.map(([date,holiday,day,hours])=><tr key={holiday} className="border-t border-stone-100"><td className="p-3">{date}</td><td className="p-3">{holiday}</td><td className="p-3">{day}</td><td className="p-3">{hours}</td></tr>)}</tbody></table></div></section>

      <section><h2 className="text-3xl font-black">Panera contact information</h2><div className="mt-5 grid gap-5 md:grid-cols-2"><article className="rounded-2xl border border-stone-200 bg-white p-6"><h3 className="text-xl font-bold">Customer support and guest care</h3><ul className="mt-3 space-y-2 text-sm leading-6 text-stone-700"><li>Toll-free phone: <a href="tel:18553726372" className="text-amber-800 underline">1-855-3-PANERA (1-855-372-6372)</a></li><li>Phone support: Monday–Saturday, 7:00 AM–7:00 PM CST</li><li>Online ordering technical assistance: 1-855-8-PANERA</li><li>Website: <a href="https://www.panerabread.com/en-us/home.html" className="text-amber-800 underline">Panera Bread</a></li><li>Social support: Panera’s official X and Facebook accounts</li></ul></article><article className="rounded-2xl border border-stone-200 bg-white p-6"><h3 className="text-xl font-bold">Corporate headquarters</h3><p className="mt-3 text-sm leading-6 text-stone-700">Panera, LLC<br/>1400 S. Hwy Dr., Suite 100<br/>Fenton, MO 63026, United States<br/>Main phone: <a href="tel:13149841000" className="text-amber-800 underline">1-314-984-1000</a></p></article></div><h3 className="mt-7 text-xl font-bold">Specialized contacts</h3><ul className="mt-3 grid gap-2 text-sm text-stone-700 sm:grid-cols-2"><li>Coffee: 1-800-346-5459, <a className="underline" href="mailto:info@panera-coffee.com">info@panera-coffee.com</a></li><li>Accessibility: <a className="underline" href="mailto:accessibility@panerabread.com">accessibility@panerabread.com</a></li><li>Fundraising: <a className="underline" href="mailto:fundraising@panerabread.com">fundraising@panerabread.com</a></li><li>Careers: <a className="underline" href="mailto:talentacquisition@panerabread.com">talentacquisition@panerabread.com</a></li><li>Press: <a className="underline" href="mailto:press@panerabread.com">press@panerabread.com</a></li><li>Privacy and legal: <a className="underline" href="mailto:privacy@panerabread.com">privacy@panerabread.com</a>, <a className="underline" href="mailto:asklegal@panerabread.com">asklegal@panerabread.com</a></li></ul></section>

      <section><h2 className="text-3xl font-black">Panera Bread video</h2><div className="mt-5 aspect-video overflow-hidden rounded-2xl bg-stone-100"><iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/NgcYUYCFzis" title="Panera Bread video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div></section>
    </div>
  </main>;
}
