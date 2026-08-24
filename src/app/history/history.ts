import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HistoryService, HistoryRecord } from '../services/history.service';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './history.html',
  styleUrls: ['./history.css']
})
export class HistoryComponent implements OnInit {
  historyRecords: HistoryRecord[] = [];

  model = {
    patient: '',
    visitedOn: '',
    doctor: '',
    purpose: ''
  };

  error = '';
  loading = false;

  constructor(
    private historyService: HistoryService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadHistory();
  }

  loadHistory() {
    this.loading = true;
    this.historyService.getHistory().subscribe({
      next: (data) => {
        this.historyRecords = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'Failed to load visit history';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  addRecord() {
    if (!this.model.patient || !this.model.visitedOn || !this.model.doctor || !this.model.purpose) {
      this.error = 'Please fill in all fields to save the visit record.';
      return;
    }

    this.historyService.addRecord({ ...this.model }).subscribe({
      next: () => {
        this.model = { patient: '', visitedOn: '', doctor: '', purpose: '' };
        this.error = '';
        this.loadHistory();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to save visit record';
        this.cdr.markForCheck();
      }
    });
  }

  removeRecord(id?: number) {
    if (!id) return;

    this.historyService.deleteRecord(id).subscribe({
      next: () => this.loadHistory(),
      error: () => {
        this.error = 'Failed to delete visit record';
        this.cdr.markForCheck();
      }
    });
  }
}
