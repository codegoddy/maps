
import sys
import os

# Add current directory to path
sys.path.append(os.getcwd())

try:
    print("Attempting to import app.main...")
    from app.main import app
    print("Successfully imported app.main")
    
    print("\nChecking registered routes:")
    found_footer = False
    found_whitelist = False
    
    for route in app.routes:
        if hasattr(route, 'path'):
            print(f"Route: {route.path}")
            if "settings/footer" in route.path:
                found_footer = True
            if "settings/admin-whitelist" in route.path:
                found_whitelist = True
                
    print("\n--- Diagnostic Results ---")
    if found_footer:
        print("✅ /api/settings/footer registered")
    else:
        print("❌ /api/settings/footer NOT found")
        
    if found_whitelist:
        print("✅ /api/settings/admin-whitelist registered")
    else:
        print("❌ /api/settings/admin-whitelist NOT found")

except ImportError as e:
    print(f"\n❌ ImportError detected: {e}")
    import traceback
    traceback.print_exc()
except Exception as e:
    print(f"\n❌ General Error detected: {e}")
    import traceback
    traceback.print_exc()
