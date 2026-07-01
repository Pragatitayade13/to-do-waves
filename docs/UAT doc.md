# User Acceptance Testing Document

## To-Do List Management Web & Mobile Application

---

## 1. Document Information

**Project Name:** To-Do List Management System
**Document Type:** User Acceptance Testing Document
**Project Type:** Web Application + Mobile Application
**Backend Technology:** Node.js, Express.js, PostgreSQL
**Web Frontend:** Next.js
**Mobile App:** Flutter
**Database:** PostgreSQL
**Project Size:** Mini Project
**Version:** 1.0

---

## 2. Purpose of UAT

The purpose of User Acceptance Testing is to verify that the To-Do List Management System works correctly according to the approved requirements.

This testing will confirm that:

* Users can register successfully.
* Users can log in securely.
* JWT authentication works properly.
* Users can manage only their own tasks.
* Web app and mobile app use the same backend.
* Task data remains synced between web and mobile.
* The project is ready for final demonstration and submission.

---

## 3. Scope of UAT

This UAT document covers only two modules:

1. **Authentication & User Module**
2. **Task / To-Do Management Module**

The UAT will be performed for:

* Backend APIs
* Next.js web application
* Flutter mobile application
* PostgreSQL database integration
* Web and mobile data synchronization

---

## 4. Out of Scope

The following features are not part of UAT because they are not included in the mini project scope:

* Admin panel
* Role-based access control
* Notifications
* Email verification
* Password reset
* Team collaboration
* Task sharing
* Subtasks
* File attachments
* Reports and analytics
* Real-time socket sync
* Payment integration
* AI features

---

## 5. UAT Testing Environment

### Backend Environment

| Item              | Details                     |
| ----------------- | --------------------------- |
| Backend Framework | Node.js + Express.js        |
| Database          | PostgreSQL                  |
| Auth Method       | JWT                         |
| API Testing Tool  | Postman / Thunder Client    |
| Local Backend URL | `http://localhost:5000/api` |

---

### Web Environment

| Item          | Details                 |
| ------------- | ----------------------- |
| Web Framework | Next.js                 |
| Browser       | Chrome / Edge           |
| Local Web URL | `http://localhost:3000` |
| Token Storage | localStorage            |

---

### Mobile Environment

| Item                   | Details                                    |
| ---------------------- | ------------------------------------------ |
| Mobile Framework       | Flutter                                    |
| Testing Device         | Android Emulator / Physical Android Device |
| Token Storage          | SharedPreferences                          |
| Backend URL for Mobile | `http://YOUR_LAPTOP_IP:5000/api`           |

Example:

```txt
http://192.168.1.5:5000/api
```

---

## 6. UAT Entry Criteria

UAT should start only when:

1. Backend server is running.
2. PostgreSQL database is connected.
3. Users table is created.
4. Tasks table is created.
5. Auth APIs are completed.
6. Task APIs are completed.
7. Next.js web app is connected to backend.
8. Flutter app is connected to backend.
9. Basic frontend screens are ready.
10. Test data is available or can be created.

---

## 7. UAT Exit Criteria

UAT will be considered complete when:

1. All critical test cases pass.
2. User registration works.
3. User login works.
4. JWT authentication works.
5. User profile works.
6. Task creation works.
7. Task listing works.
8. Task update works.
9. Task delete works.
10. Task complete function works.
11. Filters work correctly.
12. Web and mobile sync works.
13. Users cannot access other users’ tasks.
14. No major blocking bug remains.
15. Final demo scenario is successfully completed.

---

## 8. Test User Data

### Test User 1

| Field    | Value                                             |
| -------- | ------------------------------------------------- |
| Name     | Pragati Tayade                                    |
| Email    | [pragati@example.com](mailto:pragati@example.com) |
| Password | 123456                                            |

---

### Test User 2

| Field    | Value                                       |
| -------- | ------------------------------------------- |
| Name     | Amit Sharma                                 |
| Email    | [amit@example.com](mailto:amit@example.com) |
| Password | 123456                                      |

---

## 9. Module 1: Authentication & User Module UAT

---

## UAT-AUTH-01: User Registration with Valid Data

