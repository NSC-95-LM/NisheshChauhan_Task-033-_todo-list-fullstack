# NisheshChauhan_Task(33)

## Summary
A full-stack To-Do List Application built with **Node.js**, **ExpressJS**, **MongoDB (Mongoose)**, and **React (Vite + Axios)**. The backend follows a modular **Controller → Service → Routes** architecture with centralized error handling, and the frontend integrates seamlessly with all RESTful APIs for real-time task management.

## What it Does?
- **Backend (`PORT 8081`)**:
  - Connects to MongoDB via Mongoose
  - Implements Controller → Service → Routes structure (`/todos`)
  - Supports full CRUD: create, read (all & by ID), update title, toggle completion status, reorder tasks, search/filter (`?search=&status=`), and clear completed tasks
  - Returns standardized JSON responses (`success`, `message`, `data`) with appropriate HTTP status codes (`200`, `201`, `400`, `404`, `500`)
- **Frontend (`React + Axios`)**:
  - Dynamically fetches, adds, edits, toggles, reorders, searches, filters, and deletes tasks
  - Displays loading indicators and user-friendly error messages on API failures

## Project Structure
```
NisheshChauhan_Task(33)/
├── backend/
│   ├── config/
│   │   └── db.js                # MongoDB connection
│   ├── controllers/
│   │   └── todo.controller.js   # Request/response handlers
│   ├── middleware/
│   │   └── errorHandler.js      # Centralized error handling
│   ├── models/
│   │   └── todo.model.js        # Mongoose Todo schema
│   ├── routes/
│   │   └── todo.routes.js       # Modular /todos routes
│   ├── services/
│   │   └── todo.service.js      # Business logic & DB queries
│   ├── .env.example
│   ├── .gitignore
│   ├── index.js                 # Server entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TodoForm.jsx
│   │   │   └── TodoItem.jsx
│   │   ├── services/
│   │   │   └── todoApi.js       # Axios API client
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── README.md
└── submission steps.md
```

## Routes and Endpoints
- `GET /todos` — Retrieve all tasks (supports `?search=` and `?status=active|completed`)
- `GET /todos/:id` — Retrieve a single task by ID
- `POST /todos` — Create a new task (`{ "title": "..." }`)
- `PUT /todos/:id` — Update task title (`{ "title": "..." }`)
- `PATCH /todos/:id/status` — Toggle/set completion (`{ "isCompleted": true }`)
- `PATCH /todos/reorder` — Reposition task (`{ "taskId": "...", "targetPosition": 1 }`)
- `DELETE /todos/completed` — Clear all completed tasks
- `DELETE /todos/:id` — Delete a task by ID

## Environment Variables

### Backend (`backend/.env`)
```env
PORT=8081
MONGO_URI=mongodb://127.0.0.1:27017/todo_app
CLIENT_URL=http://localhost:5173
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:8081
```

## How to Run?
1. **Backend**:
   ```bash
   cd backend
   npm install
   cp .env.example .env
   npm run dev
   ```
2. **Frontend**:
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   npm run dev
   ```

## Challenges Faced & Solutions
- **Route Ordering in Express**: `PATCH /todos/reorder` and `DELETE /todos/completed` would be matched by `/:id` if placed after it, causing Mongoose `CastError`. Solved by registering static routes (`/reorder`, `/completed`) before `/:id`.
- **CORS & Environment Configuration**: Frontend and backend run on different ports/domains. Solved by configuring `cors({ origin: process.env.CLIENT_URL })` on the backend and `VITE_API_URL` in Axios on the frontend.
- **State Synchronization**: Keeping UI state in sync after reordering or clearing completed tasks. Solved by returning updated task lists from the backend and updating React state immediately on response.
