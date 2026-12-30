import { Component, computed, input } from '@angular/core';
import { CardColor } from '../../interfaces/card';
import { Icon } from '../icon/icon';

/**
 * Tarjeta informativa con ícono, título y texto.
 *
 * El input `color` define las clases de Bootstrap para el borde y el ícono.
 * Para mostrar varias tarjetas a partir de una lista, usa {@link CardGroup}.
 *
 * @example
 * ```html
 * <app-card
 *     icon="box"
 *     title="Modularidad"
 *     text="Divide el sistema en partes independientes."
 *     color="primary"
 * />
 * ```
 */
@Component({
    selector: 'app-card',
    imports: [Icon],
    templateUrl: './card.html',
})
export class Card {
    /** Nombre del ícono de Bootstrap Icons, sin el prefijo `bi-`. */
    readonly $icon = input.required<string>({ alias: 'icon' });

    /** Título de la tarjeta. */
    readonly $title = input.required<string>({ alias: 'title' });

    /** Texto descriptivo de la tarjeta. */
    readonly $text = input.required<string>({ alias: 'text' });

    /** Color temático de la tarjeta. */
    readonly $color = input<CardColor>('primary', { alias: 'color' });

    /** Clase del borde calculada a partir de `$color`, por ejemplo `border-primary`. */
    readonly $borderClass = computed(() => `border-${this.$color()}`);

    /**
     * Clases de fondo y texto del ícono calculadas a partir de `$color`,
     * por ejemplo `bg-primary-subtle text-primary-emphasis`.
     */
    readonly $iconClass = computed(
        () => `bg-${this.$color()}-subtle text-${this.$color()}-emphasis`,
    );
}
