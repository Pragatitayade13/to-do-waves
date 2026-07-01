# Functional Design Document

## To-Do List Management Web & Mobile Application

---

## 1. Document Information

**Project Name:** To-Do List Management System
**Document Type:** Functional Design Document
**Project Type:** Web Application + Mobile Application
**Backend Technology:** Node.js, Express.js, PostgreSQL
**Web Frontend Technology:** Next.js
**Mobile App Technology:** Flutter
**Database:** PostgreSQL
**Project Size:** Mini Project
**Version:** 1.0

---

## 2. Purpose of the Document

The purpose of this Functional Design Document is to define how the To-Do List Management System will work from a functional point of view.

This document explains:

* What the system will do
* Which modules are included
* How users will interact with the system
* What screens are required
* What APIs are required
* What validations are required
* What database data is needed
* How web and mobile apps will use the same backend
* What will be considered as successful completion

This document is based on the approved Request for Proposal document.

---

## 3. Project Overview

The To-Do List Management System is a mini project designed to help users manage their personal daily tasks.

The system will include:

1. A **backend application** built with Node.js, Express.js, and PostgreSQL.
2. A **web application** built with Next.js.
3. A **mobile application** built with Flutter.

Both the web application and mobile application will use the same backend APIs. This means the same user account and same task data will be available on both platforms.

Example:

If a user creates a task from the web app, the same task should appear in the mobile app after login. If the user marks a task as completed from mobile, the web app should also show that updated status.

---

## 4. Project Objectives

The main objectives of this system are:

1. To allow users to register and log in securely.
2. To allow users to manage their personal tasks.
3. To provide one shared backend for web and mobile applications.
4. To store user and task data in PostgreSQL.
5. To protect task data using JWT authentication.
6. To make sure users can access only their own tasks.
7. To provide a simple and clean web interface.
8. To provide a simple and clean mobile interface.
9. To keep the project scope suitable for a mini project.
10. To demonstrate full-stack development with backend, web, and mobile integration.

---

## 5. System Scope

The system will include only two main modules:

1. **Authentication & User Module**
2. **Task / To-Do Management Module**

No additional modules will be included in this mini project.

---

## 6. In-Scope Features

The following features are included in the system:

### Authentication & User Features

* User registration
* User login
* Password hashing
* JWT token generation
* JWT-based protected routes
* User profile view
* Logout from frontend side

### Task Management Features

* Create task
* View all personal tasks
* View single task details
* Update task
* Delete task
* Mark task as completed
* Filter tasks by status
* Filter tasks by priority
* Add task due date
* Add task description

### Platform Features

* Web frontend using Next.js
* Mobile app using Flutter
* Shared backend APIs
* PostgreSQL database
* API testing using Postman or Thunder Client

---

## 7. Out-of-Scope Features

The following features are not included:

* Admin panel
* Role-based access control
* Team collaboration
* Task sharing
* Subtasks
* Comments
* File attachments
* Notifications
* Email verification
* Password reset
* Calendar integration
* Reports and analytics
* Payment integration
* AI task suggestions
* Real-time sync using sockets
* Project boards such as Kanban

---

## 8. User Roles

The system will have only one user role.

---

# 8.1 Normal User

The Normal User is the main system user.

## Permissions

The user can:

* Register an account
* Log in
* View own profile
* Create own tasks
* View own tasks
* View single own task
* Update own tasks
* Delete own tasks
* Mark own tasks as completed
* Filter own tasks

The user cannot:

* View other users’ tasks
* Update other users’ tasks
* Delete other users’ tasks
* Access protected APIs without login

---

## 9. Functional Modules

The system is divided into two modules.

---

# Module 1: Authentication & User Module

---

## 9.1 Module Purpose

The Authentication & User Module manages user identity and access control.

It allows users to create an account, log in, receive a JWT token, and access protected features of the system.

---

## 9.2 Features

