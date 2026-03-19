"use client";
import { Lock, Zap } from "lucide-react";
import { Button } from "./Button";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ProGateProps {
  /** Inline blur overlay on top of content */
  inline?: boolean;
  /** Full-page gate (no children) */
  fullPage?: boolean;
  title?: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}

export function ProGate({
  inline = false,
  fullPage = false,
  title = "Pro Feature",
  description = "Upgrade to ServiceSpot Pro to unlock this feature.",
  className,
  children,
}: ProGateProps) {
  if (fullPage) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center min-h-[60vh] text-center px-6",
          className
        )}
      >
        <div className="w-16 h-16 rounded-2xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mb-5">
          <Lock size={28} className="text-amber-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
        <p className="text-slate-400 mb-8 max-w-xs">{description}</p>
        <Link href="/account">
          <Button size="lg">
            <Zap size={18} />
            Upgrade to Pro — $14.99/mo
          </Button>
        </Link>
      </div>
    );
  }

  if (inline) {
    return (
      <div className={cn("relative", className)}>
        {/* blurred content behind */}
        <div className="blur-sm pointer-events-none select-none opacity-50">
          {children}
        </div>
        {/* overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-sm rounded-xl p-4 text-center">
          <Lock size={22} className="text-amber-400 mb-2" />
          <p className="text-sm font-semibold text-white mb-1">{title}</p>
          <p className="text-xs text-slate-400 mb-4">{description}</p>
          <Link href="/account">
            <Button size="sm">
              <Zap size={14} />
              Unlock — $14.99/mo
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return null;
}
