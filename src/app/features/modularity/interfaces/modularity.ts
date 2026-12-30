/**
 * Alcance de un nivel de modularidad, del más específico al más amplio:
 * `Código`, `Aplicación` o `Sistema`.
 */
export type ModularityScope = 'Código' | 'Aplicación' | 'Sistema';

/**
 * Nivel de modularidad que se muestra como una fila de {@link ModularityTable}.
 *
 * @example
 * ```typescript
 * const nivel: ModularityLevel = {
 *     id: 1,
 *     name: 'Función',
 *     description: 'Resuelve una tarea',
 *     example: 'calcularTotal()',
 *     scope: 'Código',
 * };
 * ```
 */
export interface ModularityLevel {
    /** Identificador único del nivel de modularidad. */
    id: number;

    /** Nombre del nivel, por ejemplo `Función` o `Componente`. */
    name: string;

    /** Descripción breve de lo que representa el nivel. */
    description: string;

    /** Ejemplo práctico de este nivel de modularidad. */
    example: string;

    /** Alcance al que pertenece el nivel. */
    scope: ModularityScope;
}
