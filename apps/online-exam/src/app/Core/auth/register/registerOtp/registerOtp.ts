import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChildren,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { RegisterStore } from 'apps/online-exam/src/app/shared/Stores/register.store';

const CODE_LENGTH = 6;
const RESEND_COOLDOWN = 60;

@Component({
  selector: 'app-register-otp',
  imports: [LucideAngularModule, RouterLink],
  templateUrl: './registerOtp.html',
  styleUrl: './registerOtp.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterOtp {
  protected readonly store = inject(RegisterStore);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly digits = Array.from({ length: CODE_LENGTH }, (_, i) => i);

  protected readonly otp = signal<string[]>(Array<string>(CODE_LENGTH).fill(''));

  protected readonly code = computed(() => this.otp().join(''));
  protected readonly isComplete = computed(() => this.code().length === CODE_LENGTH);

  // Resend countdown (the first code was just sent from the previous step)
  protected readonly cooldown = signal(RESEND_COOLDOWN);
  private timer?: ReturnType<typeof setInterval>;

  private readonly boxes = viewChildren<ElementRef<HTMLInputElement>>('digit');

  constructor() {
    this.store.clearError();
    this.startCooldown();
    this.destroyRef.onDestroy(() => clearInterval(this.timer));
    afterNextRender(() => this.focus(0));
  }

  // Handle typing in OTP inputs
  protected onDigitInput(index: number, event: Event): void {
    if (this.store.error()) this.store.clearError();

    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/\D/g, '');
    const currentOtp = [...this.otp()];

    // Handle autofill or multiple digits
    if (value.length > 1) {
      const pastedDigits = value.slice(0, CODE_LENGTH - index).split('');

      pastedDigits.forEach((digit, i) => {
        currentOtp[index + i] = digit;
      });

      this.otp.set(currentOtp);
      input.value = currentOtp[index]; // keep the DOM in sync with the state
      this.focus(Math.min(index + pastedDigits.length, CODE_LENGTH - 1));
      return;
    }

    currentOtp[index] = value;
    this.otp.set(currentOtp);
    input.value = value; // drops letters right away

    // Move to next input
    if (value && index < CODE_LENGTH - 1) {
      this.focus(index + 1);
    }
  }

  // Handle backspace: on an empty box, clear and go back to the previous one
  protected onDigitKeydown(index: number, event: KeyboardEvent): void {
    if (event.key === 'Backspace' && !this.otp()[index] && index > 0) {
      event.preventDefault();
      this.otp.update((otp) => otp.map((digit, i) => (i === index - 1 ? '' : digit)));
      this.focus(index - 1);
    }
  }

  // Handle paste
  protected onPaste(event: ClipboardEvent): void {
    event.preventDefault();

    const pastedValue = (event.clipboardData?.getData('text') ?? '')
      .replace(/\D/g, '')
      .slice(0, CODE_LENGTH);

    if (!pastedValue) return;

    this.otp.set(Array.from({ length: CODE_LENGTH }, (_, i) => pastedValue[i] ?? ''));
    this.focus(Math.min(pastedValue.length, CODE_LENGTH - 1));
  }

  // Verify OTP
  protected verifyCode(): void {
    if (!this.isComplete() || this.store.loading()) return;

    this.store.confirmEmail(this.code());
  }

  // Send a new code to the same email
  protected resend(): void {
    const email = this.store.data().email;
    if (!email || this.cooldown() > 0 || this.store.loading()) return;

    this.otp.set(Array<string>(CODE_LENGTH).fill(''));
    this.store.sendVerification(email);
    this.startCooldown();
    this.focus(0);
  }

  private startCooldown(): void {
    clearInterval(this.timer);
    this.cooldown.set(RESEND_COOLDOWN);
    this.timer = setInterval(() => {
      this.cooldown.update((s) => s - 1);
      if (this.cooldown() <= 0) clearInterval(this.timer);
    }, 1000);
  }

  private focus(index: number): void {
    this.boxes()[index]?.nativeElement.focus();
  }
}