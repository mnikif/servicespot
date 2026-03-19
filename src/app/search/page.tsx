"use client";
import { useState, useMemo } from "react";
import { Search, MapPin, AlertTriangle, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { BottomNav } from "@/components/ui/BottomNav";
import { FilterBar } from "@/components/search/FilterBar";
import { LocationCard } from "@/components/search/LocationCard";
import { useAuth } from "@/lib/context/AuthContext";
import { MOCK_LOCATIONS } from "@/lib/mock-data";
import type { LocationType } from "@/types";
import Link from "next/link";

// Mock pin colors for map placeholder
const PIN_COLORS: Record<string, string> = {
  "loc-001": "#10b981",
  "loc-002": "#fbbf24",
  "loc-003": "#fbbf24",
  "loc-004": "#10b981",
  "loc-005": "#fbbf24",
  "loc-006": "#fbbf24",
  "loc-007": "#ef4444",
  "loc-008": "#10b981",
};

export default function SearchPage() {
  const { user, isPro, updateProfile } = useAuth();
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<LocationType[]>([
    "neighborhood",
    "business",
    "high_traffic",
  ]);
  const [radius, setRadius] = useState(15);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [searched, setSearched] = useState(false);

  const searchesUsed = user?.searches_used ?? 0;
  const searchesLimit = user?.searches_limit ?? 5;
  const atLimit = !isPro && searchesUsed >= searchesLimit;
  const nearLimit = !isPro && searchesUsed >= searchesLimit - 1;

  const filteredLocations = useMemo(() => {
    return MOCK_LOCATIONS.filter(
      (loc) =>
        filters.includes(loc.type) && loc.distance_miles <= radius
    ).sort((a, b) => b.opportunity_score - a.opportunity_score);
  }, [filters, radius]);

  function handleSearch() {
    if (atLimit) {
      setShowLimitModal(true);
      return;
    }
    updateProfile({ searches_used: searchesUsed + 1 });
    setSearched(true);
  }

  return (
    <div className="app-page">
      {/* Header */}
      <div className="px-4 pt-6 pb-4">
        <h1 className="text-2xl font-black text-white mb-1">Find Opportunities</h1>
        {!isPro && (
          <p className="text-xs text-slate-500">
            {searchesUsed}/{searchesLimit} searches used this week
          </p>
        )}
      </div>

      {/* Search input */}
      <div className="px-4 mb-3">
        <div className="relative flex gap-2">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter zip code or area name"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-amber-400 focus:outline-none transition-colors"
            />
          </div>
          <Button
            size="md"
            variant="secondary"
            onClick={() => setQuery("Near Me")}
            className="shrink-0 px-3"
          >
            <MapPin size={16} />
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="px-4 mb-3">
        <FilterBar selected={filters} onChange={setFilters} />
      </div>

      {/* Radius slider */}
      <div className="px-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-slate-400">Service radius</span>
          <span className="text-xs font-bold text-white">{radius} miles</span>
        </div>
        <input
          type="range"
          min={1}
          max={25}
          value={radius}
          onChange={(e) => setRadius(Number(e.target.value))}
          className="w-full"
        />
      </div>

      {/* Search button */}
      <div className="px-4 mb-4">
        <Button
          fullWidth
          size="md"
          onClick={handleSearch}
          disabled={atLimit}
        >
          <Search size={16} />
          {atLimit ? "Search Limit Reached" : "Search This Area"}
        </Button>
      </div>

      {/* Limit warning */}
      {nearLimit && !atLimit && (
        <div className="mx-4 mb-4 bg-yellow-400/10 border border-yellow-400/30 rounded-xl px-4 py-3 flex items-start gap-2">
          <AlertTriangle size={16} className="text-yellow-400 mt-0.5 shrink-0" />
          <p className="text-xs text-yellow-300">
            {searchesLimit - searchesUsed} search{searchesLimit - searchesUsed !== 1 ? "es" : ""} left this week.{" "}
            <Link href="/account" className="font-semibold underline">
              Upgrade for unlimited
            </Link>
          </p>
        </div>
      )}

      {/* Map placeholder */}
      <div className="mx-4 mb-4">
        <div className="h-56 bg-slate-800/80 border border-slate-700 rounded-2xl overflow-hidden relative">
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(#475569 1px, transparent 1px), linear-gradient(90deg, #475569 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <MapPin size={24} className="text-slate-500" />
            <p className="text-xs text-slate-500 font-medium">Map Preview</p>
            <p className="text-[10px] text-slate-600">Google Maps connects here</p>
          </div>
          {/* Mock pins legend */}
          <div className="absolute bottom-3 left-3 flex items-center gap-3">
            {[
              { color: "#10b981", label: "High" },
              { color: "#fbbf24", label: "Med" },
              { color: "#ef4444", label: "Low" },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-1">
                <div
                  className="w-2.5 h-2.5 rounded-full border border-white/20"
                  style={{ backgroundColor: color }}
                />
                <span className="text-[10px] text-slate-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Results list */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-white text-sm">
            {searched || true
              ? `${filteredLocations.length} Locations Found`
              : "Enter location to search"}
          </h2>
          <span className="text-xs text-slate-500">Ranked by score</span>
        </div>
        <div className="space-y-2.5">
          {filteredLocations.map((loc) => (
            <LocationCard key={loc.id} location={loc} />
          ))}
        </div>
      </div>

      {/* Upgrade modal */}
      <Modal
        open={showLimitModal}
        onClose={() => setShowLimitModal(false)}
        title="Search Limit Reached"
      >
        <div className="text-center py-2">
          <div className="w-14 h-14 rounded-2xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mx-auto mb-4">
            <Zap size={24} className="text-amber-400" />
          </div>
          <p className="text-slate-400 text-sm mb-6">
            You&apos;ve used all {searchesLimit} free searches this week. Upgrade to Pro for unlimited searches, AI scripts, and route planning.
          </p>
          <Link href="/account" onClick={() => setShowLimitModal(false)}>
            <Button fullWidth size="lg">
              Upgrade to Pro — $14.99/mo
            </Button>
          </Link>
          <button
            onClick={() => setShowLimitModal(false)}
            className="mt-3 text-sm text-slate-500 hover:text-slate-300 transition-colors"
          >
            Maybe later
          </button>
        </div>
      </Modal>

      <BottomNav />
    </div>
  );
}
