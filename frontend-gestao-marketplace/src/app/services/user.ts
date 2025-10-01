import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IAuthSuccessResponse, iLoginSuccessResponse } from '../interfaces';
import { ENDPOINTS } from '../../utils';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly _httpClient = inject(HttpClient) // Injecting the HttpClient in the UserService

  validateUser(): Observable<IAuthSuccessResponse> {
    return this._httpClient.get<IAuthSuccessResponse>(ENDPOINTS.UserValidate);
  }

  login(email: string, password: string): Observable<iLoginSuccessResponse> {
    const body = { email, password }

    return this._httpClient.post<iLoginSuccessResponse>(ENDPOINTS.Login, body)
  }
}
