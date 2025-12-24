import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private BASE_URL = environment.apiBaseUrl;

  name = '';
  email = '';
  password = '';
  loading = false;
  errorMessage = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  signup() {
    this.loading = true;
    this.errorMessage = '';

    const payload = {
      name: this.name,
      email: this.email,   
      password: this.password
    };

    this.http.post<any>(`${this.BASE_URL}/register`, payload)
      .subscribe({
        next: (res) => {
          if (res.statuscode === 201) {
            console.log('User registered successfully');
            this.router.navigate(['/login']); 
          }
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = 'Signup failed. Try again.';
          this.loading = false;
        },
        complete: () => {
          this.loading = false;
        }
      });
  }
}
