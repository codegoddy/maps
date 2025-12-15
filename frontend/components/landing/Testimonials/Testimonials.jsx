/** @format */

// CSS removed

const testimonials = [
  {
    quote:
      "Road Incident transformed our infrastructure monitoring process. What used to take hours now takes minutes.",
    author: "Sarah Johnson",
    role: "Road Maintenance Manager, City Works Dept",
  },
  {
    quote:
      "The mobile app is incredible. Our field teams can update road conditions instantly, improving our maintenance dramatically.",
    author: "Mike Chen",
    role: "Operations Director, Highway Authority",
  },
  {
    quote:
      "Finally, a management system that actually makes infrastructure planning easier. The automated reports save us countless hours.",
    author: "Emily Rodriguez",
    role: "Infrastructure Manager, Transportation Dept",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 bg-bg-dark relative">
      <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-glass-border to-transparent"></div>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-text-main mb-6">What Our Customers Say</h2>
          <p className="text-text-muted text-lg">Trusted by road management professionals worldwide</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div className="bg-bg-card backdrop-blur-md border border-glass-border rounded-3xl p-10 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-2xl" key={index}>
              <div className="mb-8 relative">
                <p className="text-text-main/90 italic leading-relaxed text-lg">&quot;{testimonial.quote}&quot;</p>
              </div>
              <div className="flex items-center gap-4 pt-6 border-t border-glass-border">
                <div className="flex flex-col">
                  <strong className="text-text-main text-base mb-1">{testimonial.author}</strong>
                  <span className="text-text-muted text-sm">{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
