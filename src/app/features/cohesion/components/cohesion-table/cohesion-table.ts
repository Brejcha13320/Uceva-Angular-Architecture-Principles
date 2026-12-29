import { Component, input } from '@angular/core';
import { Badge } from '../../../../shared/components/badge/badge';
import { BadgeType } from '../../../../shared/interfaces/badge';
import { CohesionLevel, CohesionType } from '../../interfaces/cohesion';

@Component({
    selector: 'app-cohesion-table',
    imports: [Badge],
    templateUrl: './cohesion-table.html',
})
export class CohesionTable {
    readonly $items = input.required<CohesionType[]>({ alias: 'items' });
    readonly levelColors: Record<CohesionLevel, BadgeType> = {
        Alta: 'success',
        Media: 'warning',
        Baja: 'danger',
    };
}
