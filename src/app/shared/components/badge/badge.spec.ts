import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BadgeType } from '../../interfaces/badge';
import { Badge } from './badge';

describe('Badge', () => {
    let fixture: ComponentFixture<Badge>;
    let span: HTMLSpanElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Badge],
        }).compileComponents();
        fixture = TestBed.createComponent(Badge);
        span = fixture.nativeElement.querySelector('span');
    });

    it('deberia crear el componente', () => {
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('deberia renderizar el badge con el texto parametrizado y el tipo por defecto', () => {
        const textBadge = 'Texto Prueba Badge 1';
        fixture.componentRef.setInput('text', textBadge);
        fixture.detectChanges();
        expect(span.textContent).toBe(textBadge);
        expect(span.className).toContain('text-bg-primary');
    });

    it('deberia renderizar el badge con el texto y el tipo parametrizados', () => {
        const textBadge = 'Texto Prueba Badge 2';
        const typeBadge: BadgeType = 'success';
        fixture.componentRef.setInput('text', textBadge);
        fixture.componentRef.setInput('type', typeBadge);
        fixture.detectChanges();
        expect(span.textContent).toBe(textBadge);
        expect(span.className).toContain(`text-bg-${typeBadge}`);
    });

    describe('Propiedades Computadas', () => {
        beforeEach(() => {
            fixture.componentRef.setInput('text', 'Texto Prueba Badge 3');
        });

        it('deberia $typeClass retornar la clase completa con el tipo por defecto', () => {
            fixture.detectChanges();
            expect(fixture.componentInstance.$typeClass()).toBe('text-bg-primary');
        });

        it('deberia $typeClass retornar la clase completa con el tipo parametrizado', () => {
            const type: BadgeType = 'info';
            fixture.componentRef.setInput('type', type);
            fixture.detectChanges();
            expect(fixture.componentInstance.$typeClass()).toBe(`text-bg-${type}`);
        });
    });
});
