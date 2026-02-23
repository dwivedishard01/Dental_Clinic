import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
import { DashboardComponent } from './dashboard/dashboard';
import{ AppointmentComponent} from './appointment/appointment';
import { DoctorsComponent } from './doctors/doctors';
import {Patients} from './patients/patients';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path:'appoinment',component:AppointmentComponent},
  { path: 'doctors', component: DoctorsComponent },
  {path:'patients', component:Patients}
];
