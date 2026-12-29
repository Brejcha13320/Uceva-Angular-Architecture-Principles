import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CardGroup } from '../../../../shared/components/card-group/card-group';
import { Title } from '../../../../shared/components/title/title';
import { CohesionTable } from '../../components/cohesion-table/cohesion-table';
import { CohesionPage } from './cohesion-page';

describe('CohesionPage', () => {
    let fixture: ComponentFixture<CohesionPage>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [CohesionPage],
        }).compileComponents();
        fixture = TestBed.createComponent(CohesionPage);
        fixture.detectChanges();
    });

    it('deberia crear el componente', () => {
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('deberia pasar el titulo y el icono al app-title', () => {
        const title: Title = fixture.debugElement.query(By.directive(Title)).componentInstance;
        expect(title.$title()).toBe('Principio de Cohesión');
        expect(title.$icon()).toBe('bullseye');
    });

    it('deberia pasar las cards al app-card-group', () => {
        const group: CardGroup = fixture.debugElement.query(
            By.directive(CardGroup),
        ).componentInstance;
        expect(group.$cards()).toBe(fixture.componentInstance.cards);
    });

    it('deberia pasar los items al app-cohesion-table', () => {
        const table: CohesionTable = fixture.debugElement.query(
            By.directive(CohesionTable),
        ).componentInstance;
        expect(table.$items()).toBe(fixture.componentInstance.items);
    });
});
