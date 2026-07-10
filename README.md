# Task Manager App

A full-stack Task Manager application built for the Full Stack Development Internship task.
Users can register, log in, and manage their own private tasks with add/edit/delete/complete,
filtering, search, pagination, priority levels, due dates, and a completion progress bar.

## Tech Stack

**Frontend:** React, React Router, Axios, plain CSS (with dark/light mode)
**Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, bcryptjs, dotenv

## Folder Structure

```
task-manager-app/
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── models/                   # User.js, Task.js (Mongoose schemas)
│   ├── middleware/                # auth.js (JWT protect), errorHandler.js
│   ├── controllers/               # authController.js, taskController.js
│   ├── routes/                    # authRoutes.js, taskRoutes.js
│   ├── server.js                  # App entry point
│   └── .env.example
└── frontend/
    ├── public/index.html
    └── src/
        ├── api/axios.js           # Axios instance + interceptors
        ├── context/AuthContext.js # Global auth state
        ├── components/            # Navbar, TaskForm, TaskItem, TaskFilter,
        │                          # ProgressBar, PrivateRoute
        ├── pages/                 # Login, Register, Dashboard
        ├── styles/App.css
        ├── App.js
        └── index.js
```

## Features Implemented

- **Authentication**: Register/Login with JWT, passwords hashed with bcrypt, protected routes
  (both API-side middleware and React `PrivateRoute`)
- **CRUD**: Create, read, update, delete tasks — each task is scoped to its owner (`user` field
  checked server-side on every request)
- **Complete/incomplete toggle** via checkbox
- **Filter** by All / Completed / Pending
- **Error handling**: centralized Express error handler + friendly messages in the UI
- **Bonus features included**:
  - Priority field (Low/Medium/High) and optional due date
  - Completed-percentage progress bar
  - Search (by title) + pagination
  - Dark/Light mode toggle (persisted in localStorage)

## Prerequisites

- Node.js v18+
- A MongoDB instance — either local (`mongodb://127.0.0.1:27017`) or a free
  [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

## Setup Instructions

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set your own values:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_manager
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
```

Run the server:

```bash
npm run dev     # with nodemon, for development
# or
npm start
```

The API will be available at `http://localhost:5000/api`.

### 2. Frontend

In a new terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

`.env` should point at your backend:

```
REACT_APP_API_URL=http://localhost:5000/api
```

Run the app:

```bash
npm start
```

The app opens at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint            | Description                          | Auth |
|--------|---------------------|---------------------------------------|------|
| POST   | /api/auth/register  | Register a new user                   | No   |
| POST   | /api/auth/login     | Log in, returns JWT                   | No   |
| GET    | /api/auth/me        | Get current user profile              | Yes  |
| GET    | /api/tasks          | List tasks (filter/search/pagination) | Yes  |
| POST   | /api/tasks          | Create a task                         | Yes  |
| GET    | /api/tasks/:id      | Get a single task                     | Yes  |
| PUT    | /api/tasks/:id      | Update a task / toggle complete       | Yes  |
| DELETE | /api/tasks/:id      | Delete a task                         | Yes  |

Query params supported on `GET /api/tasks`: `status` (`all`|`completed`|`pending`), `search`,
`page`, `limit`.

## Deployment (optional)

- **Frontend**: Deploy the `frontend` folder to [Vercel](https://vercel.com). Set the
  `REACT_APP_API_URL` environment variable to your deployed backend URL.
- **Backend**: Deploy the `backend` folder to [Render](https://render.com) or
  [Railway](https://railway.app). Set `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, and
  `CLIENT_URL` (your deployed frontend URL) as environment variables.

## Screenshots

<img width="1920" height="1080" alt="Screenshot (1039)" src="https://github.com/user-attachments/assets/51afc4fb-7031-4152-82e8-3983f165663e" />
<img width="1920" height="1080" alt="Screenshot (1040)" src="https://github.com/user-attachments/assets/8b34e0e4-eaca-41ce-8e9f-279f8e330a2e" />
<img width="1920" height="1080" alt="Screenshot (1041)" src="https://github.com/user-attachments/assets/01ea147c-b5ac-4660-9710-4586a03590db" />
<img width="1920" height="1080" alt="Screenshot (1042)" src="https://github.com/user-attachments/assets/fe0371e6-5022-4c85-854f-98705b6927f4" />






```

## Notes on Design Decisions

- **JWT stored in localStorage** and attached via an Axios request interceptor; a response
  interceptor auto-logs the user out on a 401 (expired/invalid token).
- **Ownership checks** happen in the controller layer (`taskController.js`) — every read/update/
  delete confirms `task.user === req.user._id` before proceeding, so users can never access
  another user's tasks even by guessing an ID.
- **Validation** happens both client-side (basic required-field checks) and server-side
  (Mongoose schema validation + explicit checks in controllers), since client-side checks alone
  are not trustworthy.
