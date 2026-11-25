import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { RegisterStore } from 'apps/online-exam/src/app/shared/Stores/register.store';
import { LucideAngularModule } from 'lucide-angular';


@Component({
  selector: 'app-user-password',
  imports: [LucideAngularModule , ReactiveFormsModule],
  templateUrl: './userPassword.html',
  styleUrl: './userPassword.css',
})
export class UserPassword {
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly  store = inject(RegisterStore);

  protected readonly passwordForm = this.fb.group({
    password: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/),
      ],
    ],
    confirmPassword: ['', [Validators.required]],
    
  },  { validators: this.confirmPasswordValidator });

  protected readonly showPassword = signal(false);
  protected readonly showConfirm = signal(false);

  protected togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  protected toggleConfirm(): void {
    this.showConfirm.update((v) => !v);
  } 


  confirmPasswordValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
  
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  protected submit(): void {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }
  
    const { password, confirmPassword } = this.passwordForm.getRawValue();
    this.store.patch({ password, confirmPassword });
    console.log('store data before submit:', this.store.data());
    this.store.submit();
  }
}


