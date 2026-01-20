import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MateriaEstudianteService } from '../../core/services/materia-estudiante.service';

@Component({
  selector: 'app-materia-estudiante-form',
  templateUrl: './materia-estudiante-form.component.html'
})
export class MateriaEstudianteFormComponent {
  model: any = { id: 0, idMateria: 0, idEstudiante: 0 };

  constructor(private service: MateriaEstudianteService, private router: Router) {}

  guardar() {
    this.service.crear(this.model).subscribe(() => this.router.navigate(['/materia-estudiante']));
  }
}
