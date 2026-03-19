"use client";
import { useState } from "react";
import { Map, Navigation, Clock, CheckSquare, Square } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScoreBadge } from "@/components/ui/Badge";
import { ProGate } from "@/components/ui/ProGate";
import { BottomNav } from "@/components/ui/BottomNav";
import { useAuth } from "@/lib/context/AuthContext";
import { MOCK_LOCATIONS } from "@/lib/mock-data";
import { tacticLabel } from "@/types";

export default function RoutePage() {
  const { isPro } = useAuth();
  const [selected, setSelected] = useState<string[]>([]);
  const [routeBuilt, setRouteBuilt] = useState(false);

  function toggleLocation(id: string) {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < 8
          ? [...prev, id]
          : prev
    );
  }

  const routeLocations = MOCK_LOCATIONS.filter((l) =>
    selected.includes(l.id)
  ).sort((a, b) => b.opportunity_score - a.opportunity_score);

  const estimatedTime = routeLocations.length * 18; // mock 18 min per stop avg

  if (!isPro) {
    return (
      <div className="app-page">
        <div className="px-4 pt-6 pb-4">
          <h1 className="text-2xl font-black text-white mb-1">Route Planner</h1>
          <p className="text-slate-500 text-sm">Pro feature</p>
        </div>
        <ProGate
          fullPage
          title="Route Planner — Pro Only"
          description="Build an optimized multi-stop route from your saved locations and start driving with one tap."
        />
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="app-page">
      <div className="px-4 pt-6 pb-4">
        <h1 className="text-2xl font-black text-white mb-1">Route Planner</h1>
        <p className="text-slate-500 text-sm">Select up to 8 stops</p>
      </div>

      {/* Location checklist */}
      {!routeBuilt && (
        <div className="px-4 space-y-2 mb-4">
          {MOCK_LOCATIONS.map((loc) => {
            const isSelected = selected.includes(loc.id);
            return (
              <Card
                key={loc.id}
                padded={false}
                className={`flex items-center gap-3 p-4 cursor-pointer transition-all ${
                  isSelected ? "border-amber-400/50 bg-amber-400/5" : "hover:border-slate-600"
                }`}
                onClick={() => toggleLocation(loc.id)}
              >
                {isSelected ? (
                  <CheckSquare size={20} className="text-amber-400 shrink-0" />
                ) : (
                  <Square size={20} className="text-slate-600 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{loc.name}</p>
                  <p className="text-xs text-slate-500">{loc.distance_miles} mi · {tacticLabel(loc.tactic)}</p>
                </div>
                <ScoreBadge score={loc.opportunity_score} />
              </Card>
            );
          })}
        </div>
      )}

      {/* Build Route CTA */}
      {!routeBuilt && (
        <div className="px-4 mb-4">
          <Button
            fullWidth
            size="lg"
            disabled={selected.length < 2}
            onClick={() => setRouteBuilt(true)}
          >
            <Map size={18} />
            Build Route ({selected.length} stops)
          </Button>
          {selected.length < 2 && (
            <p className="text-xs text-slate-500 text-center mt-2">
              Select at least 2 locations to build a route
            </p>
          )}
        </div>
      )}

      {/* Route result */}
      {routeBuilt && (
        <div className="px-4">
          <Card className="mb-4">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <p className="text-xs text-slate-400 mb-0.5">Estimated time</p>
                <p className="text-2xl font-black text-white">
                  ~{estimatedTime} min
                </p>
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-400 mb-0.5">Stops</p>
                <p className="text-2xl font-black text-white">
                  {routeLocations.length}
                </p>
              </div>
            </div>
          </Card>

          <div className="space-y-2 mb-4">
            {routeLocations.map((loc, i) => (
              <Card key={loc.id} padded={false} className="flex items-center gap-3 p-4">
                <div className="w-7 h-7 rounded-full bg-amber-400 flex items-center justify-center text-slate-950 text-xs font-black shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{loc.name}</p>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Clock size={12} />
                    ~{Math.round(18 + Math.random() * 10)} min drive
                    <span>·</span>
                    <span>{tacticLabel(loc.tactic)}</span>
                  </div>
                </div>
                <ScoreBadge score={loc.opportunity_score} />
              </Card>
            ))}
          </div>

          <Button fullWidth size="lg" onClick={() => {}}>
            <Navigation size={18} />
            Start Route
          </Button>
          <button
            onClick={() => { setRouteBuilt(false); setSelected([]); }}
            className="w-full text-center text-sm text-slate-500 mt-3 hover:text-slate-300 transition-colors"
          >
            Edit stops
          </button>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
