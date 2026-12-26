import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { UserTheme } from '../../models/theme/user-theme';
import { applyThemeToDocument } from './theme-colors';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private apiUrl = `${environment.apiUrl}/api/UserTheme`;

  private current: UserTheme | null = null;

  constructor(private http: HttpClient) {
    // Follow the device while the app is open when the mode is "system".
    window.matchMedia?.('(prefers-color-scheme: dark)')?.addEventListener?.('change', () => {
      if (this.current?.themeMode === 'system') applyThemeToDocument(this.current);
    });
  }

  getUserTheme(username: string): Observable<UserTheme> {
    return this.http.get<UserTheme>(`${this.apiUrl}/${username}`);
  }

  updateUserTheme(username: string, theme: UserTheme): Observable<any> {
    return this.http.put(`${this.apiUrl}/${username}`, theme);
  }

  applyTheme(theme: UserTheme): void {
    this.current = theme;
    applyThemeToDocument(theme);
  }
}
