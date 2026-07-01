# Dependency Map

## To-Do List Management Web & Mobile Application

---

## 1. Project Dependency Overview

```txt
To-Do List Management System
│
├── Backend
│   ├── Node.js
│   ├── Express.js
│   ├── PostgreSQL
│   ├── JWT Authentication
│   └── REST APIs
│
├── Web Frontend
│   ├── Next.js
│   ├── API Service
│   ├── Auth Screens
│   └── Task Screens
│
└── Mobile App
    ├── Flutter
    ├── API Service
    ├── Auth Screens
    └── Task Screens
```

---

# 2. Main Dependency Flow

```txt
Project Setup
     ↓
Backend Setup
     ↓
PostgreSQL Database Setup
     ↓
Users Table
     ↓
Authentication APIs
     ↓
JWT Middleware
     ↓
Tasks Table
     ↓
Task Management APIs
     ↓
API Testing
     ↓
API Contract
     ↓
Next.js Web Frontend
     ↓
Flutter Mobile App
     ↓
Web + Mobile Integration
     ↓
UAT Testing
     ↓
Final Demo
```

---

# 3. Module Dependency Map

```txt
Authentication & User Module
        ↓
Task / To-Do Management Module
```

## Explanation

The **Task / To-Do Management Module** depends on the **Authentication & User Module**.

Reason:

```txt
Every task must belong to a logged-in user.
```

A task cannot be created, viewed, updated, or deleted unless the system knows which user is logged in.

---

# 4. Database Dependency Map

```txt
PostgreSQL Database
        ↓
users table
        ↓
tasks table
```

## Explanation

The `tasks` table depends on the `users` table because every task needs a valid `user_id`.

```txt
users.id --------------< tasks.user_id
```

Meaning:

```txt
One user can have many tasks.
One task belongs to one user.
```

---

# 5. Backend Dependency Map

```txt
Node.js
   ↓
Express.js
   ↓
Backend Folder Structure
   ↓
Environment Variables
   ↓
PostgreSQL Connection
   ↓
Routes
   ↓
Controllers
   ↓
Middleware
   ↓
Database Queries
   ↓
API Responses
```

## Backend Components Dependency

| Component        | Depends On             | Purpose                      |
| ---------------- | ---------------------- | ---------------------------- |
| Node.js          | System setup           | Runs backend server          |
| Express.js       | Node.js                | Creates REST APIs            |
| `.env`           | dotenv package         | Stores secrets and config    |
| DB Connection    | PostgreSQL credentials | Connects backend to database |
| Routes           | Express app            | Defines API endpoints        |
| Controllers      | Routes                 | Handles API logic            |
| Middleware       | Express request cycle  | Protects APIs                |
| Database Queries | PostgreSQL connection  | Reads/writes data            |
| API Responses    | Controller logic       | Sends data to web/mobile     |

---

# 6. Authentication Dependency Map

```txt
users table
     ↓
Register API
     ↓
Login API
     ↓
JWT Token
     ↓
JWT Middleware
     ↓
Protected APIs
```

## Authentication APIs

```txt
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile
```

## Authentication Dependencies

| Feature  | Depends On                  |
| -------- | --------------------------- |
| Register | users table, bcrypt         |
| Login    | users table, bcrypt, JWT    |
| Profile  | JWT middleware, users table |
| Logout   | Frontend token removal      |

---

# 7. Task Management Dependency Map

```txt
Authentication Module
        ↓
JWT Middleware
        ↓
Logged-in User ID
        ↓
tasks table
        ↓
Task CRUD APIs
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

## Task Dependencies

| Feature          | Depends On                                |
| ---------------- | ----------------------------------------- |
| Create Task      | JWT token, logged-in user ID, tasks table |
| View Tasks       | JWT token, user_id ownership              |
| View Single Task | JWT token, task ID, user_id ownership     |
| Update Task      | JWT token, task ownership                 |
| Delete Task      | JWT token, task ownership                 |
| Mark Complete    | JWT token, task ownership                 |

---

# 8. Web Frontend Dependency Map

```txt
Next.js Project Setup
        ↓
