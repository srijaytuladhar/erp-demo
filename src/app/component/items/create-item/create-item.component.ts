import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { ItemsService } from '../../../service/items.service';
import { ItemsDto } from '../../../model/item-dto';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-create-item',
  imports: [CommonModule,FormsModule,HttpClientModule],
  templateUrl: './create-item.component.html',
  styleUrl: './create-item.component.css',
  providers:[ItemsService]

})
export class CreateItemComponent {

  itemForm:FormGroup;
  


  

  // constructor(
  //   private router: Router
  // ) { }

  constructor(
      private fb: FormBuilder,
      private router:Router,
      private itemsServices:ItemsService
    ) 
      {
      this.itemForm = this.fb.group({
      name: ['', Validators.required],
      stocks: [0, [Validators.required, Validators.min(1)]]
    });
  }

  goBack() {
    this.router.navigate(['/home/items']);
  }

  saveItem(){
    if(this.itemForm.valid){
      const newItem:ItemsDto=this.itemForm.value;

      this.itemsServices.cereteItem(newItem).subscribe({
        next:(response)=>{
          console.log("Item save:",response);
          alert("Successfully saved...");
          this.itemForm.reset();
        },
        error:(error)=>{
          console.error('error saving iteam:',error);
          alert("fail to save");
        }
      });
    }
    else{
      alert('please fill out all feilds');
    }
   
  }
 
}
  

