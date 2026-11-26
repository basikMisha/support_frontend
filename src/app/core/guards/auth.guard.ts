
import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateChildFn = (childRoute) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    return router.parseUrl('/');
  }

  const allowedRoles = childRoute.data['roles'] as string[];
  const userRole = authService.getUserRole();

  if (!allowedRoles.includes(userRole ?? '')) {
    if (userRole === 'ROLE_ADMIN') {
      return router.parseUrl('/admin');
    }

    if (userRole === 'ROLE_SPECIALIST') {
      return router.parseUrl('/specialist');
    }

    return router.parseUrl('/');
  }

  return true;
};
