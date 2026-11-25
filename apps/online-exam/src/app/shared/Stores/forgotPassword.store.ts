import { inject } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { Auth } from '../services/Auth/auth';
import { Router } from '@angular/router';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { exhaustMap, pipe, tap } from 'rxjs';
import { tapResponse } from '@ngrx/operators';
import { HttpErrorResponse } from '@angular/common/http';

type ForgotPasswordState = {
  email: string;
  codeVerified: boolean;
  loading: boolean;
  error: string | null;
};

const initialState: ForgotPasswordState = {
  email: '',
  codeVerified: false,
  loading: false,
  error: null,
};

export const ForgotPasswordStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withMethods((store, auth = inject(Auth), router = inject(Router)) => ({
    reset(): void {
      patchState(store, initialState);
    },


    markCodeVerified(): void {
      patchState(store, { codeVerified: true });
    },

    sendCode: rxMethod<string>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        exhaustMap((email) =>
          auth.forgotPassword(email).pipe(
            tapResponse({
              next: () => {
                patchState(store, { email, codeVerified: false });
                router.navigateByUrl('/verifiyforgot');
              },
              error: (err: HttpErrorResponse) =>
                patchState(store, {
                  error:
                    typeof err.error?.message === 'string'
                      ? err.error.message
                      : 'Something went wrong',
                }),
              finalize: () => patchState(store, { loading: false }),
            }),
          ),
        ),
      ),
    ),
  })),
);