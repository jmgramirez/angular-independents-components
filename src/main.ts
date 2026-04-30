import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { registerLocaleData } from '@angular/common';
import { LOCALE_ID } from '@angular/core';
import localeEs from '@angular/common/locales/es';

registerLocaleData(localeEs, 'es')

bootstrapApplication(
  App, 
  {
    providers: [
        { 
          provide: LOCALE_ID, useValue: 'es' 
        }
    ] 
  })
  .catch((err) => console.error(err));
