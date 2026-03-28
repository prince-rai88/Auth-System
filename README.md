# Auth System Full Stack (Django + DRF + React)

## Overview
A full-stack task management app with custom JWT authentication, role-based access control, and a React (Vite) frontend. Users can register, log in, and manage tasks. Admin users can view and manage all tasks.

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

## Docker (Recommended)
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

4. Test (example):
```bash
curl -X POST http://localhost:8000/api/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123","role":"user"}'
```

## Local Setup (Without Docker)
### Backend
```bash
cd backend
pip install -r ../requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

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

## Authentication Flow (JWT)
1. User registers with email and password.
2. User logs in and receives `access` and `refresh` tokens.
3. Frontend stores tokens in `localStorage`.
4. For protected endpoints, send `Authorization: Bearer <access_token>`.

## Role-Based Access Control
- `role = user` → Can access only their own tasks.
- `role = admin` → Can access all tasks.

## Postman
Import `postman_collection.json` into Postman to test register, login, and task CRUD.

## Scalability Notes
For production scaling:
- Use PostgreSQL instead of SQLite
- Add Redis for caching and task queues
- Containerize with Docker
- Add load balancing and horizontal scaling
- Consider microservices (auth, tasks, analytics) for large deployments
