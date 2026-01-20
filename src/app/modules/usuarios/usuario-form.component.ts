import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { UsuarioService } from '../../core/services/usuario.service';

@Component({
  selector: 'app-usuario-form',
  templateUrl: './usuario-form.component.html',
  styleUrls: ['./usuario-form.component.css']
})
export class UsuarioFormComponent {
  model: any = { codigo: '', nombre: '', clave: '', email: '', rolId: null };
  editing = false;
  error: string|null = null;
  success: string|null = null;
  loading = false;
  userName: string = '';
  roles = [
    { id: 1, nombre: 'Administrador' },
    { id: 2, nombre: 'Profesor' },
    { id: 3, nombre: 'Estudiante' }
  ];

  constructor(
    private usuarioService: UsuarioService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.editing = this.router.url.includes('editar');
    // Obtener nombre usuario desde token
    const token = localStorage.getItem('token');
    if (token) {
      const payload = this.decodeToken(token);
      this.userName = payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] || payload['nombre'] || payload['Nombre'] || '';
    }
  }

  ngOnInit() {
    if (this.editing) {
      const id = this.route.snapshot.paramMap.get('id');
      if (id) {
        this.loading = true;
        this.usuarioService.obtenerPorId(+id).subscribe({
          next: (usuario: any) => {
            // Llenar el modelo con todos los campos posibles
            this.model = {
              id: usuario.id ?? usuario.Id ?? null,
              codigo: usuario.codigo ?? usuario.Codigo ?? '',
              nombre: usuario.nombre ?? usuario.Nombre ?? '',
              clave: '',
              email: usuario.email ?? usuario.Email ?? '',
              rolId: usuario.rolId ?? usuario.RolId ?? null,
              activo: usuario.activo ?? usuario.Activo ?? true,
              nombreRol: usuario.nombreRol ?? usuario.NombreRol ?? ''
            };
            this.loading = false;
          },
          error: (err: any) => {
            this.error = 'No se pudo cargar el usuario';
            this.loading = false;
          }
        });
      }
    }
  }

  guardar() {
    this.error = null;
    this.success = null;
    this.loading = true;
    if (!this.model.codigo || !this.model.nombre || !this.model.clave || !this.model.email || !this.model.rolId) {
      this.error = 'Todos los campos son obligatorios';
      this.loading = false;
      return;
    }
    // Construir DTO para crear (sin id)
    const dto: any = {
      Codigo: this.model.codigo,
      Nombre: this.model.nombre,
      Clave: this.model.clave,
      Email: this.model.email,
      RolId: this.model.rolId,
      Activo: this.model.activo ?? true,
      Id: this.editing ? (this.model.id ?? this.model.Id ?? 0) : 0,
      NombreRol: this.model.nombreRol ?? ''
    };
    console.log('DTO enviado al backend:', dto);
    const obs = this.editing ? this.usuarioService.editar(dto) : this.usuarioService.crear(dto);
    obs.subscribe({
      next: (res: any) => {
        if (res === true || res?.result === true) {
          this.success = this.editing ? 'Usuario editado correctamente' : 'Usuario guardado correctamente';
          setTimeout(() => this.router.navigate(['/usuarios']), 1200);
        } else {
          this.error = this.editing ? 'No se pudo editar el usuario. Intenta nuevamente.' : 'No se pudo guardar el usuario. Intenta nuevamente.';
        }
        this.loading = false;
      },
      error: (err) => {
        if (err.status === 500) {
          this.error = this.editing ? 'Error del servidor. No se pudo editar el usuario.' : 'Error del servidor. No se pudo guardar el usuario.';
        } else {
          this.error = err.error?.message || (this.editing ? 'Error al editar usuario' : 'Error al guardar usuario');
        }
        this.loading = false;
      }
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
