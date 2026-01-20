import { Component } from '@angular/core';
import { MateriaEstudianteService } from '../../core/services/materia-estudiante.service';

@Component({
  selector: 'app-materia-estudiante-list',
  templateUrl: './materia-estudiante-list.component.html'
})
export class MateriaEstudianteListComponent {
  materias: any[] = [];

  constructor(private service: MateriaEstudianteService) {}

  ngOnInit() {
    // placeholder: requiere idEstudiante dinámico; aquí se deja vacío
  }
}
