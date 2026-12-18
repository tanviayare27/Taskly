# Taskly

"Taskly is a personal task management application developed as part of an internship assignment at GetFly Technologies."

## Overview

Taskly Todo App helps users organize their daily tasks, manage priorities, track deadlines, and monitor task completion. Each user has a private account and can access only their own tasks.

## Features

### Authentication
- User registration and login
- Secure password hashing
- JWT-based authentication
- Logout functionality

### Task Management
- Create, view, edit, and delete tasks
- Mark tasks as completed or reopen them
- Set task title and description
- Assign Low, Medium, or High priority
- Set due date and time

### Dashboard
- View pending and completed tasks
- Track overdue and upcoming tasks
- Search and filter tasks

### Profile Management
- View and update name and email
- Change account password

### Privacy and Security
- Each task is linked to its creator.
- Users can access only their own tasks.
- Backend authentication protects task operations.
- Users cannot modify or delete another user's tasks.

## Technologies Used

**Frontend:** React.js, Vite, CSS

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

**Authentication:** JWT, bcryptjs

**API Testing:** Postman

## Project Structure

```text
GetFly-Todo-App/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Dashboard.jsx
│   │   └── App.css
│   └── package.json
│
├── server/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd GetFly-Todo-App
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Do not upload your actual `.env` file or credentials to GitHub.

### 5. Run the backend

From the server folder:

```bash
node server.js
```

### 6. Run the frontend

From the client folder:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Privacy Handling

The application uses JWT authentication to identify logged-in users. Every task operation checks the authenticated user's ID on the backend. This ensures that users can only view, update, complete, or delete their own tasks.

## Author

Developed as part of the GetFly Technologies internship assignment.