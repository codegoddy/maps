from datetime import date
from pydantic import ValidationError
from app.schemas import RoadCreate

try:
    data = {
        "title": "Test Road",
        "location": "Test Location",
        "type": "Bad Road", 
        "status": "Critical",
        "date": "2025-12-16"
    }
    print("Testing with data:", data)
    model = RoadCreate(**data)
    print("Validation validation successful:", model)
except ValidationError as e:
    print("Validation failed:")
    print(e.json())
except Exception as e:
    print("An error occurred:")
    print(e)
