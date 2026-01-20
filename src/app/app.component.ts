import { Component, OnInit } from '@angular/core';
import { AuthService } from './core/services/auth.service';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  isAuthenticated = false;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.checkAuth();
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.checkAuth();
      }
    });
  }

  private checkAuth() {
    const token = this.authService.getToken();
    const publicRoutes = ['/auth', '/login', '/auto-registro'];
    const currentUrl = this.router.url.split('?')[0];
    this.isAuthenticated = !!token && !publicRoutes.some(r => currentUrl.startsWith(r));
  }
}
