import { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize, Observable, tap } from 'rxjs';
import { LoaderService } from '../services/loader.service';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {
  const loaderService = inject(LoaderService);
  loaderService.startLoading();

  return next(req).pipe(
    tap({
      next: (event) => event,
      error: (err) => err
    }),
    finalize(()=>{
      loaderService.stopLoading();
    })
  );
};
