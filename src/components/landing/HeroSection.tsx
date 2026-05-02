import Link from "next/link";
import { ArrowRight, Globe, ShieldCheck, Bell } from "lucide-react";

const mockDomains = [
  { name: "meridianventures.com", days: "347d", color: "text-teal-400" },
  { name: "fluxboard.io", days: "32d", color: "text-amber-400" },
  { name: "veldt-analytics.com", days: "265d", color: "text-teal-400" },
];

export default function HeroSection() {
  return (
    <section className="min-h-[100dvh] bg-slate-950 hero-grid flex items-center pt-14">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center w-full">

        {/* Left: content */}
        <div>
          <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse-slow" />
            Domain portfolio management
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-white tracking-tight leading-[1.1] mb-5">
            Every domain
            <br />you own —{" "}
            <span className="text-teal-400">under control.</span>
          </h1>

          <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-[420px]">
            Track renewals, monitor SSL health, consolidate registrars, and get alerts before anything expires.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors duration-150 text-sm active:scale-[0.98]"
            >
              Start for free <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-5 py-2.5 rounded-lg transition-colors duration-150 text-sm border border-slate-700"
            >
              View demo
            </Link>
          </div>

          <p className="text-sm text-slate-600">
            Free for up to 5 domains &nbsp;·&nbsp; No credit card required
          </p>
        </div>

        {/* Right: dashboard mock */}
        <div className="relative">
          <div className="bg-slate-900 border border-slate-700/60 rounded-2xl p-5 shadow-2xl shadow-black/40">
            <div className="flex gap-1.5 mb-5">
              {["bg-rose-500/60", "bg-amber-500/60", "bg-teal-500/60"].map(c => (
                <div key={c} className={`w-3 h-3 rounded-full ${c}`} />
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3 mb-5">
              {[{ l: "Domains", v: "47" }, { l: "Expiring", v: "3" }, { l: "Avg Health", v: "86" }].map(s => (
                <div key={s.l} className="bg-slate-800 rounded-xl p-3.5">
                  <p className="text-slate-500 text-xs mb-1">{s.l}</p>
                  <p className="text-white font-semibold text-xl tabular-nums">{s.v}</p>
                </div>
              ))}
            </div>

            <div className="space-y-0">
              {mockDomains.map((d, i) => (
                <div key={d.name} className={`flex items-center justify-between py-3 ${i > 0 ? "border-t border-slate-800" : ""}`}>
                  <div className="flex items-center gap-2.5">
                    <Globe className="w-4 h-4 text-slate-500 shrink-0" strokeWidth={1.5} />
                    <span className="text-slate-300 text-xs font-medium">{d.name}</span>
                  </div>
                  <span className={`text-xs font-semibold tabular-nums ${d.color}`}>{d.days}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Floating badges */}
          <div className="absolute -top-3 -right-3 bg-white rounded-xl p-3 shadow-xl border border-slate-100 hidden lg:block">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-teal-600" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-800">SSL Active</p>
                <p className="text-xs text-slate-400">44 / 47 valid</p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-3 -left-3 bg-white rounded-xl p-3 shadow-xl border border-slate-100 hidden lg:block">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center shrink-0">
                <Bell className="w-4 h-4 text-amber-600" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-800">Alert sent</p>
                <p className="text-xs text-slate-400">fluxboard.io expires in 32d</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
