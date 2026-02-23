import { Component, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule,RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  constructor(private router: Router) {}

  errorMsg = signal('');

  credentials = {
    email: '',
    password: ''
  };

  login() {

    const storedUser = localStorage.getItem('user');

    if (!storedUser) {
      this.errorMsg.set('No user found. Please sign up.');
      return;
    }

    const user = JSON.parse(storedUser);

    if (
      this.credentials.email === user.email &&
      this.credentials.password === user.password
    ) {
      this.errorMsg.set('');
      this.router.navigate(['/dashboard']);
    } else {
      this.errorMsg.set('Invalid email or password');
    }
  }
}