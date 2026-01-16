
import asyncio
import os
import sys
from dotenv import load_dotenv

# Load environment variables from backend/.env
load_dotenv(os.path.join(os.getcwd(), 'backend', '.env'))

# Add backend directory to path
sys.path.append(os.path.join(os.getcwd(), 'backend'))

from app.db.session import async_session_maker
from app.models import User
from sqlalchemy import select

async def check_roles():
    async with async_session_maker() as session:
        result = await session.execute(select(User))
        users = result.scalars().all()
        
        print("\n--- User Roles ---")
        for user in users:
            print(f"Email: {user.email}, Role: {user.role}, ID: {user.id}")
        print("------------------\n")

if __name__ == "__main__":
    asyncio.run(check_roles())
