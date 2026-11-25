
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
  importProvidersFrom,
  InjectionToken,
} from '@angular/core';

import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';


import {
  LucideAngularModule,
  BookOpenCheck,
  Brain,
  Eye,
  EyeOff,
  FolderCode,
  RectangleEllipsis,
  ChevronRight,
  LoaderCircle,
  CircleAlert,
  MoveLeft
  
} from 'lucide-angular';

import { appRoutes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';
export const API_URL = new InjectionToken<string>('API_URL');

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(appRoutes),

    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          cssLayer: {
            name: 'primeng',
            order: 'theme, base, primeng',
          },
        },
      },
    }),

    importProvidersFrom(
      LucideAngularModule.pick({
        BookOpenCheck,
        Brain,
        Eye,
        EyeOff,
        FolderCode,
        RectangleEllipsis,
        ChevronRight,
        LoaderCircle,
        CircleAlert,
        MoveLeft
      })
    ),
    provideHttpClient(withFetch()),
    { provide: API_URL, useValue: 'https://exam-app.elevate-bootcamp.cloud/api/' },
    
  ],
};
