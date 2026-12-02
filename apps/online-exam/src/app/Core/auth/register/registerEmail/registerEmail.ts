import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { LucideAngularModule } from 'lucide-angular';
import { InputTextModule } from 'primeng/inputtext';

import { RegisterStore } from '../../../../shared/Stores/register.store';

@Component({
  selector: 'app-register-email',
  imports: [ReactiveFormsModule, RouterLink, InputTextModule, LucideAngularModule],
  templateUrl: '../../register/registerEmail/registerEmail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterEmailComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly store = inject(RegisterStore);

  protected readonly registerForm = this.fb.group({
    email: [this.store.data().email ?? '', [Validators.required, Validators.email]],
  });

  constructor() {
    this.store.clearError();
  }

  protected submit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.store.sendVerification(this.registerForm.controls.email.value);
  }
}