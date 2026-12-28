import { Component } from '@angular/core';
import { CardGroup } from '../../../../shared/components/card-group/card-group';
import { Title } from '../../../../shared/components/title/title';
import { COUPLING_CARDS, COUPLING_DATA } from '../../data/coupling-data';
import { CouplingTable } from '../../components/coupling-table/coupling-table';

@Component({
    imports: [Title, CardGroup, CouplingTable],
    templateUrl: './coupling-page.html',
})
export class CouplingPage {
    protected readonly cards = COUPLING_CARDS;
    protected readonly items = COUPLING_DATA;
}
