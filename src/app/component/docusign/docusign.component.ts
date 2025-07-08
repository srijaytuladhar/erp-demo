import { ChangeDetectorRef, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import * as pdfjsLib from 'pdfjs-dist';
import {  GlobalWorkerOptions } from "pdfjs-dist";
import { PDFDocument } from 'pdf-lib';
import * as fabric from 'fabric';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { UtilService } from '../../service/util.service';
import { DocusignService } from '../../service/docusign.service';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-docusign',
  imports: [HttpClientModule, FormsModule, CommonModule, ReactiveFormsModule, MatFormFieldModule, MatButtonModule, MatInputModule, MatSelectModule, MatCardModule],
  templateUrl: './docusign.component.html',
  styleUrl: './docusign.component.css',
  providers:[ DocusignService]
})
export class DocusignComponent {

  constructor(
    private router: Router,
    private util: UtilService,
    private docusignService: DocusignService
  ){
  }

  docusignList = [];

  ngOnInit(): void {
    this.fetchAll();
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
}

