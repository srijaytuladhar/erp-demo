import {Component, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ItemsService } from '../../../service/items.service';
import { ItemsDto } from '../../../model/item-dto';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { UtilService } from '../../../service/util.service';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { CategoryDto } from '../../../model/category-dto';
import { CategoryService } from '../../../service/category.service';
import {UsersService} from '../../../service/users.service';

@Component({
  selector: 'app-create-item',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './create-item.component.html',
  styleUrl: './create-item.component.css',
  providers: [ItemsService, UtilService, CategoryService, UsersService]

})
export class CreateItemComponent implements OnInit{

  itemForm: FormGroup;
  categories: CategoryDto[] = [];
  location: any[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private itemsServices: ItemsService,
    private util: UtilService,
    private categoryService: CategoryService,
    private userServices: UsersService,
  ) {
    this.itemForm = this.fb.group({
      serialNo: ['', null],
      vendor: ['', Validators.required],
      research: ['', Validators.required],
      location: ['', Validators.required],
      category: ['', Validators.required],
      name: ['', Validators.required],
      stock: ['', [Validators.required, Validators.min(1)]],
      unit: ['', [Validators.required]],
      expiryDate: ['']
    });
    this.loadCategories();
  }

  get isMedicalSupplies(): boolean {
    const selectedCategoryId = this.itemForm.get('category')?.value;
    if (!selectedCategoryId || !this.categories.length) return false;
    const cat = this.categories.find(c => c.id === selectedCategoryId);
    return cat?.categoryName?.toLowerCase() === 'medical supplies';
  }

  loadCategories() {
    this.categoryService.fetchAllActiveCategory().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (err) => {
        console.error('Error fetching categories', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/home/items']);
  }

  saveItem() {
    if (this.itemForm.valid) {
      const newItem: ItemsDto = this.itemForm.value;
      this.itemsServices.createItem(newItem).subscribe(
        res => {
          this.util.toastr(res.message, false);
          this.itemForm.reset();
          this.goBack();
        }, err => {
          this.util.toastr(err.error.message, true);
        }
      )
    }
    else {
      this.util.toastr('Please fill out all fields', true);
    }
  }

  ngOnInit(): void {
    this.userServices.fetchDropdown().subscribe(
      res => {
        this.location = res;
      }
    )
  }
}


