// ─── TimerCard.jsx ────────────────────────────────────────────────────────────
// Live session card with real-time ticking duration and running bill.

import { useState, useEffect } from "react";
import { XCircle, Package }    from "lucide-react";
import StatusBadge             from "./StatusBadge";
import { getElapsedSeconds, formatElapsed, calculateBill } from "../utils/timer";
import { formatCurrency }      from "../utils/currency";
import { getInitials, workspaceTypeLabel } from "../utils/helpers";

// ── Sub-components ────────────────────────────────────────────────────────────
const LiveDuration = ({ startTime }) => {
  const [sec, setSec] = useState(getElapsedSeconds(startTime));
  useEffect(() => {
    const t = setInterval(() => setSec(getElapsedSeconds(startTime)), 1000);
    return () => clearInterval(t);
  }, [startTime]);
  return (
    <span className="text-[17px] font-bold text-blue-600 font-mono tabular-nums">
      {formatElapsed(sec)}
    </span>
  );
};

const LiveBill = ({ startTime, rate, addons }) => {
  const [sec, setSec] = useState(getElapsedSeconds(startTime));
  useEffect(() => {
    const t = setInterval(() => setSec(getElapsedSeconds(startTime)), 1000);
    return () => clearInterval(t);
  }, [startTime]);
  const { total } = calculateBill(startTime, rate, addons);
  return (
    <span className="text-[17px] font-bold text-emerald-600">
      {formatCurrency(total)}
    </span>
  );
};

// ── Main component ────────────────────────────────────────────────────────────
/**
 * <TimerCard
 *   session={session}
 *   onEnd={(session) => ...}
 *   onAddAddon={(session) => ...}
 * />
 */
export default function TimerCard({ session, onEnd, onAddAddon }) {
  const { customerName, workspaceName, type, startTime, rate, addons = [] } = session;

  return (
    <div className="bg-white rounded-2xl shadow-sm ring-1 ring-blue-100 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
      {/* Header strip */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-white font-bold text-sm">{workspaceName}</span>
          <span className="text-white/60 text-xs">· {workspaceTypeLabel(type)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-white/70 text-[11px] font-semibold tracking-wide">LIVE</span>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {/* Customer */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-100 to-violet-100 rounded-xl flex items-center justify-center text-blue-700 text-sm font-bold">
            {getInitials(customerName)}
          </div>
          <div>
            <p className="font-semibold text-slate-800 text-sm">{customerName}</p>
            <p className="text-xs text-slate-400">
              Started {new Date(startTime).toLocaleTimeString("en-PH", { hour: "2-digit", minute: "2-digit" })}
            </p>
          </div>
        </div>

        {/* Timer + Bill */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <p className="text-[11px] text-slate-400 mb-0.5 font-medium">DURATION</p>
            <LiveDuration startTime={startTime} />
          </div>
          <div className="bg-emerald-50 rounded-xl p-3 text-center">
            <p className="text-[11px] text-slate-400 mb-0.5 font-medium">CURRENT BILL</p>
            <LiveBill startTime={startTime} rate={rate} addons={addons} />
          </div>
        </div>

        {/* Meta */}
        <div className="flex justify-between text-xs text-slate-500">
          <span>Rate: <b className="text-slate-700">{formatCurrency(rate)}/hr</b></span>
          {addons.length > 0 && (
            <span className="text-blue-600">{addons.length} add-on{addons.length > 1 ? "s" : ""}</span>
          )}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2 pt-0.5">
          <button
            onClick={() => onAddAddon?.(session)}
            className="flex items-center justify-center gap-1.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <Package size={12} /> Add-ons
          </button>
          <button
            onClick={() => onEnd?.(session)}
            className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-600 hover:bg-red-100 transition-colors"
          >
            <XCircle size={12} /> End Session
          </button>
        </div>
      </div>
    </div>
  );
}
