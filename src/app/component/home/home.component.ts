import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import {MatBadgeModule} from '@angular/material/badge';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet, MatBadgeModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  name: string = '';
  
  constructor(
    private router:Router,

  ) {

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
}
