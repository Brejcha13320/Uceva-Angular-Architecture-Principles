import { Routes } from '@angular/router';

/**
 * Rutas principales de la aplicación.
 *
 * Cada principio tiene su propia ruta y su página se carga de forma diferida
 * (lazy loading): el código se descarga solo cuando se necesita.
 *
 * La ruta vacía y las rutas que no existen redirigen a `modularity`.
 */
export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'modularity' },
    {
        path: 'modularity',
        loadComponent: () =>
            import('./features/modularity/pages/modularity-page/modularity-page').then(
                (m) => m.ModularityPage,
            ),
    },
    {
        path: 'coupling',
        loadComponent: () =>
            import('./features/coupling/pages/coupling-page/coupling-page').then(
                (m) => m.CouplingPage,
            ),
    },
    {
        path: 'cohesion',
        loadComponent: () =>
            import('./features/cohesion/pages/cohesion-page/cohesion-page').then(
                (m) => m.CohesionPage,
            ),
    },
    { path: '**', redirectTo: 'modularity' },
];
