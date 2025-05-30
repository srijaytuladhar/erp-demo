import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UsersDto } from '../../../model/users-dto';
import { UsersService } from '../../../service/users.service';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatNativeDateModule } from '@angular/material/core';
import { UtilService } from '../../../service/util.service';

@Component({
  selector: 'app-user-create',
  imports: [CommonModule, FormsModule,  MatNativeDateModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatIconModule],
  templateUrl: './user-create.component.html',
  styleUrl: './user-create.component.css',
  providers: [UsersService,  UtilService, UsersService]
})
export class UserCreateComponent implements OnInit {

  userForm:FormGroup
  userRole:UsersDto[]=[];
  roles:any[]=[
    { id: 'SUPER_ADMIN', value: 'Super Admin'},
    { id: 'ADMIN', value: 'Admin'},
    { id: 'USER', value: 'User'},
  ];
  department:any[]=[
    { id: 1, value: 'Finance'},
    { id: 2, value: 'Operations'},
    { id: 3, value: 'People and Culture'},
    { id: 4, value: 'Information System'},
    { id: 5, value: 'Research'},
  ];

  constructor(
    private fb:FormBuilder,
    private router:Router,
    private userServices:UsersService,
    private util: UtilService,

  ){
    this.userForm=this.fb.group({
      username:['',Validators.required],
      password:['',Validators.required],
      date_joined:['',Validators.required],
      position:['',Validators.required],
      email:['',Validators.required],
      fullName:['',Validators.required],     
      department:['',Validators.required],     
      role:['',Validators.required],     
    });
  
  }
  ngOnInit(): void {
  //   this.userServices.getRoles().subscribe({
  //   next: (data) => this.roles = data,
  //   error: () => this.util.toastr('Failed to load roles', true)
  // });
  }

  goBack(){
    this.router.navigate(['/home/user']);
  }
  
  saveUser(){
    if(this.userForm.valid){
      const newUser:UsersDto=this.userForm.value;
      this.userServices.createUser(newUser).subscribe(
        res=>{
          this.userForm.reset();
          this.util.toastr(res as string, false);

        }, err=>{
          this.util.toastr(err.error.message,true);
        }
      )
    }
    else{
      alert("please completely fill all this fields  ");
    }
  }
}
function ngOnInit() {
  throw new Error('Function not implemented.');
}

