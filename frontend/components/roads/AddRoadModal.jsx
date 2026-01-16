"use client";

import { useState, useEffect, useRef } from "react";
import { X, Loader2, MapPin, FileText, Calendar, AlertCircle, TriangleAlert, Construction, Wrench, Search } from "lucide-react";

const ROAD_TYPES = [
  { value: "Bad Road", label: "Bad Road", icon: TriangleAlert, color: "text-red-400", bg: "bg-red-400/10" },
  { value: "Construction", label: "Construction", icon: Construction, color: "text-amber-400", bg: "bg-amber-400/10" },
  { value: "Maintenance", label: "Maintenance", icon: Wrench, color: "text-blue-400", bg: "bg-blue-400/10" },
];

const STATUS_OPTIONS = {
  "Bad Road": [
    { value: "Critical", label: "Critical" },
    { value: "Warning", label: "Warning" },
    { value: "Active", label: "Active" },
  ],
  "Construction": [
    { value: "In Progress", label: "In Progress" },
    { value: "Scheduled", label: "Scheduled" },
    { value: "Completed", label: "Completed" },
  ],
  "Maintenance": [
    { value: "Scheduled", label: "Scheduled" },
    { value: "In Progress", label: "In Progress" },
    { value: "Completed", label: "Completed" },
  ],
};

