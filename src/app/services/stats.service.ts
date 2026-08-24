import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Stats {
  totalPatients: number;
  totalDoctors: number;
  totalAppointments: number;
  totalRevenue: number;
  totalVisits: number;
}

export interface DoctorPerformance {
  name: string;
  specialty?: string;
  visits: number;
  revenue: number;
}

@Injectable({
  providedIn: 'root'
})
export class StatsService {

  private apiUrl = `${environment.apiUrl}/stats`;
  private reportsUrl = `${environment.apiUrl}/reports`;

  constructor(private http: HttpClient) {}

  getStats(): Observable<Stats> {
    return this.http.get<Stats>(this.apiUrl);
  }

  getDoctorPerformance(): Observable<DoctorPerformance[]> {
    return this.http.get<DoctorPerformance[]>(`${this.reportsUrl}/doctors`);
  }
}
