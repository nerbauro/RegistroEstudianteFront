import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from './header.component';
import { BreadcrumbComponent } from './breadcrumb.component';

@NgModule({
  declarations: [HeaderComponent, BreadcrumbComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  exports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, HeaderComponent, BreadcrumbComponent]
})
export class SharedModule {}
