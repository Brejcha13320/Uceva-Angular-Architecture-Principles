import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { NavbarItem } from './shared/interfaces/navbar';

/**
 * Componente raíz de la aplicación.
 *
 * Define la estructura común de todas las páginas: la barra de navegación
 * ({@link Navbar}) y el área principal, donde el enrutador muestra la página activa.
 */
@Component({
    imports: [RouterOutlet, Navbar],
    selector: 'app-root',
    template: `
        <app-navbar [navbarItems]="navbarItems" />
        <main class="container-fluid p-5">
            <router-outlet />
        </main>
    `,
})
export class App {
    /** Enlaces de la barra de navegación, uno por cada principio de arquitectura. */
    readonly navbarItems: NavbarItem[] = [
        { label: 'Modularidad', route: '/modularity', icon: 'boxes' },
        { label: 'Cohesión', route: '/cohesion', icon: 'bullseye' },
        { label: 'Acoplamiento', route: '/coupling', icon: 'link-45deg' },
    ];
}
