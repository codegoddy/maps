import asyncio
import sys
import os
from dotenv import load_dotenv

# Load env vars from backend/.env
load_dotenv(os.path.join(os.getcwd(), 'backend', '.env'))

# Add backend directory to python path
sys.path.append(os.path.join(os.getcwd(), 'backend'))

from app.db.session import async_session_maker
from app.models import Road, MaintenanceTask, Report
from sqlalchemy import select

async def seed_data():
    async with async_session_maker() as db:
        print("Checking for existing data...")
        
        # Check roads
        result = await db.execute(select(Road))
        roads_count = len(result.scalars().all())
        
        if roads_count == 0:
            print("Seeding sample roads...")
            db.add_all([
                Road(title="Highway 101 Resurfacing", status="In Progress", location="Highway 101, MC", type="Construction", description="Major resurfacing work on the northbound lane."),
                Road(title="Main St Pothole Repair", status="Completed", location="Main St, Downtown", type="Maintenance", description="Emergency pothole repairs completed.")
            ])
            
        # Check maintenance
        result = await db.execute(select(MaintenanceTask))
        maint_count = len(result.scalars().all())
        
        if maint_count == 0:
            print("Seeding sample maintenance tasks...")
            db.add_all([
                MaintenanceTask(task="Traffic Light Inspection", status="Scheduled", assigned_team="Alpha Team", priority="High", description="Routine inspection of traffic lights at major intersections."),
                MaintenanceTask(task="Bridge Safety Check", status="In Progress", assigned_team="Beta Team", priority="Critical", description="Structural integrity check for various bridges.")
            ])
            
        # Check reports
        result = await db.execute(select(Report))
        report_count = len(result.scalars().all())
        
        if report_count == 0:
            print("Seeding sample reports...")
            db.add_all([
                Report(title="Fallen Tree Blocking Road", type="Hazard", location="Forest Ave", severity="High", description="Large oak tree fell during the storm blocking both lanes.", status="New"),
                Report(title="Street Light Malfunction", type="Safety Hazard", location="4th & Elm", severity="Medium", description="Street lights are flickering constantly.", status="Investigating")
            ])
            
        await db.commit()
        print("Seeding complete!")

if __name__ == "__main__":
    asyncio.run(seed_data())
