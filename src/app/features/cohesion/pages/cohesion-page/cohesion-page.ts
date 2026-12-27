import { Component } from '@angular/core';
import { CardGroup } from '../../../../shared/components/card-group/card-group';
import { Title } from '../../../../shared/components/title/title';
import { COHESION_CARDS } from '../../data/cohesion-data';

@Component({
    imports: [Title, CardGroup],
    templateUrl: './cohesion-page.html',
    host: { class: 'd-block' },
})
export class CohesionPage {
    protected readonly cards = COHESION_CARDS;
}
