import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { UsersService } from '../../service/users.service';
import { UsersDto } from '../../model/users-dto';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { MatIconModule } from '@angular/material/icon';
import { UtilService } from '../../service/util.service';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { DialogComponent } from '../utils/dialog/dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { debounceTime } from 'rxjs';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-user',
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    FontAwesomeModule,
    MatIconModule,
    MatMenuModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCardModule
  ],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
  providers: [UsersService],
})
export class UserComponent implements OnInit {
  userList: any[] = [];
  departmentUserCount: { [department: string]: number } = {}; // Count by department
  filteredUserList: any[] = [];
  departments: string[] = [
    'All',
    'Finance',
    'Operations',
    'People and Culture',
    'Information System',
    'Research',
    'Line Manager',
    'Finance and Ops'
  ];
  selectedDepartment: string = 'All';
  selectedStatus: string = 'ACTIVE';
  faPen = faPen;
  faDelete = faTrash;
  form: FormGroup;
  pageSize = 10;
  pageIndex = 0;

  constructor(
    private util: UtilService,
    public userService: UsersService,
    private router: Router,
    private dialog: MatDialog,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      department: ['All'],
      user: ['']
    });
  }

  returnStatus(status: string): string {
    if (status === 'danger') {
      return 'Travel';
    } else if (status === 'warning') {
      return 'Be right back';
    } else if (status === 'secondary') {
      return 'Away';
    }
    return 'Online';
  }

  routeToCreatePage() {
    this.router.navigate(['/home/users/create']);
  }

  ngOnInit(): void {
    this.fetchAll();
    this.form.get('user')?.valueChanges
      .pipe(debounceTime(200)) // optional: avoid excessive filtering
      .subscribe(searchText => {
        this.filterUsersByDepartment();
      });
  }

  fetchAll() {
    this.userService.fetchAllUsers(this.selectedStatus).subscribe(
      (res) => {
        this.userList = res;
        this.filterUsersByDepartment();
        this.countUsersByDepartment();
      },
      (err) => {}
    );
  }

  filterUsersByDepartment() {
    const dept = this.form.get('department')?.value;
    const searchText = this.form.get('user')?.value?.toLowerCase() || '';
    this.selectedDepartment = dept;

    this.filteredUserList = this.userList.filter((user) => {
      const matchesDept = this.selectedDepartment === 'All' || user.department === this.selectedDepartment;
      const matchesSearch = user.username.toLowerCase().includes(searchText);
      const matchesStatus = this.selectedStatus === 'ALL' || (this.selectedStatus === 'ACTIVE' && user.status === 2) || (this.selectedStatus === 'DEACTIVE' && user.status !== 2);

      return matchesDept && matchesSearch && matchesStatus;
    });
  }

  filterByStatus(status: string) {
    this.selectedStatus = status;
    this.pageIndex = 0;
    this.fetchAll();
  }

  countUsersByDepartment() {
    this.departmentUserCount = {};
    this.userList.forEach((user) => {
      const dept = user.department || 'Unknown';
      this.departmentUserCount[dept] =
        (this.departmentUserCount[dept] || 0) + 1;
    });
  }

  departmentKeys(): string[] {
    return Object.keys(this.departmentUserCount);
  }

  editUser(id: number) {
    console.log('Navigating to edit: ', id);
    this.router.navigate(['/home/users/edit', id]);
  }
  loadUser() {
    this.userService.fetchAllUsers('ACTIVE').subscribe(
      (data) => {
        this.userList = data;
      },
      (err) => {
        console.error('error fetching items:', err);
      }
    );
  }

  deleteUser(id: number) {
    const dialogRef = this.dialog.open(DialogComponent, {
      data: {
        title: 'Confirm',
        message: 'Do you want to deactivate this user?',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) {
        this.userService.deleteUser(id).subscribe(
          (res) => {
            this.util.toastr('User deleted successfully', false);
            this.fetchAll();
          },
          (err) => {
            this.util.toastr('Error', true);
          }
        );
      }
    });
  }

  activateUser(id: any) {
    const dialogRef = this.dialog.open(DialogComponent, {
      data: {
        title: 'Confirm',
        message: 'Do you want to active this user?',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) {
        this.userService.activeUser(id).subscribe(
          (res) => {
            this.util.toastr('User activated successfully', false);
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
