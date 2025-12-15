"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '../../components/dashboard/Sidebar/Sidebar';
import Header from '../../components/dashboard/Header/Header';
import { roadNews } from '../../data/mockData';

export default function RoadsPage() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState('roads');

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

  // Filter roads by type
  const badRoads = roadNews.filter(news => news.type === 'Bad Road');
  const constructionRoads = roadNews.filter(news => news.type === 'Construction');
  const maintenanceRoads = roadNews.filter(news => news.type === 'Maintenance');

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
          <h2 className="text-3xl font-bold text-text-main mb-6">Roads Management</h2>
          
          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
              <div className="text-text-muted text-sm font-medium mb-2">Bad Roads</div>
              <div className="text-3xl font-bold text-red-400">{badRoads.length}</div>
            </div>
            <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
              <div className="text-text-muted text-sm font-medium mb-2">Under Construction</div>
              <div className="text-3xl font-bold text-amber-400">{constructionRoads.length}</div>
            </div>
            <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
              <div className="text-text-muted text-sm font-medium mb-2">Maintenance Scheduled</div>
              <div className="text-3xl font-bold text-blue-400">{maintenanceRoads.length}</div>
            </div>
          </div>

          {/* Bad Roads Section */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-text-main mb-4">Bad Roads</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {badRoads.map((road) => (
                <div 
                  key={road.id}
                  className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md hover:border-red-500/30 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-text-main font-semibold text-lg">{road.title}</h4>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      road.status === 'Critical' ? 'bg-red-500/20 text-red-400' :
                      road.status === 'Warning' ? 'bg-amber-500/20 text-amber-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {road.status}
                    </span>
                  </div>
                  <p className="text-text-muted text-sm mb-3">{road.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">{road.location}</span>
                    <span className="text-text-muted">{road.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Construction Section */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-text-main mb-4">Under Construction</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {constructionRoads.map((road) => (
                <div 
                  key={road.id}
                  className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md hover:border-amber-500/30 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-text-main font-semibold text-lg">{road.title}</h4>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      road.status === 'In Progress' ? 'bg-amber-500/20 text-amber-400' :
                      road.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {road.status}
                    </span>
                  </div>
                  <p className="text-text-muted text-sm mb-3">{road.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">{road.location}</span>
                    <span className="text-text-muted">{road.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Maintenance Section */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-text-main mb-4">Scheduled Maintenance</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {maintenanceRoads.map((road) => (
                <div 
                  key={road.id}
                  className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md hover:border-blue-500/30 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-text-main font-semibold text-lg">{road.title}</h4>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      road.status === 'Scheduled' ? 'bg-blue-500/20 text-blue-400' :
                      road.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' :
                      'bg-amber-500/20 text-amber-400'
                    }`}>
                      {road.status}
                    </span>
                  </div>
                  <p className="text-text-muted text-sm mb-3">{road.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">{road.location}</span>
                    <span className="text-text-muted">{road.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
