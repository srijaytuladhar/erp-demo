import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ItemsService } from '../../../service/items.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule} from '@angular/common/http';
import { ItemsDto } from '../../../model/item-dto';
import { UtilService } from '../../../service/util.service';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';

@Component({
  selector: 'app-edit-item',
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule, MatFormField, MatInput, MatLabel],
  templateUrl: './edit-item.component.html',
  styleUrl: './edit-item.component.css',
  providers: [ItemsService]

})
export class EditItemComponent implements OnInit{
  editForm!:FormGroup;
  Id!:number;

constructor(
  private fb:FormBuilder,
  private itemService:ItemsService,
  private route:ActivatedRoute,
  private router:Router,
  private util: UtilService
){}
  ngOnInit(): void {
    this.editForm=this.fb.group(
      {
        id:[null],
        vendor: ['', Validators.required],
        research: ['', Validators.required],
        name:['',Validators.required],
        stock: [0, [Validators.required,Validators.min(1)]],
        unit: ['', [Validators.required]],
    });

    this.route.paramMap.subscribe(params =>{
      const id=params.get('id');
      if(id){
        this.Id =+id;
        this.loadItemData(this.Id);
      }
    });
  }

  loadItemData(id:number){
    this.itemService.getItemById(id).subscribe(
      (data) =>{
        this.editForm.patchValue(data);
      },(err)=>{
        this.util.toastr('Error fetching item details', true);
      }
    );
    }


  onUpdate(){
    if(this.editForm.valid){
    this.itemService.updateItem(this.editForm.value).subscribe(()=>{
      this.util.toastr('Item updated successfully', false);
      this.router.navigate(['/home/items']);
    },
    (err)=>{
      this.util.toastr('Unable to update item', true);
    }

  );
  }
  else{
    this.util.toastr('Please fill in all required fields', true);
  }
}

  goBack(){
    this.router.navigate(['/home/items']);
  }
}


