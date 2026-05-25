import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'record/:item',
        loadComponent: () => import('./record-page/record-page').then(m => m.RecordPage),
    }
];
