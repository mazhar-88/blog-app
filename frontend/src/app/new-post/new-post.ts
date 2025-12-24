import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-new-post',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './new-post.html',
  styleUrl: './new-post.css',
})
export class NewPost implements OnInit {
  private BASE_URL = environment.apiBaseUrl;

  title = '';
  content = '';
  postId: string | null = null;
  isEditMode = false;

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
  ) { }

  ngOnInit() {
    this.postId = this.route.snapshot.paramMap.get('id');
    if (this.postId) {
      this.isEditMode = true;
      this.loadPost(this.postId);
    }
  }

  loadPost(id: string) {
    this.http.get<any>(`${this.BASE_URL}/single-post/${id}`).subscribe({
      next: (res) => {
        const post = res.data;
        this.title = post.title;
        this.content = post.content;
      },
      error: (err) => console.error('Error loading post', err)
    });
    this.cdr.detectChanges();
  }

  savePost() {
    const userStr = localStorage.getItem('user');
    if (!userStr) return;

    const user = JSON.parse(userStr);
    const token = user.token;

    const payload = {
      title: this.title,
      author: 'mazhar',
      content: this.content,
      date: Date.now()
    };

    if (this.isEditMode && this.postId) {
      this.http.put<any>(`${this.BASE_URL}/post/${this.postId}`, payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }).subscribe({
        next: (res) => {
          console.log('Post updated:', res);
          this.router.navigate(['/']);
        },
        error: (err) => console.error('Error updating post', err)
      });
    } else {

      this.http.post<any>(`${this.BASE_URL}/post`, payload,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      ).subscribe({
        next: (res) => {
          console.log('Post saved:', res);
          this.router.navigate(['/']);
        },
        error: (err) => console.error('Error saving post', err)
      });
    }
  }
}
