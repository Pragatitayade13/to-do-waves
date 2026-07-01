# Request for Proposal

## To-Do List Management Web & Mobile Application

---

## 1. Document Information

**Project Name:** To-Do List Management System
**Project Type:** Web Application + Mobile Application
**Project Category:** Productivity / Task Management
**Backend Technology:** Node.js, Express.js, PostgreSQL
**Web Frontend Technology:** Next.js
**Mobile App Technology:** Flutter
**Database:** PostgreSQL
**Project Size:** Mini Project
**Prepared For:** Academic / Portfolio / Mini Project Development
**Prepared By:** Project Team
**Version:** 1.0

---

## 2. Project Overview

The proposed project is a **To-Do List Management System** that allows users to manage their daily tasks from both a **web application** and a **mobile application**.

The system will use a **single shared backend** developed using **Node.js and PostgreSQL**. Both the **Next.js web frontend** and the **Flutter mobile app** will consume the same backend APIs.

The project will be developed as a mini project with only two major modules:

1. **Authentication & User Module**
2. **Task / To-Do Management Module**

The main objective is to build a clean, simple, and functional task management system where users can register, log in, create tasks, update tasks, delete tasks, mark tasks as completed, and view their personal task list across web and mobile platforms.

---

## 3. Purpose of the RFP

The purpose of this Request for Proposal document is to define the scope, requirements, technology stack, deliverables, development approach, and acceptance criteria for the To-Do List Management System.

This document will help developers understand:

* What needs to be developed
* Which modules are included
* Which technologies will be used
* How backend, web, and mobile will be connected
* What APIs are required
* What features must be completed
* What will be considered as final project completion

---

## 4. Project Objectives

The main objectives of the project are:

1. To develop a simple and secure To-Do List Management System.
2. To create a shared backend that works for both web and mobile apps.
3. To allow users to register and log in securely.
4. To allow users to create, view, update, delete, and complete tasks.
5. To store all user and task data in PostgreSQL.
6. To provide a responsive web application using Next.js.
7. To provide a mobile application using Flutter.
8. To maintain proper API structure and project architecture.
9. To keep the project small and suitable for a mini project.
10. To demonstrate full-stack development using backend, web frontend, and mobile frontend.

---

## 5. Scope of Work

The scope of this project includes the development of:

### 5.1 Backend Application

The backend will be developed first because it will be shared by both the web and mobile applications.

Backend scope includes:

* Node.js project setup
* Express.js server setup
* PostgreSQL database connection
* User registration API
* User login API
* JWT authentication
* Auth middleware
* User profile API
* Task creation API
* Task listing API
* Task update API
* Task delete API
* Task complete API
* Validation and error handling
* API testing using Postman or Thunder Client

---

### 5.2 Web Frontend Application

The web frontend will be developed using Next.js.

Web frontend scope includes:

* Next.js project setup
* Login page
* Register page
* Dashboard page
* Task list page
* Add task form
* Edit task form
* Delete task confirmation
* Mark task as completed
* Filter tasks by status and priority
* API integration with backend
* JWT token storage
* Responsive UI

---

### 5.3 Mobile Application

The mobile app will be developed using Flutter.

Mobile app scope includes:

* Flutter project setup
* Splash screen
* Login screen
* Register screen
* Dashboard screen
* Task list screen
* Add task screen
* Edit task screen
* Delete task option
* Mark task as completed
* API integration with backend
* JWT token storage using local storage
* Mobile-friendly UI

---

## 6. Modules Included

Only two modules will be included in this mini project.

---

# Module 1: Authentication & User Module

## 6.1 Module Description

This module will manage user registration, user login, JWT token generation, authentication middleware, and user profile access.

## 6.2 Features

* User registration
* User login
* Password hashing
* JWT token generation
* Protected routes
* User profile
* Logout from frontend side
* Same login system for web and mobile

## 6.3 User Actions

The user should be able to:

* Create a new account
* Log in using email and password
* Access personal dashboard after login
* View profile details
* Stay authenticated using token
* Log out from web or mobile app

## 6.4 Backend APIs

```txt
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile
```

---

# Module 2: Task / To-Do Management Module

## 6.5 Module Description

This module will allow logged-in users to manage their personal tasks.

Each task will belong to a specific user. One user cannot view, update, or delete another user’s tasks.

## 6.6 Features

