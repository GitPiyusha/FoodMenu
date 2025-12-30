import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FoodService {
  apiUrl = 'http://localhost:3000/api/foods';

  constructor(private http: HttpClient) {}

  addFood(formData: FormData) {
    return this.http.post(this.apiUrl, formData);
  }
}
