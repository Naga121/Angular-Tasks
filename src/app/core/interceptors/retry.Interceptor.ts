import { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from "@angular/common/http";
import { Observable } from "rxjs";
import { exponentialBackoffRetry } from "../utils/exponential-backoff.retry";

export const retryInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn): Observable<HttpEvent<any>> => {
    const retryConfig = {
        maxRetries: 3,
        initialDelayMs: 800,
        shouldRetry: (error: any) => {
            if (req.method === 'POST' || req.method === 'PUT') {
                return false;
            }
            return (error.status === 0 || error.status >= 500);
        },
        onRetry: (attempt: number, delayMs: number) => {
            console.warn(`[Retry Interceptor] Attempt ${attempt} failed. Retrying in ${delayMs}ms for URL: ${req.url}`);
        }
    };
    return next(req).pipe(
        exponentialBackoffRetry(retryConfig)
    );

}