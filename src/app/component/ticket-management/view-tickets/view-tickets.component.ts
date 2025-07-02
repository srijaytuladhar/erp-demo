import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TicketManagementService } from '../../../service/ticket-management.service';
import { HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { ActivatedRoute } from '@angular/router';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-view-tickets',
  imports: [HttpClientModule, FormsModule, MatCardModule, MatButtonModule, MatGridListModule, MatIconModule, CommonModule, MatFormFieldModule, MatInputModule,
   MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatDatepickerModule,
  ],
  templateUrl: './view-tickets.component.html',
  styleUrl: './view-tickets.component.css',
  providers: [TicketManagementService]
})
export class ViewTicketsComponent implements OnInit {
  list= [1,2,3,4,5,6,7,8,9];
  ticketDto: any;
  newComment: string = '';
  constructor(
    private router:Router,
    private service: TicketManagementService,
    private route: ActivatedRoute
  ) {

  }
  ngOnInit(): void {
    const ticketId = this.route.snapshot.paramMap.get('id');
    this.fetchTicket(ticketId);
  }

  goBack(){
    this.router.navigate(['/home/ticket-management/']);
  }

  addComment() {
    const commentPayload = {
      message: this.newComment,
      ticketId: this.ticketDto.id
    };

    this.service.addComment(commentPayload).subscribe({
      next: (savedComment) => {
        if (!this.ticketDto.comments) {
          this.ticketDto.comments = [];
        }
        this.ticketDto.comments.push(savedComment);
        this.newComment = '';
        this.fetchTicket(commentPayload.ticketId);
      },
      error: (err) => {
        console.error('Failed to add comment', err);
        alert('Failed to add comment');
      }
    });
  }

  getUsername(username: string): string {
    if (sessionStorage.getItem('name') === username) {
      return 'You';
    } else {
      return username;
    }
  }

  fetchTicket(id) {
    this.service.getTicket(id).subscribe(
      res => {
        this.ticketDto = res;
          console.log(res);
      }, err => {

      }
    )
  }
}