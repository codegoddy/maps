"""
Pydantic schemas for request/response validation.
"""

from pydantic import BaseModel, EmailStr, Field, ConfigDict
from datetime import date as DateType, datetime
from typing import Optional
from uuid import UUID


def to_camel(string: str) -> str:
    """Convert snake_case to camelCase for JSON serialization."""
    components = string.split('_')
    return components[0] + ''.join(x.title() for x in components[1:])


# ============== Auth Schemas ==============
class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6)
    name: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: UUID
    email: str
    name: Optional[str]
    role: str
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    user_id: Optional[UUID] = None
    email: Optional[str] = None


# ============== Road Schemas ==============
class RoadBase(BaseModel):
    title: str
    status: Optional[str] = "Active"
    location: Optional[str] = None
    description: Optional[str] = None
    type: Optional[str] = None


class RoadCreate(RoadBase):
    date: Optional[DateType] = None


class RoadUpdate(BaseModel):
    title: Optional[str] = None
    status: Optional[str] = None
    location: Optional[str] = None
    description: Optional[str] = None
    date: Optional[DateType] = None
    type: Optional[str] = None


class RoadResponse(RoadBase):
    id: UUID
    date: Optional[DateType]
    created_at: datetime

    class Config:
        from_attributes = True


# ============== Maintenance Schemas ==============
class MaintenanceBase(BaseModel):
    task: str
    status: Optional[str] = "Scheduled"
    assigned_team: Optional[str] = None
    team_leader: Optional[str] = None
    team_contact: Optional[str] = None
    priority: Optional[str] = "Medium"
    description: Optional[str] = None


class MaintenanceCreate(MaintenanceBase):
    due_date: Optional[DateType] = None


class MaintenanceUpdate(BaseModel):
    task: Optional[str] = None
    status: Optional[str] = None
    assigned_team: Optional[str] = None
    team_leader: Optional[str] = None
    team_contact: Optional[str] = None
    priority: Optional[str] = None
    due_date: Optional[DateType] = None
    description: Optional[str] = None


class MaintenanceResponse(MaintenanceBase):
    id: UUID
    due_date: Optional[DateType]
    created_at: datetime

    class Config:
        from_attributes = True


# ============== Report Schemas ==============
class ReportBase(BaseModel):
    title: str
    type: Optional[str] = None
    location: Optional[str] = None
    description: Optional[str] = None
    severity: Optional[str] = "Medium"


class ReportCreate(ReportBase):
    image: Optional[str] = None


class ReportUpdate(BaseModel):
    title: Optional[str] = None
    type: Optional[str] = None
    location: Optional[str] = None
    description: Optional[str] = None
    severity: Optional[str] = None
    status: Optional[str] = None
    image: Optional[str] = None


class ReportResponse(ReportBase):
    model_config = ConfigDict(
        from_attributes=True,
        alias_generator=to_camel,
        populate_by_name=True
    )
    
    id: UUID
    submitted_by: Optional[UUID] = None
    submitted_at: datetime
    status: str
    image: Optional[str] = None
    admin_confirmed: bool = False
    confirmed_by: Optional[UUID] = None
    confirmed_at: Optional[datetime] = None


# ============== Realtime Report Schemas ==============
class RealtimeReportCreate(BaseModel):
    user_name: Optional[str] = None
    type: str
    location: str


class RealtimeReportResponse(BaseModel):
    id: UUID
    user_name: Optional[str]
    type: str
    location: str
    timestamp: datetime
    status: str

    class Config:
        from_attributes = True


# ============== Alert Schemas ==============
class AlertCreate(BaseModel):
    message: str


class AlertResponse(BaseModel):
    id: UUID
    message: str
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


# ============== UserSettings Schemas ==============
class UserSettingsBase(BaseModel):
    display_name: Optional[str] = None
    email: Optional[str] = None
    avatar_url: Optional[str] = None
    theme: Optional[str] = "dark"
    notify_new_incidents: Optional[bool] = True
    notify_road_maintenance: Optional[bool] = True
    notify_high_risk_roads: Optional[bool] = False
    privacy_share_location: Optional[bool] = True
    privacy_public_reports: Optional[bool] = False


class UserSettingsUpdate(BaseModel):
    display_name: Optional[str] = None
    email: Optional[str] = None
    avatar_url: Optional[str] = None
    theme: Optional[str] = None
    notify_new_incidents: Optional[bool] = None
    notify_road_maintenance: Optional[bool] = None
    notify_high_risk_roads: Optional[bool] = None
    privacy_share_location: Optional[bool] = None
    privacy_public_reports: Optional[bool] = None


class UserSettingsResponse(UserSettingsBase):
    id: UUID
    user_id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# ============== Improvement Schemas ==============
class RoadImprovementBase(BaseModel):
    title: str
    location: Optional[str] = None
    status: Optional[str] = "Scheduled"
    progress: Optional[int] = 0
    description: Optional[str] = None
    team: Optional[str] = None


class RoadImprovementCreate(RoadImprovementBase):
    start_date: Optional[DateType] = None
    expected_completion: Optional[DateType] = None


class RoadImprovementResponse(RoadImprovementBase):
    model_config = ConfigDict(
        from_attributes=True,
        alias_generator=to_camel,
        populate_by_name=True
    )
    
    id: UUID
    start_date: Optional[DateType] = None
    expected_completion: Optional[DateType] = None
    created_at: datetime


class ImprovementCommentCreate(BaseModel):
    text: str
    author_name: Optional[str] = None


class ImprovementCommentResponse(BaseModel):
    model_config = ConfigDict(
        from_attributes=True,
        alias_generator=to_camel,
        populate_by_name=True
    )
    
    id: UUID
    improvement_id: UUID
    user_id: Optional[UUID] = None
    author_name: Optional[str] = None
    text: str
    likes: int = 0
    created_at: datetime


# ============== Generic Schemas ==============
class MessageResponse(BaseModel):
    message: str
    success: bool = True

