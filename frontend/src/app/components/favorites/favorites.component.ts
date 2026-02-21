import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RecipeService } from '../../services/recipe.service';
import { FavoriteRecipe } from '../../models/recipe.model';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatSnackBarModule, MatProgressSpinnerModule],
  template: `
    <h1>❤️ Favorite Recipes</h1>
    <div class="loading-spinner" *ngIf="loading"><mat-spinner diameter="50"></mat-spinner></div>
    <div *ngIf="!loading && favorites.length === 0" class="empty">
      <mat-icon class="empty-icon">favorite_border</mat-icon>
      <p>No favorites yet. Generate a recipe and save it!</p>
    </div>
    <div class="card-grid" *ngIf="!loading">
      <mat-card *ngFor="let fav of favorites" class="recipe-card">
        <mat-card-header>
          <mat-card-title>{{ fav.recipe.title }}</mat-card-title>
          <mat-card-subtitle>
            ⏱️ {{ fav.recipe.cookingTime }} min | 📊 {{ fav.recipe.difficulty }} | 🔥 {{ fav.recipe.calories }} cal
          </mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>{{ fav.recipe.description | slice:0:120 }}...</p>
        </mat-card-content>
        <mat-card-actions>
          <a mat-button [routerLink]="['/recipe', fav.recipe.id]" color="primary">
            <mat-icon>visibility</mat-icon> View
          </a>
          <button mat-button color="warn" (click)="removeFavorite(fav.recipe.id!)">
            <mat-icon>delete</mat-icon> Remove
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
export class FavoritesComponent implements OnInit {
  favorites: FavoriteRecipe[] = [];
  loading = true;

  constructor(private recipeService: RecipeService, private snackBar: MatSnackBar) {}

  ngOnInit() {
    this.loadFavorites();
  }

  loadFavorites() {
    this.recipeService.getFavorites().subscribe({
      next: (favs) => { this.favorites = favs; this.loading = false; },
      error: () => this.loading = false
    });
  }

  removeFavorite(recipeId: number) {
    this.recipeService.removeFromFavorites(recipeId).subscribe({
      next: () => {
        this.favorites = this.favorites.filter(f => f.recipe.id !== recipeId);
        this.snackBar.open('Removed from favorites', 'Close', { duration: 2000 });
      }
    });
  }
}
