import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MateriaProfesorService } from '../../core/services/materia-profesor.service';

@Component({
  selector: 'app-materia-profesor-form',
  templateUrl: './materia-profesor-form.component.html'
})
export class MateriaProfesorFormComponent {
  model: any = { id: 0, idMateria: 0, idProfesor: 0 };

  constructor(private service: MateriaProfesorService, private router: Router) {}

  guardar() {
    this.service.crear(this.model).subscribe(() => this.router.navigate(['/materia']));
  }
}
