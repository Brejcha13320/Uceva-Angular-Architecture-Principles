import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CardGroup } from '../../../../shared/components/card-group/card-group';
import { Title } from '../../../../shared/components/title/title';
import { ModularityTable } from '../../components/modularity-table/modularity-table';
import { ModularityPage } from './modularity-page';

describe('ModularityPage', () => {
    let fixture: ComponentFixture<ModularityPage>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ModularityPage],
        }).compileComponents();
        fixture = TestBed.createComponent(ModularityPage);
        fixture.detectChanges();
    });

    it('deberia crear el componente', () => {
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('deberia pasar el titulo y el icono al app-title', () => {
        const title: Title = fixture.debugElement.query(By.directive(Title)).componentInstance;
        expect(title.$title()).toBe('Principio de Modularidad');
        expect(title.$icon()).toBe('boxes');
    });

    it('deberia pasar las cards al app-card-group', () => {
        const group: CardGroup = fixture.debugElement.query(
            By.directive(CardGroup),
        ).componentInstance;
        expect(group.$cards()).toBe(fixture.componentInstance.cards);
    });

    it('deberia pasar los items al app-modularity-table', () => {
        const table: ModularityTable = fixture.debugElement.query(
            By.directive(ModularityTable),
        ).componentInstance;
        expect(table.$items()).toBe(fixture.componentInstance.items);
    });
});