* Create task
* View all tasks
* View task details
* Update task
* Delete task
* Mark task as completed
* Filter tasks by status
* Filter tasks by priority
* Add task due date
* Add task description

## 6.7 User Actions

The user should be able to:

* Add a new task
* View all personal tasks
* Edit task title, description, priority, status, and due date
* Delete task
* Mark task as completed
* Filter tasks based on status or priority

## 6.8 Backend APIs

```txt
POST   /api/tasks
GET    /api/tasks
GET    /api/tasks/:id
PUT    /api/tasks/:id
DELETE /api/tasks/:id
PATCH  /api/tasks/:id/complete
```

---

## 7. Out of Scope

The following features are not included because this is a mini project:

* Team collaboration
* Task sharing
* Comments on tasks
* File attachments
* Notifications
* Email verification
* Password reset
* Admin panel
* Role-based access control
* Calendar integration
* Payment integration
* AI task suggestions
* Chat module
* Project management boards
* Subtasks
* Reports and analytics

---

## 8. Target Users

The system is designed for general users who want to manage their personal daily tasks.

Possible users include:

* Students
* Developers
* Working professionals
* Freelancers
* Personal productivity users

---

## 9. User Roles

This mini project will have only one user role.

## 9.1 Normal User

The normal user can:

* Register
* Login
* View own profile
* Create tasks
* View own tasks
* Update own tasks
* Delete own tasks
* Mark own tasks as completed

No admin role is required for this project.

---

## 10. Functional Requirements

## 10.1 Authentication Functional Requirements

| ID    | Requirement                                                      |
| ----- | ---------------------------------------------------------------- |
| FR-01 | User should be able to register using name, email, and password. |
| FR-02 | User email should be unique.                                     |
| FR-03 | User password should be stored in hashed format.                 |
| FR-04 | User should be able to log in using email and password.          |
| FR-05 | System should generate JWT token after successful login.         |
| FR-06 | Protected APIs should require valid JWT token.                   |
| FR-07 | User should be able to view own profile details.                 |
| FR-08 | Invalid login credentials should be rejected.                    |

---

## 10.2 Task Management Functional Requirements

| ID    | Requirement                                                         |
| ----- | ------------------------------------------------------------------- |
| FR-09 | Logged-in user should be able to create a task.                     |
| FR-10 | Logged-in user should be able to view only their own tasks.         |
| FR-11 | Logged-in user should be able to update their own task.             |
| FR-12 | Logged-in user should be able to delete their own task.             |
| FR-13 | Logged-in user should be able to mark task as completed.            |
| FR-14 | User should be able to filter tasks by status.                      |
| FR-15 | User should be able to filter tasks by priority.                    |
| FR-16 | Task title should be required.                                      |
| FR-17 | Task should support priority values: low, medium, high.             |
| FR-18 | Task should support status values: pending, in-progress, completed. |
| FR-19 | Task should support optional description.                           |
| FR-20 | Task should support optional due date.                              |

---

## 11. Non-Functional Requirements

| ID     | Requirement                                                     |
| ------ | --------------------------------------------------------------- |
| NFR-01 | Backend APIs should respond quickly for normal task operations. |
| NFR-02 | Passwords must not be stored in plain text.                     |
| NFR-03 | JWT token should be required for protected routes.              |
| NFR-04 | Web app should be responsive for desktop and mobile browsers.   |
| NFR-05 | Mobile app should work on Android devices.                      |
| NFR-06 | Backend should be reusable for both web and mobile apps.        |
| NFR-07 | Code should be clean and properly structured.                   |
| NFR-08 | API errors should return proper error messages.                 |
| NFR-09 | Database should maintain relation between users and tasks.      |
| NFR-10 | System should prevent users from accessing other users’ tasks.  |

---

## 12. Technology Stack

## 12.1 Backend Technology

| Technology | Purpose                          |
| ---------- | -------------------------------- |
| Node.js    | Backend runtime environment      |
| Express.js | Backend API framework            |
| PostgreSQL | Relational database              |
| JWT        | Authentication token             |
| bcrypt     | Password hashing                 |
| dotenv     | Environment variable management  |
| cors       | Allow frontend access to backend |
| pg         | PostgreSQL connection package    |

---

## 12.2 Web Frontend Technology

| Technology         | Purpose                |
| ------------------ | ---------------------- |
| Next.js            | Web frontend framework |
| React.js           | UI development         |
| CSS / Tailwind CSS | Styling                |
| Axios / Fetch API  | API integration        |
| LocalStorage       | Store JWT token        |

