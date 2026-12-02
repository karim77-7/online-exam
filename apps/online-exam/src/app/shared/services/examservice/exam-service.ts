import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_URL } from '../../../app.config';
import { Observable } from 'rxjs';
import { IExamsResponse } from '../../../Core/models/exams/iexam';
import { IExamParams } from '../../../Core/models/exams/iexam-params';

@Injectable({
  providedIn: 'root',
})
export class ExamService {
  private readonly httpClient = inject(HttpClient);
  private readonly API_URL  = inject(API_URL);
  getAllExams(params?: IExamParams): Observable<IExamsResponse> {
    return this.httpClient.get<IExamsResponse>(`${this.API_URL}exams`, { params });
  }
}
