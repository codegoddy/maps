"use client";

import React, { useState } from 'react';

const EmergencyDial = () => {
  const [notification, setNotification] = useState(null);

  const dialCards = [
    {
      title: 'Police',
      number: '999',
      description: 'For crimes in progress or immediate danger.',
      bgClass: 'bg-blue-600',
      borderClass: 'border-blue-500',
      hoverClass: 'hover:shadow-blue-500/30'
    },
    {
      title: 'Fire Station',
      number: '999',
      description: 'For fires and rescue emergencies.',
      bgClass: 'bg-red-600',
      borderClass: 'border-red-500',
      hoverClass: 'hover:shadow-red-500/30'
    },
    {
      title: 'Ambulance / Hospital',
      number: '112',
      description: 'For medical emergencies and accidents.',
      bgClass: 'bg-emerald-600',
      borderClass: 'border-emerald-500',
      hoverClass: 'hover:shadow-emerald-500/30'
    }
  ];

  const handleEmergencyRequest = (card) => {
    // Send notification request for immediate assistance
    const requestData = {
      service: card.title,
      number: card.number,
      timestamp: new Date().toISOString(),
      status: 'urgent',
      message: `Emergency assistance requested: ${card.title}`
    };

    // Here you would typically send this to your backend API
    console.log('Emergency assistance request:', requestData);

    // Show success notification to user
    setNotification({
      type: 'success',
      message: `Emergency notification sent to ${card.title}. Help is on the way!`,
      bgClass: card.bgClass
    });

    // Auto-hide notification after 5 seconds
    setTimeout(() => {
      setNotification(null);
    }, 5000);

    // You can add your API call here, for example:
    // fetch('/api/emergency-request', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(requestData)
    // });
  };

  return (
    <section className="py-20 px-6 relative bg-bg-dark">
      <div className="absolute top-0 left-0 w-full h-full bg-radial-gradient-hero opacity-20 pointer-events-none" />
      
      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 animate-slide-down">
          <div className={`${notification.bgClass} bg-opacity-90 backdrop-blur-md text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-3 min-w-[300px]`}>
            <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <p className="font-medium">{notification.message}</p>
            <button 
              onClick={() => setNotification(null)}
              className="ml-auto hover:bg-white/20 rounded-full p-1 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-white mb-6">
            Emergency Speed Dial
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Quick access to emergency services for road incidents. Tap a card to send an immediate assistance request.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dialCards.map((card, index) => (
            <button
              key={index}
              onClick={() => handleEmergencyRequest(card)}
              className={`flex flex-col items-center justify-center p-8 rounded-3xl border ${card.borderClass} ${card.bgClass} bg-opacity-10 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${card.hoverClass} group cursor-pointer text-center w-full`}
            >
              <h3 className="text-2xl font-bold text-white mb-2">{card.title}</h3>
              <div className="text-4xl font-black text-white mb-4 tracking-wider">{card.number}</div>
              <p className="text-white/80 text-sm font-medium">
                {card.description}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs text-text-muted bg-white/5 inline-block px-4 py-2 rounded-full border border-glass-border">
            Disclaimer: Notification system for demonstration. In production, ensure proper emergency service integration.
          </p>
        </div>
      </div>
    </section>
  );
};

export default EmergencyDial;
