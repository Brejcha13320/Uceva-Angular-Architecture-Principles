import { Component } from '@angular/core';
import { CardGroup } from '../../../../shared/components/card-group/card-group';
import { Title } from '../../../../shared/components/title/title';
import { ModularityTable } from '../../components/modularity-table/modularity-table';
import { MODULARITY_CARDS, MODULARITY_DATA } from '../../data/modularity-data';

/**
 * Página que explica el principio de modularidad.
 *
 * Reúne el título, las tarjetas informativas ({@link CardGroup}) y la tabla
 * de niveles de modularidad ({@link ModularityTable}), y les entrega los datos.
 */
@Component({
    imports: [Title, CardGroup, ModularityTable],
    templateUrl: './modularity-page.html',
})
export class ModularityPage {
    /** Tarjetas informativas sobre la modularidad. */
    readonly cards = MODULARITY_CARDS;

    /** Niveles de modularidad que se muestran en la tabla. */
    readonly items = MODULARITY_DATA;
}
