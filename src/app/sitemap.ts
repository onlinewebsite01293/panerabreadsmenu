import type { MetadataRoute } from 'next';
import { hasNutritionAndAllergenDetails, menuItems, slugify } from '@/lib/menu';
export default function sitemap(): MetadataRoute.Sitemap {
 const base=process.env.NEXT_PUBLIC_SITE_URL||'https://panerabreads-menus.com';
 const informational=['about-us','contact-us','gdpr','terms-and-conditions','disclaimer'].map(path=>({url:`${base}/${path}`,changeFrequency:'monthly' as const,priority:0.4}));
 const categories=Array.from(new Set(menuItems.map(item=>slugify(item.category))));
 return [{url:base,changeFrequency:'daily',priority:1},{url:`${base}/menu`,changeFrequency:'daily',priority:0.9},{url:`${base}/catering-menu`,changeFrequency:'weekly',priority:0.8},{url:`${base}/dinner-menu`,changeFrequency:'weekly',priority:0.8},{url:`${base}/lunch-menu`,changeFrequency:'weekly',priority:0.8},{url:`${base}/nutrition-menu`,changeFrequency:'weekly',priority:0.75},{url:`${base}/panera-hours`,changeFrequency:'weekly',priority:0.75},...informational,...categories.map(key=>({url:`${base}/menu/${key}`,changeFrequency:'weekly' as const,priority:0.75})),...menuItems.filter(hasNutritionAndAllergenDetails).map(item=>({url:`${base}/menu/${slugify(item.category)}/${item.slug}`,changeFrequency:'weekly' as const,priority:0.7}))];
}

