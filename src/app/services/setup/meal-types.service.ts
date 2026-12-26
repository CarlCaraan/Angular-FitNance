import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MealType } from '../../models/setup/setup';

@Injectable({
  providedIn: 'root',
})
export class MealTypesService {
  private readonly apiUrl = `${environment.apiUrl}/api/MealTypes`;

  constructor(private http: HttpClient) {}

  getMealTypes(): Observable<MealType[]> {
    return this.http.get<MealType[]>(this.apiUrl);
  }
}
