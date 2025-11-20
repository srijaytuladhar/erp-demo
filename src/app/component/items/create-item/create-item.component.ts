import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ItemsService } from '../../../service/items.service';
import { ItemsDto } from '../../../model/item-dto';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { UtilService } from '../../../service/util.service';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
import { CategoryDto } from '../../../model/category-dto';
import { CategoryService } from '../../../service/category.service';

@Component({
  selector: 'app-create-item',
  imports: [CommonModule,FormsModule,HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule,MatButtonModule],
  templateUrl: './create-item.component.html',
  styleUrl: './create-item.component.css',
  providers:[ItemsService, UtilService,CategoryService]

})
export class CreateItemComponent {

  itemForm:FormGroup;
  categories:CategoryDto[]=[];

  constructor(
      private fb: FormBuilder,
      private router:Router,
      private itemsServices:ItemsService,
      private util: UtilService,
      private categoryService:CategoryService
    )
      {
      this.itemForm = this.fb.group({
      serialNo: ['', null],
      vendor: ['', Validators.required],
      research: ['', Validators.required],
      category: ['', Validators.required],
      name: ['', Validators.required],
      stock: ['', [Validators.required, Validators.min(1)]],
      unit: ['', [Validators.required]]
      });
    this.loadCategories();
  }

  loadCategories(){
    this.categoryService.fetchAllActiveCategory().subscribe({
      next:(data)=>{
        this.categories=data;
      },
      error:(err)=>{
        console.error('Error fetching categories', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/home/items']);
  }

  saveItem(){
    if(this.itemForm.valid){
      const newItem:ItemsDto=this.itemForm.value;
      this.itemsServices.createItem(newItem).subscribe(
        res=> {
          this.util.toastr(res.message, false);
          this.itemForm.reset();
          this.goBack();
        }, err=> {
          this.util.toastr(err.error.message, true);
        }
      )
    }
    else{
      this.util.toastr('Please fill out all fields', true);
    }
  }
}


