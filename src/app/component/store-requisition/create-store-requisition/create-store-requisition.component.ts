import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-store-requisition',
  imports: [],
  templateUrl: './create-store-requisition.component.html',
  styleUrl: './create-store-requisition.component.css'
})
export class CreateStoreRequisitionComponent {
  constructor(private router: Router) {

  }
  
  route() {
    this.router.navigate(['/home/store-requisition']);
  }
}
