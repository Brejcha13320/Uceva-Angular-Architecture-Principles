import { Component, input } from '@angular/core';
import { Badge } from '../../../../shared/components/badge/badge';
import { BadgeType } from '../../../../shared/interfaces/badge';
import { CouplingLevel, CouplingType } from '../../interfaces/coupling';

@Component({
    selector: 'app-coupling-table',
    imports: [Badge],
    templateUrl: './coupling-table.html',
})
export class CouplingTable {
    readonly $items = input.required<CouplingType[]>({ alias: 'items' });
    readonly levelColors: Record<CouplingLevel, BadgeType> = {
        Bajo: 'success',
        Medio: 'warning',
        Alto: 'danger',
    };
}
