import Image from 'next/image';

type Props={slug:string;restaurantName:string;imageUrl?:string;emoji:string;itemCount:number};

export default function MenuPdfDownload({slug,restaurantName,imageUrl,emoji,itemCount}:Props){
  return <section aria-label={`Download ${restaurantName} menu`} className="mt-6 grid gap-5 overflow-hidden rounded-3xl border border-slate-700 bg-[#101a2d] p-4 text-white shadow-lg sm:grid-cols-[150px_1fr] sm:items-center sm:p-6">
    <div className="relative h-36 overflow-hidden rounded-2xl border border-white/15 bg-slate-800">
      {imageUrl?<Image src={imageUrl} alt={`${restaurantName} menu`} fill sizes="150px" className="object-cover"/>:<div className="grid h-full place-items-center text-6xl">{emoji}</div>}
      <span className="absolute left-2 top-2 rounded-md bg-red-600 px-2 py-1 text-[11px] font-black tracking-wide">PDF</span>
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-8 text-sm font-bold">{restaurantName}</span>
    </div>
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-xl font-black sm:text-2xl">{restaurantName} Menu</h2>
        <span className="rounded-md border border-slate-600 bg-slate-800 px-2 py-1 text-xs font-semibold text-slate-300">PDF</span>
      </div>
      <p className="mt-2 text-sm text-slate-300">Complete menu · {itemCount} items · Prices and calories</p>
      <a href={`/menu-pdfs/${slug}-menu.pdf`} download className="mt-4 flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 px-5 py-3 text-center font-extrabold text-white shadow-lg shadow-orange-950/40 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/></svg>
        Download Full Menu (PDF)
      </a>
    </div>
  </section>;
}
