"""
Road model for road conditions and incidents.
"""

import uuid
from sqlalchemy import Column, String, Text, Date, DateTime
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func

from app.db.session import Base


class Road(Base):
    """Road/incident model representing road conditions and news."""
    __tablename__ = "roads"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    title = Column(String(255), nullable=False)
    status = Column(String(50), default="Active")
    location = Column(String(255))
    description = Column(Text)
    date = Column(Date, server_default=func.current_date())
    type = Column(String(50))  # Bad Road, Construction, Maintenance
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
