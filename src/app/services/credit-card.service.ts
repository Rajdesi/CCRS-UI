import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreditCardDetails } from '../models/CreditCardDetails';

@Injectable({
  providedIn: 'root'
})
export class CreditCardService {
  private apiUrl = 'https://ccrs-api-cefqdhaba0gwdnfd.centralindia-01.azurewebsites.net/api/GetCardDetails';

  constructor(private http: HttpClient) {}

  getCardDetails(): Observable<any[]> {
    const headers = new HttpHeaders({
      'Authorization': 'Bearer YOUR_TOKEN_HERE'
    });

    return this.http.get<any[]>(this.apiUrl, { headers });
  }

  updateCard(card: CreditCardDetails): Observable<any> {
    return this.http.put('https://ccrs-api-cefqdhaba0gwdnfd.centralindia-01.azurewebsites.net/api/UpdateCard', card);
  }
}
