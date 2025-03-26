import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsersService } from '../../../service/users.service';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-edit-user',
  imports: [CommonModule,ReactiveFormsModule,HttpClientModule,FontAwesomeModule,FormsModule],
  templateUrl: './edit-user.component.html',
  styleUrl: './edit-user.component.css',
  providers:[UsersService]
})
export class EditUserComponent implements OnInit{

  editForm!:FormGroup
  // Userid!:number
  Id!: number;

constructor(
  private fb:FormBuilder,
  private userService:UsersService,
  private route:ActivatedRoute,
  private router:Router
){}


  ngOnInit(): void {
    this.editForm=this.fb.group(
      {
        userid:[null],
        username:['',Validators.required],
        password:['',Validators.required],
        created_date:['',Validators.required],
        created_by:['',Validators.required],
        date_joined:['',Validators.required],
        position:['',Validators.required],
        email:['',Validators.required]
      });

      this.route.paramMap.subscribe(params=>{
        const id=params.get('id');
        if(id){
          this.Id=+id;
          this.loadUserData(this.Id);
        }
      });
  }

  loadUserData(id:number){
    this.userService.getUserById(id).subscribe(
      (data)=>{
        this.editForm.patchValue(data);
      },
      (err)=>{
        alert('Error fetcing uses details')
      });
    }


    onUpdate(){
      if(this.editForm.valid){
        this.userService.updateUser(this.editForm.value).subscribe(()=>{
          alert('User update successfully')
          this.router.navigate(['/home/users']);
        },
        (err)=>{
          console.error('update failed: ',err);
          alert('update failed: '+err.error.message);
        }
        );
        }
      
      else{
        alert('Please fill in required fields')
      }
    }

}


