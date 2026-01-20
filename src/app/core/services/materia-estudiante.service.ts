import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MateriaEstudianteService {
  private api = 'https://localhost:7000/api/materiaEstudiante';

  constructor(private http: HttpClient) {}

  crear(data: any) {
    return this.http.post(`${this.api}/Crear`, data);
  }

  obtenerMateriaCompartida(idEstudiante: number) {
    return this.http.get(`${this.api}/ObtenerMateriaCompartida?idEstudiante=${idEstudiante}`);
  }

  obtenerMateriaEstudianteConProfesor(idEstudiante: number) {
    return this.http.get(`${this.api}/ObtenerMateriaEstudianteConProfesor?idEstudiante=${idEstudiante}`);
  }
}
