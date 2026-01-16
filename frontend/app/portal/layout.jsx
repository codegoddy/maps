"use client";

import { usePathname } from 'next/navigation';
import { AuthProvider } from '../../context/AuthContext';
import UserSidebar from '../../components/portal/UserSidebar/UserSidebar';
import Footer from '../../components/common/Footer/Footer';

const pageTitles = {
  '/portal': '📊 Dashboard Overview',
  '/portal/overview': '📊 Dashboard Overview',
  '/portal/news': '📰 Road News & Updates',
  '/portal/maintenance': '🔧 Maintenance Progress',
  '/portal/analytics': '📈 Road Analytics',
  '/portal/maps': '🗺️ Network Map',
  '/portal/report': '🚨 Report an Incident',
  '/portal/community': '👥 Community Reports',
  '/portal/improvements': '🛣️ Road Improvements',
  '/portal/emergency': '🆘 Emergency Helpline',
  '/portal/login': '🔐 Login / Sign Up',
};

const pageDescriptions = {
  '/portal': 'View road management statistics and alerts',
  '/portal/overview': 'View road management statistics and alerts',
  '/portal/news': 'Stay updated with the latest road news',
  '/portal/maintenance': 'Track ongoing maintenance work',
  '/portal/analytics': 'Explore road data and trends',
  '/portal/maps': 'Interactive map of road network and incidents',
  '/portal/report': 'Submit an incident report for your area',
  '/portal/community': 'See what others are reporting in your community',
  '/portal/improvements': 'View and comment on road improvements',
  '/portal/emergency': 'Quick access to emergency services',
  '/portal/login': 'Sign in to save your reports and preferences',
};

export default function PortalLayout({ children }) {
  const pathname = usePathname();

  return (
    <AuthProvider>
      <div className="min-h-screen bg-bg-dark flex">
        {/* User Sidebar */}
        <UserSidebar />

        {/* Main Content Area */}
        <div className="flex-1 ml-[60px] md:ml-[260px] transition-all duration-300 overflow-x-hidden">
          {/* Animated Background */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
          </div>

          {/* Header */}
          <div className="sticky top-0 z-20 bg-bg-dark/80 backdrop-blur-xl border-b border-glass-border px-6 py-4">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-2xl font-bold text-white">
                {pageTitles[pathname] || '📊 Dashboard Overview'}
              </h1>
              <p className="text-text-muted text-sm mt-1">
                {pageDescriptions[pathname] || 'View road management statistics and alerts'}
              </p>
            </div>
          </div>

          {/* Page Content */}
          {children}
          
          <Footer />
        </div>
      </div>
    </AuthProvider>
  );
}
