import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class SignupComponent {

  constructor(private router: Router) {}

  user = {
    name: '',
    email: '',
    password: ''
  };

  error = '';

  register() {
    if (!this.user.name || !this.user.email || !this.user.password) {
      this.error = 'All fields are required';
      return;
    }

    // Save user (temporary demo using localStorage)
    localStorage.setItem('user', JSON.stringify(this.user));

    alert('Registration Successful');

    this.router.navigate(['/']);
  }
}