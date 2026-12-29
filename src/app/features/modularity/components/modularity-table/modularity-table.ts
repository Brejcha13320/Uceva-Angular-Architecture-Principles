import { Component, input } from '@angular/core';
import { Badge } from '../../../../shared/components/badge/badge';
import { BadgeType } from '../../../../shared/interfaces/badge';
import { ModularityLevel, ModularityScope } from '../../interfaces/modularity';

@Component({
    selector: 'app-modularity-table',
    imports: [Badge],
    templateUrl: './modularity-table.html',
})
export class ModularityTable {
    readonly $items = input.required<ModularityLevel[]>({ alias: 'items' });
    readonly scopeColors: Record<ModularityScope, BadgeType> = {
        Código: 'info',
        Aplicación: 'primary',
        Sistema: 'secondary',
    };
}
