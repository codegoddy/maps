"use client";

import { useState, useEffect } from 'react';
import { apiRequest } from '../../../lib/api';
import { roadNews } from '../../../data/mockData';

export default function UserNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const data = await apiRequest('/api/news?limit=20');
      setNews(data);
    } catch (err) {
      console.error('Failed to fetch news:', err);
      // Fallback to mock data if API fails
      setNews(roadNews);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Critical': return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'Warning': return 'bg-orange-500/20 text-orange-400 border-orange-500/50';
      case 'In Progress': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'Scheduled': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'Completed': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50';
      default: return 'bg-white/20 text-white border-white/50';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Bad Road': return '🚧';
      case 'Construction': return '🏗️';
      case 'Maintenance': return '🔧';
      case 'Accident': return '🚨';
      default: return '📢';
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="animate-pulse bg-white/5 h-32 rounded-2xl border border-glass-border"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filter Banner */}
      <div className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-xl p-4">
        <p className="text-text-muted text-sm">
          Showing <span className="text-white font-semibold">{news.length}</span> latest updates
        </p>
      </div>

      {/* News List */}
      <div className="space-y-4">
        {news.length === 0 ? (
          <div className="text-center py-12 bg-white/5 rounded-2xl border border-glass-border">
            <div className="text-4xl mb-3">📭</div>
            <h3 className="text-xl font-semibold text-white mb-1">No News Yet</h3>
            <p className="text-text-muted">Check back later for road updates.</p>
          </div>
        ) : (
          news.map((item) => (
            <div 
              key={item.id}
              className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-5 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">{getTypeIcon(item.type)}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border whitespace-nowrap ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-text-muted text-sm mb-3">{item.description}</p>
                  <div className="flex items-center gap-4 text-xs text-text-muted">
                    <span className="flex items-center gap-1">
                      📍 {item.location}
                    </span>
                    <span className="flex items-center gap-1">
                      📅 {item.date}
                    </span>
                    <span className="px-2 py-0.5 bg-white/10 rounded-full">
                      {item.type}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Read-Only Notice */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 flex items-center gap-3">
        <span className="text-blue-400">ℹ️</span>
        <p className="text-blue-300 text-sm">
          News updates are managed by road authorities. Want to report something? Use the "Report Incident" feature.
        </p>
      </div>
    </div>
  );
}
