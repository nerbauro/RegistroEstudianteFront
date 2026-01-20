import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { AuthGuard } from './core/services/auth.guard';
import { AutoRegistroComponent } from './modules/usuarios/auto-registro.component';

const routes: Routes = [
  { path: '', redirectTo: 'auth', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard], data: { breadcrumb: 'Inicio' } },
  {
    path: 'auth',
    loadChildren: () => import('./modules/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'usuarios',
    canActivate: [AuthGuard],
    data: { permissions: ['Usuario.Crear', 'Usuario.Editar', 'Usuario.Consultar'], breadcrumb: 'Usuarios' },
    loadChildren: () => import('./modules/usuarios/usuarios.module').then(m => m.UsuariosModule)
  },
  {
    path: 'auto-registro',
    component: AutoRegistroComponent,
    data: { breadcrumb: 'Auto-Registro' }
  },
  {
    path: 'materia',
    canActivate: [AuthGuard],
    data: { permissions: ['Materia.Crear', 'Materia.Editar', 'Materia.Consultar'], breadcrumb: 'Materias' },
    loadChildren: () => import('./modules/materia/materia.module').then(m => m.MateriaModule)
  },
  {
    path: 'materia-profesor',
    canActivate: [AuthGuard],
    data: { permissions: ['MateriaProfesor.Crear'], breadcrumb: 'Materia-Profesor' },
    loadChildren: () => import('./modules/materia-profesor/materia-profesor.module').then(m => m.MateriaProfesorModule)
  },
  {
    path: 'materia-estudiante',
    canActivate: [AuthGuard],
    data: { permissions: ['MateriaEstudiante.Crear'], breadcrumb: 'Materia-Estudiante' },
    loadChildren: () => import('./modules/materia-estudiante/materia-estudiante.module').then(m => m.MateriaEstudianteModule)
  },
  { path: '**', redirectTo: 'auth' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
