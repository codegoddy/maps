"""
Rate limiting configuration using slowapi.
"""

from slowapi import Limiter
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware
from fastapi import Request
from fastapi.responses import JSONResponse


def get_identifier(request: Request) -> str:
    """
    Get identifier for rate limiting.
    Uses Authorization header if present, otherwise falls back to IP.
    """
    # Try to get user from auth header for per-user rate limiting
    auth_header = request.headers.get("Authorization")
    if auth_header and auth_header.startswith("Bearer "):
        # Use token as identifier (limits per user)
        return auth_header[7:30]  # First 23 chars of token
    
    # Fall back to IP address
    forwarded = request.headers.get("X-Forwarded-For")
    if forwarded:
        return forwarded.split(",")[0].strip()
    
    return get_remote_address(request) or "unknown"


# Create limiter instance
limiter = Limiter(key_func=get_identifier)


async def rate_limit_exceeded_handler(request: Request, exc: RateLimitExceeded):
    """Custom handler for rate limit exceeded errors."""
    return JSONResponse(
        status_code=429,
        content={
            "error": "Rate limit exceeded",
            "detail": str(exc.detail),
            "retry_after": exc.retry_after
        }
    )


# Rate limit configurations
RATE_LIMITS = {
    # Auth endpoints - stricter limits
    "auth": "5/minute",
    
    # Read operations - more lenient
    "read": "60/minute",
    
    # Write operations - moderate
    "write": "30/minute",
    
    # General API - default
    "default": "100/minute"
}
