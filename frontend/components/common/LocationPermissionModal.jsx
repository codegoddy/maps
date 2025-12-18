"use client";

import { MapPin, Navigation, X, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function LocationPermissionModal({ onAllow, onDeny, onClose, isReturningUser = false }) {
  const [isRequesting, setIsRequesting] = useState(false);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const handleAllow = async () => {
    setIsRequesting(true);
    setError(null);

    try {
      // Request browser location permission with retry logic
      const position = await new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
          reject(new Error('Geolocation is not supported by your browser'));
          return;
        }
        
        navigator.geolocation.getCurrentPosition(
          (position) => resolve(position),
          (error) => {
            let errorMessage = 'Unable to retrieve your location';
            let canRetry = false;
            
            switch(error.code) {
              case error.PERMISSION_DENIED:
                errorMessage = 'Location access denied. Please enable location permissions in your browser settings.';
                break;
              case error.POSITION_UNAVAILABLE:
                errorMessage = 'Location information is unavailable. Please check your device settings.';
                canRetry = true;
                break;
              case error.TIMEOUT:
                errorMessage = 'Location request timed out. Click "Retry" to try again with lower accuracy.';
                canRetry = true;
                break;
              default:
                errorMessage = 'Unable to retrieve your location. Please try again.';
                canRetry = true;
            }
            
            const err = new Error(errorMessage);
            err.canRetry = canRetry;
            reject(err);
          },
          {
            enableHighAccuracy: retryCount === 0, // Use high accuracy on first try
            timeout: retryCount === 0 ? 10000 : 15000, // Increase timeout on retry
            maximumAge: retryCount === 0 ? 0 : 60000 // Allow cached location on retry
          }
        );
      });

      // Successfully got location
      onAllow({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy
      });
    } catch (err) {
      console.error('Location permission error:', err);
      setError(err.message);
      setIsRequesting(false);
    }
  };

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
    handleAllow();
  };

  const handleDeny = () => {
    onDeny();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="relative bg-gradient-to-br from-orange-500/20 to-orange-600/10 p-6 border-b border-white/10">
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-white/70" />
            </button>
          )}
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-500/20 rounded-xl">
              <Navigation className="w-8 h-8 text-orange-500" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Location Access</h2>
              <p className="text-white/60 text-sm mt-0.5">Enable precise mapping</p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="text-white/80 text-sm leading-relaxed mb-4">
            This application would like to access your location to:
          </p>
          
          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-3 text-white/70 text-sm">
              <MapPin className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
              <span>Show your precise location on the interactive map</span>
            </li>
            <li className="flex items-start gap-3 text-white/70 text-sm">
              <Navigation className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
              <span>Provide accurate road network information for your area</span>
            </li>
            <li className="flex items-start gap-3 text-white/70 text-sm">
              <MapPin className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
              <span>Help you report incidents at your current location</span>
            </li>
          </ul>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 mb-4">
            <p className="text-blue-300 text-xs leading-relaxed">
              <strong>Privacy:</strong> Your location is only used within this session and is not stored or shared with third parties.
            </p>
          </div>

          {isReturningUser && (
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 mb-6">
              <p className="text-green-300 text-xs leading-relaxed">
                ✓ You've previously granted location access. Your preference is remembered.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleDeny}
              disabled={isRequesting}
              className="flex-1 px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {error ? 'Use IP Location' : 'Not Now'}
            </button>
            <button
              onClick={error ? handleRetry : handleAllow}
              disabled={isRequesting}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-xl text-white font-medium transition-all shadow-lg shadow-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isRequesting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Requesting...</span>
                </>
              ) : error ? (
                <>
                  <Navigation className="w-4 h-4" />
                  <span>Retry</span>
                </>
              ) : (
                <>
                  <Navigation className="w-4 h-4" />
                  <span>Allow Access</span>
                </>
              )}
            </button>
          </div>

          {error && (
            <p className="text-white/50 text-xs mt-3 text-center">
              {error.includes('denied') 
                ? 'You can enable location access in your browser settings' 
                : 'If retry fails, we\'ll use approximate location based on your IP address'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
