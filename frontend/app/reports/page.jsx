"use client";

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/dashboard/Sidebar/Sidebar';
import Header from '../../components/dashboard/Header/Header';
import NewReportModal from '../../components/dashboard/Reports/NewReportModal';
import QuickReportPanel from '../../components/dashboard/Reports/QuickReportPanel';
import { apiRequest } from '../../lib/api';

export default function ReportsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('reports');
  const [activeTab, setActiveTab] = useState('road-reports');
  const [isNewReportModalOpen, setIsNewReportModalOpen] = useState(false);
  
  // Data state
  const [reports, setReports] = useState([]);
  const [realtimeReports, setRealtimeReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Admin action states
  const [actionLoading, setActionLoading] = useState(null);
  const [hideCompleted, setHideCompleted] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [reportsData, realtimeData] = await Promise.all([
        apiRequest('/api/reports'),
        apiRequest('/api/reports/realtime')
      ]);
      
      setReports(reportsData);
      setRealtimeReports(realtimeData);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch reports:', err);
      setError('Failed to load reports data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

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

  const handleNewReport = () => {
    setIsNewReportModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsNewReportModalOpen(false);
  };

  // Callback for when a report is successfully submitted
  const handleReportSuccess = useCallback(() => {
    fetchData();
  }, [fetchData]);

  // Admin action handlers
  const handleConfirmReport = async (reportId) => {
    try {
      setActionLoading(reportId);
      await apiRequest(`/api/reports/${reportId}/confirm`, { method: 'POST' });
      await fetchData();
    } catch (err) {
      console.error('Failed to confirm report:', err);
      setError('Failed to confirm report: ' + err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleRejectReport = async (reportId) => {
    try {
      setActionLoading(reportId);
      await apiRequest(`/api/reports/${reportId}/reject`, { method: 'POST' });
      await fetchData();
    } catch (err) {
      console.error('Failed to reject report:', err);
      setError('Failed to reject report: ' + err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteReport = async (reportId) => {
    if (!confirm('Are you sure you want to delete this report? This action cannot be undone.')) {
      return;
    }
    try {
      setActionLoading(reportId);
      await apiRequest(`/api/reports/${reportId}`, { method: 'DELETE' });
      await fetchData();
    } catch (err) {
      console.error('Failed to delete report:', err);
      setError('Failed to delete report: ' + err.message);
    } finally {
      setActionLoading(null);
    }
  };

  // Filter reports based on hideCompleted
  const filteredReports = hideCompleted 
    ? reports.filter(r => r.status !== 'Completed' && r.status !== 'Rejected')
    : reports;

  // Calculate stats
  const criticalCount = reports.filter(r => r.severity === 'Critical' || r.status === 'Critical').length;
  const inProgressCount = reports.filter(r => r.status === 'In Progress').length;
  const completedCount = reports.filter(r => r.status === 'Completed').length;
  const pendingCount = reports.filter(r => r.status === 'Pending Review' && !r.admin_confirmed).length;
  const realtimeCount = realtimeReports.length;

  // Format date helper
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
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
          title="Reports"
          subtitle="View and manage road reports and real-time incident tracking."
          onNewReport={handleNewReport}
          user={user}
        />

        {/* Page Content */}
        <div className="relative z-10 w-full max-w-full overflow-x-hidden p-4 md:p-6">
          
          {/* Quick Report Panel */}
          <div className="mb-6">
            <QuickReportPanel onSuccess={handleReportSuccess} />
          </div>

          {/* Connect Error */}
          {error && (
            <div className="mb-6 bg-red-500/10 border border-red-500/30 rounded-2xl p-4 text-red-400">
              {error}
            </div>
          )}

          {/* Summary Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
              <div className="text-text-muted text-sm font-medium mb-2">Pending Review</div>
              <div className="text-3xl font-bold text-purple-400">{pendingCount}</div>
            </div>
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

          {/* Filter Controls */}
          <div className="flex items-center justify-between mb-6 bg-bg-card border border-glass-border rounded-xl p-4 backdrop-blur-md">
            <span className="text-text-main font-medium">Display Options</span>
            <label className="flex items-center gap-3 cursor-pointer">
              <span className="text-text-muted text-sm">Hide Completed/Rejected</span>
              <div className="relative">
                <input 
                  type="checkbox" 
                  checked={hideCompleted}
                  onChange={(e) => setHideCompleted(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-glass-border rounded-full peer peer-checked:bg-primary transition-colors"></div>
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
              </div>
            </label>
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

          {/* Loading State */}
          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            <>
              {/* Road Reports Tab */}
              {activeTab === 'road-reports' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {filteredReports.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-text-muted">
                      No reports found.
                    </div>
                  ) : (
                    filteredReports.map((report) => (
                      <div 
                        key={report.id}
                        className={`bg-bg-card border rounded-2xl p-6 backdrop-blur-md hover:border-primary/30 transition-all duration-300 ${
                          report.admin_confirmed ? 'border-emerald-500/30' : 'border-glass-border'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <h3 className="text-text-main font-semibold text-lg">{report.title}</h3>
                            {report.admin_confirmed && (
                              <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-xs font-medium rounded-full flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                Confirmed
                              </span>
                            )}
                          </div>
                          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                            report.status === 'Rejected' ? 'bg-red-500/20 text-red-400' :
                            report.status === 'Confirmed' ? 'bg-emerald-500/20 text-emerald-400' :
                            (report.severity === 'Critical' || report.status === 'Critical') ? 'bg-red-500/20 text-red-400' :
                            report.status === 'In Progress' ? 'bg-amber-500/20 text-amber-400' :
                            report.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' :
                            'bg-blue-500/20 text-blue-400'
                          }`}>
                            {report.status}
                          </span>
                        </div>
                        <p className="text-text-muted text-sm mb-4">{report.description}</p>
                        <div className="flex items-center justify-between text-sm mb-3">
                          <div className="flex items-center gap-2 text-text-muted">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>{report.location}</span>
                          </div>
                          <span className="text-text-muted">{formatDate(report.submitted_at)}</span>
                        </div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                            {report.type}
                          </span>
                          {report.severity && (
                            <span className={`text-xs font-medium ${
                              report.severity === 'Critical' ? 'text-red-400' :
                              report.severity === 'High' ? 'text-orange-400' :
                              'text-amber-400'
                            }`}>
                              Severity: {report.severity}
                            </span>
                          )}
                        </div>
                        
                        {/* Admin Actions */}
                        <div className="flex items-center gap-2 pt-4 border-t border-glass-border">
                          {/* Show Confirm/Reject for pending reports */}
                          {report.status === 'Pending Review' && !report.admin_confirmed && (
                            <>
                              <button
                                onClick={() => handleConfirmReport(report.id)}
                                disabled={actionLoading === report.id}
                                className="flex-1 px-4 py-2 bg-emerald-500/20 text-emerald-400 text-sm font-medium rounded-lg hover:bg-emerald-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                              >
                                {actionLoading === report.id ? (
                                  <div className="w-4 h-4 border-2 border-emerald-400/30 border-t-emerald-400 rounded-full animate-spin"></div>
                                ) : (
                                  <>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    Confirm
                                  </>
                                )}
                              </button>
                              <button
                                onClick={() => handleRejectReport(report.id)}
                                disabled={actionLoading === report.id}
                                className="flex-1 px-4 py-2 bg-red-500/20 text-red-400 text-sm font-medium rounded-lg hover:bg-red-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                              >
                                {actionLoading === report.id ? (
                                  <div className="w-4 h-4 border-2 border-red-400/30 border-t-red-400 rounded-full animate-spin"></div>
                                ) : (
                                  <>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                    Reject
                                  </>
                                )}
                              </button>
                            </>
                          )}
                          
                          {/* Show Delete for completed/rejected reports or all reports for admin cleanup */}
                          {(report.status === 'Completed' || report.status === 'Rejected' || report.admin_confirmed) && (
                            <button
                              onClick={() => handleDeleteReport(report.id)}
                              disabled={actionLoading === report.id}
                              className="flex-1 px-4 py-2 bg-white/5 text-text-muted text-sm font-medium rounded-lg hover:bg-red-500/20 hover:text-red-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                              {actionLoading === report.id ? (
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                              ) : (
                                <>
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                  </svg>
                                  Delete
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Realtime Reports Tab */}
              {activeTab === 'realtime' && (
                <div className="space-y-4">
                  {realtimeReports.length === 0 ? (
                    <div className="text-center py-12 text-text-muted">
                      No realtime reports found.
                    </div>
                  ) : (
                    realtimeReports.map((report) => (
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
                            <div className="flex items-center gap-2 text-text-muted text-sm mb-2">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              <span>{report.location}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              <span className="text-text-muted">Reported by: <span className="text-text-main">{report.user_name || 'Anonymous'}</span></span>
                              <span className="text-text-muted">{formatDate(report.timestamp)} {formatTime(report.timestamp)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* New Report Modal */}
      <NewReportModal 
        isOpen={isNewReportModalOpen}
        onClose={handleCloseModal}
        onSuccess={handleReportSuccess}
      />
    </div>
  );
}
