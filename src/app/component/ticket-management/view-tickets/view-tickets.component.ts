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

@Component({
  selector: 'app-view-tickets',
  imports: [HttpClientModule, MatCardModule, MatButtonModule, MatGridListModule, MatIconModule, CommonModule, MatFormFieldModule, MatInputModule,
   MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatDatepickerModule

  ],
  templateUrl: './view-tickets.component.html',
  styleUrl: './view-tickets.component.css',
  providers: [TicketManagementService]
})
export class ViewTicketsComponent implements OnInit {

  ticketDto: any;

  constructor(
    private router:Router,
    private service: TicketManagementService
  ) {

  }
  ngOnInit(): void {
    this.fetchTicket();
  }

  goBack(){
    this.router.navigate(['/home/ticket-management/']);
  }

  fetchTicket() {
    this.service.getTicket(1).subscribe(
      res => {
        this.ticketDto = res;
          console.log(res);
      }, err => {

      }
    )
  }
}

