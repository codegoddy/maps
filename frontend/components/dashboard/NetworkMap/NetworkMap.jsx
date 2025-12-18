"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Globe, Wifi, Clock, Shield, AlertCircle, Loader2, Maximize2 } from 'lucide-react';
import { getLocation, isApiKeyConfigured } from '../../../lib/apiip';

export default function NetworkMap({ incidentCount = 0 }) {
  const router = useRouter();
  const [locationData, setLocationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchLocation() {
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
              timeout: 10000,
              maximumAge: 0
            }
          );
        });
      };

      try {
        // 1. Fetch IP location for metadata
        let data = null;
        if (isApiKeyConfigured()) {
          try {
            data = await getLocation();
          } catch (e) {
            console.warn('IP location fetch failed', e);
            data = {};
          }
        } else {
           data = {};
        }

        // 2. Try precise browser location
        try {
          const browserLoc = await getBrowserLocation();
          data.latitude = browserLoc.latitude;
          data.longitude = browserLoc.longitude;
        } catch (e) {
          console.log('Browser geolocation failed, relying on IP location');
        }

        if (!data.latitude || !data.longitude) {
           if (!isApiKeyConfigured()) {
             setError('Location unavailable. Enable browser location or configure API key.');
           } else {
             setError('Failed to determine location.');
           }
        } else {
           setLocationData(data);
           setError(null);
        }
      } catch (err) {
        setError(err.message || 'Failed to fetch location data');
      } finally {
        setLoading(false);
      }
    }

    fetchLocation();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-xl p-4 md:p-6 h-[300px] md:h-[400px] flex flex-col">
        <Header incidentCount={incidentCount} />
        <div className="flex-1 rounded-lg bg-black/40 border border-white/5 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-2" />
            <p className="text-white/50 text-sm">Fetching location data...</p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-xl p-4 md:p-6 h-[300px] md:h-[400px] flex flex-col">
        <Header incidentCount={incidentCount} />
        <div className="flex-1 rounded-lg bg-black/40 border border-white/5 flex items-center justify-center">
          <div className="text-center px-4">
            <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
            <p className="text-red-400 text-sm font-medium">Connection Error</p>
            <p className="text-white/50 text-xs mt-1 max-w-[280px]">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4 md:p-6 h-[300px] md:h-[400px] flex flex-col">
      <Header incidentCount={incidentCount} />
      
      <div 
        className="flex-1 rounded-lg bg-black/40 border border-white/5 relative overflow-hidden cursor-pointer group"
        onClick={() => router.push('/network-map')}
      >
        {/* TomTom Map Display API - Raster Static Image */}
        {locationData?.latitude && locationData?.longitude && (
          <TomTomMap 
            latitude={locationData.latitude} 
            longitude={locationData.longitude} 
          />
        )}
        
        {/* Fullscreen hint */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <div className="bg-black/60 backdrop-blur-sm px-2 py-1 rounded flex items-center gap-1 text-white/70 text-xs">
            <Maximize2 className="w-3 h-3" />
            <span>Click to expand</span>
          </div>
        </div>
        
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40" />

        {/* Location Pin */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="absolute inset-0 w-16 h-16 bg-primary/30 rounded-full animate-ping" />
            <div className="relative w-16 h-16 bg-primary/20 rounded-full border border-primary/50 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        {/* Info Cards Grid */}
        <div className="absolute inset-0 p-3 flex flex-col justify-between pointer-events-none">
          {/* Top Row */}
          <div className="flex justify-between items-start gap-2">
            {/* Location Card */}
            <InfoCard 
              icon={<Globe className="w-3.5 h-3.5" />}
              title="Location"
              value={`${locationData?.city || 'Unknown'}, ${locationData?.countryCode || '--'}`}
              subtitle={locationData?.regionName}
            />
            
            {/* Coordinates Card */}
            <InfoCard 
              icon={<MapPin className="w-3.5 h-3.5" />}
              title="Coordinates"
              value={`${locationData?.latitude?.toFixed(4) || '--'}, ${locationData?.longitude?.toFixed(4) || '--'}`}
            />
          </div>

          {/* Bottom Row */}
          <div className="flex justify-between items-end gap-2">
            {/* Network Card */}
            <InfoCard 
              icon={<Wifi className="w-3.5 h-3.5" />}
              title="Network"
              value={locationData?.connection?.isp || 'Unknown ISP'}
              subtitle={`IP: ${locationData?.ip || '--'}`}
            />

            {/* Timezone Card */}
            <InfoCard 
              icon={<Clock className="w-3.5 h-3.5" />}
              title="Timezone"
              value={locationData?.timeZone?.code || '--'}
              subtitle={locationData?.timeZone?.id}
            />
          </div>
        </div>

        {/* Security Badge */}
        {locationData?.security && (
          <div className="absolute top-1/2 right-3 transform -translate-y-1/2">
            <div className={`px-2 py-1 rounded text-[10px] font-medium flex items-center gap-1 ${
              locationData.security.suggestion === 'allow' 
                ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
            }`}>
              <Shield className="w-3 h-3" />
              {locationData.security.isProxy ? 'Proxy' : 'Direct'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Header subcomponent
function Header({ incidentCount }) {
  return (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-3 md:mb-4 z-10">
      <h3 className="font-semibold text-base md:text-lg">Network Status</h3>
      <div className="flex gap-2 text-xs">
        <span className="px-2 py-0.5 bg-green-500/20 text-green-400 rounded border border-green-500/30">Active</span>
        <span className="px-2 py-0.5 bg-red-500/20 text-red-400 rounded border border-red-500/30">Incidents ({incidentCount})</span>
      </div>
    </div>
  );
}

// Info card subcomponent
function InfoCard({ icon, title, value, subtitle }) {
  return (
    <div className="bg-black/60 backdrop-blur-sm border border-white/10 rounded-lg px-2.5 py-2 pointer-events-auto min-w-[120px] max-w-[160px]">
      <div className="flex items-center gap-1.5 text-white/50 mb-1">
        {icon}
        <span className="text-[10px] uppercase tracking-wider">{title}</span>
      </div>
      <p className="text-white text-xs font-medium truncate">{value}</p>
      {subtitle && (
        <p className="text-white/40 text-[10px] truncate mt-0.5">{subtitle}</p>
      )}
    </div>
  );
}

// TomTom Map subcomponent using Static Image API
function TomTomMap({ latitude, longitude }) {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState(false);
  
  const TOMTOM_KEY = process.env.NEXT_PUBLIC_TOMTOM_KEY;
  
  // TomTom Static Image API URL
  // Using night style for dark theme compatibility
  // Zoom level 13 for good city-level detail
  const mapUrl = TOMTOM_KEY 
    ? `https://api.tomtom.com/map/1/staticimage?key=${TOMTOM_KEY}&center=${longitude},${latitude}&zoom=13&width=800&height=600&format=png&layer=basic&style=night`
    : null;

  if (!TOMTOM_KEY) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-900/20 via-purple-900/10 to-transparent">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px'
          }}
        />
        <p className="text-white/40 text-xs text-center px-4 z-10">
          Add NEXT_PUBLIC_TOMTOM_KEY to .env.local for map display
        </p>
      </div>
    );
  }

  return (
    <>
      {!mapLoaded && !mapError && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      )}
      {mapError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-900/20 via-purple-900/10 to-transparent">
          <p className="text-white/40 text-xs">Map unavailable</p>
        </div>
      )}
      <img
        src={mapUrl}
        alt="TomTom Map"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${mapLoaded ? 'opacity-70' : 'opacity-0'}`}
        onLoad={() => setMapLoaded(true)}
        onError={() => {
          setMapError(true);
          setMapLoaded(false);
        }}
      />
    </>
  );
}