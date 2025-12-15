import { useState } from "react";
import { realtimeReports, analyticsData, weatherData } from "../../../data/mockData";

export default function Reports() {
  const [activeTab, setActiveTab] = useState("realtime");

  return (
    <div className="text-text-main h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Reports Center</h2>
        <div className="bg-white/5 p-1 rounded-lg flex gap-1">
          {["realtime", "analytics", "weather"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md text-sm capitalize transition-all duration-300 ${
                activeTab === tab
                  ? "bg-primary text-white shadow-lg"
                  : "text-text-muted hover:text-white"
              }`}
            >
              {tab === "realtime" ? "Real-Time" : tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Real-Time Reports Tab */}
        {activeTab === "realtime" && (
          <div className="space-y-4">
            {realtimeReports.map((report) => (
              <div key={report.id} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 flex items-center justify-between hover:bg-white/10 transition-all">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    report.type === "Accident" ? "bg-red-500/20 text-red-500" :
                    report.type === "Traffic Jam" ? "bg-orange-500/20 text-orange-500" :
                    "bg-blue-500/20 text-blue-500"
                  }`}>
                    <span className="font-bold text-lg">!</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{report.type}</h4>
                    <p className="text-sm text-text-muted">{report.location} • <span className="text-white/60">{report.timestamp}</span></p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-white/50">Rep. by {report.user}</span>
                  <span className="px-3 py-1 rounded-full text-xs bg-white/10 border border-white/20">{report.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {analyticsData.map((stat, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                <h3 className="text-text-muted text-sm uppercase tracking-wider mb-2">{stat.label}</h3>
                <div className="flex items-end gap-3">
                  <span className={`text-4xl font-bold ${stat.color}`}>{stat.value}</span>
                  <span className="text-sm text-green-400 mb-1">{stat.change}</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full mt-4 overflow-hidden">
                  <div className={`h-full opacity-50 ${
                    stat.color.replace('text-', 'bg-')
                  }`} style={{ width: '70%' }}></div>
                </div>
              </div>
            ))}
            
            <div className="col-span-1 md:col-span-2 bg-white/5 border border-white/10 rounded-xl p-6 mt-4">
              <h3 className="font-semibold mb-4">Traffic Density Heatmap</h3>
              <div className="flex items-center justify-center h-48 bg-white/5 rounded-lg border border-dashed border-white/20 text-text-muted">
                [Visual Map Placeholder]
              </div>
            </div>
          </div>
        )}

        {/* Weather Tab */}
        {activeTab === "weather" && (
          <div className="h-full">
            <div className="bg-gradient-to-br from-blue-600/30 to-purple-600/30 backdrop-blur-md rounded-2xl p-8 border border-white/10 mb-6">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-5xl font-bold mb-2">{weatherData.current.temp}</h2>
                  <p className="text-xl text-white/90">{weatherData.current.condition}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg">Wind: {weatherData.current.wind}</p>
                  <p className="text-lg">Humidity: {weatherData.current.humidity}</p>
                </div>
              </div>
            </div>

            <h3 className="font-semibold text-lg mb-4">3-Day Forecast</h3>
            <div className="grid grid-cols-3 gap-4">
              {weatherData.forecast.map((day, idx) => (
                <div key={idx} className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
                  <p className="text-text-muted mb-2">{day.day}</p>
                  <p className="text-xl font-bold mb-1">{day.temp}</p>
                  <p className="text-sm text-blue-300">{day.condition}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
