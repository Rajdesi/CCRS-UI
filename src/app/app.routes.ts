import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { CardRecommendationComponent } from './card-recommendation/card-recommendation.component';
import { AuthGuard } from './auth-guard';
import { ProcessDataComponent } from './process-data/process-data';
import { ManageCard } from './manage-card/manage-card';
import { DashboardComponent } from './dashboard/dashboard';


export const routes: Routes = [
  {path: '', component: LoginComponent },
  {path: 'login', component: LoginComponent },
  {path: 'recommendation',component:CardRecommendationComponent , canActivate: [AuthGuard] },
  {path: 'processdata', component: ProcessDataComponent,canActivate: [AuthGuard] },
  {path: 'managecard', component: ManageCard,canActivate: [AuthGuard] },
  {path: 'dashboard', component: DashboardComponent,canActivate: [AuthGuard] },
];