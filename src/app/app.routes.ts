import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
import { ForgotPasswordComponent } from './forgot-password/forgot-password';
import { ResetPasswordComponent } from './reset-password/reset-password';
import { LayoutComponent } from './layout/layout';

import { DashboardComponent } from './dashboard/dashboard';
import { AppointmentComponent } from './appointment/appointment';
import { Patients } from './patients/patients';
import { DoctorsComponent } from './doctors/doctors';
import { BillingComponent } from './billing/billing';
import { HistoryComponent } from './history/history';
import { ReportsComponent } from './reports/reports';

export const routes: Routes = [

  /* No sidebar pages */
  { path: '', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'reset-password', component: ResetPasswordComponent },

  /* Sidebar layout pages */
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'appointment', component: AppointmentComponent },
      { path: 'patients', component: Patients },
      { path: 'doctors', component: DoctorsComponent },
      { path: 'billing', component: BillingComponent },
      { path: 'history', component: HistoryComponent },
      { path: 'reports', component: ReportsComponent }
    ]
  }
];