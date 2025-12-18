"use client";

import { useState } from "react";
import { X, Loader2, Users, FileText, Calendar, AlertCircle, User, Phone } from "lucide-react";

const PRIORITY_OPTIONS = [
  { value: "High", label: "High" },
  { value: "Medium", label: "Medium" },
  { value: "Low", label: "Low" },
];

const STATUS_OPTIONS = [
  { value: "Scheduled", label: "Scheduled" },
  { value: "In Progress", label: "In Progress" },
  { value: "Completed", label: "Completed" },
];

export default function AddMaintenanceModal({ isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    task: "",
    assigned_team: "",
    team_leader: "",
    team_contact: "",
    description: "",
    priority: "Medium",
    status: "Scheduled",
    due_date: new Date().toISOString().split("T")[0],
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (apiError) setApiError("");
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.task.trim()) {
      newErrors.task = "Task name is required";
    }
    
    if (!formData.due_date) {
      newErrors.due_date = "Due date is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setApiError("");

    try {
      const { createMaintenanceTask } = await import("../../lib/maintenance");
      const newTask = await createMaintenanceTask(formData);
      
      // Reset form
      setFormData({
        task: "",
        assigned_team: "",
        team_leader: "",
        team_contact: "",
        description: "",
        priority: "Medium",
        status: "Scheduled",
        due_date: new Date().toISOString().split("T")[0],
      });
      
      onSuccess?.(newTask);
      onClose();
    } catch (err) {
      setApiError(err.message || "Failed to create maintenance task. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="w-full max-w-lg bg-bg-card border border-glass-border rounded-3xl p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-text-main">Add Maintenance Task</h2>
          <button
            onClick={onClose}
            className="p-2 text-text-muted hover:text-text-main hover:bg-white/10 rounded-xl transition-all duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* API Error */}
        {apiError && (
          <div className="mb-6 p-4 bg-danger/10 border border-danger/30 rounded-xl text-danger text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {apiError}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Task Name */}
          <div className="flex flex-col gap-2">
            <label htmlFor="task" className="text-text-main text-sm font-medium flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              Task Name
            </label>
            <input
              type="text"
              id="task"
              name="task"
              value={formData.task}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50 ${errors.task ? "border-danger bg-danger/5" : ""}`}
              placeholder="e.g., Street Light Repair - Zone 5"
            />
            {errors.task && <span className="text-danger text-xs">{errors.task}</span>}
          </div>

          {/* Assigned Team */}
          <div className="flex flex-col gap-2">
            <label htmlFor="assigned_team" className="text-text-main text-sm font-medium flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              Assigned Team
            </label>
            <input
              type="text"
              id="assigned_team"
              name="assigned_team"
              value={formData.assigned_team}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50"
              placeholder="e.g., Road Crew Alpha, Electrical Team"
            />
          </div>

          {/* Team Leader and Contact Row */}
          <div className="grid grid-cols-2 gap-4">
            {/* Team Leader */}
            <div className="flex flex-col gap-2">
              <label htmlFor="team_leader" className="text-text-main text-sm font-medium flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                Team Leader <span className="text-text-muted font-normal text-xs">(optional)</span>
              </label>
              <input
                type="text"
                id="team_leader"
                name="team_leader"
                value={formData.team_leader}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50"
                placeholder="e.g., John Smith"
              />
            </div>

            {/* Team Contact */}
            <div className="flex flex-col gap-2">
              <label htmlFor="team_contact" className="text-text-main text-sm font-medium flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                Contact <span className="text-text-muted font-normal text-xs">(optional)</span>
              </label>
              <input
                type="text"
                id="team_contact"
                name="team_contact"
                value={formData.team_contact}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50"
                placeholder="e.g., +254 712 345 678"
              />
            </div>
          </div>

          {/* Priority and Status Row */}
          <div className="grid grid-cols-2 gap-4">
            {/* Priority */}
            <div className="flex flex-col gap-2">
              <label htmlFor="priority" className="text-text-main text-sm font-medium">
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50 cursor-pointer"
              >
                {PRIORITY_OPTIONS.map((priority) => (
                  <option key={priority.value} value={priority.value} className="bg-bg-dark">
                    {priority.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div className="flex flex-col gap-2">
              <label htmlFor="status" className="text-text-main text-sm font-medium">
                Status
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50 cursor-pointer"
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status.value} value={status.value} className="bg-bg-dark">
                    {status.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Due Date */}
          <div className="flex flex-col gap-2">
            <label htmlFor="due_date" className="text-text-main text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              Due Date
            </label>
            <input
              type="date"
              id="due_date"
              name="due_date"
              value={formData.due_date}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50 ${errors.due_date ? "border-danger bg-danger/5" : ""}`}
            />
            {errors.due_date && <span className="text-danger text-xs">{errors.due_date}</span>}
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <label htmlFor="description" className="text-text-main text-sm font-medium">
              Description <span className="text-text-muted font-normal">(optional)</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              disabled={isLoading}
              rows={3}
              className="w-full px-4 py-3 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 disabled:opacity-50 resize-none"
              placeholder="Provide additional details about the maintenance task..."
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 py-3 border border-glass-border rounded-xl text-text-muted text-sm font-medium transition-all duration-200 hover:bg-white/5 hover:text-text-main disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 py-3 bg-primary text-white rounded-xl text-sm font-semibold transition-all duration-200 hover:bg-primary-dark disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Add Task"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
