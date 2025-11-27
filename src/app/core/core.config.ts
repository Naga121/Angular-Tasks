import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { EnvironmentProviders } from "@angular/core";
import { loaderInterceptor } from "./interceptors/loader.interceptor";
import { retryInterceptor } from "./interceptors/retry.Interceptor";
import { authInterceptor } from "./interceptors/auth.interceptor";

export function provideCore(): EnvironmentProviders[] {
  return [
    provideHttpClient(
      withInterceptors([loaderInterceptor, retryInterceptor, authInterceptor])
    )

  ];

}
