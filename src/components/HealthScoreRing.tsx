import { healthColor } from "@/lib/utils";

interface HealthScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
}

export default function HealthScoreRing({
  score,
  size = 64,
  strokeWidth = 5,
  showLabel = true,
}: HealthScoreRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(score / 100, 1)) * circumference;
  const gap = circumference - progress;
  const color = healthColor(score);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        width={size}
        height={size}
        style={{ transform: "rotate(-90deg)" }}
        aria-label={`Health score: ${score}`}
      >
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="#e2e8f0" strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={`${progress} ${gap}`}
          strokeLinecap="round"
          style={{ transition: "stroke-dasharray 0.4s ease" }}
        />
      </svg>
      {showLabel && (
        <span
          className="absolute font-semibold text-slate-800 tabular-nums"
          style={{ fontSize: Math.max(size * 0.22, 10) }}
        >
          {score}
        </span>
      )}
    </div>
  );
}
