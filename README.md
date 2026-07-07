# ERP Backend

Backend API for the **ERP – Inventory & Sales Management System**, built with Node.js, Express.js, TypeScript, MongoDB, and JWT Authentication.

---

## Live API

https://erp-backend-7j7q.onrender.com

---

## Frontend

https://erp-frontend-murex-three.vercel.app/

---

## GitHub Repository

https://github.com/sharmin133/erp-backend.git

---

## Tech Stack

* Node.js
* Express.js
* TypeScript
* MongoDB
* Mongoose
* JWT Authentication
* Multer
* Zod
* Cookie Parser

---

## Features

### Authentication

* Register
* Login
* Logout
* JWT Authentication
* Protected Routes

### Authorization

Roles

* Admin
* Manager
* Employee

Role Based Access Control Middleware

---

### Product Module

* Product CRUD
* Product Image Upload
* Search
* Filter
* Sorting
* Pagination



---

### Sales Module

* Create Sale
* Multiple Products
* Automatic Stock Reduction
* Prevent Insufficient Stock
* Automatic Grand Total Calculation
* Store Sale History

---

### Dashboard API

Returns

* Total Products
* Total Sales
* Low Stock Products

---

## Backend Architecture

* Feature Based Architecture
* Generic Query Builder
* Global Error Handler
* Async Handler
* Reusable API Response
* Custom API Error
* Zod Validation
* Authentication Middleware
* Authorization Middleware
* Multer Image Upload

---

## Folder Structure

```text
src
├── config
├── middlewares
├── modules
│   ├── auth
│   ├── dashboard
│   ├── product
│   ├── role
│   ├── sales
│   └── user
├── utils
├── app.ts
└── server.ts
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/sharmin133/erp-backend.git
```

Move into the project

```bash
cd erp-backend
```

Install dependencies

```bash
pnpm install
```

Create a `.env` file

```env
PORT=5000

NODE_ENV=development

DB_URL=your_mongodb_connection_string

JWT_SECRET=your_secret_key

JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:5173
```

Run the development server

```bash
pnpm dev
```

Build the project

```bash
pnpm build
```

---

## API Endpoints

### Authentication

```text
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me
```

### Products

```text
GET    /api/products
GET    /api/products/:id
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id
```

### Sales

```text
POST   /api/sales
GET    /api/sales
```

### Dashboard

```text
GET    /api/dashboard
```

---

## Image Upload

Supported formats

* JPG
* JPEG
* PNG
* WEBP

Maximum file size

```
5 MB
```

---



## Deployment

* Backend: Render
* Database: MongoDB Atlas

---

