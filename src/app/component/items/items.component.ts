import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ItemsService } from '../../service/items.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ItemsDto } from '../../model/item-dto';
import { Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCoffee, faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatSnackBar} from '@angular/material/snack-bar';
import {MatCardModule} from '@angular/material/card';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {MatButtonModule} from '@angular/material/button';
import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { DialogComponent } from '../utils/dialog/dialog.component';

@Component({
  selector: 'app-items',
  imports: [CommonModule, HttpClientModule, FontAwesomeModule,ReactiveFormsModule,FormsModule, MatCardModule, MatProgressBarModule, MatButtonModule],
  templateUrl: './items.component.html',
  styleUrl: './items.component.css',
  providers: [ItemsService]
})
export class ItemsComponent implements OnInit{

  itemList:any[]=[];

  faPen = faPen;
  faDelete = faTrash;
  // itemList: ItemsDto[] = [];

  constructor(public itemService:ItemsService,
    private router: Router
  ) { }

  private _snackBar = inject(MatSnackBar);
  readonly dialog = inject(MatDialog);

  openDialog(enterAnimationDuration: string, exitAnimationDuration: string): void {
    this.dialog.open(DialogComponent, {
      width: '250px',
      enterAnimationDuration,
      exitAnimationDuration,
    });
  }
  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action, {
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['custom-snackbar']  
    });
  }
  ngOnInit(): void {
    this.itemService.fetchAllItems().subscribe(
      res => { 
          this.itemList = res;
      }, err => {
        this.openSnackBar('Unable to fetch Items', 'Dismiss');
      }
    );
  }

  routeToCreatePage() {
    this.router.navigate(['/home/items/create']);
  }

  // for edit the data
  editItem(id:number){

    console.log('Navigating to edit: ',id);
    this.router.navigate(['/home/items/edit',id]);
  }
  loadItems(){
    this.itemService.fetchAllItems().subscribe(
      (data)=>{
        this.itemList=data;
      },
      (err)=>{
        console.error('error fetching items:',err);
      }
    );
  }
  
}
