const testimonials = [
  {
    quote: "We manage 340 domains across 6 registrars. Domain Locker cut our monthly audit from 4 hours to 8 minutes. That alone justifies the cost.",
    name: "Jesper Lindqvist",
    role: "Infrastructure Lead, Boldworks",
    initials: "JL",
    color: "from-blue-600 to-blue-800",
  },
  {
    quote: "Three domains expired on us before I found this tool. Since then, zero lapses. The 30-day webhook alert is the feature I didn't know I needed.",
    name: "Priya Subramaniam",
    role: "Founder, Axon Digital",
    initials: "PS",
    color: "from-teal-600 to-teal-800",
  },
  {
    quote: "The SSL health score caught a misconfigured cert before our clients noticed. The team dashboard is genuinely beautiful — our ops team actually uses it.",
    name: "Marcos Albrecht",
    role: "CTO, Verdefin Group",
    initials: "MA",
    color: "from-rose-600 to-rose-800",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="reviews" className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-3">Reviews</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Trusted by operators
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div key={t.name} className="bg-slate-50 rounded-2xl p-7 border border-slate-100 flex flex-col">
              <p className="text-slate-700 text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-slate-200">
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
