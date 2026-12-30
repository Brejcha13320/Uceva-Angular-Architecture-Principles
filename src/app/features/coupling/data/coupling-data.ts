import { CardItem } from '../../../shared/interfaces/card';
import { CouplingType } from '../interfaces/coupling';

/**
 * Tarjetas que explican el principio de acoplamiento: definición, características,
 * aplicación en el proyecto, beneficios, señales de alerta y un ejemplo cotidiano.
 */
export const COUPLING_CARDS: CardItem[] = [
    {
        icon: 'book',
        title: '¿Qué es?',
        text: 'Mide qué tanto depende un módulo de los demás. Lo ideal es un acoplamiento bajo, porque eliminarlo por completo no es posible.',
        color: 'primary',
    },
    {
        icon: 'list-check',
        title: 'Características',
        text: 'Con un acoplamiento bajo, los módulos comparten solo lo necesario y no conocen los detalles internos de los otros.',
        color: 'info',
    },
    {
        icon: 'gear',
        title: '¿Cómo se aplica aquí?',
        text: 'Las features no se importan entre sí, y las tablas reciben sus datos por input() sin saber de dónde vienen.',
        color: 'success',
    },
    {
        icon: 'trophy',
        title: 'Beneficios',
        text: 'Puedes cambiar, probar o reemplazar un módulo sin dañar los demás, y los errores no se propagan por todo el sistema.',
        color: 'secondary',
    },
    {
        icon: 'exclamation-triangle',
        title: 'Señales de alerta',
        text: 'Un cambio pequeño obliga a modificar muchos archivos, o dos módulos se importan mutuamente.',
        color: 'danger',
    },
    {
        icon: 'lightbulb',
        title: 'Ejemplo cotidiano',
        text: 'Un enchufe: conectas cualquier aparato sin conocer la red eléctrica, porque solo comparten la forma de conexión.',
        color: 'warning',
    },
];

/**
 * Seis tipos de acoplamiento, ordenados del más deseable (de datos)
 * al menos deseable (de contenido).
 */
export const COUPLING_DATA: CouplingType[] = [
    {
        id: 1,
        name: 'De datos',
        shares: 'Datos simples',
        example: 'Enviar precio y cantidad',
        level: 'Bajo',
    },
    {
        id: 2,
        name: 'De estampado',
        shares: 'Un objeto completo',
        example: 'Enviar el usuario por su correo',
        level: 'Bajo',
    },
    {
        id: 3,
        name: 'De control',
        shares: 'Una orden',
        example: 'Enviar true para cambiar la función',
        level: 'Medio',
    },
    {
        id: 4,
        name: 'Externo',
        shares: 'Un formato externo',
        example: 'Depender de la misma API',
        level: 'Medio',
    },
    {
        id: 5,
        name: 'Común',
        shares: 'Datos globales',
        example: 'Modificar una variable global',
        level: 'Alto',
    },
    {
        id: 6,
        name: 'De contenido',
        shares: 'Su interior',
        example: 'Cambiar variables de otro módulo',
        level: 'Alto',
    },
];
