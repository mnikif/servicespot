"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Zap,
  Mail,
  Lock,
  LogOut,
  Crown,
  Save,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PlanBadge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { BottomNav } from "@/components/ui/BottomNav";
import { useAuth } from "@/lib/context/AuthContext";
import type { ServiceType, PrimaryGoal } from "@/types";

const SERVICES: { id: ServiceType; label: string }[] = [
  { id: "detailing", label: "Full Detail" },
  { id: "ceramic_coating", label: "Ceramic Coating" },
  { id: "paint_correction", label: "Paint Correction" },
  { id: "interior_detail", label: "Interior Detail" },
];

const RADIUS_OPTIONS = [5, 10, 15, 25];

const GOAL_OPTIONS: { id: PrimaryGoal; label: string }[] = [
  { id: "residential", label: "Residential" },
  { id: "b2b_referrals", label: "B2B Referrals" },
  { id: "both", label: "Both" },
];

export default function AccountPage() {
  const router = useRouter();
  const { user, isPro, updateProfile, logout } = useAuth();

  const [services, setServices] = useState<ServiceType[]>(user?.services ?? []);
  const [radius, setRadius] = useState(user?.radius_miles ?? 15);
  const [goal, setGoal] = useState<PrimaryGoal>(user?.primary_goal ?? "both");
  const [saved, setSaved] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  function toggleService(s: ServiceType) {
    setServices((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  }

  function handleSave() {
    updateProfile({ services, radius_miles: radius, primary_goal: goal });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <div className="app-page px-4 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black text-white">Account</h1>
        <PlanBadge isPro={isPro} />
      </div>

      {/* Plan card */}
      <Card className="mb-4">
        <div className="flex items-center gap-3 mb-4">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              isPro
                ? "bg-amber-400/10 border border-amber-400/20"
                : "bg-slate-700"
            }`}
          >
            <Crown
              size={18}
              className={isPro ? "text-amber-400" : "text-slate-500"}
            />
          </div>
          <div>
            <p className="font-bold text-white">
              {isPro ? "ServiceSpot Pro" : "Free Plan"}
            </p>
            <p className="text-xs text-slate-500">
              {isPro
                ? "All features unlocked"
                : `${user?.searches_used ?? 0}/${user?.searches_limit ?? 5} searches used this week`}
            </p>
          </div>
        </div>
        {isPro ? (
          <Button variant="secondary" fullWidth size="md">
            Manage Subscription
          </Button>
        ) : (
          <Button
            fullWidth
            size="md"
            onClick={() => setShowUpgradeModal(true)}
          >
            <Zap size={16} />
            Upgrade to Pro — $14.99/mo
          </Button>
        )}
      </Card>

      {/* Service preferences */}
      <Card className="mb-4">
        <h2 className="font-bold text-white mb-4">Service Preferences</h2>

        <div className="mb-4">
          <p className="text-xs font-bold text-slate-400 mb-2">SERVICES OFFERED</p>
          <div className="flex flex-wrap gap-2">
            {SERVICES.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => toggleService(id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium border transition-all ${
                  services.includes(id)
                    ? "bg-amber-400 text-slate-950 border-amber-400"
                    : "bg-slate-700 text-slate-400 border-slate-600 hover:border-slate-500"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <p className="text-xs font-bold text-slate-400 mb-2">SERVICE RADIUS</p>
          <div className="grid grid-cols-4 gap-2">
            {RADIUS_OPTIONS.map((r) => (
              <button
                key={r}
                onClick={() => setRadius(r)}
                className={`py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                  radius === r
                    ? "bg-amber-400/10 border-amber-400 text-white"
                    : "bg-slate-700 border-slate-600 text-slate-400"
                }`}
              >
                {r} mi
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <p className="text-xs font-bold text-slate-400 mb-2">PRIMARY GOAL</p>
          <div className="flex flex-col gap-2">
            {GOAL_OPTIONS.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setGoal(id)}
                className={`px-4 py-3 rounded-xl text-sm font-medium border text-left transition-all ${
                  goal === id
                    ? "bg-amber-400/10 border-amber-400 text-white"
                    : "bg-slate-700 border-slate-600 text-slate-400"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <Button
          fullWidth
          size="md"
          onClick={handleSave}
          variant={saved ? "secondary" : "primary"}
        >
          <Save size={16} />
          {saved ? "Saved!" : "Save Preferences"}
        </Button>
      </Card>

      {/* Account info */}
      <Card className="mb-4">
        <h2 className="font-bold text-white mb-4">Account Info</h2>

        <div className="flex items-center gap-3 mb-4">
          <Mail size={16} className="text-slate-500 shrink-0" />
          <div>
            <p className="text-xs text-slate-500 mb-0.5">Email</p>
            <p className="text-sm text-white">{user?.email ?? "—"}</p>
          </div>
        </div>

        <button className="flex items-center gap-3 text-sm text-amber-400 hover:text-amber-300 transition-colors">
          <Lock size={16} />
          Change password
        </button>
      </Card>

      {/* Danger zone */}
      <Card className="mb-4 border-red-500/20">
        <h2 className="font-bold text-white mb-3">Danger Zone</h2>
        <Button
          variant="danger"
          fullWidth
          size="md"
          onClick={handleLogout}
        >
          <LogOut size={16} />
          Log Out
        </Button>
      </Card>

      {/* Upgrade modal */}
      <Modal
        open={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        title="Upgrade to Pro"
      >
        <div className="text-center py-2">
          <div className="w-16 h-16 rounded-2xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mx-auto mb-4">
            <Crown size={28} className="text-amber-400" />
          </div>
          <p className="text-2xl font-black text-white mb-1">$14.99/month</p>
          <p className="text-slate-400 text-sm mb-6">
            Unlimited searches · AI scripts · Route planner · Territory management
          </p>
          <Button
            fullWidth
            size="lg"
            onClick={() => {
              setShowUpgradeModal(false);
              alert("Stripe checkout coming soon!");
            }}
          >
            <Zap size={16} />
            Start Pro Subscription
          </Button>
          <button
            onClick={() => setShowUpgradeModal(false)}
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
