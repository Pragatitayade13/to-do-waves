# Module Dependency Document

## To-Do List Management Web & Mobile Application

---

## 1. Project Summary

**Project Name:** To-Do List Management System
**Project Type:** Web App + Mobile App
**Backend:** Node.js, Express.js
**Database:** PostgreSQL
**Web Frontend:** Next.js
**Mobile App:** Flutter
**Team Size:** 2 Developers
**Project Size:** Mini Project

The project has only two main functional modules:

1. **Authentication & User Module**
2. **Task / To-Do Management Module**

But technically, these modules depend on some foundation layers such as database setup, backend setup, API contract, web setup, and mobile setup.

---

# 2. Main Module Dependency Overview

```txt
Project Foundation
        |
        v
Database Setup
        |
        v
Authentication & User Module
        |
        v
Task / To-Do Management Module
        |
        v
API Testing & API Contract
        |
        v
Next.js Web Frontend
        |
        v
Flutter Mobile App
        |
        v
Final Integration & UAT
```

---

# 3. Functional Module Dependency

## Module 1: Authentication & User Module

### Depends On

```txt
1. Backend project setup
2. PostgreSQL database connection
3. Users table
4. Environment variables
5. JWT secret configuration
6. bcrypt password hashing package
```

### Required Before This Module

Before building Authentication, these must be ready:

| Dependency          | Reason                             |
| ------------------- | ---------------------------------- |
| Backend setup       | APIs need Express server           |
| Database connection | User data must be stored           |
| Users table         | Register/login needs user records  |
| JWT secret          | Login needs token generation       |
| bcrypt              | Password must be hashed securely   |
| dotenv              | Secrets must be loaded from `.env` |

### APIs Inside This Module

```txt
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile
```

### Output of This Module

This module gives:

```txt
1. Registered user
2. Login token
3. Logged-in user ID
4. Protected route access
```

### Used By

Authentication is used by:

```txt
1. Task / To-Do Management Module
2. Web Login/Register Screens
3. Web Protected Dashboard
4. Mobile Login/Register Screens
5. Mobile Protected Screens
6. Final Web-Mobile Sync
```

---

## Module 2: Task / To-Do Management Module

### Depends On

```txt
1. Backend project setup
2. PostgreSQL database connection
3. Users table
4. Tasks table
5. Authentication module
6. JWT middleware
7. Logged-in user ID
```

### Required Before This Module

Before building Task Management, these must be ready:

| Dependency        | Reason                                         |
| ----------------- | ---------------------------------------------- |
| Users table       | Every task belongs to a user                   |
| Tasks table       | Tasks must be stored                           |
| Auth middleware   | Only logged-in users can manage tasks          |
| JWT token         | Needed to identify logged-in user              |
| user_id ownership | Needed to prevent access to other users’ tasks |

### APIs Inside This Module

```txt
POST   /api/tasks
GET    /api/tasks
GET    /api/tasks/:id
PUT    /api/tasks/:id
DELETE /api/tasks/:id
PATCH  /api/tasks/:id/complete
```

### Output of This Module

This module gives:

```txt
1. Create task functionality
2. View own tasks
3. Update own tasks
4. Delete own tasks
5. Mark task completed
6. Filter tasks
```

### Used By

Task Management is used by:

```txt
1. Web Task Dashboard
2. Web Task CRUD Screens
3. Mobile Task Dashboard
4. Mobile Task CRUD Screens
5. Final Web-Mobile Sync Testing
6. UAT Test Cases
```

---

# 4. Technical Dependency Map

## 4.1 Backend Foundation Dependency

```txt
Node.js
  |
  v
Express.js
  |
  v
Routes
  |
  v
Controllers
  |
  v
Database Queries
  |
  v
PostgreSQL
```

### Backend Depends On

| Component      | Depends On             | Purpose                      |
| -------------- | ---------------------- | ---------------------------- |
| Express server | Node.js                | Runs backend APIs            |
| Routes         | Express server         | Defines API endpoints        |
| Controllers    | Routes                 | Handles business logic       |
| DB config      | PostgreSQL credentials | Connects backend to database |
| Middleware     | Express request cycle  | Protects APIs                |
| Utils          | JWT/bcrypt packages    | Token and password handling  |

---

## 4.2 Database Dependency

