import { cn } from "@/lib/utils";
import type { ScoreColor } from "@/types";

type BadgeVariant = "score" | "plan" | "type" | "status";

interface ScoreBadgeProps {
  score: number;
  className?: string;
}

interface PlanBadgeProps {
  isPro: boolean;
  className?: string;
}

interface GenericBadgeProps {
  label: string;
  color?: "amber" | "slate" | "emerald" | "red" | "blue" | "yellow";
  className?: string;
}

const scoreColorMap: Record<ScoreColor, string> = {
  emerald: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  yellow: "bg-yellow-400/20 text-yellow-300 border-yellow-400/30",
  red: "bg-red-500/20 text-red-400 border-red-500/30",
};

function getScoreColor(score: number): ScoreColor {
  if (score >= 70) return "emerald";
  if (score >= 45) return "yellow";
  return "red";
}

export function ScoreBadge({ score, className }: ScoreBadgeProps) {
  const color = getScoreColor(score);
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-sm font-bold border tabular-nums",
        scoreColorMap[color],
        className
      )}
    >
      {score}
    </span>
  );
}

export function PlanBadge({ isPro, className }: PlanBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border",
        isPro
          ? "bg-amber-400/20 text-amber-300 border-amber-400/30"
          : "bg-slate-600/50 text-slate-300 border-slate-500/30",
        className
      )}
    >
      {isPro ? "PRO" : "FREE"}
    </span>
  );
}

const colorMap: Record<NonNullable<GenericBadgeProps["color"]>, string> = {
  amber: "bg-amber-400/20 text-amber-300 border-amber-400/30",
  slate: "bg-slate-600/50 text-slate-300 border-slate-500/30",
  emerald: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  red: "bg-red-500/20 text-red-400 border-red-500/30",
  blue: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  yellow: "bg-yellow-400/20 text-yellow-300 border-yellow-400/30",
};

export function Badge({
  label,
  color = "slate",
  className,
}: GenericBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        colorMap[color],
        className
      )}
    >
      {label}
    </span>
  );
}
