/** @format */

// CSS removed

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center py-32 px-6 bg-radial-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:50px_50px] [mask-image:radial-gradient(circle_at_center,black_40%,transparent_100%)] pointer-events-none"></div>
      
      <div className="max-w-[1280px] w-full mx-auto text-center relative z-10">
        <div className="max-w-[900px] mx-auto flex flex-col items-center">
          <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary text-sm font-medium mb-8 backdrop-blur-[4px] animate-fade-in">
            Next Generation Infrastructure
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-text-main leading-tight mb-6 tracking-tight animate-fade-in [animation-delay:0.2s] [animation-fill-mode:backwards]">
            Manage Roads <span className="inline-block bg-gradient-to-br from-primary to-white bg-clip-text text-transparent relative">Efficiently</span> and
            Safely
          </h1>
          <p className="text-lg md:text-xl text-text-muted leading-relaxed mb-12 max-w-[700px] animate-fade-in [animation-delay:0.4s] [animation-fill-mode:backwards]">
            Comprehensive road management platform for monitoring,
            maintenance, and safety. Track conditions, manage incidents, and
            ensure optimal road performance with AI-driven insights.
          </p>
          <div className="flex justify-center gap-6 animate-fade-in [animation-delay:0.6s] [animation-fill-mode:backwards] flex-col md:flex-row w-full md:w-auto max-w-[400px] md:max-w-none">
            <button className="btn-primary">Get Started Now</button>
            <button className="btn-secondary">View Demo</button>
          </div>
        </div>
      </div>
    </section>
  );
}
