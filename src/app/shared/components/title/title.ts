import { Component, input } from '@angular/core';
import { Icon } from '../icon/icon';

/**
 * Encabezado de sección compuesto por un ícono y un título.
 *
 * @example
 * ```html
 * <app-title title="Principios de arquitectura" icon="diagram-3" />
 * ```
 */
@Component({
    selector: 'app-title',
    imports: [Icon],
    templateUrl: './title.html',
})
export class Title {
    /** Texto del encabezado. */
    readonly $title = input.required<string>({ alias: 'title' });

    /** Nombre del ícono de Bootstrap Icons, sin el prefijo `bi-`. */
    readonly $icon = input.required<string>({ alias: 'icon' });
}
