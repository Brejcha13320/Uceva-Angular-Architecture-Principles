import { Component, input } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
    selector: 'app-title',
    imports: [Icon],
    templateUrl: './title.html',
})
export class Title {
    readonly $title = input.required<string>({ alias: 'title' });
    readonly $icon = input.required<string>({ alias: 'icon' });
}
