import { Clock, Package, MessageSquare, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { ActionScript as ActionScriptType } from "@/types";

interface ActionScriptProps {
  script: ActionScriptType;
}

export function ActionScript({ script }: ActionScriptProps) {
  return (
    <div className="space-y-3">
      {/* Opener */}
      <Card>
        <div className="flex items-start gap-3">
          <MessageSquare size={18} className="text-amber-400 mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-bold text-amber-400 mb-1">YOUR OPENER</p>
            <p className="text-sm text-slate-300 leading-relaxed italic">
              &ldquo;{script.opener}&rdquo;
            </p>
          </div>
        </div>
      </Card>

      {/* Best time */}
      <Card>
        <div className="flex items-start gap-3">
          <Clock size={18} className="text-emerald-400 mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-bold text-emerald-400 mb-1">BEST TIME TO GO</p>
            <p className="text-sm text-white font-medium">{script.best_time}</p>
          </div>
        </div>
      </Card>

      {/* What to bring */}
      <Card>
        <div className="flex items-start gap-3">
          <Package size={18} className="text-blue-400 mt-0.5 shrink-0" />
          <div className="flex-1">
            <p className="text-xs font-bold text-blue-400 mb-2">WHAT TO BRING</p>
            <ul className="space-y-1.5">
              {script.what_to_bring.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle size={14} className="text-blue-400 mt-0.5 shrink-0" />
                  <span className="text-sm text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Talking points */}
      <Card>
        <p className="text-xs font-bold text-slate-400 mb-2">TALKING POINTS</p>
        <ul className="space-y-2">
          {script.talking_points.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <span className="text-amber-400 text-sm font-bold mt-0.5">·</span>
              <span className="text-sm text-slate-300 leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Closing line */}
      <Card className="border-amber-400/20 bg-amber-400/5">
        <p className="text-xs font-bold text-amber-400 mb-1">CLOSING LINE</p>
        <p className="text-sm text-slate-300 leading-relaxed italic">
          &ldquo;{script.closing_line}&rdquo;
        </p>
      </Card>
    </div>
  );
}
