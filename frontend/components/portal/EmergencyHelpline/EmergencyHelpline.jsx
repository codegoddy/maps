"use client";

import { useState } from 'react';
import { Phone, Shield, Heart, AlertTriangle, Check, X } from 'lucide-react';

const emergencyServices = [
  {
    id: 'police',
    title: 'Police',
    number: '999',
    description: 'For crimes in progress, accidents, or immediate danger.',
    icon: Shield,
    bgColor: 'from-blue-600 to-blue-700',
    borderColor: 'border-blue-500',
    glowColor: 'hover:shadow-blue-500/30',
  },
  {
    id: 'fire',
    title: 'Fire Station',
    number: '999',
    description: 'For fires, explosions, and rescue emergencies.',
    icon: AlertTriangle,
    bgColor: 'from-red-600 to-red-700',
    borderColor: 'border-red-500',
    glowColor: 'hover:shadow-red-500/30',
  },
  {
    id: 'ambulance',
    title: 'Ambulance / Hospital',
    number: '112',
    description: 'For medical emergencies and accidents.',
    icon: Heart,
    bgColor: 'from-emerald-600 to-emerald-700',
    borderColor: 'border-emerald-500',
    glowColor: 'hover:shadow-emerald-500/30',
  },
];

const safetyTips = [
  "Stay calm and assess the situation before calling.",
  "Know your exact location - use landmarks if needed.",
  "Follow dispatcher instructions carefully.",
  "Don't hang up until told to do so.",
  "Keep emergency numbers saved in your phone.",
  "If safe, move away from traffic or hazards.",
];

export default function EmergencyHelpline() {
  const [notification, setNotification] = useState(null);
  const [recentRequests, setRecentRequests] = useState([]);

  const handleEmergencyRequest = (service) => {
    const request = {
      id: Date.now(),
      service: service.title,
      number: service.number,
      timestamp: new Date().toISOString(),
      status: 'sent',
    };

    // Add to recent requests
    setRecentRequests(prev => [request, ...prev.slice(0, 4)]);

    // Show notification
    setNotification({
      type: 'success',
      service: service.title,
      message: `Emergency notification sent to ${service.title}. Help is on the way!`,
    });

    // Auto-hide after 5 seconds
    setTimeout(() => setNotification(null), 5000);

    // Log for demo
    console.log('Emergency assistance request:', request);
  };

  const formatTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="space-y-6">
      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 animate-slide-down">
          <div className="bg-emerald-600 bg-opacity-95 backdrop-blur-md text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-3 min-w-[320px]">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="font-semibold">{notification.service}</p>
              <p className="text-sm text-white/80">{notification.message}</p>
            </div>
            <button 
              onClick={() => setNotification(null)}
              className="hover:bg-white/20 rounded-full p-1.5 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Emergency Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {emergencyServices.map((service) => {
          const Icon = service.icon;
          return (
            <button
              key={service.id}
              onClick={() => handleEmergencyRequest(service)}
              className={`relative overflow-hidden bg-gradient-to-br ${service.bgColor} ${service.borderColor} border-2 rounded-2xl p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${service.glowColor} group`}
            >
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors"></div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{service.title}</h3>
                <div className="text-3xl font-black text-white/90 mb-3 tracking-wider flex items-center gap-2">
                  <Phone className="w-6 h-6" />
                  {service.number}
                </div>
                <p className="text-white/80 text-sm">{service.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Recent Requests */}
      {recentRequests.length > 0 && (
        <div className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Requests</h3>
          <div className="space-y-3">
            {recentRequests.map((request) => (
              <div 
                key={request.id}
                className="flex items-center justify-between p-3 bg-white/5 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                  <span className="text-white font-medium">{request.service}</span>
                  <span className="text-text-muted text-sm">• {request.number}</span>
                </div>
                <span className="text-text-muted text-sm">{formatTime(request.timestamp)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Safety Tips */}
      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-yellow-400 mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Emergency Safety Tips
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {safetyTips.map((tip, index) => (
            <li key={index} className="flex items-start gap-2 text-text-muted text-sm">
              <span className="text-yellow-400 mt-0.5">•</span>
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Disclaimer */}
      <div className="bg-white/5 border border-glass-border rounded-xl p-4 text-center">
        <p className="text-xs text-text-muted">
          <strong className="text-white">Disclaimer:</strong> This is a demonstration system. In a real emergency, please call your local emergency services directly. The notification system shown here is for demonstration purposes only.
        </p>
      </div>
    </div>
  );
}
