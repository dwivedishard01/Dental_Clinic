import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../shared/header/header';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule,FormsModule,HeaderComponent],
  templateUrl: './appointment.html',
  styleUrl: './appointment.css'
})
export class AppointmentComponent {

  appointments: any[] = [];

  model = {
    patient: '',
    doctor: '',
    date: '',
    time: ''
  };

  addAppointment() {
    if (!this.model.patient || !this.model.doctor) return;

    this.appointments.push({ ...this.model });

    this.model = {
      patient: '',
      doctor: '',
      date: '',
      time: ''
    };
  }
}
