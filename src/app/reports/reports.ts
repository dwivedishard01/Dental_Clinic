import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatsService, Stats, DoctorPerformance } from '../services/stats.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.html',
  styleUrls: ['./reports.css']
})
export class ReportsComponent implements OnInit {
  stats: Stats = {
    totalPatients: 0,
    totalDoctors: 0,
    totalAppointments: 0,
    totalRevenue: 0,
    totalVisits: 0
  };

  reportSummary = [
    { title: 'New Patients', value: 0, description: 'Registered in clinic' },
    { title: 'Completed Visits', value: 0, description: 'Total visits recorded' },
    { title: 'Revenue', value: 0, description: '₹ in total' },
    { title: 'Follow-ups', value: 0, description: 'Appointments booked' }
  ];

  reports: DoctorPerformance[] = [];

  constructor(
    private statsService: StatsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadStats();
    this.loadDoctorPerformance();
  }

  loadStats() {
    this.statsService.getStats().subscribe({
      next: (stats) => {
        this.stats = stats;
        this.reportSummary = [
          { title: 'New Patients', value: stats.totalPatients, description: 'Registered in clinic' },
          { title: 'Completed Visits', value: stats.totalVisits, description: 'Total visits recorded' },
          { title: 'Revenue', value: stats.totalRevenue, description: '₹ in total' },
          { title: 'Follow-ups', value: stats.totalAppointments, description: 'Appointments booked' }
        ];
        this.cdr.markForCheck();
      },
      error: () => console.error('Failed to load stats')
    });
  }

  loadDoctorPerformance() {
    this.statsService.getDoctorPerformance().subscribe({
      next: (data) => {
        this.reports = data;
        this.cdr.markForCheck();
      },
      error: () => console.error('Failed to load doctor performance')
    });
  }

  get totalRevenue() {
    return this.stats.totalRevenue;
  }
}
