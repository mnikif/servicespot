"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/context/AuthContext";
import type { ServiceType, PrimaryGoal } from "@/types";

const SERVICES: { id: ServiceType; label: string }[] = [
  { id: "detailing", label: "Full Detail" },
  { id: "ceramic_coating", label: "Ceramic Coating" },
  { id: "paint_correction", label: "Paint Correction" },
  { id: "interior_detail", label: "Interior Detail" },
];

const RADIUS_OPTIONS = [5, 10, 15, 25];

const GOAL_OPTIONS: { id: PrimaryGoal; label: string; desc: string }[] = [
  {
    id: "residential",
    label: "Residential",
    desc: "Homeowners, neighborhoods, driveways",
  },
  {
    id: "b2b_referrals",
    label: "B2B Referrals",
    desc: "Dealerships, fleets, businesses",
  },
  {
    id: "both",
    label: "Both",
    desc: "Mix of residential and business clients",
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { updateProfile } = useAuth();
  const [step, setStep] = useState(1);
  const [services, setServices] = useState<ServiceType[]>(["detailing"]);
  const [radius, setRadius] = useState(15);
  const [goal, setGoal] = useState<PrimaryGoal>("both");

  function toggleService(s: ServiceType) {
    setServices((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  }

  function handleComplete() {
    updateProfile({ services, radius_miles: radius, primary_goal: goal });
    router.push("/dashboard");
  }

  const progressPct = ((step - 1) / 3) * 100;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col px-6 py-8 max-w-sm mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-7 h-7 rounded-lg bg-amber-400 flex items-center justify-center">
          <Zap size={14} className="text-slate-950" />
        </div>
        <span className="font-black text-white">ServiceSpot</span>
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
          <span>Step {step} of 3</span>
          <span>{Math.round(progressPct)}% complete</span>
        </div>
        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-amber-400 rounded-full transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1">
        {step === 1 && (
          <div>
            <h1 className="text-2xl font-black text-white mb-2">
              What services do you offer?
            </h1>
            <p className="text-slate-400 text-sm mb-6">
              Select all that apply. This helps us find the right clients for your business.
            </p>
            <div className="flex flex-wrap gap-3">
              {SERVICES.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => toggleService(id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                    services.includes(id)
                      ? "bg-amber-400 text-slate-950 border-amber-400"
                      : "bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-500"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h1 className="text-2xl font-black text-white mb-2">
              How far do you travel?
            </h1>
            <p className="text-slate-400 text-sm mb-6">
              We&apos;ll only show locations within your service radius.
            </p>
            <div className="space-y-3">
              {RADIUS_OPTIONS.map((r) => (
                <button
                  key={r}
                  onClick={() => setRadius(r)}
                  className={`w-full flex items-center justify-between px-5 py-4 rounded-xl border text-left transition-all ${
                    radius === r
                      ? "bg-amber-400/10 border-amber-400 text-white"
                      : "bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  <span className="font-semibold">{r} miles</span>
                  {radius === r && (
                    <div className="w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-slate-950" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h1 className="text-2xl font-black text-white mb-2">
              What&apos;s your primary goal?
            </h1>
            <p className="text-slate-400 text-sm mb-6">
              This determines the type of locations and scripts we prioritize for you.
            </p>
            <div className="space-y-3">
              {GOAL_OPTIONS.map(({ id, label, desc }) => (
                <button
                  key={id}
                  onClick={() => setGoal(id)}
                  className={`w-full px-5 py-4 rounded-xl border text-left transition-all ${
                    goal === id
                      ? "bg-amber-400/10 border-amber-400"
                      : "bg-slate-800 border-slate-700 hover:border-slate-500"
                  }`}
                >
                  <div className={`font-semibold ${goal === id ? "text-white" : "text-slate-300"}`}>
                    {label}
                  </div>
                  <div className="text-sm text-slate-500 mt-0.5">{desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex gap-3 mt-8">
        {step > 1 && (
          <Button
            variant="secondary"
            size="lg"
            onClick={() => setStep(step - 1)}
          >
            <ArrowLeft size={18} />
          </Button>
        )}
        <Button
          size="lg"
          fullWidth
          onClick={step < 3 ? () => setStep(step + 1) : handleComplete}
          disabled={step === 1 && services.length === 0}
        >
          {step < 3 ? (
            <>
              Next <ArrowRight size={18} />
            </>
          ) : (
            <>Let&apos;s Find Clients <ArrowRight size={18} /></>
          )}
        </Button>
      </div>
    </div>
  );
}
