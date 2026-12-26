import { Injectable, inject } from '@angular/core';
import { MoneyVisibilityService } from '../money-visibility/money-visibility.service';
import { clearTheme } from '../theme/theme-colors';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly money = inject(MoneyVisibilityService);

  // Key/name na gagamitin natin kapag sine-save
  // ang JWT token sa browser.
  private readonly tokenKey = 'fitnance_token';
  private readonly usernameKey = 'username';
  private readonly profileCompleteKey = 'isProfileComplete';

  // ==========================================
  // SAVE TOKEN
  // ==========================================
  // Tatawagin ito pagkatapos successful ang login.
  //
  // Example:
  // authService.setToken(response.token);
  //
  // Ang token ay mase-save sa browser localStorage.
  setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  // ==========================================
  // GET TOKEN
  // ==========================================
  // Kinukuha ang JWT token na naka-save sa browser.
  //
  // Kapag walang token, null ang ibabalik.
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // ==========================================
  // REMOVE TOKEN
  // ==========================================
  // Gagamitin kapag nag-logout ang user.
  removeToken(): void {
    localStorage.removeItem(this.tokenKey);
  }

  // ==========================================
  // SAVE USERNAME
  // ==========================================
  setUsername(username: string): void {
    localStorage.setItem(this.usernameKey, username);
  }

  // ==========================================
  // GET USERNAME
  // ==========================================
  getUsername(): string | null {
    return localStorage.getItem('username');
  }

  // ==========================================
  // SAVE PROFILE STATUS
  // ==========================================

  setProfileComplete(isComplete: boolean): void {
    localStorage.setItem(this.profileCompleteKey, String(isComplete));
  }

  // ==========================================
  // GET PROFILE STATUS
  // ==========================================

  isProfileComplete(): boolean {
    return localStorage.getItem(this.profileCompleteKey) === 'true';
  }

  // ==========================================
  // CHECK LOGIN STATUS
  // ==========================================
  // true  = may token
  // false = walang token
  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  // ==========================================
  // LOGOUT
  // ==========================================
  logout(): void {
    // this.removeToken();
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.usernameKey);
    localStorage.removeItem(this.profileCompleteKey);

    // Do not leave this user's theme for the next person.
    clearTheme();
    this.money.hide();
  }
}