```txt
PostgreSQL Database
        |
        v
users table
        |
        v
tasks table
```

### Database Table Dependency

| Table | Depends On          | Reason                           |
| ----- | ------------------- | -------------------------------- |
| users | PostgreSQL database | Stores registered users          |
| tasks | users table         | Each task requires valid user_id |

### Important Rule

The `tasks` table must be created **after** the `users` table because `tasks.user_id` is a foreign key that references `users.id`.

---

# 5. Database Relationship Dependency

```txt
users.id --------------< tasks.user_id
```

Meaning:

```txt
One user can have many tasks.
One task belongs to one user.
```

## Dependency Rule

A task cannot exist without a user.

```txt
User must exist first.
Then task can be created.
```

## Example

```txt
Step 1: User registers
Step 2: User logs in
Step 3: User receives JWT token
Step 4: User creates task
Step 5: Task is saved with user_id
```

---

# 6. API Dependency Map

## 6.1 Authentication API Dependency

| API                       | Depends On                  | Used By                       |
| ------------------------- | --------------------------- | ----------------------------- |
| `POST /api/auth/register` | users table, bcrypt         | Web register, mobile register |
| `POST /api/auth/login`    | users table, bcrypt, JWT    | Web login, mobile login       |
| `GET /api/auth/profile`   | JWT middleware, users table | Web profile, mobile profile   |

---

## 6.2 Task API Dependency

| API                             | Depends On                     | Used By                             |
| ------------------------------- | ------------------------------ | ----------------------------------- |
| `POST /api/tasks`               | JWT middleware, tasks table    | Web add task, mobile add task       |
| `GET /api/tasks`                | JWT middleware, tasks table    | Web task list, mobile task list     |
| `GET /api/tasks/:id`            | JWT middleware, task ownership | Web/mobile task detail              |
| `PUT /api/tasks/:id`            | JWT middleware, task ownership | Web edit task, mobile edit task     |
| `DELETE /api/tasks/:id`         | JWT middleware, task ownership | Web delete task, mobile delete task |
| `PATCH /api/tasks/:id/complete` | JWT middleware, task ownership | Web/mobile mark complete            |

---

# 7. Web Frontend Dependency Map

## 7.1 Next.js Web App Dependency

```txt
Next.js Project Setup
        |
        v
API Service Setup
        |
        v
Authentication Screens
        |
        v
Token Storage
        |
        v
Protected Routes
        |
        v
Task Dashboard
        |
        v
Task CRUD
```

---

## 7.2 Web Screen Dependencies

| Web Screen     | Depends On                         | Reason                        |
| -------------- | ---------------------------------- | ----------------------------- |
| Register Page  | Register API                       | To create user account        |
| Login Page     | Login API                          | To get JWT token              |
| Dashboard Page | Login token, Profile API, Task API | To show user and task summary |
| Task List Page | Login token, Task list API         | To show user tasks            |
| Add Task Page  | Login token, Create Task API       | To create task                |
| Edit Task Page | Login token, Get/Update Task API   | To edit task                  |
| Profile Page   | Login token, Profile API           | To show user details          |

---

## 7.3 Web Token Dependency

```txt
Login API success
        |
        v
JWT token stored in localStorage
        |
        v
Token added in API headers
        |
        v
Protected APIs work
```

### Without Token

```txt
Dashboard cannot open
Tasks cannot load
Task create/update/delete will fail
Profile cannot load
```

---

# 8. Mobile App Dependency Map

## 8.1 Flutter App Dependency

```txt
Flutter Project Setup
        |
        v
API Service Setup
        |
        v
SharedPreferences Setup
        |
        v
Authentication Screens
        |
        v
Token Storage
        |
        v
Protected Screens
        |
        v
Task Dashboard
        |
        v
Task CRUD
```

---

## 8.2 Mobile Screen Dependencies

| Mobile Screen    | Depends On                 | Reason                               |
| ---------------- | -------------------------- | ------------------------------------ |
| Splash Screen    | SharedPreferences token    | To decide login/dashboard navigation |
| Register Screen  | Register API               | To create user account               |
| Login Screen     | Login API                  | To get JWT token                     |
| Dashboard Screen | Token, Task API            | To show task summary                 |
| Task List Screen | Token, Task list API       | To show user tasks                   |
| Add Task Screen  | Token, Create Task API     | To create task                       |
| Edit Task Screen | Token, Get/Update Task API | To edit task                         |
| Profile Screen   | Token, Profile API         | To show user profile                 |

