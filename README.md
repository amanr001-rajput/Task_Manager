# Task Manager – Full Stack Assignment

## 🚀 Overview

This project is a full stack task management application built as part of a backend assignment. It combines a secure REST API with a simple React-based UI to demonstrate real-world application flow from frontend to backend.

---

## ✨ Features

- 🔐 User Registration & Login (JWT Authentication)
- 🔑 Secure password hashing using bcrypt
- 👥 Role-Based Access Control (User & Admin)
- 📌 Task Management (Create, Read, Update, Delete)
- 🛡 Protected routes with middleware
- ✅ Input validation and error handling
- 📄 Swagger API documentation
- ⚛️ Basic React UI for interaction

---

## 🛠 Tech Stack

### Backend

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (jsonwebtoken)
- bcryptjs
- express-validator
- Swagger

### Frontend

- React.js
- Axios
- Basic CSS

---

## 📂 Project Structure

```
backend-assignment/
 ├── src/
 │   ├── config/
 │   ├── controllers/
 │   ├── middleware/
 │   ├── models/
 │   ├── routes/
 │   └── app.js
 │
 ├── client/        # React frontend
 ├── server.js
 └── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```
git clone <your-repo-link>
cd backend-assignment
```

### 2. Install backend dependencies

```
npm install
```

### 3. Install frontend dependencies

```
cd client
npm install
```

### 4. Setup environment variables

Create a `.env` file in root:

```
PORT=8000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

---

## ▶️ Run the Project

### Start backend

```
npm run dev
```

### Start frontend

```
cd client
npm start
```

---

## 🔐 Authentication Flow

- User registers or logs in
- Server returns JWT token
- Token is stored on frontend
- Token is sent in headers for protected requests

---

## 📌 API Endpoints

### Auth

- POST `/api/v1/auth/register`
- POST `/api/v1/auth/login`

### Tasks

- POST `/api/v1/tasks`
- GET `/api/v1/tasks`
- PUT `/api/v1/tasks/:id`
- DELETE `/api/v1/tasks/:id`
- GET `/api/v1/tasks/all` (Admin only)

---

## 📄 API Docs

Swagger available at:
http://localhost:8000/api-docs

---

## 🧠 Scalability Notes

The project follows a modular structure which makes it easy to scale. Authentication and validation are handled via middleware, allowing easy extension. It can be further improved with caching (Redis), containerization (Docker), and load balancing.

---

## 📌 Final Thoughts

This project demonstrates practical backend skills along with basic frontend integration. It focuses on building secure, maintainable, and scalable APIs while providing a simple UI to interact with them.
