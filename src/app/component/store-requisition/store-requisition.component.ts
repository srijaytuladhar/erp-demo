import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
@Component({
  selector: 'app-store-requisition',
  imports: [MatIconModule],
  templateUrl: './store-requisition.component.html',
  styleUrl: './store-requisition.component.css'
})
export class StoreRequisitionComponent {
  constructor(
    private router: Router,
  ) {

  }

  routeToCreate() {
    this.router.navigate(['/home/create-store-requisition']);
  }

  routeToView() {
    this.router.navigate(['/home/store-requisition/1']);
  }
}
