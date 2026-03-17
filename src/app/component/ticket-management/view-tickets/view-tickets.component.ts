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
import {DialogComponent} from '../../utils/dialog/dialog.component';
import {MatDialog} from '@angular/material/dialog';
import {EditCommentComponent} from '../../../edit-comment/edit-comment.component';
import {PaymentAutomationDto} from '../../../model/payment-automation-dto';
import {UtilService} from '../../../service/util.service';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-view-tickets',
  imports: [HttpClientModule, FormsModule, MatCardModule, MatButtonModule, MatGridListModule, MatIconModule, CommonModule, MatFormFieldModule, MatInputModule,
    MatDatepickerModule, MatTooltipModule
  ],
  templateUrl: './view-tickets.component.html',
  styleUrl: './view-tickets.component.css',
  providers: [TicketManagementService]
})
export class ViewTicketsComponent implements OnInit {
  list = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  ticketDto: any;
  newComment: string = '';

  constructor(
    private router: Router,
    private service: TicketManagementService,
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private util: UtilService
  ) {

  }

  ngOnInit(): void {
    const ticketId = this.route.snapshot.paramMap.get('id');
    this.fetchTicket(ticketId);
  }

  goBack() {
    this.router.navigate(['/home/ticket-management/']);
  }

  printTicket() {
    window.print();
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
    if (localStorage.getItem('name') === username) {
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

  protected readonly localStorage = localStorage;

  showEditComment(comment: any) {
    const dialogRef = this.dialog.open(EditCommentComponent, {
      data: {
        title: 'Edit',
        message: comment.message
      }
    });

    dialogRef.afterClosed().subscribe(updatedMessage => {
      if (updatedMessage !== null && updatedMessage !== undefined) {
        comment.message = updatedMessage;
        this.service.updateComment(comment).subscribe(
          res => {
            this.util.toastr("Comment changed successfully", false);
          },
          err => {
            this.util.toastr("Error", true);
          }
        );
      }
    });
  }

}
