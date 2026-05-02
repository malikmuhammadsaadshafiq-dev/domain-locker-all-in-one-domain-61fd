import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-slate-950 py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-5">
          Stop tracking renewals in a spreadsheet
        </h2>
        <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Set up your portfolio in under 3 minutes. Free for 5 domains, no card required.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-150 text-sm active:scale-[0.98]"
          >
            Start for free <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-6 py-3 rounded-xl transition-colors duration-150 text-sm border border-slate-700"
          >
            Sign in
          </Link>
        </div>
      </div>
    </section>
  );
}
