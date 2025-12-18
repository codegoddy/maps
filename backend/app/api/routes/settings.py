"""
Settings API routes for user preferences.
"""

from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.db import get_db
from app.models import User, UserSettings
from app.schemas import UserSettingsUpdate, UserSettingsResponse, MessageResponse
from app.core.rate_limit import limiter
from app.api.deps import get_current_active_user

router = APIRouter(prefix="/settings", tags=["Settings"])


@router.get("", response_model=UserSettingsResponse)
@limiter.limit("60/minute")
async def get_user_settings(
    request: Request,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """Get current user's settings."""
    result = await db.execute(
        select(UserSettings).where(UserSettings.user_id == current_user.id)
    )
    settings = result.scalar_one_or_none()
    
    if not settings:
        # Create default settings for user if they don't exist
        settings = UserSettings(
            user_id=current_user.id,
            display_name=current_user.name,
            email=current_user.email
        )
        db.add(settings)
        await db.commit()
        await db.refresh(settings)
    
    return settings


@router.put("", response_model=UserSettingsResponse)
@limiter.limit("30/minute")
async def update_user_settings(
    request: Request,
    settings_data: UserSettingsUpdate,
    current_user: User = Depends(get_current_active_user),
    db: AsyncSession = Depends(get_db)
):
    """Update current user's settings (upsert)."""
    result = await db.execute(
        select(UserSettings).where(UserSettings.user_id == current_user.id)
    )
    settings = result.scalar_one_or_none()
    
    if not settings:
        # Create new settings with provided data
        settings = UserSettings(
            user_id=current_user.id,
            **settings_data.model_dump(exclude_unset=True)
        )
        db.add(settings)
    else:
        # Update existing settings
        for field, value in settings_data.model_dump(exclude_unset=True).items():
            setattr(settings, field, value)
    
    await db.commit()
    await db.refresh(settings)
    
    return settings
