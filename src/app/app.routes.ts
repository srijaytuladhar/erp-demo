import { Routes } from '@angular/router';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { LoginComponent } from './component/login/login.component';
import { ItemsComponent } from './component/items/items.component';
import { HomeComponent } from './component/home/home.component';
import { CreateItemComponent } from './component/items/create-item/create-item.component';
import { UserComponent } from './component/user/user.component';

export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'home',
    component: HomeComponent,
    children: [
        { path: 'items', component: ItemsComponent },
        { path: 'dashboard', component: DashboardComponent },
        {path:'user',component:UserComponent},
        { path: 'items/create', component: CreateItemComponent },
    ]
  },
];
