import { Component, input } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
    selector: 'app-title',
    imports: [Icon],
    templateUrl: './title.html',
})
export class Title {
    readonly heading = input.required<string>();
    readonly icon = input.required<string>();
}
