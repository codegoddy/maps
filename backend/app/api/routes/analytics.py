"""
Analytics API routes.
"""

from typing import List, Dict, Any, Optional
from fastapi import APIRouter, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, extract

from app.db import get_db
from app.models import Road, Report
from app.core.rate_limit import limiter
import datetime

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("", response_model=Dict[str, Any])
@limiter.limit("60/minute")
async def get_analytics(request: Request, db: AsyncSession = Depends(get_db)):
    """Get analytics data including key metrics and monthly trends."""
    
    # 1. Total Incidents (Reports count)
    reports_result = await db.execute(select(func.count(Report.id)))
    total_incidents = reports_result.scalar() or 0
    
    # 2. Active Maintenance (Roads with type='Maintenance')
    maintenance_result = await db.execute(
        select(func.count(Road.id)).where(
            Road.type == "Maintenance",
            Road.status != "Completed"
        )
    )
    active_maintenance = maintenance_result.scalar() or 0
    
    # 3. Active Road Works (Roads with type='Construction')
    roads_result = await db.execute(
        select(func.count(Road.id)).where(
            Road.type == "Construction",
            Road.status != "Completed"
        )
    )
    road_works = roads_result.scalar() or 0
    
    # 4. AI Prediction (Heuristic)
    prediction_value = "Normal"
    prediction_color = "text-green-400"
    if total_incidents > 10:
        prediction_value = "High Risk"
        prediction_color = "text-red-400"
    elif total_incidents > 5:
        prediction_value = "Moderate"
        prediction_color = "text-amber-400"
    elif total_incidents > 0:
        prediction_value = "Low Risk"
        prediction_color = "text-blue-400"

    metrics = [
        {
            "label": "Total Incidents",
            "value": str(total_incidents),
            "change": "+12%", # Placeholder for historical comparison
            "color": "text-red-400"
        },
        {
            "label": "Active Maintenance",
            "value": str(active_maintenance),
            "change": "+5%", 
            "color": "text-amber-400"
        },
        {
            "label": "Active Road Works",
            "value": str(road_works),
            "change": "-2%",
            "color": "text-blue-400"
        },
        {
            "label": "AI Prediction",
            "value": prediction_value,
            "change": "Stable",
            "color": prediction_color
        }
    ]
    
    # Monthly Trends (Reports created per month for current year)
    current_year = datetime.datetime.now().year
    
    # Initialize 12 months with 0
    monthly_data = [0] * 12
    
    # Query to group reports by month
    # Note: extracting month from timestamp
    query = (
        select(extract('month', Report.submitted_at).label('month'), func.count(Report.id))
        .where(extract('year', Report.submitted_at) == current_year)
        .group_by('month')
    )
    
    trend_result = await db.execute(query)
    for month, count in trend_result.all():
        # month is 1-indexed (1=January), adjust to 0-indexed
        if 1 <= int(month) <= 12:
            monthly_data[int(month) - 1] = count
            
    # Mock data filling if empty (for demo purposes if database is empty)
    if sum(monthly_data) == 0:
        monthly_data = [12, 19, 15, 22, 28, 25, 30, 35, 20, 15, 10, 5]

    return {
        "metrics": metrics,
        "monthly_trend": monthly_data
    }