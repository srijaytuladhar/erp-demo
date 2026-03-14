import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ItemsService } from '../../../service/items.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { UtilService } from '../../../service/util.service';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CategoryService } from '../../../service/category.service';
import { CategoryDto } from '../../../model/category-dto';
import {UsersService} from '../../../service/users.service';

@Component({
  selector: 'app-edit-item',
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule, MatFormField, MatInput, MatLabel,
    MatSelectModule, MatButtonModule, MatFormFieldModule],
  templateUrl: './edit-item.component.html',
  styleUrl: './edit-item.component.css',
  providers: [ItemsService, CategoryService, UsersService]
})
export class EditItemComponent implements OnInit {
  editForm!: FormGroup;
  Id!: number;
  categories: CategoryDto[] = [];

  location: any[] = [];
  constructor(
    private fb: FormBuilder,
    private itemService: ItemsService,
    private route: ActivatedRoute,
    private router: Router,
    private util: UtilService,
    private categoryService: CategoryService,
    private userService: UsersService
  ) { }

  ngOnInit(): void {
    this.editForm = this.fb.group({
      id: [null],
      serialNo: [''],
      vendor: ['', Validators.required],
      research: ['', Validators.required],
      name: ['', Validators.required],
      stock: [0, [Validators.required, Validators.min(1)]],
      unit: ['', [Validators.required]],
      location:['', null],
      category: [null],
      expiryDate: ['']
    });

    this.loadCategories();

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.Id = +id;
        this.loadItemData(this.Id);
      }
    });

    this.userService.fetchDropdown().subscribe(
      res => {
        this.location = res;
      }
    )
  }

  loadCategories() {
    this.categoryService.fetchAllActiveCategory().subscribe({
      next: (data) => { this.categories = data; },
      error: (err) => { console.error('Error fetching categories', err); }
    });
  }

  get isMedicalSupplies(): boolean {
    const selectedCategoryId = this.editForm.get('category')?.value;
    if (!selectedCategoryId || !this.categories.length) return false;
    const cat = this.categories.find(c => c.id === selectedCategoryId);
    return cat?.categoryName?.toLowerCase() === 'medical supplies';
  }

  loadItemData(id: number) {
    this.itemService.getItemById(id).subscribe(
      (data) => {
        this.editForm.patchValue(data);
      }, (err) => {
        this.util.toastr('Error fetching item details', true);
      }
    );
  }

  onUpdate() {
    if (this.editForm.valid) {
      this.itemService.updateItem(this.editForm.value).subscribe(() => {
        this.util.toastr('Item updated successfully', false);
        this.router.navigate(['/home/items']);
      }, (err) => {
        this.util.toastr('Unable to update item', true);
      });
    } else {
      this.util.toastr('Please fill in all required fields', true);
    }
  }

  goBack() {
    this.router.navigate(['/home/items']);
  }
}
