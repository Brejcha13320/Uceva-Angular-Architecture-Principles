import { Component, input } from '@angular/core';
import { Badge } from '../../../../shared/components/badge/badge';
import { BadgeType } from '../../../../shared/interfaces/badge';
import { CouplingLevel, CouplingType } from '../../interfaces/coupling';

/**
 * Tabla comparativa de los tipos de acoplamiento.
 *
 * Solo presenta los datos que recibe. Usa {@link Badge} para resaltar
 * el nivel de acoplamiento con un color.
 *
 * @example
 * ```html
 * <app-coupling-table [items]="items" />
 * ```
 */
@Component({
    selector: 'app-coupling-table',
    imports: [Badge],
    templateUrl: './coupling-table.html',
})
export class CouplingTable {
    /** Tipos de acoplamiento que se muestran en la tabla. */
    readonly $items = input.required<CouplingType[]>({ alias: 'items' });

    /** Color de la etiqueta según el nivel: verde (bajo), amarillo (medio) o rojo (alto). */
    readonly levelColors: Record<CouplingLevel, BadgeType> = {
        Bajo: 'success',
        Medio: 'warning',
        Alto: 'danger',
    };
}
