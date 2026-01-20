import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MateriaService } from '../../core/services/materia.service';

@Component({
  selector: 'app-materia-form',
  templateUrl: './materia-form.component.html'
})
export class MateriaFormComponent {
  model: any = { id: 0, codigo: '', descripcion: '', creditos: 0 };
  editing = false;

  constructor(private materiaService: MateriaService, private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    const codigo = this.route.snapshot.paramMap.get('codigo');
    if (codigo) {
      this.editing = true;
      this.materiaService.consultarPorCodigo(codigo).subscribe((res: any) => this.model = res || this.model);
    }
  }

  guardar() {
    if (this.editing) {
      this.materiaService.editar(this.model).subscribe(() => this.router.navigate(['/materia']));
    } else {
      this.materiaService.crear(this.model).subscribe(() => this.router.navigate(['/materia']));
    }
  }
}
