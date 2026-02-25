import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {UtilService} from '../../service/util.service';
import {DocusignService} from '../../service/docusign.service';
import {Router} from '@angular/router';
import {MatCardModule} from '@angular/material/card';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {MatIcon} from '@angular/material/icon';
import {DialogComponent} from '../utils/dialog/dialog.component';
import {MatDialog} from '@angular/material/dialog';

@Component({
  selector: 'app-docusign',
  imports: [HttpClientModule, FormsModule, CommonModule, ReactiveFormsModule, MatFormFieldModule, MatButtonModule, MatInputModule, MatSelectModule, MatCardModule,  MatIcon, MatMenu, MatMenuItem, MatMenuTrigger],
  templateUrl: './docusign.component.html',
  styleUrl: './docusign.component.css',
  providers:[ DocusignService]
})
export class DocusignComponent {


  constructor(
    private router: Router,
    private util: UtilService,
    private dialog: MatDialog,
    private docusignService: DocusignService
  ){
  }

  loginUserEmail: string = '';
  docusignList = [];

  ngOnInit(): void {
    this.fetchAll();
    this.loginUserEmail = localStorage.getItem("email") || '';
  }

  fetchAll() {
    this.docusignService.fetchAllDocusign().subscribe(
      res => {
          this.docusignList = res;
      }, err => {
        this.util.toastr('Unable to fetch docusign', true);
      }
    );
  }

  routeToCreatePage(){
    this.router.navigate(['/home/docusign/send']);
  }

  route(id: number) {
    this.router.navigate(['/home/docusign/view/' + id]);
  }

  routeToUpload() {
    this.router.navigate(['/home/docusign/upload']);
  }

  routeToView(id) {
    this.router.navigate(['/home/docusign/view/' + id]);
  }

  deleteAction(id: number) {
    const dialogRef = this.dialog.open(DialogComponent, {
      data: {
        title: 'Confirm',
        message: 'Do you want to delete this docusign?',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) {
        this.docusignService.deleteDocusign(id).subscribe(
          (res) => {
            this.util.toastr('Docusign deleted successfully', false);
            this.fetchAll();
          },
          (err) => {
            this.util.toastr('Error', true);
          }
        );
      }
    });
  }
}

