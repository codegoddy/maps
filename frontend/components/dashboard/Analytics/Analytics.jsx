
import { systemStats, predictions, monthlyData } from "../../../data/mockData";

export default function Analytics() {
  return (
    <div className="text-text-main">
      <h2 className="text-2xl font-bold mb-6">System Analytics & Predictions</h2>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <h3 className="text-text-muted text-sm uppercase tracking-wider mb-2">{stat.label}</h3>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold text-white">{stat.value}</span>
              <span className={`text-sm py-1 px-2 rounded-lg ${
                stat.status === "positive" ? "bg-green-500/20 text-green-400" :
                stat.status === "negative" ? "bg-red-500/20 text-red-400" :
                "bg-blue-500/20 text-blue-400"
              }`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Chart Area (Mock) */}
        <div className="lg:col-span-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-lg">Annual Repair Volume</h3>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-primary inline-block"></span>
              <span className="text-sm text-text-muted">Completed Repairs</span>
            </div>
          </div>
          
          <div className="h-64 flex items-end justify-between gap-2 px-2">
            {monthlyData.map((value, idx) => (
              <div key={idx} className="w-full bg-primary/20 hover:bg-primary/40 transition-all rounded-t-sm relative group" style={{ height: `${value}%` }}>
                 <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                   {value}
                 </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-xs text-text-muted uppercase">
            {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(m => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>

        {/* AI Predictions Panel */}
        <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 backdrop-blur-sm border border-indigo-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
              </svg>
            </div>
            <h3 className="font-semibold text-lg text-indigo-100">AI Predictive Insights</h3>
          </div>

          <div className="space-y-4">
            {predictions.map((pred, idx) => (
              <div key={idx} className="bg-black/20 rounded-lg p-4 border border-white/5">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-medium text-indigo-200">{pred.region}</span>
                  <span className={`text-xs px-2 py-1 rounded border ${
                    pred.risk === 'High' ? 'bg-red-500/20 text-red-300 border-red-500/30' :
                    pred.risk === 'Medium' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' :
                    'bg-green-500/20 text-green-300 border-green-500/30'
                  }`}>{pred.risk} Risk</span>
                </div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-text-muted">Degradation</span>
                  <span className="text-white">{pred.degradation}</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mb-2">
                  <div className={`h-full ${
                     pred.risk === 'High' ? 'bg-red-500' :
                     pred.risk === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`} style={{ width: pred.degradation }}></div>
                </div>
                <p className="text-xs text-indigo-200/60 mt-2">"{pred.predictedIssue}"</p>
              </div>
            ))}
          </div>

          <button className="w-full mt-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors">
            Generate Full Report
          </button>
        </div>
      </div>
    </div>
  );
}
