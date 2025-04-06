import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatBadgeModule} from '@angular/material/badge';

@Component({
  selector: 'app-home',
  imports: [RouterOutlet, MatBadgeModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  name: string = '';
  
  ngOnInit(): void {
    this.name = sessionStorage.getItem('name');
  }

}
