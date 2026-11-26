import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const isApiRequest = req.url.startsWith(environment.apiUrl);
  const isLoginRequest = req.url === `${environment.apiUrl}/auth/login`;

  if(!isApiRequest || isLoginRequest) {
    return next(req);
  }

  const token = localStorage.getItem('token');

  if(token) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(authReq);
  }
  return next(req);
};
