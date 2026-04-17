#  FRM Backend API

##  Overview

This project is a **modular backend API system** designed to manage the full lifecycle of visitors, interactions, candidates, documents, and follow-up tasks (CTAs).

It enables organizations to:

* Track visitor engagement
* Convert visitors into candidates
* Manage follow-ups efficiently
* Monitor system activity through audit logs and dashboards

---

##  Tech Stack

* Node.js
* Express.js
* PostgreSQL
* Prisma ORM
* JWT Authentication
* Zod Validation
* Multer (File Upload)

---

##  Architecture

The project follows a **modular layered architecture**:

* **Routes** → API endpoints
* **Controllers** → Request handling
* **Services** → Business logic
* **Repositories** → Database operations
* **Middleware** → Authentication & Authorization
* **Validation** → Input validation

---

##  Authentication & Authorization

* JWT-based authentication
* Role-Based Access Control (RBAC)
* All protected endpoints require:

```
Authorization: Bearer <accessToken>
```

---

##  Core Business Flow

```
Visitor → Interaction → Candidate → Resume → CTA
```

---

## 📡 API Base URL

```
http://localhost:4000/api/v1
```

---

##  Main Modules

### 1. Auth

* User login
* Token generation

### 2. Admin

* Manage users
* Manage roles & permissions

### 3. Visitors

* Register visitors
* Update visitor data

### 4. Interactions

* Track user engagement

### 5. Candidates

* Convert visitors to candidates
* Store structured responses

### 6. Documents

* Upload resumes
* Link documents to candidates

### 7. CTA (Tasks)

* Create follow-up tasks
* Manage task lifecycle

### 8. Dashboard

* Display system metrics

### 9. Audit Logs

* Track all system operations

---

##  Quick API Flow (Demo Ready)

1. Login
2. Create Visitor
3. Create Interaction
4. Create Candidate
5. Upload Resume
6. Create CTA
7. Update CTA Status
8. View Dashboard
9. View Audit Logs

---

##  Setup Instructions

### 1. Install dependencies

```bash
npm install
```

---

### 2. Environment Variables

Create `.env` file:

```env
PORT=4000
DATABASE_URL=your_database_url
JWT_SECRET=your_secret
```

---

### 3. Prisma Setup

```bash
npx prisma generate
npx prisma migrate dev
```

---

### 4. Run Server

```bash
npm run dev
```

---

##  File Upload

Upload resume via:

```
POST /api/v1/candidates/:id/resume
```

* Use `form-data`
* Key: `file`

---

## Key Endpoints

| Module       | Endpoint                    | Description        |
| ------------ | --------------------------- | ------------------ |
| Auth         | POST /auth/login            | Login              |
| Admin        | GET /admin/users            | List users         |
| Visitors     | POST /visitors              | Create visitor     |
| Interactions | POST /interactions          | Create interaction |
| Candidates   | POST /candidates            | Create candidate   |
| Documents    | POST /candidates/:id/resume | Upload resume      |
| CTA          | POST /ctas                  | Create task        |
| CTA          | PATCH /ctas/:id/status      | Update task        |
| Dashboard    | GET /dashboard/metrics      | Metrics            |
| Audit        | GET /audit-logs             | Logs               |

---

##  Important Notes

* All APIs require **valid JWT token**
* User must be `ACTIVE`
* Validation applied on all requests
* Supports relational data flow between entities
* Audit logging enabled for tracking

---

##  Delivery Summary

This backend provides:

* Full visitor lifecycle management
* Candidate tracking system
* Resume upload functionality
* Task management (CTA)
* Dashboard analytics
* Audit logging



