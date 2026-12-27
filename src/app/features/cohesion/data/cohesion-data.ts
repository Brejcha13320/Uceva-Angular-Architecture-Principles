import { CardItem } from '../../../shared/interfaces/card';

export const COHESION_CARDS: CardItem[] = [
    {
        icon: 'book',
        title: '¿Qué es?',
        text: 'Mide qué tan relacionadas están las tareas dentro de un mismo módulo. Lo ideal es una cohesión alta.',
        color: 'primary',
    },
    {
        icon: 'list-check',
        title: 'Características',
        text: 'Un módulo cohesivo tiene un solo propósito, se puede describir en una frase corta y todas sus partes contribuyen a él.',
        color: 'info',
    },
    {
        icon: 'gear',
        title: '¿Cómo se aplica aquí?',
        text: 'Cada pieza hace una sola cosa: el servicio entrega los datos, la página los pide y la tabla solo los muestra.',
        color: 'success',
    },
    {
        icon: 'trophy',
        title: 'Beneficios',
        text: 'El código se entiende más rápido, se reutiliza con facilidad y cada cambio se hace en un lugar fácil de ubicar.',
        color: 'secondary',
    },
    {
        icon: 'exclamation-triangle',
        title: 'Señales de alerta',
        text: 'Nombres como utils o manager, o necesitar varias "y" para explicar lo que hace: valida y guarda y envía correos.',
        color: 'danger',
    },
    {
        icon: 'lightbulb',
        title: 'Ejemplo cotidiano',
        text: 'Un cajón solo para cubiertos frente al cajón donde se guarda de todo: en el primero siempre sabes qué vas a encontrar.',
        color: 'warning',
    },
];
