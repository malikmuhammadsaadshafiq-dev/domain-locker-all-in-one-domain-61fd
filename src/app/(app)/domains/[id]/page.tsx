import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Globe, ShieldCheck, ShieldX, RefreshCw, Server } from "lucide-react";
import { domains } from "@/lib/mock-data";
import { daysUntil, formatDate, cn } from "@/lib/utils";
import ExpiryBadge from "@/components/ExpiryBadge";
import HealthScoreRing from "@/components/HealthScoreRing";

interface Props { params: { id: string } }

const dnsColors: Record<string, string> = {
  A: "bg-teal-50 text-teal-700",
  CNAME: "bg-blue-50 text-blue-700",
  MX: "bg-purple-50 text-purple-700",
  TXT: "bg-slate-100 text-slate-600",
};

export default function DomainDetailPage({ params }: Props) {
  const domain = domains.find(d => d.id === params.id);
  if (!domain) notFound();

  const days = daysUntil(domain.expiresAt);
  const yearsOwned = new Date().getFullYear() - new Date(domain.registeredAt).getFullYear();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      {/* Back + header */}
      <div className="mb-6">
        <Link href="/domains" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-4 transition-colors">
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} /> All domains
        </Link>
        <div className="flex items-start gap-4 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1 flex-wrap">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">{domain.name}</h1>
              <ExpiryBadge expiresAt={domain.expiresAt} />
              <span className={cn(
                "inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded border",
                domain.autoRenew ? "bg-teal-50 text-teal-700 border-teal-200" : "bg-slate-100 text-slate-500 border-slate-200"
              )}>
                <RefreshCw className="w-3 h-3" strokeWidth={2} />
                Auto-renew {domain.autoRenew ? "on" : "off"}
              </span>
            </div>
            <p className="text-sm text-slate-500">Owned for {yearsOwned} {yearsOwned === 1 ? "year" : "years"} &middot; Registered {formatDate(domain.registeredAt)}</p>
          </div>
          <HealthScoreRing score={domain.healthScore} size={56} strokeWidth={5} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* WHOIS / Registrar */}
        <div className="bg-white rounded-xl border border-slate-200/70 p-6 shadow-sm">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Registrar & WHOIS</h2>
          <div className="space-y-3">
            {[
              { label: "Registrar", value: domain.registrar },
              { label: "IP Address", value: domain.ip || "—" },
              { label: "Registered", value: formatDate(domain.registeredAt) },
              { label: "Expires", value: `${formatDate(domain.expiresAt)} (${days > 0 ? `${days}d` : "Expired"})` },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-start justify-between gap-4">
                <span className="text-xs text-slate-400 shrink-0 w-24">{label}</span>
                <span className="text-xs font-medium text-slate-700 text-right">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SSL */}
        <div className="bg-white rounded-xl border border-slate-200/70 p-6 shadow-sm">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">SSL Certificate</h2>
          <div className="flex items-center gap-3 mb-4">
            {domain.ssl.valid
              ? <ShieldCheck className="w-8 h-8 text-teal-600" strokeWidth={1.5} />
              : <ShieldX className="w-8 h-8 text-rose-500" strokeWidth={1.5} />}
            <div>
              <p className={`text-sm font-semibold ${domain.ssl.valid ? "text-teal-700" : "text-rose-600"}`}>
                {domain.ssl.valid ? "Certificate valid" : "Certificate invalid"}
              </p>
              <p className="text-xs text-slate-400">{domain.ssl.issuer || "No issuer found"}</p>
            </div>
          </div>
          {domain.ssl.valid && (
            <div className="space-y-2 pt-3 border-t border-slate-100">
              <div className="flex justify-between">
                <span className="text-xs text-slate-400">Expires</span>
                <span className="text-xs font-medium text-slate-700">{formatDate(domain.ssl.expiresAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-400">Days remaining</span>
                <span className="text-xs font-medium text-slate-700">{daysUntil(domain.ssl.expiresAt)}d</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Nameservers */}
      <div className="bg-white rounded-xl border border-slate-200/70 p-6 shadow-sm mb-6">
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Nameservers</h2>
        {domain.nameservers.length === 0 ? (
          <p className="text-sm text-slate-400">No nameservers configured.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {domain.nameservers.map(ns => (
              <div key={ns} className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                <Server className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} />
                <span className="text-xs font-medium text-slate-600 font-mono">{ns}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* DNS Records */}
      <div className="bg-white rounded-xl border border-slate-200/70 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">DNS Records</h2>
        </div>
        {domain.dnsRecords.length === 0 ? (
          <p className="text-sm text-slate-400 px-6 py-8">No DNS records found.</p>
        ) : (
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                {["Type", "Name", "Value", "TTL"].map(h => (
                  <th key={h} className="px-6 py-3 text-left font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {domain.dnsRecords.map((rec, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-3">
                    <span className={cn("inline-flex px-2 py-0.5 rounded text-xs font-semibold", dnsColors[rec.type] ?? "bg-slate-100 text-slate-600")}>
                      {rec.type}
                    </span>
                  </td>
                  <td className="px-6 py-3 font-mono text-slate-600">{rec.name}</td>
                  <td className="px-6 py-3 font-mono text-slate-700 max-w-[240px] truncate">{rec.value}</td>
                  <td className="px-6 py-3 font-mono text-slate-400">{rec.ttl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
