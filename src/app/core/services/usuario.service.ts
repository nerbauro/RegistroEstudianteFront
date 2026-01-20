
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private api = 'https://localhost:7000/api/usuarios';

  constructor(private http: HttpClient) {}

  crear(data: any) {
    return this.http.post(`${this.api}/Crear`, data);
  }

  editar(data: any) {
    return this.http.post(`${this.api}/Editar`, data);
  }

  consultar(): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/Consultar`);
  }

  obtenerPorId(id: number) {
    return this.http.get(`${this.api}/ConsultarUsuarioPorId?idUsuario=${id}`);
  }
}
