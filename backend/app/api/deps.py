"""
Authentication dependencies using Supabase Auth.
"""

from typing import Optional
from fastapi import Depends, HTTPException, status, Header
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.db import get_db
from app.models import User
from app.core.security import verify_supabase_token


async def get_token_from_header(authorization: Optional[str] = Header(None)) -> Optional[str]:
    """Extract Bearer token from Authorization header."""
    if authorization is None:
        return None
    
    parts = authorization.split()
    if len(parts) != 2 or parts[0].lower() != "bearer":
        return None
    
    return parts[1]


async def get_current_user(
    token: Optional[str] = Depends(get_token_from_header),
    db: AsyncSession = Depends(get_db)
) -> Optional[User]:
    """
    Get the current authenticated user from Supabase JWT token.
    Creates user in local DB if doesn't exist.
    """
    if token is None:
        return None
    
    # Verify token with Supabase
    supabase_user = await verify_supabase_token(token)
    
    if supabase_user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
        )
    
    # Check if user exists in our database
    result = await db.execute(
        select(User).where(User.email == supabase_user["email"])
    )
    user = result.scalar_one_or_none()
    
    # Create user if doesn't exist
    if user is None:
        user = User(
            email=supabase_user["email"],
            hashed_password="supabase_managed",  # Password managed by Supabase
            name=supabase_user.get("user_metadata", {}).get("name"),
            supabase_id=supabase_user["id"]
        )
        db.add(user)
        await db.commit()
        await db.refresh(user)
    
    return user


async def get_current_active_user(
    current_user: Optional[User] = Depends(get_current_user)
) -> User:
    """Get the current active user, raising an exception if not authenticated."""
    if current_user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
        )
    
    if not current_user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Inactive user"
        )
    
    return current_user


async def get_current_active_superuser(
    current_user: User = Depends(get_current_active_user),
) -> User:
    """Get the current active superuser (admin)."""
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="The user doesn't have enough privileges",
        )
    return current_user
