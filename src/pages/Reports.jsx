// ─── Reports.jsx ─────────────────────────────────────────────────────────────

import { useState } from "react";
import { DollarSign, TrendingUp, BarChart3, Activity } from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";

import StatCard from "../components/StatCard";
import Loader   from "../components/Loader";
import { mockRevenueWeekly, mockRevenueMonthly, mockPeakHours, mockSpaceUsage } from "../data/mockData";
import { formatCurrency } from "../utils/currency";

const TOOLTIP_STYLE = {
  borderRadius: "12px",
  border: "none",
  boxShadow: "0 8px 32px rgba(0,0,0,.12)",
  padding: "8px 12px",
};

export default function Reports() {
  const [period, setPeriod] = useState("weekly");
  const data = period === "monthly" ? mockRevenueMonthly : mockRevenueWeekly;

  return (
    <div className="space-y-5">

      {/* ── KPI cards ─────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Today"      value={formatCurrency(4850)}  icon={DollarSign} color="blue"    trend={8}  />
        <StatCard label="This Week"  value={formatCurrency(24600)} icon={TrendingUp} color="emerald" trend={12} />
        <StatCard label="This Month" value={formatCurrency(98400)} icon={BarChart3}  color="violet"  trend={5}  />
        <StatCard label="Sessions"   value="312"                   icon={Activity}   color="amber"   sub="This month" />
      </div>

      {/* ── Revenue + Peak hours row ──────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Revenue bar chart */}
        <div className="bg-white rounded-2xl p-5 shadow-sm ring-1 ring-slate-100">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-slate-800">Revenue Trend</h3>
            <div className="flex bg-slate-100 rounded-xl overflow-hidden text-xs">
              {["weekly", "monthly"].map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1.5 font-semibold transition-colors capitalize
                    ${period === p ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-200"}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="d" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `₱${v / 1000}k`} />
              <Tooltip
                formatter={(v) => [formatCurrency(v), "Revenue"]}
                contentStyle={TOOLTIP_STYLE}
              />
              <Bar dataKey="v" fill="#3b82f6" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Peak hours area chart */}
        <div className="bg-white rounded-2xl p-5 shadow-sm ring-1 ring-slate-100">
          <h3 className="font-bold text-slate-800 mb-5">Peak Usage Hours</h3>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={mockPeakHours}>
              <defs>
                <linearGradient id="peakGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#8b5cf6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="h" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
              <Tooltip
                formatter={(v) => [`${v}%`, "Usage"]}
                contentStyle={TOOLTIP_STYLE}
              />
              <Area type="monotone" dataKey="v" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#peakGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Space utilization ─────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl p-5 shadow-sm ring-1 ring-slate-100">
        <h3 className="font-bold text-slate-800 mb-5">Space Utilization Breakdown</h3>
        <div className="flex flex-wrap gap-6 items-center">
          <ResponsiveContainer width={180} height={180}>
            <PieChart>
              <Pie data={mockSpaceUsage} cx="50%" cy="50%" outerRadius={82} dataKey="value" paddingAngle={2}>
                {mockSpaceUsage.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={TOOLTIP_STYLE} />
            </PieChart>
          </ResponsiveContainer>

          <div className="flex-1 min-w-48 space-y-3">
            {mockSpaceUsage.map((s) => (
              <div key={s.name} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: s.color }} />
                <span className="text-sm text-slate-600 w-20">{s.name}</span>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${(s.value / 15) * 100}%`, background: s.color }}
                  />
                </div>
                <span className="text-sm font-bold text-slate-700 w-6 text-right">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
