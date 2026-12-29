import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CardGroup } from '../../../../shared/components/card-group/card-group';
import { Title } from '../../../../shared/components/title/title';
import { CouplingTable } from '../../components/coupling-table/coupling-table';
import { CouplingPage } from './coupling-page';

describe('CouplingPage', () => {
    let fixture: ComponentFixture<CouplingPage>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [CouplingPage],
        }).compileComponents();
        fixture = TestBed.createComponent(CouplingPage);
        fixture.detectChanges();
    });

    it('deberia crear el componente', () => {
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('deberia pasar el titulo y el icono al app-title', () => {
        const title: Title = fixture.debugElement.query(By.directive(Title)).componentInstance;
        expect(title.$title()).toBe('Principio de Acoplamiento');
        expect(title.$icon()).toBe('link-45deg');
    });

    it('deberia pasar las cards al app-card-group', () => {
        const group: CardGroup = fixture.debugElement.query(
            By.directive(CardGroup),
        ).componentInstance;
        expect(group.$cards()).toBe(fixture.componentInstance.cards);
    });

    it('deberia pasar los items al app-coupling-table', () => {
        const table: CouplingTable = fixture.debugElement.query(
            By.directive(CouplingTable),
        ).componentInstance;
        expect(table.$items()).toBe(fixture.componentInstance.items);
    });
});
