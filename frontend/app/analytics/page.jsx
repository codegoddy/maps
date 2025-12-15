"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '../../components/dashboard/Sidebar/Sidebar';
import Header from '../../components/dashboard/Header/Header';
import { systemStats, predictions, analyticsData, monthlyData } from '../../data/mockData';

export default function AnalyticsPage() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState('analytics');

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
        <Header />

        {/* Page Content */}
        <div className="relative z-10 w-full max-w-full overflow-x-hidden p-4 md:p-6">
          <h2 className="text-3xl font-bold text-text-main mb-6">Analytics & Insights</h2>
          
          {/* System Stats */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-text-main mb-4">System Performance</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {systemStats.map((stat, index) => (
                <div 
                  key={index}
                  className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-glow-primary"
                >
                  <div className="text-text-muted text-sm font-medium mb-2">{stat.label}</div>
                  <div className="text-3xl font-bold text-text-main mb-2">{stat.value}</div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      stat.status === 'positive' ? 'bg-emerald-500/20 text-emerald-400' :
                      stat.status === 'negative' ? 'bg-red-500/20 text-red-400' :
                      'bg-amber-500/20 text-amber-400'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Analytics Data */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-text-main mb-4">Key Metrics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {analyticsData.map((metric, index) => (
                <div 
                  key={index}
                  className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md"
                >
                  <div className="text-text-muted text-sm font-medium mb-2">{metric.label}</div>
                  <div className={`text-3xl font-bold mb-2 ${metric.color}`}>{metric.value}</div>
                  <div className="text-emerald-400 text-sm font-semibold">{metric.change}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Trend */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-text-main mb-4">Monthly Incident Trend</h3>
            <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
              <div className="flex items-end justify-between gap-2 h-64">
                {monthlyData.map((value, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div 
                      className="w-full bg-gradient-to-t from-primary to-secondary rounded-t-lg transition-all duration-300 hover:opacity-80"
                      style={{ height: `${(value / Math.max(...monthlyData)) * 100}%` }}
                    ></div>
                    <span className="text-text-muted text-xs">
                      {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Predictions */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-text-main mb-4">AI-Powered Predictions</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {predictions.map((prediction, index) => (
                <div 
                  key={index}
                  className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-text-main font-semibold text-lg">{prediction.region}</h4>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      prediction.risk === 'High' ? 'bg-red-500/20 text-red-400' :
                      prediction.risk === 'Medium' ? 'bg-amber-500/20 text-amber-400' :
                      'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      {prediction.risk} Risk
                    </span>
                  </div>
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-text-muted">Degradation Level</span>
                      <span className="text-text-main font-semibold">{prediction.degradation}</span>
                    </div>
                    <div className="w-full bg-bg-dark rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          prediction.risk === 'High' ? 'bg-red-500' :
                          prediction.risk === 'Medium' ? 'bg-amber-500' :
                          'bg-emerald-500'
                        }`}
                        style={{ width: prediction.degradation }}
                      ></div>
                    </div>
                  </div>
                  <p className="text-text-muted text-sm">{prediction.predictedIssue}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
