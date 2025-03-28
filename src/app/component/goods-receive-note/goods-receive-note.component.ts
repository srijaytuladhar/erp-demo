import { Component, inject, OnInit } from '@angular/core';
import { GoodsReceiveDto } from '../../model/goodsReceive-dto';
import { GoodsReciveNoteService } from '../../service/goods-recive-note.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-goods-receive-note',
  imports: [CommonModule,HttpClientModule,ReactiveFormsModule,FontAwesomeModule,FormsModule,MatCardModule,MatProgressBarModule],
  templateUrl: './goods-receive-note.component.html',
  styleUrl: './goods-receive-note.component.css'
})
export class GoodsReceiveNoteComponent implements OnInit {


  goodsList:GoodsReceiveDto[];

  constructor(
    public goodsReciveServices:GoodsReciveNoteService,
    private router:Router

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
    console.log("GRN Componet loaded");
    this.goodsReciveServices.fetchAllGoods().subscribe(
      res =>{
        this.goodsList=res;
      }, err =>{
        this.openSnackBar('Unavle to fetch Goods ','Dismiss')
      }
    );

  }
}
