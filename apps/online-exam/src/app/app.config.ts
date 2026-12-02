
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
  importProvidersFrom,
  InjectionToken,
} from '@angular/core';

import { provideRouter, withComponentInputBinding } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';


import {
  LucideAngularModule,
  BookOpenCheck,
  Brain,
  Eye,
  EyeOff,
  RotateCcw, 
  FolderSearch,
  FolderCode,
  RectangleEllipsis,
  ChevronRight,
  LoaderCircle,
  CircleAlert,
  MoveLeft,
  GraduationCap,
  UserRound,
  EllipsisVertical,
  Bolt,
  LogOut,
  ChevronDown,
  ChevronLeft,
  CircleQuestionMark,
  Timer,
  MoveRight,
  CircleHelp
} from 'lucide-angular';

import { appRoutes } from './app.routes';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { authInterceptorInterceptor } from './Core/interceptors/auth-interceptors/auth-interceptor-interceptor';
export const API_URL = new InjectionToken<string>('API_URL');

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(appRoutes , withComponentInputBinding()),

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
        RotateCcw, 
        FolderSearch,
        Brain,
        Eye,
        EyeOff,
        FolderCode,
        RectangleEllipsis,
        ChevronRight,
        LoaderCircle,
        CircleAlert,
        MoveLeft,
        GraduationCap,
        UserRound,
        EllipsisVertical,
        Bolt,
        LogOut,
        ChevronLeft,
    CircleQuestionMark,
    Timer,
    MoveRight,
        ChevronDown,
        CircleHelp
      })
    ),
    provideHttpClient(withFetch() , withInterceptors([authInterceptorInterceptor])),
    { provide: API_URL, useValue: 'https://exam-app.elevate-bootcamp.cloud/api/' },
    

  ],
};


