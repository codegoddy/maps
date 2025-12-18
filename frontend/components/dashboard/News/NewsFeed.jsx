"use client";

import { useState, useEffect } from 'react';
import NewsCard from './NewsCard';
import { apiRequest } from '../../../lib/api';

export default function NewsFeed() {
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
      setError('Failed to load updates. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="animate-pulse bg-white/5 h-40 rounded-2xl border border-glass-border"></div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 bg-red-500/10 rounded-2xl border border-red-500/30">
        <p className="text-red-400">{error}</p>
        <button 
          onClick={fetchNews}
          className="mt-4 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors text-sm font-medium"
        >
          Retry
        </button>
      </div>
    );
  }

  if (news.length === 0) {
    return (
      <div className="text-center py-12 bg-white/5 rounded-2xl border border-glass-border">
        <div className="text-4xl mb-3">📭</div>
        <h3 className="text-xl font-semibold text-text-main mb-1">No Updates Yet</h3>
        <p className="text-text-muted">Check back later for road and maintenance notifications.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 max-w-4xl mx-auto">
      {news.map((item) => (
        <NewsCard key={item.id} item={item} />
      ))}
    </div>
  );
}
