"use client";

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2, AlertCircle } from 'lucide-react';
import { getLocation, isApiKeyConfigured } from '../../../lib/apiip';
import dynamic from 'next/dynamic';
import LocationPermissionModal from '../../../components/common/LocationPermissionModal';

// Dynamic import for InteractiveMap
const InteractiveMap = dynamic(() => import('../../../components/dashboard/NetworkMap/InteractiveMap'), { 
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
      <Loader2 className="w-12 h-12 animate-spin text-primary" />
    </div>
  )
});

function MapsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [locationData, setLocationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locationPermissionGranted, setLocationPermissionGranted] = useState(false);

  // Function to get browser location
  const getBrowserLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation not supported'));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 60000 // Allow 1 minute cached location
        }
      );
    });
  };

  useEffect(() => {
    // Check for query params first
    const latParam = searchParams.get('lat');
    const lngParam = searchParams.get('lng');

    if (latParam && lngParam) {
      const lat = parseFloat(latParam);
      const lng = parseFloat(lngParam);
      if (!isNaN(lat) && !isNaN(lng)) {
        setLocationData({
          latitude: lat,
          longitude: lng,
          city: 'Selected Location',
          countryName: '',
          connection: { isp: 'Unknown' }
        });
        setLoading(false);
        return; // Skip auto-location
      }
    }

    // Check if user has previously granted location permission
    const checkStoredPermission = async () => {
      const storedPermission = localStorage.getItem('locationPermissionGranted');
      
      if (storedPermission === 'true') {
        // User previously granted permission, try to get location directly
        setLoading(true);
        try {
          const browserLoc = await getBrowserLocation();
          await fetchLocationData(browserLoc);
        } catch (err) {
          console.log('Auto-location failed, showing modal:', err);
          // If auto-location fails, clear stored permission and show modal
          localStorage.removeItem('locationPermissionGranted');
          setShowLocationModal(true);
          setLoading(false);
        }
      } else {
        // No stored permission, show modal
        setShowLocationModal(true);
        setLoading(false);
      }
    };

    checkStoredPermission();
  }, [searchParams]);

  // Helper function to fetch location data with browser coordinates
  const fetchLocationData = async (browserLocation) => {
    try {
      // 1. Fetch metadata from IP (always useful for city/ISP info)
      let data = null;
      if (isApiKeyConfigured()) {
        try {
          data = await getLocation();
        } catch (ipError) {
          console.warn('IP location failed, falling back to basic structure', ipError);
          // Fallback structure if IP fetch fails completely
          data = {
            city: 'Unknown Location',
            countryName: '',
            connection: { isp: 'Unknown ISP' },
            timeZone: { id: Intl.DateTimeFormat().resolvedOptions().timeZone }
          };
        }
      } else {
        // Fallback if key not configured
        data = {
          city: 'Unknown Location',
          countryName: '',
          connection: { isp: 'Unknown ISP' }
        };
      }

      // 2. Use precise browser location
      data.latitude = browserLocation.latitude;
      data.longitude = browserLocation.longitude;

      setLocationData(data);
      setError(null);
    } catch (err) {
      console.error('Location fetch error:', err);
      setError(err.message || 'Failed to fetch location data');
      throw err;
    }
  };

  const handleLocationAllow = async (browserLocation) => {
    setShowLocationModal(false);
    setLoading(true);
    setLocationPermissionGranted(true);
    
    // Store permission in localStorage so user doesn't need to grant it again
    localStorage.setItem('locationPermissionGranted', 'true');

    try {
      await fetchLocationData(browserLocation);
    } catch (err) {
      // Error already handled in fetchLocationData
    } finally {
      setLoading(false);
    }
  };

  const handleLocationDeny = async () => {
    setShowLocationModal(false);
    setLoading(true);
    
    // Store denial preference (user chose not to share precise location)
    localStorage.setItem('locationPermissionGranted', 'false');

    try {
      // Fall back to IP-based location only
      let data = null;
      if (isApiKeyConfigured()) {
        try {
          data = await getLocation();
        } catch (ipError) {
          console.warn('IP location failed', ipError);
          throw new Error('Unable to determine location. Please enable location access or check your network connection.');
        }
      } else {
        throw new Error('Location access denied and IP location not configured. Please enable location access.');
      }

      // Check if we have valid coordinates from IP
      if (!data.latitude || !data.longitude) {
        throw new Error('Could not determine location from IP address. Please enable precise location access.');
      }

      setLocationData(data);
      setError(null);
    } catch (err) {
      console.error('IP location error:', err);
      setError(err.message || 'Failed to fetch location data');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    router.push('/portal/overview');
  };

  // Show location permission modal
  if (showLocationModal) {
    return (
      <div className="fixed inset-0 z-50 bg-black">
        <LocationPermissionModal
          onAllow={handleLocationAllow}
          onDeny={handleLocationDeny}
          onClose={handleClose}
        />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-2" />
          <p className="text-white/50 text-sm">Fetching location data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
        <div className="text-center px-4">
          <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
          <p className="text-red-400 text-sm font-medium">Connection Error</p>
          <p className="text-white/50 text-xs mt-1 max-w-[280px]">{error}</p>
          <button 
            onClick={handleClose}
            className="mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm text-white transition-colors"
          >
            Return to Portal
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {locationData?.latitude && locationData?.longitude && (
        <InteractiveMap
          latitude={Number(locationData.latitude)}
          longitude={Number(locationData.longitude)}
          locationData={locationData}
          onClose={handleClose}
        />
      )}
    </div>
  );
}

export default function PortalMapsPage() {
  return (
    <Suspense fallback={<div className="fixed inset-0 z-50 bg-black flex items-center justify-center"><Loader2 className="w-12 h-12 animate-spin text-primary" /></div>}>
      <MapsContent />
    </Suspense>
  );
}