---

## 12.3 Mobile App Technology

| Technology        | Purpose                      |
| ----------------- | ---------------------------- |
| Flutter           | Mobile app development       |
| Dart              | Flutter programming language |
| HTTP package      | API calling                  |
| SharedPreferences | Store JWT token locally      |
| Material UI       | Mobile UI components         |

---

## 12.4 Database Technology

| Technology               | Purpose               |
| ------------------------ | --------------------- |
| PostgreSQL               | Store users and tasks |
| pgAdmin / PostgreSQL CLI | Database management   |

---

## 13. Proposed Database Design

## 13.1 Users Table

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 13.2 Tasks Table

```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'pending',
  priority VARCHAR(20) DEFAULT 'medium',
  due_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 13.3 Relationship

One user can have many tasks.

```txt
users 1 -------- many tasks
```

---

## 14. API Requirements

## 14.1 Authentication APIs

### Register User

```txt
POST /api/auth/register
```

Request:

```json
{
  "name": "Pragati",
  "email": "pragati@example.com",
  "password": "123456"
}
```

Expected Response:

```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "Pragati",
    "email": "pragati@example.com"
  }
}
```

---

### Login User

```txt
POST /api/auth/login
```

Request:

```json
{
  "email": "pragati@example.com",
  "password": "123456"
}
```

Expected Response:

```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "name": "Pragati",
    "email": "pragati@example.com"
  }
}
```

---

### Get User Profile

```txt
GET /api/auth/profile
```

Header:

```txt
Authorization: Bearer jwt_token_here
```

Expected Response:

```json
{
  "user": {
    "id": 1,
    "name": "Pragati",
    "email": "pragati@example.com"
  }
}
```

---

## 14.2 Task APIs

### Create Task

```txt
POST /api/tasks
```

Header:

```txt
Authorization: Bearer jwt_token_here
```

Request:

```json
{
  "title": "Complete backend APIs",
  "description": "Finish authentication and task APIs",
  "priority": "high",
  "due_date": "2026-07-05"
}
```

Expected Response:

```json
{
  "message": "Task created successfully",
  "task": {
    "id": 1,
    "title": "Complete backend APIs",
    "status": "pending",
    "priority": "high",
    "due_date": "2026-07-05"
  }
}
```

---

### Get All Tasks

```txt
GET /api/tasks
```

Optional filters:

```txt
GET /api/tasks?status=pending
GET /api/tasks?priority=high
GET /api/tasks?status=completed&priority=low
```

Expected Response:

```json
{
  "tasks": [
    {
      "id": 1,
      "title": "Complete backend APIs",
      "description": "Finish authentication and task APIs",
      "status": "pending",
      "priority": "high",
      "due_date": "2026-07-05"
    }
  ]
}
```

---

### Get Single Task

```txt
GET /api/tasks/:id
```

Expected Response:

```json
{
  "task": {
    "id": 1,
    "title": "Complete backend APIs",
    "description": "Finish authentication and task APIs",
    "status": "pending",
    "priority": "high",
    "due_date": "2026-07-05"
  }
}
```

---

### Update Task

```txt
PUT /api/tasks/:id
```

Request:

```json
{
  "title": "Complete full backend",
  "description": "Finish all backend APIs and testing",
  "status": "in-progress",
  "priority": "high",
  "due_date": "2026-07-06"
}
```

Expected Response:

```json
{
  "message": "Task updated successfully",
  "task": {
    "id": 1,
    "title": "Complete full backend",
    "status": "in-progress",
    "priority": "high"
  }
}
```

---

### Delete Task

```txt
DELETE /api/tasks/:id
```

Expected Response:

```json
{
  "message": "Task deleted successfully"
}
```

---

### Mark Task as Completed

```txt
PATCH /api/tasks/:id/complete
```

Expected Response:

```json
{
  "message": "Task marked as completed",
  "task": {
    "id": 1,
    "status": "completed"
  }
}
```

---

## 15. User Flow

## 15.1 Registration Flow

1. User opens web app or mobile app.
2. User clicks on Register.
3. User enters name, email, and password.
4. Frontend sends data to backend.
5. Backend validates data.
6. Backend checks if email already exists.
7. Backend hashes password.
8. Backend stores user in PostgreSQL.
9. User receives success message.
10. User can now log in.

---

## 15.2 Login Flow

1. User opens login screen.
2. User enters email and password.
3. Frontend sends login request to backend.
4. Backend verifies email and password.
5. Backend generates JWT token.
6. Frontend stores token.
7. User is redirected to dashboard.

---

## 15.3 Task Creation Flow

1. User logs in.
2. User opens task dashboard.
3. User clicks Add Task.
4. User enters task title, description, priority, and due date.
5. Frontend sends data to backend with JWT token.
6. Backend verifies token.
7. Backend saves task with logged-in user ID.
8. Task appears in user’s task list.

---

## 15.4 Task Update Flow

1. User opens task list.
2. User selects a task.
3. User edits task details.
4. Frontend sends update request.
5. Backend checks ownership.
6. Backend updates the task.
7. Updated task appears in dashboard.

---

## 15.5 Task Delete Flow

1. User selects a task.
2. User clicks delete.
3. System asks for confirmation.
4. Frontend sends delete request.
5. Backend verifies task ownership.
6. Backend deletes the task.
7. Task is removed from the list.

---

## 15.6 Web and Mobile Sync Flow

1. User logs in on web.
2. User creates a task from web.
3. User logs in on mobile using the same account.
4. Mobile app calls the same backend API.
5. The task created on web appears on mobile.
6. User marks task complete from mobile.
7. Web app shows updated task status after refresh.

---

## 16. Development Approach

The project will be developed in waves.

## Wave 1: Backend Foundation

* Node.js setup
* Express.js setup
* PostgreSQL connection
* Environment configuration
* Health check API

## Wave 2: Database Setup

* Users table
* Tasks table
* User-task relationship

## Wave 3: Authentication Backend

* Register API
* Login API
* JWT middleware
* Profile API

## Wave 4: Task Backend

* Create task API
* Get tasks API
* Update task API
* Delete task API
* Complete task API

## Wave 5: Backend Testing

* Postman testing
* Error handling testing
* JWT testing
* Database testing

## Wave 6: Web Frontend

* Next.js setup
* Auth pages
* Dashboard
* Task CRUD UI
* API integration

## Wave 7: Mobile App

* Flutter setup
* Auth screens
* Task screens
* API integration
* Local token storage

## Wave 8: Final Integration

* Web-backend integration
* Mobile-backend integration
* Same user data testing
* Final demo testing

---

## 17. Developer Responsibility

## Developer 1: Backend Developer

Developer 1 will be responsible for:

* Backend setup
* PostgreSQL database setup
* Authentication APIs
* Task APIs
* JWT middleware
* API validation
* API testing
* Backend documentation

---

## Developer 2: Frontend & Mobile Developer

Developer 2 will be responsible for:

* Next.js web frontend setup
* Web login and register pages
* Web dashboard
* Web task management UI
* Flutter mobile app setup
* Mobile login and register screens
* Mobile task management screens
* API integration on web and mobile

---

## Shared Responsibilities

Both developers will be responsible for:

* Final integration testing
* Bug fixing
* API contract checking
* Demo preparation
* Final project documentation

---

## 18. Deliverables

The final project should include the following deliverables:

## 18.1 Backend Deliverables

* Node.js backend source code
* Express.js API routes
* PostgreSQL database schema
* Authentication APIs
* Task management APIs
* JWT middleware
* Error handling
* API testing collection
* Backend README file

---

## 18.2 Web Frontend Deliverables

* Next.js web app source code
* Login page
* Register page
* Dashboard page
* Task list UI
* Add task form
* Edit task form
* Delete task option
* Complete task option
* API integration
* Responsive UI

---

## 18.3 Mobile App Deliverables

* Flutter app source code
* Splash screen
* Login screen
* Register screen
* Dashboard screen
* Task list screen
* Add task screen
* Edit task screen
* Delete task option
* Complete task option
* API integration
* Token storage

---

## 18.4 Documentation Deliverables

* Request for Proposal document
* Functional Design Document
* ERD document
* API contract document
* UAT document
* Setup guide
* Final project report

---

## 19. Validation Rules

## 19.1 User Validation

* Name is required.
* Email is required.
* Email must be unique.
* Email format must be valid.
* Password is required.
* Password should have minimum 6 characters.
* Password must be hashed before storing.

---

## 19.2 Task Validation

* Task title is required.
* Task description is optional.
* Task status must be one of:

  * pending
  * in-progress
  * completed
* Task priority must be one of:

  * low
  * medium
  * high
* Due date must be a valid date.
* User must be logged in to manage tasks.
* User can access only their own tasks.

---

## 20. Security Requirements

The system should follow basic security practices.

Security requirements include:

* Passwords must be hashed using bcrypt.
* JWT token should be used for protected APIs.
* Token should not expose password.
* Backend should validate all incoming data.
* Backend should prevent unauthorized task access.
* CORS should be configured properly.
* Error messages should not expose sensitive database details.
* Environment variables should be stored in `.env` file.
* Database credentials should not be pushed to GitHub.

---

## 21. Error Handling Requirements

The backend should return proper error messages for:

* Invalid registration data
* Duplicate email
* Invalid login credentials
* Missing token
* Invalid token
* Expired token
* Task not found
* Unauthorized task access
* Database errors
* Invalid task status
* Invalid task priority

Example error response:

```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