export default function AddRoadModal({ isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    latitude: null,
    longitude: null,
    description: "",
    type: "Bad Road",
    status: "Critical",
    date: new Date().toISOString().split("T")[0],
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  
  // Location Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchTimeoutRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setSearchQuery(formData.location);
    }
  }, [isOpen, formData.location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      
      // Reset status when type changes
      if (name === "type") {
        updated.status = STATUS_OPTIONS[value][0].value;
      }
      
      return updated;
    });
    
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (apiError) setApiError("");
  };

  const handleTypeSelect = (typeValue) => {
    setFormData((prev) => ({
      ...prev,
      type: typeValue,
      status: STATUS_OPTIONS[typeValue][0].value
    }));
  };

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    setFormData(prev => ({ ...prev, location: query })); // Update raw location string
    
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    
    if (query.length > 2) {
      setIsSearching(true);
      searchTimeoutRef.current = setTimeout(async () => {
        try {
          const TOMTOM_KEY = process.env.NEXT_PUBLIC_TOMTOM_KEY;
          if (!TOMTOM_KEY) {
            console.warn("TomTom API key missing");
            setIsSearching(false);
            return;
          }
          
          const response = await fetch(
            `https://api.tomtom.com/search/2/search/${encodeURIComponent(query)}.json?key=${TOMTOM_KEY}&limit=5`
          );
          const data = await response.json();
          setSuggestions(data.results || []);
          setShowSuggestions(true);
        } catch (err) {
          console.error("Location search failed", err);
        } finally {
          setIsSearching(false);
        }
      }, 500);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
      setIsSearching(false);
    }
  };

  const selectLocation = (result) => {
    const address = result.address.freeformAddress;
    setSearchQuery(address);
    setFormData(prev => ({
      ...prev,
      location: address,
      latitude: result.position.lat,
      longitude: result.position.lon
    }));
    setShowSuggestions(false);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }
    
    if (!formData.location.trim()) {
      newErrors.location = "Location is required";
    }
    
    if (!formData.date) {
      newErrors.date = "Date is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setApiError("");

    try {
      // Import dynamically to avoid SSR issues
      const { createRoad } = await import("../../lib/roads");
      const newRoad = await createRoad(formData);
      
      // Reset form
      setFormData({
        title: "",
        location: "",
        latitude: null,
        longitude: null,
        description: "",
        type: "Bad Road",
        status: "Critical",
        date: new Date().toISOString().split("T")[0],
      });
      setSearchQuery("");
      
      onSuccess?.(newRoad);
      onClose();
    } catch (err) {
      console.error(err);
      let message = "Failed to create road. Please try again.";
      if (err.message && typeof err.message === 'string') {
        message = err.message;
      } else if (err.data && err.data.detail) {
        message = JSON.stringify(err.data.detail);
      }
      setApiError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  const currentStatusOptions = STATUS_OPTIONS[formData.type] || STATUS_OPTIONS["Bad Road"];

  return (
    <div 
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="w-full max-w-lg bg-bg-card border border-glass-border rounded-3xl p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-text-main">Add New Road</h2>
          <button
            onClick={onClose}
            className="p-2 text-text-muted hover:text-text-main hover:bg-white/10 rounded-xl transition-all duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* API Error */}
        {apiError && (
          <div className="mb-6 p-4 bg-danger/10 border border-danger/30 rounded-xl text-danger text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {apiError}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Title */}
          <div className="flex flex-col gap-2">
            <label htmlFor="title" className="text-text-main text-sm font-medium flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50 ${errors.title ? "border-danger bg-danger/5" : ""}`}
              placeholder="e.g., Major Pothole on Highway 42"
            />
            {errors.title && <span className="text-danger text-xs">{errors.title}</span>}
          </div>

          {/* Location with Autocomplete */}
          <div className="flex flex-col gap-2 relative">
            <label htmlFor="location" className="text-text-main text-sm font-medium flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Location
            </label>
            <div className="relative">
              <input
                type="text"
                id="location"
                name="location"
                value={searchQuery}
                onChange={handleSearchChange}
                disabled={isLoading}
                onFocus={() => searchQuery.length > 2 && setShowSuggestions(true)}
                className={`w-full pl-4 pr-10 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50 ${errors.location ? "border-danger bg-danger/5" : ""}`}
                placeholder="Search for a location..."
                autoComplete="off"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted">
                 {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              </div>
            </div>
            
            {/* Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-bg-card border border-glass-border rounded-xl shadow-xl z-50 max-h-48 overflow-y-auto">
                {suggestions.map((result, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => selectLocation(result)}
                    className="w-full text-left px-4 py-2 hover:bg-white/10 text-sm text-text-main border-b border-white/5 last:border-0 transition-colors"
                  >
                    <div className="font-medium">{result.address.freeformAddress}</div>
                    <div className="text-xs text-text-muted">{result.address.countryCode}</div>
                  </button>
                ))}
              </div>
            )}
            
            {errors.location && <span className="text-danger text-xs">{errors.location}</span>}
          </div>

          {/* Type Selector with Icons */}
          <div className="flex flex-col gap-2">
            <label className="text-text-main text-sm font-medium">Type</label>
            <div className="grid grid-cols-3 gap-2">
              {ROAD_TYPES.map((type) => {
                const Icon = type.icon;
                const isSelected = formData.type === type.value;
                return (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => handleTypeSelect(type.value)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-200 ${
                      isSelected
                        ? `border-${type.color.split('-')[1]}-500 bg-white/10` 
                        : "border-transparent bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <div className={`p-2 rounded-lg mb-2 ${type.bg} ${type.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-xs font-medium ${isSelected ? "text-text-main" : "text-text-muted"}`}>
                      {type.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Status */}
          <div className="flex flex-col gap-2">
            <label htmlFor="status" className="text-text-main text-sm font-medium">
              Status
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50 cursor-pointer"
            >
              {currentStatusOptions.map((status) => (
                <option key={status.value} value={status.value} className="bg-bg-dark">
                  {status.label}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div className="flex flex-col gap-2">
            <label htmlFor="date" className="text-text-main text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              Date
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50 ${errors.date ? "border-danger bg-danger/5" : ""}`}
            />
            {errors.date && <span className="text-danger text-xs">{errors.date}</span>}
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <label htmlFor="description" className="text-text-main text-sm font-medium">
              Description <span className="text-text-muted font-normal">(optional)</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              disabled={isLoading}
              rows={3}
              className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50 resize-none"
              placeholder="Provide additional details about the road condition..."
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 py-3 border border-glass-border rounded-xl text-text-muted text-sm font-medium transition-all duration-200 hover:bg-white/5 hover:text-text-main disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 py-3 bg-primary text-white rounded-xl text-sm font-semibold transition-all duration-200 hover:bg-primary-dark disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Add Road"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}