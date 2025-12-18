"use client";

import { useState } from "react";
import { apiRequest } from "../../../lib/api";

const QUICK_REPORT_TYPES = [
  { type: "Accident", icon: "🚗", color: "bg-red-500/20 border-red-500/50 text-red-400 hover:bg-red-500/30" },
  { type: "Traffic Jam", icon: "🚦", color: "bg-orange-500/20 border-orange-500/50 text-orange-400 hover:bg-orange-500/30" },
  { type: "Hazard", icon: "⚠️", color: "bg-amber-500/20 border-amber-500/50 text-amber-400 hover:bg-amber-500/30" },
  { type: "Road Closure", icon: "🚧", color: "bg-purple-500/20 border-purple-500/50 text-purple-400 hover:bg-purple-500/30" }
];

export default function QuickReportPanel({ onSuccess }) {
  const [selectedType, setSelectedType] = useState(null);
  const [location, setLocation] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleTypeSelect = (type) => {
    setSelectedType(selectedType === type ? null : type);
    setMessage({ type: "", text: "" });
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setMessage({ type: "error", text: "Geolocation not supported" });
      return;
    }

    setIsGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
        setIsGettingLocation(false);
      },
      () => {
        setMessage({ type: "error", text: "Could not get location" });
        setIsGettingLocation(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleSubmit = async () => {
    if (!selectedType) {
      setMessage({ type: "error", text: "Select an incident type" });
      return;
    }
    if (!location.trim()) {
      setMessage({ type: "error", text: "Location is required" });
      return;
    }

    setIsSubmitting(true);
    setMessage({ type: "", text: "" });

    try {
      await apiRequest("/api/reports/realtime", {
        method: "POST",
        body: JSON.stringify({
          type: selectedType,
          location: location,
          user_name: null // Anonymous quick report
        })
      });

      // Reset
      setSelectedType(null);
      setLocation("");
      setMessage({ type: "success", text: "Report submitted!" });
      
      if (onSuccess) onSuccess();
      
      // Clear success message after 3 seconds
      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Failed to submit" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-glass-border rounded-2xl p-5 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-main">Quick Report</h3>
          <p className="text-sm text-text-muted">Report an urgent incident instantly</p>
        </div>
        {message.text && (
          <span className={`text-sm px-3 py-1 rounded-full ${
            message.type === "error" 
              ? "bg-red-500/20 text-red-400" 
              : "bg-green-500/20 text-green-400"
          }`}>
            {message.text}
          </span>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
        {/* Quick Type Buttons */}
        <div className="flex gap-2 flex-wrap flex-1">
          {QUICK_REPORT_TYPES.map(({ type, icon, color }) => (
            <button
              key={type}
              onClick={() => handleTypeSelect(type)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all font-medium text-sm ${
                selectedType === type
                  ? color.replace("/20", "/40").replace("hover:", "")
                  : color
              } ${selectedType === type ? "ring-2 ring-offset-2 ring-offset-bg-dark ring-current" : ""}`}
            >
              <span className="text-lg">{icon}</span>
              <span>{type}</span>
            </button>
          ))}
        </div>

        {/* Location + Submit */}
        <div className="flex gap-2 flex-1 lg:max-w-sm">
          <div className="flex-1 flex gap-2">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter location..."
              className="flex-1 bg-white/5 border border-glass-border rounded-xl px-4 py-2.5 text-text-main placeholder:text-text-muted/50 focus:outline-none focus:border-primary transition-colors text-sm"
            />
            <button
              onClick={handleGetLocation}
              disabled={isGettingLocation}
              className="bg-white/5 border border-glass-border hover:border-primary/50 text-text-muted hover:text-primary px-3 rounded-xl transition-all disabled:opacity-50"
              title="Use GPS"
            >
              {isGettingLocation ? (
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              )}
            </button>
          </div>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || !selectedType}
            className="bg-gradient-to-r from-primary to-secondary text-white font-semibold px-6 py-2.5 rounded-xl hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm"
          >
            {isSubmitting ? (
              <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
              </svg>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                <span>Submit</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
