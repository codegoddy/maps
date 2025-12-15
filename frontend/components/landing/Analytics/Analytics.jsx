/** @format */

// CSS removed

const features = [
  {
    title: "Live Data Monitoring",
    description: "Track road conditions and maintenance activities in real-time",
  },
  {
    title: "Performance Metrics",
    description: "Analyze trends and identify areas for improvement",
  },
  {
    title: "Predictive Insights",
    description: "AI-powered predictions for maintenance scheduling",
  },
];

export default function Analytics() {
  return (
    <section className="py-32 bg-bg-dark relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-1/2 h-[60%] bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.05),transparent_70%)] pointer-events-none"></div>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="analytics-info">
            <h2 className="text-5xl md:text-4xl font-bold text-text-main mb-6 leading-tight">Real-time Analytics Dashboard</h2>
            <p className="text-text-muted text-lg leading-relaxed mb-12">
              Monitor road conditions, maintenance progress, and system
              performance with live data visualization. Get instant insights
              into your road infrastructure health and make data-driven
              decisions.
            </p>
            <div className="analytics-features">
              <ol className="list-none p-0 m-0 [counter-reset:feature-counter]">
                {features.map((feature, index) => (
                  <li className="relative pl-14 mb-8 [counter-increment:feature-counter] group" key={index}>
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
          <div className="analytics-chart">
            <div className="bg-bg-card backdrop-blur-md border border-glass-border rounded-3xl p-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] relative overflow-hidden">
               <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              <div className="chart-header">
                <h3 className="text-text-main text-xl font-semibold mb-8">Road Condition Trends</h3>
              </div>
              <div className="relative h-[300px]">
                <div className="absolute inset-0 border-l border-b border-glass-border">
                  <div className="absolute left-0 right-0 h-px bg-glass-border" style={{ top: "20%" }}></div>
                  <div className="absolute left-0 right-0 h-px bg-glass-border" style={{ top: "40%" }}></div>
                  <div className="absolute left-0 right-0 h-px bg-glass-border" style={{ top: "60%" }}></div>
                  <div className="absolute left-0 right-0 h-px bg-glass-border" style={{ top: "80%" }}></div>
                </div>
                <svg className="absolute inset-0 w-full h-full drop-shadow-[0_4px_6px_rgba(249,115,22,0.2)]" viewBox="0 0 400 250" preserveAspectRatio="none">
                  <polyline
                    className="fill-none stroke-[url(#lineGradient)] stroke-[4] stroke-linecap-round stroke-linejoin-round"
                    points="20,200 80,120 140,170 200,60 260,100 320,80 380,110"
                  />
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#f97316" stopOpacity="1" />
                      <stop offset="50%" stopColor="#fb923c" stopOpacity="1" />
                      <stop offset="100%" stopColor="#ea580c" stopOpacity="1" />
                    </linearGradient>
                  </defs>
                  <polygon
                    className="fill-[url(#lineGradient)] opacity-15"
                    points="20,200 80,120 140,170 200,60 260,100 320,80 380,110 380,250 20,250"
                  />
                  <g className="chart-points">
                    {[
                      {cx: 20, cy: 200}, {cx: 80, cy: 120}, {cx: 140, cy: 170},
                      {cx: 200, cy: 60}, {cx: 260, cy: 100}, {cx: 320, cy: 80}, {cx: 380, cy: 110}
                    ].map((point, i) => (
                      <circle 
                        key={i} 
                        className="fill-bg-dark stroke-secondary stroke-[3] transition-all duration-300 hover:r-4 cursor-pointer" 
                        cx={point.cx} 
                        cy={point.cy} 
                        r="6" 
                      />
                    ))}
                  </g>
                </svg>
                <div className="absolute -bottom-6 left-0 right-0 flex justify-between px-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <span key={day} className="text-text-muted text-sm">{day}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
