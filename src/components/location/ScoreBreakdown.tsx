import { ScoreBar } from "@/components/ui/ScoreBar";
import { Card } from "@/components/ui/Card";
import type { Location } from "@/types";

interface ScoreBreakdownProps {
  location: Location;
}

export function ScoreBreakdown({ location }: ScoreBreakdownProps) {
  const ringCircumference = 264; // 2π × 42
  const offset = ringCircumference - (location.opportunity_score / 100) * ringCircumference;
  const ringColor =
    location.opportunity_score >= 70
      ? "#10b981"
      : location.opportunity_score >= 45
        ? "#fbbf24"
        : "#ef4444";

  return (
    <div className="space-y-4">
      {/* Score hero */}
      <div className="flex flex-col items-center py-6">
        <div className="relative w-36 h-36 mb-3">
          <svg
            className="score-ring -rotate-90 w-full h-full"
            style={
              { "--ring-offset": `${offset}px` } as React.CSSProperties
            }
            viewBox="0 0 100 100"
          >
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#1e293b"
              strokeWidth="8"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke={ringColor}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              className="text-4xl font-black tabular-nums"
              style={{ color: ringColor }}
            >
              {location.opportunity_score}
            </span>
            <span className="text-xs text-slate-500 font-medium">/ 100</span>
          </div>
        </div>
        <p className="text-sm font-semibold text-slate-300">Opportunity Score</p>
      </div>

      {/* Score breakdown bars */}
      <Card>
        <h3 className="text-sm font-bold text-white mb-4">Score Breakdown</h3>
        <ScoreBar breakdown={location.score_breakdown} />
        <p className="text-xs text-slate-600 mt-4">
          Weights: Income 30% · B2B 25% · Vehicles 20% · Competitor Gap 15% · Proximity 10%
        </p>
      </Card>
    </div>
  );
}
