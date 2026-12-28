import { Component, computed, input } from '@angular/core';
import { BadgeType } from '../../interfaces/badge';

@Component({
    selector: 'app-badge',
    template: `<span class="badge" [class]="typeClass()">{{ text() }}</span>`,
})
export class Badge {
    readonly text = input.required<string>();
    readonly type = input<BadgeType>('primary');
    protected readonly typeClass = computed(() => `text-bg-${this.type()}`);
}
