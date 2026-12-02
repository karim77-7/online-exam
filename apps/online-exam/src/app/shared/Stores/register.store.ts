import { Register } from './../../Core/models/register/register';
import { inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { catchError, EMPTY, exhaustMap, pipe, tap } from 'rxjs';
import { tapResponse } from '@ngrx/operators';

import { Auth } from '../services/Auth/auth';

type RegisterStoreState = {
  data: Partial<Register>;
  otpVerified: boolean;
  loading: boolean;
  error: string | null;
};

const initialState: RegisterStoreState = {
  data: {},
  otpVerified: false,
  loading: false,
  error: null,
};

export const RegisterStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withMethods((store, auth = inject(Auth), router = inject(Router)) => ({
 
    patch(values: Partial<Register>): void {
      patchState(store, (s) => ({ data: { ...s.data, ...values } }));
    },

    reset(): void {
      patchState(store, initialState);
    },

 
    clearError(): void {
      patchState(store, { error: null });
    },

   
    submit: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),

        exhaustMap(() => {
          const data = store.data();

          if (
            !data.email ||
            !data.username ||
            !data.firstName ||
            !data.lastName ||
            !data.password
          ) {
            patchState(store, {
              loading: false,
              error: 'Some registration fields are missing',
            });

            return EMPTY;
          }

          return auth.register(data as Register).pipe(
            tap(() => {
              patchState(store, initialState);
              router.navigateByUrl('/login');
            }),

            catchError((err: HttpErrorResponse) => {
              console.error('Registration Error:', err.error);

              patchState(store, {
                loading: false,
                error: err.error?.message ?? 'Something went wrong',
              });

              return EMPTY;
            }),
          );
        }),
      ),
    ),

    sendVerification: rxMethod<string>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        exhaustMap((email) =>
          auth.sendEmailVerification(email).pipe(
            tap(() => {
              patchState(store, (s) => ({
                loading: false,
                otpVerified: false,
                data: { ...s.data, email },
              }));
              router.navigateByUrl('/registerOtp');
            }),
            catchError((err: HttpErrorResponse) => {
              patchState(store, {
                loading: false,
                error: err.error?.message ?? 'Something went wrong',
              });
              return EMPTY;
            }),
          ),
        ),
      ),
    ),

    confirmEmail: rxMethod<string>(
      pipe(
        tap(() => patchState(store, { loading: true, error: null })),
        exhaustMap((code) => {
          const email = store.data().email;
          if (!email) {
            patchState(store, { loading: false });
            router.navigateByUrl('/registerEmail');
            return EMPTY;
          }
          return auth.confirmEmailVerification({ email, code }).pipe(
            tapResponse({
              next: () => {
                patchState(store, { otpVerified: true });
                router.navigateByUrl('/userInfo');
              },
              error: (err: HttpErrorResponse) =>
                patchState(store, { error: err.error?.message ?? 'Something went wrong' }),
              finalize: () => patchState(store, { loading: false }),
            }),
          );
        }),
      ),
    ),
  })),
);