"""
Report models for user submissions and realtime reports.
"""

import uuid
from sqlalchemy import Column, String, Text, DateTime, ForeignKey, Boolean, Float
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship

from app.db.session import Base


class Report(Base):
    """User-submitted report model."""
    __tablename__ = "reports"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    title = Column(String(255), nullable=False)
    type = Column(String(50))
    location = Column(String(255))
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    description = Column(Text)
    severity = Column(String(20), default="Medium")
    submitted_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    submitted_at = Column(DateTime(timezone=True), server_default=func.now())
    status = Column(String(50), default="Pending Review")
    image = Column(Text, nullable=True)
    
    # Admin confirmation fields
    admin_confirmed = Column(Boolean, default=False)
    confirmed_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=True)
    confirmed_at = Column(DateTime(timezone=True), nullable=True)
    
    # Relationships
    user = relationship("User", back_populates="reports", foreign_keys=[submitted_by])
    confirmer = relationship("User", foreign_keys=[confirmed_by])


class RealtimeReport(Base):
    """Realtime report model for live incidents."""
    __tablename__ = "realtime_reports"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    user_name = Column(String(100))
    type = Column(String(50))
    location = Column(String(255))
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
    status = Column(String(50), default="New")