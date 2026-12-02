import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { RegisterStore } from 'apps/online-exam/src/app/shared/Stores/register.store';

@Component({
  selector: 'app-register-user-info',
  imports: [ReactiveFormsModule, LucideAngularModule],
  templateUrl: './userinfo.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterUserInfo {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly store = inject(RegisterStore);


  protected readonly userInfoForm = this.fb.nonNullable.group({
    firstName: [this.store.data().firstName ?? '', [Validators.required]],
    lastName: [this.store.data().lastName ?? '', [Validators.required]],
    username: [this.store.data().username ?? '', [Validators.required]],
    phone: [
      this.store.data().phone?.replace(/^0/, '') ?? '',
      [Validators.pattern(/^1[0125]\d{8}$/)],
    ],
  });

  protected next(): void {
    if (this.userInfoForm.invalid) {
      this.userInfoForm.markAllAsTouched();
      return;
    }

    const { phone, ...rest } = this.userInfoForm.getRawValue();
    this.store.patch({ ...rest, phone: phone ? '0' + phone : undefined });
    console.log('after userInfo patch:', this.store.data());
    this.router.navigateByUrl('/userPassword'); 
  }
}