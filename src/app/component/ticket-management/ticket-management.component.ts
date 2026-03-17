import { Component } from '@angular/core';
import { TicketManagementService } from '../../service/ticket-management.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import {MatTooltipModule} from '@angular/material/tooltip';
import { UtilService } from '../../service/util.service';
import { Router } from '@angular/router';
import { AssignMemberComponent } from '../common/assign-member/assign-member.component';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-ticket-management',
  imports: [CommonModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatListModule, MatSelectModule, MatDatepickerModule, MatTooltipModule, AssignMemberComponent, MatIconModule],
  providers:[TicketManagementService, provideNativeDateAdapter(), UtilService],
  templateUrl: './ticket-management.component.html',
  styleUrl: './ticket-management.component.css'
})
export class TicketManagementComponent {
  tickets: any[] = [];
  ticketForm!: FormGroup;
  statuses: string[] = ['OPEN', 'IN-PROGRESS', 'HOLD', 'CLOSED'];
  archivedStatuses: string[] = ['ARCHIEVED'];
  showCreate = false;
  minDate: Date;
  viewMode: 'ACTIVE' | 'ARCHIVED' = 'ACTIVE';
  feature = '';
  isPopupOpen = false;
  ticketId;

  constructor(private ticketService: TicketManagementService, private fb: FormBuilder, private util: UtilService, private router:Router) {}

  ngOnInit() {
    this.ticketForm = this.fb.group({
      subject: ['', Validators.required],
      description: ['', Validators.required],
      assignedTo: [''],
      dueDate: [''],
      attachmentUrl: [''],
      budgetLine: ['']
    });
    this.loadTickets();
    this.minDate = new Date(); // today's date
  }


  openPopup(id, feature: string) {
    this.isPopupOpen = true;
    this.ticketId = id;
    this.feature = feature;
  }

  createdByYou(ticket: any): boolean {
    if (ticket.createdBy === Number(localStorage.getItem('userId'))) {
      return true;
    }
    return false;
  }

  closePopup(event?: MouseEvent) {
    if (!event || (event.target as HTMLElement).classList.contains('overlay')) {
      this.isPopupOpen = false;
    }
  }

  archieveTicket() {
    this.updateStatus(this.ticketId, this.feature === 'Delete' ? 'DELETED' : 'ARCHIEVED' );
    this.closePopup();
  }

  showTicket() {
    this.showCreate = !this.showCreate;
  }

  isAssignedUSer(user: string): boolean {
    return localStorage.getItem('name') === user;
  }

  loadTickets() {
    this.ticketService.getTickets().subscribe(data => {
      this.tickets = data;
    });
  }

  get activeTickets() {
    return this.tickets.filter(t => t.status !== 'ARCHIEVED');
  }

  get archivedTickets() {
    return this.tickets.filter(t => t.status === 'ARCHIEVED');
  }

  getTicketsByStatus(status: string) {
    const source =
      this.viewMode === 'ARCHIVED'
        ? this.archivedTickets
        : this.activeTickets;

    return source.filter(t => t.status === status);
  }

  hasArchivedTickets(): boolean {
    return this.archivedTickets.length > 0;
  }


  openArchivedTickets() {
    this.viewMode = 'ARCHIVED';
  }

  backToActiveTickets() {
    this.viewMode = 'ACTIVE';
  }



  submitTicket() {
    if (this.ticketForm.valid) {
      this.ticketService.createTicket(this.ticketForm.value).subscribe(
        res => {
          console.log(res);
            this.loadTickets();
            this.showTicket();
            this.ticketForm.reset();
        }, err => {
          this.util.toastr(err.error.message, true);
        }
      )

    }
  }

  updateStatus(id: number, status: string) {
    this.ticketService.updateStatus(id, status).subscribe(() => this.loadTickets());
  }


  goView(id){
    this.router.navigate(['/home/ticket-management/view/' + id]);
  }


  unarchiveTicket(id: number) {
    this.ticketService.updateStatus(id, 'CLOSED').subscribe(() => {
      this.loadTickets();
    });
  }
}
