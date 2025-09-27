import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  const [activeSection, setActiveSection] = useState('overview');

  const handleLogout = () => {
    // Handle logout logic here
    console.log('User logged out');
    window.location.href = '/';
  };

  return (
    <div className="dashboard">
      {/* Sidebar Navigation */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="map-icon">
              <svg width="24" height="24" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 2C12.268 2 6 8.268 6 16c0 11.046 14 22 14 22s14-10.954 14-22c0-7.732-6.268-14-14-14z" fill="#2563eb"/>
                <circle cx="20" cy="16" r="4" fill="white"/>
                <path d="M35 35l-5-5" stroke="#ff6b6b" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="logo-text">Road Management</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul>
            <li className={activeSection === 'overview' ? 'active' : ''}>
              <button onClick={() => setActiveSection('overview')}>
                <span className="nav-icon">📊</span>
                Overview
              </button>
            </li>
            <li className={activeSection === 'roads' ? 'active' : ''}>
              <button onClick={() => setActiveSection('roads')}>
                <span className="nav-icon">🛣️</span>
                Roads
              </button>
            </li>
            <li className={activeSection === 'maintenance' ? 'active' : ''}>
              <button onClick={() => setActiveSection('maintenance')}>
                <span className="nav-icon">🔧</span>
                Maintenance
              </button>
            </li>
            <li className={activeSection === 'reports' ? 'active' : ''}>
              <button onClick={() => setActiveSection('reports')}>
                <span className="nav-icon">📋</span>
                Reports
              </button>
            </li>
            <li className={activeSection === 'analytics' ? 'active' : ''}>
              <button onClick={() => setActiveSection('analytics')}>
                <span className="nav-icon">📈</span>
                Analytics
              </button>
            </li>
            <li className={activeSection === 'settings' ? 'active' : ''}>
              <button onClick={() => setActiveSection('settings')}>
                <span className="nav-icon">⚙️</span>
                Settings
              </button>
            </li>
          </ul>
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <span className="nav-icon">🚪</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Header */}
        <header className="dashboard-header">
          <div className="header-content">
            <div>
              <h1>Dashboard</h1>
              <p>Welcome back! Here's what's happening with your road management system.</p>
            </div>
            <div className="header-actions">
              <button className="btn-primary">New Report</button>
              <div className="user-profile">
                <div className="user-avatar">
                  <span>JD</span>
                </div>
                <div className="user-info">
                  <span className="user-name">John Doe</span>
                  <span className="user-role">Administrator</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="dashboard-content">
          {/* Statistics Cards */}
          <section className="stats-section">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">🛣️</div>
                <div className="stat-content">
                  <h3>Total Roads</h3>
                  <div className="stat-number">1,247</div>
                  <span className="stat-change positive">+12 this month</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🚧</div>
                <div className="stat-content">
                  <h3>Active Projects</h3>
                  <div className="stat-number">23</div>
                  <span className="stat-change neutral">5 in progress</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">⚠️</div>
                <div className="stat-content">
                  <h3>Issues Reported</h3>
                  <div className="stat-number">8</div>
                  <span className="stat-change negative">3 high priority</span>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-content">
                  <h3>Completed Tasks</h3>
                  <div className="stat-number">156</div>
                  <span className="stat-change positive">+23 this week</span>
                </div>
              </div>
            </div>
          </section>

          {/* Main Dashboard Grid */}
          <div className="dashboard-grid">
            {/* Recent Activities */}
            <section className="activities-section">
              <div className="section-header">
                <h2>Recent Activities</h2>
                <button className="view-all-btn">View All</button>
              </div>

              <div className="activities-list">
                <div className="activity-item">
                  <div className="activity-icon">📋</div>
                  <div className="activity-content">
                    <h4>Road inspection completed</h4>
                    <p>Highway A1 - Section 3 inspection completed successfully</p>
                    <span className="activity-time">2 hours ago</span>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon">🔧</div>
                  <div className="activity-content">
                    <h4>Maintenance scheduled</h4>
                    <p>Routine maintenance scheduled for Bridge B2</p>
                    <span className="activity-time">4 hours ago</span>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon">⚠️</div>
                  <div className="activity-content">
                    <h4>New issue reported</h4>
                    <p>Pothole reported on Main Street - requires immediate attention</p>
                    <span className="activity-time">6 hours ago</span>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon">✅</div>
                  <div className="activity-content">
                    <h4>Project milestone reached</h4>
                    <p>City Center renovation project reached 75% completion</p>
                    <span className="activity-time">1 day ago</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Actions */}
            <section className="quick-actions-section">
              <div className="section-header">
                <h2>Quick Actions</h2>
              </div>

              <div className="quick-actions-grid">
                <button className="quick-action-btn">
                  <span className="action-icon">📋</span>
                  <span className="action-text">New Inspection</span>
                </button>

                <button className="quick-action-btn">
                  <span className="action-icon">🔧</span>
                  <span className="action-text">Schedule Maintenance</span>
                </button>

                <button className="quick-action-btn">
                  <span className="action-icon">⚠️</span>
                  <span className="action-text">Report Issue</span>
                </button>

                <button className="quick-action-btn">
                  <span className="action-icon">📊</span>
                  <span className="action-text">View Reports</span>
                </button>

                <button className="quick-action-btn">
                  <span className="action-icon">📈</span>
                  <span className="action-text">Analytics</span>
                </button>

                <button className="quick-action-btn">
                  <span className="action-icon">👥</span>
                  <span className="action-text">Team Management</span>
                </button>
              </div>
            </section>
          </div>

          {/* System Status */}
          <section className="system-status-section">
            <div className="status-card">
              <h3>System Status</h3>
              <div className="status-indicators">
                <div className="status-item">
                  <span className="status-dot active"></span>
                  <span>Database</span>
                  <span className="status-text">Operational</span>
                </div>
                <div className="status-item">
                  <span className="status-dot active"></span>
                  <span>API Services</span>
                  <span className="status-text">Operational</span>
                </div>
                <div className="status-item">
                  <span className="status-dot warning"></span>
                  <span>Mobile App</span>
                  <span className="status-text">Minor Issues</span>
                </div>
                <div className="status-item">
                  <span className="status-dot active"></span>
                  <span>Reporting</span>
                  <span className="status-text">Operational</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;