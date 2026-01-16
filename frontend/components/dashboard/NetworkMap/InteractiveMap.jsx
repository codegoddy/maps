"use client";

import { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { Search, X, MapPin, Loader2, ZoomIn, ZoomOut, Locate, TriangleAlert, Construction, Wrench } from 'lucide-react';
import { apiRequest } from '../../../lib/api';

// Dynamic import for TomTom SDK (client-side only)
let tt = null;
let ttServices = null;

const MarkerComponent = ({ type }) => {
  let color = "text-blue-500";
  let Icon = MapPin;
  
  if (type === "Bad Road") { color = "text-red-500"; Icon = TriangleAlert; }
  else if (type === "Construction") { color = "text-amber-500"; Icon = Construction; }
  else if (type === "Maintenance") { color = "text-blue-500"; Icon = Wrench; }

  return (
    <div className="p-2 bg-black/80 rounded-full border border-white/20 shadow-xl hover:scale-110 transition-transform cursor-pointer group">
      <Icon className={`w-5 h-5 ${color}`} />
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/90 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
        {type}
      </div>
    </div>
  );
};

export default function InteractiveMap({ 
  latitude, 
  longitude, 
  onClose,
  locationData = null 
}) {
  const mapContainer = useRef(null);
  const mapInstance = useRef(null);
  const userMarkerRef = useRef(null);
  const roadMarkersRef = useRef([]);
  
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [currentLocation, setCurrentLocation] = useState({ lat: latitude, lng: longitude });
  const [mapReady, setMapReady] = useState(false);
  const [roads, setRoads] = useState([]);

  const TOMTOM_KEY = process.env.NEXT_PUBLIC_TOMTOM_KEY;

  // Fetch roads data
  useEffect(() => {
    const fetchRoads = async () => {
      try {
        const data = await apiRequest('/api/roads');
        setRoads(data);
      } catch (err) {
        console.error("Failed to fetch roads for map:", err);
      }
    };
    fetchRoads();
  }, []);

  // Initialize TomTom SDK
  useEffect(() => {
    async function initTomTom() {
      if (!TOMTOM_KEY) {
        setError('TomTom API key not configured');
        setIsLoading(false);
        return;
      }

      try {
        // Dynamic import for client-side only
        const ttModule = await import('@tomtom-international/web-sdk-maps');
        const ttServicesModule = await import('@tomtom-international/web-sdk-services');
        tt = ttModule.default;
        ttServices = ttServicesModule.default;

        // Initialize map
        if (mapContainer.current && !mapInstance.current) {
          const lng = Number(currentLocation.lng);
          const lat = Number(currentLocation.lat);
          
          if (isNaN(lng) || isNaN(lat)) {
             console.error('Invalid coordinates for map initialization:', currentLocation);
             setError('Invalid location coordinates');
             setIsLoading(false);
             return;
          }

          mapInstance.current = tt.map({
            key: TOMTOM_KEY,
            container: mapContainer.current,
            center: [lng, lat],
            zoom: 14,
            style: `https://api.tomtom.com/style/1/style/22.2.1-*?map=basic_night&key=${TOMTOM_KEY}`,
          });

          mapInstance.current.addControl(new tt.NavigationControl(), 'bottom-right');

          // Add marker for current location
          userMarkerRef.current = new tt.Marker({
            color: '#f97316',
            draggable: false,
          })
            .setLngLat([lng, lat])
            .addTo(mapInstance.current);

          mapInstance.current.on('load', () => {
            setIsLoading(false);
            setMapReady(true);
            setError(null);
          });

          mapInstance.current.on('error', (e) => {
            console.error('TomTom map error:', e);
            setError('Failed to load map. Please check your API key.');
            setIsLoading(false);
          });
        }
      } catch (err) {
        console.error('TomTom SDK initialization error:', err);
        setError(err.message || 'Failed to initialize map. Check your API key and network connection.');
        setIsLoading(false);
      }
    }

    initTomTom();

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [TOMTOM_KEY]);

  // Update user marker when location changes
  useEffect(() => {
    if (mapInstance.current && userMarkerRef.current && mapReady) {
      const lng = Number(currentLocation.lng);
      const lat = Number(currentLocation.lat);

      if (!isNaN(lng) && !isNaN(lat)) {
        userMarkerRef.current.setLngLat([lng, lat]);
        mapInstance.current.flyTo({
          center: [lng, lat],
          zoom: 14,
          duration: 1000,
        });
      }
    }
  }, [currentLocation, mapReady]);

  // Update road markers
  useEffect(() => {
    if (mapInstance.current && mapReady && roads.length > 0) {
      // Clear existing road markers
      roadMarkersRef.current.forEach(marker => marker.remove());
      roadMarkersRef.current = [];

      // Filter valid roads
      const validRoads = roads.filter(r => r.latitude && r.longitude);

      validRoads.forEach(road => {
        const markerElement = document.createElement('div');
        const root = createRoot(markerElement);
        root.render(<MarkerComponent type={road.type} />);

        const popup = new tt.Popup({ offset: 30 }).setHTML(`
          <div style="color: black; padding: 5px;">
            <strong>${road.title}</strong><br/>
            <span style="font-size: 0.8em">${road.location}</span><br/>
            <span style="font-size: 0.8em; color: gray">${road.status}</span>
          </div>
        `);

        const marker = new tt.Marker({ element: markerElement })
          .setLngLat([road.longitude, road.latitude])
          .setPopup(popup)
          .addTo(mapInstance.current);
        
        roadMarkersRef.current.push(marker);
      });
    }
  }, [roads, mapReady]);

  // Search for locations
  const handleSearch = useCallback(async (query) => {
    if (!query.trim() || !ttServices || !TOMTOM_KEY) return;

    setIsSearching(true);
    try {
      const response = await ttServices.services.fuzzySearch({
        key: TOMTOM_KEY,
        query: query,
        limit: 5,
      });

      if (response.results) {
        setSearchResults(response.results);
        setShowSearchResults(true);
      }
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  }, [TOMTOM_KEY]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.length >= 3) {
        handleSearch(searchQuery);
      } else {
        setSearchResults([]);
        setShowSearchResults(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, handleSearch]);

  // Select a search result
  const selectLocation = (result) => {
    const { lat, lng } = result.position;
    setCurrentLocation({ lat, lng });
    setSearchQuery(result.address?.freeformAddress || result.poi?.name || '');
    setShowSearchResults(false);
  };

  // Zoom controls
  const handleZoomIn = () => {
    if (mapInstance.current) {
      const currentZoom = mapInstance.current.getZoom();
      mapInstance.current.setZoom(currentZoom + 1);
    }
  };

  const handleZoomOut = () => {
    if (mapInstance.current) {
      const currentZoom = mapInstance.current.getZoom();
      mapInstance.current.setZoom(currentZoom - 1);
    }
  };

  // Center on current location
  const handleCenterOnLocation = () => {
    if (mapInstance.current) {
      mapInstance.current.flyTo({
        center: [longitude, latitude],
        zoom: 14,
        duration: 1000,
      });
      setCurrentLocation({ lat: latitude, lng: longitude });
    }
  };

  // Handle Enter key for search
  const handleKeyDown = async (e) => {
    if (e.key === 'Enter') {
      if (searchResults.length > 0) {
        selectLocation(searchResults[0]);
      } else if (searchQuery.trim() && ttServices) {
        setIsSearching(true);
        try {
          const response = await ttServices.services.fuzzySearch({
            key: TOMTOM_KEY,
            query: searchQuery,
            limit: 1,
          });
          if (response.results && response.results.length > 0) {
            selectLocation(response.results[0]);
          }
        } catch (error) {
          console.error('Search error:', error);
        } finally {
          setIsSearching(false);
        }
      }
    }
  };

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Show error or missing API key state
  if (!TOMTOM_KEY || error) {
    return (
      <div className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
        >
          <X className="w-6 h-6 text-white" />
        </button>
        <div className="text-center p-8 max-w-md">
          <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
          <p className="text-white/70 text-lg">
            {error || 'TomTom API Key Required'}
          </p>
          <p className="text-white/50 text-sm mt-2">
            {!TOMTOM_KEY 
              ? 'Add NEXT_PUBLIC_TOMTOM_KEY to .env.local' 
              : 'Check your API key is valid and you have network access'}
          </p>
          <p className="text-white/40 text-xs mt-4">
            Get a free key at developer.tomtom.com
          </p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="fixed inset-0 z-[9999] bg-black animate-fadeIn"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 p-2 bg-black/60 hover:bg-black/80 rounded-full transition-colors backdrop-blur-sm"
      >
        <X className="w-6 h-6 text-white" />
      </button>

      {/* Search Bar */}
      <div className="absolute top-4 left-4 right-20 z-40 max-w-md">
        <div className="relative">
          <div className="flex items-center bg-black/70 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden">
            <div className="pl-4 pr-2">
              {isSearching ? (
                <Loader2 className="w-5 h-5 text-white/50 animate-spin" />
              ) : (
                <Search className="w-5 h-5 text-white/50" />
              )}
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search for a location..."
              className="flex-1 bg-transparent text-white py-3 pr-4 outline-none placeholder-white/40"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSearchResults([]);
                  setShowSearchResults(false);
                }}
                className="pr-4"
              >
                <X className="w-4 h-4 text-white/50 hover:text-white" />
              </button>
            )}
          </div>

          {/* Search Results Dropdown */}
          {showSearchResults && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-black/90 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden">
              {searchResults.map((result, index) => (
                <button
                  key={result.id || index}
                  onClick={() => selectLocation(result)}
                  className="w-full px-4 py-3 text-left hover:bg-white/10 transition-colors border-b border-white/10 last:border-0"
                >
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-white text-sm font-medium truncate">
                        {result.poi?.name || result.address?.freeformAddress}
                      </p>
                      {result.address?.freeformAddress && result.poi?.name && (
                        <p className="text-white/50 text-xs truncate mt-0.5">
                          {result.address.freeformAddress}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Map Container */}
      <div ref={mapContainer} className="w-full h-full" />

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
          <div className="text-center">
            <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
            <p className="text-white/70">Loading map...</p>
          </div>
        </div>
      )}

      {/* Custom Zoom Controls */}
      <div className="absolute bottom-24 right-4 z-40 flex flex-col gap-2">
        <button
          onClick={handleZoomIn}
          className="p-3 bg-black/70 hover:bg-black/90 rounded-xl transition-colors backdrop-blur-sm border border-white/10"
        >
          <ZoomIn className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={handleZoomOut}
          className="p-3 bg-black/70 hover:bg-black/90 rounded-xl transition-colors backdrop-blur-sm border border-white/10"
        >
          <ZoomOut className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={handleCenterOnLocation}
          className="p-3 bg-black/70 hover:bg-black/90 rounded-xl transition-colors backdrop-blur-sm border border-white/10"
          title="Center on your location"
        >
          <Locate className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Location Info Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6 z-30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-bold text-white mb-2">
            {locationData?.city || 'Current Location'}, {locationData?.countryName || locationData?.countryCode || '--'}
          </h2>
          <div className="flex flex-wrap gap-4 text-sm text-white/70">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              {currentLocation.lat?.toFixed(4)}, {currentLocation.lng?.toFixed(4)}
            </span>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg text-white/60 text-xs z-40">
        Press ESC to close • Scroll to zoom • Drag to pan
      </div>
    </div>
  );
}