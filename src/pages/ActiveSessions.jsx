// ─── ActiveSessions.jsx ───────────────────────────────────────────────────────

import { useState }    from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Check, Zap } from "lucide-react";

import TimerCard  from "../components/TimerCard";
import Modal      from "../components/Modal";
import EmptyState from "../components/EmptyState";
import Loader     from "../components/Loader";

import { useAppContext }     from "../context/AppContext";
import { useActiveSessions, useAddons } from "../hooks/useRentals";
import { useCheckout }       from "../hooks/useBilling";
import { formatCurrency }    from "../utils/currency";
import { calculateBill, getElapsedSeconds, formatElapsed } from "../utils/timer";
import { mockAddons }        from "../data/mockData";

export default function ActiveSessions() {
  const navigate = useNavigate();
  const { addToast } = useAppContext();

  const { data: sessions = [], isLoading } = useActiveSessions();
  const { data: addons   = [] }            = useAddons();
  const checkout = useCheckout();

  // End session modal state
  const [endModal,   setEndModal]   = useState(null);
  const [payMethod,  setPayMethod]  = useState("Cash");
  const [discount,   setDiscount]   = useState(0);

  // Add-on modal state
  const [addonModal, setAddonModal] = useState(null);

  // ── Handlers ─────────────────────────────────────────────────────────────
  const openEnd = (session) => {
    setEndModal(session);
    setPayMethod("Cash");
    setDiscount(0);
  };

  const handleCheckout = async () => {
    try {
      await checkout.mutateAsync({
        rentalId: endModal.id,
        data: {
          paymentMethod:  payMethod,
          discountPercent: discount,
        },
      });
      setEndModal(null);
      addToast("Session ended & payment collected!", "success");
    } catch {
      addToast("Checkout failed. Try again.", "error");
    }
  };

  if (isLoading) return <Loader text="Loading sessions…" />;

  return (
    <div className="space-y-4">

      {/* ── Header bar ────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-sm font-semibold text-slate-600">
            {sessions.length} live session{sessions.length !== 1 ? "s" : ""}
          </span>
        </div>
        <button
          onClick={() => navigate("/new-rental")}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors"
        >
          <Plus size={14} /> New Session
        </button>
      </div>

      {/* ── Session cards ─────────────────────────────────────────────────── */}
      {sessions.length === 0 ? (
        <EmptyState
          icon={Zap}
          title="No active sessions"
          desc="Start a new rental to see live sessions here"
          action={
            <button
              onClick={() => navigate("/new-rental")}
              className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700"
            >
              Start Rental
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {sessions.map((s) => (
            <TimerCard
              key={s.id}
              session={s}
              onEnd={openEnd}
              onAddAddon={(session) => setAddonModal(session)}
            />
          ))}
        </div>
      )}

      {/* ── End Session / Checkout Modal ──────────────────────────────────── */}
      <Modal
        open={!!endModal}
        onClose={() => setEndModal(null)}
        title="End Session & Collect Payment"
      >
        {endModal && (() => {
          const b       = calculateBill(endModal.startTime, endModal.rate, endModal.addons);
          const disc    = b.total * (discount / 100);
          const payable = b.total - disc;

          return (
            <div className="space-y-4">
              {/* Summary */}
              <div className="bg-slate-50 rounded-xl p-4 space-y-2.5">
                {[
                  ["Customer",    endModal.customerName],
                  ["Space",       endModal.workspaceName],
                  ["Duration",    formatElapsed(getElapsedSeconds(endModal.startTime))],
                  ["Rental Cost", formatCurrency(b.rentalCost)],
                  ...(b.addonCost > 0 ? [["Add-ons", formatCurrency(b.addonCost)]] : []),
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-sm">
                    <span className="text-slate-500">{k}</span>
                    <span className="font-semibold text-slate-800">{v}</span>
                  </div>
                ))}

                {discount > 0 && (
                  <div className="flex justify-between text-sm text-emerald-600">
                    <span>Discount ({discount}%)</span>
                    <span className="font-semibold">-{formatCurrency(disc)}</span>
                  </div>
                )}

                <div className="flex justify-between text-base font-bold pt-2 border-t border-slate-200">
                  <span>Total Payable</span>
                  <span className="text-emerald-600">{formatCurrency(payable)}</span>
                </div>
              </div>

              {/* Payment options */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1.5">Payment Method</label>
                  <select
                    value={payMethod}
                    onChange={(e) => setPayMethod(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {["Cash", "GCash", "Maya", "Card"].map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1.5">Discount (%)</label>
                  <input
                    type="number"
                    value={discount}
                    min="0"
                    max="100"
                    onChange={(e) => setDiscount(Math.max(0, Math.min(100, Number(e.target.value))))}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => setEndModal(null)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCheckout}
                  disabled={checkout.isPending}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {checkout.isPending
                    ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    : <Check size={14} />}
                  {checkout.isPending ? "Processing…" : "Collect Payment"}
                </button>
              </div>
            </div>
          );
        })()}
      </Modal>

      {/* ── Add-on Modal ──────────────────────────────────────────────────── */}
      <Modal
        open={!!addonModal}
        onClose={() => setAddonModal(null)}
        title="Add Services / Products"
      >
        <div className="space-y-2.5">
          {(addons.length ? addons : mockAddons).map((a) => (
            <div
              key={a.id}
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 hover:border-blue-200 hover:bg-blue-50/30 transition-colors"
            >
              <div>
                <p className="text-sm font-semibold text-slate-800">{a.name}</p>
                <p className="text-xs text-slate-400 capitalize">{a.category || a.cat}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-blue-600">{formatCurrency(a.price)}</span>
                <button
                  onClick={() => {
                    addToast(`${a.name} added to ${addonModal?.workspaceName}!`, "success");
                    setAddonModal(null);
                  }}
                  className="px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
