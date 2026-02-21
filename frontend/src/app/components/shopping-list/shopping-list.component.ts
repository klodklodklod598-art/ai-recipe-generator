import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RecipeService } from '../../services/recipe.service';
import { ShoppingListItem } from '../../models/recipe.model';

@Component({
  selector: 'app-shopping-list',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatListModule, MatCheckboxModule,
    MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, MatProgressSpinnerModule],
  template: `
    <h1>🛒 Shopping List</h1>

    <mat-card class="add-card">
      <mat-card-content>
        <div class="add-form">
          <mat-form-field appearance="outline" class="flex-grow">
            <mat-label>Add item</mat-label>
            <input matInput [(ngModel)]="newItemName" (keyup.enter)="addItem()" placeholder="e.g. Tomatoes">
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Quantity</mat-label>
            <input matInput [(ngModel)]="newItemQty" (keyup.enter)="addItem()" placeholder="e.g. 500g">
          </mat-form-field>
          <button mat-raised-button color="primary" (click)="addItem()" [disabled]="!newItemName.trim()">
            <mat-icon>add</mat-icon> Add
          </button>
        </div>
      </mat-card-content>
    </mat-card>

    <div class="loading-spinner" *ngIf="loading"><mat-spinner diameter="40"></mat-spinner></div>

    <div *ngIf="!loading && items.length === 0" class="empty">
      <mat-icon class="empty-icon">shopping_cart</mat-icon>
      <p>Your shopping list is empty</p>
    </div>

    <mat-card *ngIf="!loading && items.length > 0">
      <mat-list>
        <mat-list-item *ngFor="let item of items" class="shopping-item">
          <mat-checkbox [checked]="item.purchased" (change)="toggleItem(item)" class="item-check">
            <span [class.purchased]="item.purchased">
              {{ item.itemName }}
              <span class="quantity" *ngIf="item.quantity"> ({{ item.quantity }})</span>
            </span>
          </mat-checkbox>
          <button mat-icon-button color="warn" (click)="deleteItem(item.id!)">
            <mat-icon>delete_outline</mat-icon>
          </button>
        </mat-list-item>
      </mat-list>
    </mat-card>
  `,
  styles: [`
    h1 { text-align: center; }
    .add-card { margin-bottom: 20px; }
    .add-form { display: flex; gap: 12px; align-items: flex-start; flex-wrap: wrap; }
    .flex-grow { flex: 1; min-width: 200px; }
    .shopping-item { display: flex; justify-content: space-between; align-items: center; }
    .item-check { flex: 1; }
    .purchased { text-decoration: line-through; color: #999; }
    .quantity { color: #888; font-size: 0.9em; }
    .empty { text-align: center; padding: 60px 20px; color: #999; }
    .empty-icon { font-size: 64px; width: 64px; height: 64px; color: #ddd; }
  `]
})
export class ShoppingListComponent implements OnInit {
  items: ShoppingListItem[] = [];
  loading = true;
  newItemName = '';
  newItemQty = '';

  constructor(private recipeService: RecipeService) {}

  ngOnInit() { this.loadItems(); }

  loadItems() {
    this.recipeService.getShoppingList().subscribe({
      next: (items) => { this.items = items; this.loading = false; },
      error: () => this.loading = false
    });
  }

  addItem() {
    if (!this.newItemName.trim()) return;
    this.recipeService.addToShoppingList([{ itemName: this.newItemName.trim(), quantity: this.newItemQty.trim() }])
      .subscribe({ next: (newItems) => { this.items.push(...newItems); this.newItemName = ''; this.newItemQty = ''; } });
  }

  toggleItem(item: ShoppingListItem) {
    if (item.id) {
      this.recipeService.toggleShoppingItem(item.id).subscribe({
        next: (updated) => { const i = this.items.findIndex(x => x.id === updated.id); if (i >= 0) this.items[i] = updated; }
      });
    }
  }

  deleteItem(id: number) {
    this.recipeService.deleteShoppingItem(id).subscribe({
      next: () => this.items = this.items.filter(i => i.id !== id)
    });
  }
}
