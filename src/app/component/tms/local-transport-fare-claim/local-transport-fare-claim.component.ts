import { Component, OnInit } from '@angular/core';
import { LocalTransportFareClaimDto } from '../../../model/local-transport-fare-claim-dto';
import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import { LocalTransportFareClaimService } from '../../../service/local-transport-fare-claim.service';
import { Router } from '@angular/router';
import { UtilService } from '../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-local-transport-fare-claim',
  imports: [CommonModule, HttpClientModule, FontAwesomeModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './local-transport-fare-claim.component.html',
  styleUrl: './local-transport-fare-claim.component.css',
  providers: [LocalTransportFareClaimService]
})
export class LocalTransportFareClaimComponent implements OnInit{
  localTransportFareClaimList: LocalTransportFareClaimDto[] = [];

  faPen = faPen;
  faDelete = faTrash;

  constructor(
    private router: Router,
    private util: UtilService,
    private localTransportFareClaimService: LocalTransportFareClaimService
  ) {

  }

  ngOnInit(): void {
    this.localTransportFareClaimService.fetchAllLocalTransportFareClaim().subscribe(
      res => { 
          this.localTransportFareClaimList = res;
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

  makeRequest() {
    this.router.navigate(['/home/local-transport-fare-claim/request']);
  }

  routeToView(id: number): void {
    this.router.navigate([`/home/local-transport-fare-claim/view/${id}`]);
  }
}
