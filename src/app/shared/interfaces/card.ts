/**
 * Colores disponibles para el componente {@link Card}.
 *
 * Cada valor corresponde a un color temático de Bootstrap y se usa para
 * construir las clases del borde y del ícono, por ejemplo `border-primary`.
 */
export type CardColor = 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger';

/**
 * Datos de una tarjeta dentro del componente {@link CardGroup}.
 *
 * @example
 * ```typescript
 * const tarjeta: CardItem = {
 *     icon: 'box',
 *     title: 'Modularidad',
 *     text: 'Divide el sistema en partes independientes.',
 *     color: 'primary',
 * };
 * ```
 */
export interface CardItem {
    /** Nombre del ícono de Bootstrap Icons, sin el prefijo `bi-`. */
    icon: string;

    /** Título de la tarjeta. */
    title: string;

    /** Texto descriptivo de la tarjeta. */
    text: string;

    /** Color temático de la tarjeta. */
    color: CardColor;
}
