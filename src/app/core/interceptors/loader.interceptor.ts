import { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize, mergeMap, Observable } from 'rxjs'; 
import { LoaderService } from '../services/loader.service';

export const loaderInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {

  const loaderService = inject(LoaderService);

  // Skip loader for specific requests
  if (req.headers.has('X-No-Loader')) {
    req = req.clone({ headers: req.headers.delete('X-No-Loader') });
    return next(req); // bypass loader
  }

  // Start Loading immediately before sending the request
  loaderService.startLoading();   // TURN ON LOADER

  return next(req).pipe(
    // mergeMap example if you want to do something with the event
    mergeMap((event: HttpEvent<any>) => [event]),
    finalize(() => loaderService.stopLoading())    // TURN OFF LOADER
  );

};
