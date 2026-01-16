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
from app.models import Road, Report
from app.core.rate_limit import limiter

router = APIRouter(prefix="/news", tags=["News"])


class NewsItem(BaseModel):
    """Unified news item schema."""
    id: UUID
    title: str
    description: Optional[str] = None
    source: str  # 'Road', 'Report'
    category: Optional[str] = None  # Specific type
    timestamp: datetime
    status: str
    location: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None


@router.get("", response_model=List[NewsItem])
@limiter.limit("60/minute")
async def get_news_feed(request: Request, limit: int = 50, db: AsyncSession = Depends(get_db)):
    """
    Get aggregated news feed from Roads and Reports.
    Sorted by latest timestamp.
    """
    
    # 1. Fetch latest Roads (using updated_at or created_at)
    roads_query = select(Road).order_by(desc(func.coalesce(Road.updated_at, Road.created_at))).limit(20)
    roads_result = await db.execute(roads_query)
    roads = roads_result.scalars().all()
    
    # 2. Fetch latest Reports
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
            location=road.location,
            latitude=road.latitude,
            longitude=road.longitude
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
            location=report.location,
            latitude=report.latitude,
            longitude=report.longitude
        ))
    
    # Sort by timestamp descending
    news_feed.sort(key=lambda x: x.timestamp, reverse=True)
    
    return news_feed[:limit]
