"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/dashboard/Sidebar/Sidebar';
import Header from '../../components/dashboard/Header/Header';
import { apiRequest } from '../../lib/api';

export default function AnalyticsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('analytics');

  const [analyticsDataState, setAnalyticsDataState] = useState([]);
  const [monthlyTrend, setMonthlyTrend] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch analytics data
  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await apiRequest('/api/analytics');
        setAnalyticsDataState(data.metrics || []);
        setMonthlyTrend(data.monthly_trend || []);
        setError(null);
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
        setError('Failed to load analytics data');
        // Fallback or empty state could be handled here
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const handleLogout = () => {
    router.push('/login');
  };

  const handleNavigation = (section) => {
    setActiveSection(section);
    if (section === 'overview') {
      router.push('/dashboard');
    } else {
      router.push(`/${section}`);
    }
  };

  return (
    <div className="min-h-screen bg-bg-dark flex">
      {/* Sidebar */}
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={handleNavigation}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div className="flex-1 ml-[60px] md:ml-[260px] transition-all duration-300 overflow-x-hidden">
        {/* Animated Background */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
        </div>

        {/* Header */}
        <Header 
          title="Analytics & Insights"
          subtitle="Monitor performance metrics."
          showNewReport={false}
          user={user}
        />

        {/* Page Content */}
        <div className="relative z-10 w-full max-w-full overflow-x-hidden p-4 md:p-6">
          
          {error && (
            <div className="mb-6 bg-red-500/10 border border-red-500/30 rounded-2xl p-4 text-red-400">
              {error}
            </div>
          )}

          {/* Analytics Data */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-text-main mb-4">Key Metrics</h3>
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {analyticsDataState.map((metric, index) => (
                  <div 
                    key={index}
                    className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md hover:border-primary/30 transition-all duration-300"
                  >
                    <div className="text-text-muted text-sm font-medium mb-2">{metric.label}</div>
                    <div className={`text-3xl font-bold mb-2 ${metric.color}`}>{metric.value}</div>
                    <div className="text-emerald-400 text-sm font-semibold">{metric.change}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Monthly Trend */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-text-main mb-4">Monthly Incident Trend</h3>
            <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
              {loading ? (
                 <div className="h-64 flex items-center justify-center text-text-muted">Loading chart...</div>
              ) : (
                <div className="flex items-end justify-between gap-2 h-64">
                  {monthlyTrend.length > 0 ? monthlyTrend.map((value, index) => {
                    const maxVal = Math.max(...monthlyTrend, 1); // Avoid division by zero
                    const heightPct = (value / maxVal) * 100;
                    return (
                      <div key={index} className="flex-1 flex flex-col items-center gap-2 group">
                        <div className="relative w-full h-full flex items-end">
                           <div 
                            className="w-full bg-gradient-to-t from-primary/50 to-primary rounded-t-sm transition-all duration-300 group-hover:opacity-100 opacity-80"
                            style={{ height: `${heightPct}%` }}
                          ></div>
                        </div>
                        <span className="text-text-muted text-xs">
                          {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index]}
                        </span>
                      </div>
                    );
                  }) : (
                     <div className="w-full h-full flex items-center justify-center text-text-muted">No trend data available</div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
