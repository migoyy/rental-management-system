// ─── NewRental.jsx ────────────────────────────────────────────────────────────

import { useState }    from "react";
import { useNavigate } from "react-router-dom";
import { Check, ChevronRight, Zap, Monitor, Armchair, Lock, Presentation } from "lucide-react";
import { Table2 } from "lucide-react";

import Loader     from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { useAppContext }   from "../context/AppContext";
import { useWorkspaces }  from "../hooks/useWorkspace";
import { useCustomers, useAddons, useCreateRental } from "../hooks/useRentals";
import { formatCurrency } from "../utils/currency";
import { workspaceTypeLabel } from "../utils/helpers";

const TYPE_ICON = {
  pc: Monitor, seat: Armchair, shared_table: Table2,
  private_room: Lock, meeting_room: Presentation,
};

// ── Step indicator ────────────────────────────────────────────────────────────
const StepButton = ({ n, label, active, done, onClick }) => (
  <div
    onClick={done ? onClick : undefined}
    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold flex-1
      transition-all ${done ? "cursor-pointer" : "cursor-default"}
      ${active ? "bg-blue-600 text-white shadow-sm"
        : done  ? "text-emerald-600 bg-emerald-50"
        : "text-slate-400 bg-slate-50"}`}
  >
    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
      ${active ? "bg-white/25" : done ? "bg-emerald-100" : ""}`}>
      {done ? <Check size={11} /> : n}
    </span>
    {label}
  </div>
);

