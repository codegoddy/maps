"use client";

import { useState, useEffect } from 'react';
import { apiRequest } from '../../../lib/api';
import { Loader2, RefreshCw } from 'lucide-react';

export default function UserDashboard() {
  const [alerts, setAlerts] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch alerts and summary in parallel
      const [alertsData, summaryData] = await Promise.all([
        apiRequest('/api/alerts', { method: 'GET' }).catch(() => null),
        apiRequest('/api/dashboard/stats', { method: 'GET' }).catch(() => null)
      ]);
      
      // Convert alerts to simple message strings for display
      if (alertsData && alertsData.length > 0) {
        setAlerts(alertsData.map(alert => alert.message));
      } else {
        setAlerts([]);
      }
      
      // Set summary data
      setSummary(summaryData || []);
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
      setError('Failed to load data.');
      setAlerts([]);
      setSummary([]);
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

      {/* System Summary Section - Real Data */}
      {summary && summary.length > 0 && (
        <div className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">System Summary</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {summary.map((stat, index) => (
              <div 
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-xl p-4 hover:bg-white/10 transition-all duration-300"
              >
                <p className="text-text-muted text-xs uppercase tracking-wider mb-2">{stat.title}</p>
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className={`text-xs ${
                  stat.changeType === 'positive' ? 'text-emerald-400' :
                  stat.changeType === 'negative' ? 'text-red-400' :
                  'text-text-muted'
                }`}>
                  {stat.change}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Live Alerts Section - Real Data */}
      {alerts && alerts.length > 0 && (
        <div className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Alerts</h3>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div 
                key={index}
                className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-3 flex items-start gap-3"
              >
                <span className="text-orange-400 text-xl">⚠️</span>
                <p className="text-orange-300 text-sm flex-1">{alert}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
