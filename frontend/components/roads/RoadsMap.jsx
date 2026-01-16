"use client";

import { useEffect, useRef, useState } from 'react';
import tt from '@tomtom-international/web-sdk-maps';
import { Loader2, TriangleAlert, Construction, Wrench, MapPin } from 'lucide-react';
import { createRoot } from 'react-dom/client';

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

export default function RoadsMap({ roads }) {
  const mapContainer = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]);
  const [mapError, setMapError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!mapContainer.current) return;
    if (mapInstance.current) return;

    const TOMTOM_KEY = process.env.NEXT_PUBLIC_TOMTOM_KEY;
    if (!TOMTOM_KEY) {
      setMapError(true);
      setIsLoading(false);
      return;
    }

    try {
      const map = tt.map({
        key: TOMTOM_KEY,
        container: mapContainer.current,
        center: [-98.5795, 39.8283], // Default US center
        zoom: 3,
        style: 'https://api.tomtom.com/map/1/style/20.0.0-8/basic_night.json',
        dragPan: true,
        interactive: true
      });

      map.addControl(new tt.NavigationControl(), 'top-right');
      
      map.on('load', () => {
        setIsLoading(false);
        mapInstance.current = map;
        updateMarkers();
      });

    } catch (error) {
      console.error("Map init failed", error);
      setMapError(true);
      setIsLoading(false);
    }

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  // Update markers when roads change
  useEffect(() => {
    if (mapInstance.current && !isLoading) {
      updateMarkers();
    }
  }, [roads, isLoading]);

  const updateMarkers = () => {
    const map = mapInstance.current;
    if (!map) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    if (!roads || roads.length === 0) return;

    // Filter roads with coordinates
    const validRoads = roads.filter(r => r.latitude && r.longitude);

    if (validRoads.length > 0) {
      // Create bounds to fit all markers
      const bounds = new tt.LngLatBounds();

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
          .addTo(map);
        
        markersRef.current.push(marker);
        bounds.extend([road.longitude, road.latitude]);
      });

      // Fit bounds if there are markers
      if (validRoads.length === 1) {
          map.flyTo({ center: [validRoads[0].longitude, validRoads[0].latitude], zoom: 12 });
      } else {
          map.fitBounds(bounds, { padding: 50 });
      }
    }
  };

  return (
    <div className="relative w-full h-[400px] md:h-[500px] bg-white/5 rounded-2xl overflow-hidden border border-glass-border mb-8 shadow-xl">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-10">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      )}
      
      {mapError ? (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60">
           <div className="text-center p-4">
             <p className="text-red-400 font-medium mb-1">Map configuration missing</p>
             <p className="text-text-muted text-sm">Please configure the API Key to view the map.</p>
           </div>
        </div>
      ) : (
        <div ref={mapContainer} className="w-full h-full" />
      )}
    </div>
  );
}