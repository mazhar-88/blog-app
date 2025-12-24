import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private BASE_URL = environment.apiBaseUrl;

  email = '';
  password = '';
  loading = false;
  errorMessage = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login() {
    this.loading = true;
    this.errorMessage = '';

    const payload = {
      email: this.email,
      password: this.password
    };

    this.http.post<any>(`${this.BASE_URL}/login`, payload)
      .subscribe({
        next: (res) => {
          if (res.statuscode === 200) {
            console.log('Login successful');
            console.log(res.user)
            localStorage.setItem("user",JSON.stringify(res.user));
            this.router.navigate(['/']);
          } else {
            this.errorMessage = res.message || 'Invalid credentials';
          }
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = 'Login failed. Please try again.';
        },
        complete: () => {
          this.loading = false;
        }
      });
  }
}
