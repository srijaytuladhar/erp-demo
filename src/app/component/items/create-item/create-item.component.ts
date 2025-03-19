import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-item',
  imports: [],
  templateUrl: './create-item.component.html',
  styleUrl: './create-item.component.css'
})
export class CreateItemComponent {
  constructor(
    private router: Router
  ) { }

  goBack() {
    this.router.navigate(['/home/items']);
  }
}
