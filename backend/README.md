# Road Management Backend

FastAPI backend for the Road Management System with PostgreSQL (Supabase).

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI app entry point
│   ├── api/
│   │   ├── __init__.py      # API router aggregation
│   │   ├── deps.py          # Auth dependencies
│   │   └── routes/
│   │       ├── auth.py      # Authentication endpoints
│   │       ├── roads.py     # Roads CRUD
│   │       ├── maintenance.py
│   │       ├── reports.py
│   │       └── dashboard.py
│   ├── core/
│   │   ├── __init__.py
│   │   ├── config.py        # Settings & env vars
│   │   └── security.py      # JWT & password utils
│   ├── db/
│   │   ├── __init__.py
│   │   └── session.py       # SQLAlchemy async setup
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py
│   │   ├── road.py
│   │   ├── maintenance.py
│   │   ├── report.py
│   │   └── alert.py
│   └── schemas/
│       └── __init__.py      # Pydantic schemas
├── .env.example
├── .gitignore
├── requirements.txt
└── README.md
```

## Quick Start

```bash
# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your database credentials

# Run the server
uvicorn app.main:app --reload --port 8000
```

## API Documentation

Once running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/auth/signup` | Register user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| GET/POST/PUT/DELETE | `/api/roads` | Roads CRUD |
| GET/POST/PUT/DELETE | `/api/maintenance` | Maintenance CRUD |
| GET/POST/PUT/DELETE | `/api/reports` | Reports CRUD |
| GET/POST | `/api/reports/realtime` | Realtime reports |
| GET/POST | `/api/alerts` | Alerts |
| GET | `/api/dashboard/stats` | Dashboard stats |
| GET | `/api/analytics` | Analytics |
