"""API module initialization."""

from fastapi import APIRouter
from app.api.routes import auth, roads, maintenance, reports, dashboard, news, analytics, settings, improvements, admin_utils

api_router = APIRouter(prefix="/api")

# Include all route modules
api_router.include_router(auth.router)
api_router.include_router(roads.router)
api_router.include_router(maintenance.router)
api_router.include_router(reports.router)
api_router.include_router(dashboard.router)
api_router.include_router(news.router)
api_router.include_router(analytics.router)
api_router.include_router(settings.router)
api_router.include_router(improvements.router)
api_router.include_router(admin_utils.router)  # DEV ONLY - disable in production


