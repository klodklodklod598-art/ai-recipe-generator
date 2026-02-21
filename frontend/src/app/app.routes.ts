import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { RecipeDetailComponent } from './components/recipe-detail/recipe-detail.component';
import { FavoritesComponent } from './components/favorites/favorites.component';
import { ShoppingListComponent } from './components/shopping-list/shopping-list.component';
import { HistoryComponent } from './components/history/history.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'recipe/:id', component: RecipeDetailComponent },
  { path: 'favorites', component: FavoritesComponent },
  { path: 'shopping-list', component: ShoppingListComponent },
  { path: 'history', component: HistoryComponent },
  { path: '**', redirectTo: '' }
];
