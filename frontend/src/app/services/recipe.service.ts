import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Recipe, GenerateRecipeRequest, FavoriteRecipe, ShoppingListItem } from '../models/recipe.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class RecipeService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  generateRecipe(request: GenerateRecipeRequest): Observable<Recipe> {
    return this.http.post<Recipe>(`${this.apiUrl}/recipes/generate`, request);
  }

  getAllRecipes(): Observable<Recipe[]> {
    return this.http.get<Recipe[]>(`${this.apiUrl}/recipes`);
  }

  getRecipeById(id: number): Observable<Recipe> {
    return this.http.get<Recipe>(`${this.apiUrl}/recipes/${id}`);
  }

  deleteRecipe(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/recipes/${id}`);
  }

  // Favorites
  getFavorites(): Observable<FavoriteRecipe[]> {
    return this.http.get<FavoriteRecipe[]>(`${this.apiUrl}/recipes/favorites`);
  }

  addToFavorites(recipeId: number): Observable<FavoriteRecipe> {
    return this.http.post<FavoriteRecipe>(`${this.apiUrl}/recipes/favorites/${recipeId}`, {});
  }

  removeFromFavorites(recipeId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/recipes/favorites/${recipeId}`);
  }

  // Shopping List
  getShoppingList(): Observable<ShoppingListItem[]> {
    return this.http.get<ShoppingListItem[]>(`${this.apiUrl}/shopping-list`);
  }

  addToShoppingList(items: { itemName: string; quantity: string }[]): Observable<ShoppingListItem[]> {
    return this.http.post<ShoppingListItem[]>(`${this.apiUrl}/shopping-list`, { userId: 'default', items });
  }

  deleteShoppingItem(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/shopping-list/${id}`);
  }

  toggleShoppingItem(id: number): Observable<ShoppingListItem> {
    return this.http.patch<ShoppingListItem>(`${this.apiUrl}/shopping-list/${id}/toggle`, {});
  }
}
