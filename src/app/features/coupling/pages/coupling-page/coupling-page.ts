import { Component } from '@angular/core';
import { CardGroup } from '../../../../shared/components/card-group/card-group';
import { Title } from '../../../../shared/components/title/title';
import { COUPLING_CARDS, COUPLING_DATA } from '../../data/coupling-data';
import { CouplingTable } from '../../components/coupling-table/coupling-table';

/**
 * Página que explica el principio de acoplamiento.
 *
 * Reúne el título, las tarjetas informativas ({@link CardGroup}) y la tabla
 * de tipos de acoplamiento ({@link CouplingTable}), y les entrega los datos.
 */
@Component({
    imports: [Title, CardGroup, CouplingTable],
    templateUrl: './coupling-page.html',
})
export class CouplingPage {
    /** Tarjetas informativas sobre el acoplamiento. */
    readonly cards = COUPLING_CARDS;

    /** Tipos de acoplamiento que se muestran en la tabla. */
    readonly items = COUPLING_DATA;
}
