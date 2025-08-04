import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { HomePage } from './pages/home-page/home-page';
import { ViewExpenses } from './pages/view-expenses/view-expenses';
import { ItemProduct } from './pages/item-product/item-product';
import { CardUi } from './pages/card-ui/card-ui';

export const routes: Routes = [
     { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomePage },
    { path: 'dashboard', component: Dashboard },
    { path: 'expenses', component: ViewExpenses },
    { path: 'itemProduct', component: ItemProduct },
    { path: 'card', component: CardUi },
];
