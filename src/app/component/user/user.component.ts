import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsersService } from '../../service/users.service';
import { UsersDto } from '../../model/users-dto';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { ItemsService } from '../../service/items.service';

@Component({
  selector: 'app-user',
  imports: [CommonModule,FormsModule,HttpClientModule,ReactiveFormsModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
  providers:[UsersService]
})
export class UserComponent {

 constructor(
    private router: Router
  ) { }


  routeToCreatePage() {
    this.router.navigate(['/home/user/create']);
  }




}
