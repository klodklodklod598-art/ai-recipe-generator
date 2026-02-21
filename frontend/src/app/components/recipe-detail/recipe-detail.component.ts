import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RecipeService } from '../../services/recipe.service';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule, MatProgressSpinnerModule, MatSnackBarModule],
  template: `
    <div class="loading-spinner" *ngIf="loading"><mat-spinner diameter="50"></mat-spinner></div>
    <div class="detail-container" *ngIf="recipe && !loading">
      <button mat-button (click)="goBack()"><mat-icon>arrow_back</mat-icon> Back</button>

      <mat-card class="recipe-detail-card">
        <mat-card-header>
          <mat-card-title class="recipe-title">{{ recipe.title }}</mat-card-title>
        </mat-card-header>

        <mat-card-content>
          <div class="meta-chips">
            <mat-chip-set>
              <mat-chip>⏱️ {{ recipe.cookingTime }} min</mat-chip>
              <mat-chip>📊 {{ recipe.difficulty }}</mat-chip>
              <mat-chip>🔥 {{ recipe.calories }} cal</mat-chip>
            </mat-chip-set>
          </div>

          <p class="description">{{ recipe.description }}</p>

          <div class="section">
            <h2>🥕 Ingredients</h2>
            <div class="ingredients-grid">
              <div class="ingredient-item" *ngFor="let ing of recipe.ingredients">
                <mat-icon>check_circle_outline</mat-icon>
                <span>{{ ing }}</span>
              </div>
            </div>
          </div>

          <div class="section">
            <h2>📝 Instructions</h2>
            <p class="instructions">{{ recipe.instructions }}</p>
          </div>
        </mat-card-content>

        <mat-card-actions>
          <button mat-raised-button color="warn" (click)="addToFavorites()">
            <mat-icon>favorite</mat-icon> Add to Favorites
          </button>
          <button mat-raised-button color="accent" (click)="deleteRecipe()">
            <mat-icon>delete</mat-icon> Delete
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .detail-container { max-width: 800px; margin: 0 auto; }
    .recipe-title { font-size: 2em !important; }
    .meta-chips { margin: 16px 0; }
    .description { font-size: 1.1em; color: #666; margin: 20px 0; }
    .section { margin: 24px 0; }
    .section h2 { margin-bottom: 12px; }
    .ingredients-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .ingredient-item { display: flex; align-items: center; gap: 8px; }
    .ingredient-item mat-icon { color: #4caf50; font-size: 20px; }
    .instructions { white-space: pre-line; line-height: 1.8; font-size: 1.05em; }
  `]
})
export class RecipeDetailComponent implements OnInit {
  recipe: Recipe | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recipeService: RecipeService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.recipeService.getRecipeById(id).subscribe({
      next: (r) => { this.recipe = r; this.loading = false; },
      error: () => { this.loading = false; this.router.navigate(['/']); }
    });
  }

  goBack() { this.router.navigate(['/']); }

  addToFavorites() {
    if (this.recipe?.id) {
      this.recipeService.addToFavorites(this.recipe.id).subscribe({
        next: () => this.snackBar.open('Added to favorites! ❤️', 'Close', { duration: 2000 }),
        error: () => this.snackBar.open('Already in favorites', 'Close', { duration: 2000 })
      });
    }
  }

  deleteRecipe() {
    if (this.recipe?.id) {
      this.recipeService.deleteRecipe(this.recipe.id).subscribe({
        next: () => { this.snackBar.open('Recipe deleted', 'Close', { duration: 2000 }); this.router.navigate(['/']); }
      });
    }
  }
}
