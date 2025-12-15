import { dashboardStats, liveAlerts, maintenanceTasks, realtimeReports, weatherData } from "../../../data/mockData";
import StatsCard from "../StatsCard/StatsCard";

export default function Overview() {
  return (
    <div className="text-text-main w-full max-w-full overflow-x-hidden">
      
      {/* Live Ticker */}
      <div className="bg-primary/10 border-y border-primary/30 py-2 flex items-center mb-4 overflow-hidden">
        <span className="text-primary font-bold px-2 md:px-4 whitespace-nowrap z-10 bg-bg-dark text-xs md:text-sm">LIVE:</span>
        <div className="animate-marquee whitespace-nowrap flex gap-4 md:gap-8 overflow-hidden w-full">
          {[...liveAlerts, ...liveAlerts].map((alert, idx) => (
            <span key={idx} className="text-xs md:text-sm font-medium text-white/90">{alert}</span>
          ))}
        </div>
      </div>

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
          <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-sm border border-white/10 rounded-xl p-4">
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
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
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

        {/* Map - Full width */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 md:p-6 h-[300px] md:h-[400px] flex flex-col relative group">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-3 md:mb-4 z-10">
            <h3 className="font-semibold text-base md:text-lg">Live Network Status</h3>
            <div className="flex gap-2 text-xs">
              <span className="px-2 py-0.5 bg-green-500/20 text-green-400 rounded border border-green-500/30">Active</span>
              <span className="px-2 py-0.5 bg-red-500/20 text-red-400 rounded border border-red-500/30">Incidents ({realtimeReports.filter(r => r.status === 'New').length})</span>
            </div>
          </div>
          
          <div className="flex-1 rounded-lg bg-black/40 border border-white/5 relative flex items-center justify-center overflow-hidden">
            {/* Mock Map Detail */}
            <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/0,0,2/800x600?access_token=YOUR_TOKEN')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
             {/* Mock Pins */}
             <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
             <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-red-500 rounded-full"></div>
             
             <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
             
             <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-primary/50 rounded-full border border-primary flex items-center justify-center text-[8px] text-white">You</div>

            <p className="z-10 text-white/50 text-xs md:text-sm font-mono text-center px-2">[Interactive Map Module Loading...]</p>
          </div>
        </div>

        {/* Bottom Row: Reports & Tasks (2 columns on md+) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {/* Recent Incident Reports */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
             <h3 className="font-semibold text-sm mb-3">Recent Reports</h3>
             <div className="space-y-3 max-h-[300px] overflow-y-auto">
               {realtimeReports.map(report => (
                 <div key={report.id} className="flex items-start gap-2 border-b border-white/5 pb-2 last:border-0">
                   <div className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                     report.type === 'Accident' ? 'bg-red-500' : 'bg-yellow-500'
                   }`}></div>
                   <div className="min-w-0 flex-1">
                     <p className="text-sm font-medium leading-tight truncate">{report.type} at {report.location}</p>
                     <p className="text-[10px] text-text-muted mt-0.5">{report.timestamp} by {report.user}</p>
                   </div>
                 </div>
               ))}
             </div>
          </div>

          {/* Critical Maintenance Tasks */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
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

      </div>
    </div>
  );
}