---

## 8.3 Mobile Backend URL Dependency

For Flutter mobile app, backend cannot use normal `localhost`.

Correct format:

```txt
http://YOUR_LAPTOP_IP:5000/api
```

Example:

```txt
http://192.168.1.5:5000/api
```

Mobile app depends on:

```txt
1. Backend running on laptop
2. Mobile and laptop connected to same Wi-Fi
3. Correct laptop IP used in Flutter app
4. Firewall allowing backend port 5000
```

---

# 9. Cross-Platform Dependency

## 9.1 Web and Mobile Shared Backend Dependency

```txt
Next.js Web App
        |
        v
Same Node.js Backend
        |
        v
Same PostgreSQL Database
        ^
        |
Flutter Mobile App
```

Both web and mobile depend on:

```txt
1. Same backend base URL
2. Same API contract
3. Same JWT authentication
4. Same PostgreSQL database
5. Same user account
6. Same task ownership rules
```

---

## 9.2 Sync Dependency

Web-mobile sync depends on backend APIs.

```txt
Task created from web
        |
        v
Saved in PostgreSQL
        |
        v
Mobile calls GET /api/tasks
        |
        v
Same task appears on mobile
```

Important:

```txt
Sync is not real-time.
Data updates after refresh or API refetch.
```

---

# 10. Wave-Wise Dependency Map

## Wave 1: Project Foundation & Backend Setup

### Depends On

```txt
Node.js installed
PostgreSQL planned
Git setup
```

### Required For

```txt
All backend APIs
Database connection
Web integration
Mobile integration
```

---

## Wave 2: Database Design & PostgreSQL Setup

### Depends On

```txt
Backend project setup
PostgreSQL installed/running
```

### Required For

```txt
Authentication APIs
Task APIs
Profile API
Web task screens
Mobile task screens
```

---

## Wave 3: Authentication Backend

### Depends On

```txt
Backend setup
Database setup
Users table
JWT configuration
bcrypt package
```

### Required For

```txt
Task Management Backend
Web Auth
Mobile Auth
Protected Routes
UAT
```

---

## Wave 4: Task Management Backend

### Depends On

```txt
Authentication Backend
JWT Middleware
Tasks table
User ownership rules
```

### Required For

```txt
Web Task Dashboard
Web Task CRUD
Mobile Task Dashboard
Mobile Task CRUD
Web-Mobile Sync
```

---

## Wave 5: Backend API Testing & Contract

### Depends On

```txt
Auth APIs completed
Task APIs completed
Postman testing ready
```

### Required For

```txt
Next.js integration
Flutter integration
Final testing
Documentation
```

---

## Wave 6: Next.js Web Frontend

### Depends On

```txt
API contract
Auth APIs
Task APIs
Backend running
```

### Required For

```txt
Web demo
Web-mobile sync testing
Final UAT
```

---

## Wave 7: Flutter Mobile App

### Depends On

```txt
API contract
Auth APIs
Task APIs
Backend running on accessible IP
```

### Required For

```txt
Mobile demo
Cross-platform sync
Final UAT
```

---

## Wave 8: Final Integration

### Depends On

```txt
Backend completed
Web frontend completed
Mobile app completed
Database working
```

### Required For

```txt
Final project demo
UAT sign-off
Bug fixing
```

---

## Wave 9: UAT & Final Demo

### Depends On

```txt
All modules completed
Web-mobile sync working
Critical bugs fixed
```

### Required For

```txt
Project submission
Presentation
Final approval
```

---

# 11. Developer Dependency

## Developer 1: Backend Developer

### Developer 1 Work Depends On

```txt
Node.js setup
PostgreSQL setup
Database schema
JWT/bcrypt packages
```

### Developer 1 Output Required By Developer 2

```txt
1. API base URL
2. API contract
3. Auth APIs
4. Task APIs
5. Request/response format
6. Error message format
7. JWT token usage rules
```

---

## Developer 2: Web + Mobile Developer

### Developer 2 Work Depends On

```txt
Backend APIs
API contract
Backend running URL
Test user credentials
Postman-tested APIs
```

### Developer 2 Output Required By Developer 1

