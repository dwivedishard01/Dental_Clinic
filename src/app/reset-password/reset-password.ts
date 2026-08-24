import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './reset-password.html',
  styleUrls: ['./reset-password.css']
})
export class ResetPasswordComponent implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService
  ) {}

  token = '';
  password = '';
  confirmPassword = '';

  errorMsg = signal('');
  successMsg = signal('');
  loading = signal(false);
  done = signal(false);
  invalidLink = signal(false);

  ngOnInit() {
    this.token = this.route.snapshot.queryParamMap.get('token') || '';
    if (!this.token) {
      this.invalidLink.set(true);
    }
  }

  resetPassword() {
    this.errorMsg.set('');
    this.successMsg.set('');

    if (!this.password || !this.confirmPassword) {
      this.errorMsg.set('Please fill in both password fields');
      return;
    }

    if (!/^\d{6}$/.test(this.password)) {
      this.errorMsg.set('Password must be exactly 6 digits');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMsg.set('Passwords do not match');
      return;
    }

    this.loading.set(true);

    this.userService.resetPassword(this.token, this.password, this.confirmPassword).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.done.set(true);
        this.successMsg.set(response.message || 'Password updated successfully.');

        setTimeout(() => {
          this.router.navigate(['/']);
        }, 4000);
      },
      error: (error) => {
        this.loading.set(false);
        this.errorMsg.set(error.error?.message || 'Failed to reset password. Please try again.');
      }
    });
  }
}
