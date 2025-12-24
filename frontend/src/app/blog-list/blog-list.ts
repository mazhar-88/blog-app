import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog-list.html',
  styleUrl: './blog-list.css',
})
export class BlogList implements OnInit {
  private BASE_URL = environment.apiBaseUrl;

  blogs: any[] = [];

  constructor(
    private http: HttpClient, 
    private cdr: ChangeDetectorRef,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadBlogs();
  }

  loadBlogs() {
    this.http.get<any>(`${this.BASE_URL}/post`).subscribe({
      next: (res) => {
        this.blogs = res.data;
        console.log('Blogs loaded:', this.blogs);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading blogs', err);
      }
    });
  }

  editBlog(id: string) {
    console.log('Edit blog', id);
     this.router.navigate(['/new-post', id]);
  }

  deleteBlog(id: string) {
    console.log('Delete blog', id);
    this.http.delete<any>(`${this.BASE_URL}/post/${id}`).subscribe({
      next: (res) => {
        if (res.statuscode == 200) {
          console.log('data saved successfully');
          this.loadBlogs()
        }
      },
      error: (err) => {
        console.error('Error loading blogs', err);
      }
    });
  }

}
