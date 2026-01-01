 Current Task
Project Structure & Routing Setup

 Done Today (2026-01-01)
Frontend
 Route structure implemented in App.jsx
Public routes: /login, /signUp
Admin-protected routes: /admin/dashboard, /admin/tasks, /admin/create-task, /admin/users
User-protected routes: /user/dashboard, /user/tasks, /user/task-details/:id
 PrivateRoute.jsx component created (auth logic not yet implemented)
Accepts allowedRoles prop
Currently just renders nested routes via <Outlet />
Added temporary console.log for debugging role handling
 Linting issues resolved
Removed invalid Cyrillic component <Не найдено />
Ensured proper prop usage
Page Structure
Created placeholder components (text-only for now):
Auth: Login, SignUp
Admin: Dashboard, ManagerTasks, CreateTask, ManagerUsers
User: UserDashboard, MyTasks, ViewTaskDetails


 Known Issues & TODO
 
Critical (Do First)
Implement authentication system
Create AuthContext to manage user state
Add real auth logic to PrivateRoute
Redirect unauthenticated users to /login

Build Backend API

Set up MongoDB connection
Create User model
Implement registration (POST /api/auth/signup)
Implement login (POST /api/auth/login)
Add JWT verification middleware


Medium Priority

Build login form (Login.jsx)
Build sign-up form (SignUp.jsx)
Add 404 page for unmatched routes
Enforce role-based access (admin vs user)


Tech Stack

Frontend
React 18
React Router v6
Vite (dev server)
Backend (Planned)
Node.js + Express
MongoDB + Mongoose
JWT for authentication
bcrypt for password hashing

 Next Steps Plan
 
Create AuthContext
State: user, isAuthenticated
Methods: login(), logout()
Persist token in localStorage
Upgrade PrivateRoute with real checks
Verify authentication status
Validate user role against allowedRoles
Redirect to /login if unauthorized
Build Auth API (Backend)
Initialize Express server
Connect to MongoDB
Define User and Task models
Implement /signup and /login endpoints

Key Notes

Solo development project
User roles: admin, user
Admin: full access (manage tasks + users)
User: view-only access to own tasks

🗂️ Project Structure
123456789101112131415161718192021
TM/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── SignUp.jsx
│   │   │   ├── Admin/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── ManagerTasks.jsx
│   │   │   │   ├── CreateTask.jsx
│   │   │   │   └── ManagerUsers.jsx
│   │   │   └── User/
│   │   │       ├── UserDashboard.jsx
│   │   │       ├── MyTasks.jsx
│   │   │       └── ViewTaskDetails.jsx
│   │   ├── routes/
│   │   │   └── PrivateRoute.jsx
│   │   └── App.jsx
│   └── package.json
└── backend/ (будет создан позже)

Last Updated: 2026-01-01
Project Status: 🟡 In Development (5% complete)
