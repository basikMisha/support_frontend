import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoginRequest, AuthResponse } from '../../models/auth.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly apiUrl = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) {}

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      credentials
    ).pipe(
      tap(response => {
        localStorage.setItem('token', response.token);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    const payload = this.decodeToken();
    return payload !== null && 
    typeof payload.exp === 'number' && 
    payload.exp * 1000 > Date.now();
  }

  getUserRole(): string | null {
    if(!this.isAuthenticated()) {
      return null;
    }

    const payload = this.decodeToken();
    return payload?.roles?.[0] ?? null;
  }

  private decodeToken(): any | null {
  const token = this.getToken();

  if (!token) {
    return null;
  }

  try {
    const payload = token.split('.')[1]
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const paddedPayload = payload.padEnd(
      Math.ceil(payload.length / 4) * 4,
      '='
    );

    return JSON.parse(atob(paddedPayload));
  } catch {
    return null;
  }
}
}