API Base URL
        ↓
API Service File
        ↓
Register/Login Screens
        ↓
JWT Token Storage
        ↓
Protected Routes
        ↓
Dashboard
        ↓
Task CRUD Screens
```

## Web Screen Dependencies

| Web Screen     | Depends On                               |
| -------------- | ---------------------------------------- |
| Register Page  | Register API                             |
| Login Page     | Login API                                |
| Dashboard Page | JWT token, Profile API, Task API         |
| Task List Page | JWT token, Get Tasks API                 |
| Add Task Page  | JWT token, Create Task API               |
| Edit Task Page | JWT token, Get Task API, Update Task API |
| Profile Page   | JWT token, Profile API                   |

---

# 9. Mobile App Dependency Map

```txt
Flutter Project Setup
        ↓
API Base URL using Laptop IP
        ↓
API Service File
        ↓
SharedPreferences
        ↓
Register/Login Screens
        ↓
JWT Token Storage
        ↓
Protected Screens
        ↓
Dashboard
        ↓
Task CRUD Screens
```

## Mobile Screen Dependencies

| Mobile Screen    | Depends On                 |
| ---------------- | -------------------------- |
| Splash Screen    | Saved JWT token            |
| Register Screen  | Register API               |
| Login Screen     | Login API                  |
| Dashboard Screen | JWT token, Task API        |
| Task List Screen | JWT token, Get Tasks API   |
| Add Task Screen  | JWT token, Create Task API |
| Edit Task Screen | JWT token, Update Task API |
| Profile Screen   | JWT token, Profile API     |

---

# 10. Web + Mobile Shared Backend Dependency

```txt
Next.js Web App
        ↓
Same Backend APIs
        ↓
PostgreSQL Database
        ↑
Flutter Mobile App
```

Both web and mobile depend on the same:

```txt
1. Backend URL
2. Auth APIs
3. Task APIs
4. JWT token system
5. PostgreSQL database
6. API response format
7. User ownership rules
```

---

# 11. Cross-Platform Sync Dependency Map

```txt
Task Created from Web
        ↓
Saved in PostgreSQL
        ↓
Mobile calls GET /api/tasks
        ↓
Same task appears on Mobile
```

```txt
Task Completed from Mobile
        ↓
Updated in PostgreSQL
        ↓
Web calls GET /api/tasks
        ↓
Updated task appears on Web
```

## Important Note

This project does not need real-time sync.

Data will sync when:

```txt
1. Page refreshes
2. App refreshes
3. Task list API is called again
4. Pull to refresh is used in mobile
```

---

# 12. Wave-Wise Dependency Map

## Wave 1: Backend Foundation

```txt
Node.js Setup
   ↓
Express Server
   ↓
Health API
   ↓
CORS Setup
   ↓
Error Handling
```

Depends on:

```txt
Node.js installed
npm installed
Project folder ready
```

Required for:

```txt
Database connection
Auth APIs
Task APIs
Frontend integration
```

---

## Wave 2: Database Setup

```txt
PostgreSQL Setup
   ↓
Database Creation
   ↓
users table
   ↓
tasks table
   ↓
Indexes
```

Depends on:

```txt
PostgreSQL installed/running
Backend DB connection ready
```

Required for:

```txt
Registration
Login
Profile
Task CRUD
```

---

## Wave 3: Authentication Backend

```txt
users table
   ↓
Register API
   ↓
Login API
   ↓
JWT Token
   ↓
Auth Middleware
   ↓
Profile API
```

Depends on:

```txt
Backend setup
Database setup
Users table
bcrypt
JWT secret
```

Required for:

```txt
Task APIs
Web login
Mobile login
Protected routes
```

---

## Wave 4: Task Backend

```txt
Auth Middleware
   ↓
