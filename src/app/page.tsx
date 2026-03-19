import Link from "next/link";
import {
  Search,
  Star,
  FileText,
  Navigation,
  MapPin,
  TrendingUp,
  Shield,
  ChevronRight,
  Zap,
} from "lucide-react";
import { Hero } from "@/components/landing/Hero";
import { Pricing } from "@/components/landing/Pricing";
import { Button } from "@/components/ui/Button";

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: Search,
    title: "Search Your Area",
    description:
      "Enter your location or use GPS. Set your service radius and filter by neighborhood, business, or high-traffic zones.",
  },
  {
    step: "02",
    icon: Star,
    title: "See Opportunity Scores",
    description:
      "Every location gets a 0–100 score based on income level, vehicle density, competitor gaps, and more.",
  },
  {
    step: "03",
    icon: FileText,
    title: "Get Your Script",
    description:
      "Pro users receive an AI-generated action script: exact opener, best time to visit, and what to bring.",
  },
  {
    step: "04",
    icon: Navigation,
    title: "Run Your Route",
    description:
      "Build an optimized route with up to 8 stops. Start navigation and work your territory like a pro.",
  },
];

const BENEFITS = [
  {
    icon: MapPin,
    title: "Hyper-Local Intelligence",
    description:
      "Stop guessing where to knock. Every street-level insight is scored so you target the highest-ROI spots first.",
  },
  {
    icon: TrendingUp,
    title: "AI Scripts That Actually Work",
    description:
      "Not generic tips — scripts built for your location type and tactic, tested on real detailers.",
  },
  {
    icon: Shield,
    title: "No Wasted Windshield Time",
    description:
      "Route planning puts your stops in order. You spend more time detailing, less time driving circles.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "I used to just drive around hoping to spot nice cars. Now I know exactly where to go every Saturday morning.",
    name: "Marcus T.",
    city: "Atlanta, GA",
    revenue: "+$1,400/mo",
  },
  {
    quote:
      "The B2B scripts helped me land a fleet account with a local car dealership. Game changer.",
    name: "Priya S.",
    city: "Phoenix, AZ",
    revenue: "+$2,200/mo",
  },
  {
    quote:
      "I can't believe how accurate the opportunity scores are. My highest-scoring neighborhoods converted at nearly 1 in 3 doors.",
    name: "Derek W.",
    city: "Dallas, TX",
    revenue: "+$900/mo",
  },
];

export default function LandingPage() {
  return (
    <div className="bg-slate-950 min-h-screen">
      {/* Sticky Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-amber-400 flex items-center justify-center">
              <Zap size={14} className="text-slate-950" />
            </div>
            <span className="font-black text-white text-lg">ServiceSpot</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth">
              <Button variant="ghost" size="sm">
                Log In
              </Button>
            </Link>
            <Link href="/auth">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <Hero />

      {/* How It Works */}
      <section id="how-it-works" className="px-6 py-20 bg-slate-900/50">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-white mb-3">How It Works</h2>
            <p className="text-slate-400">From search to first knock in under 2 minutes.</p>
          </div>
          <div className="space-y-4">
            {HOW_IT_WORKS.map(({ step, icon: Icon, title, description }) => (
              <div key={step} className="flex gap-4 bg-slate-800 border border-slate-700 rounded-2xl p-5">
                <div className="shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
                    <Icon size={20} className="text-amber-400" />
                  </div>
                </div>
                <div>
                  <div className="text-xs text-amber-400 font-bold mb-1">STEP {step}</div>
                  <h3 className="font-bold text-white mb-1">{title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="px-6 py-20">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-white mb-3">Built for Detailers</h2>
            <p className="text-slate-400">Everything you need, nothing you don&apos;t.</p>
          </div>
          <div className="space-y-4">
            {BENEFITS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-slate-800 border border-slate-700 rounded-2xl p-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">{title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <Pricing />

      {/* Testimonials */}
      <section className="px-6 py-20 bg-slate-900/50">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-white mb-3">Real Detailers, Real Results</h2>
          </div>
          <div className="space-y-4">
            {TESTIMONIALS.map(({ quote, name, city, revenue }) => (
              <div key={name} className="bg-slate-800 border border-slate-700 rounded-2xl p-5">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">&ldquo;{quote}&rdquo;</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white">{name}</div>
                    <div className="text-xs text-slate-500">{city}</div>
                  </div>
                  <div className="text-emerald-400 text-sm font-bold">{revenue}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-4">Ready to Find Your Next Client?</h2>
          <p className="text-slate-400 mb-8">
            Join 1,000+ mobile detailers who use ServiceSpot to grow their business every week.
          </p>
          <Link href="/auth">
            <Button size="lg" fullWidth>
              Start Free Today
              <ChevronRight size={18} />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-6 py-8">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-md bg-amber-400 flex items-center justify-center">
              <Zap size={12} className="text-slate-950" />
            </div>
            <span className="font-black text-white">ServiceSpot</span>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-4">
            <Link href="#" className="hover:text-slate-300 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-slate-300 transition-colors">Terms</Link>
            <Link href="#" className="hover:text-slate-300 transition-colors">Support</Link>
            <Link href="/auth" className="hover:text-slate-300 transition-colors">Sign In</Link>
          </div>
          <p className="text-xs text-slate-600">© 2026 ServiceSpot. Built for mobile detailers.</p>
        </div>
      </footer>
    </div>
  );
}
