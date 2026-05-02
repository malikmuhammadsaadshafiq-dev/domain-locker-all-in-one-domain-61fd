"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe, ChevronUp, ChevronDown, ArrowUpDown, RefreshCw } from "lucide-react";
import { Domain } from "@/lib/mock-data";
import { daysUntil, formatDate, cn } from "@/lib/utils";
import ExpiryBadge from "./ExpiryBadge";
import HealthScoreRing from "./HealthScoreRing";

type SortKey = "name" | "expiresAt" | "healthScore" | "registrar";

interface Props { domains: Domain[] }

export default function DomainTable({ domains: initial }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>("expiresAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [filter, setFilter] = useState("");

  const sorted = [...initial]
    .filter(d =>
      d.name.includes(filter.toLowerCase()) ||
      d.registrar.toLowerCase().includes(filter.toLowerCase())
    )
    .sort((a, b) => {
      const m = sortDir === "asc" ? 1 : -1;
      if (sortKey === "name") return m * a.name.localeCompare(b.name);
      if (sortKey === "expiresAt") return m * (daysUntil(a.expiresAt) - daysUntil(b.expiresAt));
      if (sortKey === "healthScore") return m * (a.healthScore - b.healthScore);
      if (sortKey === "registrar") return m * a.registrar.localeCompare(b.registrar);
      return 0;
    });

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  };

  const SortIcon = ({ k }: { k: SortKey }) => {
    if (sortKey !== k) return <ArrowUpDown className="w-3 h-3 text-slate-300" />;
    return sortDir === "asc"
      ? <ChevronUp className="w-3 h-3 text-teal-600" />
      : <ChevronDown className="w-3 h-3 text-teal-600" />;
  };

  const cols: { label: string; key: SortKey }[] = [
    { label: "Domain", key: "name" },
    { label: "Registrar", key: "registrar" },
    { label: "Expires", key: "expiresAt" },
    { label: "Health", key: "healthScore" },
  ];

  return (
    <div>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Filter by name or registrar..."
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="w-full max-w-xs px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 placeholder-slate-400"
        />
      </div>

      <div className="bg-white rounded-xl border border-slate-200/70 overflow-hidden shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              {cols.map(({ label, key }) => (
                <th
                  key={key}
                  className="px-4 py-3 text-left cursor-pointer select-none"
                  onClick={() => toggleSort(key)}
                >
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    {label} <SortIcon k={key} />
                  </div>
                </th>
              ))}
              <th className="px-4 py-3 text-left">
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Auto-renew</span>
              </th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sorted.map(domain => (
              <tr key={domain.id} className="hover:bg-slate-50/70 transition-colors duration-100">
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <Globe className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={1.5} />
                    <span className="font-medium text-slate-800">{domain.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-slate-500 text-sm">{domain.registrar}</td>
                <td className="px-4 py-3.5">
                  <div className="flex flex-col gap-0.5">
                    <ExpiryBadge expiresAt={domain.expiresAt} />
                    <span className="text-xs text-slate-400">{formatDate(domain.expiresAt)}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <HealthScoreRing score={domain.healthScore} size={36} strokeWidth={3} />
                </td>
                <td className="px-4 py-3.5">
                  <div className={cn(
                    "flex items-center gap-1.5 text-xs font-medium",
                    domain.autoRenew ? "text-teal-600" : "text-slate-400"
                  )}>
                    <RefreshCw className="w-3.5 h-3.5" strokeWidth={2} />
                    {domain.autoRenew ? "On" : "Off"}
                  </div>
                </td>
                <td className="px-4 py-3.5 text-right">
                  <Link href={`/domains/${domain.id}`} className="text-xs text-teal-600 hover:text-teal-700 font-semibold">
                    View →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {sorted.length === 0 && (
          <p className="py-12 text-center text-sm text-slate-400">
            No domains match your filter.
          </p>
        )}
      </div>
    </div>
  );
}
