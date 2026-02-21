import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule, MatIconModule, MatSidenavModule, MatListModule],
  template: `
    <mat-toolbar color="primary" class="toolbar">
      <button mat-icon-button (click)="sidenav.toggle()">
        <mat-icon>menu</mat-icon>
      </button>
      <span class="logo" routerLink="/">🍳 AI Recipe Generator</span>
      <span class="spacer"></span>
      <button mat-button routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
        <mat-icon>home</mat-icon> Home
      </button>
      <button mat-button routerLink="/favorites" routerLinkActive="active">
        <mat-icon>favorite</mat-icon> Favorites
      </button>
      <button mat-button routerLink="/shopping-list" routerLinkActive="active">
        <mat-icon>shopping_cart</mat-icon> Shopping
      </button>
      <button mat-button routerLink="/history" routerLinkActive="active">
        <mat-icon>history</mat-icon> History
      </button>
    </mat-toolbar>

    <mat-sidenav-container class="sidenav-container">
      <mat-sidenav #sidenav mode="over" class="sidenav">
        <mat-nav-list>
          <a mat-list-item routerLink="/" (click)="sidenav.close()">
            <mat-icon matListItemIcon>home</mat-icon>
            <span matListItemTitle>Home</span>
          </a>
          <a mat-list-item routerLink="/favorites" (click)="sidenav.close()">
            <mat-icon matListItemIcon>favorite</mat-icon>
            <span matListItemTitle>Favorites</span>
          </a>
          <a mat-list-item routerLink="/shopping-list" (click)="sidenav.close()">
            <mat-icon matListItemIcon>shopping_cart</mat-icon>
            <span matListItemTitle>Shopping List</span>
          </a>
          <a mat-list-item routerLink="/history" (click)="sidenav.close()">
            <mat-icon matListItemIcon>history</mat-icon>
            <span matListItemTitle>History</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>

      <mat-sidenav-content>
        <div class="container">
          <router-outlet></router-outlet>
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .toolbar {
      position: sticky;
      top: 0;
      z-index: 1000;
    }
    .logo {
      cursor: pointer;
      font-size: 20px;
      margin-left: 8px;
    }
    .spacer { flex: 1 1 auto; }
    .active { background: rgba(255,255,255,0.1); }
    .sidenav-container { height: calc(100vh - 64px); }
    .sidenav { width: 250px; }
    @media (max-width: 768px) {
      .toolbar button[mat-button] { display: none; }
    }
  `]
})
export class AppComponent {}
