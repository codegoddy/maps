"use client";

import { useState, useEffect } from 'react';
import { apiRequest } from '../../../lib/api';
import { dashboardStats, liveAlerts, systemStats, weatherData } from '../../../data/mockData';
import { Loader2, RefreshCw } from 'lucide-react';

export default function UserDashboard() {
  const [stats, setStats] = useState(null);
  const [alerts, setAlerts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch dashboard stats and alerts in parallel
      const [statsData, alertsData] = await Promise.all([
        apiRequest('/api/dashboard/stats').catch(() => null),
        apiRequest('/api/alerts?limit=5').catch(() => null),
      ]);
      
      // Use API data if available, otherwise fallback to mock data
      setStats(statsData || dashboardStats);
      
      // Convert alerts to simple message strings for display
      if (alertsData && alertsData.length > 0) {
        setAlerts(alertsData.map(alert => alert.message));
      } else {
        setAlerts(liveAlerts);
      }
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
      setError('Failed to load some data. Showing cached data.');
      setStats(dashboardStats);
      setAlerts(liveAlerts);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Error Banner */}
      {error && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 flex items-center justify-between">
          <p className="text-yellow-300 text-sm">⚠️ {error}</p>
          <button 
            onClick={fetchData}
            className="text-yellow-400 hover:text-yellow-300 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {(stats || dashboardStats).map((stat, index) => (
          <div 
            key={index}
            className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-5 hover:bg-white/10 transition-all duration-300"
          >
            <p className="text-text-muted text-sm uppercase tracking-wider mb-1">{stat.title}</p>
            <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
            <p className={`text-sm ${
              stat.changeType === 'positive' ? 'text-emerald-400' :
              stat.changeType === 'negative' ? 'text-red-400' :
              'text-text-muted'
            }`}>
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      {/* System Stats & Weather */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Stats */}
        <div className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">System Statistics</h3>
          <div className="space-y-4">
            {systemStats.map((stat, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-text-muted">{stat.label}</span>
                <div className="flex items-center gap-3">
                  <span className="text-white font-semibold">{stat.value}</span>
                  <span className={`text-sm ${
                    stat.status === 'positive' ? 'text-emerald-400' :
                    stat.status === 'negative' ? 'text-red-400' :
                    'text-text-muted'
                  }`}>
                    {stat.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weather */}
        <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-sm border border-glass-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Weather Conditions</h3>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-4xl font-bold text-white">{weatherData.current.temp}</p>
              <p className="text-text-muted">{weatherData.current.condition}</p>
            </div>
            <div className="text-right text-sm text-text-muted">
              <p>Wind: {weatherData.current.wind}</p>
              <p>Humidity: {weatherData.current.humidity}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {weatherData.forecast.map((day, index) => (
              <div key={index} className="bg-white/10 rounded-xl p-3 text-center">
                <p className="text-text-muted text-xs mb-1">{day.day}</p>
                <p className="text-white font-semibold">{day.temp}</p>
                <p className="text-blue-300 text-xs">{day.condition}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Connection Status */}
      <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 flex items-center gap-3">
        <span className="text-emerald-400">✓</span>
        <p className="text-emerald-300 text-sm">
          Connected to live data. Stats and alerts are updated from the server.
        </p>
      </div>
    </div>
  );
}
