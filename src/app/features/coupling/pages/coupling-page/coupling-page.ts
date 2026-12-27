import { Component } from '@angular/core';
import { CardGroup } from '../../../../shared/components/card-group/card-group';
import { Title } from '../../../../shared/components/title/title';
import { COUPLING_CARDS } from '../../data/coupling-data';

@Component({
    imports: [Title, CardGroup],
    templateUrl: './coupling-page.html',
    host: { class: 'd-block' },
})
export class CouplingPage {
    protected readonly cards = COUPLING_CARDS;
}
