
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  model = { codigo: '', clave: '' };
  loading = false;
  error: string | null = null;

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.loading = true;
    this.error = null;
    
    this.auth.login(this.model).subscribe({
      next: (res: any) => {
        if (res && res.token) {
          this.auth.setToken(res.token);
          this.router.navigate(['/home']);
        } else {
          this.error = 'No se recibió token en la respuesta';
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Error al iniciar sesión';
        this.loading = false;
      }
    });
  }
}
