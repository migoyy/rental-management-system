// ─── Billing.jsx ──────────────────────────────────────────────────────────────

import { useState }         from "react";
import { DollarSign, Clock, AlertCircle, Download } from "lucide-react";

import StatCard    from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import EmptyState  from "../components/EmptyState";
import Loader      from "../components/Loader";

import { useBillingHistory } from "../hooks/useBilling";
import { formatCurrency }    from "../utils/currency";

const FILTERS = ["all", "paid", "pending", "overdue"];

export default function Billing() {
  const [filter, setFilter] = useState("all");

  const { data: billing = [], isLoading } = useBillingHistory();

  const rows    = filter === "all" ? billing : billing.filter((b) => b.status === filter);
  const paid    = billing.filter((b) => b.status === "paid").reduce((s, b) => s + b.amount, 0);
  const pending = billing.filter((b) => b.status === "pending").length;
  const overdue = billing.filter((b) => b.status === "overdue").length;

  if (isLoading) return <Loader />;

  return (
    <div className="space-y-5">

      {/* ── Stats ─────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Total Collected" value={formatCurrency(paid)}  icon={DollarSign} color="emerald" sub="All paid invoices" />
        <StatCard label="Pending"         value={pending}               icon={Clock}      color="amber"   sub="Awaiting payment" />
        <StatCard label="Overdue"         value={overdue}               icon={AlertCircle}color="red"     sub="Past due date"    />
      </div>

      {/* ── Invoice table ─────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 overflow-hidden">

        {/* Table header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-800">Invoice History</h3>
          <div className="flex items-center gap-2">
            {/* Status filter tabs */}
            <div className="flex bg-slate-100 rounded-xl overflow-hidden text-xs">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 font-semibold transition-colors capitalize
                    ${filter === f ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-200"}`}
                >
                  {f}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50">
              <Download size={12} /> Export
            </button>
          </div>
        </div>

        {/* Table */}
        {rows.length === 0 ? (
          <EmptyState title="No invoices" desc="No records match the selected filter" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 bg-slate-50/60">
                  {[
                    { label: "Invoice",  align: "left"  },
                    { label: "Customer", align: "left"  },
                    { label: "Space",    align: "left"  },
                    { label: "Duration", align: "left"  },
                    { label: "Amount",   align: "right" },
                    { label: "Status",   align: "left"  },
                    { label: "Method",   align: "left"  },
                    { label: "Date",     align: "left"  },
                  ].map(({ label, align }) => (
                    <th key={label} className={`px-5 py-3 text-${align}`}>{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {rows.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-5 py-3.5 text-xs font-mono font-bold text-blue-600">{b.invoiceNo}</td>
                    <td className="px-5 py-3.5 text-sm font-semibold text-slate-800">{b.customer}</td>
                    <td className="px-5 py-3.5 text-sm text-slate-600">{b.workspace}</td>
                    <td className="px-5 py-3.5 text-sm text-slate-500">{b.duration}</td>
                    <td className="px-5 py-3.5 text-sm font-bold text-slate-800 text-right">{formatCurrency(b.amount)}</td>
                    <td className="px-5 py-3.5"><StatusBadge status={b.status} /></td>
                    <td className="px-5 py-3.5 text-sm text-slate-500">{b.method}</td>
                    <td className="px-5 py-3.5 text-sm text-slate-400">{b.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
