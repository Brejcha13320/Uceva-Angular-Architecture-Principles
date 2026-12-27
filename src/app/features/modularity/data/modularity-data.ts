import { CardItem } from '../../../shared/interfaces/card';

export const MODULARITY_CARDS: CardItem[] = [
    {
        icon: 'book',
        title: '¿Qué es?',
        text: 'Es dividir un sistema en partes más pequeñas e independientes, llamadas módulos, donde cada una se encarga de algo específico.',
        color: 'primary',
    },
    {
        icon: 'list-check',
        title: 'Características',
        text: 'Cada módulo tiene un propósito claro, oculta sus detalles internos y se comunica con los demás por puntos de entrada definidos.',
        color: 'info',
    },
    {
        icon: 'gear',
        title: '¿Cómo se aplica aquí?',
        text: 'Cada principio tiene su propia carpeta dentro de features, con su página, tabla, servicio e interfaces. Lo reutilizable está en shared.',
        color: 'success',
    },
    {
        icon: 'trophy',
        title: 'Beneficios',
        text: 'El sistema es más fácil de entender, probar y mantener, y varias personas pueden trabajar al mismo tiempo sin estorbarse.',
        color: 'secondary',
    },
    {
        icon: 'exclamation-triangle',
        title: 'Señales de alerta',
        text: 'Archivos enormes que hacen de todo, o tantos módulos pequeños que seguir una sola función obliga a abrir muchos archivos.',
        color: 'danger',
    },
    {
        icon: 'lightbulb',
        title: 'Ejemplo cotidiano',
        text: 'Un computador de escritorio: puedes cambiar la memoria o el disco sin reemplazar todo el equipo.',
        color: 'warning',
    },
];
