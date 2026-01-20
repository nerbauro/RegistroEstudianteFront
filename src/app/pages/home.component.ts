import { Component, OnInit } from '@angular/core';
import { AuthService } from '../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  modules: any[] = [];
  userName = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    const token = this.authService.getToken();
    if (!token) {
      this.router.navigate(['/auth']);
      return;
    }

    this.userName = this.decodeName(token);
    this.loadModules();
  }

  private loadModules() {
    const allModules = [
      { title: '👥 Usuarios', desc: 'Gestiona usuarios del sistema', route: '/usuarios', permissions: ['Usuario.Crear', 'Usuario.Editar', 'Usuario.Consultar'] },
      { title: '📚 Materias', desc: 'Gestiona materias disponibles', route: '/materia', permissions: ['Materia.Crear', 'Materia.Editar', 'Materia.Consultar'] },
      { title: '👨‍🏫 Materia-Profesor', desc: 'Asigna profesores a materias', route: '/materia-profesor', permissions: ['MateriaProfesor.Crear'] },
      { title: '👨‍🎓 Materia-Estudiante', desc: 'Asigna estudiantes a materias', route: '/materia-estudiante', permissions: ['MateriaEstudiante.Crear'] }
    ];

    this.modules = allModules.filter(m => this.authService.hasAnyPermission(m.permissions));
  }

  private decodeName(token: string): string {
    try {
      const payload = this.decodeToken(token);
      return payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] || 'Usuario';
    } catch (e) {
      return 'Usuario';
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
      return {};
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/auth']);
  }
}
