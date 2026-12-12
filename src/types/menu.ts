export type NutritionInfo={calories?:number|string;servingSize?:string;totalFat?:number|string;saturatedFat?:number|string;transFat?:number|string;cholesterol?:number|string;sodium?:number|string;totalCarbohydrates?:number|string;dietaryFiber?:number|string;totalSugars?:number|string;protein?:number|string};

export type MenuFaq={question:string;answer:string};
export type MenuItem={slug:string;name:string;restaurant:string;restaurantSlug:string;category:string;categoryDescription?:string;subcategory?:string;price:number;calories:number|string;description:string;tags:string[];emoji:string;imageUrl?:string;featured?:boolean;nutrition?:NutritionInfo;allergens?:string[];allergenNotes?:string;restaurantCategories?:string[];faqs?:MenuFaq[]};
