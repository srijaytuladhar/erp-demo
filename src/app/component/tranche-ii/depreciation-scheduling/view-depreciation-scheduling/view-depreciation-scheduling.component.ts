import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserProfileService } from '../../../../service/user-profile.service';
import { UtilService } from '../../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { LogoViewComponent } from '../../../common/logo/logo-view.component';
import { PdfDownloadComponent } from '../../../utils/pdf-utils/pdf-download/pdf-download.component';

@Component({
  selector: 'app-view-depreciation-scheduling',
  imports: [
    LogoViewComponent,
    PdfDownloadComponent,
    CommonModule,
    HttpClientModule,
  ],
  providers: [UtilService, UserProfileService],
  templateUrl: './view-depreciation-scheduling.component.html',
  styleUrl: './view-depreciation-scheduling.component.css',
})
export class ViewDepreciationSchedulingComponent {
  travelExpense: any;

  constructor(
    private route: ActivatedRoute,
    private util: UtilService,
    private router: Router,
    private service: UserProfileService
  ) {}

  ngOnInit(): void {
    this.fetchAll();
  }

  fetchAll() {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.service.fetchDepreciationSchedulingById(Number(idParam)).subscribe(
      (res) => {
        this.travelExpense = res;
      },
      (err) => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

  goBack() {
    this.router.navigate(['/home/depreciation-scheduling']);
  }
}
