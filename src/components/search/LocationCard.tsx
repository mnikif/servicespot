import Link from "next/link";
import { ChevronRight, Home, Briefcase, Zap } from "lucide-react";
import { ScoreBadge, Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import type { Location, LocationType } from "@/types";
import { locationTypeLabel, tacticLabel } from "@/types";

function TypeIcon({ type }: { type: LocationType }) {
  if (type === "neighborhood") return <Home size={16} className="text-slate-400" />;
  if (type === "business") return <Briefcase size={16} className="text-slate-400" />;
  return <Zap size={16} className="text-slate-400" />;
}

interface LocationCardProps {
  location: Location;
  className?: string;
}

export function LocationCard({ location, className }: LocationCardProps) {
  return (
    <Link href={`/location/${location.id}`}>
      <Card
        padded={false}
        className={cn(
          "flex items-center gap-3 p-4 hover:border-slate-600 active:bg-slate-700/50 transition-colors cursor-pointer",
          location.visited && "opacity-70",
          className
        )}
      >
        <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center shrink-0">
          <TypeIcon type={location.type} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className="text-sm font-semibold text-white truncate">{location.name}</p>
            <ScoreBadge score={location.opportunity_score} />
          </div>
          <div className="flex items-center gap-2">
            <Badge
              label={locationTypeLabel(location.type)}
              color="slate"
            />
            <span className="text-xs text-slate-500">
              {tacticLabel(location.tactic)}
            </span>
            {location.visited && (
              <span className="text-xs text-emerald-400">✓ Visited</span>
            )}
          </div>
          <p className="text-xs text-slate-600 mt-1">{location.distance_miles} mi away</p>
        </div>
        <ChevronRight size={16} className="text-slate-600 shrink-0" />
      </Card>
    </Link>
  );
}
