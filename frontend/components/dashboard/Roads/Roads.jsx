import { useState } from "react";
import { roadNews } from "../../../data/mockData";

export default function Roads() {
  const [filter, setFilter] = useState("All");

  const filteredNews = filter === "All" 
    ? roadNews 
    : roadNews.filter(news => news.type === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case "Critical": return "bg-red-500/20 text-red-400 border-red-500/50";
      case "In Progress": return "bg-blue-500/20 text-blue-400 border-blue-500/50";
      case "Scheduled": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50";
      case "Warning": return "bg-orange-500/20 text-orange-400 border-orange-500/50";
      case "Completed": return "bg-green-500/20 text-green-400 border-green-500/50";
      default: return "bg-white/10 text-white border-white/20";
    }
  };

  return (
    <div className="text-text-main">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Road News</h2>
        <div className="flex gap-2">
          {["All", "Bad Road", "Construction", "Maintenance"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-lg text-sm transition-all duration-300 border ${
                filter === type
                  ? "bg-primary/20 text-primary border-primary"
                  : "bg-white/5 text-text-muted border-transparent hover:bg-white/10"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4">
        {filteredNews.map((news) => (
          <div 
            key={news.id} 
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(news.status)}`}>
                  {news.status}
                </span>
                <span className="text-text-muted text-sm">{news.date}</span>
              </div>
              <span className="text-xs text-text-muted uppercase tracking-wider">{news.type}</span>
            </div>
            
            <h3 className="text-xl font-semibold mb-2">{news.title}</h3>
            <p className="text-text-muted mb-4">{news.description}</p>
            
            <div className="flex items-center gap-2 text-sm text-text-muted">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {news.location}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
