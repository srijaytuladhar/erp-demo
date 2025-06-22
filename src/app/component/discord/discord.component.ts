import { Component } from '@angular/core';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';

// Angular Material Modules
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-discord',
  imports: [
    FormsModule,
    CommonModule,
    // Angular Material modules
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDividerModule
  ],
  templateUrl: './discord.component.html',
  styleUrl: './discord.component.css',
})
export class DiscordComponent {
   apps = [
    { icon: 'chat' },
    { icon: 'group' },
    { icon: 'calendar_today' },
    { icon: 'call' }
  ];

  teams = ['Team A', 'Team B', 'Team C'];
  messages = [
    { user: 'Alice', text: 'Hello Team!' },
    { user: 'Bob', text: 'Hi Alice!' }
  ];
  message = '';

  sendMessage() {
    if (this.message.trim()) {
      this.messages.push({ user: 'You', text: this.message });
      this.message = '';
    }
  }
}
