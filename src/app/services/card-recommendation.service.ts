import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CardRecommendation } from '../models/card-recommendation.model';

@Injectable({
  providedIn: 'root'
})
export class CardRecommendationService {
  private apiUrl = 'https://ccrs-api-cefqdhaba0gwdnfd.centralindia-01.azurewebsites.net/api/GetCardRecomendationData'; 
  constructor(private http: HttpClient) {}

  getRecommendation(): Observable<CardRecommendation[]> {
    return this.http.get<CardRecommendation[]>(this.apiUrl);
  }
  
}

@Injectable({
  providedIn: 'root'  // <-- ADD THIS
})


export class CardRecommendationSearch {
  private apiUrl = 'https://ccrs-api-cefqdhaba0gwdnfd.centralindia-01.azurewebsites.net/api/GetCardRecomendationSearch'; 

  constructor(private http: HttpClient) {}
  // get with pagination + search
  getRecommendation(pageNumber: number = 1, pageSize: number = 10, cardType?: string, email?: string) {
    let params: any = { pageNumber, pageSize };
    if (cardType) params.cardType = cardType;
    if (email) params.email = email;

    return this.http.get<any>(this.apiUrl, { params });
  }
}
