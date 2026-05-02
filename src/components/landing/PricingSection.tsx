import Link from "next/link";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "Free",
    sub: "forever",
    highlight: false,
    features: ["Up to 5 domains", "Expiry alerts", "SSL monitoring", "DNS inspection", "Email notifications"],
    cta: "Start free",
    href: "/signup",
  },
  {
    name: "Growth",
    price: "$9",
    sub: "per month",
    highlight: true,
    features: ["Up to 50 domains", "Everything in Starter", "Webhook alerts", "Bulk CSV import", "Priority support", "Registrar integrations"],
    cta: "Start 14-day trial",
    href: "/signup",
  },
  {
    name: "Pro",
    price: "$29",
    sub: "per month",
    highlight: false,
    features: ["Unlimited domains", "Everything in Growth", "API access", "Team seats (5)", "Custom alert rules", "Audit log"],
    cta: "Start 14-day trial",
    href: "/signup",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-slate-50 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-3">Pricing</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Predictable. No surprises.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map(plan => (
            <div
              key={plan.name}
              className={`rounded-2xl p-7 ${
                plan.highlight
                  ? "bg-slate-900 text-white ring-2 ring-teal-500 shadow-xl shadow-slate-900/20 md:-mt-4 md:pb-11"
                  : "bg-white border border-slate-200"
              }`}
            >
              <p className={`text-xs font-semibold uppercase tracking-widest mb-4 ${plan.highlight ? "text-teal-400" : "text-slate-500"}`}>
                {plan.name}
              </p>
              <div className="flex items-baseline gap-1 mb-1">
                <span className={`text-3xl font-bold tracking-tight ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                  {plan.price}
                </span>
                {plan.price !== "Free" && (
                  <span className={`text-sm ${plan.highlight ? "text-slate-400" : "text-slate-400"}`}>/mo</span>
                )}
              </div>
              <p className={`text-xs mb-6 ${plan.highlight ? "text-slate-400" : "text-slate-400"}`}>{plan.sub}</p>

              <ul className="space-y-3 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.highlight ? "text-teal-400" : "text-teal-600"}`} strokeWidth={2} />
                    <span className={plan.highlight ? "text-slate-300" : "text-slate-600"}>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`block text-center text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors duration-150 ${
                  plan.highlight
                    ? "bg-teal-500 hover:bg-teal-400 text-white"
                    : "bg-slate-900 hover:bg-slate-800 text-white"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
