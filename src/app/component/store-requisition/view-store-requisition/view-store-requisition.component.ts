import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-store-requisition',
  imports: [],
  templateUrl: './view-store-requisition.component.html',
  styleUrl: './view-store-requisition.component.css'
})
export class ViewStoreRequisitionComponent {
  constructor(private router: Router) {

  }

  route() {
    this.router.navigate(['/home/store-requisition']);
  }
}
