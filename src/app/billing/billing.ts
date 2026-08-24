import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BillingService, BillingRecord } from '../services/billing.service';
import { DoctorService, Doctor } from '../services/doctor.service';

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './billing.html',
  styleUrls: ['./billing.css']
})
export class BillingComponent implements OnInit {
  billingRecords: BillingRecord[] = [];
  doctors: Doctor[] = [];

  model = {
    patient: '',
    service: '',
    amount: 0,
    date: '',
    doctor: ''
  };

  error = '';
  loading = false;

  constructor(
    private billingService: BillingService,
    private doctorService: DoctorService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadBillingRecords();
    this.loadDoctors();
  }

  loadDoctors() {
    this.doctorService.getDoctors().subscribe({
      next: (data) => {
        this.doctors = data;
        this.cdr.markForCheck();
      },
      error: () => console.error('Failed to load doctors')
    });
  }

  loadBillingRecords() {
    this.loading = true;
    this.billingService.getBillingRecords().subscribe({
      next: (data) => {
        this.billingRecords = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'Failed to load billing records';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  get totalRevenue() {
    return this.billingRecords.reduce((sum, record) => sum + Number(record.amount), 0);
  }

  addBillingRecord() {
    if (!this.model.patient || !this.model.service || !this.model.amount || !this.model.date) {
      this.error = 'Please fill in all billing details.';
      return;
    }

    this.billingService.addBillingRecord({
      patient: this.model.patient,
      service: this.model.service,
      amount: Number(this.model.amount),
      date: this.model.date,
      doctor: this.model.doctor
    }).subscribe({
      next: () => {
        this.model = { patient: '', service: '', amount: 0, date: '', doctor: '' };
        this.error = '';
        this.loadBillingRecords();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to add billing record';
        this.cdr.markForCheck();
      }
    });
  }

  removeRecord(id?: number) {
    if (!id) return;

    this.billingService.deleteBillingRecord(id).subscribe({
      next: () => this.loadBillingRecords(),
      error: () => {
        this.error = 'Failed to delete billing record';
        this.cdr.markForCheck();
      }
    });
  }
}
