import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CohesionTable } from './cohesion-table';
import { CohesionType } from '../../interfaces/cohesion';

describe('CohesionTable', () => {
    let fixture: ComponentFixture<CohesionTable>;
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [CohesionTable],
        }).compileComponents();
        fixture = TestBed.createComponent(CohesionTable);
    });

    it('deberia crear el componente', () => {
        const app = fixture.componentInstance;
        expect(app).toBeTruthy();
    });

    it('deberia renderizar la tabla con los items parametrizados', () => {
        const items: CohesionType[] = [
            {
                id: 1,
                name: 'Alta Cohesión',
                relation: 'Relación fuerte',
                example: 'Ejemplo de alta cohesión',
                level: 'Alta',
            },
            {
                id: 2,
                name: 'Media Cohesión',
                relation: 'Relación moderada',
                example: 'Ejemplo de media cohesión',
                level: 'Media',
            },
            {
                id: 3,
                name: 'Baja Cohesión',
                relation: 'Relación débil',
                example: 'Ejemplo de baja cohesión',
                level: 'Baja',
            },
        ];
        fixture.componentRef.setInput('items', items);
        fixture.detectChanges();
        const tableRows = fixture.nativeElement.querySelectorAll('tbody tr');
        expect(tableRows.length).toBe(items.length);
        tableRows.forEach((row: HTMLElement, index: number) => {
            const cells = row.querySelectorAll('td');
            expect(cells[0].textContent?.trim()).toBe(items[index].name);
            expect(cells[1].textContent?.trim()).toBe(items[index].relation);
            expect(cells[2].textContent?.trim()).toBe(items[index].example);
            expect(cells[3].querySelector('span')?.textContent).toContain(items[index].level);
            expect(cells[3].querySelector('span')?.className).toContain(
                fixture.componentInstance.levelColors[items[index].level],
            );
        });
    });

    it('deberia devolver el color segun el nivel', () => {
        const { levelColors } = fixture.componentInstance;
        expect(levelColors['Alta']).toBe('success');
        expect(levelColors['Media']).toBe('warning');
        expect(levelColors['Baja']).toBe('danger');
    });
});
