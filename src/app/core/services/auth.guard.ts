import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    // Verificar si el usuario está autenticado y el token no está expirado
    if (!this.authService.isAuthenticated()) {
      this.authService.logout();
      this.router.navigate(['/auth']);
      return false;
    }

    const requiredPermissions: string[] = route.data['permissions'] || [];
    if (requiredPermissions.length === 0) {
      return true;
    }

    if (this.authService.hasAnyPermission(requiredPermissions)) {
      return true;
    }

    console.warn('Acceso denegado: permisos insuficientes');
    this.router.navigate(['/home']);
    return false;
  }
}
