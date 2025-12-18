"""
Roads API routes with rate limiting.
"""

from typing import List, Optional
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.db import get_db
from app.models import User, Road
from app.schemas import RoadCreate, RoadUpdate, RoadResponse, MessageResponse
from app.core.rate_limit import limiter
from app.api.deps import get_current_active_user

router = APIRouter(prefix="/roads", tags=["Roads"])


@router.get("", response_model=List[RoadResponse])
@limiter.limit("60/minute")
async def get_roads(
    request: Request,
    skip: int = 0,
    limit: int = 100,
    status: Optional[str] = None,
    type: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    """Get all roads with optional filtering."""
    query = select(Road)
    
    if status:
        query = query.where(Road.status == status)
    if type:
        query = query.where(Road.type == type)
    
    query = query.offset(skip).limit(limit).order_by(Road.created_at.desc())
    result = await db.execute(query)
    
    return result.scalars().all()


@router.get("/{road_id}", response_model=RoadResponse)
@limiter.limit("60/minute")
async def get_road(request: Request, road_id: UUID, db: AsyncSession = Depends(get_db)):
    """Get a specific road by ID."""
    result = await db.execute(select(Road).where(Road.id == road_id))
    road = result.scalar_one_or_none()
    
    if not road:
        raise HTTPException(status_code=404, detail="Road not found")
    
    return road


@router.post("", response_model=RoadResponse)
@limiter.limit("30/minute")
async def create_road(
    request: Request,
    road_data: RoadCreate,
    db: AsyncSession = Depends(get_db)
):
    """Create a new road entry."""
    new_road = Road(**road_data.model_dump(exclude_unset=True))
    db.add(new_road)
    await db.commit()
    await db.refresh(new_road)
    
    return new_road


@router.put("/{road_id}", response_model=RoadResponse)
@limiter.limit("30/minute")
async def update_road(
    request: Request,
    road_id: UUID,
    road_data: RoadUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Update a road entry."""
    result = await db.execute(select(Road).where(Road.id == road_id))
    road = result.scalar_one_or_none()
    
    if not road:
        raise HTTPException(status_code=404, detail="Road not found")
    
    for field, value in road_data.model_dump(exclude_unset=True).items():
        setattr(road, field, value)
    
    await db.commit()
    await db.refresh(road)
    
    return road


@router.delete("/{road_id}", response_model=MessageResponse)
@limiter.limit("20/minute")
async def delete_road(
    request: Request,
    road_id: UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Delete a road entry."""
    result = await db.execute(select(Road).where(Road.id == road_id))
    road = result.scalar_one_or_none()
    
    if not road:
        raise HTTPException(status_code=404, detail="Road not found")
    
    await db.delete(road)
    await db.commit()
    
    return {"message": "Road deleted successfully", "success": True}
