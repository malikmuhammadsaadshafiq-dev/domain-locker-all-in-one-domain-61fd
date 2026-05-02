import { Globe, ShieldCheck, Bell, Server, BarChart3, Upload } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Unified portfolio view",
    description: "All your domains from every registrar in one sortable table. Filter by status, health score, or registrar instantly.",
    color: "bg-teal-50 text-teal-600",
  },
  {
    icon: Bell,
    title: "Expiry alerts that work",
    description: "Configure email and webhook alerts at custom thresholds — 90, 30, 7, or 1 day before expiry. Never lose a domain to an oversight.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: ShieldCheck,
    title: "SSL health monitoring",
    description: "Track certificate validity across your portfolio. Get notified before SSL lapses and your users notice an insecure warning.",
    color: "bg-teal-50 text-teal-600",
  },
  {
    icon: Server,
    title: "DNS record inspection",
    description: "Browse A, CNAME, MX, and TXT records for any domain without logging into separate registrar dashboards.",
    color: "bg-slate-100 text-slate-600",
  },
  {
    icon: BarChart3,
    title: "Expiry timeline",
    description: "A 12-month chart showing when your domains cluster for renewal. Spot budget spikes months ahead of time.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Upload,
    title: "Bulk CSV import",
    description: "Migrate your full portfolio in one step. Drag in a CSV export from any registrar and we map the fields automatically.",
    color: "bg-rose-50 text-rose-600",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-3">Features</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight max-w-xl">
            Built for the domain-heavy operator
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-100 border border-slate-100 rounded-2xl overflow-hidden">
          {features.map(({ icon: Icon, title, description, color }) => (
            <div key={title} className="bg-white p-8 hover:bg-slate-50/50 transition-colors duration-200">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${color}`}>
                <Icon className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2">{title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
