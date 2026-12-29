import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModularityTable } from './modularity-table';
import { ModularityLevel } from '../../interfaces/modularity';

describe('ModularityTable', () => {
    let fixture: ComponentFixture<ModularityTable>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ModularityTable],
        }).compileComponents();
        fixture = TestBed.createComponent(ModularityTable);
    });

    it('deberia crear el componente', () => {
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('deberia renderizar la tabla con los items parametrizados', () => {
        const items: ModularityLevel[] = [];
        fixture.componentRef.setInput('items', items);
        fixture.detectChanges();
        const tableRows = fixture.nativeElement.querySelectorAll('tbody tr');
        expect(tableRows.length).toBe(items.length);
        tableRows.forEach((row: HTMLElement, index: number) => {
            const cells = row.querySelectorAll('td');
            expect(cells[0].textContent).toContain(items[index].name);
            expect(cells[1].textContent).toContain(items[index].description);
            expect(cells[2].textContent).toContain(items[index].example);
            expect(cells[3].querySelector('span')?.textContent).toContain(items[index].scope);
            expect(cells[3].querySelector('span')?.className).toContain(
                fixture.componentInstance.scopeColors[items[index].scope],
            );
        });
    });

    it('deberia devolver el color segun el scope', () => {
        const { scopeColors } = fixture.componentInstance;
        expect(scopeColors['Código']).toBe('info');
        expect(scopeColors['Aplicación']).toBe('primary');
        expect(scopeColors['Sistema']).toBe('secondary');
    });
});
