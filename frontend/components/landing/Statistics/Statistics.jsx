/** @format */

// CSS removed

const stats = [
  { number: "5,000+", label: "Roads Managed" },
  { number: "300+", label: "Organizations" },
  { number: "99.9%", label: "Uptime" },
];

export default function Statistics() {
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
