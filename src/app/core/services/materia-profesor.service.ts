import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MateriaProfesorService {
  private api = 'https://localhost:7000/api/materiaProfesor';

  constructor(private http: HttpClient) {}

  crear(data: any) {
    return this.http.post(`${this.api}/Crear`, data);
  }
}
