import { Component, computed, input } from '@angular/core';
import { BadgeType } from '../../interfaces/badge';

/**
 * Etiqueta visual (badge) de Bootstrap para resaltar un texto corto,
 * como un estado o una categoría.
 *
 * El color de fondo y el del texto dependen del input `type`.
 *
 * @example
 * ```html
 * <app-badge text="Nuevo" />
 * <app-badge [text]="estado()" [type]="tipo()" />
 * ```
 */
@Component({
    selector: 'app-badge',
    template: `<span class="badge" [class]="$typeClass()">{{ $text() }}</span>`,
})
export class Badge {
    /** Texto que se muestra dentro de la etiqueta. */
    readonly $text = input.required<string>({ alias: 'text' });

    /** Variante de color de la etiqueta. */
    readonly $type = input<BadgeType>('primary', { alias: 'type' });

    /** Clase de Bootstrap calculada a partir de `$type`, por ejemplo `text-bg-primary`. */
    readonly $typeClass = computed(() => `text-bg-${this.$type()}`);
}
