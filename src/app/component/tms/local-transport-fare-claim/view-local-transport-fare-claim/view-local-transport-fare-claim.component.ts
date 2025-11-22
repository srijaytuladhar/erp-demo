import { Component, OnInit } from '@angular/core';
import { LocalTransportFareClaimDto } from '../../../../model/local-transport-fare-claim-dto';
import { LocalTransportFareClaimService } from '../../../../service/local-transport-fare-claim.service';
import { ActivatedRoute, Router } from '@angular/router';
import { UtilService } from '../../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { PdfDownloadComponent } from '../../../utils/pdf-utils/pdf-download/pdf-download.component';
import { AmountUtilService } from '../../../utils/amount-utils/amount-util.service';
import { StageProgressUtil } from '../../../common/stage-progress/stage-progress-util';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { MatButtonModule } from '@angular/material/button';
import { LogoViewComponent } from "../../../common/logo/logo-view.component";
import { FeatureConstant } from '../../../../config/feature-constant';
import { AssignMemberComponent } from "../../../common/assign-member/assign-member.component";

@Component({
  selector: 'app-view-local-transport-fare-claim',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, PdfDownloadComponent, MatButtonModule, LogoViewComponent, AssignMemberComponent],
  templateUrl: './view-local-transport-fare-claim.component.html',
  styleUrl: './view-local-transport-fare-claim.component.css',
  providers: [LocalTransportFareClaimService, UtilService, DialogUtilService]
})
export class ViewLocalTransportFareClaimComponent implements OnInit{
  localTransportFareClaim:  LocalTransportFareClaimDto;
  amountInWords: string = '';
  assigneeForm: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private util: UtilService,
    private router: Router,
    private dialogUtilService: DialogUtilService,
    private localTransportFareClaimService: LocalTransportFareClaimService,
    private amountUtil: AmountUtilService,
    private fb: FormBuilder

  ){

 this.assigneeForm = this.fb.group({
      assignedTo: [''],
    });
  }

  progressMap = StageProgressUtil.progressMap;

  ngOnInit(): void {
    this.fetchAll();
  }

 isSame(): boolean {
      return this.assigneeForm.get('assignedTo').value === this.localTransportFareClaim.assignedTeamMember;
    }
    change() {
      this.util.updateAssignee(
        this.route.snapshot.paramMap.get('id'),
        this.assigneeForm.get('assignedTo').value,
        FeatureConstant.LOCAL_TRANSPORT
      ).subscribe(
        res => {
            this.util.toastr(res.message, false);
            this.fetchAll();
        }, err => {
            this.util.toastr(err.error.message, true);
        }
      )
    }
  fetchAll() {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.localTransportFareClaimService.fetchById(Number(idParam)).subscribe(
      res =>{
        this.assigneeForm.get('assignedTo')?.setValue(res.assignedTeamMember);
        this.localTransportFareClaim=res;
        this.localTransportFareClaim.totalAmountInWords = this.amountUtil.amountInWords(Number(this.perTransportGrandTotal), false);
        this.progressMap = StageProgressUtil.progessUpdate(res.stage, res.status, this.progressMap);
      },err =>{
          this.util.toastr(err.error.message, true);
      }
    );
  }

  goBack() {
    this.router.navigate(['/home/local-transport-fare-claim']);
  }

  showStageDiv(index): boolean {
    return StageProgressUtil.showStageDiv(index, this.progressMap);
  }

  isRejected(index):boolean {
    return this.progressMap[index].rejected;
  }

  isLoggedInUser(): number {
      return Number(localStorage.getItem("userId"));
  }

  isAssignedUser(localTransportFareClaim: LocalTransportFareClaimDto): boolean {
    return this.isLoggedInUser() === localTransportFareClaim.submittedById && this.isLoggedInUser() === localTransportFareClaim.assignedTeamMember && localTransportFareClaim.status === 'PENDING';
  }

  get perTransportGrandTotal(): number {
    return this.localTransportFareClaim.perTransfers
      .reduce((sum, perTrans) => sum + Number(perTrans.amount || 0), 0);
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

  personalVehicleGrandTotal(): number {
    if (!this.localTransportFareClaim.personalVehicleTrips) return 0;
    return this.localTransportFareClaim.personalVehicleTrips.reduce((total, trip) => {
      if (trip.wheelers === '2') return total + (trip.totalAmountForTravelTwo || 0);
      else return total + (trip.totalAmountForTravelFour || 0);
    }, 0);
  }
}
