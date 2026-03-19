import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-24 pb-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl" />

      <div className="relative max-w-md mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 rounded-full px-4 py-1.5 text-amber-300 text-sm font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          Mobile Detailers Only
        </div>

        <h1 className="text-4xl font-black text-white leading-tight mb-4">
          Find Your Next Detailing Client{" "}
          <span className="text-amber-400">Before You Start the Engine</span>
        </h1>

        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
          ServiceSpot ranks every location near you by opportunity score — then
          gives you the exact script to land the job.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/auth">
            <Button size="lg" fullWidth>
              Start Free
              <ArrowRight size={18} />
            </Button>
          </Link>
          <Link href="#how-it-works">
            <Button size="lg" variant="secondary" fullWidth>
              <Play size={16} />
              See How It Works
            </Button>
          </Link>
        </div>

        <p className="text-slate-500 text-sm mt-4">
          Free plan includes 5 searches/week. No credit card required.
        </p>
      </div>
    </section>
  );
}
