# Combined Frontend + Backend Wave-Wise Vertical Slices

## To-Do List Management Web Application

---

## 1. Project Summary

**Project Name:** To-Do List Management System
**Project Type:** Web Application
**Frontend:** Next.js
**Backend:** Node.js + Express.js
**Database:** PostgreSQL
**Development Device:** Single PC
**Project Size:** Mini Project

The project contains only two main modules:

1. Authentication & User Module
2. Task / To-Do Management Module

Since you are using a **single PC**, both frontend and backend will run locally on the same machine.

---

## 2. Local Development Setup

```txt
Backend URL: http://localhost:5000
Frontend URL: http://localhost:3000
Database: PostgreSQL localhost:5432
```

Frontend will call backend using:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

# Final Wave Structure

```txt
Wave 1: Project Setup and Local Environment
Wave 2: Database Schema and Backend Connection
Wave 3: Authentication Module
Wave 4: Task Management Module
Wave 5: Frontend Dashboard and Task UI
Wave 6: API Integration and Testing
Wave 7: UAT, Bug Fixing, and Final Demo
```

---

# Wave 1: Project Setup and Local Environment

---

## Vertical Slice 1.1: Full Project Folder Setup

### Goal

Create one clean project structure containing both frontend and backend.

### Module

Project Foundation

### Business Logic

The project should be easy to run on a single PC. The frontend and backend will be separate folders but inside one main project folder.

### Recommended Folder Structure

```txt
todo-management-system/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   └── task.controller.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── task.routes.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   └── error.middleware.js
│   │   ├── utils/
│   │   │   └── generateToken.js
│   │   └── server.js
│   │
│   ├── .env
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── services/
│   │   └── api.js
│   ├── .env.local
│   └── package.json
│
└── README.md
```

### Use Cases

* Developer can run backend separately.
* Developer can run frontend separately.
* Frontend can call backend locally.
* Project is easy to understand and submit.

### Commands

```bash
mkdir todo-management-system
cd todo-management-system

mkdir backend
mkdir frontend
```

### Test Cases

| Test Case                | Expected Result           |
| ------------------------ | ------------------------- |
| Main folder created      | Project root exists       |
| Backend folder created   | Backend code can be added |
| Frontend folder created  | Next.js app can be added  |
| Folder structure checked | Clean separation exists   |

### Done Criteria

* Main project folder is ready.
* Backend and frontend folders are separated.
* Project is ready for setup.

---

## Vertical Slice 1.2: Backend Setup

### Goal

Set up Node.js + Express backend.

### Module

Backend Foundation

### Business Logic

The backend will handle API requests, authentication, task logic, PostgreSQL queries, validation, and error responses.

### Use Cases

* Start backend server.
* Check backend health.
* Allow frontend requests using CORS.
* Prepare backend for database connection.

### Packages Needed

```bash
npm init -y
npm install express cors dotenv pg bcryptjs jsonwebtoken
npm install nodemon --save-dev
```

### API

```txt
GET /api/health
```

### Sample Response

```json
{
  "success": true,
  "message": "Backend server is running"
}
```

### Backend `.env`

