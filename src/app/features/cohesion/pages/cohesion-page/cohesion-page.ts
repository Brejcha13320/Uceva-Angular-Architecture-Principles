import { Component } from '@angular/core';
import { CardGroup } from '../../../../shared/components/card-group/card-group';
import { Title } from '../../../../shared/components/title/title';
import { CohesionTable } from '../../components/cohesion-table/cohesion-table';
import { COHESION_CARDS, COHESION_DATA } from '../../data/cohesion-data';

/**
 * Página que explica el principio de cohesión.
 *
 * Reúne el título, las tarjetas informativas ({@link CardGroup}) y la tabla
 * de tipos de cohesión ({@link CohesionTable}), y les entrega los datos.
 */
@Component({
    imports: [Title, CardGroup, CohesionTable],
    templateUrl: './cohesion-page.html',
})
export class CohesionPage {
    /** Tarjetas informativas sobre la cohesión. */
    readonly cards = COHESION_CARDS;

    /** Tipos de cohesión que se muestran en la tabla. */
    readonly items = COHESION_DATA;
}
