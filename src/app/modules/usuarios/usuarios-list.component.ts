import { Component } from '@angular/core';
import { UsuarioService } from '../../core/services/usuario.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-usuarios-list',
  templateUrl: './usuarios-list.component.html'
})
export class UsuariosListComponent {
  usuarios: any[] = [];
  miCodigo: string = '';
  userName: string = '';

  constructor(private usuarioService: UsuarioService, private authService: AuthService) {}

  ngOnInit() {
    const token = this.authService.getToken();
    if (token) {
      const payload = this.decodeToken(token);
      this.miCodigo = payload['Codigo'] || payload['codigo'] || payload['sub'] || '';
      this.userName = payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] || payload['nombre'] || payload['Nombre'] || '';
    }
    this.usuarioService.consultar().subscribe((usuarios: any[]) => {
      // Filtrar para excluir el usuario logueado
      this.usuarios = usuarios.filter(u => u.codigo !== this.miCodigo && u.Codigo !== this.miCodigo);
    });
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
}
