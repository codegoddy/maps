import asyncio
import sys
from datetime import date, timedelta
from pathlib import Path
from sqlalchemy import select, desc, func

# Add the parent directory to sys.path so we can import app modules
sys.path.insert(0, str(Path(__file__).parent.parent))

from app.db.session import async_session_maker
from app.models import Road, Report

async def test_get_news_feed():
    print("📰 Testing News Feed Aggregation...")
    
    async with async_session_maker() as db:
        try:
            # 1. Fetch latest Roads (using updated_at or created_at)
            print("Fetching Roads...")
            roads_query = select(Road).order_by(desc(func.coalesce(Road.updated_at, Road.created_at))).limit(20)
            roads_result = await db.execute(roads_query)
            roads = roads_result.scalars().all()
            print(f"Found {len(roads)} roads.")
            
            # 2. Fetch latest Reports
            print("Fetching Reports...")
            reports_query = select(Report).order_by(desc(Report.submitted_at)).limit(20)
            reports_result = await db.execute(reports_query)
            reports = reports_result.scalars().all()
            print(f"Found {len(reports)} reports.")
            
            news_feed = []
            
            # Process Roads
            for road in roads:
                news_feed.append({
                    "id": str(road.id),
                    "title": road.title,
                    "source": "Road",
                    "category": road.type,
                    "timestamp": road.updated_at or road.created_at
                })
                
            # Process Reports
            for report in reports:
                news_feed.append({
                    "id": str(report.id),
                    "title": report.title,
                    "source": "Report",
                    "category": report.type,
                    "timestamp": report.submitted_at
                })
            
            # Sort by timestamp descending
            news_feed.sort(key=lambda x: x['timestamp'], reverse=True)
            
            print("\n✅ Aggregation Successful!")
            print(f"Total items: {len(news_feed)}")
            print("-" * 50)
            for item in news_feed[:5]:
                print(f"[{item['source']}] {item['title']} - {item['timestamp']}")
            print("-" * 50)

        except Exception as e:
            print(f"❌ Error during fetching/aggregation: {e}")
            import traceback
            traceback.print_exc()

if __name__ == "__main__":
    asyncio.run(test_get_news_feed())