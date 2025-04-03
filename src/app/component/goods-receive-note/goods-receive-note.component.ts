import { Component, inject, OnInit, TemplateRef } from '@angular/core';
import { GoodsReceiveDto } from '../../model/goodsReceive-dto';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule, NgIfContext } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { GoodsReceiveNoteService } from '../../service/goods-receive-note.service';
import { UtilService } from '../../service/util.service';
import { UsersDto } from '../../model/users-dto';
import { UsersService } from '../../service/users.service';

@Component({
  selector: 'app-goods-receive-note',
  imports: [CommonModule,HttpClientModule,ReactiveFormsModule,FormsModule,FontAwesomeModule,MatCardModule,MatProgressBarModule],
  templateUrl: './goods-receive-note.component.html',
  styleUrl: './goods-receive-note.component.css',
  providers:[GoodsReceiveNoteService,UsersService]
})
export class GoodsReceiveNoteComponent implements OnInit {


  goodsList:GoodsReceiveDto[]=[];
  userList:UsersDto[]=[];


  constructor(
   
    public goodsReceiveNoteServicecs:GoodsReceiveNoteService,
    private router:Router,
    private util: UtilService,
    private userServices:UsersService

  ){}

  private _snackBar = inject(MatSnackBar);

  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action, {
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['custom-snackbar']  
    });
  }

  routeToCreatePage() {
    this.router.navigate(['/home/grn-form']);
  }

  ngOnInit(): void {
      this.goodsReceiveNoteServicecs.fetchGoodsNote().subscribe(
        res =>{
          this.goodsList=res;

        },
        err=>{
          this.util.toastr('Unable to fetch goods recive note',true);
        }
      );
      this.userServices.fetchAllUsers().subscribe(
        res=>{
          this.userList=res;
        },
        err=>{
          this.util.toastr('Unable to fetch user',true);

        }
      )
  }
  getUserFullName(userId: any): string {
    const user = this.userList.find(user => user.userid === userId);
    return user ? user.fullName : 'Unknown User';
  }
  
}
