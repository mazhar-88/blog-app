import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nav',
  imports: [CommonModule, RouterModule],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  appName = 'MyBlogApp';

  isLoggedIn = false;
  isAdmin = false;

  constructor(private router: Router) {}

  ngOnInit() {
    const user = localStorage.getItem('user');

    if (user) {
      this.isLoggedIn = true;

      const parsedUser = JSON.parse(user);
      this.isAdmin = parsedUser.role === 'admin';
    }
  }

  login() {
    this.router.navigate(['/login']);
  }

  logout() {
    localStorage.removeItem('user');
    this.isLoggedIn = false;
    this.isAdmin = false;
    this.router.navigate(['/login']);
  }
}

