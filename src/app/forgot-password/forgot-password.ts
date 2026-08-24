import { Component, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './forgot-password.html',
  styleUrls: ['./forgot-password.css']
})
export class ForgotPasswordComponent {

  constructor(
    private router: Router,
    private userService: UserService
  ) {}

  email = '';
  successMsg = signal('');
  errorMsg = signal('');
  loading = signal(false);
  submitted = signal(false);

  resetPassword() {
    this.errorMsg.set('');
    this.successMsg.set('');

    if (!this.email) {
      this.errorMsg.set('Please enter your email address');
      return;
    }

    this.loading.set(true);

    this.userService.forgotPassword(this.email).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.submitted.set(true);
        this.successMsg.set(response.message || 'Password reset link sent. Please check your inbox.');

        setTimeout(() => {
          this.router.navigate(['/']);
        }, 5000);
      },
      error: (error) => {
        this.loading.set(false);
        this.errorMsg.set(error.error?.message || 'Something went wrong. Please try again.');
      }
    });
  }

  goBackToLogin() {
    this.router.navigate(['/']);
  }
}
