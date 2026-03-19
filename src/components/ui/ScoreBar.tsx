import { cn } from "@/lib/utils";
import type { ScoreBreakdown } from "@/types";

interface ScoreBarProps {
  breakdown: ScoreBreakdown;
  className?: string;
}

const METRICS = [
  { key: "income_level" as const, label: "Income Level", weight: 30 },
  {
    key: "business_referral_potential" as const,
    label: "Business Referral",
    weight: 25,
  },
  { key: "vehicle_density" as const, label: "Vehicle Density", weight: 20 },
  { key: "competitor_gap" as const, label: "Competitor Gap", weight: 15 },
  {
    key: "proximity_efficiency" as const,
    label: "Proximity Efficiency",
    weight: 10,
  },
];

function barColor(value: number): string {
  if (value >= 70) return "bg-emerald-500";
  if (value >= 45) return "bg-yellow-400";
  return "bg-red-500";
}

export function ScoreBar({ breakdown, className }: ScoreBarProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {METRICS.map(({ key, label, weight }) => {
        const value = breakdown[key];
        return (
          <div key={key}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm text-slate-300">{label}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">{weight}%</span>
                <span className="text-sm font-bold text-white tabular-nums w-6 text-right">
                  {value}
                </span>
              </div>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-500",
                  barColor(value)
                )}
                style={{ width: `${value}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
