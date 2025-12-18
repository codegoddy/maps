"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { Plus, RefreshCw, Loader2 } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar/Sidebar';
import Header from '../../components/dashboard/Header/Header';
import AddMaintenanceModal from '../../components/maintenance/AddMaintenanceModal';
import { maintenanceTasks as mockTasks } from '../../data/mockData';

export default function MaintenancePage() {
  const router = useRouter();
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('maintenance');
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  // Fetch maintenance tasks from backend
  const fetchTasks = async () => {
    try {
      const { getMaintenanceTasks } = await import('../../lib/maintenance');
      const data = await getMaintenanceTasks();
      setTasks(data);
    } catch (err) {
      console.warn('Failed to fetch from backend, using mock data:', err.message);
      // Fallback to mock data if backend is unavailable
      setTasks(mockTasks);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchTasks();
  };

  const handleTaskCreated = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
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

  // Filter tasks - handle both API format (snake_case) and mock format (camelCase)
  const filteredTasks = tasks.filter(task => {
    const taskStatus = task.status;
    const taskPriority = task.priority;
    const statusMatch = filterStatus === 'all' || taskStatus === filterStatus;
    const priorityMatch = filterPriority === 'all' || taskPriority === filterPriority;
    return statusMatch && priorityMatch;
  });

  // Calculate stats
  const inProgressCount = tasks.filter(t => t.status === 'In Progress').length;
  const scheduledCount = tasks.filter(t => t.status === 'Scheduled').length;
  const completedCount = tasks.filter(t => t.status === 'Completed').length;
  const highPriorityCount = tasks.filter(t => t.priority === 'High').length;

  // Helper to get team name (handle both API and mock format)
  const getTeamName = (task) => task.assigned_team || task.assignedTeam || 'Unassigned';
  const getDueDate = (task) => task.due_date || task.dueDate || 'No date';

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
          title="Maintenance"
          subtitle="Track and manage maintenance tasks and schedules."
          showNewReport={false}
          user={user}
        />

        {/* Page Content */}
        <div className="relative z-10 w-full max-w-full overflow-x-hidden p-4 md:p-6">
          {/* Page Header with Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h2 className="text-3xl font-bold text-text-main">Maintenance Tasks</h2>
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
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold transition-all duration-200 hover:bg-primary-dark hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Task
              </button>
            </div>
          </div>

          {/* Loading State */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
          ) : (
            <>
              {/* Summary Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
                  <div className="text-text-muted text-sm font-medium mb-2">In Progress</div>
                  <div className="text-3xl font-bold text-amber-400">{inProgressCount}</div>
                </div>
                <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
                  <div className="text-text-muted text-sm font-medium mb-2">Scheduled</div>
                  <div className="text-3xl font-bold text-blue-400">{scheduledCount}</div>
                </div>
                <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
                  <div className="text-text-muted text-sm font-medium mb-2">Completed</div>
                  <div className="text-3xl font-bold text-emerald-400">{completedCount}</div>
                </div>
                <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md">
                  <div className="text-text-muted text-sm font-medium mb-2">High Priority</div>
                  <div className="text-3xl font-bold text-red-400">{highPriorityCount}</div>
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
                    <option value="In Progress">In Progress</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-text-muted text-sm">Priority:</label>
                  <select 
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                    className="bg-bg-card border border-glass-border rounded-lg px-4 py-2 text-text-main text-sm focus:outline-none focus:border-primary/50"
                  >
                    <option value="all">All</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              {/* Empty State */}
              {tasks.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Plus className="w-8 h-8 text-text-muted" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-main mb-2">No maintenance tasks yet</h3>
                  <p className="text-text-muted mb-6">Get started by adding your first maintenance task.</p>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-6 py-3 bg-primary text-white rounded-xl text-sm font-semibold transition-all duration-200 hover:bg-primary-dark inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Task
                  </button>
                </div>
              ) : (
                <>
                  {/* Tasks List */}
                  <div className="space-y-4">
                    {filteredTasks.map((task) => (
                      <div 
                        key={task.id}
                        className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md hover:border-primary/30 transition-all duration-300"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-text-main font-semibold text-lg">{task.task}</h3>
                          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                            task.priority === 'High' ? 'bg-red-500/20 text-red-400' :
                            task.priority === 'Medium' ? 'bg-amber-500/20 text-amber-400' :
                            'bg-blue-500/20 text-blue-400'
                          }`}>
                            {task.priority}
                          </span>
                        </div>
                        <p className="text-text-muted text-sm mb-4">{task.description}</p>
                        <div className="flex flex-wrap items-center gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <span className="text-text-muted">Team:</span>
                            <span className="text-text-main font-medium">{getTeamName(task)}</span>
                          </div>
                          {task.team_leader && (
                            <div className="flex items-center gap-2">
                              <span className="text-text-muted">Leader:</span>
                              <span className="text-text-main font-medium">{task.team_leader}</span>
                            </div>
                          )}
                          {task.team_contact && (
                            <div className="flex items-center gap-2">
                              <span className="text-text-muted">Contact:</span>
                              <span className="text-text-main font-medium">{task.team_contact}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <span className="text-text-muted">Due:</span>
                            <span className="text-text-main font-medium">{getDueDate(task)}</span>
                          </div>
                          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                            task.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' :
                            task.status === 'In Progress' ? 'bg-amber-500/20 text-amber-400' :
                            'bg-blue-500/20 text-blue-400'
                          }`}>
                            {task.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {filteredTasks.length === 0 && (
                    <div className="text-center py-12">
                      <p className="text-text-muted text-lg">No tasks found matching the selected filters.</p>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Add Maintenance Task Modal */}
      <AddMaintenanceModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleTaskCreated}
      />
    </div>
  );
}
