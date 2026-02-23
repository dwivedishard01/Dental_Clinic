import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../shared/header/header';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [CommonModule, FormsModule,HeaderComponent],
  templateUrl: './patients.html',
  styleUrl: './patients.css'
})
export class Patients {
  patients: any[] = [];

  model = {
    name: '',
    age: '',
    gender: '',
    contact: ''
  };

  error = '';

  addPatient() {
    if (!this.model.name || !this.model.age || !this.model.gender) {
      this.error = 'Please fill all required fields';
      return;
    }

    this.patients.push({ ...this.model });

    this.model = {
      name: '',
      age: '',
      gender: '',
      contact: ''
    };

    this.error = '';
  }

  deletePatient(index: number) {
    this.patients.splice(index, 1);
  }
}
