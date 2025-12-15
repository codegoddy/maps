/** @format */

// CSS removed

const benefits = [
  {
    title: "Reduce Maintenance Time",
    description:
      "Our platform reduces average road maintenance response time by 75%, ensuring faster repairs and better road conditions.",
  },
  {
    title: "Improve Infrastructure",
    description:
      "Stay compliant with automated maintenance tracking, audit trails, and regulatory requirement monitoring.",
  },
  {
    title: "Cost Savings",
    description:
      "Reduce operational costs by up to 60% with predictive maintenance and optimized resource allocation.",
  },
  {
    title: "Better Road Safety",
    description:
      "Promote proactive road safety with real-time condition monitoring and predictive maintenance insights.",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-32 bg-bg-dark relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-text-main mb-6 leading-tight">Why Choose Road Incident?</h2>
          <p className="text-text-muted text-xl max-w-[600px] mx-auto">
            Join thousands of organizations who trust us with their road
            infrastructure management
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div className="bg-bg-card backdrop-blur-md border border-glass-border p-8 rounded-3xl relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-2xl z-10 group" key={index}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.15),transparent_70%)] opacity-0 transition-opacity duration-300 -z-10 group-hover:opacity-100 pointer-events-none"></div>
              <h3 className="text-text-main text-xl font-semibold mb-4">{benefit.title}</h3>
              <p className="text-text-muted leading-relaxed text-lg">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
