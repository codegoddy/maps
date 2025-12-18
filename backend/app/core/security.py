"""
Supabase client and authentication utilities (Async).
Uses Supabase Auth for user management with async operations.
"""

from supabase import create_client, Client
from supabase._async.client import AsyncClient, create_client as create_async_client
import httpx
from app.core.config import settings

# Sync client for basic operations
supabase: Client = create_client(settings.supabase_url, settings.supabase_key)


async def get_async_supabase_client() -> AsyncClient:
    """Get an async Supabase client instance."""
    return await create_async_client(settings.supabase_url, settings.supabase_key)


def get_supabase_client() -> Client:
    """Get the sync Supabase client instance."""
    return supabase


async def verify_supabase_token(token: str) -> dict | None:
    """
    Verify a Supabase JWT access token asynchronously.
    
    Args:
        token: The JWT token from Supabase Auth
        
    Returns:
        User data dict if valid, None otherwise
    """
    try:
        # Use httpx for async HTTP call to Supabase
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"{settings.supabase_url}/auth/v1/user",
                headers={
                    "Authorization": f"Bearer {token}",
                    "apikey": settings.supabase_key
                }
            )
            
            if response.status_code == 200:
                user_data = response.json()
                return {
                    "id": user_data.get("id"),
                    "email": user_data.get("email"),
                    "user_metadata": user_data.get("user_metadata", {})
                }
            return None
    except Exception:
        return None


async def sign_up_user(email: str, password: str, user_metadata: dict = None) -> dict:
    """
    Register a new user with Supabase Auth asynchronously.
    
    Args:
        email: User's email
        password: User's password
        user_metadata: Optional metadata (name, etc.)
        
    Returns:
        Supabase auth response
    """
    async with httpx.AsyncClient() as client:
        payload = {
            "email": email,
            "password": password
        }
        if user_metadata:
            payload["data"] = user_metadata
            
        response = await client.post(
            f"{settings.supabase_url}/auth/v1/signup",
            json=payload,
            headers={
                "apikey": settings.supabase_key,
                "Content-Type": "application/json"
            }
        )
        
        if response.status_code in [200, 201]:
            return response.json()
        else:
            raise Exception(response.json().get("error_description", "Signup failed"))


async def sign_in_user(email: str, password: str) -> dict:
    """
    Sign in a user with Supabase Auth asynchronously.
    
    Args:
        email: User's email
        password: User's password
        
    Returns:
        Supabase auth response with access token
    """
    async with httpx.AsyncClient() as client:
        response = await client.post(
            f"{settings.supabase_url}/auth/v1/token?grant_type=password",
            json={
                "email": email,
                "password": password
            },
            headers={
                "apikey": settings.supabase_key,
                "Content-Type": "application/json"
            }
        )
        
        if response.status_code == 200:
            return response.json()
        else:
            raise Exception("Invalid credentials")


async def sign_out_user(token: str) -> bool:
    """
    Sign out a user from Supabase asynchronously.
    
    Args:
        token: The user's access token
        
    Returns:
        True if successful
    """
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{settings.supabase_url}/auth/v1/logout",
                headers={
                    "Authorization": f"Bearer {token}",
                    "apikey": settings.supabase_key
                }
            )
            return response.status_code in [200, 204]
    except Exception:
        return False


async def refresh_token(refresh_token: str) -> dict:
    """
    Refresh an access token asynchronously.
    
    Args:
        refresh_token: The refresh token
        
    Returns:
        New access token response
    """
    async with httpx.AsyncClient() as client:
        response = await client.post(
            f"{settings.supabase_url}/auth/v1/token?grant_type=refresh_token",
            json={"refresh_token": refresh_token},
            headers={
                "apikey": settings.supabase_key,
                "Content-Type": "application/json"
            }
        )
        
        if response.status_code == 200:
            return response.json()
        else:
            raise Exception("Failed to refresh token")
