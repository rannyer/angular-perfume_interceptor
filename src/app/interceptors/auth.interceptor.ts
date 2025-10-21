import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService)
  const token = authService.getToken();
  console.log("teste"+token)
  if(token){
    const cloned = req.clone({
      setHeaders: {Authorization: `Bearer ${token}`}
    })
    console.log("interceptor: rodei")
    return next(cloned)
  }


  return next(req);
};
