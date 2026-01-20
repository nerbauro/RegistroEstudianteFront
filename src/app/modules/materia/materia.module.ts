import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { MateriaListComponent } from './materia-list.component';
import { MateriaFormComponent } from './materia-form.component';

@NgModule({
  declarations: [MateriaListComponent, MateriaFormComponent],
  imports: [CommonModule, FormsModule, RouterModule.forChild([
    { path: '', component: MateriaListComponent },
    { path: 'crear', component: MateriaFormComponent },
    { path: 'editar/:codigo', component: MateriaFormComponent },
    { path: '', component: MateriaListComponent, data: { breadcrumb: 'Materiass' } },
    { path: 'crear', component: MateriaListComponent, data: { breadcrumb: 'Crear materia' } },
    { path: 'editar/:id', component: MateriaListComponent, data: { breadcrumb: 'Editar materia' } }
  ])]
})
export class MateriaModule {}
