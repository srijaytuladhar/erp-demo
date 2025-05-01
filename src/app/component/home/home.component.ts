import { Component, OnInit, viewChild } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import {MatBadgeModule} from '@angular/material/badge';
import {MatButtonModule} from '@angular/material/button';
import {MatSidenavModule} from '@angular/material/sidenav';
import {provideNativeDateAdapter} from '@angular/material/core';
import {MatAccordion, MatExpansionModule} from '@angular/material/expansion';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatInputModule} from '@angular/material/input';
import {MatMenuModule} from '@angular/material/menu';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterOutlet, MatBadgeModule, MatSidenavModule, MatButtonModule, MatAccordion, MatExpansionModule, MatFormFieldModule, MatIconModule, MatMenuModule, MatInputModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  name: string = '';
  showFiller = true;
  accordion = viewChild.required(MatAccordion);
  counter = 0;
  constructor(
    private router:Router,

  ) {
    
  }

  counterInit() {
    this.counter = this.counter + 1;
  }

  ngOnInit(): void {
    this.name = sessionStorage.getItem('name');
  }

  logout() {
// href="/login"
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }

  profile() {
    this.router.navigate(['/home/profile']);
  }

  route(uri: string) {
    this.router.navigate([uri]);
  }

  isSuperAdmin(): boolean {
    return sessionStorage.getItem('role') === 'ADMIN'
  }
}
