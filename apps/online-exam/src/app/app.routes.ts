import { Routes } from '@angular/router';
import { LoginComponent } from './Core/auth/login/login';
import { ConfirmPassword } from './Core/auth/register/confirmPassword/confirmPassword';
import { ForgotPassord } from './Core/auth/register/forgotPassword/forgotPassord';
import { RegisterEmailComponent } from './Core/auth/register/registerEmail/registerEmail';
import { RegisterOtp } from './Core/auth/register/registerOtp/registerOtp';
import { RegisterUserInfo } from './Core/auth/register/userinfo/userinfo';
import { UserPassword } from './Core/auth/register/userPassword/userPassword';
import { VerifiyForgot } from './Core/auth/register/verifiyForgot/verifiyForgot';
import { AuthLayout } from './Core/layouts/auth-layouts/auth-layout';
import { registerGuard } from './Core/guards/register-guard';
import { forgotGuard } from './Core/guards/forgot-guard';

export const appRoutes: Routes = [
  {
    path: '',
    component: AuthLayout,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: LoginComponent },
      { path: 'registerEmail', component: RegisterEmailComponent },
      {
        path: 'registerOtp',
        component: RegisterOtp,
        canActivate: [registerGuard((s) => !!s.data().email)],
      },
      {
        path: 'userInfo',
        component: RegisterUserInfo,
        canActivate: [registerGuard((s) => s.otpVerified())],
      },
      {
        path: 'userPassword',
        component: UserPassword,
        canActivate: [
          registerGuard((s) => {
            const d = s.data();
            return !!d.username && !!d.firstName && !!d.lastName;
          }),
        ],
      },
      { path: 'forgotPassword', component: ForgotPassord },
      {
        path: 'verifiyforgot',
        component: VerifiyForgot,
        canActivate: [forgotGuard((s) => !!s.email())],
      },
      {
        path: 'confirmPassword',
        component: ConfirmPassword,
        canActivate: [forgotGuard((s) => s.codeVerified())],
      },
    ],
  },
  { path: '**', redirectTo: 'login' },
];