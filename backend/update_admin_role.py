"""
Simple script to update a user's role to admin for testing purposes.
"""
import asyncio
import sys
sys.path.insert(0, '/home/codegoddy/Desktop/Road-Management/backend')

from sqlalchemy import select
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
from app.models.user import User

# Database URL - using async SQLAlchemy
DATABASE_URL = "postgresql+asyncpg://postgres.rrmmfekbydibsoptyrricm:nOZ96gHXWuzO9aO@aws-0-us-east-1.pooler.supabase.com:6543/postgres"

async def update_user_role():
    # Create async engine
    engine = create_async_engine(
        DATABASE_URL,
        echo=False,
        connect_args={"server_settings": {"application_name": "update_role_script"}, "statement_cache_size": 0}
    )
    
    # Create async session
    async_session = sessionmaker(
        engine, class_=AsyncSession, expire_on_commit=False
    )
    
    async with async_session() as session:
        # Select user
        result = await session.execute(
            select(User).where(User.email == "admin@test.com")
        )
        user = result.scalar_one_or_none()
        
        if user:
            user.role = "admin"
            await session.commit()
            print(f"Updated user {user.email} role to 'admin'")
        else:
            print("User not found")
    
    await engine.dispose()

if __name__ == "__main__":
    asyncio.run(update_user_role())
