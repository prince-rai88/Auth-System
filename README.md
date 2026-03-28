# Auth System — Full-Stack (Django + DRF + React/Vite)

## Overview
A production-ready authentication and task management app with JWT authentication, role-based access control (RBAC), and a React (Vite) frontend. Users can register, log in, and manage tasks; admins can manage all tasks.

## Tech Stack
- Backend: Django, Django REST Framework, SimpleJWT, drf-spectacular, django-cors-headers
- Frontend: React, Vite, Axios
- Database: SQLite (dev)
- DevOps: Docker, Docker Compose

## Project Structure
```
Auth_System/
├── backend/
├── frontend/
├── README.md
└── postman_collection.json
```

## Backend Setup (Local)
```bash
cd backend
pip install -r ../requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```
Backend: http://localhost:8000

## Frontend Setup (Local)
```bash
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:5173

## Docker Setup (Recommended)
1. Create env file:
```bash
cp backend/.env.example backend/.env
```

2. Build and run:
```bash
docker compose up --build
```

3. URLs:
- Backend: http://localhost:8000
- Frontend: http://localhost:5173
- Swagger: http://localhost:8000/api/docs/

## Postman Collection
Import `postman_collection.json` into Postman. It includes register, login, and task CRUD requests.

## API Endpoints
- `POST /api/register` → Create user
- `POST /api/login` → Obtain access & refresh JWT tokens
- `GET /api/tasks/` → List tasks
- `POST /api/tasks/` → Create task
- `GET /api/tasks/{id}/` → Retrieve task
- `PATCH /api/tasks/{id}/` → Update task
- `DELETE /api/tasks/{id}/` → Delete task
- `GET /api/schema/` → OpenAPI schema
- `GET /api/docs/` → Swagger UI

## Authentication (JWT)
1. Register or login to receive access and refresh tokens.
2. Store tokens on the client (localStorage).
3. Send `Authorization: Bearer <access_token>` for protected endpoints.

## Role-Based Access Control
- `role = user` → Access only own tasks
- `role = admin` → Access all tasks

## Scalability Notes
For production readiness:
- Use PostgreSQL instead of SQLite
- Add Redis for caching and background jobs
- Containerize and scale with Docker
- Use load balancers for horizontal scaling
- Split into microservices for large deployments
