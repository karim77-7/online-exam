import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { RegisterStore } from '../../shared/Stores/register.store';

export const registerGuard =
  (isAllowed: (store: InstanceType<typeof RegisterStore>) => boolean): CanActivateFn =>
  () =>
    isAllowed(inject(RegisterStore)) ? true : inject(Router).createUrlTree(['/registerEmail']);