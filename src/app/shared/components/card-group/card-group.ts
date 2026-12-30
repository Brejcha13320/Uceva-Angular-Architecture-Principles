import { Component, input } from '@angular/core';
import { CardItem } from '../../interfaces/card';
import { Card } from '../card/card';

/**
 * Grupo de tarjetas generado a partir de una lista de datos.
 *
 * Usa el componente {@link Card} para mostrar los elementos.
 *
 * @example
 * ```html
 * <app-card-group [cards]="principios()" />
 * ```
 */
@Component({
    selector: 'app-card-group',
    imports: [Card],
    templateUrl: './card-group.html',
})
export class CardGroup {
    /** Lista de tarjetas que se van a mostrar. */
    readonly $cards = input.required<CardItem[]>({ alias: 'cards' });
}
