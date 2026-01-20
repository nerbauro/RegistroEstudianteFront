import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MateriaService {
  private api = 'https://localhost:7000/api/materia';

  constructor(private http: HttpClient) {}

  consultar() {
    return this.http.get(`${this.api}/consultar`);
  }

  consultarPorCodigo(codigo: string) {
    return this.http.get(`${this.api}/ConsultarPorCodigo?codigo=${codigo}`);
  }

  crear(data: any) {
    return this.http.post(`${this.api}/Crear`, data);
  }

  editar(data: any) {
    return this.http.post(`${this.api}/editar`, data);
  }
}
