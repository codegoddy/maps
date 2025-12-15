import { useState } from "react";
import { maintenanceTasks } from "../../../data/mockData";

export default function Maintenance() {
  const [filter, setFilter] = useState("All");

  const filteredTasks = filter === "All" 
    ? maintenanceTasks 
    : maintenanceTasks.filter(task => task.status === filter);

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
        {filteredTasks.map((task) => (
          <div 
            key={task.id} 
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4">
              <div>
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
                  <span className="text-white font-medium">{task.dueDate}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-text-muted text-xs uppercase tracking-wider">Team</span>
                  <span className="text-white font-medium">{task.assignedTeam}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
