import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { MateriaEstudianteFormComponent } from './materia-estudiante-form.component';
import { MateriaEstudianteListComponent } from './materia-estudiante-list.component';

@NgModule({
  declarations: [MateriaEstudianteFormComponent, MateriaEstudianteListComponent],
  imports: [CommonModule, FormsModule, RouterModule.forChild([
    { path: '', component: MateriaEstudianteListComponent },
    { path: 'crear', component: MateriaEstudianteFormComponent }
  ])]
})
export class MateriaEstudianteModule {}
