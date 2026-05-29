// ─── Dashboard.jsx ────────────────────────────────────────────────────────────

import { useNavigate }       from "react-router-dom";
import { ChevronRight, Zap, CheckCircle2, DollarSign, AlertCircle } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";

import StatCard    from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import Loader      from "../components/Loader";

import { useWorkspaces }    from "../hooks/useWorkspace";
import { useActiveSessions } from "../hooks/useRentals";
import { useBillingHistory } from "../hooks/useBilling";

import { mockRevenueWeekly, mockSpaceUsage } from "../data/mockData";
import { formatCurrency }   from "../utils/currency";
import { calculateBill }    from "../utils/timer";
import { getInitials, workspaceTypeLabel } from "../utils/helpers";

// ── Custom Tooltip ────────────────────────────────────────────────────────────
const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white rounded-xl shadow-xl border border-slate-100 px-3 py-2.5 text-xs">
      <p className="font-semibold text-slate-600 mb-1">{label}</p>
      <p className="font-bold text-blue-600">{formatCurrency(payload[0].value)}</p>
    </div>
  );
};

export default function Dashboard() {
  const navigate = useNavigate();

  const { data: workspaces = [], isLoading: loadingWS }      = useWorkspaces();
  const { data: sessions   = [], isLoading: loadingSessions } = useActiveSessions();
  const { data: billing    = [], isLoading: loadingBilling }  = useBillingHistory();

  const available = workspaces.filter((w) => w.status === "available").length;
  const occupied  = workspaces.filter((w) => w.status === "occupied").length;
  const revenue   = billing
    .filter((b) => b.status === "paid")
    .reduce((sum, b) => sum + b.amount, 0);
  const pending   = billing.filter((b) => b.status === "pending").length;

  if (loadingWS || loadingSessions || loadingBilling) return <Loader />;

  return (
    <div className="space-y-5">

      {/* ── Stat cards ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Active Sessions"
          value={sessions.length}
          sub="Live right now"
          icon={Zap}
          color="blue"
          trend={12}
        />
        <StatCard
          label="Available Spaces"
          value={available}
          sub={`${occupied} currently occupied`}
          icon={CheckCircle2}
          color="emerald"
        />
        <StatCard
          label="Collected Today"
          value={formatCurrency(revenue)}
          sub="Jan 22, 2025"
          icon={DollarSign}
          color="violet"
          trend={8}
        />
        <StatCard
          label="Pending Bills"
          value={pending}
          sub="Needs attention"
          icon={AlertCircle}
          color="amber"
        />
      </div>

      {/* ── Charts row ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Revenue area chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm ring-1 ring-slate-100">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-slate-800">Weekly Revenue</h3>
              <p className="text-xs text-slate-400 mt-0.5">Jan 16–22, 2025</p>
            </div>
            <span className="text-xs bg-blue-50 text-blue-600 font-semibold px-3 py-1.5 rounded-full">
              This Week
            </span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={mockRevenueWeekly}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}    />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="d" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `₱${v / 1000}k`} />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="v" stroke="#3b82f6" strokeWidth={2.5} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Space mix donut */}
        <div className="bg-white rounded-2xl p-5 shadow-sm ring-1 ring-slate-100">
          <h3 className="font-bold text-slate-800 mb-1">Space Mix</h3>
          <p className="text-xs text-slate-400 mb-3">{workspaces.length} total spaces</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={mockSpaceUsage} cx="50%" cy="50%" innerRadius={42} outerRadius={68} paddingAngle={3} dataKey="value">
                {mockSpaceUsage.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip
                formatter={(v, n) => [v, n]}
                contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 8px 32px rgba(0,0,0,.12)" }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-1.5">
            {mockSpaceUsage.map((s) => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                  <span className="text-slate-500">{s.name}</span>
                </div>
                <span className="font-bold text-slate-700">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Live sessions preview ──────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <h3 className="font-bold text-slate-800">Live Sessions</h3>
          </div>
          <button
            onClick={() => navigate("/sessions")}
            className="text-xs text-blue-600 font-semibold hover:underline flex items-center gap-1"
          >
            View All <ChevronRight size={13} />
          </button>
        </div>
        <div className="divide-y divide-slate-50">
          {sessions.slice(0, 5).map((s) => {
            const b = calculateBill(s.startTime, s.rate, s.addons);
            return (
              <div key={s.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50/60 transition-colors">
                <div className="w-9 h-9 bg-gradient-to-br from-blue-100 to-violet-100 rounded-xl flex items-center justify-center text-blue-700 text-sm font-bold flex-shrink-0">
                  {getInitials(s.customerName)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{s.customerName}</p>
                  <p className="text-xs text-slate-400">{s.workspaceName} · {workspaceTypeLabel(s.type)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-800">{formatCurrency(b.total)}</p>
                  <p className="text-xs text-slate-400">{s.workspaceName}</p>
                </div>
                <StatusBadge status="occupied" />
              </div>
            );
          })}
          {sessions.length === 0 && (
            <p className="text-sm text-slate-400 text-center py-8">No active sessions right now.</p>
          )}
        </div>
      </div>
    </div>
  );
}
