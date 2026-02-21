import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FuturamaService {
  private http = inject(HttpClient);

  getPersonajes() {
    return this.http.get('https://futuramaapi.com/api/characters');
  }
}
