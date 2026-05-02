import Link from "next/link";
import { Lock } from "lucide-react";

export default function LandingNav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/8 bg-slate-950/85 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-teal-500 rounded-lg flex items-center justify-center shrink-0">
            <Lock className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-white font-semibold text-sm tracking-tight">Domain Locker</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Features", "Pricing", "Reviews"].map(item => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-slate-400 hover:text-white text-sm transition-colors duration-150"
            >
              {item}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link href="/login" className="text-slate-400 hover:text-white text-sm transition-colors duration-150">
            Sign in
          </Link>
          <Link
            href="/signup"
            className="bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors duration-150"
          >
            Get started
          </Link>
        </div>
      </nav>
    </header>
  );
}