## 22. Testing Requirements

## 22.1 Backend Testing

Backend APIs should be tested using Postman or Thunder Client.

Test cases should include:

* Register user successfully
* Prevent duplicate email registration
* Login with valid credentials
* Reject wrong password
* Access profile with token
* Block profile without token
* Create task with token
* Block task creation without token
* Get only logged-in user tasks
* Update own task
* Prevent updating another user’s task
* Delete own task
* Mark task as completed

---

## 22.2 Web Testing

Web testing should include:

* Register page validation
* Login page validation
* Dashboard loading
* Task creation from web
* Task update from web
* Task deletion from web
* Complete task from web
* Logout from web
* Responsive UI testing

---

## 22.3 Mobile Testing

Mobile testing should include:

* App launch
* Login screen
* Register screen
* Token storage
* Dashboard loading
* Task list display
* Create task from mobile
* Update task from mobile
* Delete task from mobile
* Complete task from mobile
* App reopening with saved token

---

## 23. Acceptance Criteria

The project will be accepted when:

1. Backend server runs successfully.
2. PostgreSQL database is connected.
3. User can register successfully.
4. User can login successfully.
5. JWT authentication works.
6. User can create tasks.
7. User can view only their own tasks.
8. User can update their own tasks.
9. User can delete their own tasks.
10. User can mark tasks as completed.
11. Web app connects properly with backend.
12. Flutter app connects properly with backend.
13. Task created from web appears in mobile app.
14. Task updated from mobile appears in web app.
15. Unauthorized users cannot access protected APIs.
16. All major APIs are tested using Postman.
17. Final project is ready for demonstration.

