import { Component } from '@angular/core';
import { ProjectDto } from '../../../model/project-dto';
import { Router } from '@angular/router';
import { UtilService } from '../../../service/util.service';
import { ProjectService } from '../../../service/project.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { MatDialog } from '@angular/material/dialog';
import { DialogComponent } from '../../utils/dialog/dialog.component';

@Component({
  selector: 'app-admin-project',
  imports: [CommonModule, MatMenuModule, HttpClientModule, FontAwesomeModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './admin-project.component.html',
  styleUrl: './admin-project.component.css',
  providers: [ProjectService]
})
export class AdminProjectComponent {
    projectList: ProjectDto[] = [];
  
    constructor(
      private dialog: MatDialog,
      private router: Router,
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

    makeRequest() {
      this.router.navigate(['/home/projects/create']);
    }
  
    deleteProject(id: number) {
      const dialogRef = this.dialog.open(DialogComponent, {
        data: {
          title: 'Confirm',
          message: 'Do you want to delete this project?'
        }
      });
  
      dialogRef.afterClosed().subscribe(result => {
        if (result === true) {
        this.projectService.deleteProject(id).subscribe(
          res => {
            this.util.toastr("Project deleted successfully", false);
            this.fetchAll();
          },
          err => {
            this.util.toastr("Error", true);
          }
        );
      }
    })
  }

}
