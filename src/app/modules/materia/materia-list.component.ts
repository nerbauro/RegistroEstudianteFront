import { Component } from '@angular/core';
import { MateriaService } from '../../core/services/materia.service';

@Component({
  selector: 'app-materia-list',
  templateUrl: './materia-list.component.html'
})
export class MateriaListComponent {
  materias: any[] = [];

  constructor(private materiaService: MateriaService) {}

  ngOnInit() {
    this.materiaService.consultar().subscribe((res: any) => this.materias = res || []);
  }
}
