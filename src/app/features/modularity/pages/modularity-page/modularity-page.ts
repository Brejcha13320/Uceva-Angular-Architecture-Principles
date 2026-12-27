import { Component } from '@angular/core';
import { CardGroup } from '../../../../shared/components/card-group/card-group';
import { Title } from '../../../../shared/components/title/title';
import { MODULARITY_CARDS } from '../../data/modularity-data';

@Component({
    imports: [Title, CardGroup],
    templateUrl: './modularity-page.html',
    host: { class: 'd-block' },
})
export class ModularityPage {
    protected readonly cards = MODULARITY_CARDS;
}
