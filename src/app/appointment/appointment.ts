import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppointmentService, Appointment } from '../services/appointment.service';
import { DoctorService, Doctor } from '../services/doctor.service';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './appointment.html',
    styleUrls: ['./appointment.css']
})
export class AppointmentComponent implements OnInit {

  appointments: Appointment[] = [];
  doctors: Doctor[] = [];

  model = {
    patient: '',
    doctor: '',
    date: '',
    time: ''
  };

  error = '';
  loading = false;

  constructor(
    private appointmentService: AppointmentService,
    private doctorService: DoctorService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadAppointments();
    this.loadDoctors();
  }

  loadAppointments() {
    this.loading = true;
    this.appointmentService.getAppointments().subscribe({
      next: (data) => {
        this.appointments = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'Failed to load appointments';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  loadDoctors() {
    this.doctorService.getDoctors().subscribe({
      next: (data) => {
        this.doctors = data;
        this.cdr.markForCheck();
      },
      error: () => this.error = 'Failed to load doctors'
    });
  }

  addAppointment() {
    if (!this.model.patient || !this.model.doctor) {
      this.error = 'Please select a patient and a doctor';
      return;
    }

    this.appointmentService.addAppointment({ ...this.model }).subscribe({
      next: () => {
        this.model = { patient: '', doctor: '', date: '', time: '' };
        this.error = '';
        this.loadAppointments();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to book appointment';
        this.cdr.markForCheck();
      }
    });
  }

  deleteAppointment(id?: number) {
    if (!id) return;

    this.appointmentService.deleteAppointment(id).subscribe({
      next: () => this.loadAppointments(),
      error: () => {
        this.error = 'Failed to cancel appointment';
        this.cdr.markForCheck();
      }
    });
  }
}
