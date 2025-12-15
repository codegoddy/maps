"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '../../components/dashboard/Sidebar/Sidebar';
import Header from '../../components/dashboard/Header/Header';
import { maintenanceTasks } from '../../data/mockData';

export default function MaintenancePage() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState('maintenance');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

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

  // Filter tasks
  const filteredTasks = maintenanceTasks.filter(task => {
    const statusMatch = filterStatus === 'all' || task.status === filterStatus;
    const priorityMatch = filterPriority === 'all' || task.priority === filterPriority;
    return statusMatch && priorityMatch;
  });

  // Calculate stats
  const inProgressCount = maintenanceTasks.filter(t => t.status === 'In Progress').length;
  const scheduledCount = maintenanceTasks.filter(t => t.status === 'Scheduled').length;
  const completedCount = maintenanceTasks.filter(t => t.status === 'Completed').length;
  const highPriorityCount = maintenanceTasks.filter(t => t.priority === 'High').length;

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
          <h2 className="text-3xl font-bold text-text-main mb-6">Maintenance Tasks</h2>
          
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
                    <span className="text-text-main font-medium">{task.assignedTeam}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-text-muted">Due:</span>
                    <span className="text-text-main font-medium">{task.dueDate}</span>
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
        </div>
      </div>
    </div>
  );
}
