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
      { path: '', component: Home }, //Eager Loading
      {
        path: 'products',
        loadComponent: () =>
          import('./pages/master-products/master-products').then((c) => c.MasterProducts),
        data: { preload: true }, //Preloading
      },
      {
        path: 'product/:id',
        loadComponent: () => import('./pages/product/product').then((c) => c.Product),
        data: { preload: true },
      }, //Preloading
      {
        path: 'add-product',
        loadComponent: () => import('./pages/product-form/product-form').then((c) => c.ProductForm)//Lazy Loading
      },
      {
        path: 'edit-product/:id',
        loadComponent: () => import('./pages/product-form/product-form').then((c) => c.ProductForm)//Lazy Loading
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/error-component/error-component').then((c) => c.ErrorComponent), //Lazy Loading
  },
];
