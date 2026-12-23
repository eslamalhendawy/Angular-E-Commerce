import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { MasterProducts } from './components/master-products/master-products';
import { ErrorComponent } from './pages/error-component/error-component';
import { MainLayout } from './components/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', component: Home },
      { path: 'products', component: MasterProducts },
    ],
  },
  { path: '**', component: ErrorComponent },
];
