# 🔐 Auth API — Simple Login & Registration

A lightweight **REST API** for user authentication built with **Node.js**, **Express**, and **bcrypt** — featuring an in-memory database for rapid prototyping and development.

> This is a **backend-only** project and part of a broader MERN stack journey. No frontend included.

---

## 📦 Tech Stack

| Tool | Purpose |
|------|---------|
| [Express.js](https://expressjs.com/) | HTTP server & routing |
| [bcrypt.js](https://github.com/dcodeIO/bcrypt.js) | Password hashing & verification |
| In-Memory Store | Zero-config data persistence |

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <URL>
cd <project-folder>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
# Standard
npm start

# Development (with hot reload via nodemon)
npm run dev
```

---

## 📡 API Reference

### `GET /users`
Retrieve all registered users.

**Response**
```json
[
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "$2a$10$hashedpassword..."
  }
]
```

---

### `POST /users`
Register a new user.

**Request Body**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "yourpassword"
}
```

**Response**
```json
{
  "message": "User registered successfully"
}
```

---

### `POST /users/auth`
Authenticate a user by password.

**Request Body**
```json
{
  "password": "yourpassword"
}
```

**Response**
```json
{
  "name": "John Doe"
}
```

---

## 🗺️ Roadmap

- [x] User registration (`POST /users`)
- [x] User login/auth (`POST /users/auth`)
- [x] Fetch all users (`GET /users`)
- [ ] Update user (`PATCH /users/:id`)
- [ ] Delete user (`DELETE /users/:id`)
- [ ] Swap in-memory store for **MongoDB**

---

## ⚠️ Notes

> This project uses an **in-memory database**, meaning all data is lost when the server restarts. It is intended for **development and prototyping only** — not for production use.
