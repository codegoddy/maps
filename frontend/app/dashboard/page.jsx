"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/dashboard/Sidebar/Sidebar';
import Header from '../../components/dashboard/Header/Header';
import Overview from '../../components/dashboard/Overview/Overview';

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('overview');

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
        {/* Header */}
        <Header 
          title="Dashboard"
          subtitle="Welcome back! Here's what's happening with your road management system."
          showNewReport={true}
          user={user}
        />

        {/* Page Content */}
        <div className="relative z-10 w-full max-w-full overflow-x-hidden">
          <Overview />
        </div>
      </div>
    </div>
  );
}
