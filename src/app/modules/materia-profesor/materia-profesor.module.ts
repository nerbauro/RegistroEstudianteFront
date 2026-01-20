import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { MateriaProfesorFormComponent } from './materia-profesor-form.component';

@NgModule({
  declarations: [MateriaProfesorFormComponent],
  imports: [CommonModule, FormsModule, RouterModule.forChild([
    { path: '', component: MateriaProfesorFormComponent }
  ])]
})
export class MateriaProfesorModule {}
