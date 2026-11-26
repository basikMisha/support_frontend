import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const guestGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    const role = authService.getUserRole();

    if (role === 'ROLE_ADMIN') {
      return router.parseUrl('/admin');
    }

    if (role === 'ROLE_SPECIALIST') {
      return router.parseUrl('/specialist');
    }
  }

  return true;
};