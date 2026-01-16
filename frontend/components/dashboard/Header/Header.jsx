/** @format */

import Link from 'next/link';

export default function Header({ 
  title = "Dashboard",
  subtitle = "Welcome back! Here's what's happening with your road management system.",
  user,
  showNewReport = true,
  onNewReport,
}) {
  // Get user name from the user object (can be name, username, email, or id)
  const userName = user?.name || user?.username || user?.email || user?.id || 'Admin';
  
  return (
    <header className="bg-black/80 backdrop-blur-[20px] border-b border-glass-border px-8 py-6 sticky top-0 z-[100]">
      <div className="flex justify-between items-center max-md:flex-col max-md:gap-4 max-md:items-start">
        <div>
          <h1 className="text-2xl font-bold text-text-main mb-1">{title}</h1>
          {subtitle && (
            <p className="text-text-muted text-sm">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-6 max-md:w-full max-md:justify-between">
          {showNewReport && (
            <button 
              onClick={onNewReport}
              className="btn-primary py-2 px-6 text-sm"
            >
              New Report
            </button>
          )}
          <div className="flex items-center gap-3">
            <Link href="/settings" className="flex flex-col hover:text-primary transition-colors cursor-pointer group">
              <span className="text-text-main font-medium text-sm group-hover:text-primary transition-colors">{userName}</span>
              <span className="text-xs text-text-muted group-hover:text-primary/70 transition-colors">Edit Profile</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
