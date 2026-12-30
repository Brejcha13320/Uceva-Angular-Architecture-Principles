/**
 * Nivel de cohesión de un módulo, de mejor a peor: `Alta`, `Media` o `Baja`.
 */
export type CohesionLevel = 'Alta' | 'Media' | 'Baja';

/**
 * Tipo de cohesión que se muestra como una fila de {@link CohesionTable}.
 *
 * @example
 * ```typescript
 * const tipo: CohesionType = {
 *     id: 1,
 *     name: 'Funcional',
 *     relation: 'Una única tarea',
 *     example: 'Calcular un total',
 *     level: 'Alta',
 * };
 * ```
 */
export interface CohesionType {
    /** Identificador único del tipo de cohesión. */
    id: number;

    /** Nombre del tipo de cohesión, por ejemplo `Funcional`. */
    name: string;

    /** Relación que une las tareas dentro del módulo. */
    relation: string;

    /** Ejemplo práctico de este tipo de cohesión. */
    example: string;

    /** Nivel de cohesión que representa. */
    level: CohesionLevel;
}
