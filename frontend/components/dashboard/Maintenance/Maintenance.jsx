import { useState, useEffect } from "react";
import { getMaintenanceTasks, deleteMaintenanceTask } from "../../../lib/maintenance";
import { useAuth } from "../../../context/AuthContext";
import { Loader2, AlertCircle, Trash2 } from "lucide-react";

export default function Maintenance() {
  const [filter, setFilter] = useState("All");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getMaintenanceTasks();
      setTasks(data);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
      setError("Failed to load maintenance tasks. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      setDeleting(true);
      await deleteMaintenanceTask(taskId);
      setDeleteConfirm(null);
      await fetchTasks(); // Refresh the list
    } catch (err) {
      console.error("Failed to delete task:", err);
      setError(err.message || "Failed to delete task. Please try again.");
      setDeleteConfirm(null);
    } finally {
      setDeleting(false);
    }
  };

  const isAdmin = user?.role === "admin";
  const canDelete = (task) => {
    return isAdmin && (task.status === "Completed" || task.status === "done");
  };

  const filteredTasks = filter === "All" 
    ? tasks 
    : tasks.filter(task => task.status === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case "In Progress": return "bg-blue-500/20 text-blue-400 border-blue-500/50";
      case "Scheduled": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50";
      case "Completed": return "bg-green-500/20 text-green-400 border-green-500/50";
      default: return "bg-white/10 text-white border-white/20";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High": return "text-red-400";
      case "Medium": return "text-yellow-400";
      case "Low": return "text-green-400";
      default: return "text-text-muted";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-danger/10 border border-danger/30 rounded-xl text-danger flex items-center gap-2">
        <AlertCircle className="w-5 h-5" />
        {error}
      </div>
    );
  }

  return (
    <div className="text-text-main">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Maintenance Schedule</h2>
        <div className="flex gap-2">
          {["All", "In Progress", "Scheduled", "Completed"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm transition-all duration-300 border ${
                filter === status
                  ? "bg-primary/20 text-primary border-primary"
                  : "bg-white/5 text-text-muted border-transparent hover:bg-white/10"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12 bg-white/5 rounded-xl border border-white/10">
            <p className="text-text-muted">No maintenance tasks found.</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div 
              key={task.id} 
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold">{task.task}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}>
                      {task.status}
                    </span>
                  </div>
                  <p className="text-text-muted text-sm">{task.description}</p>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex flex-col items-end">
                    <span className="text-text-muted text-xs uppercase tracking-wider">Priority</span>
                    <span className={`font-medium ${getPriorityColor(task.priority)}`}>{task.priority}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-text-muted text-xs uppercase tracking-wider">Due Date</span>
                    <span className="text-white font-medium">
                      {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'N/A'}
                    </span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-text-muted text-xs uppercase tracking-wider">Team</span>
                    <span className="text-white font-medium">{task.assigned_team || 'Unassigned'}</span>
                  </div>
                  {canDelete(task) && (
                    <button
                      onClick={() => setDeleteConfirm(task)}
                      className="ml-4 p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 hover:border-red-500/50 transition-all duration-300"
                      title="Delete completed task"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => !deleting && setDeleteConfirm(null)}>
          <div className="bg-dark-card border border-white/10 rounded-xl p-6 max-w-md w-full mx-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 rounded-full bg-red-500/10 border border-red-500/30">
                <Trash2 className="w-6 h-6 text-red-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">Delete Task?</h3>
                <p className="text-text-muted text-sm">
                  Are you sure you want to delete "<span className="text-white font-medium">{deleteConfirm.task}</span>"? This action cannot be undone.
                </p>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setDeleteConfirm(null)}
                disabled={deleting}
                className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all duration-300 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm.id)}
                disabled={deleting}
                className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/50 transition-all duration-300 disabled:opacity-50 flex items-center gap-2"
              >
                {deleting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  "Delete"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
