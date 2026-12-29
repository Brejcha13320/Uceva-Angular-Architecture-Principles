import { Component, computed, input } from '@angular/core';
import { CardColor } from '../../interfaces/card';
import { Icon } from '../icon/icon';

@Component({
    selector: 'app-card',
    imports: [Icon],
    templateUrl: './card.html',
})
export class Card {
    readonly $icon = input.required<string>({ alias: 'icon' });
    readonly $title = input.required<string>({ alias: 'title' });
    readonly $text = input.required<string>({ alias: 'text' });
    readonly $color = input<CardColor>('primary', { alias: 'color' });
    readonly $borderClass = computed(() => `border-${this.$color()}`);
    readonly $iconClass = computed(
        () => `bg-${this.$color()}-subtle text-${this.$color()}-emphasis`,
    );
}
