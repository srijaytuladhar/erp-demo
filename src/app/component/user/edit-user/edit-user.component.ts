import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsersService } from '../../../service/users.service';
import { UsersDto } from '../../../model/users-dto';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { UtilService } from '../../../service/util.service';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-edit-user',
  imports: [CommonModule, FormsModule, MatNativeDateModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatIconModule, MatCheckboxModule],
  templateUrl: './edit-user.component.html',
  styleUrl: './edit-user.component.css',
  providers: [UsersService, UtilService]
})
export class EditUserComponent implements OnInit {

  editForm!: FormGroup
  Id!: number;
  roles: any[] = [
    { id: 'USER', value: 'User' },
    { id: 'ADMIN', value: 'Admin' },
    { id: 'SUPER_ADMIN', value: 'Super Admin' },
  ];

  department: any[] = [
    { id: 1, value: 'Finance' },
    { id: 2, value: 'Operations' },
    { id: 3, value: 'People and Culture' },
    { id: 4, value: 'Information System' },
    { id: 5, value: 'Research' },
    { id: 6, value: 'Line Manager' },
    { id: 7, value: 'Finance and Ops' },
  ];

  location: any[] = [];
  allUsers: UsersDto[] = [];

  constructor(
    private fb: FormBuilder,
    private userService: UsersService,
    private route: ActivatedRoute,
    private router: Router,
    private util: UtilService
  ) { }

  ngOnInit(): void {
    this.editForm = this.fb.group(
      {
        userid: [null],
        username: ['', Validators.required],
        password: ['', Validators.required],
        created_date: ['', Validators.required],
        created_by: ['', Validators.required],
        date_joined: ['', Validators.required],
        position: ['', Validators.required],
        email: ['', Validators.required],
        department: ['', Validators.required],
        role: ['', Validators.required],
        location: ['', Validators.required],
        lineManager: [''],
        isDepartmentHead: [false],
        canApproveStoreRequisition: [false],
      });

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.Id = +id;
        this.loadUserData(this.Id);
      }
    });

    this.userService.fetchDropdown().subscribe(
      res => {
        this.location = res;
      }
    )
    this.userService.fetchAllUsers('ACTIVE').subscribe(
      res => {
        this.allUsers = res;
      }
    )
  }

  loadUserData(id: number) {
    this.userService.getUserById(id).subscribe(
      (data) => {
        this.editForm.patchValue(data);
      },
      (err) => {
        alert('Error fetcing uses details')
      });
  }


  onUpdate() {
    if (this.editForm.valid) {
      this.userService.updateUser(this.editForm.value).subscribe((res: any) => {
        this.util.toastr(res.message || 'User updated successfully', false);
        this.router.navigate(['/home/user']);
      },
        (err) => {
          this.util.toastr(err.error?.message || 'Update failed', true);
        }
      );
    }

    else {
      this.util.toastr('Please fill in required fields', true);

    }

  }

  goBack() {
    this.router.navigate(['/home/user']);
  }

}


