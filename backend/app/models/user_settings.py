"""
UserSettings model for storing user preferences.
"""

import uuid
from sqlalchemy import Column, String, Boolean, DateTime, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship

from app.db.session import Base


class UserSettings(Base):
    """User settings model - stores user preferences."""
    __tablename__ = "user_settings"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), unique=True, nullable=False, index=True)
    
    # Account settings
    display_name = Column(String(100), nullable=True)
    email = Column(String(255), nullable=True)
    avatar_url = Column(String(500), nullable=True)
    
    # Theme settings
    theme = Column(String(20), default="dark")
    
    # Notification settings
    notify_new_incidents = Column(Boolean, default=True)
    notify_road_maintenance = Column(Boolean, default=True)
    notify_high_risk_roads = Column(Boolean, default=False)
    
    # Privacy settings
    privacy_share_location = Column(Boolean, default=True)
    privacy_public_reports = Column(Boolean, default=False)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationship
    user = relationship("User", backref="settings")
