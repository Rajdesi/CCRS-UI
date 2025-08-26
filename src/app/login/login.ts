import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl:'./login.css',
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

 constructor(private authService: AuthService, private router: Router) {}

  onLogin(): void {
    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        // Assuming API returns { token: "jwt-token" }
        localStorage.setItem('token', response.token);
        localStorage.setItem('isLoggedIn', 'true');

        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.errorMessage = 'Invalid email or password.';
      }
    });
  }

}
