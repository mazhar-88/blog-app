import { Routes } from '@angular/router';
import { BlogDetail } from './blog-detail/blog-detail';
import { BlogList } from './blog-list/blog-list';
import { NewPost } from './new-post/new-post';
import { Login } from './login/login';
import { Signup } from './signup/signup';

export const routes: Routes = [
    { path: '', component: BlogList },
    { path: 'blogs/:id', component: BlogDetail },
    { path: 'new-post', component: NewPost },
    { path: 'new-post/:id', component: NewPost },
    { path: 'login', component: Login },
    { path: 'signup', component: Signup },
    { path: '**', redirectTo: '' },
];
