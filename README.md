# Smart Student Task & Productivity Management System

This repository contains a progressive, 8-level structured learning path that culminates in a fully-featured Task Management Application.

## Features (Final Complete Project)
- **Modern UI:** Glassmorphism design with custom CSS animations and responsive layouts.
- **Authentication:** JWT-based user login and registration with Bcrypt password hashing.
- **Security:** Integrated `helmet` for strict Content Security Policies (CSP) and `express-rate-limit` for brute-force protection.
- **API Integration:** Full CRUD operations seamlessly connected to a MongoDB database.
- **Optimized Backend:** Uses Memory Caching middleware to optimize heavy loads and Morgan for request logging.

---

## Project Structure

### Levels 1 to 4 (Learning Modules)
The project is divided into 4 progressive levels, each containing 2 specific tasks:
- **Level 1 (Backend Basics):** 
  - `Task-1`: Basic Node/Express Setup
  - `Task-2`: Express Routing & Middleware
- **Level 2 (Frontend & UI):** 
  - `Task-3`: Advanced Responsive UI (Bootstrap 5 + Custom Animations)
  - `Task-4`: Dynamic DOM Manipulation (Password Strength Checker)
- **Level 3 (Database & API):** 
  - `Task-5`: MongoDB & Mongoose Integration
  - `Task-6`: JWT User Authentication System
- **Level 4 (Advanced Concepts):** 
  - `Task-7`: External API Integration (Weather Forecast)
  - `Task-8`: Server Memory Caching & Logging Middleware

### Final Project
The `Final-Complete-Project` folder merges all the concepts from the 8 tasks into a unified, secure, MVC-structured web application.

---

## Technology Stack
* **Frontend:** HTML5, CSS3, Vanilla JavaScript, Bootstrap 5, EJS
* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose
* **Security & Auth:** JSON Web Tokens (JWT), Bcrypt.js, Helmet, Express-Rate-Limit

---

## How to Run Locally

### Prerequisites
Before running this project, ensure you have the following installed on your machine:
- **[Node.js](https://nodejs.org/)** (v16 or higher)
- **[MongoDB](https://www.mongodb.com/)** (Running locally on default port `27017`, or swap the `MONGO_URI` with a free MongoDB Atlas cloud URI)

### 1. Running Individual Tasks (Levels 1-4)
To test the individual learning modules:
1. Open a terminal and navigate to the task folder (e.g., `cd Level-1/Task-1`).
2. Run `npm install` to install dependencies.
3. Run `npm start` to start the server. *(Note: Tasks 3 and 4 are frontend-only; just double-click `index.html` to view).*

### 2. Environment Variables
Before running the final project, you must create a `.env` file inside the `Final-Complete-Project` directory with the following variables:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smarttaskdb
JWT_SECRET=supersecretproduction123
```

### 3. Running the Final Complete Project
To run the fully-integrated version of the system:
1. Ensure **MongoDB** is installed and running locally on port `27017`.
2. Navigate to the final project folder: `cd Final-Complete-Project`
3. Install dependencies: `npm install`
4. Seed the database with a test user: `npm run seed` 
   *(Test User Credentials -> Username: `demo`, Password: `password123`)*
5. Start the development server: `npm run dev`
6. Open your browser and navigate to **`http://localhost:5000`** to access the application.