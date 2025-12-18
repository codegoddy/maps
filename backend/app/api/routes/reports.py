"""
Reports API routes with rate limiting.
"""

from typing import List, Optional
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.db import get_db
from app.models import User, Report, RealtimeReport
from app.schemas import (
    ReportCreate, ReportUpdate, ReportResponse,
    RealtimeReportCreate, RealtimeReportResponse,
    MessageResponse
)
from app.core.rate_limit import limiter
from app.api.deps import get_current_user, get_current_active_user

router = APIRouter(prefix="/reports", tags=["Reports"])


@router.get("", response_model=List[ReportResponse])
@limiter.limit("60/minute")
async def get_reports(
    request: Request,
    skip: int = 0,
    limit: int = 100,
    status: Optional[str] = None,
    severity: Optional[str] = None,
    type: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    """Get all reports with optional filtering."""
    query = select(Report)
    
    if status:
        query = query.where(Report.status == status)
    if severity:
        query = query.where(Report.severity == severity)
    if type:
        query = query.where(Report.type == type)
    
    query = query.offset(skip).limit(limit).order_by(Report.submitted_at.desc())
    result = await db.execute(query)
    
    return result.scalars().all()


@router.get("/realtime", response_model=List[RealtimeReportResponse])
@limiter.limit("60/minute")
async def get_realtime_reports(request: Request, limit: int = 10, db: AsyncSession = Depends(get_db)):
    """Get latest realtime reports."""
    query = select(RealtimeReport).order_by(RealtimeReport.timestamp.desc()).limit(limit)
    result = await db.execute(query)
    return result.scalars().all()


@router.get("/{report_id}", response_model=ReportResponse)
@limiter.limit("60/minute")
async def get_report(request: Request, report_id: UUID, db: AsyncSession = Depends(get_db)):
    """Get a specific report by ID."""
    result = await db.execute(select(Report).where(Report.id == report_id))
    report = result.scalar_one_or_none()
    
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    return report


@router.post("", response_model=ReportResponse)
@limiter.limit("20/minute")
async def create_report(
    request: Request,
    report_data: ReportCreate,
    db: AsyncSession = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_user)
):
    """Create a new report (can be anonymous)."""
    new_report = Report(**report_data.model_dump(exclude_unset=True))
    
    if current_user:
        new_report.submitted_by = current_user.id
    
    db.add(new_report)
    await db.commit()
    await db.refresh(new_report)
    
    return new_report


@router.post("/realtime", response_model=RealtimeReportResponse)
@limiter.limit("30/minute")
async def create_realtime_report(
    request: Request,
    report_data: RealtimeReportCreate,
    db: AsyncSession = Depends(get_db)
):
    """Create a new realtime report."""
    new_report = RealtimeReport(**report_data.model_dump(exclude_unset=True))
    db.add(new_report)
    await db.commit()
    await db.refresh(new_report)
    return new_report


@router.put("/{report_id}", response_model=ReportResponse)
@limiter.limit("30/minute")
async def update_report(
    request: Request,
    report_id: UUID,
    report_data: ReportUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Update a report."""
    result = await db.execute(select(Report).where(Report.id == report_id))
    report = result.scalar_one_or_none()
    
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    for field, value in report_data.model_dump(exclude_unset=True).items():
        setattr(report, field, value)
    
    await db.commit()
    await db.refresh(report)
    
    return report


@router.delete("/{report_id}", response_model=MessageResponse)
@limiter.limit("20/minute")
async def delete_report(
    request: Request,
    report_id: UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Delete a report."""
    result = await db.execute(select(Report).where(Report.id == report_id))
    report = result.scalar_one_or_none()
    
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    await db.delete(report)
    await db.commit()
    
    return {"message": "Report deleted successfully", "success": True}


@router.post("/{report_id}/confirm", response_model=ReportResponse)
@limiter.limit("30/minute")
async def confirm_report(
    request: Request,
    report_id: UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Confirm a report (admin action)."""
    # Check if user is admin
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can confirm reports")
    
    result = await db.execute(select(Report).where(Report.id == report_id))
    report = result.scalar_one_or_none()
    
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    # Update confirmation fields
    from datetime import datetime
    report.admin_confirmed = True
    report.confirmed_by = current_user.id
    report.confirmed_at = datetime.now()
    report.status = "Confirmed"
    
    await db.commit()
    await db.refresh(report)
    
    return report


@router.post("/{report_id}/reject", response_model=ReportResponse)
@limiter.limit("30/minute")
async def reject_report(
    request: Request,
    report_id: UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Reject a report (admin action)."""
    # Check if user is admin
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Only admins can reject reports")
    
    result = await db.execute(select(Report).where(Report.id == report_id))
    report = result.scalar_one_or_none()
    
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    # Update status to rejected
    report.status = "Rejected"
    report.admin_confirmed = False
    
    await db.commit()
    await db.refresh(report)
    
    return report

