import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

// 📝 Using signals for state management (Angular v16+)
export type UserRole = 'ADMIN' | 'STANDARD_USER' | 'GUEST' | null;

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl: string = ``;

  private readonly userRoleSignal = signal<UserRole>('GUEST');
  public readonly currentUserRole = this.userRoleSignal.asReadonly();

  constructor(private router: Router) { }

  login(role: UserRole): void {
    if (role) {
      this.userRoleSignal.set(role);
      this.router.navigate(['/']);
    }
  }

  logout(): void {
    this.userRoleSignal.set('GUEST');
    this.router.navigate(['/']);
  }

  hasRequiredRole(requiredRole: UserRole): boolean {
    const currentRole = this.currentUserRole();
    if (!requiredRole) {
      return true;
    }
    return currentRole === requiredRole;
  }

}
