"use client";

import { useState, useEffect } from 'react';
import { getMaintenanceTasks } from '../../../lib/maintenance';
import { maintenanceTasks } from '../../../data/mockData';
import { Loader2 } from 'lucide-react';

export default function UserMaintenance() {
  const [filter, setFilter] = useState('All');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getMaintenanceTasks();
      setTasks(data);
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
      // Fallback to mock data
      setTasks(maintenanceTasks);
    } finally {
      setLoading(false);
    }
  };

  const filteredTasks = filter === 'All' 
    ? tasks 
    : tasks.filter(task => task.status === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'Scheduled': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'Completed': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50';
      default: return 'bg-white/10 text-white border-white/20';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'text-red-400';
      case 'Medium': return 'text-yellow-400';
      case 'Low': return 'text-emerald-400';
      default: return 'text-text-muted';
    }
  };

  const getProgressWidth = (status) => {
    switch (status) {
      case 'Completed': return '100%';
      case 'In Progress': return '60%';
      case 'Scheduled': return '10%';
      default: return '0%';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['All', 'In Progress', 'Scheduled', 'Completed'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 border ${
              filter === status
                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500'
                : 'bg-white/5 text-text-muted border-transparent hover:bg-white/10 hover:text-white'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12 bg-white/5 rounded-2xl border border-glass-border">
            <p className="text-text-muted">No maintenance tasks found.</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div 
              key={task.id}
              className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-white">{task.task}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}>
                      {task.status}
                    </span>
                  </div>
                  <p className="text-text-muted text-sm">{task.description}</p>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex flex-col">
                    <span className="text-text-muted text-xs uppercase tracking-wider">Priority</span>
                    <span className={`font-medium ${getPriorityColor(task.priority)}`}>{task.priority}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-text-muted text-xs uppercase tracking-wider">Due Date</span>
                    <span className="text-white font-medium">
                      {task.due_date ? new Date(task.due_date).toLocaleDateString() : (task.dueDate || 'N/A')}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-text-muted text-xs uppercase tracking-wider">Team</span>
                    <span className="text-white font-medium">{task.assigned_team || task.assignedTeam || 'Unassigned'}</span>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-text-muted mb-2">
                  <span>Progress</span>
                  <span>{getProgressWidth(task.status)}</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ${
                      task.status === 'Completed' ? 'bg-emerald-500' :
                      task.status === 'In Progress' ? 'bg-blue-500' :
                      'bg-yellow-500'
                    }`}
                    style={{ width: getProgressWidth(task.status) }}
                  ></div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Read-Only Notice */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 flex items-center gap-3">
        <span className="text-blue-400">ℹ️</span>
        <p className="text-blue-300 text-sm">
          Maintenance schedules are managed by road crews. Track progress here or comment on improvements in the "Road Improvements" section.
        </p>
      </div>
    </div>
  );
}
