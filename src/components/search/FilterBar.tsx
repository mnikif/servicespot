"use client";
import { cn } from "@/lib/utils";
import type { LocationType } from "@/types";

const FILTER_OPTIONS: { id: LocationType; label: string }[] = [
  { id: "neighborhood", label: "Neighborhoods" },
  { id: "business", label: "Businesses" },
  { id: "high_traffic", label: "High-Traffic" },
];

interface FilterBarProps {
  selected: LocationType[];
  onChange: (types: LocationType[]) => void;
}

export function FilterBar({ selected, onChange }: FilterBarProps) {
  function toggle(id: LocationType) {
    if (selected.includes(id)) {
      onChange(selected.filter((t) => t !== id));
    } else {
      onChange([...selected, id]);
    }
  }

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
      {FILTER_OPTIONS.map(({ id, label }) => {
        const active = selected.includes(id);
        return (
          <button
            key={id}
            onClick={() => toggle(id)}
            className={cn(
              "shrink-0 px-3.5 py-2 rounded-full text-sm font-medium border transition-all",
              active
                ? "bg-amber-400 text-slate-950 border-amber-400"
                : "bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-500"
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
