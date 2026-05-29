// ─── EmptyState.jsx ───────────────────────────────────────────────────────────

import { Package } from "lucide-react";

/**
 * <EmptyState
 *   icon={Zap}
 *   title="No active sessions"
 *   desc="Start a rental to see live sessions here"
 *   action={<button onClick={...}>Start Rental</button>}
 * />
 */
export default function EmptyState({
  icon: Icon = Package,
  title = "No data",
  desc  = "",
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-14 text-slate-400">
      <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center">
        <Icon size={28} className="text-slate-400" />
      </div>
      <div className="text-center">
        <p className="font-semibold text-slate-600">{title}</p>
        {desc && <p className="text-sm text-slate-400 mt-1">{desc}</p>}
      </div>
      {action && <div className="mt-1">{action}</div>}
    </div>
  );
}
