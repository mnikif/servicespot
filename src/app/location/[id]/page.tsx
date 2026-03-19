"use client";
import { useState, use } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Bookmark, CheckCheck, Navigation } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ProGate } from "@/components/ui/ProGate";
import { BottomNav } from "@/components/ui/BottomNav";
import { ScoreBreakdown } from "@/components/location/ScoreBreakdown";
import { ActionScript } from "@/components/location/ActionScript";
import { getMockLocation, getActionScript } from "@/lib/mock-data";
import { useAuth } from "@/lib/context/AuthContext";
import { locationTypeLabel, tacticLabel } from "@/types";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function LocationDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { isPro } = useAuth();
  const location = getMockLocation(id);
  const script = location ? getActionScript(location) : undefined;

  const [visited, setVisited] = useState(location?.visited ?? false);
  const [saved, setSaved] = useState(false);

  if (!location) {
    return (
      <div className="app-page flex flex-col items-center justify-center px-6">
        <p className="text-slate-400 mb-4">Location not found.</p>
        <Link href="/search">
          <Button variant="secondary">Back to Search</Button>
        </Link>
        <BottomNav />
      </div>
    );
  }

  const colorClass =
    location.opportunity_score >= 70
      ? "emerald"
      : location.opportunity_score >= 45
        ? "yellow"
        : "red";

  return (
    <div className="app-page">
      {/* Header */}
      <div className="px-4 pt-6 pb-4">
        <Link
          href="/search"
          className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white text-sm mb-4 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Search
        </Link>

        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-black text-white mb-2">{location.name}</h1>
            <div className="flex flex-wrap items-center gap-2">
              <Badge label={locationTypeLabel(location.type)} color="slate" />
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <MapPin size={12} />
                {location.address}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Score breakdown */}
      <div className="px-4 mb-4">
        <ScoreBreakdown location={location} />
      </div>

      {/* Recommended tactic */}
      <div className="px-4 mb-4">
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4">
          <p className="text-xs font-bold text-slate-400 mb-2">RECOMMENDED TACTIC</p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
              <Navigation size={18} className="text-amber-400" />
            </div>
            <div>
              <p className="font-bold text-white">{tacticLabel(location.tactic)}</p>
              <p className="text-xs text-slate-500">{location.distance_miles} miles away</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Script section */}
      <div className="px-4 mb-4">
        <h2 className="font-bold text-white mb-3">AI Action Script</h2>
        {isPro ? (
          script ? (
            <ActionScript script={script} />
          ) : (
            <p className="text-slate-500 text-sm">No script available for this location type.</p>
          )
        ) : (
          <ProGate
            inline
            title="Unlock Full Action Script"
            description="Upgrade to Pro to see your personalized opener, best time to visit, and what to bring."
          >
            {/* blurred preview */}
            {script && <ActionScript script={script} />}
          </ProGate>
        )}
      </div>

      {/* Action buttons */}
      <div className="px-4 mb-4 flex gap-3">
        <Button
          variant={saved ? "secondary" : "ghost"}
          size="md"
          fullWidth
          onClick={() => setSaved(!saved)}
          className="border border-slate-700"
        >
          <Bookmark size={16} className={saved ? "fill-amber-400 text-amber-400" : ""} />
          {saved ? "Saved" : "Save to Territory"}
        </Button>
        <Button
          variant={visited ? "secondary" : "ghost"}
          size="md"
          fullWidth
          onClick={() => setVisited(!visited)}
          className="border border-slate-700"
        >
          <CheckCheck size={16} className={visited ? "text-emerald-400" : ""} />
          {visited ? "Visited" : "Mark Visited"}
        </Button>
      </div>

      {location.notes && (
        <div className="px-4 mb-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4">
            <p className="text-xs font-bold text-slate-400 mb-1">NOTES</p>
            <p className="text-sm text-slate-300">{location.notes}</p>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
