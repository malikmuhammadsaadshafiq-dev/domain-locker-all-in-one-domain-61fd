import { daysUntil, cn } from "@/lib/utils";

interface ExpiryBadgeProps {
  expiresAt: string;
  className?: string;
}

export default function ExpiryBadge({ expiresAt, className }: ExpiryBadgeProps) {
  const days = daysUntil(expiresAt);

  const variant =
    days < 0
      ? { label: "Expired", cls: "bg-rose-50 text-rose-700 border-rose-200" }
      : days < 8
      ? { label: `${days}d left`, cls: "bg-rose-50 text-rose-700 border-rose-200" }
      : days < 31
      ? { label: `${days}d left`, cls: "bg-amber-50 text-amber-700 border-amber-200" }
      : days < 91
      ? { label: `${days}d left`, cls: "bg-orange-50 text-orange-700 border-orange-200" }
      : { label: `${Math.floor(days / 30)}mo left`, cls: "bg-teal-50 text-teal-700 border-teal-200" };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border",
        variant.cls,
        className
      )}
    >
      {variant.label}
    </span>
  );
}
