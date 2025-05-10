import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { CategoryService } from '../../../../service/category.service';
import { UtilService } from '../../../../service/util.service';
import { Router } from '@angular/router';
import { CategoryDto } from '../../../../model/category-dto';

@Component({
  selector: 'app-create-category',
  imports: [CommonModule,FormsModule,HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './create-category.component.html',
  styleUrl: './create-category.component.css',
  providers:[CategoryService,UtilService]
})
export class CreateCategoryComponent implements OnInit{
  categoryForm:FormGroup;
  constructor(
     private fb: FormBuilder, 
    private util: UtilService, 
    private router: Router,
    private categoryService:CategoryService
  ){}
  ngOnInit(): void {
    this.categoryForm = this.fb.group({
      categoryName:['', Validators.required]
    })
  }

  saveCategory():void{
    if(this.categoryForm.valid){
      const newItem:CategoryDto=this.categoryForm.value;
      this.categoryService.createCategory(newItem).subscribe(
        res =>{
          this.util.toastr(res.message,false);
          this.categoryForm.reset();
          this.goBack();
        }, err =>{
          this.util.toastr(err.error.message,true);
        }
      )
    } else{
      this.util.toastr('Please fill out all fields', true);
    }
  }

  goBack(){
    this.router.navigate(['/home/categories'])
  }

}