### Objective

Verify that a new user can register successfully.

### Preconditions

* Backend server is running.
* PostgreSQL database is connected.
* Email is not already registered.

### Test Steps

1. Open web or mobile register screen.
2. Enter name: `Pragati Tayade`.
3. Enter email: `pragati@example.com`.
4. Enter password: `123456`.
5. Click Register.

### Expected Result

* User should be registered successfully.
* Success message should be shown.
* User data should be saved in `users` table.
* Password should be stored in hashed format.

### Status

Pass / Fail

---

## UAT-AUTH-02: Registration with Duplicate Email

### Objective

Verify that the system does not allow duplicate email registration.

### Preconditions

* `pragati@example.com` is already registered.

### Test Steps

1. Open register screen.
2. Enter same email: `pragati@example.com`.
3. Enter valid name and password.
4. Click Register.

### Expected Result

* Registration should fail.
* Error message should show: `Email already exists`.
* Duplicate user should not be inserted in the database.

### Status

Pass / Fail

---

## UAT-AUTH-03: Registration with Empty Fields

### Objective

Verify that required registration fields are validated.

### Test Steps

1. Open register screen.
2. Keep name empty.
3. Keep email empty.
4. Keep password empty.
5. Click Register.

### Expected Result

* Registration should fail.
* Validation messages should appear:

  * Name is required
  * Email is required
  * Password is required

### Status

Pass / Fail

---

## UAT-AUTH-04: Registration with Invalid Email

### Objective

Verify that invalid email format is rejected.

### Test Steps

1. Open register screen.
2. Enter name: `Pragati`.
3. Enter email: `pragatiemail`.
4. Enter password: `123456`.
5. Click Register.

### Expected Result

* Registration should fail.
* Error message should show: `Valid email is required`.

### Status

Pass / Fail

---

## UAT-AUTH-05: Registration with Weak Password

### Objective

Verify that weak password is rejected.

### Test Steps

1. Open register screen.
2. Enter valid name and email.
3. Enter password: `123`.
4. Click Register.

### Expected Result

* Registration should fail.
* Error message should show: `Password must be at least 6 characters`.

### Status

Pass / Fail

---

## UAT-AUTH-06: User Login with Valid Credentials

### Objective

Verify that registered user can log in successfully.

### Preconditions

* User is already registered.

### Test Steps

1. Open login screen.
2. Enter email: `pragati@example.com`.
3. Enter password: `123456`.
4. Click Login.

### Expected Result

* Login should be successful.
* JWT token should be generated.
* User should be redirected to dashboard.
* Token should be stored in localStorage for web.
* Token should be stored in SharedPreferences for mobile.

### Status

Pass / Fail

---

## UAT-AUTH-07: Login with Wrong Password

### Objective

Verify that login fails with incorrect password.

### Test Steps

1. Open login screen.
2. Enter email: `pragati@example.com`.
3. Enter password: `wrongpassword`.
4. Click Login.

### Expected Result

* Login should fail.
* Error message should show: `Invalid email or password`.

### Status

Pass / Fail

---

## UAT-AUTH-08: Login with Unregistered Email

### Objective

Verify that login fails for unregistered user.

### Test Steps

1. Open login screen.
2. Enter email: `unknown@example.com`.
3. Enter password: `123456`.
4. Click Login.

### Expected Result

* Login should fail.
* Error message should show: `Invalid email or password`.

### Status

Pass / Fail

---

## UAT-AUTH-09: Access Profile with Valid Token

### Objective

Verify that logged-in user can view profile.

### Preconditions

* User is logged in.
* Valid JWT token is available.

### Test Steps

1. Log in with valid credentials.
2. Open profile page.
3. Call profile API with token.

### Expected Result

* Profile should display user name and email.
* Password should not be displayed.
* API should return logged-in user details.

### Status

Pass / Fail

---

## UAT-AUTH-10: Access Profile without Token

### Objective

Verify that protected profile API is blocked without token.

### Test Steps

1. Remove JWT token from frontend storage.
2. Try to open profile page.
3. Call profile API without token.

### Expected Result

