import React from 'react';

const EmergencyDial = () => {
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

  return (
    <section className="py-20 px-6 relative bg-bg-dark">
      <div className="absolute top-0 left-0 w-full h-full bg-radial-gradient-hero opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-white mb-6">
            Emergency Speed Dial
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Quick access to emergency services for road incidents. Tap a card to call immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dialCards.map((card, index) => (
            <a
              key={index}
              href={`tel:${card.number}`}
              className={`flex flex-col items-center justify-center p-8 rounded-3xl border ${card.borderClass} ${card.bgClass} bg-opacity-10 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${card.hoverClass} group cursor-pointer text-center no-underline`}
            >
              <h3 className="text-2xl font-bold text-white mb-2">{card.title}</h3>
              <div className="text-4xl font-black text-white mb-4 tracking-wider">{card.number}</div>
              <p className="text-white/80 text-sm font-medium">
                {card.description}
              </p>
            </a>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs text-text-muted bg-white/5 inline-block px-4 py-2 rounded-full border border-glass-border">
            Disclaimer: Information provided for quick reference. Always verify emergency numbers for your specific location.
          </p>
        </div>
      </div>
    </section>
  );
};

export default EmergencyDial;
