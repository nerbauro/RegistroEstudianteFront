
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = 'https://localhost:7000/api/auth';
  private permissionsSubject = new BehaviorSubject<string[]>([]);
  public permissions$ = this.permissionsSubject.asObservable();
  private authStatusSubject = new BehaviorSubject<boolean>(false);
  public authStatus$ = this.authStatusSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadPermissionsFromToken();
  }

  login(data: any) {
    return this.http.post(`${this.api}/login`, data);
  }

  setToken(token: string) {
    localStorage.setItem('token', token);
    this.extractPermissions(token);
  }


  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isTokenExpired(): boolean {
    const token = this.getToken();
    if (!token) {
      return true;
    }
    try {
      const payload = this.decodeToken(token);
      if (!payload || !payload.exp) {
        return true;
      }
      // exp está en segundos, convertir a milisegundos
      const expirationDate = new Date(payload.exp * 1000);
      return expirationDate < new Date();
    } catch (e) {
      console.error('Error validando expiración:', e);
      return true;
    }
  }

  isAuthenticated(): boolean {
    return this.getToken() !== null && !this.isTokenExpired();
  }

  getPermissions(): string[] {
    return this.permissionsSubject.value;
  }

  hasPermission(permission: string): boolean {
    return this.permissionsSubject.value.includes(permission);
  }

  hasAnyPermission(permissions: string[]): boolean {
    return permissions.some(p => this.hasPermission(p));
  }


  logout() {
    localStorage.removeItem('token');
    this.permissionsSubject.next([]);
    this.authStatusSubject.next(false);
  }

  handleSessionExpired() {
    this.logout();
  }


  private loadPermissionsFromToken() {
    const token = this.getToken();
    if (token && !this.isTokenExpired()) {
      this.extractPermissions(token);
      this.authStatusSubject.next(true);
    } else if (token && this.isTokenExpired()) {
      // Token expirado, limpiar
      this.logout();
    }
  }

  private extractPermissions(token: string) {
    try {
      const payload = this.decodeToken(token);
      if (payload && payload.permiso) {
        this.permissionsSubject.next(payload.permiso);
      }
    } catch (e) {
      console.error('Error decodificando token:', e);
    }
  }

  private decodeToken(token: string): any {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map((c) => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonPayload);
    } catch (e) {
      console.error('Error en decodeToken:', e);
      return null;
    }
  }
}
