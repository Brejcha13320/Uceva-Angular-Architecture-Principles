import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { NavbarItem } from './shared/interfaces/navbar';

@Component({
    imports: [RouterOutlet, Navbar],
    selector: 'app-root',
    template: `
        <app-navbar [navbarItems]="navbarItems" />
        <main class="container-fluid py-4">
            <router-outlet />
        </main>
    `,
})
export class App {
    protected readonly navbarItems: NavbarItem[] = [
        { label: 'Modularidad', route: '/modularity', icon: 'boxes' },
        { label: 'Cohesión', route: '/cohesion', icon: 'bullseye' },
        { label: 'Acoplamiento', route: '/coupling', icon: 'link-45deg' },
    ];
}
