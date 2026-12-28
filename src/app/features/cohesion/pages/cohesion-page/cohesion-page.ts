import { Component } from '@angular/core';
import { CardGroup } from '../../../../shared/components/card-group/card-group';
import { Title } from '../../../../shared/components/title/title';
import { CohesionTable } from '../../components/cohesion-table/cohesion-table';
import { COHESION_CARDS, COHESION_DATA } from '../../data/cohesion-data';

@Component({
    imports: [Title, CardGroup, CohesionTable],
    templateUrl: './cohesion-page.html',
})
export class CohesionPage {
    protected readonly cards = COHESION_CARDS;
    protected readonly items = COHESION_DATA;
}
