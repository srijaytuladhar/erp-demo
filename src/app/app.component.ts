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
        let currentUrl = event.urlAfterRedirects;
        if (currentUrl !== '/login') {
          localStorage.setItem('currentUrl', currentUrl);
        }
        let token = localStorage.getItem('token');

        if (token === null || token === undefined) {
          this.router.navigate(['/login']);
        } else {
          console.log('routing....')
          console.log(currentUrl)
          if (currentUrl === '/login') {
            currentUrl = '/home/dashboard';
          }
          this.router.navigate([currentUrl]);
        }
      });
  }

  title = 'ims-ui';
}
