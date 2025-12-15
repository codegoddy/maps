"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '../../components/dashboard/Sidebar/Sidebar';
import Header from '../../components/dashboard/Header/Header';
import { roadNews, realtimeReports } from '../../data/mockData';

export default function ReportsPage() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState('reports');
  const [activeTab, setActiveTab] = useState('road-reports');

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

  // Calculate stats
  const criticalCount = roadNews.filter(r => r.status === 'Critical').length;
  const inProgressCount = roadNews.filter(r => r.status === 'In Progress').length;
  const completedCount = roadNews.filter(r => r.status === 'Completed').length;
  const realtimeCount = realtimeReports.length;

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
          <h2 className="text-3xl font-bold text-text-main mb-6">Reports</h2>
          
          {/* Summary Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
              <div className="text-text-muted text-sm font-medium mb-2">Critical</div>
              <div className="text-3xl font-bold text-red-400">{criticalCount}</div>
            </div>
            <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
              <div className="text-text-muted text-sm font-medium mb-2">In Progress</div>
              <div className="text-3xl font-bold text-amber-400">{inProgressCount}</div>
            </div>
            <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
              <div className="text-text-muted text-sm font-medium mb-2">Completed</div>
              <div className="text-3xl font-bold text-emerald-400">{completedCount}</div>
            </div>
            <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
              <div className="text-text-muted text-sm font-medium mb-2">Realtime Reports</div>
              <div className="text-3xl font-bold text-blue-400">{realtimeCount}</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-6 border-b border-glass-border">
            <button
              onClick={() => setActiveTab('road-reports')}
              className={`px-4 py-3 text-sm font-medium transition-all duration-300 border-b-2 ${
                activeTab === 'road-reports'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-muted hover:text-text-main'
              }`}
            >
              Road Reports
            </button>
            <button
              onClick={() => setActiveTab('realtime')}
              className={`px-4 py-3 text-sm font-medium transition-all duration-300 border-b-2 ${
                activeTab === 'realtime'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-muted hover:text-text-main'
              }`}
            >
              Realtime Reports
            </button>
          </div>

          {/* Road Reports Tab */}
          {activeTab === 'road-reports' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {roadNews.map((news) => (
                <div 
                  key={news.id}
                  className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-text-main font-semibold text-lg">{news.title}</h3>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      news.status === 'Critical' ? 'bg-red-500/20 text-red-400' :
                      news.status === 'In Progress' ? 'bg-amber-500/20 text-amber-400' :
                      news.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {news.status}
                    </span>
                  </div>
                  <p className="text-text-muted text-sm mb-4">{news.description}</p>
                  <div className="flex items-center justify-between text-sm mb-3">
                    <span className="text-text-muted">{news.location}</span>
                    <span className="text-text-muted">{news.date}</span>
                  </div>
                  <div>
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                      {news.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Realtime Reports Tab */}
          {activeTab === 'realtime' && (
            <div className="space-y-4">
              {realtimeReports.map((report) => (
                <div 
                  key={report.id}
                  className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-text-main font-semibold text-lg">{report.type}</h3>
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          report.status === 'New' ? 'bg-blue-500/20 text-blue-400' :
                          report.status === 'Verified' ? 'bg-emerald-500/20 text-emerald-400' :
                          report.status === 'Investigating' ? 'bg-amber-500/20 text-amber-400' :
                          'bg-purple-500/20 text-purple-400'
                        }`}>
                          {report.status}
                        </span>
                      </div>
                      <p className="text-text-muted text-sm mb-2">{report.location}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-text-muted">Reported by: <span className="text-text-main">{report.user}</span></span>
                        <span className="text-text-muted">{report.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
