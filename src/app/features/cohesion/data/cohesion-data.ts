import { CardItem } from '../../../shared/interfaces/card';
import { CohesionType } from '../interfaces/cohesion';

/**
 * Tarjetas que explican el principio de cohesión: definición, características,
 * aplicación en el proyecto, beneficios, señales de alerta y un ejemplo cotidiano.
 */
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

/**
 * Los siete tipos de cohesión, ordenados del más deseable (funcional)
 * al menos deseable (coincidental).
 */
export const COHESION_DATA: CohesionType[] = [
    {
        id: 1,
        name: 'Funcional',
        relation: 'Una única tarea',
        example: 'Calcular un total',
        level: 'Alta',
    },
    {
        id: 2,
        name: 'Secuencial',
        relation: 'Una salida es la siguiente entrada',
        example: 'Leer y validar un archivo',
        level: 'Alta',
    },
    {
        id: 3,
        name: 'Comunicacional',
        relation: 'Usan los mismos datos',
        example: 'Consultar e imprimir un pedido',
        level: 'Media',
    },
    {
        id: 4,
        name: 'Procedimental',
        relation: 'Siguen un orden',
        example: 'Revisar permisos y abrir',
        level: 'Media',
    },
    {
        id: 5,
        name: 'Temporal',
        relation: 'Ocurren al mismo tiempo',
        example: 'Tareas de inicio',
        level: 'Baja',
    },
    {
        id: 6,
        name: 'Lógica',
        relation: 'Solo se parecen',
        example: 'Exportar PDF, Excel y CSV',
        level: 'Baja',
    },
    { id: 7, name: 'Coincidental', relation: 'Ninguna', example: 'Archivo utils', level: 'Baja' },
];
