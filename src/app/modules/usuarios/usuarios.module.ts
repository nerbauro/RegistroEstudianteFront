import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';


import { UsuariosListComponent } from './usuarios-list.component';
import { UsuarioFormComponent } from './usuario-form.component';

@NgModule({
  declarations: [UsuariosListComponent, UsuarioFormComponent],
  imports: [CommonModule, SharedModule, RouterModule.forChild([
    { path: '', component: UsuariosListComponent, data: { breadcrumb: 'Usuarios' } },
    { path: 'crear', component: UsuarioFormComponent, data: { breadcrumb: 'Crear usuario' } },
    { path: 'editar/:id', component: UsuarioFormComponent, data: { breadcrumb: 'Editar usuario' } }
  ])]
})
export class UsuariosModule {}