```txt
1. Frontend integration feedback
2. API errors found during integration
3. Required response changes
4. CORS issues
5. Mobile IP connection issues
```

---

# 12. Critical Dependency Points

These are the most important dependencies in the project.

## Critical Dependency 1: Auth Before Task

Task APIs cannot be safely built without authentication.

```txt
Authentication Module must be completed before Task Management Module.
```

Reason:

```txt
Every task must belong to a logged-in user.
```

---

## Critical Dependency 2: Users Table Before Tasks Table

The `tasks` table depends on the `users` table.

```txt
users table must be created before tasks table.
```

Reason:

```txt
tasks.user_id references users.id.
```

---

## Critical Dependency 3: Backend Before Frontend

The backend should be completed before web and mobile integration.

```txt
Backend APIs should be completed and tested before frontend starts integration.
```

Reason:

```txt
Web and mobile both depend on the same backend APIs.
```

---

## Critical Dependency 4: API Contract Before Integration

Developer 2 needs fixed API details before frontend integration.

```txt
API contract must be finalized before full web/mobile integration.
```

Reason:

```txt
Changing request/response format later will break frontend and mobile code.
```

---

## Critical Dependency 5: Same Backend for Web and Mobile

Both platforms must use the same backend.

```txt
Do not create separate APIs or separate databases for web and mobile.
```

Reason:

```txt
The project requirement is shared backend and synced task data.
```

---

# 13. Dependency Risk Table

| Risk                            | Dependency Affected        | Impact                         | Solution                                  |
| ------------------------------- | -------------------------- | ------------------------------ | ----------------------------------------- |
| Backend not completed on time   | Web and mobile integration | Developer 2 blocked            | Complete backend APIs first               |
| API response changes frequently | Web/mobile frontend        | Integration errors             | Finalize API contract                     |
| PostgreSQL connection issue     | Auth and task modules      | APIs fail                      | Test DB connection early                  |
| JWT not working                 | Protected APIs             | Task APIs blocked              | Test middleware separately                |
| Mobile cannot call backend      | Flutter app                | Mobile integration fails       | Use laptop IP, same Wi-Fi, allow firewall |
| User ownership missing          | Security                   | Users may access others’ tasks | Always check `user_id` in queries         |
| CORS issue                      | Web frontend               | API calls blocked              | Configure CORS in backend                 |
| Token not stored                | Web/mobile auth            | User logged out repeatedly     | Test localStorage and SharedPreferences   |

---

# 14. Dependency Priority

## Must Complete First

```txt
1. Backend setup
2. PostgreSQL connection
3. Users table
4. Tasks table
5. Register API
6. Login API
7. JWT middleware
```

## Complete After Auth

```txt
1. Create task API
2. Get tasks API
3. Update task API
4. Delete task API
5. Mark complete API
```

## Complete After Backend Testing

```txt
1. API contract
2. Next.js auth screens
3. Flutter auth screens
4. Web task dashboard
5. Mobile task dashboard
```

## Complete Last

```txt
1. Web-mobile sync testing
2. UAT
3. Bug fixing
4. Final demo preparation
```

---

# 15. Final Dependency Diagram

```txt
[Node.js + Express Setup]
            |
            v
[PostgreSQL Connection]
            |
            v
[Users Table]
            |
            v
[Authentication APIs]
            |
            v
[JWT Middleware]
            |
            v
[Tasks Table]
            |
            v
[Task Management APIs]
            |
            v
[Postman Testing + API Contract]
            |
      ---------------------
      |                   |
      v                   v
[Next.js Web App]   [Flutter Mobile App]
      |                   |
      ---------------------
            |
            v
[Shared Backend Integration]
            |
            v
[Web-Mobile Sync Testing]
            |
            v
[UAT + Final Demo]
```

---

# 16. Final Conclusion

The main dependency of this project is that the **Task / To-Do Management Module depends on the Authentication & User Module**.

The reason is simple: every task must belong to a logged-in user. So, the system must first know who the user is before creating, viewing, updating, or deleting tasks.

The correct build order is:

```txt
Backend Setup
Database Setup
Authentication
Task Management
API Testing
Web Frontend
Mobile App
Integration
UAT
Final Demo
```

This dependency structure keeps the mini project clean, simple, and easy for two developers to complete.
