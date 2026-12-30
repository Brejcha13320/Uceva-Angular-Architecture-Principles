import { Component, input } from '@angular/core';

/**
 * Ícono de la librería Bootstrap Icons.
 *
 * Agrega el prefijo `bi-` automáticamente, así que solo recibe el nombre del ícono.
 * Requiere que los estilos de Bootstrap Icons estén cargados en la aplicación.
 *
 * @example
 * ```html
 * <app-icon icon="house" />
 * ```
 */
@Component({
    selector: 'app-icon',
    template: `<i class="bi" [class]="'bi-' + $icon()"></i>`,
})
export class Icon {
    /** Nombre del ícono sin el prefijo `bi-`, por ejemplo `house`. */
    readonly $icon = input.required<string>({ alias: 'icon' });
}
