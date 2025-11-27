import { HttpErrorResponse } from "@angular/common/http";
import { catchError, Observable, OperatorFunction, throwError, timer } from "rxjs";
import { IRetryConfig } from "../models/api-response.interface";

export function exponentialBackoffRetry<T>(
    config: Partial<IRetryConfig> = {}
): OperatorFunction<T, T> {
    // Merge user-provided config with defaults
    const {
        maxRetries = 3,
        initialDelayMs = 1000,
        shouldRetry = defaultShouldRetry,
        onRetry,
    } = config;

    let attempt = 0;

    return (source: Observable<T>) =>
    (source.pipe(
        // catchError is the correct operator to handle the error notification.
        // If it returns a new Observable (like timer), it triggers a resubscription (retry).
        catchError((error: HttpErrorResponse | Error) => {
            attempt++;

            // Check if we should stop retrying
            if (attempt > maxRetries || !shouldRetry(error as HttpErrorResponse)) {
                // Final failure: Re-throw the error using throwError to terminate the stream.
                return throwError(() => error);
            }

            // Calculate the exponential delay: initialDelayMs * (2 ^ (attempt - 1))
            const delayMs = initialDelayMs * Math.pow(2, attempt - 1);

            if (onRetry) {
                onRetry(attempt, delayMs);
            }

            // Wait for the calculated delay using the 'timer' observable.
            // Returning timer(delayMs) automatically resubscribes to the source Observable
            return timer(delayMs);
        })
    ) as Observable<T>);
}

function defaultShouldRetry(error: HttpErrorResponse): boolean {
    if (error instanceof HttpErrorResponse) {
        return error.status === 0 || error.status >= 500;
    }
    return false;
}