"""
Road improvement models for tracking improvement projects and comments.
"""

import uuid
from sqlalchemy import Column, String, Text, Date, DateTime, Integer, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship

from app.db.session import Base


class RoadImprovement(Base):
    """Road improvement project model."""
    __tablename__ = "road_improvements"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    title = Column(String(255), nullable=False)
    location = Column(String(255))
    status = Column(String(50), default="Scheduled")  # Scheduled, In Progress, Completed
    progress = Column(Integer, default=0)  # 0-100 percentage
    start_date = Column(Date)
    expected_completion = Column(Date)
    description = Column(Text)
    team = Column(String(100))
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    comments = relationship("ImprovementComment", back_populates="improvement", cascade="all, delete-orphan")


class ImprovementComment(Base):
    """Comment on a road improvement project."""
    __tablename__ = "improvement_comments"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    improvement_id = Column(UUID(as_uuid=True), ForeignKey("road_improvements.id", ondelete="CASCADE"), nullable=False)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    author_name = Column(String(100))  # For display, can be "Guest User" for anonymous
    text = Column(Text, nullable=False)
    likes = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    improvement = relationship("RoadImprovement", back_populates="comments")
    user = relationship("User")