| Feature ID | Feature Name       | Description                                        |
| ---------- | ------------------ | -------------------------------------------------- |
| AUTH-01    | User Registration  | Allows a new user to create an account.            |
| AUTH-02    | User Login         | Allows registered users to log in.                 |
| AUTH-03    | JWT Authentication | Generates and verifies JWT tokens.                 |
| AUTH-04    | User Profile       | Allows logged-in user to view profile details.     |
| AUTH-05    | Logout             | Allows user to remove local token from web/mobile. |

---

## 9.3 User Registration

### Description

A new user should be able to register by providing name, email, and password.

### Input Fields

| Field    | Type     | Required | Validation               |
| -------- | -------- | -------- | ------------------------ |
| Name     | Text     | Yes      | Cannot be empty          |
| Email    | Email    | Yes      | Must be valid and unique |
| Password | Password | Yes      | Minimum 6 characters     |

### User Flow

1. User opens Register screen.
2. User enters name, email, and password.
3. User clicks Register.
4. Frontend validates required fields.
5. Frontend sends request to backend.
6. Backend checks if email already exists.
7. Backend hashes password.
8. Backend stores user in PostgreSQL.
9. Backend sends success response.
10. User is redirected to Login page or Dashboard depending on implementation.

### API Used

```txt
POST /api/auth/register
```

### Success Response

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

### Error Cases

| Case            | Message                                |
| --------------- | -------------------------------------- |
| Empty name      | Name is required                       |
| Invalid email   | Valid email is required                |
| Empty password  | Password is required                   |
| Weak password   | Password must be at least 6 characters |
| Duplicate email | Email already exists                   |
| Database error  | Something went wrong                   |

### Done Criteria

* User can register successfully.
* Duplicate emails are not allowed.
* Password is saved in hashed format.
* Plain password is never returned in response.

---

## 9.4 User Login

### Description

Registered users should be able to log in using email and password.

### Input Fields

| Field    | Type     | Required | Validation      |
| -------- | -------- | -------- | --------------- |
| Email    | Email    | Yes      | Must be valid   |
| Password | Password | Yes      | Cannot be empty |

### User Flow

1. User opens Login screen.
2. User enters email and password.
3. User clicks Login.
4. Frontend validates input.
5. Frontend sends login request to backend.
6. Backend checks user by email.
7. Backend compares password using bcrypt.
8. Backend generates JWT token.
9. Backend sends user data and token.
10. Frontend stores token.
11. User is redirected to dashboard.

### API Used

```txt
POST /api/auth/login
```

### Success Response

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

### Error Cases

| Case            | Message                   |
| --------------- | ------------------------- |
| Email not found | Invalid email or password |
| Wrong password  | Invalid email or password |
| Empty email     | Email is required         |
| Empty password  | Password is required      |
| Server error    | Something went wrong      |

### Done Criteria

* User can log in successfully.
* JWT token is generated.
* Invalid credentials are rejected.
* Web and mobile apps can use the same login API.

---

## 9.5 JWT Authentication

### Description

JWT authentication will protect private APIs.

After login, the frontend must send the JWT token in the request header while calling protected APIs.

### Header Format

```txt
Authorization: Bearer jwt_token_here
```

### Protected APIs

```txt
GET    /api/auth/profile
POST   /api/tasks
GET    /api/tasks
GET    /api/tasks/:id
PUT    /api/tasks/:id
DELETE /api/tasks/:id
PATCH  /api/tasks/:id/complete
```

### Backend Flow

1. Backend receives API request.
2. Auth middleware checks Authorization header.
3. Middleware extracts token.
4. Middleware verifies token.
5. Middleware reads user ID from token.
6. Backend allows request if token is valid.
7. Backend blocks request if token is missing or invalid.

### Error Cases

| Case          | Message                      |
| ------------- | ---------------------------- |
| Missing token | Access denied. Token missing |
| Invalid token | Invalid token                |
| Expired token | Token expired                |
| Deleted user  | User not found               |

### Done Criteria

* Protected APIs are blocked without token.
* Protected APIs work with valid token.
* User ID is available in protected controllers.

