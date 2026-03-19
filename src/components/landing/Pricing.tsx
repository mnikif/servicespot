import Link from "next/link";
import { Check, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";

const FREE_FEATURES = [
  { text: "5 location searches per week", included: true },
  { text: "Opportunity score (top-line only)", included: true },
  { text: "Tactic recommendation", included: true },
  { text: "Full score breakdown", included: false },
  { text: "AI action scripts", included: false },
  { text: "Route planner", included: false },
  { text: "Territory management", included: false },
  { text: "Unlimited searches", included: false },
];

const PRO_FEATURES = [
  { text: "Unlimited location searches", included: true },
  { text: "Full opportunity score breakdown", included: true },
  { text: "AI-generated action scripts", included: true },
  { text: "Route planner (up to 8 stops)", included: true },
  { text: "Territory management", included: true },
  { text: "Priority support", included: true },
  { text: "Export territories to CSV", included: true },
  { text: "Early access to new features", included: true },
];

export function Pricing() {
  return (
    <section id="pricing" className="px-6 py-20">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-white mb-3">
            Simple Pricing
          </h2>
          <p className="text-slate-400">
            Start free, upgrade when you&apos;re ready to scale.
          </p>
        </div>

        <div className="grid gap-4">
          {/* Free Plan */}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-white mb-1">Free</h3>
              <div className="text-3xl font-black text-white">
                $0
                <span className="text-sm font-normal text-slate-400">
                  /month
                </span>
              </div>
            </div>
            <ul className="space-y-2.5 mb-6">
              {FREE_FEATURES.map((f) => (
                <li key={f.text} className="flex items-start gap-2.5">
                  {f.included ? (
                    <Check size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                  ) : (
                    <X size={16} className="text-slate-600 mt-0.5 shrink-0" />
                  )}
                  <span
                    className={`text-sm ${f.included ? "text-slate-300" : "text-slate-600"}`}
                  >
                    {f.text}
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/auth">
              <Button variant="secondary" fullWidth>
                Get Started Free
              </Button>
            </Link>
          </div>

          {/* Pro Plan */}
          <div className="bg-gradient-to-br from-amber-400/10 to-amber-600/5 border border-amber-400/30 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-4 right-4">
              <span className="bg-amber-400 text-slate-950 text-xs font-bold px-2.5 py-1 rounded-full">
                MOST POPULAR
              </span>
            </div>
            <div className="mb-4">
              <h3 className="text-lg font-bold text-white mb-1">Pro</h3>
              <div className="text-3xl font-black text-white">
                $14.99
                <span className="text-sm font-normal text-slate-400">
                  /month
                </span>
              </div>
            </div>
            <ul className="space-y-2.5 mb-6">
              {PRO_FEATURES.map((f) => (
                <li key={f.text} className="flex items-start gap-2.5">
                  <Check size={16} className="text-amber-400 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-300">{f.text}</span>
                </li>
              ))}
            </ul>
            <Link href="/auth">
              <Button fullWidth>
                <Zap size={16} />
                Start Pro Free Trial
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
