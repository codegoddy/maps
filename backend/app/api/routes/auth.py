"""
Authentication API routes using Supabase Auth (Async).
Rate limited for security.
"""

from fastapi import APIRouter, Depends, HTTPException, status, Header, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from pydantic import BaseModel, EmailStr
from typing import Optional

from app.db import get_db
from app.models import User
from app.schemas import UserResponse, MessageResponse
from app.core import sign_up_user, sign_in_user, sign_out_user, verify_supabase_token
from app.core.rate_limit import limiter
from app.api.deps import get_current_active_user

router = APIRouter(prefix="/auth", tags=["Authentication"])


class SignUpRequest(BaseModel):
    email: EmailStr
    password: str
    name: Optional[str] = None


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class AuthResponse(BaseModel):
    access_token: str
    refresh_token: Optional[str] = None
    token_type: str = "bearer"
    user: dict


@router.post("/signup", response_model=AuthResponse)
@limiter.limit("5/minute")
async def signup(request: Request, signup_data: SignUpRequest, db: AsyncSession = Depends(get_db)):
    """Register a new user with Supabase Auth."""
    try:
        # Sign up with Supabase (async)
        user_metadata = {"name": signup_data.name} if signup_data.name else {}
        response = await sign_up_user(signup_data.email, signup_data.password, user_metadata)
        
        user_id = response.get("id") or response.get("user", {}).get("id")
        access_token = response.get("access_token", "")
        refresh_token = response.get("refresh_token")
        
        if not user_id:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Failed to create user"
            )
        
        # Determine role based on whitelist
        role = "user"
        try:
            from app.models.site_setting import SiteSetting
            import json
            
            # Check whitelist
            result = await db.execute(select(SiteSetting).where(SiteSetting.key == "admin_whitelist"))
            setting = result.scalar_one_or_none()
            
            if setting:
                whitelist = json.loads(setting.value)
                if isinstance(whitelist, list) and signup_data.email in whitelist:
                    role = "admin"
        except Exception as e:
            print(f"Error checking whitelist: {e}")
            # Default to user on error
            pass

        # Create user in local database
        new_user = User(
            email=signup_data.email,
            hashed_password="supabase_managed",
            name=signup_data.name,
            supabase_id=user_id,
            role=role
        )
        db.add(new_user)
        await db.commit()
        
        return {
            "access_token": access_token,
            "refresh_token": refresh_token,
            "token_type": "bearer",
            "user": {
                "id": user_id,
                "email": signup_data.email,
                "name": signup_data.name,
                "role": role
            }
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )


@router.post("/login", response_model=AuthResponse)
@limiter.limit("10/minute")
async def login(request: Request, login_data: LoginRequest, db: AsyncSession = Depends(get_db)):
    """Login user with Supabase Auth."""
    try:
        # Sign in with Supabase (async)
        response = await sign_in_user(login_data.email, login_data.password)
        
        access_token = response.get("access_token")
        refresh_token = response.get("refresh_token")
        user = response.get("user", {})
        
        if not access_token:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
        
        # Get user role from database
        result = await db.execute(select(User).where(User.email == login_data.email))
        db_user = result.scalar_one_or_none()
        
        return {
            "access_token": access_token,
            "refresh_token": refresh_token,
            "token_type": "bearer",
            "user": {
                "id": user.get("id"),
                "email": user.get("email"),
                "name": user.get("user_metadata", {}).get("name"),
                "role": db_user.role if db_user else "user"
            }
        }
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )


@router.get("/me", response_model=UserResponse)
@limiter.limit("30/minute")
async def get_me(request: Request, current_user: User = Depends(get_current_active_user)):
    """Get current authenticated user."""
    return current_user


@router.post("/logout", response_model=MessageResponse)
@limiter.limit("10/minute")
async def logout(
    request: Request,
    authorization: Optional[str] = Header(None),
    current_user: User = Depends(get_current_active_user)
):
    """Logout current user."""
    if authorization:
        parts = authorization.split()
        token = parts[-1] if parts else None
        if token:
            await sign_out_user(token)
    
    return {"message": "Successfully logged out", "success": True}


@router.post("/refresh", response_model=AuthResponse)
@limiter.limit("10/minute")
async def refresh_access_token(request: Request, refresh_token_value: str):
    """Refresh the access token using a refresh token."""
    from app.core import refresh_token
    
    try:
        response = await refresh_token(refresh_token_value)
        
        return {
            "access_token": response.get("access_token"),
            "refresh_token": response.get("refresh_token"),
            "token_type": "bearer",
            "user": response.get("user", {})
        }
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token"
        )
