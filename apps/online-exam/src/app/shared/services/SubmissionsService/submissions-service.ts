import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_URL } from '../../../app.config';
import { Observable } from 'rxjs';
import { ISubmitExamRequest } from '../../../Core/models/Submissions/isubmit-exam-request';
import { ISubmitExamResponse } from '../../../Core/models/Submissions/isubmission';

@Injectable({
  providedIn: 'root',
})
export class SubmissionsService {
  private readonly httpclient = inject(HttpClient);
  private readonly apiUrl = inject(API_URL);


  submissions (data: ISubmitExamRequest): Observable<any> {
    return this.httpclient.post(`${this.apiUrl}submissions`, data);
  }
  getSubmission(id: string): Observable<ISubmitExamResponse> {
    return this.httpclient.get<ISubmitExamResponse>(`${this.apiUrl}submissions/${id}`);
  }
  
}
