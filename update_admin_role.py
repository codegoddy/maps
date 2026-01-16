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

async def update_user_role(email: str, role: str = "admin"):
    """Update a user's role to admin."""
    async with async_session_maker() as session:
        result = await session.execute(select(User).where(User.email == email))
        user = result.scalar_one_or_none()
        
        if user is None:
            print(f"❌ User with email '{email}' not found.")
            return
        
        old_role = user.role
        user.role = role
        await session.commit()
        
        print(f"✅ Updated user '{email}' role from '{old_role}' to '{role}'")
        print(f"   User ID: {user.id}")
        print(f"   Name: {user.name}")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 update_admin_role.py <email> [role]")
        print("Example: python3 update_admin_role.py user@example.com admin")
        sys.exit(1)
    
    email = sys.argv[1]
    role = sys.argv[2] if len(sys.argv) > 2 else "admin"
    
    asyncio.run(update_user_role(email, role))
