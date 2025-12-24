import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './blog-detail.html',
  styleUrl: './blog-detail.css',
})
export class BlogDetail {
  private BASE_URL = environment.apiBaseUrl;
  blogId!: string;
  blogs: any;

  comments: any[] = [];
  newComment: string = '';
  isLoggedIn: boolean = false;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.blogId = this.route.snapshot.paramMap.get('id')!;
    this.loadBlogs();
    this.loadComments();

    const user = localStorage.getItem('user');
    this.isLoggedIn = !!user;
  }

  loadBlogs() {
    this.http.get<any>(`${this.BASE_URL}/single-post/${this.blogId}`).subscribe({
      next: (res) => {
        this.blogs = res.data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading blogs', err);
      },
    });
  }

  loadComments() {
    this.http
      .get<any>(`${this.BASE_URL}/comment/${this.blogId}`)
      .subscribe({
        next: (res) => {
          this.comments = this.buildCommentTree(res.data);
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error loading comments', err);
        },
      });
  }


  submitComment() {
    if (!this.newComment.trim()) return;

    const user = localStorage.getItem('user');

    if (!user) {
      alert('Please login to post a comment');
      this.router.navigate(['/login']);
      return;
    }

    const parsedUser = JSON.parse(user);
    const token = parsedUser.token;

    const payload = {
      blogId: this.blogId,
      text: this.newComment,
      userId: parsedUser.userId,
    };

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    this.http
      .post<any>(`${this.BASE_URL}/comment`, payload, { headers })
      .subscribe({
        next: (res) => {
          this.comments.unshift({
            id: res.data._id,
            text: res.data.text,
            user: parsedUser.name || 'You',
            date: res.data.createdAt,
            replies: [],
            showReply: false,
            replyText: '',
          });

          this.newComment = '';
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(err);
        },
      });
  }



  toggleReply(comment: any) {
    comment.showReply = !comment.showReply;
  }

  buildCommentTree(comments: any[]) {
    const map: any = {};
    const roots: any[] = [];

    comments.forEach(c => {
      map[c._id] = {
        id: c._id,
        text: c.text,
        user: c.userId?.name || 'Anonymous',
        date: c.createdAt,
        replies: [],
        showReply: false,
        replyText: '',
        parentCommentId: c.parentCommentId
      };
    });

    comments.forEach(c => {
      if (c.parentCommentId) {
        map[c.parentCommentId]?.replies.push(map[c._id]);
      } else {
        roots.push(map[c._id]);
      }
    });

    return roots;
  }


  submitReply(comment: any) {
  if (!comment.replyText.trim()) return;

  const user = localStorage.getItem('user');
  if (!user) {
    alert('Please login to reply');
    this.router.navigate(['/login']);
    return;
  }

  const token = JSON.parse(user).token;

  const payload = {
    blogId: this.blogId,
    text: comment.replyText,
    parentCommentId: comment.id, 
  };

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  this.http.post<any>(`${this.BASE_URL}/comment`, payload, { headers })
    .subscribe({
      next: () => {
        comment.replyText = '';
        comment.showReply = false;
        this.loadComments(); // 🔄 refresh tree
      },
      error: err => console.error(err)
    });
}

}