---

## 9.6 User Profile

### Description

Logged-in users should be able to view their profile details.

### API Used

```txt
GET /api/auth/profile
```

### Header

```txt
Authorization: Bearer jwt_token_here
```

### Response

```json
{
  "user": {
    "id": 1,
    "name": "Pragati",
    "email": "pragati@example.com"
  }
}
```

### Done Criteria

* Logged-in user can view profile.
* Password is not returned.
* Invalid token cannot access profile.

---

## 9.7 Logout

### Description

Logout will be handled on the frontend side.

The frontend will remove the stored JWT token and redirect the user to the login screen.

### Web Logout

* Remove token from localStorage.
* Redirect user to login page.

### Mobile Logout

* Remove token from SharedPreferences.
* Redirect user to login screen.

### Done Criteria

* Token is removed.
* User cannot access dashboard after logout.
* User is redirected to login screen.

---

# Module 2: Task / To-Do Management Module

---

## 10.1 Module Purpose

The Task / To-Do Management Module allows users to manage their personal tasks.

Each task belongs to one user. A user can only access their own tasks.

---

## 10.2 Features

| Feature ID | Feature Name     | Description                              |
| ---------- | ---------------- | ---------------------------------------- |
| TASK-01    | Create Task      | Allows user to add a new task.           |
| TASK-02    | View Tasks       | Shows all tasks of logged-in user.       |
| TASK-03    | View Single Task | Shows details of one task.               |
| TASK-04    | Update Task      | Allows user to edit task details.        |
| TASK-05    | Delete Task      | Allows user to delete a task.            |
| TASK-06    | Mark Complete    | Allows user to mark a task as completed. |
| TASK-07    | Filter Tasks     | Allows filtering by status and priority. |

---

## 10.3 Task Data Fields

| Field       | Type      | Required | Description                     |
| ----------- | --------- | -------- | ------------------------------- |
| id          | Number    | Auto     | Unique task ID                  |
| user_id     | Number    | Auto     | Logged-in user ID               |
| title       | Text      | Yes      | Task title                      |
| description | Text      | No       | Task details                    |
| status      | Text      | Yes      | pending, in-progress, completed |
| priority    | Text      | Yes      | low, medium, high               |
| due_date    | Date      | No       | Task due date                   |
| created_at  | Timestamp | Auto     | Task creation time              |
| updated_at  | Timestamp | Auto     | Task update time                |

---

## 10.4 Create Task

### Description

Logged-in users should be able to create a new task.

### Input Fields

| Field       | Type     | Required | Validation        |
| ----------- | -------- | -------- | ----------------- |
| Title       | Text     | Yes      | Cannot be empty   |
| Description | Text     | No       | Optional          |
| Priority    | Dropdown | No       | low, medium, high |
| Due Date    | Date     | No       | Valid date        |

### Default Values

| Field      | Default Value     |
| ---------- | ----------------- |
| Status     | pending           |
| Priority   | medium            |
| Created At | Current timestamp |
| Updated At | Current timestamp |

### User Flow

1. User logs in.
2. User opens dashboard or task list.
3. User clicks Add Task.
4. User enters task details.
5. User submits task.
6. Frontend sends request with JWT token.
7. Backend verifies token.
8. Backend saves task with logged-in user ID.
9. Task appears in user task list.

### API Used

```txt
POST /api/tasks
```

### Request

```json
{
  "title": "Complete backend APIs",
  "description": "Finish authentication and task APIs",
  "priority": "high",
  "due_date": "2026-07-05"
}
```

### Response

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

### Error Cases

| Case             | Message                |
| ---------------- | ---------------------- |
| Missing token    | Access denied          |
| Empty title      | Task title is required |
| Invalid priority | Invalid priority value |
| Invalid due date | Invalid due date       |
| Server error     | Something went wrong   |

### Done Criteria

* Logged-in user can create task.
* Task is saved with correct user ID.
* Task title is required.
* Unauthorized user cannot create task.

---

