"use client";

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Newspaper, 
  Wrench, 
  BarChart3, 
  AlertTriangle, 
  Users, 
  HardHat,
  Phone,
  Map,
  ChevronLeft,
  ChevronRight,
  LogIn,
  LogOut,
  User
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, type: 'read', path: '/portal/overview' },
  { id: 'news', label: 'News Updates', icon: Newspaper, type: 'read', path: '/portal/news' },
  { id: 'maintenance', label: 'Maintenance', icon: Wrench, type: 'read', path: '/portal/maintenance' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, type: 'read', path: '/portal/analytics' },
  { id: 'maps', label: 'Network Map', icon: Map, type: 'read', path: '/portal/maps' },
  { id: 'divider1', type: 'divider' },
  { id: 'report', label: 'Report Incident', icon: AlertTriangle, type: 'action', path: '/portal/report' },
  { id: 'community', label: 'Community Reports', icon: Users, type: 'action', path: '/portal/community' },
  { id: 'improvements', label: 'Road Improvements', icon: HardHat, type: 'action', path: '/portal/improvements' },
  { id: 'divider2', type: 'divider' },
  { id: 'emergency', label: 'Emergency Helpline', icon: Phone, type: 'emergency', path: '/portal/emergency' },
];

export default function UserSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, logout, isLoading } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <aside className={`fixed left-0 top-0 h-screen bg-bg-dark/95 backdrop-blur-xl border-r border-glass-border z-30 transition-all duration-300 ${isCollapsed ? 'w-[60px]' : 'w-[260px]'}`}>
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-glass-border">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">RP</span>
            </div>
            <span className="font-semibold text-white">Road Portal</span>
          </div>
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors text-text-muted hover:text-white"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Section Labels */}
      <div className="p-4 space-y-1">
        {!isCollapsed && (
          <p className="text-xs uppercase tracking-wider text-text-muted mb-3 px-3">Browse</p>
        )}
        
        {navItems.map((item, index) => {
          if (item.type === 'divider') {
            return (
              <div key={item.id} className="py-2">
                <div className="border-t border-glass-border"></div>
                {!isCollapsed && item.id === 'divider1' && (
                  <p className="text-xs uppercase tracking-wider text-text-muted mt-3 mb-1 px-3">Interact</p>
                )}
                {!isCollapsed && item.id === 'divider2' && (
                  <p className="text-xs uppercase tracking-wider text-text-muted mt-3 mb-1 px-3">Help</p>
                )}
              </div>
            );
          }

          const Icon = item.icon;
          const isActive = pathname === item.path;
          
          let colorClasses = '';
          if (item.type === 'emergency') {
            colorClasses = isActive 
              ? 'bg-red-500/20 text-red-400 border-red-500' 
              : 'text-red-400/70 hover:bg-red-500/10 hover:text-red-400';
          } else if (item.type === 'action') {
            colorClasses = isActive 
              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500' 
              : 'text-text-muted hover:bg-white/10 hover:text-white';
          } else {
            colorClasses = isActive 
              ? 'bg-blue-500/20 text-blue-400 border-blue-500' 
              : 'text-text-muted hover:bg-white/10 hover:text-white';
          }

          return (
            <button
              key={item.id}
              onClick={() => router.push(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 border ${isActive ? 'border-current' : 'border-transparent'} ${colorClasses}`}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon size={20} className="flex-shrink-0" />
              {!isCollapsed && <span className="font-medium">{item.label}</span>}
            </button>
          );
        })}
      </div>

      {/* User Info / Login */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-glass-border">
        {isLoading ? (
          <div className="flex items-center justify-center py-4">
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          </div>
        ) : isAuthenticated && user ? (
          // Logged in user
          <div className="space-y-3">
            {!isCollapsed && (
              <div className="flex items-center gap-3 px-3 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{user.name || 'User'}</p>
                  <p className="text-xs text-text-muted truncate">{user.email}</p>
                </div>
              </div>
            )}
            <button
              onClick={handleLogout}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/30`}
              title={isCollapsed ? 'Logout' : undefined}
            >
              <LogOut size={20} className="flex-shrink-0" />
              {!isCollapsed && <span className="font-medium">Logout</span>}
            </button>
          </div>
        ) : (
          // Guest user - show login button
          <div className="space-y-2">
            {!isCollapsed && (
              <div className="flex items-center gap-3 px-3 py-2 bg-white/5 rounded-xl mb-2">
                <div className="w-8 h-8 bg-gradient-to-br from-gray-500 to-gray-600 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white">Guest User</p>
                  <p className="text-xs text-text-muted">Not logged in</p>
                </div>
              </div>
            )}
            <button
              onClick={() => router.push('/portal/login')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                pathname === '/portal/login' 
                  ? 'bg-primary/20 text-primary border border-primary' 
                  : 'text-primary hover:bg-primary/10 border border-transparent'
              }`}
              title={isCollapsed ? 'Login / Sign Up' : undefined}
            >
              <LogIn size={20} className="flex-shrink-0" />
              {!isCollapsed && <span className="font-medium">Login / Sign Up</span>}
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
