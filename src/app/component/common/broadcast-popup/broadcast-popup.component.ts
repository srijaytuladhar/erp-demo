import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-broadcast-popup',
    imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
    templateUrl: './broadcast-popup.component.html',
    styleUrl: './broadcast-popup.component.css'
})
export class BroadcastPopupComponent {
    constructor(
        public dialogRef: MatDialogRef<BroadcastPopupComponent>,
        @Inject(MAT_DIALOG_DATA) public data: { message: string; createdBy: string; id: number }
    ) { }

    dismiss() {
        sessionStorage.setItem('dismissed-broadcast-' + this.data.id, 'true');
        this.dialogRef.close();
    }
}
