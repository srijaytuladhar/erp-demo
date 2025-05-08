import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { HttpClientModule } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UtilService } from '../../service/util.service';

@Component({
  selector: 'app-login',
  imports: [HttpClientModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  providers: [AuthService]
})
export class LoginComponent {

  constructor(private router: Router,
    private authService: AuthService,
    private util: UtilService
  ) {

  }

  login(username: string, password: string) {
    this.authService.login(username, password).subscribe(
      res => {
          sessionStorage.setItem('token', res.token);
          sessionStorage.setItem('role', res.role);
          sessionStorage.setItem('name', res.name);
          sessionStorage.setItem('userId', res.userId);
          this.router.navigate(['/home']);
      }, error => {
        this.openSnackBar('Invalid Username or Password', 'Close');
        console.log(error);
      }
    )
  }

  private _snackBar = inject(MatSnackBar);


  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action, {
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['custom-snackbar']  
    });
  }

  forgetPassword() {
    this.util.toastr('Should open popup and call an api then a field to enter OTP should come.', false);
  }

}
