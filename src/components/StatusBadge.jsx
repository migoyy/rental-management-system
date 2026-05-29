// ─── StatusBadge.jsx ──────────────────────────────────────────────────────────

const BADGE_STYLES = {
  available: { ring: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200", dot: "bg-emerald-500" },
  occupied:  { ring: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",          dot: "bg-blue-500"    },
  reserved:  { ring: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",       dot: "bg-amber-500"   },
  paid:      { ring: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200", dot: "bg-emerald-500" },
  pending:   { ring: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",       dot: "bg-amber-500"   },
  overdue:   { ring: "bg-red-50 text-red-700 ring-1 ring-red-200",             dot: "bg-red-500"     },
  active:    { ring: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200", dot: "bg-emerald-500" },
  inactive:  { ring: "bg-slate-100 text-slate-500 ring-1 ring-slate-200",      dot: "bg-slate-400"   },
  owner:     { ring: "bg-violet-50 text-violet-700 ring-1 ring-violet-200",    dot: "bg-violet-500"  },
  cashier:   { ring: "bg-sky-50 text-sky-700 ring-1 ring-sky-200",             dot: "bg-sky-500"     },
};

const FALLBACK = { ring: "bg-slate-100 text-slate-600", dot: "bg-slate-400" };

/**
 * <StatusBadge status="available" />
 * <StatusBadge status="occupied" />
 * <StatusBadge status="paid" />
 * <StatusBadge status="owner" />
 */
export default function StatusBadge({ status }) {
  const s = status?.toLowerCase();
  const { ring, dot } = BADGE_STYLES[s] || FALLBACK;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${ring}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {s ? s.charAt(0).toUpperCase() + s.slice(1) : "—"}
    </span>
  );
}
