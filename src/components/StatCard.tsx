import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: { value: string; positive: boolean };
  iconBg?: string;
  iconColor?: string;
}

export default function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  iconBg = "bg-teal-50",
  iconColor = "text-teal-600",
}: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200/70 p-5 flex items-start justify-between shadow-sm">
      <div>
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">
          {label}
        </p>
        <p className="text-2xl font-semibold text-slate-900 tracking-tight tabular-nums">
          {value}
        </p>
        {trend && (
          <p className={cn("text-xs mt-1.5 font-medium", trend.positive ? "text-teal-600" : "text-rose-500")}>
            {trend.positive ? "+" : ""}{trend.value}
          </p>
        )}
      </div>
      <div className={cn("p-2.5 rounded-lg", iconBg)}>
        <Icon className={cn("w-5 h-5", iconColor)} strokeWidth={1.5} />
      </div>
    </div>
  );
}
