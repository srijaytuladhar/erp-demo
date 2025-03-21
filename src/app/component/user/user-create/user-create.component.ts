import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UsersDto } from '../../../model/users-dto';
import { UsersService } from '../../../service/users.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-user-create',
  imports: [HttpClientModule],
  templateUrl: './user-create.component.html',
  styleUrl: './user-create.component.css',
  providers: [UsersService, ]
})
export class UserCreateComponent {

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
