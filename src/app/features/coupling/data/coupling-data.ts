import { CardItem } from '../../../shared/interfaces/card';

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
