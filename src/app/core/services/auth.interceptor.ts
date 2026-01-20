import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService, private router: Router) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.auth.getToken();
    if (token) {
      const cloned = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
      return next.handle(cloned).pipe(
        catchError((error: HttpErrorResponse) => {
          // Si recibe 401 (Unauthorized), la sesión expiró en el servidor
          if (error.status === 401) {
            console.warn('Sesión expirada - Unauthorized (401)');
            this.auth.handleSessionExpired();
            this.router.navigate(['/auth']);
          }
          return throwError(() => error);
        })
      );
    }
    return next.handle(req);
  }
}
