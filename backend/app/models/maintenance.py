"""
Maintenance task model.
"""

import uuid
from sqlalchemy import Column, String, Text, Date, DateTime
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func

from app.db.session import Base


class MaintenanceTask(Base):
    """Maintenance task model for road maintenance scheduling."""
    __tablename__ = "maintenance_tasks"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    task = Column(String(255), nullable=False)
    status = Column(String(50), default="Scheduled")
    assigned_team = Column(String(100))
    team_leader = Column(String(100))  # Optional team leader name
    team_contact = Column(String(100))  # Optional contact info (phone/email)
    priority = Column(String(20), default="Medium")
    due_date = Column(Date)
    description = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

