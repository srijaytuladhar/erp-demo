import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UtilService } from '../../../../service/util.service';
import { ProjectDto } from '../../../../model/project-dto';
import { ProjectService } from '../../../../service/project.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-create-project',
  imports: [CommonModule,FormsModule,HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './create-project.component.html',
  styleUrl: './create-project.component.css',
  providers:[ProjectService, UtilService]
})
export class CreateProjectComponent implements OnInit{
projectForm: FormGroup;
  
  constructor(
    private fb: FormBuilder, 
    private util: UtilService, 
    private router: Router, 
    private projectService: ProjectService
  ) {}

  ngOnInit(): void {
    this.projectForm = this.fb.group({
      projectName: ['', Validators.required],
      projectCode: ['', Validators.required]
    });
  }

  saveProject(): void {
    if(this.projectForm.valid){
      const newItem:ProjectDto = this.projectForm.value;
      this.projectService.createProject(newItem).subscribe(
        res=> {
          this.util.toastr(res.message, false);
          this.projectForm.reset();
          this.goBack();
        }, err=> {
          this.util.toastr(err.error.message, true);
        }
      )
    }else{
      this.util.toastr('Please fill out all fields', true);
    }
  }

  goBack() {
    this.router.navigate(['/home/projects']);
  }
  
}
