import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { ForgotPasswordStore } from 'apps/online-exam/src/app/shared/Stores/forgotPassword.store';




@Component({
  selector: 'app-verifiy-forgot',
  imports: [LucideAngularModule , RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './verifiyForgot.html',
  styleUrl: './verifiyForgot.css',
})
export class VerifiyForgot {
  private readonly store = inject(ForgotPasswordStore);
  protected readonly email = this.store.email;
}
