import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StatsService, Stats } from '../services/stats.service';
import { DoctorService, Doctor } from '../services/doctor.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  stats: Stats = {
    totalPatients: 0,
    totalDoctors: 0,
    totalAppointments: 0,
    totalRevenue: 0,
    totalVisits: 0
  };

  display = {
    totalPatients: 0,
    totalDoctors: 0,
    totalAppointments: 0,
    totalRevenue: 0
  };

  doctors: Doctor[] = [];
  userName = 'Admin';

  constructor(
    private statsService: StatsService,
    private doctorService: DoctorService,
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const user = this.userService.getUserLocally();
    if (user?.name) {
      this.userName = user.name;
      this.cdr.markForCheck();
    }

    this.statsService.getStats().subscribe({
      next: (stats) => {
        this.stats = stats;
        this.cdr.markForCheck();
        this.animateValues();
      },
      error: () => console.error('Failed to load stats')
    });

    this.doctorService.getDoctors().subscribe({
      next: (doctors) => {
        this.doctors = doctors;
        this.cdr.markForCheck();
      },
      error: () => console.error('Failed to load doctors')
    });
  }

  private animateValues() {
    const duration = 900;
    const start = performance.now();
    const targets = {
      totalPatients: this.stats.totalPatients,
      totalDoctors: this.stats.totalDoctors,
      totalAppointments: this.stats.totalAppointments,
      totalRevenue: this.stats.totalRevenue
    };

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.display = {
        totalPatients: Math.round(targets.totalPatients * eased),
        totalDoctors: Math.round(targets.totalDoctors * eased),
        totalAppointments: Math.round(targets.totalAppointments * eased),
        totalRevenue: Math.round(targets.totalRevenue * eased)
      };
      this.cdr.markForCheck();
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };
    requestAnimationFrame(tick);
  }
}
