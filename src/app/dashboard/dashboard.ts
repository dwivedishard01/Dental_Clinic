import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../shared/header/header';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule,HeaderComponent ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
}
