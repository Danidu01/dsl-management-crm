# DSL Management CRM - Ready-to-run

## What is included
- Backend: FastAPI app (backend/app)
- Frontend: React + Vite (frontend/src)
- Docker Compose for PostgreSQL + Backend + Frontend

## Quick start (requires Docker & Docker Compose)
```bash
docker-compose up --build
```
- Backend docs: http://localhost:8000/docs
- Frontend: http://localhost:3000

## Notes
- Default JWT secret is in backend/app/auth.py (change in production).
- An example admin user can be created by running the `init_db.py` script in backend/app locally (not in Docker).
