import { HttpErrorResponse } from "@angular/common/http";

export interface IRetryConfig {
  maxRetries: number;
  initialDelayMs: number;
  shouldRetry?: (error: HttpErrorResponse | Error) => boolean;
  onRetry?: (attempt: number, delayMs: number) => void;
}

export interface IApiResponse<T> {
  data: T;
  message: string;
  status: boolean;
}