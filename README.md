# Finance Dashboard System

A full-stack financial management platform built for the Backend Developer Intern assignment.

## 🌟 Overview
This system provides a secure, role-based environment for tracking income and expenses. It features a robust backend architecture using the **Service-Repository** pattern and a premium, responsive frontend.

## 🔑 Demo Credentials
- **Admin**: `admin@test.com` / `password123`
- **Analyst**: `analyst@test.com` / `password123`
- **Viewer**: `viewer@test.com` / `password123`

## 🏗️ Architecture
- **Service Layer**: All business logic (aggregations, calculations) resides in `services/`, keeping controllers thin.
- **RBAC**: Middleware-based authorization (`protect`, `restrictTo`).
- **Data Integrity**: Soft-delete implementation ensures financial history is preserved.
- **Security**: JWT-based sessions, Helmet.js headers, and Rate Limiting.

## 🚀 Getting Started

### Backend
1. `cd server`
2. `npm install`
3. Add `MONGODB_URI` to `.env`
4. `npm run dev`

### Frontend
1. `cd client`
2. `npm install`
3. `npm run dev`

## 📡 API Endpoints
- `POST /api/v1/auth/login`: Authentication
- `GET /api/v1/dashboard/stats`: Aggregated financial data
- `GET /api/v1/transactions`: Paginated transaction list
- `GET /api/v1/users`: User management (Admin only)
