import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface BillingRecord {
  id?: number;
  patient: string;
  service: string;
  amount: number;
  date?: string;
  doctor?: string;
}

@Injectable({
  providedIn: 'root'
})
export class BillingService {

  private apiUrl = `${environment.apiUrl}/billing`;

  constructor(private http: HttpClient) {}

  getBillingRecords(): Observable<BillingRecord[]> {
    return this.http.get<BillingRecord[]>(this.apiUrl);
  }

  addBillingRecord(record: BillingRecord): Observable<any> {
    return this.http.post(this.apiUrl, record);
  }

  deleteBillingRecord(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
