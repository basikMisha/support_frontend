
import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent {
  userRole: string | null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.userRole = this.authService.getUserRole();
  }

  get dashboardRoute(): string {
    return this.userRole === 'ROLE_ADMIN' ? '/admin' : '/specialist';
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
