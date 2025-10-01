import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { NewProduct } from './pages/new-product/new-product';
import { Products } from './pages/products/products';
import { Layout } from './pages/layout/layout';
import { authGuard, validateGuard } from './guards';
import { ApplicationRouters } from '../config';

export const routes: Routes = [
  {
    path: '',
    canActivateChild: [validateGuard], // validate if user token is valid
    children: [
      {
        path: ApplicationRouters.LOGIN,
        component: Login,
      }
    ]
  },
  {
    path: '',
    redirectTo: ApplicationRouters.LOGIN,
    pathMatch: 'full'
  },
  {
    path: '',
    component: Layout,
    canActivateChild: [authGuard], // protected routes
    children: [
      {
        path: ApplicationRouters.PRODUCTS,
        component: Products
      },
      {
        path: ApplicationRouters.NEW_PRODUCT,
        component: NewProduct
      },
    ]
  },
  {
    path: '**', // When page not found -> redirect to /login | Must be the last item
    redirectTo: ApplicationRouters.LOGIN,
  },
];
