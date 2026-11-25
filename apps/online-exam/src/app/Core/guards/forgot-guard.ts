import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ForgotPasswordStore } from '../../shared/Stores/forgotPassword.store';
export const forgotGuard =
  (isAllowed: (store: InstanceType<typeof ForgotPasswordStore>) => boolean): CanActivateFn =>
  () =>
    isAllowed(inject(ForgotPasswordStore))
      ? true
      : inject(Router).createUrlTree(['/forgotPassword']);
