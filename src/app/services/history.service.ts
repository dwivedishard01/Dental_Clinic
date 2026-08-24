import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface HistoryRecord {
  id?: number;
  patient: string;
  visitedOn?: string;
  doctor?: string;
  purpose?: string;
}

@Injectable({
  providedIn: 'root'
})
export class HistoryService {

  private apiUrl = `${environment.apiUrl}/history`;

  constructor(private http: HttpClient) {}

  getHistory(): Observable<HistoryRecord[]> {
    return this.http.get<HistoryRecord[]>(this.apiUrl);
  }

  addRecord(record: HistoryRecord): Observable<any> {
    return this.http.post(this.apiUrl, record);
  }

  deleteRecord(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
