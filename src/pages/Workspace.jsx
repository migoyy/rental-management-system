// ─── Workspace.jsx ────────────────────────────────────────────────────────────

import { useState }     from "react";
import { useNavigate }  from "react-router-dom";
import { Plus, Search, Monitor, Armchair, Lock, Presentation } from "lucide-react";

import StatusBadge from "../components/StatusBadge";
import Modal       from "../components/Modal";
import Loader      from "../components/Loader";
import EmptyState  from "../components/EmptyState";
import { useAppContext }    from "../context/AppContext";
import { useWorkspaces, useCreateWorkspace } from "../hooks/useWorkspace";
import { formatCurrency }  from "../utils/currency";
import { workspaceTypeLabel } from "../utils/helpers";
import { Table2 }  from "lucide-react";

const TYPE_ICON = {
  pc:           Monitor,
  seat:         Armchair,
  shared_table: Table2,
  private_room: Lock,
  meeting_room: Presentation,
};

const STATUS_STYLE = {
  available: { card: "bg-emerald-50 border-emerald-100", icon: "text-emerald-600 bg-emerald-100", dot: "bg-emerald-400" },
  occupied:  { card: "bg-blue-50 border-blue-200",       icon: "text-blue-600 bg-blue-100",       dot: "bg-blue-500"    },
  reserved:  { card: "bg-amber-50 border-amber-100",     icon: "text-amber-600 bg-amber-100",     dot: "bg-amber-400"   },
};

const TYPES  = ["all","pc","seat","shared_table","private_room","meeting_room"];
const STATUS = ["all","available","occupied","reserved"];

export default function Workspace() {
  const navigate  = useNavigate();
  const { addToast } = useAppContext();

  const [statusF, setStatusF] = useState("all");
  const [typeF,   setTypeF]   = useState("all");
  const [search,  setSearch]  = useState("");
  const [showAdd, setShowAdd] = useState(false);

  // Form state
  const [form, setForm] = useState({ name: "", type: "pc", rate: "", location: "", specs: "" });

  const { data: workspaces = [], isLoading } = useWorkspaces();
  const createWS = useCreateWorkspace();

  const counts = STATUS.reduce((acc, s) => {
    acc[s] = s === "all" ? workspaces.length : workspaces.filter((w) => w.status === s).length;
    return acc;
  }, {});

  const filtered = workspaces.filter((w) => {
    if (statusF !== "all" && w.status !== statusF) return false;
    if (typeF   !== "all" && w.type   !== typeF)   return false;
    if (search && !w.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleAdd = async () => {
    if (!form.name || !form.rate) return;
    try {
      await createWS.mutateAsync({ ...form, rate: Number(form.rate), status: "available" });
      addToast(`${form.name} added successfully!`, "success");
      setShowAdd(false);
      setForm({ name: "", type: "pc", rate: "", location: "", specs: "" });
    } catch {
      addToast("Failed to add space.", "error");
    }
  };

  if (isLoading) return <Loader />;

  return (
    <div className="space-y-5">

      {/* ── Controls ──────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-3">

        {/* Search */}
        <div className="relative flex-1 min-w-44">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search spaces…"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Status filter */}
        <div className="flex bg-white rounded-xl border border-slate-200 overflow-hidden">
          {STATUS.map((s) => (
            <button
              key={s}
              onClick={() => setStatusF(s)}
              className={`px-3 py-2.5 text-xs font-semibold border-r border-slate-200 last:border-0 transition-colors
                ${statusF === s ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50"}`}
            >
              {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)} ({counts[s]})
            </button>
          ))}
        </div>

        {/* Type filter */}
        <select
          value={typeF}
          onChange={(e) => setTypeF(e.target.value)}
          className="px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Types</option>
          {Object.entries({ pc: "PC", seat: "Seat", shared_table: "Shared Table", private_room: "Private Room", meeting_room: "Meeting Room" })
            .map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>

        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200"
        >
          <Plus size={14} /> Add Space
        </button>
      </div>

      {/* ── Grid ──────────────────────────────────────────────────────────── */}
      {filtered.length === 0 ? (
        <EmptyState title="No spaces found" desc="Try adjusting your filters" />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {filtered.map((w) => {
            const TI  = TYPE_ICON[w.type]  || Monitor;
            const st  = STATUS_STYLE[w.status] || STATUS_STYLE.available;
            return (
              <div
                key={w.id}
                onClick={() => w.status === "available" && navigate("/new-rental")}
                className={`rounded-2xl p-4 border cursor-pointer hover:shadow-md
                  transition-all duration-200 hover:-translate-y-0.5 ${st.card}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${st.icon}`}>
                    <TI size={17} />
                  </div>
                  <div className={`w-2.5 h-2.5 rounded-full mt-1.5 ${st.dot}`} />
                </div>
                <p className="font-bold text-slate-800 text-sm">{w.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">{workspaceTypeLabel(w.type)}</p>
                <p className="text-xs text-slate-500 mt-1 truncate">{w.specs}</p>
                <p className="text-xs text-slate-400 mt-0.5">{w.location}</p>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/60">
                  <span className="text-xs font-bold text-blue-600">
                    {formatCurrency(w.rate)}<span className="text-slate-400 font-normal">/hr</span>
                  </span>
                  <StatusBadge status={w.status} />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Add Space Modal ───────────────────────────────────────────────── */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Space">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1.5">Space Name *</label>
              <input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g. PC-07"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1.5">Location</label>
              <input
                value={form.location}
                onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                placeholder="e.g. Zone A"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1.5">Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {Object.entries({ pc: "PC", seat: "Seat", shared_table: "Shared Table", private_room: "Private Room", meeting_room: "Meeting Room" })
                  .map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1.5">Rate / Hour (₱) *</label>
              <input
                type="number"
                value={form.rate}
                onChange={(e) => setForm((f) => ({ ...f, rate: e.target.value }))}
                placeholder="30"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1.5">Specs / Description</label>
            <input
              value={form.specs}
              onChange={(e) => setForm((f) => ({ ...f, specs: e.target.value }))}
              placeholder="i7 / 16GB / RTX 3060"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-3 pt-1">
            <button onClick={() => setShowAdd(false)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50">
              Cancel
            </button>
            <button
              onClick={handleAdd}
              disabled={!form.name || !form.rate || createWS.isPending}
              className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {createWS.isPending
                ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : "Add Space"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
