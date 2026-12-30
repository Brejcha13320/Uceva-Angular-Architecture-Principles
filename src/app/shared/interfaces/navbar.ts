/**
 * Enlace que se muestra en el componente {@link Navbar}.
 *
 * @example
 * ```typescript
 * const enlace: NavbarItem = {
 *     label: 'Inicio',
 *     route: '/inicio',
 *     icon: 'house',
 * };
 * ```
 */
export interface NavbarItem {
    /** Texto visible del enlace. */
    label: string;

    /** Ruta de Angular a la que lleva el enlace, por ejemplo `/inicio`. */
    route: string;

    /** Nombre del ícono de Bootstrap Icons, sin el prefijo `bi-`. */
    icon: string;
}
