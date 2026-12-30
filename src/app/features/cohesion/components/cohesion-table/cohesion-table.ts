import { Component, input } from '@angular/core';
import { Badge } from '../../../../shared/components/badge/badge';
import { BadgeType } from '../../../../shared/interfaces/badge';
import { CohesionLevel, CohesionType } from '../../interfaces/cohesion';

/**
 * Tabla comparativa de los tipos de cohesión.
 *
 * Solo presenta los datos que recibe. Usa {@link Badge} para resaltar
 * el nivel de cohesión con un color.
 *
 * @example
 * ```html
 * <app-cohesion-table [items]="items" />
 * ```
 */
@Component({
    selector: 'app-cohesion-table',
    imports: [Badge],
    templateUrl: './cohesion-table.html',
})
export class CohesionTable {
    /** Tipos de cohesión que se muestran en la tabla. */
    readonly $items = input.required<CohesionType[]>({ alias: 'items' });

    /** Color de la etiqueta según el nivel: verde (alta), amarillo (media) o rojo (baja). */
    readonly levelColors: Record<CohesionLevel, BadgeType> = {
        Alta: 'success',
        Media: 'warning',
        Baja: 'danger',
    };
}
