import type { Metadata } from 'next';
import Image from 'next/image';
import JsonLd from '@/components/JsonLd';
import catering from '@/data/catering-menu.json';

export const metadata: Metadata = {
  title: 'Panera Bread Catering Menu 2026 | Box Lunches, Trays & Pricing',
  description: 'Browse Panera Bread catering options, boxed lunches, bakery trays, salads, soups, drinks, prices, calories, and FAQs.',
  alternates: { canonical: '/catering-menu' },
};

export default function CateringMenuPage() {
  const faqSchema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: catering.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
  };
  return <main className="mx-auto max-w-7xl px-5 py-10 sm:py-14">
    <JsonLd data={faqSchema}/>
    <nav aria-label="Breadcrumb" className="text-sm text-stone-500"><a href="/" className="hover:text-amber-700">Home</a><span className="mx-2">/</span><span aria-current="page" className="font-semibold text-stone-900">Catering menu</span></nav>
    <header className="mt-6 overflow-hidden rounded-[2rem] bg-[#173b32] text-white shadow-lg">
      <div>
        <div className="p-8 sm:p-12"><p className="text-xs font-bold uppercase tracking-[.22em] text-amber-300">Gather around good food</p><h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">Panera Bread Catering Menu 2026</h1><a href="#catering-options" className="mt-7 inline-flex rounded-full bg-amber-400 px-6 py-3 font-bold text-stone-950 hover:bg-amber-300">Explore catering options ↓</a></div>
      </div>
    </header>
    <figure className="mt-7 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm"><Image src="/images/panera-catering-menu.jpg" alt="Panera Bread catering spread with soups, salads, sandwiches, and sides" width={1080} height={607} className="h-auto max-h-[560px] w-full object-cover object-center"/></figure>
    <p className="mt-7 max-w-5xl text-base leading-8 text-stone-700">{catering.intro}</p>
    <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">Prices and availability may vary by location. Confirm current details with your local café when placing an order.</p>
    <nav aria-label="Catering categories" className="mt-7 flex flex-wrap gap-2">{catering.groups.map((group) => <a key={group.category} href={`#${group.category.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`} className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:border-amber-500">{group.category}</a>)}</nav>
    <div id="catering-options" className="mt-12 space-y-14">{catering.groups.map((group) => <section key={group.category} id={group.category.toLowerCase().replace(/[^a-z0-9]+/g,'-')}><div className="mb-6 border-b border-stone-200 pb-3"><p className="text-xs font-bold uppercase tracking-[.16em] text-amber-700">Catering selections</p><h2 className="mt-1 text-3xl font-black">{group.category}</h2></div><div className="space-y-9">{group.sections.map((section) => <div key={section.name}><h3 className="mb-4 text-xl font-extrabold text-[#173b32]">{section.name}</h3><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{section.items.map((item,index) => <article key={`${item.name}-${index}`} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"><h4 className="font-bold leading-6 text-stone-900">{item.name}</h4><div className="mt-4 flex items-center justify-between gap-3 border-t border-stone-100 pt-3"><span className="text-lg font-black text-amber-800">${item.price.toFixed(2)}</span><span className="text-sm text-stone-600">{item.calories === '—' ? 'Calories vary' : item.calories}</span></div></article>)}</div></div>)}</div></section>)}</div>
    <section className="mt-16 rounded-3xl bg-stone-100 p-6 sm:p-9" aria-labelledby="catering-faq-heading"><p className="text-xs font-bold uppercase tracking-[.18em] text-amber-800">Helpful answers</p><h2 id="catering-faq-heading" className="mt-2 text-3xl font-black">Panera Catering FAQs</h2><div className="mt-6 space-y-3">{catering.faqs.map((faq) => <details key={faq.question} className="rounded-2xl border border-stone-200 bg-white p-5"><summary className="cursor-pointer font-bold text-stone-900">{faq.question}</summary><p className="mt-3 leading-7 text-stone-600">{faq.answer}</p></details>)}</div></section>
  </main>;
}
