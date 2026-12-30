/**
 * Nivel de acoplamiento entre módulos, de mejor a peor: `Bajo`, `Medio` o `Alto`.
 */
export type CouplingLevel = 'Bajo' | 'Medio' | 'Alto';

/**
 * Tipo de acoplamiento que se muestra como una fila de {@link CouplingTable}.
 *
 * @example
 * ```typescript
 * const tipo: CouplingType = {
 *     id: 1,
 *     name: 'De datos',
 *     shares: 'Datos simples',
 *     example: 'Enviar precio y cantidad',
 *     level: 'Bajo',
 * };
 * ```
 */
export interface CouplingType {
    /** Identificador único del tipo de acoplamiento. */
    id: number;

    /** Nombre del tipo de acoplamiento, por ejemplo `De datos`. */
    name: string;

    /** Lo que comparten los módulos entre sí. */
    shares: string;

    /** Ejemplo práctico de este tipo de acoplamiento. */
    example: string;

    /** Nivel de acoplamiento que representa. */
    level: CouplingLevel;
}
