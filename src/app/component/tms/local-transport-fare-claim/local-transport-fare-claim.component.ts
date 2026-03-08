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
import { DialogUtilService } from '../../utils/dialog-util.service';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';

@Component({
  selector: 'app-local-transport-fare-claim',
  imports: [CommonModule, MatMenuModule, HttpClientModule, FontAwesomeModule, MatCardModule, MatButtonModule, MatIconModule, MatBadgeModule],
  templateUrl: './local-transport-fare-claim.component.html',
  styleUrl: './local-transport-fare-claim.component.css',
  providers: [LocalTransportFareClaimService, DialogUtilService]
})
export class LocalTransportFareClaimComponent implements OnInit {
  localTransportFareClaimList: LocalTransportFareClaimDto[] = [];
  allLocalTransportFareClaimList: LocalTransportFareClaimDto[] = [];
  selectedStatus: string = 'PENDING';

  faPen = faPen;
  faDelete = faTrash;

  constructor(
    private router: Router,
    private util: UtilService,
    private dialogUtilService: DialogUtilService,
    private localTransportFareClaimService: LocalTransportFareClaimService
  ) {

  }

  ngOnInit(): void {
    this.fetchAll();
  }

  fetchAll() {
    this.localTransportFareClaimService.fetchAllLocalTransportFareClaim(this.selectedStatus).subscribe(
      res => {
        this.localTransportFareClaimList = res;
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

  filterByStatus(status: string) {
    this.selectedStatus = status;
    this.fetchAll();
  }

  makeRequest() {
    this.router.navigate(['/home/local-transport-fare-claim/request']);
  }

  routeToView(id: number): void {
    this.router.navigate([`/home/local-transport-fare-claim/view/${id}`]);
  }

  approveRejectAction(localTransportFareClaim: LocalTransportFareClaimDto) {
    this.dialogUtilService.accept(localTransportFareClaim, 'LOCAL_TRANSPORT').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

  isLoggedInUser(): number {
    return Number(localStorage.getItem("userId"));
  }

  isAssigned(localTransportFareClaim: any): boolean {
    return this.isLoggedInUser() === localTransportFareClaim.assignedTeamMember && localTransportFareClaim.status === 'PENDING';
  }

  deleteAction(id: number) {
    this.dialogUtilService.openDeleteDialog(id, 'LOCAL_TRANSPORT').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

  routeToEdit(id) {
    this.router.navigate([`/home/local-transport-fare-claim/edit/${id}`]);
  }

  isAbleToEdit(localTransportFareClaim: LocalTransportFareClaimDto) {
    if ((localTransportFareClaim.stage === 'REVIEW' && localTransportFareClaim.status === 'PENDING') && localTransportFareClaim.submittedById === Number(localStorage.getItem('userId'))) {
      return true;
    } else {
      return false;
    }
  }

  rejectStatus(localTransportFareClaim: LocalTransportFareClaimDto) {
    return this.isLoggedInUser() === localTransportFareClaim.submittedById && localTransportFareClaim.status === 'REJECTED';
  }

  resendAction(id: number) {
    this.router.navigate([`/home/local-transport-fare-claim/edit`, id], {
      state: { resendMode: true }
    });
  }
}
