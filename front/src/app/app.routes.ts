// app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'setup',
    pathMatch: 'full',
  },
  {
    path: 'setup',
    loadComponent: () =>
      import('./pages/setup/setup').then((c) => c.Setup),
  },
  {
    path: 'game',
    loadComponent: () =>
      import('./pages/game/game').then((c) => c.Game),
  },
  {
    path: 'results',
    loadComponent: () =>
      import('./pages/results/results').then((c) => c.Results),
  },
  {
    path: 'history',
    loadComponent: () =>
      import('./pages/history/history').then((c) => c.History),
  },
  {
    path: '**',
    redirectTo: 'setup',
  },
];