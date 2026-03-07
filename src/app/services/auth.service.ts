import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private authenticated = false;

  isAuthenticated(): boolean {
    return this.authenticated;
  }

  toggleAuth(): void {
    this.authenticated = !this.authenticated;
  }
}