* Access should be denied.
* User should be redirected to login.
* Error message should show: `Access denied. Token missing`.

### Status

Pass / Fail

---

## UAT-AUTH-11: Logout User

### Objective

Verify that user can log out successfully.

### Preconditions

* User is logged in.

### Test Steps

1. Click Logout button.
2. Check local token storage.
3. Try to access dashboard again.

### Expected Result

* JWT token should be removed.
* User should be redirected to login screen.
* Dashboard should not be accessible after logout.

### Status

Pass / Fail

---

## 10. Module 2: Task / To-Do Management Module UAT

---

## UAT-TASK-01: Create Task with Valid Data

### Objective

Verify that logged-in user can create a task.

### Preconditions

* User is logged in.
* Valid JWT token is available.

### Test Steps

1. Open task dashboard.
2. Click Add Task.
3. Enter title: `Complete backend APIs`.
4. Enter description: `Finish authentication and task APIs`.
5. Select priority: `high`.
6. Select due date: `2026-07-05`.
7. Click Save.

### Expected Result

* Task should be created successfully.
* Task should appear in task list.
* Task should be saved in `tasks` table with correct `user_id`.
* Default status should be `pending`.

### Status

Pass / Fail

---

## UAT-TASK-02: Create Task without Title

### Objective

Verify that task title is required.

### Preconditions

* User is logged in.

### Test Steps

1. Open Add Task screen.
2. Keep title empty.
3. Enter optional description.
4. Click Save.

### Expected Result

* Task should not be created.
* Error message should show: `Task title is required`.

### Status

Pass / Fail

---

## UAT-TASK-03: Create Task without Login

### Objective

Verify that unauthenticated users cannot create tasks.

### Test Steps

1. Remove token from storage.
2. Try to call create task API.
3. Try to submit add task form.

### Expected Result

* Task should not be created.
* User should be redirected to login.
* API should return access denied error.

### Status

Pass / Fail

---

## UAT-TASK-04: View All Own Tasks

### Objective

Verify that logged-in user can view only their own tasks.

### Preconditions

* User is logged in.
* User has at least one task.

### Test Steps

1. Log in as `pragati@example.com`.
2. Open task list page.
3. Observe displayed tasks.

### Expected Result

* Only Pragati’s tasks should be displayed.
* Other users’ tasks should not appear.

### Status

Pass / Fail

---

## UAT-TASK-05: Empty Task List

### Objective

Verify that proper empty state is shown when user has no tasks.

### Preconditions

* User is logged in.
* User has no tasks.

### Test Steps

1. Log in with a user who has no tasks.
2. Open task dashboard.

### Expected Result

* Empty message should appear:
  `No tasks found. Create your first task.`
* Add task button should be visible.

### Status

Pass / Fail

---

## UAT-TASK-06: View Single Task

### Objective

Verify that user can view details of one own task.

### Preconditions

* User is logged in.
* User has at least one task.

### Test Steps

1. Open task list.
2. Click on a task.
3. Open task detail view.

### Expected Result

* Task title, description, status, priority, and due date should be displayed.
* User should only be able to view their own task.

### Status

Pass / Fail

---

## UAT-TASK-07: Update Task with Valid Data

### Objective

Verify that user can update their own task.

### Preconditions

* User is logged in.
* User has at least one task.

### Test Steps

1. Open task list.
2. Click Edit on a task.
3. Change title to `Complete full backend`.
4. Change status to `in-progress`.
5. Change priority to `high`.
6. Click Save.

### Expected Result

* Task should be updated successfully.
* Updated values should appear in task list.
* `updated_at` should change in database.

### Status

Pass / Fail

---

## UAT-TASK-08: Update Task with Empty Title

### Objective

Verify that empty task title is not allowed while updating.

### Preconditions

* User is logged in.
* User has at least one task.

### Test Steps

1. Open edit task screen.
2. Remove task title.
3. Click Save.

### Expected Result

* Task should not be updated.
* Error message should show: `Task title is required`.

### Status

Pass / Fail

---

## UAT-TASK-09: Delete Own Task

### Objective

Verify that user can delete their own task.

### Preconditions

* User is logged in.
* User has at least one task.

