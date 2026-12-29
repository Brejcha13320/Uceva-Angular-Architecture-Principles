import { Component, input } from '@angular/core';

@Component({
    selector: 'app-icon',
    template: `<i class="bi" [class]="'bi-' + $icon()"></i>`,
})
export class Icon {
    readonly $icon = input.required<string>({ alias: 'icon' });
}
