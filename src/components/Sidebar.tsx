"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Globe, LayoutDashboard, Bell, Settings, Server, Plus, Lock,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/domains", icon: Globe, label: "Domains" },
  { href: "/registrars", icon: Server, label: "Registrars" },
  { href: "/alerts", icon: Bell, label: "Alerts" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 min-h-[100dvh] bg-slate-950 flex flex-col shrink-0 border-r border-slate-800">
      {/* Logo */}
      <div className="px-5 py-[18px] border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-teal-500 rounded-lg flex items-center justify-center shrink-0">
            <Lock className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-white font-semibold text-sm tracking-tight">Domain Locker</span>
        </div>
      </div>

      {/* Add domain CTA */}
      <div className="px-3 pt-4 pb-1">
        <Link
          href="/domains/add"
          className="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold px-3 py-2.5 rounded-lg mb-3 transition-colors duration-150 w-full"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
          Add Domain
        </Link>

        <nav className="space-y-0.5">
          {nav.map(({ href, icon: Icon, label }) => {
            const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href + "/"));
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors duration-150",
                  active
                    ? "bg-slate-800 text-white"
                    : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                )}
              >
                <Icon className={cn("w-4 h-4 shrink-0", active ? "text-teal-400" : "")} strokeWidth={1.5} />
                {label}
                {label === "Alerts" && (
                  <span className="ml-auto bg-rose-500 text-white text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center leading-none">
                    3
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* User profile */}
      <div className="mt-auto px-4 py-4 border-t border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white text-xs font-bold shrink-0">
            MA
          </div>
          <div className="min-w-0">
            <p className="text-white text-xs font-medium truncate">Marcos Albrecht</p>
            <p className="text-slate-500 text-xs">Pro Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
