/** @format */

// CSS removed



"use client";

import { useState, useEffect } from 'react';
import { apiRequest } from '../../../lib/api';

export default function Statistics() {
  const [stats, setStats] = useState([
    { number: "0", label: "Active Maintenance" },
    { number: "0", label: "Bad Roads Reports" },
    { number: "0", label: "Construction Zones" },
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await apiRequest('/api/analytics');
        if (data.metrics) {
          const maintenance = data.metrics.find(m => m.label === "Active Maintenance")?.value || 0;
          const incidents = data.metrics.find(m => m.label === "Total Incidents")?.value || 0;
          const roadWorks = data.metrics.find(m => m.label === "Active Road Works")?.value || 0;

          setStats([
            { number: maintenance.toString(), label: "Active Maintenance" },
            { number: incidents.toString(), label: "Bad Roads Reports" },
            { number: roadWorks.toString(), label: "Construction Zones" },
          ]);
        }
      } catch (err) {
        console.error("Failed to fetch statistics:", err);
      }
    };

    fetchStats();
  }, []);

  return (
    <section className="py-16 bg-bg-dark -mt-16 relative z-20 md:mt-0 md:py-12">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {stats.map((stat, index) => (
            <div className="bg-bg-card backdrop-blur-md border border-glass-border shadow-lg rounded-2xl p-12 px-8 text-center transition-all duration-300 relative overflow-hidden hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.6)] group" key={index}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"></div>
              <div className="relative z-10">
                <div className="text-5xl md:text-4xl font-extrabold bg-gradient-to-br from-primary to-white bg-clip-text text-transparent mb-2 leading-tight">{stat.number}</div>
                <div className="text-text-muted text-lg font-medium">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
