import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Icon } from './icon';

describe('Icon', () => {
    let fixture: ComponentFixture<Icon>;
    let icon: HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Icon],
        }).compileComponents();
        fixture = TestBed.createComponent(Icon);
        icon = fixture.nativeElement.querySelector('i');
    });

    it('deberia crear el componente', () => {
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('deberia crear el componente con el icono parametrizado', () => {
        const iconName = 'bootstrap';
        fixture.componentRef.setInput('icon', iconName);
        fixture.detectChanges();
        expect(icon.className).toContain(`bi bi-${iconName}`);
    });
});
