import Link from "next/link";
import { Plus } from "lucide-react";
import DomainTable from "@/components/DomainTable";
import { domains } from "@/lib/mock-data";

export default function DomainsPage() {
  const active = domains.filter(d => d.status === "active").length;
  const expiring = domains.filter(d => d.status === "expiring").length;
  const expired = domains.filter(d => d.status === "expired").length;

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Domains</h1>
          <p className="text-sm text-slate-500 mt-1">
            <span className="text-teal-600 font-medium">{active} active</span>
            &nbsp;&middot;&nbsp;
            <span className="text-amber-600 font-medium">{expiring} expiring</span>
            &nbsp;&middot;&nbsp;
            <span className="text-rose-600 font-medium">{expired} expired</span>
          </p>
        </div>
        <Link
          href="/domains/add"
          className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors duration-150 active:scale-[0.98] shrink-0"
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} />
          Add Domain
        </Link>
      </div>

      <DomainTable domains={domains} />
    </div>
  );
}
