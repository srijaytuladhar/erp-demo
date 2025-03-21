import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsersService } from '../../service/users.service';
import { UsersDto } from '../../model/users-dto';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [CommonModule,FormsModule,HttpClientModule,ReactiveFormsModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
  providers:[UsersService]
})
export class UserComponent {


  userForm:FormGroup

  constructor(
    private fb:FormBuilder,
    private router:Router,
    private userServices:UsersService
  ){
    this.userForm=this.fb.group({
      username:['',Validators.required],
      password:['',Validators.required],
      created_date:['',Validators.required],
      created_by:['',Validators.required],
      date_joined:['',Validators.required],
      position:['',Validators.required],
      email:['',Validators.required]
    });
  }

  goBack(){
    this.router.navigate(['/home/users']);
  }
  saveUser(){
    if(this.userForm.valid){
      const newUser:UsersDto=this.userForm.value;
      this.userServices.createUser(newUser).subscribe(
        res=>{
          console.log(res)
          alert("Successfully saved.....");
          this.userForm.reset();
        }, err=>{
          console.log(err)
          alert(err.error.message);
        }
      )
    }
    else{
      alert("please completely fill all this fields  ");
    }
  }


}