### Test Steps

1. Open task list.
2. Click Delete on a task.
3. Confirm delete.

### Expected Result

* Task should be deleted successfully.
* Task should be removed from task list.
* Task should be removed from PostgreSQL database.

### Status

Pass / Fail

---

## UAT-TASK-10: Mark Task as Completed

### Objective

Verify that user can mark task as completed.

### Preconditions

* User is logged in.
* User has a pending or in-progress task.

### Test Steps

1. Open task list.
2. Click Mark Complete on a task.

### Expected Result

* Task status should change to `completed`.
* Completed badge should appear.
* Database should store status as `completed`.

### Status

Pass / Fail

---

## UAT-TASK-11: Mark Already Completed Task

### Objective

Verify system behavior when task is already completed.

### Preconditions

* User is logged in.
* Task status is already `completed`.

### Test Steps

1. Open completed task.
2. Click Mark Complete again.

### Expected Result

* System should either keep task completed or show message:
  `Task is already completed`.
* No duplicate update issue should occur.

### Status

Pass / Fail

---

## UAT-TASK-12: Filter Tasks by Status

### Objective

Verify that user can filter tasks by status.

### Preconditions

* User has tasks with different statuses.

### Test Steps

1. Open task list.
2. Select status filter: `pending`.
3. Observe results.
4. Select status filter: `completed`.
5. Observe results.

### Expected Result

* Pending filter should show only pending tasks.
* Completed filter should show only completed tasks.
* Other status tasks should not appear in filtered result.

### Status

Pass / Fail

---

## UAT-TASK-13: Filter Tasks by Priority

### Objective

Verify that user can filter tasks by priority.

### Preconditions

* User has tasks with different priorities.

### Test Steps

1. Open task list.
2. Select priority filter: `high`.
3. Observe results.
4. Select priority filter: `low`.
5. Observe results.

### Expected Result

* High filter should show only high-priority tasks.
* Low filter should show only low-priority tasks.
* Other priority tasks should not appear in filtered result.

### Status

Pass / Fail

---

## UAT-TASK-14: Combined Filter by Status and Priority

### Objective

Verify that combined filters work correctly.

### Preconditions

* User has tasks with different statuses and priorities.

### Test Steps

1. Open task list.
2. Select status: `completed`.
3. Select priority: `high`.
4. Observe results.

### Expected Result

* Only tasks with status `completed` and priority `high` should be displayed.

### Status

Pass / Fail

---

## UAT-TASK-15: Unauthorized Access to Another User’s Task

### Objective

Verify that one user cannot access another user’s task.

### Preconditions

* User 1 and User 2 both exist.
* User 1 has at least one task.
* User 2 is logged in.

### Test Steps

1. Log in as User 2.
2. Try to access User 1’s task ID using API.
3. Try to update or delete User 1’s task.

### Expected Result

* Access should be blocked.
* API should return `Unauthorized access` or `Task not found`.
* User 1’s task should remain unchanged.

### Status

Pass / Fail

---

## 11. Web Application UAT

---

## UAT-WEB-01: Web Register Page Loads

### Objective

Verify that the register page opens correctly on web.

### Test Steps

1. Open `/register`.
2. Check all form fields.

### Expected Result

* Name, email, password, and register button should be visible.
* Login link should be visible.

### Status

Pass / Fail

---

## UAT-WEB-02: Web Login Page Loads

### Objective

Verify that the login page opens correctly on web.

### Test Steps

1. Open `/login`.
2. Check all form fields.

### Expected Result

* Email, password, and login button should be visible.
* Register link should be visible.

### Status

Pass / Fail

---

## UAT-WEB-03: Web Dashboard Loads after Login

### Objective

Verify that logged-in web user can access dashboard.

### Preconditions

* User is logged in.

### Test Steps

1. Login from web.
2. Navigate to `/dashboard`.

### Expected Result

* Dashboard should open.
* Welcome message should appear.
* Task summary should appear.

### Status

Pass / Fail

---

## UAT-WEB-04: Web Blocks Dashboard without Login

### Objective

Verify that dashboard is protected.

### Test Steps

