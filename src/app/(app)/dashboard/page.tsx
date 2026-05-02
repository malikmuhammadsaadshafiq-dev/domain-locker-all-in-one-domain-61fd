import { Globe, AlertTriangle, ShieldCheck, TrendingUp } from "lucide-react";
import Link from "next/link";
import StatCard from "@/components/StatCard";
import ExpiryBadge from "@/components/ExpiryBadge";
import HealthScoreRing from "@/components/HealthScoreRing";
import ExpiryChart from "@/components/ExpiryChart";
import { domains } from "@/lib/mock-data";
import { daysUntil } from "@/lib/utils";

const expiringSoon = domains.filter(d => daysUntil(d.expiresAt) <= 90 && daysUntil(d.expiresAt) > 0)
  .sort((a, b) => daysUntil(a.expiresAt) - daysUntil(b.expiresAt));

const avgHealth = Math.round(domains.reduce((sum, d) => sum + d.healthScore, 0) / domains.length);
const sslValid = domains.filter(d => d.ssl.valid).length;

export default function DashboardPage() {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Portfolio Overview</h1>
        <p className="text-sm text-slate-500 mt-1">Your domain health at a glance.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Domains" value={domains.length} icon={Globe} trend={{ value: "2 added this month", positive: true }} />
        <StatCard label="Expiring Soon" value={expiringSoon.length} icon={AlertTriangle}
          iconBg="bg-amber-50" iconColor="text-amber-600"
          trend={{ value: "within 90 days", positive: false }}
        />
        <StatCard label="Avg Health Score" value={avgHealth} icon={TrendingUp}
          trend={{ value: "up 4 pts this week", positive: true }}
        />
        <StatCard label="SSL Valid" value={`${sslValid}/${domains.length}`} icon={ShieldCheck}
          iconBg="bg-teal-50" iconColor="text-teal-600"
        />
      </div>

      {/* Chart + Expiring Soon */}
      <div className="grid lg:grid-cols-[1fr_340px] gap-6 mb-6">
        <ExpiryChart />

        {/* Expiring soon panel */}
        <div className="bg-white rounded-xl border border-slate-200/70 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-800">Expiring Soon</h3>
              <p className="text-xs text-slate-400 mt-0.5">Next 90 days</p>
            </div>
            <Link href="/domains" className="text-xs text-teal-600 hover:text-teal-700 font-semibold">
              View all
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {expiringSoon.length === 0 ? (
              <p className="text-sm text-slate-400 px-5 py-8 text-center">No domains expiring soon.</p>
            ) : (
              expiringSoon.map(domain => (
                <Link key={domain.id} href={`/domains/${domain.id}`} className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 transition-colors group">
                  <HealthScoreRing score={domain.healthScore} size={32} strokeWidth={3} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{domain.name}</p>
                    <p className="text-xs text-slate-400 truncate">{domain.registrar}</p>
                  </div>
                  <ExpiryBadge expiresAt={domain.expiresAt} />
                </Link>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recent domains */}
      <div className="bg-white rounded-xl border border-slate-200/70 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-800">All Domains</h3>
          <Link href="/domains" className="text-xs text-teal-600 hover:text-teal-700 font-semibold">Manage</Link>
        </div>
        <div className="divide-y divide-slate-100">
          {domains.slice(0, 5).map(domain => (
            <Link key={domain.id} href={`/domains/${domain.id}`} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors">
              <Globe className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={1.5} />
              <span className="flex-1 text-sm font-medium text-slate-700 truncate">{domain.name}</span>
              <span className="text-xs text-slate-400 hidden md:block">{domain.registrar}</span>
              <ExpiryBadge expiresAt={domain.expiresAt} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
