import { Component, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  constructor(
    private router: Router,
    private userService: UserService
  ) {}

  errorMsg = signal('');
  loading = signal(false);

  credentials = {
    email: '',
    password: ''
  };

  private isValidPassword(password: string): boolean {
    return /^\d{6}$/.test(password);
  }

  login() {
    this.errorMsg.set('');
    
    if (!this.credentials.email || !this.credentials.password) {
      this.errorMsg.set('Email and password are required');
      return;
    }

    if (!this.isValidPassword(this.credentials.password)) {
      this.errorMsg.set('Password must be exactly 6 digits');
      return;
    }

    this.loading.set(true);

    this.userService.login(this.credentials.email, this.credentials.password).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.userService.saveUserLocally(response.user);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.loading.set(false);
        this.errorMsg.set(error.error?.message || 'Invalid email or password');
      }
    });
  }
}