## 10.5 View All Tasks

### Description

Logged-in users should be able to view their own tasks.

### API Used

```txt
GET /api/tasks
```

### Optional Filters

```txt
GET /api/tasks?status=pending
GET /api/tasks?priority=high
GET /api/tasks?status=completed&priority=low
```

### User Flow

1. User logs in.
2. User opens dashboard.
3. Frontend sends GET request with JWT token.
4. Backend verifies token.
5. Backend fetches tasks for logged-in user only.
6. Backend returns task list.
7. Frontend displays tasks.

### Response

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

### Display Rules

Tasks should display:

* Task title
* Description
* Status
* Priority
* Due date
* Edit button
* Delete button
* Complete button

### Empty State

If no tasks exist, show:

```txt
No tasks found. Create your first task.
```

### Error Cases

| Case           | Message              |
| -------------- | -------------------- |
| Missing token  | Access denied        |
| Invalid token  | Invalid token        |
| No tasks       | No tasks found       |
| Invalid filter | Invalid filter value |

### Done Criteria

* User sees only their own tasks.
* Empty state appears when no task exists.
* Filters work properly.
* Another user’s tasks are never shown.

---

## 10.6 View Single Task

### Description

Logged-in users should be able to view details of one task.

### API Used

```txt
GET /api/tasks/:id
```

### User Flow

1. User opens task list.
2. User selects a task.
3. Frontend sends request with task ID.
4. Backend verifies token.
5. Backend checks task ownership.
6. Backend returns task details.

### Response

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

### Error Cases

| Case                         | Message             |
| ---------------------------- | ------------------- |
| Task not found               | Task not found      |
| Task belongs to another user | Unauthorized access |
| Missing token                | Access denied       |

### Done Criteria

* User can view own task details.
* User cannot view another user’s task.
* Invalid task ID returns proper error.

---

## 10.7 Update Task

### Description

Logged-in users should be able to update their own task.

### Editable Fields

| Field       | Editable |
| ----------- | -------- |
| Title       | Yes      |
| Description | Yes      |
| Status      | Yes      |
| Priority    | Yes      |
| Due Date    | Yes      |

### API Used

```txt
PUT /api/tasks/:id
```

### Request

```json
{
  "title": "Complete full backend",
  "description": "Finish all backend APIs and testing",
  "status": "in-progress",
  "priority": "high",
  "due_date": "2026-07-06"
}
```

### User Flow

1. User opens task list.
2. User clicks Edit.
3. Edit form opens with existing task details.
4. User updates fields.
5. User clicks Save.
6. Frontend sends update request with JWT token.
7. Backend verifies token.
8. Backend checks task ownership.
9. Backend updates task.
10. Updated task appears in list.

### Validation Rules

* Title cannot be empty.
* Status must be pending, in-progress, or completed.
* Priority must be low, medium, or high.
* Due date must be valid if provided.

### Error Cases

| Case                     | Message                |
| ------------------------ | ---------------------- |
| Empty title              | Task title is required |
| Invalid status           | Invalid status value   |
| Invalid priority         | Invalid priority value |
| Task not found           | Task not found         |
| Unauthorized task access | Unauthorized access    |

### Done Criteria

* User can update own task.
* User cannot update another user’s task.
* Updated data is saved in PostgreSQL.
* Updated task appears correctly on web and mobile.

---

## 10.8 Delete Task

### Description

Logged-in users should be able to delete their own task.

### API Used

```txt
DELETE /api/tasks/:id
```

### User Flow

1. User opens task list.
2. User clicks Delete.
3. Confirmation popup appears.
4. User confirms delete.
5. Frontend sends delete request.
6. Backend verifies token.
7. Backend checks task ownership.
8. Backend deletes task.
9. Task is removed from list.

### Response

```json
{
  "message": "Task deleted successfully"
}
```

### Error Cases

| Case                | Message              |
| ------------------- | -------------------- |
| Task not found      | Task not found       |
| Unauthorized access | Unauthorized access  |
| Missing token       | Access denied        |
| Server error        | Something went wrong |

