import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username = '';
  password = '';

  errorMessage = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin(): void {
    this.errorMessage = '';
    this.isLoading = true;
    this.authService.login({
      username: this.username,
      password: this.password
    }).subscribe({
      next: (response) => {
        const role = this.authService.getUserRole();
        if(role === 'ROLE_ADMIN') {
          this.router.navigate(['/admin']);
        }else if(role === 'ROLE_SPECIALIST') {
          this.router.navigate(['/specialist']);
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Invalid password or login';
        this.isLoading = false;
      }
    })
  }
}
