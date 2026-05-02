import Link from "next/link";
import { Lock, Check } from "lucide-react";

const perks = ["Free for up to 5 domains", "Expiry + SSL alerts", "No credit card required"];

export default function SignupPage() {
  return (
    <div className="min-h-[100dvh] bg-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2.5 justify-center mb-8">
          <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
            <Lock className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-slate-900 font-semibold text-base tracking-tight">Domain Locker</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <h1 className="text-xl font-bold text-slate-900 tracking-tight mb-1">Create your account</h1>
          <p className="text-sm text-slate-500 mb-5">Set up your portfolio in under 3 minutes.</p>

          <div className="flex flex-col gap-1.5 mb-6">
            {perks.map(p => (
              <div key={p} className="flex items-center gap-2 text-xs text-slate-500">
                <Check className="w-3.5 h-3.5 text-teal-600 shrink-0" strokeWidth={2.5} />
                {p}
              </div>
            ))}
          </div>

          <form className="space-y-4" action="/dashboard">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Full name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Priya Subramaniam"
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 placeholder-slate-300"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Work email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 placeholder-slate-300"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                placeholder="Min. 8 characters"
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 placeholder-slate-300"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-500 active:scale-[0.99] text-white font-semibold py-2.5 rounded-lg text-sm transition-all duration-150 mt-2"
            >
              Create account
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-slate-500 mt-5">
          Already have an account?{" "}
          <Link href="/login" className="text-teal-600 hover:text-teal-700 font-semibold">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
