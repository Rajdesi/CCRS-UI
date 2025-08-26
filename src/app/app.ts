import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CardRecommendationComponent } from './card-recommendation/card-recommendation.component';
import { LoginComponent } from './login/login';
import { HeaderComponent } from './header/header';
import { CommonModule } from '@angular/common';
import { ProcessDataComponent } from './process-data/process-data';
import { ManageCard } from './manage-card/manage-card';
import { DashboardComponent } from './dashboard/dashboard';


@Component({
  selector: 'app-root',
  imports: [CommonModule,RouterOutlet,CardRecommendationComponent,LoginComponent,ProcessDataComponent, FormsModule, HeaderComponent,ManageCard,DashboardComponent   ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('CCRS');

  isLoggedIn(): boolean {
    return !!localStorage.getItem('isLoggedIn'); // Adjust if you use JWT/session
  }
}
