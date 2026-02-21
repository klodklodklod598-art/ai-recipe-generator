import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RecipeService } from '../../services/recipe.service';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule, MatProgressSpinnerModule, MatSnackBarModule],
  template: `
    <h1>📜 Recipe History</h1>
    <div class="loading-spinner" *ngIf="loading"><mat-spinner diameter="50"></mat-spinner></div>
    <div *ngIf="!loading && recipes.length === 0" class="empty">
      <mat-icon class="empty-icon">history</mat-icon>
      <p>No recipes generated yet. Go to Home and create your first recipe!</p>
    </div>
    <div class="card-grid" *ngIf="!loading">
      <mat-card *ngFor="let recipe of recipes" class="recipe-card">
        <mat-card-header>
          <mat-card-title>{{ recipe.title }}</mat-card-title>
          <mat-card-subtitle>
            ⏱️ {{ recipe.cookingTime }} min | 📊 {{ recipe.difficulty }} | 🔥 {{ recipe.calories }} cal
          </mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>{{ recipe.description | slice:0:150 }}...</p>
          <div class="chip-list">
            <mat-chip-set>
              <mat-chip *ngFor="let ing of recipe.ingredients | slice:0:4">{{ ing }}</mat-chip>
              <mat-chip *ngIf="recipe.ingredients.length > 4">+{{ recipe.ingredients.length - 4 }} more</mat-chip>
            </mat-chip-set>
          </div>
        </mat-card-content>
        <mat-card-actions>
          <a mat-button [routerLink]="['/recipe', recipe.id]" color="primary">
            <mat-icon>visibility</mat-icon> View
          </a>
          <button mat-button color="warn" (click)="addToFavorites(recipe.id!)">
            <mat-icon>favorite_border</mat-icon> Favorite
          </button>
          <button mat-button (click)="deleteRecipe(recipe.id!)">
            <mat-icon>delete_outline</mat-icon> Delete
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    h1 { text-align: center; }
    .empty { text-align: center; padding: 60px 20px; color: #999; }
    .empty-icon { font-size: 64px; width: 64px; height: 64px; color: #ddd; }
  `]
})
export class HistoryComponent implements OnInit {
  recipes: Recipe[] = [];
  loading = true;

  constructor(private recipeService: RecipeService, private snackBar: MatSnackBar) {}

  ngOnInit() { this.loadRecipes(); }

  loadRecipes() {
    this.recipeService.getAllRecipes().subscribe({
      next: (recipes) => { this.recipes = recipes; this.loading = false; },
      error: () => this.loading = false
    });
  }

  addToFavorites(id: number) {
    this.recipeService.addToFavorites(id).subscribe({
      next: () => this.snackBar.open('Added to favorites! ❤️', 'Close', { duration: 2000 }),
      error: () => this.snackBar.open('Already in favorites', 'Close', { duration: 2000 })
    });
  }

  deleteRecipe(id: number) {
    this.recipeService.deleteRecipe(id).subscribe({
      next: () => {
        this.recipes = this.recipes.filter(r => r.id !== id);
        this.snackBar.open('Recipe deleted', 'Close', { duration: 2000 });
      }
    });
  }
}
