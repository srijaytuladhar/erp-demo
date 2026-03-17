import { Injectable } from '@angular/core';
import { CategoryDto } from '../model/category-dto';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private readonly KEY = 'category';

  constructor(private localStorageService: LocalStorageService) { }

  fetchAllActiveCategory(): Observable<CategoryDto[]> {
    const categories = this.localStorageService.getAll<CategoryDto>(this.KEY);
    return of(categories).pipe(delay(400));
  }

  createCategory(categoryDto: CategoryDto): Observable<any> {
    const newCategory = this.localStorageService.create<CategoryDto>(this.KEY, categoryDto);
    return of({ message: 'Category created successfully', data: newCategory }).pipe(delay(500));
  }

  deleteCategory(id: number): Observable<any> {
    this.localStorageService.delete(this.KEY, id);
    return of({ message: 'Category deleted successfully' }).pipe(delay(500));
  }

  getCategoryById(id: number): Observable<CategoryDto> {
    const category = this.localStorageService.getById<CategoryDto>(this.KEY, id);
    if (category) return of(category).pipe(delay(300));
    return throwError(() => new Error('Category not found'));
  }

  updateCategory(categoryDto: CategoryDto): Observable<any> {
    const updatedCategory = this.localStorageService.update<CategoryDto>(this.KEY, (categoryDto as any).id, categoryDto);
    return of({ message: 'Category updated successfully', data: updatedCategory }).pipe(delay(500));
  }
}
