import { Routes } from '@angular/router';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { LoginComponent } from './component/login/login.component';
import { ItemsComponent } from './component/items/items.component';
import { HomeComponent } from './component/home/home.component';
import { CreateItemComponent } from './component/items/create-item/create-item.component';
import { UserComponent } from './component/user/user.component';
import { UserCreateComponent } from './component/user/user-create/user-create.component';
import { EditItemComponent } from './component/items/edit-item/edit-item.component';
import { EditUserComponent } from './component/user/edit-user/edit-user.component';
import { ProductFetchComponent } from './component/product-fetch/product-fetch.component';
import { ProductRequestFormComponent } from './component/product-request-form/product-request-form.component';
import { GoodsReceiveNoteComponent } from './component/goods-receive-note/goods-receive-note.component';

export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'home',
    component: HomeComponent,
    children: [
        { path: 'items', component: ItemsComponent },
        { path: 'dashboard', component: DashboardComponent },
        { path: 'items/create', component: CreateItemComponent },
        { path: 'user', component:UserComponent },
        { path: 'users/create', component:UserCreateComponent },
        { path: 'items/edit/:id', component:EditItemComponent },
        { path: 'users/edit/:id', component:EditUserComponent },
        { path: 'pr-form',component:ProductRequestFormComponent },
        { path: 'pr-form/view', component:ProductFetchComponent },
        { path: 'grn-form', component:GoodsReceiveNoteComponent},
        
    ]
  },
];
