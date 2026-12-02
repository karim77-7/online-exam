import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, exhaustMap, finalize, map, of, startWith, Subject, tap } from 'rxjs';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { LucideAngularModule } from 'lucide-angular';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

import { Auth } from '../../../shared/services/Auth/auth';
import { Login } from '../../models/Login/login';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, InputTextModule, ButtonModule, LucideAngularModule],
  templateUrl: '../login/login.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly auth = inject(Auth);

  loginForm!: FormGroup;

  private readonly submit$ = new Subject<Login>();

  protected readonly showPassword = signal(false);
  protected readonly loading = signal(false);

  ngOnInit(): void {
    this.formInit();
  }

  formInit(): void {
    this.loginForm = this.fb.nonNullable.group({
      username: ['', [Validators.required]],
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/),
        ],
      ],
    });
  }

  protected togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  protected readonly serverError = toSignal(
    this.submit$.pipe(
      exhaustMap((credentials) =>
        this.auth.login(credentials).pipe(
          tap((res: any) => {
            localStorage.setItem('token', res.payload.token);
            this.router.navigateByUrl('/dashboard');
          }),
          map(() => null),
          catchError((err: HttpErrorResponse) =>
            of<string>(err.error?.message ?? 'Something went wrong'),
          ),
          startWith(null),
          finalize(() => this.loading.set(false)),
        ),
      ),
    ),
    { initialValue: null },
  );

  protected submit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    if (this.loading()) return;

    this.loading.set(true);
    this.submit$.next(this.loginForm.getRawValue());
  }
}