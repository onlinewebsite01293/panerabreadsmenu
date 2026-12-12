import Image from 'next/image';
import Link from 'next/link';
import {menuItems,slugify} from '@/lib/menu';

type Props={restaurantSlug:string;restaurantName:string;currentCategory?:string};

export default function RestaurantMenuCategories({restaurantSlug,restaurantName,currentCategory}:Props){
  const grouped=new Map<string,typeof menuItems>();
  for(const item of menuItems){
    const slug=item.restaurantSlug||slugify(item.restaurant);
    if(slug!==restaurantSlug)continue;
    const categoryItems=grouped.get(item.category)||[];
    categoryItems.push(item);
    grouped.set(item.category,categoryItems);
  }
  const categories=[...grouped.entries()].filter(([category])=>slugify(category)!==currentCategory);
  if(!categories.length)return null;

  return <section className="mt-14" aria-label={`${restaurantName} menu categories`}>
    <p className="text-xs font-black uppercase tracking-[.18em] text-orange-600">Keep exploring</p>
    <h2 className="mt-2 text-2xl font-black sm:text-3xl">Check Out More {restaurantName} Menu</h2>
    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map(([category,items])=>{
        const image=items.find(item=>item.imageUrl)?.imageUrl;
        const emoji=items[0].emoji;
        return <Link key={category} href={`/menu/${slugify(category)}`} className="group overflow-hidden rounded-3xl border border-orange-100 bg-white transition hover:-translate-y-1 hover:shadow-lg">
          <div className="relative grid h-48 place-items-center overflow-hidden bg-gradient-to-br from-orange-50 to-amber-100">
            {image?<Image src={image} alt={`${restaurantName} ${category}`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition group-hover:scale-105"/>:<span className="text-7xl">{emoji}</span>}
            <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-stone-800">{items.length} {items.length===1?'item':'items'}</span>
          </div>
          <div className="flex items-center justify-between gap-3 p-5">
            <h3 className="text-lg font-extrabold">{category}</h3>
            <span aria-hidden="true" className="text-xl text-orange-600 transition group-hover:translate-x-1">→</span>
          </div>
        </Link>;
      })}
    </div>
  </section>;
}