1. Remove token from localStorage.
2. Open `/dashboard`.

### Expected Result

* User should be redirected to login page.
* Dashboard should not be visible.

### Status

Pass / Fail

---

## UAT-WEB-05: Web Task CRUD Works

### Objective

Verify complete task operations from web.

### Test Steps

1. Login from web.
2. Create a task.
3. Edit the task.
4. Mark it complete.
5. Delete the task.

### Expected Result

* All task actions should work successfully from web.

### Status

Pass / Fail

---

## UAT-WEB-06: Web Responsive UI

### Objective

Verify that web UI works on different screen sizes.

### Test Steps

1. Open web app on desktop browser.
2. Resize browser to tablet width.
3. Resize browser to mobile width.

### Expected Result

* UI should not break.
* Forms should remain usable.
* Task cards/list should display properly.

### Status

Pass / Fail

---

## 12. Mobile Application UAT

---

## UAT-MOB-01: Mobile App Launches

### Objective

Verify that Flutter app opens successfully.

### Test Steps

1. Run Flutter app.
2. Wait for splash screen.

### Expected Result

* App should launch without crash.
* Splash screen should appear.

### Status

Pass / Fail

---

## UAT-MOB-02: Mobile Register Works

### Objective

Verify user registration from mobile app.

### Test Steps

1. Open register screen.
2. Enter valid name, email, and password.
3. Tap Register.

### Expected Result

* User should register successfully.
* Success message should appear.
* User should navigate to login screen or dashboard.

### Status

Pass / Fail

---

## UAT-MOB-03: Mobile Login Works

### Objective

Verify user login from mobile app.

### Test Steps

1. Open login screen.
2. Enter valid email and password.
3. Tap Login.

### Expected Result

* Login should be successful.
* Token should be saved in SharedPreferences.
* User should navigate to dashboard.

### Status

Pass / Fail

---

## UAT-MOB-04: Mobile Keeps User Logged In

### Objective

Verify saved token behavior after app restart.

### Preconditions

* User is logged in.

### Test Steps

1. Close mobile app.
2. Reopen mobile app.

### Expected Result

* If valid token exists, user should go to dashboard.
* User should not need to login again.

### Status

Pass / Fail

---

## UAT-MOB-05: Mobile Task CRUD Works

### Objective

Verify complete task operations from mobile app.

### Test Steps

1. Login from mobile.
2. Create a task.
3. Edit the task.
4. Mark it complete.
5. Delete the task.

### Expected Result

* All task actions should work successfully from mobile.

### Status

Pass / Fail

---

## UAT-MOB-06: Mobile Pull to Refresh

### Objective

Verify task list refresh behavior.

### Test Steps

1. Open task list.
2. Pull down to refresh.

### Expected Result

* Task list should reload from backend.
* Latest task data should appear.

### Status

Pass / Fail

---

## UAT-MOB-07: Mobile Logout Works

### Objective

Verify logout behavior from mobile.

### Test Steps

1. Login from mobile.
2. Tap Logout.
3. Reopen app.

### Expected Result

* Token should be removed from SharedPreferences.
* User should be redirected to login screen.

### Status

Pass / Fail

---

## 13. Web and Mobile Sync UAT

---

## UAT-SYNC-01: Task Created on Web Appears on Mobile

### Objective

Verify shared backend sync between web and mobile.

### Preconditions

* Same user account exists.
* User is logged in on web and mobile.

### Test Steps

1. Create a task from web.
2. Open mobile app.
3. Refresh task list.

### Expected Result

* Task created from web should appear in mobile app.

### Status

Pass / Fail

---

## UAT-SYNC-02: Task Created on Mobile Appears on Web

### Objective

Verify mobile-created task appears on web.

### Test Steps

1. Create a task from mobile app.
2. Open web dashboard.
3. Refresh task list.

### Expected Result

* Task created from mobile should appear on web.

### Status

Pass / Fail

---

## UAT-SYNC-03: Task Updated on Web Appears Updated on Mobile

### Objective

Verify task update sync from web to mobile.

### Test Steps

1. Edit task title from web.
2. Open mobile app.
3. Refresh task list.

