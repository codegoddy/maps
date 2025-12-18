"""
Alert and Dashboard models.
"""

import uuid
from sqlalchemy import Column, String, Text, DateTime, Integer
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func

from app.db.session import Base


class Alert(Base):
    """Alert model for live notifications."""
    __tablename__ = "alerts"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    message = Column(Text, nullable=False)
    is_active = Column(Integer, default=1)
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class DashboardStat(Base):
    """Dashboard statistics model."""
    __tablename__ = "dashboard_stats"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    title = Column(String(100), nullable=False)
    value = Column(String(50))
    change = Column(String(50))
    change_type = Column(String(20))
    updated_at = Column(DateTime(timezone=True), server_default=func.now())
