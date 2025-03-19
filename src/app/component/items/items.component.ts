import { Component, OnInit } from '@angular/core';
import { ItemsService } from '../../service/items.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ItemsDto } from '../../model/item-dto';
import { Router } from '@angular/router';

@Component({
  selector: 'app-items',
  imports: [CommonModule, HttpClientModule],
  templateUrl: './items.component.html',
  styleUrl: './items.component.css',
  providers: [ItemsService]
})
export class ItemsComponent implements OnInit{

  itemList: ItemsDto[] = [];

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

  
}
