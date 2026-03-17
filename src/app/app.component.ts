import { HttpClientModule } from '@angular/common/http';
import { Component, NgModule, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { UtilService } from './service/util.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HttpClientModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  providers: [UtilService]
})
export class AppComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit(): void {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        const currentUrl = event.urlAfterRedirects || event.url;
        const token = localStorage.getItem('token');

        if (!token) {
          // If no token and not on login/docusign, go to login
          if (currentUrl !== '/login' && !currentUrl.includes('docusign/view/tp')) {
            this.router.navigate(['/login']);
          }
        } else {
          // If has token and on login, go to dashboard
          if (currentUrl === '/login' || currentUrl === '/') {
            this.router.navigate(['/home/dashboard']);
          }
        }
      });
  }

  title = 'ims-ui';
}
