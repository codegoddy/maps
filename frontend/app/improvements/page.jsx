"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { Plus, RefreshCw, Loader2, Edit2, Trash2, X } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar/Sidebar';
import Header from '../../components/dashboard/Header/Header';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function ImprovementsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('improvements');
  const [improvements, setImprovements] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingImprovement, setEditingImprovement] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [error, setError] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    status: 'Scheduled',
    progress: 0,
    description: '',
    team: '',
    start_date: '',
    expected_completion: ''
  });

  const fetchImprovements = async () => {
    try {
      const response = await fetch(`${API_URL}/api/improvements`);
      if (response.ok) {
        const data = await response.json();
        setImprovements(data);
        setError(null);
      } else {
        setError('Failed to fetch improvements');
      }
    } catch (err) {
      console.error('Error fetching improvements:', err);
      setError('Failed to connect to server');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchImprovements();
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchImprovements();
  };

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

  const resetForm = () => {
    setFormData({
      title: '',
      location: '',
      status: 'Scheduled',
      progress: 0,
      description: '',
      team: '',
      start_date: '',
      expected_completion: ''
    });
    setEditingImprovement(null);
  };

  const openModal = (improvement = null) => {
    if (improvement) {
      setEditingImprovement(improvement);
      setFormData({
        title: improvement.title || '',
        location: improvement.location || '',
        status: improvement.status || 'Scheduled',
        progress: improvement.progress || 0,
        description: improvement.description || '',
        team: improvement.team || '',
        start_date: improvement.startDate || improvement.start_date || '',
        expected_completion: improvement.expectedCompletion || improvement.expected_completion || ''
      });
    } else {
      resetForm();
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Please login as admin to manage improvements');
      return;
    }

    const url = editingImprovement 
      ? `${API_URL}/api/improvements/${editingImprovement.id}`
      : `${API_URL}/api/improvements`;
    
    const method = editingImprovement ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        await fetchImprovements();
        setIsModalOpen(false);
        resetForm();
        setError(null);
      } else {
        const data = await response.json();
        setError(data.detail || 'Failed to save improvement');
      }
    } catch (err) {
      console.error('Error saving improvement:', err);
      setError('Failed to save improvement');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this improvement?')) return;

    const token = localStorage.getItem('token');
    if (!token) {
      setError('Please login as admin to delete improvements');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/improvements/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        await fetchImprovements();
        setError(null);
      } else {
        const data = await response.json();
        setError(data.detail || 'Failed to delete improvement');
      }
    } catch (err) {
      console.error('Error deleting improvement:', err);
      setError('Failed to delete improvement');
    }
  };

  const filteredImprovements = improvements.filter(imp => 
    filterStatus === 'all' || imp.status === filterStatus
  );

  // Calculate stats
  const scheduledCount = improvements.filter(i => i.status === 'Scheduled').length;
  const inProgressCount = improvements.filter(i => i.status === 'In Progress').length;
  const completedCount = improvements.filter(i => i.status === 'Completed').length;

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-emerald-500/20 text-emerald-400';
      case 'In Progress': return 'bg-blue-500/20 text-blue-400';
      case 'Scheduled': return 'bg-yellow-500/20 text-yellow-400';
      default: return 'bg-white/10 text-white';
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'TBD';
    return new Date(dateStr).toLocaleDateString('en-US', { 
      month: 'short', day: 'numeric', year: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-bg-dark flex">
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={handleNavigation}
        onLogout={handleLogout}
      />

      <div className="flex-1 ml-[60px] md:ml-[260px] transition-all duration-300 overflow-x-hidden">
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
        </div>

        <Header 
          title="Road Improvements"
          subtitle="Manage and track road improvement projects."
          showNewReport={false}
          user={user}
        />

        <div className="relative z-10 w-full max-w-full overflow-x-hidden p-4 md:p-6">
          {/* Header with Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h2 className="text-3xl font-bold text-text-main">Improvement Projects</h2>
            <div className="flex items-center gap-3">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="px-4 py-2.5 bg-white/5 border border-glass-border rounded-xl text-text-muted text-sm font-medium transition-all duration-200 hover:bg-white/10 hover:text-text-main disabled:opacity-50 flex items-center gap-2"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button
                onClick={() => openModal()}
                className="px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold transition-all duration-200 hover:bg-primary-dark hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Project
              </button>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 flex items-center justify-between">
              <span>{error}</span>
              <button onClick={() => setError(null)} className="hover:text-red-300">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
          ) : (
            <>
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
                  <div className="text-text-muted text-sm font-medium mb-2">Total Projects</div>
                  <div className="text-3xl font-bold text-white">{improvements.length}</div>
                </div>
                <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
                  <div className="text-text-muted text-sm font-medium mb-2">Scheduled</div>
                  <div className="text-3xl font-bold text-yellow-400">{scheduledCount}</div>
                </div>
                <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
                  <div className="text-text-muted text-sm font-medium mb-2">In Progress</div>
                  <div className="text-3xl font-bold text-blue-400">{inProgressCount}</div>
                </div>
                <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
                  <div className="text-text-muted text-sm font-medium mb-2">Completed</div>
                  <div className="text-3xl font-bold text-emerald-400">{completedCount}</div>
                </div>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <label className="text-text-muted text-sm">Status:</label>
                  <select 
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="bg-bg-card border border-glass-border rounded-lg px-4 py-2 text-text-main text-sm focus:outline-none focus:border-primary/50"
                  >
                    <option value="all">All</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              {/* Improvements List */}
              {improvements.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Plus className="w-8 h-8 text-text-muted" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-main mb-2">No improvement projects yet</h3>
                  <p className="text-text-muted mb-6">Get started by adding your first road improvement project.</p>
                  <button
                    onClick={() => openModal()}
                    className="px-6 py-3 bg-primary text-white rounded-xl text-sm font-semibold transition-all duration-200 hover:bg-primary-dark inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Project
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredImprovements.map((improvement) => (
                    <div 
                      key={improvement.id}
                      className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md hover:border-primary/30 transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-text-main font-semibold text-lg">{improvement.title}</h3>
                            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(improvement.status)}`}>
                              {improvement.status}
                            </span>
                          </div>
                          <p className="text-text-muted text-sm">📍 {improvement.location || 'Location TBD'}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openModal(improvement)}
                            className="p-2 text-text-muted hover:text-primary hover:bg-white/10 rounded-lg transition-colors"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(improvement.id)}
                            className="p-2 text-text-muted hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      
                      <p className="text-text-muted text-sm mb-4">{improvement.description || 'No description'}</p>

                      {/* Progress Bar */}
                      <div className="mb-4">
                        <div className="flex justify-between text-xs text-text-muted mb-2">
                          <span>Progress</span>
                          <span>{improvement.progress}%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-500 ${
                              improvement.status === 'Completed' ? 'bg-emerald-500' :
                              improvement.status === 'In Progress' ? 'bg-blue-500' :
                              'bg-yellow-500'
                            }`}
                            style={{ width: `${improvement.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-text-muted">Team:</span>
                          <span className="text-text-main font-medium">{improvement.team || 'TBD'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-text-muted">Start:</span>
                          <span className="text-text-main font-medium">{formatDate(improvement.startDate || improvement.start_date)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-text-muted">Expected:</span>
                          <span className="text-text-main font-medium">{formatDate(improvement.expectedCompletion || improvement.expected_completion)}</span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {filteredImprovements.length === 0 && (
                    <div className="text-center py-12">
                      <p className="text-text-muted text-lg">No projects found matching the selected filter.</p>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-bg-card border border-glass-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-glass-border flex items-center justify-between">
              <h3 className="text-xl font-semibold text-text-main">
                {editingImprovement ? 'Edit Project' : 'Add New Project'}
              </h3>
              <button onClick={() => { setIsModalOpen(false); resetForm(); }} className="text-text-muted hover:text-text-main">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-text-muted text-sm mb-2">Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main focus:outline-none focus:border-primary/50"
                  placeholder="e.g., Highway 42 Pothole Repairs"
                />
              </div>

              <div>
                <label className="block text-text-muted text-sm mb-2">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main focus:outline-none focus:border-primary/50"
                  placeholder="e.g., Highway 42, Mile 10-15"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-text-muted text-sm mb-2">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main focus:outline-none focus:border-primary/50"
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-text-muted text-sm mb-2">Progress (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={formData.progress}
                    onChange={(e) => setFormData({ ...formData, progress: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main focus:outline-none focus:border-primary/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-text-muted text-sm mb-2">Team</label>
                <input
                  type="text"
                  value={formData.team}
                  onChange={(e) => setFormData({ ...formData, team: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main focus:outline-none focus:border-primary/50"
                  placeholder="e.g., Alpha Road Crew"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-text-muted text-sm mb-2">Start Date</label>
                  <input
                    type="date"
                    value={formData.start_date}
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main focus:outline-none focus:border-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-text-muted text-sm mb-2">Expected Completion</label>
                  <input
                    type="date"
                    value={formData.expected_completion}
                    onChange={(e) => setFormData({ ...formData, expected_completion: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main focus:outline-none focus:border-primary/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-text-muted text-sm mb-2">Description</label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main focus:outline-none focus:border-primary/50 resize-none"
                  placeholder="Describe the improvement project..."
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => { setIsModalOpen(false); resetForm(); }}
                  className="px-5 py-2.5 text-text-muted hover:text-text-main transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-colors"
                >
                  {editingImprovement ? 'Save Changes' : 'Add Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
