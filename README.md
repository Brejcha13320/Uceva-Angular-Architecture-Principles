# 🏛️ Principios de Arquitectura con Angular

[![Despliegue](https://github.com/Brejcha13320/Uceva-Angular-Architecture-Principles/actions/workflows/deploy-github-pages.yml/badge.svg)](https://github.com/Brejcha13320/Uceva-Angular-Architecture-Principles/actions/workflows/deploy-github-pages.yml)
![Angular](https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-30-C21325?logo=jest&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-3-F7B93E?logo=prettier&logoColor=black)

Aplicación educativa de la asignatura **Arquitectura de Software** de la Facultad de Ingeniería de la **Unidad Central del Valle del Cauca (UCEVA)**.

Explica tres principios, **modularidad**, **cohesión** y **acoplamiento**, de dos maneras: en lo que muestra la pantalla y en la forma como está organizado su propio código.

## Contenido

1. [Recursos publicados](#recursos-publicados)
2. [Objetivos](#objetivos)
3. [Los tres principios](#los-tres-principios)
4. [Inicio rápido](#inicio-rapido)
5. [Estructura del proyecto](#estructura-del-proyecto)
6. [Los principios en el código](#los-principios-en-el-codigo)
7. [Conceptos de Angular aplicados](#conceptos-de-angular-aplicados)
8. [Herramientas](#herramientas)
9. [Scripts](#scripts)
10. [Pruebas unitarias](#pruebas-unitarias)
11. [Documentación técnica](#documentacion-tecnica)
12. [Ramas y commits](#ramas-y-commits)
13. [Despliegue automático](#despliegue-automatico)
14. [Problemas frecuentes](#problemas-frecuentes)
15. [Autor](#autor)

<a id="recursos-publicados"></a>

## Recursos publicados

Puedes entrar a todo esto desde el navegador, sin instalar nada:

| Recurso                      | Qué encuentras                                         | Enlace                                                                       |
| ---------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| 🌐 **Aplicación**            | Una página por cada principio                          | <https://brejcha13320.github.io/Uceva-Angular-Architecture-Principles/>      |
| 📚 **Documentación técnica** | Componentes, interfaces y rutas, generada con Compodoc | <https://brejcha13320.github.io/Uceva-Angular-Architecture-Principles/docs/> |
| 🧪 **Pruebas unitarias**     | Reporte de cobertura generado con Jest                 | <https://brejcha13320.github.io/Uceva-Angular-Architecture-Principles/test/> |

Los tres se actualizan juntos con cada [despliegue automático](#despliegue-automatico).

<a id="objetivos"></a>

## Objetivos

Al recorrer este proyecto deberías poder:

- Explicar con tus palabras qué son la modularidad, la cohesión y el acoplamiento.
- Reconocer cada principio en código real, no solo en la teoría.
- Entender cómo se organiza una aplicación Angular por **features** (funcionalidades).
- Conocer las herramientas que cuidan la calidad de un proyecto: formato, pruebas, documentación y validación de commits.
- Seguir el camino de un cambio desde tu computador hasta el sitio publicado.

<a id="los-tres-principios"></a>

## Los tres principios

| Principio        | La pregunta que responde                           | Lo ideal                         | Ejemplo cotidiano                                                 |
| ---------------- | -------------------------------------------------- | -------------------------------- | ----------------------------------------------------------------- |
| **Modularidad**  | ¿En qué partes se divide el sistema?               | Partes pequeñas e independientes | Un computador: cambias el disco sin reemplazar todo el equipo     |
| **Cohesión**     | ¿Qué tan relacionado está lo que hay en un módulo? | **Alta**: un solo propósito      | Un cajón solo para cubiertos, no el cajón donde se guarda de todo |
| **Acoplamiento** | ¿Cuánto depende un módulo de los demás?            | **Bajo**: compartir lo necesario | Un enchufe: conectas un aparato sin conocer la red eléctrica      |

> 💡 **Para recordar:** busca **alta cohesión** dentro de cada módulo y **bajo acoplamiento** entre módulos.

Cada página de la aplicación tiene la misma forma: un título, seis tarjetas (qué es, características, cómo se aplica aquí, beneficios, señales de alerta y ejemplo cotidiano) y una tabla comparativa.

<a id="inicio-rapido"></a>

## Inicio rápido

**Necesitas:**

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) **24.15 o superior** de la versión 24, la misma que usa el despliegue. También sirven la 22 (desde 22.22.3) y la 26 en adelante.
- Un editor. Recomendamos [Visual Studio Code](https://code.visualstudio.com/) con las extensiones **Angular Language Service** y **Prettier**.

No hace falta instalar Angular CLI de forma global, porque ya viene entre las dependencias del proyecto.

```bash
# 1. Clonar el repositorio
git clone https://github.com/Brejcha13320/Uceva-Angular-Architecture-Principles.git

# 2. Entrar a la carpeta
cd Uceva-Angular-Architecture-Principles

# 3. Instalar las dependencias
npm i

# 4. Iniciar la aplicación
npm start
```

Abre <http://localhost:4200>. La página se recarga sola cada vez que guardas un cambio.

<a id="estructura-del-proyecto"></a>

## Estructura del proyecto

```text
Uceva-Angular-Architecture-Principles/
├── .github/workflows/        → Pipeline que publica en GitHub Pages
├── .husky/                   → Validaciones que corren al hacer un commit
├── public/                   → Archivos estáticos (favicon)
├── src/
│   ├── app/
│   │   ├── features/         → Una carpeta por cada principio
│   │   │   ├── modularity/
│   │   │   ├── cohesion/
│   │   │   └── coupling/     → Acoplamiento
│   │   ├── shared/           → Piezas que reutilizan todas las features
│   │   │   ├── components/   → badge, card, card-group, icon, navbar, title
│   │   │   └── interfaces/   → badge, card, navbar
│   │   ├── app.ts            → Componente raíz: navbar + página activa
│   │   ├── app.routes.ts     → Rutas de la aplicación
│   │   └── app.config.ts     → Configuración global
│   ├── main.ts               → Punto de entrada
│   └── styles.scss           → Estilos globales y Bootstrap
├── angular.json              → Configuración de Angular CLI
├── jest.config.mjs           → Configuración de las pruebas
├── tsconfig.doc.json         → Archivos que lee Compodoc
└── package.json              → Dependencias y scripts
```

Las tres features tienen la misma estructura. Si entiendes una, entiendes todas:

```text
cohesion/
├── pages/cohesion-page/          → Arma la página y entrega los datos
├── components/cohesion-table/    → Tabla que solo muestra lo que recibe
├── data/cohesion-data.ts         → Contenido de las tarjetas y de la tabla
└── interfaces/cohesion.ts        → Forma que tienen los datos
```

Los datos son fijos y están en la carpeta `data`: la aplicación **no hace peticiones HTTP**. Así la atención se queda en la organización del código.

### ¿Quién puede usar a quién?

```text
            app
          /     \
         ▼       ▼
   features ──▶ shared
```

- `app` conoce las rutas de las features y usa el navbar de `shared`.
- Una feature puede usar `shared`, pero **nunca otra feature**.
- `shared` **no conoce a ninguna feature**. Por eso se puede reutilizar.

<a id="los-principios-en-el-codigo"></a>

## Los principios en el código

Abre estos archivos mientras lees. Aquí la teoría se vuelve visible.

### Modularidad

- Cada principio vive en su propia carpeta dentro de `src/app/features`.
- En `app.routes.ts`, cada página se carga de forma diferida (_lazy loading_): su código se descarga solo cuando alguien la visita.
- Lo que usan varias features está una sola vez, en `shared`.

### Cohesión

Cada pieza tiene un único trabajo:

| Pieza            | Su único trabajo                    |
| ---------------- | ----------------------------------- |
| `cohesion-data`  | Guardar el contenido                |
| `cohesion`       | Definir la forma de los datos       |
| `cohesion-page`  | Reunir las partes y pasar los datos |
| `cohesion-table` | Mostrar la tabla                    |

### Acoplamiento

- Ninguna feature importa a otra. Compruébalo buscando `coupling` dentro de la carpeta `cohesion`: no aparece.
- La tabla recibe sus datos por `input()`, sin saber de dónde vienen.
- El navbar recibe sus enlaces desde `app.ts`. No tiene ninguna ruta escrita adentro.

> 🧠 **Para pensar:** si mañana los datos vinieran de una API, ¿qué archivos cambiarían? ¿La tabla sería uno de ellos?

<a id="conceptos-de-angular-aplicados"></a>

## Conceptos de Angular aplicados

| Concepto                   | Para qué sirve                                                       | Dónde verlo                      |
| -------------------------- | -------------------------------------------------------------------- | -------------------------------- |
| **Componentes standalone** | Cada componente declara lo que usa, sin `NgModule` propios           | Cualquier componente             |
| **`input()`**              | Recibir datos del componente padre                                   | `shared/components/card/card.ts` |
| **`signal()`**             | Guardar un estado que cambia, como el menú abierto o cerrado         | `shared/components/navbar`       |
| **`computed()`**           | Calcular un valor a partir de otro, como la clase CSS según el color | `shared/components/badge`        |
| **`@for`**                 | Repetir elementos en la plantilla                                    | `cohesion-table.html`            |
| **`loadComponent`**        | Cargar una página solo cuando se necesita                            | `app.routes.ts`                  |

### Convenciones del código

- Carpetas, archivos y clases en **inglés**. Textos de la interfaz y documentación en **español**.
- Los signals empiezan con `$` (`$title`, `$menuOpen`). Los inputs usan un `alias` para que en el HTML se escriban sin él:

```typescript
readonly $title = input.required<string>({ alias: 'title' });
```

```html
<app-title title="Principio de Cohesión" icon="bullseye" />
```

- Cada componente tiene al lado su archivo de pruebas, terminado en `.spec.ts`.

<a id="herramientas"></a>

## Herramientas

| Herramienta                                       | Qué hace en este proyecto                                       |
| ------------------------------------------------- | --------------------------------------------------------------- |
| [Angular](https://angular.dev)                    | Framework con el que está construida la aplicación              |
| [TypeScript](https://www.typescriptlang.org)      | JavaScript con tipos: detecta errores antes de ejecutar         |
| [Bootstrap](https://getbootstrap.com)             | Estilos y diseño adaptable a celulares                          |
| [Bootstrap Icons](https://icons.getbootstrap.com) | Íconos                                                          |
| [ng-bootstrap](https://ng-bootstrap.github.io)    | Componentes de Bootstrap para Angular, configurados para usarse |
| [Prettier](https://prettier.io)                   | Da el mismo formato a todo el código                            |
| [Jest](https://jestjs.io)                         | Ejecuta las pruebas unitarias y mide la cobertura               |
| [Compodoc](https://compodoc.app)                  | Genera un sitio de documentación a partir de los comentarios    |
| [Husky](https://typicode.github.io/husky)         | Ejecuta validaciones automáticas en cada commit                 |
| [GitHub Actions](https://docs.github.com/actions) | Prueba, compila y publica el proyecto                           |
| [GitHub Pages](https://docs.github.com/pages)     | Aloja el sitio publicado                                        |

<a id="scripts"></a>

## Scripts

Están en `package.json` y se ejecutan desde la raíz del proyecto.

### Desarrollo

| Comando            | Qué hace                                                     |
| ------------------ | ------------------------------------------------------------ |
| `npm start`        | Inicia la aplicación en <http://localhost:4200>              |
| `npm run build`    | Compila la versión de producción en `dist/`                  |
| `npm run watch`    | Compila en modo desarrollo y repite cada vez que guardas     |
| `npm run prettier` | Da formato a **todos** los archivos del proyecto             |
| `npm run ng`       | Da acceso a Angular CLI, por ejemplo `npm run ng -- version` |

### Pruebas

| Comando                 | Qué hace                                                       |
| ----------------------- | -------------------------------------------------------------- |
| `npm test`              | Ejecuta todas las pruebas una vez                              |
| `npm run test:watch`    | Repite las pruebas de los archivos que vas cambiando           |
| `npm run test:coverage` | Ejecuta las pruebas y crea el reporte en `coverage/index.html` |

### Documentación

| Comando                 | Qué hace                                                          |
| ----------------------- | ----------------------------------------------------------------- |
| `npm run docs`          | Genera la documentación en `documentation/`                       |
| `npm run docs:serve`    | La genera, la abre en el navegador y la actualiza con cada cambio |
| `npm run docs:coverage` | Falla si menos del 90 % del código está documentado               |

El script `prepare` no se ejecuta a mano: npm lo corre después de instalar las dependencias para activar Husky.

Las carpetas `dist`, `coverage` y `documentation` se generan solas y no se suben al repositorio.

<a id="pruebas-unitarias"></a>

## Pruebas unitarias

Una prueba unitaria revisa una pieza pequeña de forma aislada. Aquí se comprueba, por ejemplo, que la tabla muestre una fila por cada dato, que cada nivel tenga su color y que cada página entregue los datos correctos a sus componentes.

```typescript
it('deberia devolver el color segun el nivel', () => {
    const { levelColors } = fixture.componentInstance;
    expect(levelColors['Alta']).toBe('success');
});
```

La **cobertura** indica qué porcentaje del código se ejecutó durante las pruebas. Ayuda a encontrar código sin probar, pero un 100 % no garantiza que no haya errores.

> 🔗 Observa la relación con el tema: los componentes de este proyecto son fáciles de probar **porque** tienen alta cohesión y bajo acoplamiento.

<a id="documentacion-tecnica"></a>

## Documentación técnica

Compodoc lee los comentarios `/** ... */` del código y los convierte en un sitio navegable. Este README es su página de inicio.

```typescript
/**
 * Encabezado de sección compuesto por un ícono y un título.
 *
 * @example
 * <app-title title="Principios de arquitectura" icon="diagram-3" />
 */
```

Un buen comentario explica **para qué** existe algo y cómo se usa. No repite lo que el código ya dice.

<a id="ramas-y-commits"></a>

## Ramas y commits

Husky revisa tu trabajo cada vez que haces un commit. Si algo no cumple, **rechaza el commit** y te dice cómo corregirlo.

| Qué revisa | Regla                                                                      |
| ---------- | -------------------------------------------------------------------------- |
| Formato    | Los archivos HTML, CSS, SCSS, JS y TS deben cumplir el formato de Prettier |
| Rama       | No se trabaja directamente sobre `master` ni `main`                        |
| Nombre     | `feature/<código>-<descripción>` o `bugfix/<código>-<descripción>`         |
| Mensaje    | `tipo: descripción`                                                        |

El `<código>` es numérico, y la descripción va en minúsculas, sin tildes y separada por guiones.

| Tipo       | Úsalo para                                       |
| ---------- | ------------------------------------------------ |
| `feat`     | Agregar una funcionalidad                        |
| `fix`      | Corregir un error                                |
| `style`    | Cambiar el formato sin afectar el funcionamiento |
| `refactor` | Mejorar el código sin cambiar lo que hace        |
| `docs`     | Cambiar la documentación                         |
| `test`     | Agregar o ajustar pruebas                        |
| `ci`       | Cambiar el pipeline                              |
| `chore`    | Tareas de mantenimiento o configuración          |

**Ejemplo completo:**

```bash
git switch -c feature/220123456-formulario-contacto
npm run prettier
npm test
git add .
git commit -m "feat: agregar formulario de contacto"
git push -u origin feature/220123456-formulario-contacto
```

<a id="despliegue-automatico"></a>

## Despliegue automático

Cada vez que llega un cambio a `master`, GitHub Actions ejecuta `.github/workflows/deploy-github-pages.yml`. También se puede iniciar a mano desde la pestaña **Actions**.

```text
Push a master
     │
     ▼
Instalar dependencias      npm ci
     │
     ▼
Ejecutar las pruebas       si una falla, no se publica nada
     │
     ▼
Compilar Angular           → /
     │
     ▼
Generar Compodoc           → /docs
     │
     ▼
Copiar la cobertura        → /test
     │
     ▼
Publicar en GitHub Pages
```

Los enlaces a cada sitio están en [Recursos publicados](#recursos-publicados).

Dos detalles que vale la pena entender:

- **`--base-href`**: el sitio no vive en la raíz del dominio, sino en `/Uceva-Angular-Architecture-Principles/`. Esta opción le dice a Angular desde dónde cargar sus archivos.
- **`404.html`**: rutas como `/cohesion` existen en Angular, pero no como archivos en el servidor. Al recargar la página, GitHub Pages entrega `404.html`, que es una copia de `index.html`, y Angular abre la ruta correcta.

<a id="problemas-frecuentes"></a>

## Problemas frecuentes

| Problema                                  | Solución                                                                                                       |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `ng` no se reconoce como comando          | Usa los scripts de npm (`npm start`) o `npx ng`                                                                |
| `ng test` pide instalar Vitest            | Usa `npm test`. Este proyecto trabaja con Jest                                                                 |
| Angular rechaza la versión de Node.js     | Revisa la tuya con `node -v` y compárala con [Inicio rápido](#inicio-rapido)                                   |
| El puerto 4200 está ocupado               | `npm start -- --port 4300`                                                                                     |
| Commit rechazado por formato              | Ejecuta `npm run prettier`, luego `git add .` y repite el commit                                               |
| Commit rechazado por el nombre de la rama | `git branch -m feature/<código>-<descripción>`                                                                 |
| El build avisa _exceeded maximum budget_  | Es una advertencia, no un error: el paquete inicial supera los 500 kB recomendados y la compilación sí termina |

<a id="autor"></a>

## Autor

**Jesus David Mejia Vergara**, docente de la Facultad de Ingeniería, UCEVA.

Proyecto creado con fines educativos para la asignatura Arquitectura de Software.