### Done Criteria

* User can delete own task.
* User cannot delete another user’s task.
* Deleted task is removed from database.
* Task list refreshes after deletion.

---

## 10.9 Mark Task as Completed

### Description

Users should be able to quickly mark a task as completed.

### API Used

```txt
PATCH /api/tasks/:id/complete
```

### User Flow

1. User opens task list.
2. User clicks Mark Complete.
3. Frontend sends request.
4. Backend verifies token.
5. Backend checks task ownership.
6. Backend updates status to completed.
7. Task status changes in frontend.

### Response

```json
{
  "message": "Task marked as completed",
  "task": {
    "id": 1,
    "status": "completed"
  }
}
```

### Error Cases

| Case                | Message                   |
| ------------------- | ------------------------- |
| Task not found      | Task not found            |
| Unauthorized access | Unauthorized access       |
| Already completed   | Task is already completed |
| Missing token       | Access denied             |

### Done Criteria

* Task status changes to completed.
* Only task owner can complete task.
* Web and mobile both show updated status.

---

## 10.10 Filter Tasks

### Description

Users should be able to filter tasks by status and priority.

### Filter Options

## Status Filter

```txt
all
pending
in-progress
completed
```

## Priority Filter

```txt
all
low
medium
high
```

### API Examples

```txt
GET /api/tasks?status=pending
GET /api/tasks?priority=high
GET /api/tasks?status=completed&priority=low
```

### User Flow

1. User opens task list.
2. User selects filter value.
3. Frontend sends filtered request.
4. Backend returns matching tasks.
5. Frontend displays filtered tasks.

### Done Criteria

* Status filter works.
* Priority filter works.
* Combined filters work.
* Invalid filters return proper error.

---

## 11. Screen Design Requirements

---

# 11.1 Web Application Screens

The Next.js web application should include the following screens:

## 11.1.1 Register Page

### Route

```txt
/register
```

### UI Elements

* Name input
* Email input
* Password input
* Register button
* Link to login page
* Error message area
* Success message area

### Functionality

* Validate input
* Call register API
* Show error or success message
* Redirect to login or dashboard

---

## 11.1.2 Login Page

### Route

```txt
/login
```

### UI Elements

* Email input
* Password input
* Login button
* Link to register page
* Error message area

### Functionality

* Validate input
* Call login API
* Store JWT token in localStorage
* Redirect to dashboard

---

## 11.1.3 Dashboard Page

### Route

```txt
/dashboard
```

### UI Elements

* Welcome message
* Task count
* Pending task count
* Completed task count
* Add task button
* Task list preview
* Logout button

### Functionality

* Check token
* Fetch user profile
* Fetch tasks
* Show task summary
* Redirect unauthenticated user to login

---

## 11.1.4 Task List Page

### Route

```txt
/tasks
```

### UI Elements

* Task cards/table
* Status filter
* Priority filter
* Add task button
* Edit button
* Delete button
* Mark complete button
* Empty state
* Loading state

### Functionality

* Fetch task list
* Apply filters
* Delete task
* Mark task complete
* Navigate to edit task

---

## 11.1.5 Add/Edit Task Form

### Route

```txt
/tasks/new
/tasks/:id/edit
```

### UI Elements

* Title input
* Description textarea
* Priority dropdown
* Status dropdown
* Due date picker
* Save button
* Cancel button

### Functionality

* Create new task
* Update existing task
* Validate task title
* Show success/error message

---

## 11.1.6 Profile Page

### Route

```txt
/profile
```

### UI Elements

* User name
* User email
* Account created date
* Logout button

### Functionality

* Fetch profile using JWT token
* Display user details
* Hide password

---

# 11.2 Flutter Mobile App Screens

The Flutter mobile application should include the following screens:

## 11.2.1 Splash Screen

### Purpose

Show app branding and check login status.

### Functionality

* Check stored token
* Navigate to dashboard if token exists
* Navigate to login if token does not exist

