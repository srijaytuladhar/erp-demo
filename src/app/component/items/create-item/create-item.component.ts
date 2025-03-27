import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ItemsService } from '../../../service/items.service';
import { ItemsDto } from '../../../model/item-dto';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { UtilService } from '../../../service/util.service';

@Component({
  selector: 'app-create-item',
  imports: [CommonModule,FormsModule,HttpClientModule, ReactiveFormsModule],
  templateUrl: './create-item.component.html',
  styleUrl: './create-item.component.css',
  providers:[ItemsService, UtilService]

})
export class CreateItemComponent {

  itemForm:FormGroup;


  constructor(
      private fb: FormBuilder,
      private router:Router,
      private itemsServices:ItemsService,
      private util: UtilService
    )
      {
      this.itemForm = this.fb.group({
      name: ['', Validators.required],
      stock: [0, [Validators.required, Validators.min(1)]]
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