---

## 24. Final Demo Scenario

The final demo should show the complete working system.

Demo flow:

1. Open web application.
2. Register a new user.
3. Login from web.
4. Create a task from web.
5. Open mobile application.
6. Login with the same account.
7. View the same task in mobile app.
8. Mark the task as completed from mobile.
9. Refresh web dashboard.
10. Show updated task status on web.
11. Edit the task from web.
12. View updated task on mobile.
13. Delete the task.
14. Show empty task list.

---

## 25. Assumptions

The following assumptions are considered:

* The project is a mini project.
* Only two modules are required.
* There will be only one type of user.
* Backend will be completed before frontend development.
* Web and mobile apps will use the same backend.
* PostgreSQL will be used as the main database.
* The system will run locally during development.
* Deployment is optional unless required later.
* No admin panel is required.
* No notification system is required.

---

## 26. Constraints

The project constraints are:

* Limited project scope
* Only two modules included
* Limited development team of two developers
* No advanced task collaboration
* No complex project management features
* No payment or subscription system
* No role-based access control
* No real-time notification system

---

## 27. Success Criteria

The project will be considered successful if:

* The backend is reusable for both web and mobile.
* The same user account works on both platforms.
* User tasks remain synced through the shared backend.
* The project is simple but complete.
* Code structure is clean and understandable.
* The final demo clearly shows full-stack functionality.
* The project is suitable for academic submission and portfolio presentation.

---

## 28. Conclusion

The To-Do List Management System is a simple but complete full-stack mini project. It includes a shared backend, web frontend, and mobile frontend. The backend will be built using Node.js and PostgreSQL, the web app will be built using Next.js, and the mobile app will be built using Flutter.

The project will focus only on two core modules: Authentication & User Management and Task / To-Do Management. This keeps the scope small while still demonstrating practical full-stack development, API integration, database usage, authentication, and cross-platform application development.

This RFP provides the complete foundation for planning, developing, testing, and presenting the project successfully.
