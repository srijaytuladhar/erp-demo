import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { BroadcastService } from '../../service/broadcast.service';
import { UtilService } from '../../service/util.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-broadcast-management',
    imports: [
        CommonModule,
        FormsModule,
        HttpClientModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatSelectModule
    ],
    templateUrl: './broadcast-management.component.html',
    styleUrl: './broadcast-management.component.css',
    providers: [UtilService, BroadcastService]
})
export class BroadcastManagementComponent implements OnInit {
    message: string = '';
    durationDays: number = 7;
    allMessages: any[] = [];

    durationOptions = [
        { value: 1, label: '1 Day' },
        { value: 3, label: '3 Days' },
        { value: 7, label: '7 Days' },
        { value: 14, label: '14 Days' },
        { value: 30, label: '30 Days' }
    ];

    constructor(
        private broadcastService: BroadcastService,
        private util: UtilService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.loadMessages();
    }

    loadMessages() {
        this.broadcastService.getAllMessages().subscribe(
            res => {
                this.allMessages = res;
            },
            err => {
                this.util.toastr('Failed to load messages', true);
            }
        );
    }

    createMessage() {
        if (!this.message || this.message.trim() === '') {
            this.util.toastr('Please enter a message', true);
            return;
        }
        this.broadcastService.createMessage({
            message: this.message,
            durationDays: this.durationDays
        }).subscribe(
            res => {
                this.util.toastr(res.message || 'Broadcast created successfully', false);
                this.message = '';
                this.durationDays = 7;
                this.loadMessages();
            },
            err => {
                this.util.toastr('Failed to create broadcast', true);
            }
        );
    }

    deactivate(id: number) {
        this.broadcastService.deleteMessage(id).subscribe(
            res => {
                this.util.toastr(res.message || 'Deactivated successfully', false);
                this.loadMessages();
            },
            err => {
                this.util.toastr('Failed to deactivate', true);
            }
        );
    }

    isActive(msg: any): boolean {
        const today = new Date().toISOString().split('T')[0];
        return msg.active && msg.startDate <= today && msg.endDate >= today;
    }

    goBack() {
        this.router.navigate(['/home/dashboard']);
    }
}
