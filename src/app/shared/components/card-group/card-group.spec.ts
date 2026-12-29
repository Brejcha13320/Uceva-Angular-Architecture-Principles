import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardGroup } from './card-group';
import { Card } from '../card/card';

describe('CardGroup', () => {
    let fixture: ComponentFixture<CardGroup>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [CardGroup, Card],
        }).compileComponents();
        fixture = TestBed.createComponent(CardGroup);
    });

    it('deberia crear el componente', () => {
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('deberia renderizar el numero de cards esperado', () => {
        const cardGroup = fixture.nativeElement;
        const cards = [
            {
                icon: 'bi bi-person',
                title: 'Titulo Prueba Card 1',
                text: 'Texto Prueba Card 1',
                color: 'primary',
            },
            {
                icon: 'bi bi-person',
                title: 'Titulo Prueba Card 2',
                text: 'Texto Prueba Card 2',
                color: 'success',
            },
        ];
        fixture.componentRef.setInput('cards', cards);
        fixture.detectChanges();
        const cardElements = cardGroup.querySelectorAll('app-card');
        expect(cardElements.length).toBe(cards.length);
    });
});
