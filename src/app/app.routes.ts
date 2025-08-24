import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'demo1', loadComponent: () => import('./features/demo1') },
  { path: 'demo2', loadComponent: () => import('./features/demo2') },
  { path: 'demo3', loadComponent: () => import('./features/demo3') },
  { path: '', redirectTo: 'demo1', pathMatch: 'full'}
];
