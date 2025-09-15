import { Component, OnInit } from '@angular/core';
import { LocalTransportFareClaimDto } from '../../../../model/local-transport-fare-claim-dto';
import { LocalTransportFareClaimService } from '../../../../service/local-transport-fare-claim.service';
import { ActivatedRoute, Router } from '@angular/router';
import { UtilService } from '../../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { PdfDownloadComponent } from '../../../utils/pdf-utils/pdf-download/pdf-download.component';
import { AmountUtilService } from '../../../utils/amount-utils/amount-util.service';
import { StageProgressUtil } from '../../../common/stage-progress/stage-progress-util';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { MatButtonModule } from '@angular/material/button';
import { LogoViewComponent } from "../../../common/logo/logo-view.component";

@Component({
  selector: 'app-view-local-transport-fare-claim',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, PdfDownloadComponent, MatButtonModule, LogoViewComponent],
  templateUrl: './view-local-transport-fare-claim.component.html',
  styleUrl: './view-local-transport-fare-claim.component.css',
  providers: [LocalTransportFareClaimService, UtilService, DialogUtilService]
})
export class ViewLocalTransportFareClaimComponent implements OnInit{
  localTransportFareClaim:  LocalTransportFareClaimDto;
  amountInWords: string = '';

  constructor(
    private route: ActivatedRoute,
    private util: UtilService,
    private router: Router,
    private dialogUtilService: DialogUtilService,
    private localTransportFareClaimService: LocalTransportFareClaimService,
    private amountUtil: AmountUtilService
  ){

  }

  progressMap = StageProgressUtil.progressMap;

  ngOnInit(): void {
    this.fetchAll();
  }

  fetchAll() {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.localTransportFareClaimService.fetchById(Number(idParam)).subscribe(
      res =>{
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
    return this.isLoggedInUser() !== localTransportFareClaim.submittedById && this.isLoggedInUser() === localTransportFareClaim.assignedTeamMember && localTransportFareClaim.status === 'PENDING';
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

}
