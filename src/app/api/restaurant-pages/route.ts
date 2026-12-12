import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { revalidatePath } from 'next/cache';
import { menuItems, slugify } from '@/lib/menu';
import type { RestaurantPage } from '@/types/restaurant-page';
import type { MenuFaq } from '@/types/menu';

export async function POST(request: Request) {
  if (process.env.NODE_ENV !== 'development') return Response.json({ error: 'Creating pages is enabled on localhost only.' }, { status: 403 });
  const origin = request.headers.get('origin'), host = request.headers.get('host');
  if (!origin || !host || new URL(origin).host !== host || !['localhost', '127.0.0.1', '[::1]'].includes(new URL(origin).hostname)) return Response.json({ error: 'Open this form from localhost to save a page.' }, { status: 403 });
  const form = await request.formData();
  const restaurantSlug = String(form.get('restaurantSlug') || '').trim();
  const restaurantName = String(form.get('restaurantName') || '').trim();
  const title = String(form.get('title') || '').trim();
  const description = String(form.get('description') || '').trim();
  const content = String(form.get('content') || '').trim();
  const slug = slugify(title);
  if (!restaurantSlug || !restaurantName || !title || !slug || description.length < 20 || !content) return Response.json({ error: 'Enter a restaurant, title, SEO description (at least 20 characters), and page content.' }, { status: 400 });
  const parseArray = (key: string): string[] => { try { const value = JSON.parse(String(form.get(key) || '[]')); return Array.isArray(value) ? value.filter((x): x is string => typeof x === 'string') : []; } catch { return []; } };
  const categorySlugs = parseArray('categorySlugs');
  const itemSlugs = parseArray('itemSlugs');
  const thumbnailItemSlug = String(form.get('thumbnailItemSlug') || '').trim();
  const restaurantItems = menuItems.filter(menuItem => (menuItem.restaurantSlug || slugify(menuItem.restaurant)) === restaurantSlug);
  if (categorySlugs.some(category => !restaurantItems.some(menuItem => slugify(menuItem.category) === category)) || itemSlugs.some(item => !restaurantItems.some(menuItem => menuItem.slug === item))) return Response.json({ error: 'Choose categories and menu items from the selected restaurant.' }, { status: 400 });
  if (thumbnailItemSlug && !itemSlugs.includes(thumbnailItemSlug)) return Response.json({ error: 'Choose the thumbnail from the menu items selected for this page.' }, { status: 400 });
  let faqs: MenuFaq[] = [];
  try { const value = JSON.parse(String(form.get('faqs') || '[]')); if (Array.isArray(value)) faqs = value.filter((x): x is MenuFaq => typeof x?.question === 'string' && typeof x?.answer === 'string').slice(0, 5); } catch { /* optional FAQs */ }
  const file = path.join(process.cwd(), 'src', 'data', 'restaurant-pages.json');
  const pages = JSON.parse(await readFile(file, 'utf8')) as RestaurantPage[];
  if (pages.some(page => page.restaurantSlug === restaurantSlug && page.slug === slug)) return Response.json({ error: 'A page with this URL already exists for the selected restaurant.' }, { status: 409 });
  if (menuItems.some(menuItem => (menuItem.restaurantSlug || slugify(menuItem.restaurant)) === restaurantSlug && slugify(menuItem.category) === slug)) return Response.json({ error: 'This URL matches an existing menu category. Choose a different page title.' }, { status: 409 });
  pages.push({ restaurantSlug, restaurantName, slug, title, description, content, categorySlugs, itemSlugs, thumbnailItemSlug: thumbnailItemSlug || undefined, faqs });
  await writeFile(file, JSON.stringify(pages, null, 2) + '\n', 'utf8');
  revalidatePath(`/menu/${restaurantSlug}/${slug}`);
  revalidatePath('/menu');
  return Response.json({ slug, restaurantSlug });
}
