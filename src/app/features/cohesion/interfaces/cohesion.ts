export type CohesionLevel = 'Alta' | 'Media' | 'Baja';

export interface CohesionType {
    id: number;
    name: string;
    relation: string;
    example: string;
    level: CohesionLevel;
}
