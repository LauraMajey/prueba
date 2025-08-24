import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home.component')
    },
    {
        path: 'products',
        loadComponent: () => import('./pages/products/products.component')
    },
    {
        path: 'detail/:id',
        loadComponent: () => import('./pages/details/details.component')
    },
    {
        path: 'stores',
        loadComponent: () => import('./pages/providers/providers.component')
    },
    {
        path: 'store/:id',
        loadComponent: () => import('./pages/store/store.component')
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login.component')
    },
    {
        path: '**', redirectTo: '/', pathMatch: 'full'
    }
];
