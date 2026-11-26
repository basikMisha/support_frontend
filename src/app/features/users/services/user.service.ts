import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { CreateUserRequest, User } from '../../../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly apiUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  getSpecialists(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/specialists`);
  }
  createSpecialist(dto: CreateUserRequest): Observable<User> {
  return this.http.post<User>(`${this.apiUrl}/specialist`, dto);
}
}