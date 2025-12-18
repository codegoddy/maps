"use client";

import { useMemo } from 'react';

export default function NewsCard({ item }) {
  const { title, description, source, category, timestamp, status, location } = item;

  const style = useMemo(() => {
    switch (source) {
      case 'Road':
        return {
          icon: '🛣️',
          borderColor: 'border-blue-500/30',
          bgColor: 'bg-blue-500/5',
          textColor: 'text-blue-400',
          badgeColor: 'bg-blue-500/20'
        };
      case 'Maintenance':
        return {
          icon: '🔧',
          borderColor: 'border-amber-500/30',
          bgColor: 'bg-amber-500/5',
          textColor: 'text-amber-400',
          badgeColor: 'bg-amber-500/20'
        };
      case 'Report':
        return {
          icon: '📢',
          borderColor: 'border-red-500/30',
          bgColor: 'bg-red-500/5',
          textColor: 'text-red-400',
          badgeColor: 'bg-red-500/20'
        };
      default:
        return {
          icon: '📰',
          borderColor: 'border-gray-500/30',
          bgColor: 'bg-gray-500/5',
          textColor: 'text-gray-400',
          badgeColor: 'bg-gray-500/20'
        };
    }
  }, [source]);

  const formattedDate = new Date(timestamp).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });

  return (
    <div className={`backdrop-blur-md rounded-2xl p-6 border transition-all duration-300 hover:scale-[1.01] ${style.borderColor} ${style.bgColor} border-glass-border`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="text-2xl pt-1">{style.icon}</div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${style.badgeColor} ${style.textColor}`}>
                {source}
              </span>
              {category && category !== source && (
                <span className="text-xs text-text-muted border border-glass-border px-2 py-0.5 rounded-full">
                  {category}
                </span>
              )}
            </div>
            <h3 className="text-lg font-bold text-text-main leading-tight">{title}</h3>
          </div>
        </div>
        <div className="text-right shrink-0 ml-4">
          <div className="text-xs text-text-muted font-mono mb-1">{formattedDate}</div>
          <span className={`inline-block px-2 py-1 rounded-md text-xs font-medium border ${style.borderColor} ${style.textColor}`}>
            {status}
          </span>
        </div>
      </div>

      <div className="ml-11">
        {description && (
          <p className="text-text-muted text-sm leading-relaxed mb-3 line-clamp-3">
            {description}
          </p>
        )}
        
        {location && (
          <div className="flex items-center gap-1.5 text-xs text-text-muted/80">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span>{location}</span>
          </div>
        )}
      </div>
    </div>
  );
}
