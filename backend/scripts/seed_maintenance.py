"""
Seed script to populate maintenance_tasks table with sample data.
Run with: python -m scripts.seed_maintenance
"""

import asyncio
import sys
from datetime import date, timedelta
from pathlib import Path

# Add the parent directory to sys.path so we can import app modules
sys.path.insert(0, str(Path(__file__).parent.parent))

from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import async_session_maker
from app.models import MaintenanceTask


SAMPLE_TASKS = [
    {
        "task": "Street Light Repair - Industrial Zone",
        "status": "In Progress",
        "assigned_team": "Electrical Team",
        "priority": "High",
        "due_date": date.today() + timedelta(days=2),
        "description": "Replace 5 faulty street lights on Industrial Boulevard. Some lights flickering, others completely out."
    },
    {
        "task": "Pothole Patching - Residential Block C",
        "status": "Scheduled",
        "assigned_team": "Road Crew A",
        "priority": "High",
        "due_date": date.today() + timedelta(days=3),
        "description": "Fill 12 potholes reported by residents. Several are causing vehicle damage."
    },
    {
        "task": "Lane Marking Repaint - Highway 7",
        "status": "Scheduled",
        "assigned_team": "Road Crew B",
        "priority": "Medium",
        "due_date": date.today() + timedelta(days=7),
        "description": "Repaint faded lane markings on 5km section of Highway 7 between exits 12-15."
    },
    {
        "task": "Storm Drain Cleaning - Flood Zone",
        "status": "In Progress",
        "assigned_team": "Drainage Team",
        "priority": "High",
        "due_date": date.today() + timedelta(days=1),
        "description": "Clear debris from storm drains in flood-prone areas before rainy season."
    },
    {
        "task": "Bridge Inspection - Old Town Bridge",
        "status": "Completed",
        "assigned_team": "City Inspectors",
        "priority": "Medium",
        "due_date": date.today() - timedelta(days=3),
        "description": "Annual structural inspection of the 50-year-old bridge. Report submitted."
    },
    {
        "task": "Speed Bump Installation - School Zone",
        "status": "Scheduled",
        "assigned_team": "Public Works",
        "priority": "Medium",
        "due_date": date.today() + timedelta(days=10),
        "description": "Install 3 speed bumps near Lincoln Elementary School for student safety."
    },
    {
        "task": "Road Sign Replacement - Highway Exit 12",
        "status": "In Progress",
        "assigned_team": "Road Crew A",
        "priority": "Medium",
        "due_date": date.today() + timedelta(days=4),
        "description": "Replace damaged and faded road signs at highway exit 12. 8 signs total."
    },
    {
        "task": "Sidewalk Repairs - Downtown Shopping District",
        "status": "Completed",
        "assigned_team": "Public Works",
        "priority": "Low",
        "due_date": date.today() - timedelta(days=5),
        "description": "Repaired cracked and uneven sidewalk sections. ADA compliance verified."
    },
    {
        "task": "Traffic Signal Synchronization - Main St Corridor",
        "status": "Scheduled",
        "assigned_team": "Electrical Team",
        "priority": "High",
        "due_date": date.today() + timedelta(days=5),
        "description": "Optimize traffic signal timing on Main Street to reduce congestion during rush hours."
    },
    {
        "task": "Guardrail Inspection - Mountain Pass",
        "status": "Scheduled",
        "assigned_team": "City Inspectors",
        "priority": "High",
        "due_date": date.today() + timedelta(days=6),
        "description": "Inspect guardrails along mountain pass road after recent accident reports."
    },
    {
        "task": "Tree Trimming - Oak Avenue",
        "status": "Completed",
        "assigned_team": "Public Works",
        "priority": "Low",
        "due_date": date.today() - timedelta(days=2),
        "description": "Trimmed overhanging tree branches blocking street lights and road signs."
    },
    {
        "task": "Crack Sealing - Interstate 95",
        "status": "In Progress",
        "assigned_team": "Contractors Inc.",
        "priority": "Medium",
        "due_date": date.today() + timedelta(days=8),
        "description": "Apply crack sealant to prevent water infiltration on 10km section of I-95."
    },
]


async def seed_maintenance_tasks():
    """Seed the database with sample maintenance tasks."""
    print("🌱 Starting maintenance tasks seed...")
    
    async with async_session_maker() as session:
        # Check if there are existing tasks
        from sqlalchemy import select, func
        result = await session.execute(select(func.count()).select_from(MaintenanceTask))
        count = result.scalar()
        
        if count > 0:
            print(f"ℹ️  Database already has {count} maintenance task(s).")
            user_input = input("Do you want to add more sample data anyway? (y/n): ").strip().lower()
            if user_input != 'y':
                print("Skipping seed.")
                return
        
        # Add sample tasks
        for task_data in SAMPLE_TASKS:
            task = MaintenanceTask(**task_data)
            session.add(task)
        
        await session.commit()
        print(f"✅ Successfully added {len(SAMPLE_TASKS)} maintenance tasks!")
        
        # Show summary
        result = await session.execute(select(MaintenanceTask))
        all_tasks = result.scalars().all()
        
        print("\n📋 Current Maintenance Tasks:")
        print("-" * 60)
        for task in all_tasks:
            print(f"  • {task.task} [{task.status}] - {task.priority} priority")
        print("-" * 60)
        print(f"Total: {len(all_tasks)} tasks")


async def clear_maintenance_tasks():
    """Clear all maintenance tasks from the database."""
    print("🗑️  Clearing all maintenance tasks...")
    
    async with async_session_maker() as session:
        from sqlalchemy import delete
        await session.execute(delete(MaintenanceTask))
        await session.commit()
        print("✅ All maintenance tasks cleared!")


if __name__ == "__main__":
    import argparse
    
    parser = argparse.ArgumentParser(description="Seed maintenance tasks database")
    parser.add_argument("--clear", action="store_true", help="Clear all tasks before seeding")
    parser.add_argument("--clear-only", action="store_true", help="Only clear tasks, don't seed")
    args = parser.parse_args()
    
    async def main():
        if args.clear_only:
            await clear_maintenance_tasks()
        elif args.clear:
            await clear_maintenance_tasks()
            await seed_maintenance_tasks()
        else:
            await seed_maintenance_tasks()
    
    asyncio.run(main())
