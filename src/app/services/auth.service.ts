import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://ccrs-api-cefqdhaba0gwdnfd.centralindia-01.azurewebsites.net/api/Login/login'; // replace with your API endpoint

  constructor(private http: HttpClient) {}

  login(Username: string, Password: string): Observable<any> {
    return this.http.post<any>(this.apiUrl, { Username, Password });
  }
}