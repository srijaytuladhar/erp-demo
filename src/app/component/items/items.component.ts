import { Component, OnInit } from '@angular/core';
import { ItemsService } from '../../service/items.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ItemsDto } from '../../model/item-dto';
import { Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCoffee, faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-items',
  imports: [CommonModule, HttpClientModule, FontAwesomeModule,ReactiveFormsModule,FormsModule],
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


  ngOnInit(): void {
    this.itemService.fetchAllItems().subscribe(
      res => { 
          this.itemList = res;
      }, err => {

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