export default function NewRental() {
  const navigate = useNavigate();
  const { addToast } = useAppContext();

  const [step,      setStep]      = useState(1);
  const [custId,    setCustId]    = useState(null);
  const [isNew,     setIsNew]     = useState(false);
  const [newName,   setNewName]   = useState("");
  const [newPhone,  setNewPhone]  = useState("");
  const [wsId,      setWsId]      = useState(null);
  const [selAddons, setSelAddons] = useState([]);

  const { data: workspaces = [], isLoading: loadWS }    = useWorkspaces();
  const { data: customers  = [], isLoading: loadCusts } = useCustomers();
  const { data: addons     = [], isLoading: loadAddons} = useAddons();
  const createRental = useCreateRental();

  const available  = workspaces.filter((w) => w.status === "available");
  const ws         = workspaces.find((w) => w.id === wsId);
  const cust       = customers.find((c) => c.id === custId);
  const custName   = isNew ? newName : cust?.name;
  const TI         = ws ? (TYPE_ICON[ws.type] || Monitor) : Monitor;
  const canStep1   = isNew ? newName.trim().length > 0 : !!custId;
  const canStep2   = !!wsId;

  const handleStart = async () => {
    try {
      await createRental.mutateAsync({
        customerId:    isNew ? null : custId,
        customerName:  custName,
        workspaceId:   wsId,
        workspaceName: ws.name,
        type:          ws.type,
        rate:          ws.rate,
        addons:        selAddons,
      });
      addToast(`Session started — ${ws.name} for ${custName}!`, "success");
      navigate("/sessions");
    } catch {
      addToast("Failed to start session. Try again.", "error");
    }
  };

  if (loadWS || loadCusts || loadAddons) return <Loader />;

  return (
    <div className="max-w-xl mx-auto space-y-4">

      {/* ── Step bar ──────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-1 bg-white rounded-2xl p-2 shadow-sm ring-1 ring-slate-100">
        <StepButton n={1} label="Customer" active={step === 1} done={step > 1} onClick={() => setStep(1)} />
        <ChevronRight size={13} className="text-slate-300 flex-shrink-0" />
        <StepButton n={2} label="Space"    active={step === 2} done={step > 2} onClick={() => setStep(2)} />
        <ChevronRight size={13} className="text-slate-300 flex-shrink-0" />
        <StepButton n={3} label="Confirm"  active={step === 3} done={false} />
      </div>

      <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-6">

        {/* ── STEP 1 — Customer ─────────────────────────────────────────── */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-bold text-slate-800 text-lg">Select Customer</h2>

            {/* Toggle existing / walk-in */}
            <div className="flex gap-2">
              {[["Existing Customer", false], ["Walk-in / New", true]].map(([l, v]) => (
                <button
                  key={l}
                  onClick={() => setIsNew(v)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-colors
                    ${isNew === v
                      ? "bg-blue-600 text-white border-blue-600"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Existing customer list */}
            {!isNew ? (
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {customers.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCustId(c.id)}
                    className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all
                      ${custId === c.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"}`}
                  >
                    <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 text-sm font-bold flex-shrink-0">
                      {c.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800">{c.name}</p>
                      <p className="text-xs text-slate-400">{c.totalVisits} visits · {formatCurrency(c.totalSpent)} total</p>
                    </div>
                    {custId === c.id && <Check size={15} className="text-blue-600 flex-shrink-0" />}
                  </button>
                ))}
              </div>
            ) : (
              /* Walk-in form */
              <div className="space-y-3">
                <input
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="Phone Number (optional)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            <button
              disabled={!canStep1}
              onClick={() => setStep(2)}
              className="w-full bg-blue-600 disabled:opacity-40 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition-colors text-sm"
            >
              Continue →
            </button>
          </div>
        )}

        {/* ── STEP 2 — Space + Add-ons ──────────────────────────────────── */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="font-bold text-slate-800 text-lg">Select Space</h2>

            {available.length === 0 ? (
              <EmptyState title="No available spaces" desc="All spaces are currently occupied or reserved" />
            ) : (
              <div className="grid grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
                {available.map((w) => {
                  const WI = TYPE_ICON[w.type] || Monitor;
                  return (
                    <button
                      key={w.id}
                      onClick={() => setWsId(w.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all
                        ${wsId === w.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-slate-200 hover:border-blue-300 hover:bg-slate-50/50"}`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
                          <WI size={14} className="text-emerald-600" />
                        </div>
                        {wsId === w.id && <Check size={13} className="text-blue-600" />}
                      </div>
                      <p className="text-sm font-bold text-slate-800">{w.name}</p>
                      <p className="text-xs text-slate-400">{workspaceTypeLabel(w.type)}</p>
                      <p className="text-xs font-bold text-blue-600 mt-1.5">{formatCurrency(w.rate)}/hr</p>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Add-ons */}
            <div>
              <p className="text-xs font-bold text-slate-600 uppercase tracking-wide mb-2">
                Add-ons <span className="font-normal text-slate-400 normal-case">(optional)</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {addons.map((a) => {
                  const on = selAddons.find((x) => x.id === a.id);
                  return (
                    <button
                      key={a.id}
                      onClick={() => setSelAddons((s) =>
                        on ? s.filter((x) => x.id !== a.id) : [...s, a]
                      )}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all
                        ${on
                          ? "bg-blue-600 text-white border-blue-600"
                          : "border-slate-200 text-slate-600 hover:border-blue-300"}`}
                    >
                      {a.name}{" "}
                      <span className={on ? "text-blue-200" : "text-slate-400"}>
                        +{formatCurrency(a.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                ← Back
              </button>
              <button
                disabled={!canStep2}
                onClick={() => setStep(3)}
                className="flex-1 py-2.5 rounded-xl bg-blue-600 disabled:opacity-40 text-white text-sm font-semibold hover:bg-blue-700"
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 3 — Confirm ──────────────────────────────────────────── */}
        {step === 3 && ws && (
          <div className="space-y-4">
            <h2 className="font-bold text-slate-800 text-lg">Confirm & Start</h2>

            <div className="bg-slate-50 rounded-2xl p-4 space-y-2.5">
              {/* Space header */}
              <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                  <TI size={17} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">{ws.name}</p>
                  <p className="text-xs text-slate-400">{workspaceTypeLabel(ws.type)} · {ws.location}</p>
                </div>
              </div>

              {/* Summary rows */}
              {[
                ["Customer", custName],
                ["Rate",     `${formatCurrency(ws.rate)}/hr`],
                ["Start",    new Date().toLocaleTimeString("en-PH", { hour: "2-digit", minute: "2-digit" })],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm">
                  <span className="text-slate-500">{k}</span>
                  <span className="font-semibold text-slate-800">{v}</span>
                </div>
              ))}

              {selAddons.map((a) => (
                <div key={a.id} className="flex justify-between text-sm">
                  <span className="text-slate-500">{a.name}</span>
                  <span className="font-semibold text-slate-700">+{formatCurrency(a.price)}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep(2)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                ← Back
              </button>
              <button
                onClick={handleStart}
                disabled={createRental.isPending}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {createRental.isPending
                  ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  : <Zap size={14} />}
                {createRental.isPending ? "Starting…" : "Start Session"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
