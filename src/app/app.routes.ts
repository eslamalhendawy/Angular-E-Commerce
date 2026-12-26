import { Routes } from '@angular/router';
import { MainLayout } from './components/main-layout/main-layout';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { SignUp } from './pages/sign-up/sign-up';

 
export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', component: Home }, 
      {
        path: 'products',
        loadComponent: () =>
          import('./pages/master-products/master-products').then((c) => c.MasterProducts),
        data: { preload: true }, 
      },
      {
        path: 'product/:id',
        loadComponent: () => import('./pages/product/product').then((c) => c.Product),
        data: { preload: true },
      }, 
      {
        path: 'add-product',
        loadComponent: () => import('./pages/product-form/product-form').then((c) => c.ProductForm)
      },
      {
        path: 'edit-product/:id',
        loadComponent: () => import('./pages/product-form/product-form').then((c) => c.ProductForm)
      },
    ],
  },
  { path: 'login', component: Login }, 
  { path: 'sign-up', component: SignUp }, 
  {
    path: '**',
    loadComponent: () =>
      import('./pages/error-component/error-component').then((c) => c.ErrorComponent),
  },
];
