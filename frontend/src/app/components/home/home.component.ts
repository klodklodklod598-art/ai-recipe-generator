import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSliderModule } from '@angular/material/slider';
import { RecipeService } from '../../services/recipe.service';
import { Recipe, GenerateRecipeRequest } from '../../models/recipe.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, MatChipsModule, MatSelectModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatSliderModule],
  template: `
    <div class="home-container">
      <div class="hero">
        <h1>🍳 AI Recipe Generator</h1>
        <p>Enter your available ingredients and let AI create a delicious recipe for you!</p>
      </div>

      <mat-card class="input-card">
        <mat-card-content>
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Enter ingredients (comma separated)</mat-label>
            <textarea matInput [(ngModel)]="ingredientText" rows="3"
              placeholder="e.g. chicken, rice, tomatoes, onion, garlic"></textarea>
            <mat-icon matSuffix>restaurant</mat-icon>
          </mat-form-field>

          <div class="chip-list" *ngIf="parsedIngredients.length > 0">
            <mat-chip-set>
              <mat-chip *ngFor="let ing of parsedIngredients" (removed)="removeIngredient(ing)">
                {{ing}}
                <button matChipRemove><mat-icon>cancel</mat-icon></button>
              </mat-chip>
            </mat-chip-set>
          </div>

          <div class="filters">
            <mat-form-field appearance="outline">
              <mat-label>Max cooking time (min)</mat-label>
              <input matInput type="number" [(ngModel)]="maxCookingTime" min="5" max="180">
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Difficulty</mat-label>
              <mat-select [(ngModel)]="difficulty">
                <mat-option value="">Any</mat-option>
                <mat-option value="EASY">Easy</mat-option>
                <mat-option value="MEDIUM">Medium</mat-option>
                <mat-option value="HARD">Hard</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Max calories</mat-label>
              <input matInput type="number" [(ngModel)]="maxCalories" min="100" max="2000">
            </mat-form-field>
          </div>

          <button mat-raised-button color="primary" class="generate-btn"
            (click)="generateRecipe()" [disabled]="loading || parsedIngredients.length === 0">
            <mat-icon>auto_awesome</mat-icon>
            {{ loading ? 'Generating...' : 'Generate Recipe' }}
          </button>
        </mat-card-content>
      </mat-card>

      <div class="loading-spinner" *ngIf="loading">
        <mat-spinner diameter="50"></mat-spinner>
      </div>

      <mat-card class="result-card" *ngIf="generatedRecipe && !loading">
        <mat-card-header>
          <mat-card-title>{{ generatedRecipe.title }}</mat-card-title>
          <mat-card-subtitle>
            ⏱️ {{ generatedRecipe.cookingTime }} min |
            📊 {{ generatedRecipe.difficulty }} |
            🔥 {{ generatedRecipe.calories }} cal
          </mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p class="description">{{ generatedRecipe.description }}</p>

          <h3>🥕 Ingredients</h3>
          <ul class="ingredients-list">
            <li *ngFor="let ing of generatedRecipe.ingredients">{{ ing }}</li>
          </ul>

          <h3>📝 Instructions</h3>
          <p class="instructions">{{ generatedRecipe.instructions }}</p>
        </mat-card-content>
        <mat-card-actions>
          <button mat-button color="warn" (click)="addToFavorites()">
            <mat-icon>favorite_border</mat-icon> Save to Favorites
          </button>
          <button mat-button color="primary" (click)="viewRecipe()">
            <mat-icon>visibility</mat-icon> View Details
          </button>
          <button mat-button (click)="addMissingToShoppingList()">
            <mat-icon>add_shopping_cart</mat-icon> Add Missing to Shopping List
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .home-container { max-width: 800px; margin: 0 auto; }
    .hero { text-align: center; padding: 30px 0 10px; }
    .hero h1 { font-size: 2.5em; margin-bottom: 10px; }
    .hero p { font-size: 1.2em; color: #666; }
    .input-card { margin: 20px 0; }
    .full-width { width: 100%; }
    .filters { display: flex; gap: 16px; flex-wrap: wrap; margin-top: 10px; }
    .filters mat-form-field { flex: 1; min-width: 150px; }
    .generate-btn { width: 100%; height: 50px; font-size: 16px; margin-top: 10px; }
    .result-card { margin: 20px 0; animation: fadeIn 0.5s ease; }
    .description { font-size: 1.1em; color: #555; margin: 16px 0; }
    .ingredients-list { columns: 2; }
    .ingredients-list li { margin-bottom: 4px; }
    .instructions { white-space: pre-line; line-height: 1.8; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  `]
})
export class HomeComponent {
  ingredientText = '';
  maxCookingTime: number | undefined;
  difficulty = '';
  maxCalories: number | undefined;
  loading = false;
  generatedRecipe: Recipe | null = null;

  get parsedIngredients(): string[] {
    return this.ingredientText.split(',').map(s => s.trim()).filter(s => s.length > 0);
  }

  constructor(private recipeService: RecipeService, private snackBar: MatSnackBar, private router: Router) {}

  removeIngredient(ing: string) {
    const list = this.parsedIngredients.filter(i => i !== ing);
    this.ingredientText = list.join(', ');
  }

  generateRecipe() {
    const request: GenerateRecipeRequest = {
      ingredients: this.parsedIngredients,
      maxCookingTime: this.maxCookingTime,
      difficulty: this.difficulty as any || undefined,
      maxCalories: this.maxCalories
    };
    this.loading = true;
    this.generatedRecipe = null;
    this.recipeService.generateRecipe(request).subscribe({
      next: (recipe) => { this.generatedRecipe = recipe; this.loading = false; },
      error: (err) => {
        this.snackBar.open('Failed to generate recipe. Please try again.', 'Close', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  addToFavorites() {
    if (this.generatedRecipe?.id) {
      this.recipeService.addToFavorites(this.generatedRecipe.id).subscribe({
        next: () => this.snackBar.open('Added to favorites! ❤️', 'Close', { duration: 2000 }),
        error: () => this.snackBar.open('Already in favorites', 'Close', { duration: 2000 })
      });
    }
  }

  viewRecipe() {
    if (this.generatedRecipe?.id) {
      this.router.navigate(['/recipe', this.generatedRecipe.id]);
    }
  }

  addMissingToShoppingList() {
    if (!this.generatedRecipe) return;
    const available = new Set(this.parsedIngredients.map(i => i.toLowerCase()));
    const missing = this.generatedRecipe.ingredients
      .filter(i => !available.has(i.toLowerCase()))
      .map(i => ({ itemName: i, quantity: '' }));
    if (missing.length === 0) {
      this.snackBar.open('You have all ingredients! 🎉', 'Close', { duration: 2000 });
      return;
    }
    this.recipeService.addToShoppingList(missing).subscribe({
      next: () => this.snackBar.open(`Added ${missing.length} items to shopping list 🛒`, 'Close', { duration: 2000 }),
      error: () => this.snackBar.open('Failed to update shopping list', 'Close', { duration: 2000 })
    });
  }
}
