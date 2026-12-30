import { Component, input } from '@angular/core';
import { Badge } from '../../../../shared/components/badge/badge';
import { BadgeType } from '../../../../shared/interfaces/badge';
import { ModularityLevel, ModularityScope } from '../../interfaces/modularity';

/**
 * Tabla comparativa de los niveles de modularidad.
 *
 * Solo presenta los datos que recibe. Usa {@link Badge} para distinguir
 * el alcance de cada nivel con un color.
 *
 * @example
 * ```html
 * <app-modularity-table [items]="items" />
 * ```
 */
@Component({
    selector: 'app-modularity-table',
    imports: [Badge],
    templateUrl: './modularity-table.html',
})
export class ModularityTable {
    /** Niveles de modularidad que se muestran en la tabla. */
    readonly $items = input.required<ModularityLevel[]>({ alias: 'items' });

    /** Color de la etiqueta según el alcance. Solo distingue categorías, no indica si es mejor o peor. */
    readonly scopeColors: Record<ModularityScope, BadgeType> = {
        Código: 'info',
        Aplicación: 'primary',
        Sistema: 'secondary',
    };
}
