"use client";

import { useState, useEffect } from 'react';
import { Filter, Clock, MapPin, User, CheckCircle } from 'lucide-react';

const typeFilters = ['All', 'Accident', 'Bad Road', 'Traffic Jam', 'Hazard'];
const statusFilters = ['All', 'Pending Review', 'Confirmed', 'Under Investigation', 'Scheduled for Repair', 'Resolved', 'Rejected'];

export default function CommunityReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/reports`);
        if (response.ok) {
          const data = await response.json();
          setReports(data);
        } else {
          console.error('Failed to fetch reports');
          setReports([]);
        }
      } catch (error) {
        console.error('Error fetching reports:', error);
        setReports([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchReports();
  }, []);

  const filteredReports = reports.filter(report => {
    const typeMatch = typeFilter === 'All' || report.type === typeFilter || 
      (typeFilter === 'Accident' && report.type === 'accident') ||
      (typeFilter === 'Bad Road' && report.type === 'bad_road') ||
      (typeFilter === 'Traffic Jam' && report.type === 'traffic') ||
      (typeFilter === 'Hazard' && report.type === 'hazard');
    const statusMatch = statusFilter === 'All' || report.status === statusFilter;
    return typeMatch && statusMatch;
  });

  const getTypeIcon = (type) => {
    switch (type) {
      case 'accident':
      case 'Accident': return '🚨';
      case 'bad_road':
      case 'Bad Road': return '🚧';
      case 'traffic':
      case 'Traffic Jam': return '🚗';
      case 'hazard':
      case 'Hazard':
      case 'Safety Hazard': return '⚠️';
      case 'Maintenance': return '🔧';
      default: return '📢';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'accident': return 'Accident';
      case 'bad_road': return 'Bad Road';
      case 'traffic': return 'Traffic Jam';
      case 'hazard': return 'Hazard';
      default: return type;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending Review': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'Confirmed': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50';
      case 'Under Investigation': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'Scheduled for Repair': return 'bg-purple-500/20 text-purple-400 border-purple-500/50';
      case 'Resolved': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50';
      case 'Rejected': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-white/20 text-white border-white/50';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
      case 'High': return 'text-red-400';
      case 'medium':
      case 'Medium': return 'text-yellow-400';
      case 'low':
      case 'Low': return 'text-emerald-400';
      default: return 'text-text-muted';
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Recently';
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins} mins ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-text-muted">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filters:</span>
          </div>
          
          {/* Type Filter */}
          <div className="flex flex-wrap gap-2">
            {typeFilters.map((type) => (
              <button
                key={type}
                onClick={() => setTypeFilter(type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  typeFilter === type
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500'
                    : 'bg-white/5 text-text-muted hover:bg-white/10 border border-transparent'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="hidden md:block w-px h-6 bg-glass-border"></div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 bg-white/10 border border-glass-border rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          >
            {statusFilters.map((status) => (
              <option key={status} value={status} className="bg-gray-900">
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/5 border border-glass-border rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-white">{reports.length}</p>
          <p className="text-text-muted text-sm">Total Reports</p>
        </div>
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-yellow-400">
            {reports.filter(r => r.status === 'Pending Review').length}
          </p>
          <p className="text-text-muted text-sm">Pending</p>
        </div>
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-blue-400">
            {reports.filter(r => r.status === 'Under Investigation').length}
          </p>
          <p className="text-text-muted text-sm">Investigating</p>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-emerald-400">
            {reports.filter(r => r.status === 'Resolved').length}
          </p>
          <p className="text-text-muted text-sm">Resolved</p>
        </div>
      </div>

        {/* Reports List */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-12 bg-white/5 rounded-2xl border border-glass-border">
            <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin mx-auto mb-3"></div>
            <p className="text-text-muted">Loading reports...</p>
          </div>
        ) : filteredReports.length === 0 ? (
          <div className="text-center py-12 bg-white/5 rounded-2xl border border-glass-border">
            <div className="text-4xl mb-3">📋</div>
            <h3 className="text-xl font-semibold text-white mb-1">No Reports Found</h3>
            <p className="text-text-muted">Try adjusting your filters or be the first to report an incident!</p>
          </div>
        ) : (
          filteredReports.map((report) => (
            <div 
              key={report.id}
              className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-5 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">{getTypeIcon(report.type)}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{report.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-text-muted">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {report.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {report.submittedBy}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatDate(report.submittedAt)}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(report.status)}`}>
                        {report.status}
                      </span>
                      {report.admin_confirmed ? (
                        <span className="flex items-center gap-1 text-xs text-emerald-400">
                          <CheckCircle className="w-3 h-3" />
                          Confirmed
                        </span>
                      ) : (
                        <span className="text-xs text-yellow-400">
                          Pending Confirmation
                        </span>
                      )}
                      <span className={`text-xs font-medium ${getSeverityColor(report.severity)}`}>
                        {(report.severity || 'Medium').charAt(0).toUpperCase() + (report.severity || 'medium').slice(1)} Priority
                      </span>
                    </div>
                  </div>
                  <p className="text-text-muted text-sm">{report.description}</p>
                  <div className="mt-3">
                    <span className="px-2 py-0.5 bg-white/10 rounded-full text-xs text-text-muted">
                      {getTypeLabel(report.type)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
