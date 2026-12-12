import data from '@/data/menu.json';
import type { MenuItem } from '@/types/menu';
export const menuItems = data as MenuItem[];
export const slugify = (value:string) => value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const hasNutritionAndAllergenDetails = (item: MenuItem) => {
  const hasNutrition = Object.entries(item.nutrition ?? {}).some(([key, value]) => key !== 'servingSize' && value !== undefined && value !== null && String(value).trim() !== '');
  const hasAllergenDetails = Boolean(item.allergens?.some((allergen) => allergen.trim()) || item.allergenNotes?.trim());
  return hasNutrition && hasAllergenDetails;
};
