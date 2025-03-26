import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsersService } from '../../service/users.service';
import { UsersDto } from '../../model/users-dto';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';


@Component({
  selector: 'app-user',
  imports: [CommonModule,FormsModule,HttpClientModule,ReactiveFormsModule,FontAwesomeModule],
  templateUrl:'./user.component.html',
  styleUrl: './user.component.css',
  providers:[UsersService]
})
export class UserComponent implements OnInit {
  
    userList: any[] = [];
    faPen = faPen;
    faDelete = faTrash;

 constructor(
    public userService:UsersService,
    private router: Router
  ) { }


  routeToCreatePage() {
    this.router.navigate(['/home/users/create']);
  }

  ngOnInit(): void {
    this.userService.fetchAllUsers().subscribe(
      res => { 
          this.userList = res;
      }, err => {

      }
    );
  }

  editUser(id:number){
    console.log('Navigating to edit: ',id);
    this.router.navigate(['/home/users/edit',id]);
    
  }
  loadUser(){
      this.userService.fetchAllUsers().subscribe(
        (data)=>{
          this.userList=data;
        },
        (err)=>{
          console.error('error fetching items:',err);
        }
      );
  }
}
