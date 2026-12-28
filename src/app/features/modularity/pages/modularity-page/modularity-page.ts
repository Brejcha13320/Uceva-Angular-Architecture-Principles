import { Component } from '@angular/core';
import { CardGroup } from '../../../../shared/components/card-group/card-group';
import { Title } from '../../../../shared/components/title/title';
import { MODULARITY_CARDS, MODULARITY_DATA } from '../../data/modularity-data';
import { ModularityTable } from '../../components/modularity-table/modularity-table';

@Component({
    imports: [Title, CardGroup, ModularityTable],
    templateUrl: './modularity-page.html',
})
export class ModularityPage {
    protected readonly cards = MODULARITY_CARDS;
    protected readonly items = MODULARITY_DATA;
}
