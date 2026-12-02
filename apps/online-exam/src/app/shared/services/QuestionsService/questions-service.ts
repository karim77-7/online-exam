import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IQuestionsResponse } from '../../../Core/models/Questions/iquestion';
import { Observable } from 'rxjs';
import { API_URL } from '../../../app.config';

@Injectable({
  providedIn: 'root',
})
export class QuestionsService {
  private readonly httpClient = inject(HttpClient)
  private readonly apiUrl = inject(API_URL)
  getQuestionsByExam(examId: string): Observable<IQuestionsResponse> {
    return this.httpClient.get<IQuestionsResponse>(`${this.apiUrl}questions/exam/${examId}`);
  }
}
