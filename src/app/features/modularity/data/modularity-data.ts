import { CardItem } from '../../../shared/interfaces/card';
import { ModularityLevel } from '../interfaces/modularity';

/**
 * Tarjetas que explican el principio de modularidad: definición, características,
 * aplicación en el proyecto, beneficios, señales de alerta y un ejemplo cotidiano.
 */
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

/**
 * Seis niveles de modularidad, ordenados del más pequeño (función)
 * al más grande (microservicio).
 */
export const MODULARITY_DATA: ModularityLevel[] = [
    {
        id: 1,
        name: 'Función',
        description: 'Resuelve una tarea',
        example: 'calcularTotal()',
        scope: 'Código',
    },
    {
        id: 2,
        name: 'Clase',
        description: 'Agrupa datos y acciones',
        example: 'Factura',
        scope: 'Código',
    },
    {
        id: 3,
        name: 'Componente',
        description: 'Parte de la pantalla',
        example: 'Navbar',
        scope: 'Aplicación',
    },
    {
        id: 4,
        name: 'Feature',
        description: 'Funcionalidad completa',
        example: 'Gestión de pedidos',
        scope: 'Aplicación',
    },
    {
        id: 5,
        name: 'Librería',
        description: 'Código para varios proyectos',
        example: 'ng-bootstrap',
        scope: 'Sistema',
    },
    {
        id: 6,
        name: 'Microservicio',
        description: 'Servicio que se despliega solo',
        example: 'API de pagos',
        scope: 'Sistema',
    },
];
