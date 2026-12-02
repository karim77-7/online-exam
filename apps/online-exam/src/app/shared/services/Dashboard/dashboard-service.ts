
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_URL } from '../../../app.config';
import { Observable } from 'rxjs';
import { IDiploma, IDiplomasResponse } from '../../../Core/models/dashboard/data/idiploma'; 
import { IDiplomasParams } from '../../../Core/models/dashboard/data/IDiplomasParams';
import { ApiResponse } from '../../../Core/models/api/api-response';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private readonly httpClient = inject(HttpClient);
  private readonly API_URL  = inject(API_URL);
  getAllDiplomas(params?: IDiplomasParams): Observable<IDiplomasResponse> {
    return this.httpClient.get<IDiplomasResponse>(
      `${this.API_URL}diplomas`,
      { params }
    );
  }
  getDiplomaById(id: string): Observable<ApiResponse<{ diploma: IDiploma }>> {
    return this.httpClient.get<ApiResponse<{ diploma: IDiploma }>>(
      `${this.API_URL}diplomas/${id}`,
    );
  }
  
}
