"""
Admin utilities endpoint for development/testing purposes.
WARNING: This should be disabled in production!
"""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from pydantic import BaseModel

from app.db import get_db
from app.models import User

router = APIRouter(prefix="/admin-utils", tags=["Admin Utils"])


class UpdateRoleRequest(BaseModel):
    email: str
    role: str


@router.post("/update-role")
async def update_user_role(
    request: UpdateRoleRequest,
    db: AsyncSession = Depends(get_db)
):
    """Update a user's role (DEV ONLY - disable in production!)."""
    result = await db.execute(select(User).where(User.email == request.email))
    user = result.scalar_one_or_none()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.role = request.role
    await db.commit()
    await db.refresh(user)
    
    return {
        "message": f"Updated user {user.email} role to '{user.role}'",
        "user": {
            "id": str(user.id),
            "email": user.email,
            "name": user.name,
            "role": user.role
        }
    }
