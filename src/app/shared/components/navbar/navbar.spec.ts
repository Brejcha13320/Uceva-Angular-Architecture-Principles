import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, RouterLink, RouterLinkActive } from '@angular/router';
import { Navbar } from './navbar';

describe('Navbar', () => {
    let fixture: ComponentFixture<Navbar>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Navbar, RouterLink, RouterLinkActive],
            providers: [provideRouter([])],
        }).compileComponents();
        fixture = TestBed.createComponent(Navbar);
    });

    it('deberia crear el componente', () => {
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('deberia $menuOpen ser false por defecto', () => {
        const app = fixture.componentInstance;
        expect(app.$menuOpen()).toBeFalsy();
    });

    it('deberia renderizar el navbar con los items parametrizados', () => {
        const navbarItems = [
            { label: 'Inicio', route: '/', icon: 'bi bi-house' },
            { label: 'Acerca de', route: '/about', icon: 'bi bi-info-circle' },
            { label: 'Contacto', route: '/contact', icon: 'bi bi-envelope' },
        ];
        fixture.componentRef.setInput('navbarItems', navbarItems);
        fixture.detectChanges();
        const navLinks = fixture.nativeElement.querySelectorAll('.nav-link');
        expect(navLinks.length).toBe(navbarItems.length);
        navLinks.forEach((link: HTMLElement, index: number) => {
            expect(link.textContent?.trim()).toBe(navbarItems[index].label);
            expect(link.getAttribute('href')).toBe(navbarItems[index].route);
        });
    });
});
