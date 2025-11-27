import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {

  private readonly _activeRequests = signal(0);   // internal counter for active HTTP requests
  public readonly isLoading = computed(() => this._activeRequests() > 0);   // public readonly signal: true if any HTTP requests are in-flight

  constructor() { }

  /**
   * Increments the active request counter. Called when a request starts.
   */
  public startLoading() {
    this._activeRequests.update(count => count + 1);
  }

  /**
   * Decrements the active request counter. Called when a request completes (success or error).
   */
  public stopLoading() {
    this._activeRequests.update(count => {
      const next = Math.max(0, count - 1);   // Only decrement if the count is greater than 0
      return next < 0 ? 0 : next;
    });
  }

  // Force reset if something goes wrong
  resetLoading() {
    this._activeRequests.set(0);
  }

}
