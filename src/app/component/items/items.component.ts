import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ItemsService } from '../../service/items.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { DialogComponent } from '../utils/dialog/dialog.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-items',
  imports: [CommonModule, HttpClientModule, ReactiveFormsModule, FormsModule, MatCardModule, MatProgressBarModule, MatButtonModule,
    MatFormFieldModule, MatInputModule, MatMenuModule, MatIconModule
  ],
  templateUrl: './items.component.html',
  styleUrl: './items.component.css',
  providers: [ItemsService]
})
export class ItemsComponent implements OnInit {

  itemList: any[] = [];

  // itemList: ItemsDto[] = [];
  form: FormGroup;
  filteredUserList: any[] = [];

  constructor(public itemService: ItemsService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      user: ['']
    });
  }

  private _snackBar = inject(MatSnackBar);
  readonly dialog = inject(MatDialog);

  openDialog(enterAnimationDuration: string, exitAnimationDuration: string): void {
    this.dialog.open(DialogComponent, {
      width: '250px',
      enterAnimationDuration,
      exitAnimationDuration,
    });
  }
  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action, {
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['custom-snackbar']
    });
  }
  ngOnInit(): void {
    this.itemService.fetchAllItems().subscribe(
      res => {
        this.itemList = res;
        this.filteredUserList = this.itemList;
      }, err => {
        this.openSnackBar('Unable to fetch Items', 'Dismiss');
      }
    );

    this.form.get('user')?.valueChanges
      .pipe(debounceTime(200)) // optional: avoid excessive filtering
      .subscribe(searchText => {
        const lowerSearch = searchText.toLowerCase();
        this.filteredUserList = this.itemList.filter(user =>
          user.name.toLowerCase().includes(lowerSearch)
        );
      });
  }

  routeToCreatePage() {
    this.router.navigate(['/home/items/create']);
  }

  // for edit the data
  editItem(id: number) {

    console.log('Navigating to edit: ', id);
    this.router.navigate(['/home/items/edit', id]);
  }
  loadItems() {
    this.itemService.fetchAllItems().subscribe(
      (data) => {
        this.itemList = data;
      },
      (err) => {
        console.error('error fetching items:', err);
      }
    );
  }

}
