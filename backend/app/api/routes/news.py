"""
News API route for aggregating system updates.
"""

from typing import List, Optional
from datetime import datetime
from uuid import UUID
from pydantic import BaseModel
from fastapi import APIRouter, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc, func

from app.db import get_db
from app.models import Road, MaintenanceTask, Report
from app.core.rate_limit import limiter

router = APIRouter(prefix="/news", tags=["News"])


class NewsItem(BaseModel):
    """Unified news item schema."""
    id: UUID
    title: str
    description: Optional[str] = None
    source: str  # 'Road', 'Maintenance', 'Report'
    category: Optional[str] = None  # Specific type
    timestamp: datetime
    status: str
    location: Optional[str] = None


@router.get("", response_model=List[NewsItem])
@limiter.limit("60/minute")
async def get_news_feed(request: Request, limit: int = 50, db: AsyncSession = Depends(get_db)):
    """
    Get aggregated news feed from Roads, Maintenance Tasks, and Reports.
    Sorted by latest timestamp.
    """
    
    # 1. Fetch latest Roads (using updated_at or created_at)
    roads_query = select(Road).order_by(desc(func.coalesce(Road.updated_at, Road.created_at))).limit(20)
    roads_result = await db.execute(roads_query)
    roads = roads_result.scalars().all()
    
    # 2. Fetch latest Maintenance Tasks
    maintenance_query = select(MaintenanceTask).order_by(desc(func.coalesce(MaintenanceTask.updated_at, MaintenanceTask.created_at))).limit(20)
    maintenance_result = await db.execute(maintenance_query)
    maintenance_tasks = maintenance_result.scalars().all()
    
    # 3. Fetch latest Reports
    reports_query = select(Report).order_by(desc(Report.submitted_at)).limit(20)
    reports_result = await db.execute(reports_query)
    reports = reports_result.scalars().all()
    
    news_feed = []
    
    # Process Roads
    for road in roads:
        news_feed.append(NewsItem(
            id=road.id,
            title=road.title,
            description=road.description,
            source="Road",
            category=road.type,
            timestamp=road.updated_at or road.created_at,
            status=road.status,
            location=road.location
        ))
        
    # Process Maintenance Tasks
    for task in maintenance_tasks:
        news_feed.append(NewsItem(
            id=task.id,
            title=task.task,
            description=task.description,
            source="Maintenance",
            category="Maintenance",
            timestamp=task.updated_at or task.created_at,
            status=task.status,
            location=None  # Maintenance tasks don't have direct location field in model, could fetch from related if needed
        ))
        
    # Process Reports
    for report in reports:
        news_feed.append(NewsItem(
            id=report.id,
            title=report.title,
            description=report.description,
            source="Report",
            category=report.type,
            timestamp=report.submitted_at,
            status=report.status,
            location=report.location
        ))
    
    # Sort by timestamp descending
    news_feed.sort(key=lambda x: x.timestamp, reverse=True)
    
    return news_feed[:limit]
