
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';

import { LucideAngularModule } from 'lucide-angular';
import { InputTextModule } from 'primeng/inputtext';

import { ForgotPasswordStore } from 'apps/online-exam/src/app/shared/Stores/forgotPassword.store';

@Component({
  selector: 'app-forgot-passord',
  imports: [
    LucideAngularModule,
    ReactiveFormsModule,
    RouterLink,
    InputTextModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './forgotPassord.html',
  styleUrl: './forgotPassord.css',
})
export class ForgotPassord {
  constructor() {
    this.store.reset();
  }
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly store = inject(ForgotPasswordStore);

  protected readonly registerForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  protected submit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.store.sendCode(this.registerForm.controls.email.value);
  }
}
