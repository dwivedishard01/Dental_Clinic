import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService, Patient } from '../services/patient.service';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patients.html',
    styleUrls: ['./patients.css']
})
export class Patients implements OnInit {
  patients: Patient[] = [];

  model = {
    name: '',
    age: '',
    gender: '',
    contact: ''
  };

  error = '';
  loading = false;

  constructor(
    private patientService: PatientService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadPatients();
  }

  loadPatients() {
    this.loading = true;
    this.patientService.getPatients().subscribe({
      next: (data) => {
        this.patients = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'Failed to load patients';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  addPatient() {
    if (!this.model.name || !this.model.age || !this.model.gender) {
      this.error = 'Please fill all required fields';
      return;
    }

    this.patientService.addPatient({ ...this.model }).subscribe({
      next: () => {
        this.model = { name: '', age: '', gender: '', contact: '' };
        this.error = '';
        this.loadPatients();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to add patient';
        this.cdr.markForCheck();
      }
    });
  }

  deletePatient(id?: number) {
    if (!id) return;

    this.patientService.deletePatient(id).subscribe({
      next: () => this.loadPatients(),
      error: () => {
        this.error = 'Failed to delete patient';
        this.cdr.markForCheck();
      }
    });
  }
}