---

## 11.2.2 Register Screen

### UI Elements

* Name field
* Email field
* Password field
* Register button
* Login link
* Error message

### Functionality

* Validate fields
* Call register API
* Show success message
* Navigate to login screen

---

## 11.2.3 Login Screen

### UI Elements

* Email field
* Password field
* Login button
* Register link
* Error message

### Functionality

* Validate fields
* Call login API
* Store JWT token using SharedPreferences
* Navigate to dashboard

---

## 11.2.4 Dashboard Screen

### UI Elements

* Welcome text
* Total tasks count
* Pending tasks count
* Completed tasks count
* Recent tasks
* Floating add button
* Logout option

### Functionality

* Fetch user tasks
* Show task summary
* Navigate to task list
* Navigate to add task

---

## 11.2.5 Task List Screen

### UI Elements

* Task cards
* Status badge
* Priority badge
* Due date
* Pull to refresh
* Filter option
* Edit icon
* Delete icon
* Complete checkbox/button

### Functionality

* Fetch tasks
* Apply filters
* Mark complete
* Delete task
* Open edit task screen

---

## 11.2.6 Add/Edit Task Screen

### UI Elements

* Title input
* Description input
* Priority dropdown
* Status dropdown
* Due date picker
* Save button
* Cancel button

### Functionality

* Create task
* Update task
* Validate input
* Show success/error message

---

## 11.2.7 Profile Screen

### UI Elements

* User name
* User email
* Logout button

### Functionality

* Fetch user profile
* Display profile
* Logout user

---

## 12. API Functional Design

---

## 12.1 API Base URL

For local backend:

```txt
http://localhost:5000/api
```

For mobile testing, localhost should not be used directly. The local system IP address should be used.

Example:

```txt
http://192.168.1.5:5000/api
```

---

## 12.2 API List

## Health API

```txt
GET /api/health
```

## Auth APIs

```txt
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile
```

## Task APIs

```txt
POST   /api/tasks
GET    /api/tasks
GET    /api/tasks/:id
PUT    /api/tasks/:id
DELETE /api/tasks/:id
PATCH  /api/tasks/:id/complete
```

---

## 13. Database Functional Design

---

## 13.1 Users Table

The users table stores registered user details.

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Field Description

| Field      | Description                |
| ---------- | -------------------------- |
| id         | Unique user ID             |
| name       | User full name             |
| email      | User email address         |
| password   | Hashed password            |
| created_at | Account creation timestamp |

---

## 13.2 Tasks Table

The tasks table stores user task details.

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

### Field Description

| Field       | Description             |
| ----------- | ----------------------- |
| id          | Unique task ID          |
| user_id     | Owner user ID           |
| title       | Task title              |
| description | Task description        |
| status      | Task current status     |
| priority    | Task priority           |
| due_date    | Task due date           |
| created_at  | Task creation timestamp |
| updated_at  | Task update timestamp   |

---

## 13.3 Relationship

One user can have many tasks.

```txt
User 1 -------- many Tasks
```

If a user is deleted, all tasks of that user should also be deleted.

---

## 14. Validation Design

---

## 14.1 User Validation

| Field    | Rule                           |
| -------- | ------------------------------ |
| Name     | Required                       |
| Email    | Required, valid format, unique |
| Password | Required, minimum 6 characters |

---

## 14.2 Task Validation

| Field       | Rule                            |
| ----------- | ------------------------------- |
| Title       | Required                        |
| Description | Optional                        |
| Status      | pending, in-progress, completed |
| Priority    | low, medium, high               |
| Due Date    | Optional, valid date            |

---

## 15. Security Design

The system should follow these security rules:

1. Passwords must be hashed before saving.
2. Plain passwords must never be returned in API responses.
3. JWT token must be used for protected APIs.
4. Backend must verify token before task operations.
5. Each task must be linked to a user ID.
6. Users must access only their own tasks.
7. Environment variables must be stored in `.env`.
8. Database credentials must not be committed to GitHub.
9. Backend error messages should not expose sensitive database details.
10. CORS should allow only required frontend origins.

