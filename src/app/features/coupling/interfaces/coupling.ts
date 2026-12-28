export type CouplingLevel = 'Bajo' | 'Medio' | 'Alto';

export interface CouplingType {
    id: number;
    name: string;
    shares: string;
    example: string;
    level: CouplingLevel;
}
