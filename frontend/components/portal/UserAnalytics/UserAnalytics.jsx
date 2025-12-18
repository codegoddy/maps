"use client";

import { useState, useEffect } from 'react';
import { getAnalytics } from '../../../lib/analytics';
import { analyticsData as mockAnalyticsData, systemStats, monthlyData as mockMonthlyData, predictions } from '../../../data/mockData';
import { Loader2 } from 'lucide-react';

export default function UserAnalytics() {
  const [analyticsData, setAnalyticsData] = useState(mockAnalyticsData);
  const [monthlyData, setMonthlyData] = useState(mockMonthlyData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const data = await getAnalytics();
      if (data.metrics) {
        setAnalyticsData(data.metrics);
      }
      if (data.monthly_trend) {
        setMonthlyData(data.monthly_trend);
      }
    } catch (err) {
      console.error('Failed to fetch analytics:', err);
      // Fallback to mock data already set in state
    } finally {
      setLoading(false);
    }
  };

  const maxValue = Math.max(...monthlyData) || 1;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'High': return 'text-red-400 bg-red-500/20 border-red-500/50';
      case 'Medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/50';
      case 'Low': return 'text-emerald-400 bg-emerald-500/20 border-emerald-500/50';
      default: return 'text-text-muted bg-white/10';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {analyticsData.map((stat, index) => (
          <div 
            key={index}
            className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-5"
          >
            <p className="text-text-muted text-sm uppercase tracking-wider mb-2">{stat.label}</p>
            <div className="flex items-end gap-3">
              <span className={`text-3xl font-bold ${stat.color}`}>{stat.value}</span>
              <span className="text-emerald-400 text-sm mb-1">{stat.change}</span>
            </div>
            <div className="w-full bg-white/10 h-2 rounded-full mt-4 overflow-hidden">
              <div 
                className={`h-full opacity-60 ${stat.color.replace('text-', 'bg-')}`} 
                style={{ width: '70%' }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Incidents Chart */}
        <div className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Monthly Incidents</h3>
          <div className="flex items-end justify-between h-48 gap-2">
            {monthlyData.map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-500 hover:from-blue-400 hover:to-blue-300"
                  style={{ height: `${(value / maxValue) * 100}%` }}
                ></div>
                <span className="text-xs text-text-muted">{months[index]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* System Stats */}
        <div className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-6">System Performance</h3>
          <div className="space-y-4">
            {systemStats.map((stat, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-text-muted text-sm">{stat.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-semibold">{stat.value}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      stat.status === 'positive' ? 'bg-emerald-500/20 text-emerald-400' :
                      stat.status === 'negative' ? 'bg-red-500/20 text-red-400' :
                      'bg-white/10 text-text-muted'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ${
                      stat.status === 'positive' ? 'bg-emerald-500' :
                      stat.status === 'negative' ? 'bg-red-500' :
                      'bg-blue-500'
                    }`}
                    style={{ width: `${70 + index * 5}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Predictions Table */}
      <div className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Road Condition Predictions</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-glass-border">
                <th className="text-left py-3 px-4 text-text-muted text-sm font-medium">Region</th>
                <th className="text-left py-3 px-4 text-text-muted text-sm font-medium">Risk Level</th>
                <th className="text-left py-3 px-4 text-text-muted text-sm font-medium">Degradation</th>
                <th className="text-left py-3 px-4 text-text-muted text-sm font-medium">Predicted Issue</th>
              </tr>
            </thead>
            <tbody>
              {predictions.map((pred, index) => (
                <tr key={index} className="border-b border-glass-border/50 hover:bg-white/5">
                  <td className="py-4 px-4 text-white font-medium">{pred.region}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getRiskColor(pred.risk)}`}>
                      {pred.risk}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${
                            parseInt(pred.degradation) > 70 ? 'bg-red-500' :
                            parseInt(pred.degradation) > 40 ? 'bg-yellow-500' :
                            'bg-emerald-500'
                          }`}
                          style={{ width: pred.degradation }}
                        ></div>
                      </div>
                      <span className="text-text-muted text-sm">{pred.degradation}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-text-muted text-sm">{pred.predictedIssue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Read-Only Notice */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 flex items-center gap-3">
        <span className="text-blue-400">ℹ️</span>
        <p className="text-blue-300 text-sm">
          Analytics are generated from road data and community reports. Your reports help improve these predictions!
        </p>
      </div>
    </div>
  );
}
