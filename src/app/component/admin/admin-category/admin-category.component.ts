import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CategoryService } from '../../../service/category.service';
import { CategoryDto } from '../../../model/category-dto';
import { Router } from '@angular/router';
import { UtilService } from '../../../service/util.service';
import { faSleigh } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-admin-category',
  imports: [CommonModule, MatMenuModule, HttpClientModule, FontAwesomeModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './admin-category.component.html',
  styleUrl: './admin-category.component.css',
  providers: [CategoryService]
})
export class AdminCategoryComponent implements OnInit {

  categoryList: CategoryDto[] = [];

  constructor(
    private router: Router,
    private util: UtilService,
    private categoryService: CategoryService
  ) { }

  ngOnInit(): void {
    this.fetchAll();
  }
  fetchAll() {
    this.categoryService.fetchAllActiveCategory().subscribe(
      res => {
        this.categoryList = res;
      }, err => {
        this.util.toastr(err.error.message, true)
      }
    );
  }
  makeRequest() {
    this.router.navigate(['/home/categories/create'])
  }
  deleteCategory(id: number) {
    this.categoryService.deleteCategory(id).subscribe(
      res => {
        this.util.toastr("Category delete successfully", false);
        this.fetchAll();
      },
      err => {
        this.util.toastr("Error", true);
      }
    );
  }
  editCategory(id: number) {
    this.router.navigate(['/home/categories/edit', id]);
  }
}
