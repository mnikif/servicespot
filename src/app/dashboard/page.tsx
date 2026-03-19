"use client";
import Link from "next/link";
import { Search, ChevronRight, Lightbulb, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScoreBadge, PlanBadge, Badge } from "@/components/ui/Badge";
import { BottomNav } from "@/components/ui/BottomNav";
import { useAuth } from "@/lib/context/AuthContext";
import { getDailyTip } from "@/lib/tips";
import { MOCK_LOCATIONS, MOCK_TERRITORIES } from "@/lib/mock-data";
import { locationTypeLabel } from "@/types";

const RECENT_LOCATION_IDS = ["loc-002", "loc-005", "loc-006"];
const recentLocations = RECENT_LOCATION_IDS.map(
  (id) => MOCK_LOCATIONS.find((l) => l.id === id)!
).filter(Boolean);

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const { user, isPro } = useAuth();
  const dailyTip = getDailyTip();
  const searchesLeft = (user?.searches_limit ?? 5) - (user?.searches_used ?? 0);
  const searchPct = ((user?.searches_used ?? 0) / (user?.searches_limit ?? 5)) * 100;

  return (
    <div className="app-page px-4 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-slate-400 text-sm">{getGreeting()},</p>
          <h1 className="text-2xl font-black text-white">
            {user?.name ?? "Detailer"}
          </h1>
        </div>
        <PlanBadge isPro={isPro} />
      </div>

      {/* Search limit widget (free only) */}
      {!isPro && (
        <Card className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-300">
              Weekly searches
            </span>
            <span className="text-sm font-bold text-white">
              {user?.searches_used ?? 0}/{user?.searches_limit ?? 5}
            </span>
          </div>
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden mb-2">
            <div
              className={`h-full rounded-full transition-all ${
                searchPct >= 80 ? "bg-red-500" : "bg-amber-400"
              }`}
              style={{ width: `${searchPct}%` }}
            />
          </div>
          {searchesLeft <= 1 && (
            <p className="text-xs text-red-400">
              {searchesLeft === 0
                ? "No searches left this week. "
                : "1 search left. "}
              <Link href="/account" className="text-amber-400 font-medium">
                Upgrade to Pro
              </Link>
            </p>
          )}
        </Card>
      )}

      {/* Primary CTA */}
      <Link href="/search" className="block mb-4">
        <Button size="lg" fullWidth className="shadow-lg shadow-amber-400/10">
          <Search size={20} />
          Find Opportunities Near Me
        </Button>
      </Link>

      {/* Daily tip */}
      <Card className="mb-4 border-amber-400/20">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-400/10 flex items-center justify-center shrink-0 mt-0.5">
            <Lightbulb size={16} className="text-amber-400" />
          </div>
          <div>
            <p className="text-xs font-bold text-amber-400 mb-1">DAILY TIP</p>
            <p className="text-sm text-slate-300 leading-relaxed">{dailyTip}</p>
          </div>
        </div>
      </Card>

      {/* Recent Locations */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-white">Recent Locations</h2>
          <Link href="/search" className="text-xs text-amber-400">
            View all
          </Link>
        </div>
        <div className="space-y-2">
          {recentLocations.map((loc) => (
            <Link key={loc.id} href={`/location/${loc.id}`}>
              <Card padded={false} className="flex items-center gap-3 p-3.5 hover:border-slate-600 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-slate-700 flex items-center justify-center shrink-0">
                  <MapPin size={16} className="text-slate-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{loc.name}</p>
                  <p className="text-xs text-slate-500">{locationTypeLabel(loc.type)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <ScoreBadge score={loc.opportunity_score} />
                  <ChevronRight size={16} className="text-slate-600" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Saved Territories */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-white">Saved Territories</h2>
          <Link href="/territories" className="text-xs text-amber-400">
            Manage
          </Link>
        </div>
        {isPro ? (
          <div className="space-y-2">
            {MOCK_TERRITORIES.map((territory) => (
              <Link key={territory.id} href="/territories">
                <Card padded={false} className="flex items-center gap-3 p-3.5 hover:border-slate-600 transition-colors">
                  <div
                    className={`w-3 h-3 rounded-full shrink-0 ${
                      territory.color === "amber" ? "bg-amber-400" : "bg-blue-400"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{territory.name}</p>
                    <p className="text-xs text-slate-500">
                      {territory.location_ids.length} locations
                    </p>
                  </div>
                  <ChevronRight size={16} className="text-slate-600" />
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="text-center py-6">
            <p className="text-slate-500 text-sm mb-3">
              Save and manage territories with Pro
            </p>
            <Link href="/account">
              <Button size="sm" variant="secondary">
                Upgrade to Pro
              </Button>
            </Link>
          </Card>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
