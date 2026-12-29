import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CouplingTable } from './coupling-table';
import { CouplingType } from '../../interfaces/coupling';

describe('CouplingTable', () => {
    let fixture: ComponentFixture<CouplingTable>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [CouplingTable],
        }).compileComponents();
        fixture = TestBed.createComponent(CouplingTable);
    });

    it('deberia crear el componente', () => {
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('deberia renderizar la tabla con los items parametrizados', () => {
        const items: CouplingType[] = [
            {
                id: 1,
                name: 'Acoplamiento Bajo',
                shares: 'Módulos independientes',
                example: 'Ejemplo de acoplamiento bajo',
                level: 'Bajo',
            },
            {
                id: 2,
                name: 'Acoplamiento Medio',
                shares: 'Módulos parcialmente dependientes',
                example: 'Ejemplo de acoplamiento medio',
                level: 'Medio',
            },
            {
                id: 3,
                name: 'Acoplamiento Alto',
                shares: 'Módulos altamente dependientes',
                example: 'Ejemplo de acoplamiento alto',
                level: 'Alto',
            },
        ];
        fixture.componentRef.setInput('items', items);
        fixture.detectChanges();
        const tableRows = fixture.nativeElement.querySelectorAll('tbody tr');
        expect(tableRows.length).toBe(items.length);
        tableRows.forEach((row: HTMLElement, index: number) => {
            const cells = row.querySelectorAll('td');
            expect(cells[0].textContent?.trim()).toBe(items[index].name);
            expect(cells[1].textContent?.trim()).toBe(items[index].shares);
            expect(cells[2].textContent?.trim()).toBe(items[index].example);
            expect(cells[3].querySelector('span')?.textContent).toContain(items[index].level);
            expect(cells[3].querySelector('span')?.className).toContain(
                fixture.componentInstance.levelColors[items[index].level],
            );
        });
    });

    it('deberia devolver el color segun el nivel', () => {
        const { levelColors } = fixture.componentInstance;
        expect(levelColors['Alto']).toBe('danger');
        expect(levelColors['Medio']).toBe('warning');
        expect(levelColors['Bajo']).toBe('success');
    });
});
