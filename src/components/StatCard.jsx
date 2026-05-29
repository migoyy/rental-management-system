// ─── StatCard.jsx ─────────────────────────────────────────────────────────────

import { ArrowUp, ArrowDown } from "lucide-react";

const COLOR_MAP = {
  blue:    { bg: "bg-blue-50",    icon: "text-blue-600"    },
  emerald: { bg: "bg-emerald-50", icon: "text-emerald-600" },
  violet:  { bg: "bg-violet-50",  icon: "text-violet-600"  },
  amber:   { bg: "bg-amber-50",   icon: "text-amber-600"   },
  red:     { bg: "bg-red-50",     icon: "text-red-600"     },
  cyan:    { bg: "bg-cyan-50",    icon: "text-cyan-600"    },
  slate:   { bg: "bg-slate-100",  icon: "text-slate-600"   },
};

/**
 * <StatCard
 *   label="Active Sessions"
 *   value={5}
 *   sub="Live right now"
 *   icon={Zap}
 *   color="blue"
 *   trend={12}          // optional — positive = green arrow, negative = red
 * />
 */
export default function StatCard({ label, value, sub, icon: Icon, color = "blue", trend }) {
  const C = COLOR_MAP[color] || COLOR_MAP.blue;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm ring-1 ring-slate-100 hover:shadow-md transition-all duration-200 group">
      <div className="flex items-start justify-between">
        {/* Icon */}
        <div
          className={`w-11 h-11 ${C.bg} rounded-xl flex items-center justify-center
            group-hover:scale-110 transition-transform duration-200`}
        >
          <Icon size={20} className={C.icon} />
        </div>

        {/* Trend badge */}
        {trend != null && (
          <span
            className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full
              ${trend >= 0 ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"}`}
          >
            {trend >= 0 ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>

      <p className="text-2xl font-bold text-slate-800 mt-4 tracking-tight">{value}</p>
      <p className="text-sm font-medium text-slate-500 mt-0.5">{label}</p>
      {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
    </div>
  );
}
