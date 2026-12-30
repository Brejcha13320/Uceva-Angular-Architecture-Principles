import {
    ApplicationConfig,
    provideBrowserGlobalErrorListeners,
    importProvidersFrom,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

/**
 * Configuración global de la aplicación.
 *
 * Registra los proveedores disponibles en todo el proyecto:
 *
 * - Captura de errores globales del navegador.
 * - Enrutador con las rutas principales.
 * - Servicios de ng-bootstrap.
 */
export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(routes),
        importProvidersFrom(NgbModule),
    ],
};
