import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { UserService } from './user.service';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const userService = inject(UserService);
  const router = inject(Router);

  if (userService.isTokenExpired()) {
    userService.logout();
    router.navigate(['/login']);
  }

  const token = userService.getToken();

  if (token) {
    const clonedReq = req.clone({
      setHeaders : {
        Authorization : `Bearer ${token}`
      }
    });
    return next (clonedReq);
  }
  return next(req);
};
