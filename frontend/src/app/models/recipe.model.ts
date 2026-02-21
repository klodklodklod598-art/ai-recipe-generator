export interface Recipe {
  id?: number;
  title: string;
  description: string;
  ingredients: string[];
  instructions: string;
  cookingTime: number;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  calories: number;
  imageUrl: string;
  createdAt?: string;
}

export interface GenerateRecipeRequest {
  ingredients: string[];
  maxCookingTime?: number;
  difficulty?: 'EASY' | 'MEDIUM' | 'HARD';
  maxCalories?: number;
}

export interface FavoriteRecipe {
  id: number;
  userId: string;
  recipe: Recipe;
  addedAt: string;
}

export interface ShoppingListItem {
  id?: number;
  userId: string;
  itemName: string;
  quantity: string;
  purchased: boolean;
}
