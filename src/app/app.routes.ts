import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./empty-state/empty-state').then(m => m.EmptyState),
    },
    {
        path: 'record/:item',
        loadComponent: () => import('./record-page/record-page').then(m => m.RecordPage),
    }
];
