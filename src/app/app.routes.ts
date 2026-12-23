import { Routes } from '@angular/router';
import { MainLayout } from './components/main-layout/main-layout';
import { Home } from './pages/home/home';
import { MasterProducts } from './pages/master-products/master-products';
import { Product } from './pages/product/product';
import { ErrorComponent } from './pages/error-component/error-component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', component: Home },
      { path: 'products', component: MasterProducts },
      { path: 'product/:id', component: Product },
    ],
  },
  { path: '**', component: ErrorComponent },
];
