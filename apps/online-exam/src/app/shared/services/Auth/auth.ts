import { Register } from './../../../Core/models/register/register';
import { API_URL } from './../../../app.config';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Login } from '../../../Core/models/Login/login';
import { ConfirmEmail } from '../../../Core/models/register/confirm-email';
import { LoginResponse } from '../../../Core/models/Login/login-payload';


@Injectable({
  providedIn: 'root',
})
export class Auth {

  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = inject(API_URL);

  login(data: Login): Observable<LoginResponse> {
    return this.httpClient.post<LoginResponse>(`${this.apiUrl}auth/login`, data);
  }
  register(data: Register): Observable<any> {
    return this.httpClient.post(`${this.apiUrl}auth/register`, data);
  }
  sendEmailVerification(email: string): Observable<any> {
    return this.httpClient.post(`${this.apiUrl}auth/send-email-verification`, { email });
  }
  confirmEmailVerification(data: ConfirmEmail): Observable<any> {
    return this.httpClient.post(`${this.apiUrl}auth/confirm-email-verification`, data);
  }
  forgotPassword(email: string): Observable<unknown> {
    return this.httpClient.post(`${this.apiUrl}auth/forgot-password`, {
      email,
      redirectUrl: `${window.location.origin}/confirmPassword`,
    });
  }

  resetPassword(body: { token: string; newPassword: string; confirmPassword: string }): Observable<unknown> {
    return this.httpClient.post(`${this.apiUrl}auth/reset-password`, body);
  }

  }

  

  
  

