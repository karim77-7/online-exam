import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { API_URL } from '../../../app.config';

export const authInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const apiUrl = inject(API_URL);
  const isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  if (!isBrowser) return next(req);

  const token = localStorage.getItem('token');

  if (!token || token === 'undefined' || !req.url.startsWith(apiUrl)) {
    return next(req);
  }

  return next(
    req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    }),
  );
};