import { Component, Input, OnInit } from '@angular/core';
import { UsersService } from '../../../service/users.service';
import { DummyData } from '../../../config/dummy-data';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ControlContainer, FormControl, FormGroupDirective, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-assign-member',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './assign-member.component.html',
  styleUrl: './assign-member.component.css',
  providers:[UsersService],
  viewProviders: [{ provide: ControlContainer, useExisting: FormGroupDirective }]
})
export class AssignMemberComponent implements OnInit{
  @Input() controlName: string;
  teamMembers: any[] = [];
  @Input() label: string = 'Select Team Member(s)';
  @Input() multiple: boolean = false;

  searchText = '';
  filteredTeamMembers: any[] = [];
  searchControl = new FormControl('');

  constructor(
    private userService: UsersService,
  ) {}

  ngOnInit(): void {
    this.userService.fetchAllUsers('ACTIVE').subscribe(
      res => {
          this.teamMembers = res;
          this.filteredTeamMembers = this.teamMembers;
      }, err => {

      }
    );

    this.searchControl.valueChanges
    .pipe(debounceTime(200))
    .subscribe((text: string) => {
      this.searchText = (text || '').toLowerCase();
    });
  }

  getProfileImage(base64: string): string {
      let image = '';
      if (base64 !== null && base64 !== undefined && base64 !== '') {
        image = base64;
      } else {
        image = DummyData.USER;
      }
      return image;
  }

  filterTeamMembers() {
    const search = this.searchText.toLowerCase();
    this.filteredTeamMembers = this.teamMembers.filter(member =>
      member.fullName.toLowerCase().includes(search)
    );
  }

  isVisible(member: any): boolean {
    return member.fullName.toLowerCase().includes(this.searchText);
  }

  stopKeyEvents(event: KeyboardEvent) {
    // Prevent space, Ctrl+A, etc., from affecting the mat-select
    if (
      event.key === ' ' ||
      (event.ctrlKey && event.key.toLowerCase() === 'a')
    ) {
      event.stopPropagation();
    }
  }

}