Logged-in User ID
   ↓
tasks table
   ↓
Task CRUD APIs
   ↓
Task Filters
```

Depends on:

```txt
Authentication APIs
JWT middleware
Tasks table
User ownership logic
```

Required for:

```txt
Web dashboard
Mobile dashboard
Web-mobile sync
UAT testing
```

---

## Wave 5: API Testing & Contract

```txt
Auth APIs
   ↓
Task APIs
   ↓
Postman Testing
   ↓
API Contract
```

Depends on:

```txt
Completed backend APIs
PostgreSQL data
JWT token testing
```

Required for:

```txt
Next.js integration
Flutter integration
Final demo
```

---

## Wave 6: Next.js Web Frontend

```txt
Next.js Setup
   ↓
API Service
   ↓
Auth Screens
   ↓
Protected Routes
   ↓
Task Dashboard
   ↓
Task CRUD
```

Depends on:

```txt
Backend running
API contract finalized
Auth APIs completed
Task APIs completed
```

Required for:

```txt
Web demo
Web-mobile sync testing
```

---

## Wave 7: Flutter Mobile App

```txt
Flutter Setup
   ↓
API Service
   ↓
SharedPreferences
   ↓
Auth Screens
   ↓
Protected Screens
   ↓
Task Dashboard
   ↓
Task CRUD
```

Depends on:

```txt
Backend running
Laptop IP backend URL
API contract finalized
Auth APIs completed
Task APIs completed
```

Required for:

```txt
Mobile demo
Web-mobile sync testing
```

---

## Wave 8: Integration

```txt
Backend Completed
   ↓
Web Completed
   ↓
Mobile Completed
   ↓
Same User Login
   ↓
Same Task Data
   ↓
Cross-Platform Sync
```

Depends on:

```txt
Backend APIs
Web app
Flutter app
PostgreSQL database
JWT token system
```

Required for:

```txt
UAT testing
Final demo
Project submission
```

---

## Wave 9: UAT & Final Demo

```txt
All Modules Completed
   ↓
UAT Testing
   ↓
Bug Fixing
   ↓
Final Demo
   ↓
Project Submission
```

Depends on:

```txt
Backend completed
Web completed
Mobile completed
Integration completed
Critical bugs fixed
```

---

# 13. Critical Dependency Map

```txt
users table must be ready before tasks table
```

```txt
Authentication must be ready before Task Management
```

```txt
JWT middleware must be ready before protected APIs
```

```txt
Backend APIs must be ready before frontend integration
```

```txt
API contract must be fixed before web and mobile development
```

```txt
Same backend must be used by both web and mobile
```

---

# 14. Developer Dependency Map

## Developer 1: Backend Developer

```txt
Backend Setup
   ↓
Database Setup
   ↓
Auth APIs
   ↓
Task APIs
   ↓
API Testing
   ↓
API Contract
```

Developer 1 output is required by Developer 2.

---

## Developer 2: Web + Mobile Developer

```txt
API Contract
   ↓
Next.js Web App
   ↓
Flutter Mobile App
   ↓
Frontend Integration
   ↓
UAT Support
```

Developer 2 depends on Developer 1’s backend APIs.

---

# 15. Final Dependency Diagram

```txt
[Project Setup]
      |
      v
[Node.js + Express Backend]
      |
      v
[PostgreSQL Database]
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
[Postman Testing]
      |
      v
[API Contract]
      |
      +-------------------------+
      |                         |
      v                         v
[Next.js Web App]        [Flutter Mobile App]
      |                         |
      +------------+------------+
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

# 16. Final Build Order

```txt
1. Backend setup
2. PostgreSQL setup
3. Users table
4. Tasks table
5. Register API
6. Login API
7. JWT middleware
8. Profile API
9. Task CRUD APIs
10. API testing
11. API contract
12. Next.js web frontend
13. Flutter mobile app
14. Integration testing
15. UAT
16. Final demo
```
