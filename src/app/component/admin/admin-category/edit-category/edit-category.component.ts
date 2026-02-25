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
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryDto } from '../../../../model/category-dto';

@Component({
    selector: 'app-edit-category',
    imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
    templateUrl: './edit-category.component.html',
    styleUrl: './edit-category.component.css',
    providers: [CategoryService, UtilService]
})
export class EditCategoryComponent implements OnInit {
    editForm!: FormGroup;
    categoryId!: number;

    constructor(
        private fb: FormBuilder,
        private util: UtilService,
        private router: Router,
        private route: ActivatedRoute,
        private categoryService: CategoryService
    ) { }

    ngOnInit(): void {
        this.editForm = this.fb.group({
            id: [null],
            categoryName: ['', Validators.required]
        });

        this.route.paramMap.subscribe(params => {
            const id = params.get('id');
            if (id) {
                this.categoryId = +id;
                this.loadCategoryData(this.categoryId);
            }
        });
    }

    loadCategoryData(id: number) {
        this.categoryService.getCategoryById(id).subscribe(
            (data) => {
                this.editForm.patchValue(data);
            }, (err) => {
                this.util.toastr('Error fetching category details', true);
            }
        );
    }

    onUpdate(): void {
        if (this.editForm.valid) {
            this.categoryService.updateCategory(this.editForm.value).subscribe(
                res => {
                    this.util.toastr(res.message, false);
                    this.goBack();
                }, err => {
                    this.util.toastr(err.error.message, true);
                }
            );
        } else {
            this.util.toastr('Please fill out all fields', true);
        }
    }

    goBack() {
        this.router.navigate(['/home/categories']);
    }
}
