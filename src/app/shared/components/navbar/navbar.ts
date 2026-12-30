import { Component, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavbarItem } from '../../interfaces/navbar';
import { Icon } from '../icon/icon';

/**
 * Barra de navegación principal de la aplicación.
 *
 * Recibe los enlaces como datos y usa el enrutador de Angular para navegar
 * y resaltar la ruta activa.
 *
 * @example
 * ```html
 * <app-navbar [navbarItems]="enlaces()" />
 * ```
 */
@Component({
    selector: 'app-navbar',
    imports: [Icon, RouterLink, RouterLinkActive],
    templateUrl: './navbar.html',
})
export class Navbar {
    /** Enlaces que se muestran en la barra. */
    readonly $navbarItems = input.required<NavbarItem[]>({ alias: 'navbarItems' });

    /** Indica si el menú desplegable está abierto. Inicia cerrado (`false`). */
    readonly $menuOpen = signal(false);
}
