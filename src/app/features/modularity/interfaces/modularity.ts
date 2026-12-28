export type ModularityScope = 'Código' | 'Aplicación' | 'Sistema';

export interface ModularityLevel {
    id: number;
    name: string;
    description: string;
    example: string;
    scope: ModularityScope;
}