```env
PORT=5000
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/todo_management_db
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

### Backend Script

```json
{
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js"
  }
}
```

### API Integration Testing

| Test Case       | Method            | Expected Result           |
| --------------- | ----------------- | ------------------------- |
| Start backend   | `npm run dev`     | Backend runs on port 5000 |
| Health API      | GET `/api/health` | Success response          |
| Wrong API route | GET `/api/wrong`  | 404 response              |

### Edge Cases

* Port 5000 already in use.
* Missing `.env`.
* CORS not configured.
* Server file path incorrect.

### Done Criteria

* Backend server runs.
* Health API works.
* CORS is enabled.
* Backend is ready for PostgreSQL.

---

## Vertical Slice 1.3: Frontend Setup

### Goal

Set up Next.js frontend.

### Module

Frontend Foundation

### Business Logic

The frontend will provide screens for registration, login, dashboard, task list, add task, edit task, and profile.

### Use Cases

* User opens web app.
* User registers.
* User logs in.
* User manages tasks.

### Commands

```bash
cd frontend
npx create-next-app@latest .
npm run dev
```

### Frontend Environment

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Frontend Routes

```txt
/register
/login
/dashboard
/tasks
/tasks/new
/tasks/[id]/edit
/profile
```

### API Service File

```txt
frontend/services/api.js
```

### Test Cases

| Test Case               | Expected Result           |
| ----------------------- | ------------------------- |
| Run frontend            | App runs on port 3000     |
| Open homepage           | Page loads                |
| Add env variable        | API URL available         |
| Call backend health API | Backend response received |

### Edge Cases

* Frontend port already in use.
* Backend URL wrong.
* CORS issue.
* Environment variable not loaded.

### Done Criteria

* Next.js app runs.
* Basic routes are planned.
* API base URL is configured.
* Frontend can call backend.

---

# Wave 2: Database Schema and Backend Connection

---

## Vertical Slice 2.1: PostgreSQL Database Setup

### Goal

Create PostgreSQL database and connect it with backend.

### Module

Database Foundation

### Business Logic

All user and task data must be stored in PostgreSQL. Backend should not store data in memory.

### Database Name

```txt
todo_management_db
```

### Use Cases

* Backend connects to database.
* Backend can run SQL queries.
* Auth APIs can store users.
* Task APIs can store tasks.

### Database Command

```sql
CREATE DATABASE todo_management_db;
```

### Backend DB Connection

File:

```txt
backend/src/config/db.js
```

### API

Optional DB health API:

```txt
GET /api/health/db
```

### Sample Response

```json
{
  "success": true,
  "message": "Database connected successfully"
}
```

### API Integration Testing

| Test Case              | Expected Result        |
| ---------------------- | ---------------------- |
| Correct DB credentials | Connection successful  |
| Wrong DB password      | Connection failed      |
| PostgreSQL stopped     | Backend shows DB error |
| DB health route        | Success response       |

### Edge Cases

* PostgreSQL not running.
* Wrong database name.
* Wrong password.
* Port 5432 issue.
* DATABASE_URL missing.

### Done Criteria

* Database exists.
* Backend connects to PostgreSQL.
* DB connection is reusable.

---

## Vertical Slice 2.2: Users Table Schema

### Goal

Create users table for authentication.

### Module

Authentication & User Module

### Business Logic

Every user must register with a unique email. Password must be stored in hashed format.

### Data Schema

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Use Cases

* User registers.
* User logs in.
* User profile is shown.
* User ID is used for task ownership.

### API Dependency

```txt
POST /api/auth/register
POST /api/auth/login
GET /api/auth/profile
```

### Validation Rules

| Field      | Rule                           |
| ---------- | ------------------------------ |
| name       | Required                       |
| email      | Required, unique, valid format |
| password   | Required, minimum 6 characters |
| created_at | Auto-generated                 |

### Test Cases

| Test Case               | Expected Result |
| ----------------------- | --------------- |
| Insert valid user       | User saved      |
| Insert duplicate email  | Rejected        |
| Insert without name     | Rejected        |
| Insert without email    | Rejected        |
| Insert without password | Rejected        |

### Edge Cases

* Duplicate email.
* Empty name.
* Invalid email.
* Password saved without hashing.
* Very long email.

### Done Criteria

* Users table exists.
* Unique email works.
* Table supports auth APIs.

---

## Vertical Slice 2.3: Tasks Table Schema

### Goal

Create tasks table for task management.

### Module

Task / To-Do Management Module

### Business Logic

Every task must belong to one logged-in user. A user can create many tasks, but cannot access another user’s tasks.

### Data Schema

```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'pending',
  priority VARCHAR(20) DEFAULT 'medium',
  due_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT check_task_status
  CHECK (status IN ('pending', 'in-progress', 'completed')),

  CONSTRAINT check_task_priority
  CHECK (priority IN ('low', 'medium', 'high'))
);
```

### Relationship

```txt
users.id 1 -------- many tasks.user_id
```

### Use Cases

* User creates task.
* User views own tasks.
* User updates own task.
* User deletes own task.
* User marks task completed.

### API Dependency

```txt
POST /api/tasks
GET /api/tasks
GET /api/tasks/:id
PUT /api/tasks/:id
DELETE /api/tasks/:id
PATCH /api/tasks/:id/complete
```

### Validation Rules

| Field    | Rule                            |
| -------- | ------------------------------- |
| user_id  | Required, valid user            |
| title    | Required                        |
| status   | pending, in-progress, completed |
| priority | low, medium, high               |
| due_date | Optional valid date             |

### Test Cases

| Test Case               | Expected Result       |
| ----------------------- | --------------------- |
| Insert valid task       | Task saved            |
| Insert without title    | Rejected              |
| Insert invalid status   | Rejected              |
| Insert invalid priority | Rejected              |
| Delete user             | Related tasks deleted |

### Edge Cases

* Task created without user.
* Invalid priority.
* Invalid status.
* Wrong due date.
* User deleted but tasks remain.

### Done Criteria

* Tasks table exists.
* Foreign key works.
* Ownership is supported.
* Constraints work.

---

# Wave 3: Authentication Module

---

## Vertical Slice 3.1: Backend Register API + Frontend Register Page

### Goal

Allow user to register from web.

### Module

Authentication & User Module

### Business Logic

User should create account using name, email, and password. Backend validates data, hashes password, and stores user in PostgreSQL.

### Use Cases

* New user registers.
* Duplicate email is blocked.
* Weak password is rejected.
* Success message shown on frontend.

### Frontend Route

```txt
/register
```

### Backend API

```txt
POST /api/auth/register
```

### Request Body

```json
{
  "name": "Pragati Tayade",
  "email": "pragati@example.com",
  "password": "123456"
}
```

### Success Response

```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "Pragati Tayade",
    "email": "pragati@example.com"
  }
}
```

### Data Schema Used

```txt
users table
```

### Backend Logic

* Validate name.
* Validate email.
* Validate password.
* Check duplicate email.
* Hash password with bcrypt.
* Insert user into database.
* Return user without password.

### Frontend Logic

* Show register form.
* Validate fields.
* Call register API.
* Show success or error message.
* Redirect to login after success.

### API Integration Testing

| Test Case                         | Expected Result    |
| --------------------------------- | ------------------ |
| Register valid user from frontend | User saved in DB   |
| Register duplicate email          | Error shown        |
| Empty form submit                 | Validation shown   |
| Weak password                     | Error shown        |
| Check database                    | Password is hashed |

### Edge Cases

* Backend not running.
* Duplicate email.
* Invalid email format.
* Password too short.
* API response not handled.

### Done Criteria

* Register page works.
* Register API works.
* User saved in PostgreSQL.
* Password is hashed.
* Duplicate email is blocked.

---

## Vertical Slice 3.2: Backend Login API + Frontend Login Page

### Goal

Allow user to login from web.

### Module

Authentication & User Module

### Business Logic

Registered user should log in using email and password. Backend verifies credentials and returns JWT token. Frontend stores token.

### Use Cases

* User logs in successfully.
* Wrong password is rejected.
* Unknown email is rejected.
* JWT token is stored in browser.

### Frontend Route

```txt
/login
```

### Backend API

```txt
POST /api/auth/login
```

### Request Body

```json
{
  "email": "pragati@example.com",
  "password": "123456"
}
```

### Success Response

```json
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "name": "Pragati Tayade",
    "email": "pragati@example.com"
  }
}
```

### Data Schema Used

```txt
users table
```

### Backend Logic

* Validate email and password.
* Find user by email.
* Compare password with bcrypt.
* Generate JWT token.
* Return token and user details.

### Frontend Logic

* Show login form.
* Call login API.
* Store JWT token in localStorage.
* Store user data if needed.
* Redirect to dashboard.

### API Integration Testing

| Test Case          | Expected Result  |
| ------------------ | ---------------- |
| Login valid user   | Token saved      |
| Wrong password     | Error shown      |
| Unknown email      | Error shown      |
| Empty fields       | Validation shown |
| Check localStorage | Token exists     |

### Edge Cases

* JWT secret missing.
* Password compare fails.
* Token not saved.
* Backend down.
* Login response format changed.

### Done Criteria

* Login API works.
* Login page works.
* Token is saved.
* User redirects to dashboard.

---

## Vertical Slice 3.3: JWT Middleware + Protected Web Routes

### Goal

Protect backend APIs and frontend private pages.

### Module

Authentication & User Module

### Business Logic

Dashboard, profile, and task pages must only be accessible to logged-in users.

### Protected Frontend Routes

```txt
/dashboard
/tasks
/tasks/new
/tasks/[id]/edit
/profile
```

### Protected Backend APIs

```txt
GET /api/auth/profile
POST /api/tasks
GET /api/tasks
GET /api/tasks/:id
PUT /api/tasks/:id
DELETE /api/tasks/:id
PATCH /api/tasks/:id/complete
```

### Header Format

```txt
Authorization: Bearer jwt_token_here
```

### Backend Logic

* Read token from Authorization header.
* Verify JWT.
* Extract user ID.
* Attach user ID to request.
* Continue request if valid.
* Block request if invalid.

### Frontend Logic

* Check token in localStorage.
* Redirect to login if token missing.
* Attach token to API requests.
* Logout clears token.

### API Integration Testing

| Test Case                        | Expected Result   |
| -------------------------------- | ----------------- |
| Open dashboard without token     | Redirect to login |
| Call protected API without token | Access denied     |
| Call protected API with token    | Request allowed   |
| Invalid token                    | Error/redirect    |
| Logout then open dashboard       | Redirect to login |

### Edge Cases

* Token expired.
* Token manually changed.
* Token exists but backend rejects.
* User deleted after login.

### Done Criteria

* JWT middleware works.
* Frontend private routes are protected.
* Token is sent in API headers.
* Logout works.

---

## Vertical Slice 3.4: Profile API + Profile Page

### Goal

Show logged-in user profile.

### Module

Authentication & User Module

### Business Logic

User should see their own profile details after login. Password must never be shown.

### Frontend Route

```txt
/profile
```

### Backend API

```txt
GET /api/auth/profile
```

### Success Response

```json
{
  "success": true,
  "user": {
    "id": 1,
    "name": "Pragati Tayade",
    "email": "pragati@example.com"
  }
}
```

### Data Schema Used

```txt
users table
```

### Backend Logic

* Verify JWT token.
* Get user ID from token.
* Fetch user from database.
* Return profile without password.

### Frontend Logic

* Fetch profile after page load.
* Show name and email.
* Show logout button.
* Handle invalid token.

### API Integration Testing

| Test Case                | Expected Result        |
| ------------------------ | ---------------------- |
| Profile with valid token | User data shown        |
| Profile without token    | Redirect/access denied |
| Password in response     | Should not appear      |
| Logout from profile      | Token removed          |

### Edge Cases

* Token valid but user deleted.
* Backend returns password accidentally.
* Profile fetch fails.

### Done Criteria

* Profile page works.
* Profile API works.
* Password is hidden.
* Logout works.

---

# Wave 4: Task Management Module

---

## Vertical Slice 4.1: Create Task API + Add Task Page

### Goal

Allow logged-in user to create a task.

### Module

Task / To-Do Management Module

### Business Logic

Every task must be created under the logged-in user ID. User cannot create task without login.

### Frontend Route

```txt
/tasks/new
```

### Backend API

```txt
POST /api/tasks
```

### Request Body

```json
{
  "title": "Complete backend APIs",
  "description": "Finish authentication and task APIs",
  "priority": "high",
  "due_date": "2026-07-05"
}
```

### Success Response

```json
{
  "success": true,
  "message": "Task created successfully",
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

### Data Schema Used

```txt
tasks table
users table through user_id
```

### Backend Logic

* Verify JWT token.
* Get logged-in user ID.
* Validate title.
* Validate priority.
* Validate due date.
* Insert task with user ID.
* Default status is pending.
* Return created task.

### Frontend Logic

* Show add task form.
* Validate title.
* Select priority.
* Select due date.
* Send token in request header.
* Redirect to task list after success.

### API Integration Testing

| Test Case              | Expected Result       |
| ---------------------- | --------------------- |
| Add valid task         | Task saved in DB      |
| Add task without token | Access denied         |
| Empty title            | Error shown           |
| Invalid priority       | Error shown           |
| Check DB               | Correct user_id saved |

### Edge Cases

* Token missing.
* Empty title.
* Backend error.
* Task saved without user_id.
* Due date invalid.

### Done Criteria

* Add task page works.
* Create task API works.
* Task saved with logged-in user ID.
* User redirected to task list.

---

## Vertical Slice 4.2: Get Tasks API + Task List Page

### Goal

Show logged-in user’s task list.

### Module

Task / To-Do Management Module

### Business Logic

User should see only their own tasks. Other users’ tasks must never appear.

### Frontend Route

```txt
/tasks
```

### Backend API

```txt
GET /api/tasks
```

### Success Response

```json
{
  "success": true,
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

### Empty Response

```json
{
  "success": true,
  "tasks": [],
  "message": "No tasks found"
}
```

### Data Schema Used

```txt
tasks table
```

### Backend Logic

* Verify JWT token.
* Get logged-in user ID.
* Fetch tasks where `user_id = logged_in_user_id`.
* Sort latest first.
* Return tasks.

### Frontend Logic

* Fetch tasks on page load.
* Show loading state.
* Show task cards/table.
* Show empty state if no tasks.
* Show status and priority badges.

### API Integration Testing

| Test Case         | Expected Result        |
| ----------------- | ---------------------- |
| User has tasks    | Tasks shown            |
| User has no tasks | Empty state            |
| Missing token     | Redirect/access denied |
| User 1 login      | Only User 1 tasks      |
| User 2 login      | Only User 2 tasks      |

### Edge Cases

* Backend returns empty array.
* API loading slow.
* Token expired.
* Other user tasks appear.
* Task fields missing.

### Done Criteria

* Task list page works.
* Only own tasks are shown.
* Empty state works.
* Backend ownership works.

---

## Vertical Slice 4.3: Task Filters

### Goal

Allow user to filter tasks by status and priority.

### Module

Task / To-Do Management Module

### Business Logic

User should filter only their own tasks. Filters must not expose other users’ data.

### Frontend Route

```txt
/tasks
```

### Backend API

```txt
GET /api/tasks?status=pending
GET /api/tasks?priority=high
GET /api/tasks?status=completed&priority=high
```

### Filter Values

```txt
Status:
all
pending
in-progress
completed

Priority:
all
low
medium
high
```

### Data Schema Used

```txt
tasks.status
tasks.priority
tasks.user_id
```

### Backend Logic

* Verify JWT token.
* Read query params.
* Validate status and priority.
* Apply user_id condition.
* Apply filters.
* Return filtered tasks.

### Frontend Logic

* Show status filter dropdown.
* Show priority filter dropdown.
* Call API when filter changes.
* Display filtered result.
* Show empty filtered state.

### API Integration Testing

| Test Case            | Expected Result        |
| -------------------- | ---------------------- |
| Filter pending       | Only pending tasks     |
| Filter completed     | Only completed tasks   |
| Filter high priority | Only high tasks        |
| Combined filter      | Correct matching tasks |
| Invalid filter       | Error response         |

### Edge Cases

* Invalid filter value.
* No matching tasks.
* Filter reset not working.
* API called without token.

### Done Criteria

* Status filter works.
* Priority filter works.
* Combined filters work.
* Data remains user-specific.

---

## Vertical Slice 4.4: Get Single Task API + Edit Page Load

### Goal

Load one task for editing.

### Module

Task / To-Do Management Module

### Business Logic

User can open only their own task for editing. Backend must check ownership.

### Frontend Route

```txt
/tasks/[id]/edit
```

### Backend API

```txt
GET /api/tasks/:id
```

### Success Response

```json
{
  "success": true,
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

### Backend Logic

* Verify JWT token.
* Read task ID.
* Read user ID.
* Query using task ID and user ID.
* Return task if owned by user.

### Frontend Logic

* Open edit page.
* Fetch task by ID.
* Pre-fill form fields.
* Show error if task not found.

### API Integration Testing

| Test Case                 | Expected Result        |
| ------------------------- | ---------------------- |
| Open own task edit page   | Data loaded            |
| Open another user task ID | Blocked/not found      |
| Invalid task ID           | Error shown            |
| Missing token             | Redirect/access denied |

### Edge Cases

* Task deleted before edit.
* Wrong task ID.
* Another user task ID.
* Token expired.

### Done Criteria

* Edit page loads own task.
* Other users’ tasks are blocked.
* Form pre-fills correctly.

---

## Vertical Slice 4.5: Update Task API + Edit Task Page

### Goal

Allow user to update own task.

### Module

Task / To-Do Management Module

### Business Logic

User can update title, description, status, priority, and due date only for their own task.

### Frontend Route

```txt
/tasks/[id]/edit
```

### Backend API

```txt
PUT /api/tasks/:id
```

### Request Body

```json
{
  "title": "Complete full backend",
  "description": "Finish all backend APIs and testing",
  "status": "in-progress",
  "priority": "high",
  "due_date": "2026-07-06"
}
```

### Success Response

```json
{
  "success": true,
  "message": "Task updated successfully",
  "task": {
    "id": 1,
    "title": "Complete full backend",
    "description": "Finish all backend APIs and testing",
    "status": "in-progress",
    "priority": "high",
    "due_date": "2026-07-06"
  }
}
```

### Data Schema Used

```txt
tasks table
```

### Backend Logic

* Verify JWT token.
* Check task ownership.
* Validate title.
* Validate status.
* Validate priority.
* Update task.
* Update `updated_at`.
* Return updated task.

### Frontend Logic

* Submit edited task form.
* Show validation errors.
* Call update API.
* Redirect to task list after success.
* Refresh task list.

### API Integration Testing

| Test Case                | Expected Result    |
| ------------------------ | ------------------ |
| Update own task          | Task updated       |
| Empty title              | Error shown        |
| Invalid status           | Error shown        |
| Invalid priority         | Error shown        |
| Update another user task | Blocked            |
| Check DB                 | Updated data saved |

### Edge Cases

* Task deleted before update.
* Empty title.
* Token expired.
* Backend validation mismatch.
* updated_at not changing.

### Done Criteria

* Edit task works.
* Update API works.
* Ownership is enforced.
* Updated data is visible on task list.

---

## Vertical Slice 4.6: Delete Task API + Delete Button

### Goal

Allow user to delete own task.

### Module

Task / To-Do Management Module

### Business Logic

Only the task owner can delete a task. Frontend should ask for confirmation before delete.

### Frontend Location

```txt
/tasks page task card/table
```

### Backend API

```txt
DELETE /api/tasks/:id
```

### Success Response

```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

### Data Schema Used

```txt
tasks table
```

### Backend Logic

* Verify JWT token.
* Read task ID.
* Check task ownership.
* Delete task.
* Return success response.

### Frontend Logic

* Show delete button.
* Ask confirmation.
* Call delete API.
* Remove task from UI after success.
* Show success message.

### API Integration Testing

| Test Case                | Expected Result |
| ------------------------ | --------------- |
| Delete own task          | Task removed    |
| Cancel delete            | Task remains    |
| Delete another user task | Blocked         |
| Delete without token     | Access denied   |
| Delete invalid ID        | Error shown     |

### Edge Cases

* User cancels delete.
* Task already deleted.
* API fails after confirmation.
* Token expired.
* UI not refreshing.

### Done Criteria

* Delete works.
* Confirmation works.
* Task removed from database.
* UI updates after delete.

---

## Vertical Slice 4.7: Mark Task as Completed

### Goal

Allow user to mark own task as completed.

### Module

Task / To-Do Management Module

### Business Logic

User should quickly complete a task without opening edit page.

### Frontend Location

```txt
/tasks page task card/table
```

### Backend API

```txt
PATCH /api/tasks/:id/complete
```

### Success Response

```json
{
  "success": true,
  "message": "Task marked as completed",
  "task": {
    "id": 1,
    "status": "completed"
  }
}
```

### Data Schema Used

```txt
tasks.status
```

### Backend Logic

* Verify JWT token.
* Check task ownership.
* Update status to completed.
* Return updated status.

### Frontend Logic

* Show Mark Complete button.
* Call complete API.
* Update task status badge.
* Refresh task list.

### API Integration Testing

| Test Case                       | Expected Result  |
| ------------------------------- | ---------------- |
| Complete pending task           | Status completed |
| Complete in-progress task       | Status completed |
| Complete already completed task | Clean response   |
| Complete another user task      | Blocked          |
| Complete without token          | Access denied    |

### Edge Cases

* Task already completed.
* Task not found.
* Token expired.
* UI badge not updating.

### Done Criteria

* Complete button works.
* Status updates in database.
* UI updates correctly.
* Ownership is enforced.

---

# Wave 5: Frontend Dashboard and User Experience

---

## Vertical Slice 5.1: Dashboard Page

### Goal

Create a clean dashboard summary.

### Module

Task / To-Do Management Module

### Business Logic

After login, user should see a quick summary of their tasks.

### Frontend Route

```txt
/dashboard
```

### API Integration

```txt
GET /api/auth/profile
GET /api/tasks
```

### Dashboard Data

```txt
User name
Total tasks
Pending tasks
In-progress tasks
Completed tasks
Recent tasks
```

### Frontend Logic

* Fetch profile.
* Fetch tasks.
* Count total tasks.
* Count pending tasks.
* Count completed tasks.
* Show recent tasks.
* Show add task button.

### Test Cases

| Test Case                | Expected Result     |
| ------------------------ | ------------------- |
| Login and open dashboard | Dashboard loads     |
| User has no tasks        | Counts show 0       |
| User has tasks           | Counts correct      |
| Token missing            | Redirect to login   |
| Backend error            | Error message shown |

### Edge Cases

* Tasks API slow.
* Profile API fails.
* Counts incorrect.
* Empty task list.

### Done Criteria

* Dashboard loads after login.
* Task counts are correct.
* Recent tasks appear.
* Add task shortcut works.

---

## Vertical Slice 5.2: UI States and Feedback

### Goal

Improve user experience with proper states.

### Module

Frontend UX

### Business Logic

User should clearly understand what is happening during API calls, errors, success actions, and empty data states.

### UI States Needed

```txt
Loading state
Success message
Error message
Empty state
Form validation messages
Delete confirmation
Unauthorized redirect
```

### Use Cases

* User submits form.
* API is loading.
* API fails.
* Task list is empty.
* Delete confirmation appears.
* User is redirected after logout.

### Test Cases

| Test Case       | Expected Result     |
| --------------- | ------------------- |
| API loading     | Loader shown        |
| API error       | Error message shown |
| Empty task list | Empty state shown   |
| Delete clicked  | Confirmation shown  |
| Form empty      | Validation shown    |

### Edge Cases

* Double submit.
* Slow internet.
* Backend down.
* Error message not cleared.

### Done Criteria

* UI gives proper feedback.
* Forms are usable.
* No confusing blank screens.
* User experience is demo-ready.

---

# Wave 6: API Integration and Testing

---

## Vertical Slice 6.1: Complete API Integration Testing

### Goal

Test frontend and backend together.

### Module

Integration Testing

### Business Logic

All frontend actions must correctly call backend APIs and update PostgreSQL data.

### APIs to Test

```txt
GET    /api/health
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/profile
POST   /api/tasks
GET    /api/tasks
GET    /api/tasks/:id
PUT    /api/tasks/:id
DELETE /api/tasks/:id
PATCH  /api/tasks/:id/complete
```

### Test Cases

| Feature                | Expected Result  |
| ---------------------- | ---------------- |
| Register from frontend | User saved in DB |
| Login from frontend    | Token saved      |
| Profile page           | User data shown  |
| Add task               | Task saved       |
| View tasks             | Own tasks shown  |
| Filter tasks           | Correct result   |
| Edit task              | Task updated     |
| Delete task            | Task deleted     |
| Complete task          | Status completed |
| Logout                 | Token removed    |

### Edge Cases

* Backend stopped while frontend running.
* Wrong API base URL.
* Token missing.
* Token expired.
* Database stopped.

### Done Criteria

* Frontend and backend integration works.
* All APIs are connected.
* PostgreSQL data updates correctly.
* Project is ready for UAT.

---

## Vertical Slice 6.2: Ownership and Security Testing

### Goal

Ensure users cannot access other users’ tasks.

### Module

Security Testing

### Business Logic

The backend must protect user data. Frontend hiding is not enough. Backend queries must check user ID.

### Test Data

```txt
User 1: pragati@example.com
User 2: amit@example.com
```

### Test Cases

| Test Case                         | Expected Result           |
| --------------------------------- | ------------------------- |
| User 1 creates task               | Task saved with User 1 ID |
| User 2 logs in                    | User 1 task not visible   |
| User 2 opens User 1 task URL      | Blocked                   |
| User 2 updates User 1 task by API | Blocked                   |
| User 2 deletes User 1 task by API | Blocked                   |

### Backend Rule

Every task query must use:

```sql
WHERE id = $1 AND user_id = $2
```

### Edge Cases

* API checks only task ID.
* User ID sent from frontend and trusted.
* Token belongs to another user.
* Task ID manually changed in URL.

### Done Criteria

* User isolation works.
* Ownership is enforced by backend.
* No unauthorized task access is possible.

---

# Wave 7: UAT, Bug Fixing, and Final Demo

---

## Vertical Slice 7.1: UAT Execution

### Goal

Perform final user acceptance testing.

### Module

UAT

### Business Logic

UAT confirms that the project meets the requirements from RFP, FDD, ERD, and dependency documents.

### Main UAT Cases

| Test Case              | Expected Result  |
| ---------------------- | ---------------- |
| Register user          | User created     |
| Duplicate registration | Blocked          |
| Login user             | Token created    |
| Invalid login          | Blocked          |
| View profile           | Profile shown    |
| Create task            | Task saved       |
| View tasks             | Own tasks shown  |
| Filter tasks           | Correct result   |
| Update task            | Task updated     |
| Delete task            | Task removed     |
| Complete task          | Status completed |
| Logout                 | User logged out  |

### Edge Cases

* Empty forms.
* Invalid token.
* Backend error.
* Database error.
* Unauthorized task access.

### Done Criteria

* All critical test cases pass.
* No major bug remains.
* Project is ready for demo.

---

## Vertical Slice 7.2: Final Bug Fixing

### Goal

Fix final bugs before submission.

### Module

Quality Assurance

### Defect Log Format

| Defect ID | Module | Issue                     | Severity | Status |
| --------- | ------ | ------------------------- | -------- | ------ |
| DEF-001   | Auth   | Token not saving          | High     | Open   |
| DEF-002   | Task   | Task not linked to user   | Critical | Open   |
| DEF-003   | UI     | Error message not showing | Medium   | Open   |

### Bug Severity

| Severity | Meaning                       |
| -------- | ----------------------------- |
| Critical | Main feature broken           |
| High     | Important feature not working |
| Medium   | Feature works but has issue   |
| Low      | Small UI/text issue           |

### Done Criteria

* Critical bugs fixed.
* High bugs fixed.
* Demo flow tested.
* UI is stable.

---

## Vertical Slice 7.3: Final Demo Preparation

### Goal

Prepare final project demonstration.

### Module

Final Delivery

### Demo Flow

```txt
1. Start PostgreSQL.
2. Start backend on localhost:5000.
3. Start frontend on localhost:3000.
4. Open web app.
5. Register a new user.
6. Login with the user.
7. Open dashboard.
8. Create a new task.
9. View task in task list.
10. Filter task by status or priority.
11. Edit task.
12. Mark task completed.
13. Delete task.
14. Open profile page.
15. Logout.
```

### Final Deliverables

```txt
Backend source code
Frontend source code
PostgreSQL schema
RFP document
FDD document
ERD document
UAT document
Dependency map
Vertical slices document
API contract
Postman collection
Final project report
```

### Done Criteria

* Project runs on single PC.
* Backend and frontend connect properly.
* Database stores data correctly.
* Demo flow works end-to-end.
* Documentation is complete.

---

# Final Combined Vertical Slice Index

## Wave 1: Project Setup and Local Environment

```txt
1.1 Full Project Folder Setup
1.2 Backend Setup
1.3 Frontend Setup
```

## Wave 2: Database Schema and Backend Connection

```txt
2.1 PostgreSQL Database Setup
2.2 Users Table Schema
2.3 Tasks Table Schema
```

## Wave 3: Authentication Module

```txt
3.1 Backend Register API + Frontend Register Page
3.2 Backend Login API + Frontend Login Page
3.3 JWT Middleware + Protected Web Routes
3.4 Profile API + Profile Page
```

## Wave 4: Task Management Module

```txt
4.1 Create Task API + Add Task Page
4.2 Get Tasks API + Task List Page
4.3 Task Filters
4.4 Get Single Task API + Edit Page Load
4.5 Update Task API + Edit Task Page
4.6 Delete Task API + Delete Button
4.7 Mark Task as Completed
```

## Wave 5: Frontend Dashboard and User Experience

```txt
5.1 Dashboard Page
5.2 UI States and Feedback
```

## Wave 6: API Integration and Testing

```txt
6.1 Complete API Integration Testing
6.2 Ownership and Security Testing
```

## Wave 7: UAT, Bug Fixing, and Final Demo

```txt
7.1 UAT Execution
7.2 Final Bug Fixing
7.3 Final Demo Preparation
```

---

# Final Development Order

```txt
Step 1: Create main project folder
Step 2: Set up backend
Step 3: Set up frontend
Step 4: Create PostgreSQL database
Step 5: Create users table
Step 6: Create tasks table
Step 7: Build register API and register page
Step 8: Build login API and login page
Step 9: Add JWT middleware and protected routes
Step 10: Build profile API and profile page
Step 11: Build create task API and add task page
Step 12: Build task list API and task list page
Step 13: Build task filters
Step 14: Build get single task API and edit page load
Step 15: Build update task API and edit task page
Step 16: Build delete task API and delete button
Step 17: Build mark complete API
Step 18: Build dashboard page
Step 19: Add loading/error/empty states
Step 20: Perform full API integration testing
Step 21: Perform security and ownership testing
Step 22: Perform UAT
Step 23: Fix bugs
Step 24: Prepare final demo
```

---

# Final Conclusion

This combined frontend and backend wave-wise vertical slice plan is now suitable for your updated project scope.

The project is now:

```txt
Web app only
No mobile app
Single PC development
Next.js frontend
Node.js backend
PostgreSQL database
Two modules only
```

This version is easier, cleaner, and perfect for a mini project.
