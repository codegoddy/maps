/** @format */

// CSS removed



"use client";

import { useState, useEffect } from 'react';
import { apiRequest } from '../../../lib/api';

export default function Analytics() {
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState({
    incidents: 0,
    maintenance: 0,
    roadWorks: 0,
    prediction: "Loading..."
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await apiRequest('/api/analytics');
        
        // Transform the API response to match our component needs
        if (data.metrics) {
          // Assuming metrics order: Total Incidents, Active Maintenance, Active Road Works, AI Prediction
          const rawMetrics = data.metrics;
          setMetrics({
            incidents: rawMetrics.find(m => m.label === "Total Incidents")?.value || 0,
            maintenance: rawMetrics.find(m => m.label === "Active Maintenance")?.value || 0,
            roadWorks: rawMetrics.find(m => m.label === "Active Road Works")?.value || 0,
            prediction: rawMetrics.find(m => m.label === "AI Prediction")?.value || "Normal"
          });
        }
      } catch (err) {
        console.error("Failed to fetch analytics data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const features = [
    {
      title: "Active Maintenance",
      description: `Currently ${metrics.maintenance} road maintenance projects in progress across the network.`,
    },
    {
      title: "Bad Roads Reports",
      description: `${metrics.incidents} active community reports identifying road conditions requiring attention.`,
    },
    {
      title: "Construction Zones",
      description: `${metrics.roadWorks} major construction and expansion projects currently active.`,
    },
  ];

  return (
    <section className="py-32 bg-bg-dark relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-1/2 h-[60%] bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.05),transparent_70%)] pointer-events-none"></div>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 gap-20 items-center">
          <div className="analytics-info max-w-3xl mx-auto text-center">
            <h2 className="text-5xl md:text-4xl font-bold text-text-main mb-6 leading-tight">Real-time Analytics Dashboard</h2>
            <p className="text-text-muted text-lg leading-relaxed mb-12">
              Monitor road conditions, maintenance progress, and system
              performance with live data visualization. Get instant insights
              into your road infrastructure health and make data-driven
              decisions.
            </p>
            <div className="analytics-features text-left">
              <ol className="list-none p-0 m-0 [counter-reset:feature-counter] grid grid-cols-1 md:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <li className="relative pl-0 mb-0 pt-14 [counter-increment:feature-counter] group" key={index}>
                    <span className="absolute left-0 top-0 w-10 h-10 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center text-primary font-semibold text-base transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:shadow-[0_0_15px_rgba(249,115,22,0.3)] before:content-[counter(feature-counter)]">
                      {index + 1}
                    </span>
                    <h3 className="text-text-main text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-text-muted text-base">{feature.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
