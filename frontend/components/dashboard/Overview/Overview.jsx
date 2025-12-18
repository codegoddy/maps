"use client";

import { useState } from "react";
import { dashboardStats, maintenanceTasks, weatherData, userSubmittedReports } from "../../../data/mockData";
import StatsCard from "../StatsCard/StatsCard";
import NetworkMap from "../NetworkMap/NetworkMap";

export default function Overview() {
  const [reports, setReports] = useState(userSubmittedReports);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newReport, setNewReport] = useState({
    title: "",
    type: "Bad Road",
    location: "",
    description: "",
    severity: "Medium"
  });

  const handleAddReport = (e) => {
    e.preventDefault();
    const report = {
      id: reports.length + 1,
      ...newReport,
      submittedBy: "Current User",
      submittedAt: new Date().toLocaleString(),
      status: "Pending Review",
      image: null
    };
    setReports([report, ...reports]);
    setNewReport({
      title: "",
      type: "Bad Road",
      location: "",
      description: "",
      severity: "Medium"
    });
    setShowAddForm(false);
  };

  return (
    <div className="text-text-main w-full max-w-full overflow-x-hidden">
      
      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 px-4 md:px-6">
        {dashboardStats.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            changeType={stat.changeType}
          />
        ))}
      </div>

      {/* Main Content - Stacks vertically, side-by-side on XL screens */}
      <div className="space-y-4 px-4 md:px-6 pb-6">
        
        {/* Top Row: Weather & System Health (2 columns on md+) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {/* Weather Widget */}
          <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between">
               <div>
                 <h3 className="text-xl md:text-2xl font-bold">{weatherData.current.temp}</h3>
                 <p className="text-white/80 text-xs md:text-sm">{weatherData.current.condition}</p>
               </div>
               <div className="text-right text-xs text-text-muted">
                 <div>Wind {weatherData.current.wind}</div>
                 <div>Hum {weatherData.current.humidity}</div>
               </div>
            </div>
          </div>

          {/* System Health */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
             <h3 className="font-semibold text-sm mb-3">System Health</h3>
             <div className="space-y-3">
               <div>
                 <div className="flex justify-between text-xs mb-1">
                   <span>Network</span>
                   <span className="text-green-400">92%</span>
                 </div>
                 <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                   <div className="bg-green-500 h-full w-[92%]"></div>
                 </div>
               </div>
               <div>
                 <div className="flex justify-between text-xs mb-1">
                   <span>Teams</span>
                   <span className="text-yellow-400">68%</span>
                 </div>
                 <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                   <div className="bg-yellow-500 h-full w-[68%]"></div>
                 </div>
               </div>
             </div>
          </div>
        </div>

        {/* Network Map - Full width */}
        <NetworkMap incidentCount={reports.length} />

        {/* Bottom Row: Reports & Tasks (2 columns on md+) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {/* Recent Incident Reports */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
             <h3 className="font-semibold text-sm mb-3">Recent Reports</h3>
             <div className="space-y-3 max-h-[300px] overflow-y-auto">
               {reports.slice(0, 5).map(report => (
                 <div key={report.id} className="flex items-start gap-2 border-b border-white/5 pb-2 last:border-0">
                   <div className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                     report.severity === 'High' ? 'bg-red-500' : report.severity === 'Medium' ? 'bg-yellow-500' : 'bg-blue-500'
                   }`}></div>
                   <div className="min-w-0 flex-1">
                     <p className="text-sm font-medium leading-tight truncate">{report.title}</p>
                     <p className="text-[10px] text-text-muted mt-0.5">{report.submittedAt} by {report.submittedBy}</p>
                   </div>
                 </div>
               ))}
             </div>
          </div>

          {/* Critical Maintenance Tasks */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
            <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span> Priority Tasks
            </h3>
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {maintenanceTasks.filter(t => t.priority === 'High').map(task => (
                <div key={task.id} className="text-sm border-b border-white/5 pb-2 last:border-0">
                  <div className="flex justify-between mb-0.5 items-center gap-2">
                    <span className="font-medium truncate text-xs">{task.task}</span>
                    <span className="text-orange-400 text-[10px] px-1 bg-orange-400/10 rounded whitespace-nowrap">{task.status}</span>
                  </div>
                  <div className="text-text-muted text-[10px]">Due: {task.dueDate}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* New Report Management Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-4">
          
          {/* Add New Report */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                Add New Report
              </h3>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="px-3 py-1 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg text-xs font-medium transition-all"
              >
                {showAddForm ? "Cancel" : "+ New Report"}
              </button>
            </div>

            {showAddForm && (
              <form onSubmit={handleAddReport} className="space-y-3">
                <div>
                  <label className="text-xs text-text-muted mb-1 block">Title</label>
                  <input
                    type="text"
                    required
                    value={newReport.title}
                    onChange={(e) => setNewReport({...newReport, title: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50 transition-all"
                    placeholder="Brief description of the issue"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs text-text-muted mb-1 block">Type</label>
                    <select
                      value={newReport.type}
                      onChange={(e) => setNewReport({...newReport, type: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50 transition-all"
                    >
                      <option value="Bad Road">Bad Road</option>
                      <option value="Safety Hazard">Safety Hazard</option>
                      <option value="Maintenance">Maintenance</option>
                      <option value="Construction">Construction</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-text-muted mb-1 block">Severity</label>
                    <select
                      value={newReport.severity}
                      onChange={(e) => setNewReport({...newReport, severity: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50 transition-all"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-text-muted mb-1 block">Location</label>
                  <input
                    type="text"
                    required
                    value={newReport.location}
                    onChange={(e) => setNewReport({...newReport, location: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50 transition-all"
                    placeholder="Street name, intersection, or landmark"
                  />
                </div>

                <div>
                  <label className="text-xs text-text-muted mb-1 block">Description</label>
                  <textarea
                    required
                    value={newReport.description}
                    onChange={(e) => setNewReport({...newReport, description: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50 transition-all resize-none"
                    rows="3"
                    placeholder="Detailed description of the issue"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/80 text-white font-medium py-2 rounded-lg text-sm transition-all"
                >
                  Submit Report
                </button>
              </form>
            )}

            {!showAddForm && (
              <div className="text-center py-8 text-text-muted">
                <svg className="w-12 h-12 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <p className="text-xs">Click "New Report" to submit an issue</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
