"""
Road Improvements API routes.
"""

from typing import List, Optional
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from sqlalchemy.orm import selectinload

from app.db import get_db
from app.models import User, RoadImprovement, ImprovementComment
from app.schemas import (
    RoadImprovementCreate, RoadImprovementResponse,
    ImprovementCommentCreate, ImprovementCommentResponse,
    MessageResponse
)
from app.core.rate_limit import limiter
from app.api.deps import get_current_user, get_current_active_user

router = APIRouter(prefix="/improvements", tags=["Improvements"])


@router.get("", response_model=List[RoadImprovementResponse])
@limiter.limit("60/minute")
async def get_improvements(
    request: Request,
    status: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    """Get all road improvements with optional filtering."""
    query = select(RoadImprovement)
    
    if status:
        query = query.where(RoadImprovement.status == status)
    
    query = query.order_by(RoadImprovement.created_at.desc())
    result = await db.execute(query)
    
    return result.scalars().all()


@router.get("/{improvement_id}", response_model=RoadImprovementResponse)
@limiter.limit("60/minute")
async def get_improvement(
    request: Request,
    improvement_id: UUID,
    db: AsyncSession = Depends(get_db)
):
    """Get a specific improvement by ID."""
    result = await db.execute(
        select(RoadImprovement).where(RoadImprovement.id == improvement_id)
    )
    improvement = result.scalar_one_or_none()
    
    if not improvement:
        raise HTTPException(status_code=404, detail="Improvement not found")
    
    return improvement


@router.post("", response_model=RoadImprovementResponse)
@limiter.limit("20/minute")
async def create_improvement(
    request: Request,
    improvement_data: RoadImprovementCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Create a new road improvement (admin only)."""
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can create improvements")
    
    new_improvement = RoadImprovement(**improvement_data.model_dump(exclude_unset=True))
    db.add(new_improvement)
    await db.commit()
    await db.refresh(new_improvement)
    
    return new_improvement


@router.put("/{improvement_id}", response_model=RoadImprovementResponse)
@limiter.limit("30/minute")
async def update_improvement(
    request: Request,
    improvement_id: UUID,
    improvement_data: RoadImprovementCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Update an improvement (admin only)."""
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can update improvements")
    
    result = await db.execute(
        select(RoadImprovement).where(RoadImprovement.id == improvement_id)
    )
    improvement = result.scalar_one_or_none()
    
    if not improvement:
        raise HTTPException(status_code=404, detail="Improvement not found")
    
    for field, value in improvement_data.model_dump(exclude_unset=True).items():
        setattr(improvement, field, value)
    
    await db.commit()
    await db.refresh(improvement)
    
    return improvement


@router.delete("/{improvement_id}", response_model=MessageResponse)
@limiter.limit("20/minute")
async def delete_improvement(
    request: Request,
    improvement_id: UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Delete an improvement (admin only)."""
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can delete improvements")
    
    result = await db.execute(
        select(RoadImprovement).where(RoadImprovement.id == improvement_id)
    )
    improvement = result.scalar_one_or_none()
    
    if not improvement:
        raise HTTPException(status_code=404, detail="Improvement not found")
    
    await db.delete(improvement)
    await db.commit()
    
    return {"message": "Improvement deleted successfully", "success": True}


# ============== Comments Endpoints ==============

@router.get("/{improvement_id}/comments", response_model=List[ImprovementCommentResponse])
@limiter.limit("60/minute")
async def get_improvement_comments(
    request: Request,
    improvement_id: UUID,
    db: AsyncSession = Depends(get_db)
):
    """Get all comments for an improvement."""
    # Verify improvement exists
    result = await db.execute(
        select(RoadImprovement).where(RoadImprovement.id == improvement_id)
    )
    if not result.scalar_one_or_none():
        raise HTTPException(status_code=404, detail="Improvement not found")
    
    query = select(ImprovementComment).where(
        ImprovementComment.improvement_id == improvement_id
    ).order_by(ImprovementComment.created_at.asc())
    
    result = await db.execute(query)
    return result.scalars().all()


@router.post("/{improvement_id}/comments", response_model=ImprovementCommentResponse)
@limiter.limit("30/minute")
async def add_comment(
    request: Request,
    improvement_id: UUID,
    comment_data: ImprovementCommentCreate,
    db: AsyncSession = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_user)
):
    """Add a comment to an improvement (can be anonymous)."""
    # Verify improvement exists
    result = await db.execute(
        select(RoadImprovement).where(RoadImprovement.id == improvement_id)
    )
    if not result.scalar_one_or_none():
        raise HTTPException(status_code=404, detail="Improvement not found")
    
    # Determine author name
    author_name = comment_data.author_name
    if current_user:
        author_name = current_user.name or current_user.email or "User"
    elif not author_name:
        author_name = "Guest User"
    
    new_comment = ImprovementComment(
        improvement_id=improvement_id,
        user_id=current_user.id if current_user else None,
        author_name=author_name,
        text=comment_data.text,
        likes=0
    )
    
    db.add(new_comment)
    await db.commit()
    await db.refresh(new_comment)
    
    return new_comment


@router.post("/comments/{comment_id}/like", response_model=ImprovementCommentResponse)
@limiter.limit("60/minute")
async def like_comment(
    request: Request,
    comment_id: UUID,
    db: AsyncSession = Depends(get_db)
):
    """Like a comment."""
    result = await db.execute(
        select(ImprovementComment).where(ImprovementComment.id == comment_id)
    )
    comment = result.scalar_one_or_none()
    
    if not comment:
        raise HTTPException(status_code=404, detail="Comment not found")
    
    comment.likes = comment.likes + 1
    await db.commit()
    await db.refresh(comment)
    
    return comment
