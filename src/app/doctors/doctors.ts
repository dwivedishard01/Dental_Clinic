import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DoctorService, Doctor } from '../services/doctor.service';

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './doctors.html',
    styleUrls: ['./doctors.css']
})
export class DoctorsComponent implements OnInit {

  doctors: Doctor[] = [];

  model = {
    name: '',
    specialization: '',
    experience: ''
  };

  error = '';
  loading = false;

  constructor(
    private doctorService: DoctorService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadDoctors();
  }

  loadDoctors() {
    this.loading = true;
    this.doctorService.getDoctors().subscribe({
      next: (data) => {
        this.doctors = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'Failed to load doctors';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  addDoctor() {
    if (!this.model.name || !this.model.specialization) {
      this.error = 'Please enter doctor name and specialization';
      return;
    }

    this.doctorService.addDoctor({ ...this.model }).subscribe({
      next: () => {
        this.model = { name: '', specialization: '', experience: '' };
        this.error = '';
        this.loadDoctors();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to add doctor';
        this.cdr.markForCheck();
      }
    });
  }

  deleteDoctor(id?: number) {
    if (!id) return;

    this.doctorService.deleteDoctor(id).subscribe({
      next: () => this.loadDoctors(),
      error: () => {
        this.error = 'Failed to delete doctor';
        this.cdr.markForCheck();
      }
    });
  }
}
