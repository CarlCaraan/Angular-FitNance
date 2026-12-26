import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { SetupRecord } from '../../models/setup/setup';

@Injectable({ providedIn: 'root' })
export class SetupService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/api`;

  // Only admins may change setup records. The API enforces this too.
  canManage(): Observable<boolean> {
    return this.http
      .get<{ isAdmin: boolean }>(`${this.apiUrl}/Auth/profile`)
      .pipe(map((response) => response.isAdmin));
  }

  list(resource: string): Observable<SetupRecord[]> {
    return this.http.get<SetupRecord[]>(`${this.apiUrl}/${resource}`);
  }

  save(resource: string, record: SetupRecord, id?: string): Observable<SetupRecord> {
    return id
      ? this.http.put<SetupRecord>(`${this.apiUrl}/${resource}/${encodeURIComponent(id)}`, record)
      : this.http.post<SetupRecord>(`${this.apiUrl}/${resource}`, record);
  }

  delete(resource: string, id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${resource}/${encodeURIComponent(id)}`);
  }
}
