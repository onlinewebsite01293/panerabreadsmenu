import type { Metadata } from 'next';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import PaneraHoursContent from '@/components/PaneraHoursContent';
export const metadata: Metadata = { title: 'Panera Bread Hours', description: 'Panera Bread café hours, breakfast schedule, meal periods, and interactive hours checker.', alternates: { canonical: '/panera-hours' } };
export default async function PaneraHoursPage() {
 const source=await readFile(path.join(process.cwd(),'public','panera-hours-content.html'),'utf8');
 const content=source.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1]??'';
 const scripts=[...source.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map(x=>x[1]).filter(x=>x.trim());
 const config=scripts[0]??'{}'; const logic=scripts[1]??'';
 return <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6"><header className="mb-6 rounded-3xl bg-[#4a5d23] px-6 py-7 text-white shadow-md sm:px-9"><p className="text-xs font-bold uppercase tracking-[.18em] text-amber-200">Cafe guide</p><h1 className="mt-2 text-3xl font-bold sm:text-4xl">Panera Bread Hours</h1><p className="mt-2 text-sm text-stone-100 sm:text-base">Opening times, breakfast cutoffs &amp; daily bakery schedules</p></header><PaneraHoursContent content={content} config={config} logic={logic}/></main>;
}
