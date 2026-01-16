"""
Dashboard and Alerts API routes with rate limiting.
"""

from typing import List
from fastapi import APIRouter, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func

from app.db import get_db
from app.models import User, Road, Report, Alert
from app.schemas import AlertCreate, AlertResponse, MessageResponse
from app.core.rate_limit import limiter
from app.api.deps import get_current_active_user

router = APIRouter(tags=["Dashboard"])


@router.get("/dashboard/stats")
@limiter.limit("60/minute")
async def get_dashboard_stats(request: Request, db: AsyncSession = Depends(get_db)):
    """Get dashboard statistics."""
    roads_count = await db.execute(select(func.count(Road.id)))
    
    # Active projects now derived from Roads (Construction/Maintenance in progress)
    active_projects_count = await db.execute(
        select(func.count(Road.id)).where(
            Road.type.in_(["Construction", "Maintenance"]),
            Road.status == "In Progress"
        )
    )
    
    reports_count = await db.execute(
        select(func.count(Report.id)).where(Report.status == "Pending Review")
    )
    
    # Completed tasks derived from Roads (Maintenance completed)
    completed_count = await db.execute(
        select(func.count(Road.id)).where(
            Road.type == "Maintenance",
            Road.status == "Completed"
        )
    )
    
    return [
        {"title": "Total Roads", "value": str(roads_count.scalar() or 0), "change": "+12 this month", "changeType": "positive"},
        {"title": "Active Projects", "value": str(active_projects_count.scalar() or 0), "change": "In progress", "changeType": "neutral"},
        {"title": "Pending Reports", "value": str(reports_count.scalar() or 0), "change": "Needs review", "changeType": "negative"},
        {"title": "Completed Tasks", "value": str(completed_count.scalar() or 0), "change": "+23 this week", "changeType": "positive"}
    ]


@router.get("/alerts", response_model=List[AlertResponse])
@limiter.limit("60/minute")
async def get_alerts(request: Request, active_only: bool = True, limit: int = 10, db: AsyncSession = Depends(get_db)):
    """Get live alerts."""
    query = select(Alert)
    if active_only:
        query = query.where(Alert.is_active == 1)
    query = query.order_by(Alert.created_at.desc()).limit(limit)
    result = await db.execute(query)
    return result.scalars().all()


@router.post("/alerts", response_model=AlertResponse)
@limiter.limit("20/minute")
async def create_alert(
    request: Request,
    alert_data: AlertCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Create a new alert."""
    new_alert = Alert(**alert_data.model_dump(exclude_unset=True))
    db.add(new_alert)
    await db.commit()
    await db.refresh(new_alert)
    return new_alert