import { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Authentication } from '../services/authentication';

export const jwtInterceptor: HttpInterceptorFn = (
  req: HttpRequest<any>,
  next: HttpHandlerFn,
): Observable<HttpEvent<any>> => {
  const authenticationService = inject(Authentication);
  var isAuthAPI: boolean;
  if (req.url.startsWith('login') || req.url.startsWith('register')) {
    isAuthAPI = true;
  } else {
    isAuthAPI = false;
  }

  if (authenticationService.isLoggedIn() && !isAuthAPI) {
    let token = authenticationService.getToken();
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
    return next(authReq);
  }
  return next(req);
};

// @Injectable()
// export class JwtInterceptor implements HttpInterceptor {
//   private authenticationService = inject(Authentication);

//   intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
//     var isAuthAPI: boolean;
//     if (req.url.startsWith('login') || req.url.startsWith('register')) {
//       isAuthAPI = true;
//     } else {
//       isAuthAPI = false;
//     }

//     if (this.authenticationService.isLoggedIn() && !isAuthAPI) {
//       let token = this.authenticationService.getToken();
//       const authReq = req.clone({
//         setHeaders: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       return next.handle(authReq);
//     }
//     return next.handle(req);
//   }
// }
