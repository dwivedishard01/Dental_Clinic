import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent {

  constructor(
    private router: Router,
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  user = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: ''
  };

  error = '';
  success = '';
  loading = false;

  private isValidPassword(password: string): boolean {
    return /^\d{6}$/.test(password);
  }

  register() {
    // Clear previous messages
    this.error = '';
    this.success = '';

    if (!this.user.name || !this.user.email || !this.user.password || !this.user.confirmPassword || !this.user.phone) {
      this.error = 'All fields are required';
      return;
    }

    if (!this.isValidPassword(this.user.password)) {
      this.error = 'Password must be exactly 6 digits';
      return;
    }

    if (this.user.password !== this.user.confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }

    this.loading = true;

    // Register user with backend
    this.userService.register(this.user).subscribe({
      next: (response) => {
        this.loading = false;
        this.success = response.message;
        this.cdr.markForCheck();

        // Save user info locally
        this.userService.saveUserLocally(response.user);

        // Show success message and redirect
        alert('Registration Successful! Welcome to Dental Care');
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.loading = false;
        this.error = error.error?.message || 'Registration failed. Please try again.';
        this.cdr.markForCheck();
        console.error('Registration error:', error);
      }
    });
  }
}