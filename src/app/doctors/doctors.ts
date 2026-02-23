import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../shared/header/header';

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [CommonModule, FormsModule,HeaderComponent],
  templateUrl: './doctors.html',
  styleUrl: './doctors.css'
})
export class DoctorsComponent {

  doctors: any[] = [];

  model = {
    name: '',
    specialization: '',
    experience: ''
  };

  addDoctor() {
    if (!this.model.name || !this.model.specialization) {
      return;
    }

    this.doctors.push({ ...this.model });

    this.model = {
      name: '',
      specialization: '',
      experience: ''
    };
  }

  deleteDoctor(index: number) {
    this.doctors.splice(index, 1);
  }
}
