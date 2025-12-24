# Blog App

A full-stack blog application where admin can create posts, and users can read and comment without logging in.

## Clone Project
```bash
git clone https://github.com/your-username/blog-app.git
cd blog-app
````

## Backend Setup

```bash
cd backend
npm install
```

### Environment Variables (`backend/.env`)

```
MONGO_URI=mongodb://localhost:27017/blog-app
PORT=8000
JWT_SECRET=your_jwt_secret_here
```

### Start Backend

```bash
npm run dev
```
## Frontend Setup

```bash
cd frontend
npm install
```

### Environment Configuration (`frontend/src/environments/environment.ts`)

```ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8000/api'
};
```

## Database

* Uses **MongoDB** (local via MongoDB Compass or any MongoDB instance)
* Ensure database `blog-app` exists before running backend


## Features

* Admin can create, edit, delete blog posts
* Users can read and comment without login
* Role-based access for admin vs general users

