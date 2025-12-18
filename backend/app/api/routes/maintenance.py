"""
Maintenance API routes with rate limiting.
"""

from typing import List, Optional
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.db import get_db
from app.models import User, MaintenanceTask
from app.schemas import MaintenanceCreate, MaintenanceUpdate, MaintenanceResponse, MessageResponse
from app.core.rate_limit import limiter
from app.api.deps import get_current_active_user

router = APIRouter(prefix="/maintenance", tags=["Maintenance"])


@router.get("", response_model=List[MaintenanceResponse])
@limiter.limit("60/minute")
async def get_maintenance_tasks(
    request: Request,
    skip: int = 0,
    limit: int = 100,
    status: Optional[str] = None,
    priority: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    """Get all maintenance tasks with optional filtering."""
    query = select(MaintenanceTask)
    
    if status:
        query = query.where(MaintenanceTask.status == status)
    if priority:
        query = query.where(MaintenanceTask.priority == priority)
    
    query = query.offset(skip).limit(limit).order_by(MaintenanceTask.due_date.asc())
    result = await db.execute(query)
    
    return result.scalars().all()


@router.get("/{task_id}", response_model=MaintenanceResponse)
@limiter.limit("60/minute")
async def get_maintenance_task(request: Request, task_id: UUID, db: AsyncSession = Depends(get_db)):
    """Get a specific maintenance task by ID."""
    result = await db.execute(select(MaintenanceTask).where(MaintenanceTask.id == task_id))
    task = result.scalar_one_or_none()
    
    if not task:
        raise HTTPException(status_code=404, detail="Maintenance task not found")
    
    return task


@router.post("", response_model=MaintenanceResponse)
@limiter.limit("30/minute")
async def create_maintenance_task(
    request: Request,
    task_data: MaintenanceCreate,
    db: AsyncSession = Depends(get_db)
):
    """Create a new maintenance task."""
    new_task = MaintenanceTask(**task_data.model_dump(exclude_unset=True))
    db.add(new_task)
    await db.commit()
    await db.refresh(new_task)
    
    return new_task


@router.put("/{task_id}", response_model=MaintenanceResponse)
@limiter.limit("30/minute")
async def update_maintenance_task(
    request: Request,
    task_id: UUID,
    task_data: MaintenanceUpdate,
    db: AsyncSession = Depends(get_db)
):
    """Update a maintenance task."""
    result = await db.execute(select(MaintenanceTask).where(MaintenanceTask.id == task_id))
    task = result.scalar_one_or_none()
    
    if not task:
        raise HTTPException(status_code=404, detail="Maintenance task not found")
    
    for field, value in task_data.model_dump(exclude_unset=True).items():
        setattr(task, field, value)
    
    await db.commit()
    await db.refresh(task)
    
    return task


@router.delete("/{task_id}", response_model=MessageResponse)
@limiter.limit("20/minute")
async def delete_maintenance_task(
    request: Request,
    task_id: UUID,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """Delete a completed maintenance task (admin only)."""
    # Check if user is admin
    if current_user.role != "admin":
        raise HTTPException(
            status_code=403, 
            detail="Only administrators can delete maintenance tasks"
        )
    
    result = await db.execute(select(MaintenanceTask).where(MaintenanceTask.id == task_id))
    task = result.scalar_one_or_none()
    
    if not task:
        raise HTTPException(status_code=404, detail="Maintenance task not found")
    
    # Check if task is completed
    if task.status not in ["Completed", "done"]:
        raise HTTPException(
            status_code=400, 
            detail="Only completed tasks can be deleted"
        )
    
    await db.delete(task)
    await db.commit()
    
    return {"message": "Maintenance task deleted successfully", "success": True}
