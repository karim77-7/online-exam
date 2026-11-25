import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import {
  AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, ValidationErrors, Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

import { Auth } from 'apps/online-exam/src/app/shared/services/Auth/auth';

function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  return group.get('newPassword')?.value === group.get('confirmPassword')?.value
    ? null
    : { passwordMismatch: true };
}

@Component({
  selector: 'app-confirm-password',
  imports: [ReactiveFormsModule, RouterLink, InputTextModule, ButtonModule, LucideAngularModule],
  templateUrl: './confirmPassword.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmPassword {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly auth = inject(Auth);

  private readonly token = this.route.snapshot.queryParamMap.get('token');

  protected readonly showPassword = signal(false);
  protected readonly showConfirm = signal(false);
  protected readonly loading = signal(false);
  protected readonly serverError = signal<string | null>(null);

  protected readonly form = this.fb.group(
    {
      newPassword: [
        '',
        [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/)],
      ],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: passwordsMatch },
  );

  constructor() {
    if (!this.token) this.router.navigateByUrl('/forgotPassword');
  }

  protected submit(): void {
    if (this.form.invalid || !this.token || this.loading()) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.serverError.set(null);

    const { newPassword, confirmPassword } = this.form.getRawValue();

    this.auth.resetPassword({ token: this.token, newPassword, confirmPassword }).subscribe({
      next: () => this.router.navigateByUrl('/login'),
      error: (err: HttpErrorResponse) => {
        this.serverError.set(err.error?.message ?? 'Something went wrong');
        this.loading.set(false);
      },
    });
  }
}