---

## 16. Error Handling Design

The backend should return consistent error responses.

### Standard Error Response

```json
{
  "success": false,
  "message": "Error message here"
}
```

### Standard Success Response

```json
{
  "success": true,
  "message": "Success message here",
  "data": {}
}
```

### Common Error Messages

| Situation                | Message                      |
| ------------------------ | ---------------------------- |
| Missing required field   | Required field is missing    |
| Duplicate email          | Email already exists         |
| Invalid login            | Invalid email or password    |
| Missing token            | Access denied. Token missing |
| Invalid token            | Invalid token                |
| Task not found           | Task not found               |
| Unauthorized task access | Unauthorized access          |
| Server error             | Something went wrong         |

---

## 17. Web and Mobile Sync Design

Because the web app and mobile app use the same backend and database, data will stay synced through API calls.

### Sync Example

1. User creates task from web.
2. Task is saved in PostgreSQL.
3. User opens mobile app.
4. Mobile app calls `GET /api/tasks`.
5. Same task appears in mobile.
6. User marks task completed from mobile.
7. Backend updates PostgreSQL.
8. Web app refreshes task list.
9. Web app shows task as completed.

### Important Rule

There is no separate database for web and mobile. Both platforms must use the same backend APIs and PostgreSQL database.

---

## 18. Development Waves

---

## Wave 1: Backend Foundation

### Deliverables

* Node.js backend setup
* Express server
* PostgreSQL connection
* Environment variables
* Health check API
* CORS setup

### Done Criteria

* Backend server runs successfully.
* Database connects successfully.
* `/api/health` works.

---

## Wave 2: Database Setup

### Deliverables

* Users table
* Tasks table
* User-task relation

### Done Criteria

* Tables are created.
* Foreign key relationship works.
* Task belongs to a user.

---

## Wave 3: Authentication Backend

### Deliverables

* Register API
* Login API
* JWT token generation
* Auth middleware
* Profile API

### Done Criteria

* User can register.
* User can log in.
* JWT token works.
* Protected APIs are blocked without token.

---

## Wave 4: Task Backend

### Deliverables

* Create task API
* Get all tasks API
* Get single task API
* Update task API
* Delete task API
* Complete task API
* Task filter API

### Done Criteria

* Task CRUD works.
* User sees only own tasks.
* Filters work.
* Unauthorized access is blocked.

---

## Wave 5: Backend Testing

### Deliverables

* Postman collection
* API testing report
* Error handling verification

### Done Criteria

* All APIs tested successfully.
* JWT testing completed.
* Database testing completed.

---

## Wave 6: Web Frontend

### Deliverables

* Next.js setup
* Register page
* Login page
* Dashboard page
* Task list page
* Add/Edit task forms
* API integration
* Responsive UI

### Done Criteria

* Web app connects to backend.
* User can log in from web.
* User can manage tasks from web.

---

## Wave 7: Mobile App

### Deliverables

* Flutter setup
* Splash screen
* Register screen
* Login screen
* Dashboard screen
* Task list screen
* Add/Edit task screen
* API integration
* Token storage

### Done Criteria

* Mobile app connects to backend.
* User can log in from mobile.
* User can manage tasks from mobile.

---

## Wave 8: Final Integration

### Deliverables

* Web-backend integration
* Mobile-backend integration
* Final sync testing
* Demo-ready system

### Done Criteria

* Same account works on web and mobile.
* Task created from web appears on mobile.
* Task updated from mobile appears on web.
* Project is ready for final demonstration.

---

## 19. Developer Responsibilities

---

## Developer 1: Backend Developer

Responsible for:

* Backend setup
* Database setup
* Auth APIs
* Task APIs
* JWT middleware
* API testing
* Backend documentation
* Integration support

---

## Developer 2: Frontend and Mobile Developer

Responsible for:

