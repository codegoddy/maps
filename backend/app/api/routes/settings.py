"""
Settings API routes for user preferences.
"""

from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.db import get_db
from app.models import User, UserSettings, SiteSetting
from app.schemas import UserSettingsUpdate, UserSettingsResponse, MessageResponse
from app.core.rate_limit import limiter
from app.api.deps import get_current_active_user, get_current_active_superuser
from pydantic import BaseModel
from typing import List
import json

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


# Site Settings (Footer)

class FooterLink(BaseModel):
    label: str
    url: str

class FooterSection(BaseModel):
    title: str
    links: List[FooterLink]

class FooterSettings(BaseModel):
    sections: List[FooterSection]

DEFAULT_FOOTER = {
    "sections": [
        {
            "title": "Product",
            "links": [
                {"label": "Features", "url": "#features"},
            ]
        },
        {
            "title": "Company",
            "links": [
                {"label": "About", "url": "#about"},
                {"label": "Contact", "url": "#contact"},
            ]
        },
        {
            "title": "Support",
            "links": [
                {"label": "Help Center", "url": "#help"},
            ]
        }
    ]
}

@router.get("/footer")
async def get_footer_settings(db: AsyncSession = Depends(get_db)):
    """Get footer settings."""
    result = await db.execute(select(SiteSetting).where(SiteSetting.key == "footer"))
    setting = result.scalar_one_or_none()
    
    if not setting:
        return DEFAULT_FOOTER
    
    try:
        return json.loads(setting.value)
    except json.JSONDecodeError:
        return DEFAULT_FOOTER

@router.put("/footer")
async def update_footer_settings(
    footer: FooterSettings,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_superuser)
):
    """Update footer settings (Admin only)."""
    result = await db.execute(select(SiteSetting).where(SiteSetting.key == "footer"))
    existing_setting = result.scalar_one_or_none()
    
    value_json = footer.model_dump_json()
    
    if existing_setting:
        existing_setting.value = value_json
    else:
        new_setting = SiteSetting(key="footer", value=value_json, description="Footer configuration")
        db.add(new_setting)
        
    await db.commit()
    return footer


# Admin Whitelist

class AdminWhitelist(BaseModel):
    emails: List[str]

@router.get("/admin-whitelist", response_model=AdminWhitelist)
async def get_admin_whitelist(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_superuser)
):
    """Get admin whitelist (Admin only)."""
    result = await db.execute(select(SiteSetting).where(SiteSetting.key == "admin_whitelist"))
    setting = result.scalar_one_or_none()
    
    if not setting:
        return {"emails": []}
    
    try:
        data = json.loads(setting.value)
        return {"emails": data if isinstance(data, list) else []}
    except json.JSONDecodeError:
        return {"emails": []}

@router.put("/admin-whitelist")
async def update_admin_whitelist(
    whitelist: AdminWhitelist,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_superuser)
):
    """Update admin whitelist (Admin only)."""
    result = await db.execute(select(SiteSetting).where(SiteSetting.key == "admin_whitelist"))
    existing_setting = result.scalar_one_or_none()
    
    value_json = json.dumps(whitelist.emails)
    
    if existing_setting:
        existing_setting.value = value_json
    else:
        new_setting = SiteSetting(key="admin_whitelist", value=value_json, description="Whitelisted admin emails")
        db.add(new_setting)
        
    await db.commit()
    return whitelist
