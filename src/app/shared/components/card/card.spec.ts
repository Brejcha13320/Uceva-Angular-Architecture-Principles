import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Card } from './card';
import { CardColor } from '../../interfaces/card';
import { Icon } from '../icon/icon';

describe('Card', () => {
    let fixture: ComponentFixture<Card>;
    let card: HTMLElement;
    const icon = 'bi bi-person';
    const title = 'Titulo Prueba Card';
    const text = 'Texto Prueba Card';

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Card, Icon],
        }).compileComponents();
        fixture = TestBed.createComponent(Card);
        card = fixture.nativeElement;
    });

    it('deberia crear el componente', () => {
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('deberia renderizar el card con los inputs parametrizados y el color por defecto', () => {
        const borderClass = 'border-primary';
        const iconClass = 'bg-primary-subtle text-primary-emphasis';
        fixture.componentRef.setInput('icon', icon);
        fixture.componentRef.setInput('title', title);
        fixture.componentRef.setInput('text', text);
        fixture.detectChanges();
        expect(card.querySelector('span')?.className).toContain(iconClass);
        expect(card.querySelector('.border-top')?.className).toContain(borderClass);
        expect(card.querySelector('h2')?.textContent).toBe(title);
        expect(card.querySelector('p')?.textContent).toBe(text);
    });

    it('deberia renderizar el card con los inputs y el color parametrizado', () => {
        const color: CardColor = 'success';
        const borderClass = `border-${color}`;
        const iconClass = `bg-${color}-subtle text-${color}-emphasis`;
        fixture.componentRef.setInput('icon', icon);
        fixture.componentRef.setInput('title', title);
        fixture.componentRef.setInput('text', text);
        fixture.componentRef.setInput('color', color);
        fixture.detectChanges();
        expect(card.querySelector('span')?.className).toContain(iconClass);
        expect(card.querySelector('.border-top')?.className).toContain(borderClass);
        expect(card.querySelector('h2')?.textContent).toBe(title);
        expect(card.querySelector('p')?.textContent).toBe(text);
    });

    describe('Propiedades Computadas', () => {
        beforeEach(() => {
            fixture.componentRef.setInput('icon', icon);
            fixture.componentRef.setInput('title', title);
            fixture.componentRef.setInput('text', text);
        });

        it('deberia $borderClass retornar la clase completa con el color por defecto', () => {
            fixture.detectChanges();
            expect(fixture.componentInstance.$borderClass()).toBe('border-primary');
        });

        it('deberia $borderClass retornar la clase completa con el color parametrizado', () => {
            fixture.componentRef.setInput('color', 'success');
            fixture.detectChanges();
            expect(fixture.componentInstance.$borderClass()).toBe('border-success');
        });

        it('deberia $iconClass retornar la clase completa con el color por defecto', () => {
            fixture.detectChanges();
            expect(fixture.componentInstance.$iconClass()).toBe(
                'bg-primary-subtle text-primary-emphasis',
            );
        });

        it('deberia $iconClass retornar la clase completa con el color parametrizado', () => {
            fixture.componentRef.setInput('color', 'success');
            fixture.detectChanges();
            expect(fixture.componentInstance.$iconClass()).toBe(
                'bg-success-subtle text-success-emphasis',
            );
        });
    });
});
