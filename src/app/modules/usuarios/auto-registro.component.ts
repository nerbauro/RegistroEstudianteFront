import { Component, Renderer2, ElementRef, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UsuarioService } from '../../core/services/usuario.service';

@Component({
  selector: 'app-auto-registro',
  templateUrl: './auto-registro.component.html',
  styleUrls: ['./usuario-form.component.css']
})
export class AutoRegistroComponent implements OnInit {
  model: any = { codigo: '', nombre: '', clave: '', email: '', rolId: 3 };
  error: string|null = null;
  success: string|null = null;
  loading = false;

  constructor(private usuarioService: UsuarioService, private router: Router, private renderer: Renderer2, private el: ElementRef) {}

  ngOnInit() {
    // Agrega una clase al body para ocultar header y breadcrumb
    this.renderer.addClass(document.body, 'no-header-breadcrumb');
  }

  ngOnDestroy() {
    // Quita la clase al salir
    this.renderer.removeClass(document.body, 'no-header-breadcrumb');
  }

  registrar() {
    this.error = null;
    this.success = null;
    this.loading = true;
    if (!this.model.codigo || !this.model.nombre || !this.model.clave || !this.model.email) {
      this.error = 'Todos los campos son obligatorios';
      this.loading = false;
      return;
    }
    // rolId fijo para auto-registro (estudiante)
    this.usuarioService.crear(this.model).subscribe({
      next: () => {
        this.success = 'Usuario registrado correctamente, ahora puede iniciar sesión.';
        setTimeout(() => this.router.navigate(['/auth']), 1500);
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Error al registrar usuario';
        this.loading = false;
      }
    });
  }
}