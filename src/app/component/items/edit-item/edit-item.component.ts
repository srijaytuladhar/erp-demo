import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ItemsService } from '../../../service/items.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule} from '@angular/common/http';
import { ItemsDto } from '../../../model/item-dto';

@Component({
  selector: 'app-edit-item',
  imports: [CommonModule,ReactiveFormsModule,HttpClientModule],
  templateUrl: './edit-item.component.html',
  styleUrl: './edit-item.component.css',
 

})
export class EditItemComponent implements OnInit{
  editForm!:FormGroup;
  Id!:number;
  private itemService=inject(ItemsService);
  



constructor(
  private fb:FormBuilder,
  // private itemService:ItemsService,
  private route:ActivatedRoute,
  private router:Router
){}
  ngOnInit(): void {
    this.editForm=this.fb.group(
      {
        id:[null],
        name:['',Validators.required],
        stock: [0, [Validators.required,Validators.min(1)]],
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
        alert('Error fetching item details')
      }
    );
    }


  onUpdate(){
    if(this.editForm.valid){
    this.itemService.updateItem(this.editForm.value).subscribe(()=>{
      alert('item updated successfully');
      this.router.navigate(['/home/items']);
    },
    (err)=>{
      alert('update failed: '+err.error.message);
    }
  
  );
  }
  else{
    alert('Please fill in all required fields');
  }
}

}


