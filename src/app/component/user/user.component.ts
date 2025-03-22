import { Component } from '@angular/core';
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
export class UserComponent {
  
    userList: UsersDto[] = [];
    faPen = faPen;
    faDelete = faTrash;

 constructor(
    private router: Router,
    public userService:UsersService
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
}
