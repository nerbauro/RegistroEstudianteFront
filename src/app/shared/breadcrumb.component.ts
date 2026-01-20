import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.css']
})
export class BreadcrumbComponent {
  breadcrumbs: Array<{ label: string, url: string }> = [];

  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.buildBreadcrumbs();
      }
    });
    this.buildBreadcrumbs();
  }

  buildBreadcrumbs() {
    const root = this.router.routerState.snapshot.root;
    const crumbs = this.createBreadcrumbs(root);
    // Siempre anteponer Inicio
    this.breadcrumbs = [
      { label: 'Inicio', url: '/home' },
      ...crumbs
    ];
  }

  createBreadcrumbs(route: any, url: string = '', breadcrumbs: Array<{ label: string, url: string }> = []): Array<{ label: string, url: string }> {
    if (route) {
      if (route.routeConfig && route.routeConfig.data && route.routeConfig.data['breadcrumb']) {
        const path = route.routeConfig.path ? route.routeConfig.path : '';
        url += `/${path}`;
        breadcrumbs.push({ label: route.routeConfig.data['breadcrumb'], url });
      }
      if (route.firstChild) {
        return this.createBreadcrumbs(route.firstChild, url, breadcrumbs);
      }
    }
    return breadcrumbs;
  }
}
