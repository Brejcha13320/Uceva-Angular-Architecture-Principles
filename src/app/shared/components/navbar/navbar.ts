import { Component, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavbarItem } from '../../interfaces/navbar';
import { Icon } from '../icon/icon';

@Component({
    selector: 'app-navbar',
    imports: [Icon, RouterLink, RouterLinkActive],
    templateUrl: './navbar.html',
})
export class Navbar {
    readonly $navbarItems = input.required<NavbarItem[]>({ alias: 'navbarItems' });
    readonly $menuOpen = signal(false);
}
