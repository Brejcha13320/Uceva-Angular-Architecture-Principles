import { Component, input } from '@angular/core';
import { CardItem } from '../../interfaces/card';
import { Card } from '../card/card';

@Component({
    selector: 'app-card-group',
    imports: [Card],
    templateUrl: './card-group.html',
})
export class CardGroup {
    readonly $cards = input.required<CardItem[]>({ alias: 'cards' });
}