* Next.js web frontend
* Flutter mobile app
* Web UI screens
* Mobile UI screens
* API integration
* Token storage
* Frontend validation
* Integration testing

---

## Shared Responsibilities

Both developers will handle:

* Final testing
* Bug fixing
* API contract verification
* Demo preparation
* Documentation support

---

## 20. Functional Requirements

---

## Authentication Requirements

| ID    | Requirement                                                     |
| ----- | --------------------------------------------------------------- |
| FR-01 | User should be able to register with name, email, and password. |
| FR-02 | User email should be unique.                                    |
| FR-03 | Password should be stored in hashed format.                     |
| FR-04 | User should be able to log in with email and password.          |
| FR-05 | System should generate JWT token after login.                   |
| FR-06 | Protected APIs should require valid JWT token.                  |
| FR-07 | User should be able to view own profile.                        |
| FR-08 | User should be able to log out from web and mobile.             |

---

## Task Requirements

| ID    | Requirement                                                     |
| ----- | --------------------------------------------------------------- |
| FR-09 | Logged-in user should be able to create a task.                 |
| FR-10 | Logged-in user should be able to view own tasks.                |
| FR-11 | Logged-in user should be able to view single own task.          |
| FR-12 | Logged-in user should be able to update own task.               |
| FR-13 | Logged-in user should be able to delete own task.               |
| FR-14 | Logged-in user should be able to mark task as completed.        |
| FR-15 | User should be able to filter tasks by status.                  |
| FR-16 | User should be able to filter tasks by priority.                |
| FR-17 | Task title should be required.                                  |
| FR-18 | Task priority should support low, medium, and high.             |
| FR-19 | Task status should support pending, in-progress, and completed. |
| FR-20 | Task should support optional description and due date.          |

---

## 21. Non-Functional Requirements

| ID     | Requirement                                                  |
| ------ | ------------------------------------------------------------ |
| NFR-01 | Backend should be reusable for both web and mobile.          |
| NFR-02 | APIs should return proper success and error responses.       |
| NFR-03 | Web app should be responsive.                                |
| NFR-04 | Mobile app should be easy to use.                            |
| NFR-05 | Passwords should be secure.                                  |
| NFR-06 | Code should be clean and structured.                         |
| NFR-07 | Database should maintain proper relationships.               |
| NFR-08 | Unauthorized access should be prevented.                     |
| NFR-09 | System should be suitable for mini project demonstration.    |
| NFR-10 | API testing should be completed before frontend integration. |

---

## 22. Final Demo Flow

The final demo should show:

1. User registration from web.
2. User login from web.
3. Task creation from web.
4. User login from mobile with same account.
5. Same task visible on mobile.
6. Task marked complete from mobile.
7. Updated status visible on web.
8. Task edited from web.
9. Updated task visible on mobile.
10. Task deleted from mobile or web.
11. Empty task list displayed.

---

## 23. Acceptance Criteria

The system will be accepted when:

1. Backend server runs successfully.
2. PostgreSQL database is connected.
3. User registration works.
4. User login works.
5. JWT authentication works.
6. User profile API works.
7. Task creation works.
8. Task listing works.
9. Single task view works.
10. Task update works.
11. Task delete works.
12. Mark task complete works.
13. Task filters work.
14. Web frontend connects to backend.
15. Flutter app connects to backend.
16. Same data appears on web and mobile.
17. Unauthorized task access is blocked.
18. All core APIs are tested.
19. Final project is ready for presentation.

---

## 24. Conclusion

This Functional Design Document defines the complete functional behavior of the To-Do List Management Web and Mobile Application.

The system is intentionally limited to two modules: Authentication & User Management and Task / To-Do Management. This makes the project suitable for a mini project while still demonstrating important full-stack concepts such as backend API development, PostgreSQL database design, JWT authentication, Next.js web frontend, Flutter mobile app, and shared backend integration.

The backend will be developed first, followed by the web frontend and mobile app. Both frontend platforms will use the same backend APIs and the same PostgreSQL database, ensuring consistent data across web and mobile.
