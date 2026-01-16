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
from app.core.config import settings

async def update_user_role():
    # Create async engine
    print(f"Connecting to database...")
    engine = create_async_engine(
        settings.database_url,
        echo=False,
        connect_args={"server_settings": {"application_name": "update_role_script"}, "statement_cache_size": 0}
    )
    
    # Create async session
    async_session = sessionmaker(
        engine, class_=AsyncSession, expire_on_commit=False
    )
    
    async with async_session() as session:
        # Select all users
        result = await session.execute(select(User))
        users = result.scalars().all()
        
        print("\n--- Registered Users ---")
        for u in users:
            print(f"Email: {u.email} | Role: {u.role} | ID: {u.id}")
            
        # Target specific update (uncomment and edit email to use)
        target_email = "drickarienters@gmail.com" 
        result = await session.execute(select(User).where(User.email == target_email))
        user = result.scalar_one_or_none()
        if user:
            user.role = "admin"
            await session.commit()
            print(f"Updated {target_email} to admin")
    
    await engine.dispose()

if __name__ == "__main__":
    asyncio.run(update_user_role())