### Expected Result

* Updated task title should appear on mobile.

### Status

Pass / Fail

---

## UAT-SYNC-04: Task Completed on Mobile Appears Completed on Web

### Objective

Verify completion sync from mobile to web.

### Test Steps

1. Mark task completed from mobile.
2. Refresh web task list.

### Expected Result

* Task status should show `completed` on web.

### Status

Pass / Fail

---

## UAT-SYNC-05: Task Deleted on Web Disappears from Mobile

### Objective

Verify delete sync between platforms.

### Test Steps

1. Delete task from web.
2. Refresh mobile task list.

### Expected Result

* Deleted task should not appear on mobile.

### Status

Pass / Fail

---

## 14. Backend API UAT Checklist

| API                       | Method | Expected Result                         | Status      |
| ------------------------- | ------ | --------------------------------------- | ----------- |
| `/api/health`             | GET    | Backend health response returns success | Pass / Fail |
| `/api/auth/register`      | POST   | User registration works                 | Pass / Fail |
| `/api/auth/login`         | POST   | User login returns JWT token            | Pass / Fail |
| `/api/auth/profile`       | GET    | Profile works with valid token          | Pass / Fail |
| `/api/tasks`              | POST   | Task creation works                     | Pass / Fail |
| `/api/tasks`              | GET    | User task list returns                  | Pass / Fail |
| `/api/tasks/:id`          | GET    | Single task details return              | Pass / Fail |
| `/api/tasks/:id`          | PUT    | Task update works                       | Pass / Fail |
| `/api/tasks/:id`          | DELETE | Task delete works                       | Pass / Fail |
| `/api/tasks/:id/complete` | PATCH  | Task completed successfully             | Pass / Fail |

---

## 15. UAT Defect Log Format

Use the following format to record bugs found during UAT.

| Defect ID | Module | Description                  | Severity | Status | Assigned To |
| --------- | ------ | ---------------------------- | -------- | ------ | ----------- |
| DEF-001   | Auth   | Login button not working     | High     | Open   | Developer 2 |
| DEF-002   | Task   | Task not saving in database  | Critical | Open   | Developer 1 |
| DEF-003   | Mobile | Token not saving after login | High     | Open   | Developer 2 |

---

## 16. Severity Levels

| Severity | Meaning                                          |
| -------- | ------------------------------------------------ |
| Critical | System cannot continue or core feature is broken |
| High     | Important feature not working                    |
| Medium   | Feature works but has issue                      |
| Low      | Minor UI or text issue                           |

---

## 17. UAT Sign-Off Criteria

The project can be signed off when:

1. All authentication test cases are passed.
2. All task management test cases are passed.
3. Web application test cases are passed.
4. Mobile application test cases are passed.
5. Web-mobile sync test cases are passed.
6. No critical or high-severity defect remains open.
7. Final demo flow works successfully.

---

## 18. Final Demo Acceptance Flow

The final acceptance demo should follow this flow:

1. Open web application.
2. Register a new user.
3. Login from web.
4. Create a task from web.
5. Open mobile application.
6. Login with the same user account.
7. Show same task on mobile.
8. Mark task as completed from mobile.
9. Refresh web task list.
10. Show completed task status on web.
11. Edit task from web.
12. Refresh mobile task list.
13. Show updated task on mobile.
14. Delete task from mobile or web.
15. Show empty task list.

---

## 19. UAT Approval Section

| Role                      | Name | Signature | Date |
| ------------------------- | ---- | --------- | ---- |
| Project Owner             |      |           |      |
| Backend Developer         |      |           |      |
| Frontend/Mobile Developer |      |           |      |
| Tester                    |      |           |      |
| Faculty / Reviewer        |      |           |      |

---

## 20. Conclusion

This UAT document defines the acceptance testing process for the To-Do List Management Web and Mobile Application.

The system will be accepted only when the two main modules, Authentication & User Management and Task / To-Do Management, work correctly across backend, web frontend, and mobile app.

The most important acceptance point is that both the Next.js web app and Flutter mobile app must use the same Node.js backend and PostgreSQL database, so the same user tasks remain available and updated across both platforms.
