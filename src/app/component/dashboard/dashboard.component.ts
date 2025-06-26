import { Component } from '@angular/core';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatGridListModule } from '@angular/material/grid-list';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  imports: [CommonModule, MatProgressBarModule, MatCardModule, MatInputModule, MatIconModule, MatFormFieldModule, MatGridListModule, MatCard]
})
export class DashboardComponent {

 tasks = [
  { title: 'IMS (Inventory Management System)', count: 240, unit: 'task assigned to you', delta: '12', icon: 'assignment', soon: false },
  { title: 'TMS (Travel Management System)', count: 10, unit: 'task assigned to you', delta: '2', icon: 'flight', soon: false},
  { title: 'Ticketing system', count: 20, unit: 'ticket assigned to you', delta: '12', icon: 'confirmation_number', soon: false },
  { title: 'Payment Process Automation', count: null, unit: 'Coming soon....', icon: 'payments', soon: true },
  { title: 'Payroll Calculation', count: null, unit: 'Coming Soon....', icon: 'calendar_today', soon: true },
  { title: 'Digital Signature', count: null, unit: 'Coming Soon....', icon: 'draw', soon: true }
];
}
