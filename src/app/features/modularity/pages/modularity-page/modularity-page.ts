import { Component } from '@angular/core';
import { CardGroup } from '../../../../shared/components/card-group/card-group';
import { Title } from '../../../../shared/components/title/title';
import { ModularityTable } from '../../components/modularity-table/modularity-table';
import { MODULARITY_CARDS, MODULARITY_DATA } from '../../data/modularity-data';

@Component({
    imports: [Title, CardGroup, ModularityTable],
    templateUrl: './modularity-page.html',
})
export class ModularityPage {
    readonly cards = MODULARITY_CARDS;
    readonly items = MODULARITY_DATA;
}
