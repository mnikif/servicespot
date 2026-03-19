"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp, MapPin, StickyNote } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge, ScoreBadge } from "@/components/ui/Badge";
import { ProGate } from "@/components/ui/ProGate";
import { BottomNav } from "@/components/ui/BottomNav";
import { useAuth } from "@/lib/context/AuthContext";
import { MOCK_TERRITORIES, MOCK_LOCATIONS } from "@/lib/mock-data";
import Link from "next/link";

type FilterTab = "all" | "visited" | "unvisited" | "high";

export default function TerritoriesPage() {
  const { isPro } = useAuth();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [notes, setNotes] = useState<Record<string, string>>({});

  if (!isPro) {
    return (
      <div className="app-page">
        <div className="px-4 pt-6 pb-4">
          <h1 className="text-2xl font-black text-white mb-1">Territories</h1>
          <p className="text-slate-500 text-sm">Pro feature</p>
        </div>
        <ProGate
          fullPage
          title="Territory Management — Pro Only"
          description="Save and organize locations into territories, track visits, and add notes for each stop."
        />
        <BottomNav />
      </div>
    );
  }

  const TABS: { id: FilterTab; label: string }[] = [
    { id: "all", label: "All" },
    { id: "visited", label: "Visited" },
    { id: "unvisited", label: "Not Visited" },
    { id: "high", label: "High Priority" },
  ];

  return (
    <div className="app-page">
      <div className="px-4 pt-6 pb-4">
        <h1 className="text-2xl font-black text-white mb-1">Territories</h1>
        <p className="text-slate-500 text-sm">{MOCK_TERRITORIES.length} saved territories</p>
      </div>

      {/* Filter tabs */}
      <div className="px-4 mb-4 flex gap-2 overflow-x-auto pb-1">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setFilterTab(id)}
            className={`shrink-0 px-3.5 py-2 rounded-full text-sm font-medium border transition-all ${
              filterTab === id
                ? "bg-amber-400 text-slate-950 border-amber-400"
                : "bg-slate-800 text-slate-400 border-slate-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Territory list */}
      <div className="px-4 space-y-3">
        {MOCK_TERRITORIES.map((territory) => {
          const isExpanded = expandedId === territory.id;
          const locations = territory.location_ids
            .map((id) => MOCK_LOCATIONS.find((l) => l.id === id)!)
            .filter(Boolean)
            .filter((loc) => {
              if (filterTab === "visited") return loc.visited;
              if (filterTab === "unvisited") return !loc.visited;
              if (filterTab === "high") return loc.opportunity_score >= 70;
              return true;
            });

          return (
            <Card key={territory.id} padded={false}>
              {/* Territory header */}
              <button
                className="w-full flex items-center gap-3 p-4 text-left"
                onClick={() => setExpandedId(isExpanded ? null : territory.id)}
              >
                <div
                  className={`w-3 h-3 rounded-full shrink-0 ${
                    territory.color === "amber" ? "bg-amber-400" : "bg-blue-400"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white truncate">{territory.name}</p>
                  <p className="text-xs text-slate-500">
                    {territory.location_ids.length} locations ·{" "}
                    {new Date(territory.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
                {isExpanded ? (
                  <ChevronUp size={16} className="text-slate-400" />
                ) : (
                  <ChevronDown size={16} className="text-slate-400" />
                )}
              </button>

              {/* Expanded location list */}
              {isExpanded && (
                <div className="border-t border-slate-700">
                  {locations.length === 0 ? (
                    <p className="text-sm text-slate-500 px-4 py-4 text-center">
                      No locations match this filter.
                    </p>
                  ) : (
                    locations.map((loc) => (
                      <div key={loc.id} className="border-b border-slate-700/50 last:border-0">
                        <div className="px-4 py-3">
                          <div className="flex items-start gap-2 mb-2">
                            <MapPin size={14} className="text-slate-500 mt-0.5 shrink-0" />
                            <div className="flex-1 min-w-0">
                              <Link href={`/location/${loc.id}`}>
                                <p className="text-sm font-semibold text-white hover:text-amber-400 transition-colors">
                                  {loc.name}
                                </p>
                              </Link>
                              <div className="flex items-center gap-2 mt-1">
                                <ScoreBadge score={loc.opportunity_score} />
                                {loc.visited ? (
                                  <Badge label="Visited" color="emerald" />
                                ) : (
                                  <Badge label="Not visited" color="slate" />
                                )}
                              </div>
                            </div>
                          </div>
                          {/* Notes textarea */}
                          <div className="flex items-start gap-2">
                            <StickyNote size={14} className="text-slate-600 mt-2.5 shrink-0" />
                            <textarea
                              value={notes[loc.id] ?? loc.notes}
                              onChange={(e) =>
                                setNotes((prev) => ({
                                  ...prev,
                                  [loc.id]: e.target.value,
                                }))
                              }
                              placeholder="Add notes…"
                              rows={2}
                              className="flex-1 bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-xs text-slate-300 placeholder:text-slate-600 focus:border-amber-400 focus:outline-none resize-none transition-colors"
                            />
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <BottomNav />
    </div>
  );
}
