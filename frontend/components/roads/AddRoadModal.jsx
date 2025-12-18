"use client";

import { useState } from "react";
import { X, Loader2, MapPin, FileText, Calendar, AlertCircle } from "lucide-react";

const ROAD_TYPES = [
  { value: "Bad Road", label: "Bad Road" },
  { value: "Construction", label: "Construction" },
  { value: "Maintenance", label: "Maintenance" },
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
    description: "",
    type: "Bad Road",
    status: "Critical",
    date: new Date().toISOString().split("T")[0],
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");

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
        description: "",
        type: "Bad Road",
        status: "Critical",
        date: new Date().toISOString().split("T")[0],
      });
      
      onSuccess?.(newRoad);
      onClose();
    } catch (err) {
      console.error(err);
      let message = "Failed to create road. Please try again.";
      if (err.message && typeof err.message === 'string') {
        message = err.message;
      } else if (err.data && err.data.detail) {
        message = JSON.stringify(err.data.detail);
      } else if (typeof err === 'object') { 
        message = JSON.stringify(err);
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
      <div className="w-full max-w-lg bg-bg-card border border-glass-border rounded-3xl p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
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

          {/* Location */}
          <div className="flex flex-col gap-2">
            <label htmlFor="location" className="text-text-main text-sm font-medium flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Location
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50 ${errors.location ? "border-danger bg-danger/5" : ""}`}
              placeholder="e.g., Highway 42, Mile marker 12"
            />
            {errors.location && <span className="text-danger text-xs">{errors.location}</span>}
          </div>

          {/* Type and Status Row */}
          <div className="grid grid-cols-2 gap-4">
            {/* Type */}
            <div className="flex flex-col gap-2">
              <label htmlFor="type" className="text-text-main text-sm font-medium">
                Type
              </label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50 cursor-pointer"
              >
                {ROAD_TYPES.map((type) => (
                  <option key={type.value} value={type.value} className="bg-bg-dark">
                    {type.label}
                  </option>
                ))}
              </select>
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
