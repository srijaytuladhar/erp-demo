import { Component, Input, OnInit } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ProjectDto } from '../../../model/project-dto';
import { ProjectService } from '../../../service/project.service';
import { UtilService } from '../../../service/util.service';
import { MatOptionModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';
import { ControlContainer, FormGroupDirective, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-projects',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatOptionModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
  providers: [ProjectService],
  viewProviders: [{ provide: ControlContainer, useExisting: FormGroupDirective }]
})
export class ProjectsComponent implements OnInit {
  @Input() controlName: string;
  teamMembers: any[] = [];
  @Input() label: string = 'Select Project';
  @Input() multiple: boolean = false;
  projectList: ProjectDto[] = [];
  
  constructor(
    private util: UtilService,
    private projectService: ProjectService
  ) {
  }

  ngOnInit(): void {
    this.fetchAll();
  }

  fetchAll() {
    this.projectService.fetchAllActiveProject().subscribe(
      res => { 
          this.projectList = res;
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

}
