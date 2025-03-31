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
  providers:[GoodsReceiveNoteService]
})
export class GoodsReceiveNoteComponent implements OnInit {


  goodsList:GoodsReceiveDto[]=[];
  goodsForm:FormGroup;
  userList:UsersDto[]=[];


  constructor(
    private fb:FormBuilder,
    public goodsReceiveNoteServicecs:GoodsReceiveNoteService,
    private router:Router,
    private util: UtilService,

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

  // ngOnInit(): void {
  //   // console.log("GRN Componet loaded");
  //   this.goodsReceiveNoteServicecs.fetchGoodsNote().subscribe(
  //     res =>{
  //       console.log('Recived Data:',res);
  //       this.goodsList=res;
  //     }, err =>{
  //       console.log('Error Fetching Data:',err);
  //       this.openSnackBar('Unavle to fetch Goods ','Dismiss')
  //     }
  //   );

  // }

  ngOnInit(): void {
      this.goodsReceiveNoteServicecs.fetchGoodsNote().subscribe(
        res =>{
          this.goodsList=res;

        },
        err=>{
          this.util.toastr('Unable to fetch goods recive note',true);
        }
      );
  }
  
  loadGoods(){
    this.goodsReceiveNoteServicecs.fetchGoodsNote().subscribe(
      (data)=>{
        this.goodsList=data;
      },
      (err)=>{
        console.error('Error fetching product List: ',err);
      }
    );
  } 
}
