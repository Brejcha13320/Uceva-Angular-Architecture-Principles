import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { Navbar } from './shared/components/navbar/navbar';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';

describe('App', () => {
    let fixture: ComponentFixture<App>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [App, Navbar],
            providers: [provideRouter([])],
        }).compileComponents();
        fixture = TestBed.createComponent(App);
        fixture.detectChanges();
    });

    it('deberia crear la app', () => {
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('deberia enviar los elementos del navbar al componente navbar', () => {
        const navbar: Navbar = fixture.debugElement.query(By.directive(Navbar)).componentInstance;
        expect(navbar.$navbarItems()).toEqual(fixture.componentInstance.navbarItems);
    });
});
