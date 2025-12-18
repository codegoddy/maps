"use client";

import { useState } from 'react';
import { AlertTriangle, MapPin, FileText, Send, Check, LogIn } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

const incidentTypes = [
  { id: 'accident', label: 'Accident', icon: '🚨', color: 'red' },
  { id: 'bad_road', label: 'Bad Road', icon: '🚧', color: 'orange' },
  { id: 'traffic', label: 'Traffic Jam', icon: '🚗', color: 'yellow' },
  { id: 'hazard', label: 'Hazard', icon: '⚠️', color: 'purple' },
];

const severityLevels = [
  { id: 'low', label: 'Low', description: 'Minor issue, not urgent' },
  { id: 'medium', label: 'Medium', description: 'Needs attention soon' },
  { id: 'high', label: 'High', description: 'Urgent, affects safety' },
];

export default function IncidentReportForm({ onLoginClick }) {
  const { user, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    type: '',
    title: '',
    location: '',
    description: '',
    severity: 'medium',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTypeSelect = (typeId) => {
    setFormData(prev => ({ ...prev, type: typeId }));
  };

  const getUserName = () => {
    if (isAuthenticated && user) {
      return user.name || user.email || 'User';
    }
    return 'Guest User';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Prepare report data for API
      const reportData = {
        title: formData.title,
        type: formData.type,
        location: formData.location,
        description: formData.description,
        severity: formData.severity.charAt(0).toUpperCase() + formData.severity.slice(1), // Capitalize
      };

      // Get auth token if logged in
      const token = typeof window !== 'undefined' ? localStorage.getItem('supabase_token') : null;
      
      const headers = {
        'Content-Type': 'application/json',
      };
      
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/reports`, {
        method: 'POST',
        headers,
        body: JSON.stringify(reportData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit report');
      }

      const result = await response.json();
      console.log('Report submitted:', result);

      setIsSubmitting(false);
      setSubmitted(true);

      // Reset form after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          type: '',
          title: '',
          location: '',
          description: '',
          severity: 'medium',
        });
      }, 3000);
    } catch (error) {
      console.error('Error submitting report:', error);
      setIsSubmitting(false);
      alert('Failed to submit report. Please try again.');
    }
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-emerald-500/20 border border-emerald-500/50 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Report Submitted!</h2>
          <p className="text-emerald-300">
            Thank you{isAuthenticated ? `, ${user?.name || 'User'}` : ''}! Your report has been submitted and will be reviewed by our team.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Guest User Prompt */}
      {!isAuthenticated && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LogIn className="w-5 h-5 text-yellow-400" />
            <p className="text-yellow-300 text-sm">
              <strong>Tip:</strong> Sign in to have your name attached to reports
            </p>
          </div>
        </div>
      )}

      {/* Logged in User Info */}
      {isAuthenticated && user && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">{(user.name || user.email || 'U')[0].toUpperCase()}</span>
          </div>
          <div>
            <p className="text-white font-medium">Reporting as: {user.name || user.email}</p>
            <p className="text-emerald-400 text-xs">Your report will be saved to your account</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Incident Type Selection */}
        <div className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-yellow-400" />
            What type of incident?
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {incidentTypes.map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => handleTypeSelect(type.id)}
                className={`p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center gap-2 ${
                  formData.type === type.id
                    ? `bg-${type.color}-500/20 border-${type.color}-500 text-white`
                    : 'bg-white/5 border-transparent text-text-muted hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="text-2xl">{type.icon}</span>
                <span className="font-medium text-sm">{type.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Title & Location */}
        <div className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-muted mb-2">
              <FileText className="w-4 h-4 inline mr-2" />
              Brief Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Large pothole blocking lane"
              required
              className="w-full px-4 py-3 bg-white/10 border border-glass-border rounded-xl text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-muted mb-2">
              <MapPin className="w-4 h-4 inline mr-2" />
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Highway 42 near Mile Marker 15"
              required
              className="w-full px-4 py-3 bg-white/10 border border-glass-border rounded-xl text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-muted mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Provide more details about the incident..."
              rows={4}
              required
              className="w-full px-4 py-3 bg-white/10 border border-glass-border rounded-xl text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all resize-none"
            />
          </div>
        </div>

        {/* Severity */}
        <div className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Severity Level</h3>
          <div className="grid grid-cols-3 gap-3">
            {severityLevels.map((level) => (
              <button
                key={level.id}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, severity: level.id }))}
                className={`p-4 rounded-xl border-2 transition-all duration-300 text-center ${
                  formData.severity === level.id
                    ? level.id === 'high' 
                      ? 'bg-red-500/20 border-red-500 text-red-400'
                      : level.id === 'medium'
                      ? 'bg-yellow-500/20 border-yellow-500 text-yellow-400'
                      : 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                    : 'bg-white/5 border-transparent text-text-muted hover:bg-white/10'
                }`}
              >
                <span className="font-semibold block">{level.label}</span>
                <span className="text-xs opacity-70">{level.description}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || !formData.type || !formData.title || !formData.location}
          className="w-full py-4 bg-gradient-to-r from-emerald-500 to-blue-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:from-emerald-600 hover:to-blue-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Submitting...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Submit Report
            </>
          )}
        </button>
      </form>
    </div>
  );
}
