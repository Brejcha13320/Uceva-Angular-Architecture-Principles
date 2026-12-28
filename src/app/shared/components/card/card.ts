import { Component, computed, input } from '@angular/core';
import { CardColor } from '../../interfaces/card';
import { Icon } from '../icon/icon';

@Component({
    selector: 'app-card',
    imports: [Icon],
    templateUrl: './card.html',
})
export class Card {
    readonly icon = input.required<string>();
    readonly title = input.required<string>({ alias: 'heading' });
    readonly text = input.required<string>();
    readonly color = input<CardColor>('primary');

    protected readonly borderClass = computed(() => `border-${this.color()}`);
    protected readonly iconClass = computed(
        () => `bg-${this.color()}-subtle text-${this.color()}-emphasis`,
    );
}
