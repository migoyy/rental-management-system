// ─── Customers.jsx ────────────────────────────────────────────────────────────

import { useState }    from "react";
import { Search, UserPlus } from "lucide-react";

import StatusBadge from "../components/StatusBadge";
import Modal       from "../components/Modal";
import EmptyState  from "../components/EmptyState";
import Loader      from "../components/Loader";

import { useAppContext } from "../context/AppContext";
import { useCustomers }  from "../hooks/useRentals";
import { userApi }       from "../api/userApi";
import { formatCurrency } from "../utils/currency";
import { getInitials }   from "../utils/helpers";

export default function Customers() {
  const { addToast } = useAppContext();

  const [search,  setSearch]  = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form,    setForm]    = useState({ name: "", email: "", phone: "" });
  const [saving,  setSaving]  = useState(false);

  const { data: customers = [], isLoading } = useCustomers();

  const filtered = customers.filter((c) =>
    !search ||
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  const handleAdd = async () => {
    if (!form.name.trim()) return;
    setSaving(true);
    try {
      await userApi.createCustomer(form);
      addToast(`${form.name} added!`, "success");
      setShowAdd(false);
      setForm({ name: "", email: "", phone: "" });
    } catch {
      addToast("Failed to add customer.", "error");
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) return <Loader />;

  return (
    <div className="space-y-5">

      {/* ── Toolbar ───────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email or phone…"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors"
        >
          <UserPlus size={14} /> Add Customer
        </button>
      </div>

      {/* ── Table ─────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState title="No customers found" desc="Try a different search term" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 bg-slate-50/60">
                  <th className="text-left px-5 py-3">Customer</th>
                  <th className="text-left px-5 py-3">Contact</th>
                  <th className="text-right px-5 py-3">Visits</th>
                  <th className="text-right px-5 py-3">Total Spent</th>
                  <th className="text-left px-5 py-3">Last Visit</th>
                  <th className="text-left px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                    {/* Customer */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gradient-to-br from-blue-100 to-violet-100 rounded-xl flex items-center justify-center text-blue-700 text-sm font-bold">
                          {getInitials(c.name)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800">{c.name}</p>
                          <p className="text-xs text-slate-400">#{String(c.id).padStart(4, "0")}</p>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="px-5 py-3.5">
                      <p className="text-xs text-slate-600">{c.email}</p>
                      <p className="text-xs text-slate-400">{c.phone}</p>
                    </td>

                    <td className="px-5 py-3.5 text-sm font-bold text-slate-800 text-right">{c.totalVisits}</td>
                    <td className="px-5 py-3.5 text-sm font-bold text-emerald-600 text-right">{formatCurrency(c.totalSpent)}</td>
                    <td className="px-5 py-3.5 text-sm text-slate-500">{c.lastVisit}</td>
                    <td className="px-5 py-3.5"><StatusBadge status={c.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Add Customer Modal ────────────────────────────────────────────── */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Customer">
        <div className="space-y-3">
          {[
            { label: "Full Name *",      key: "name",  placeholder: "e.g. Juan dela Cruz" },
            { label: "Email Address",    key: "email", placeholder: "juan@email.com"      },
            { label: "Phone Number",     key: "phone", placeholder: "0917-000-0000"       },
          ].map(({ label, key, placeholder }) => (
            <div key={key}>
              <label className="text-xs font-semibold text-slate-600 block mb-1.5">{label}</label>
              <input
                value={form[key]}
                onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                placeholder={placeholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}

          <div className="flex gap-3 pt-1">
            <button
              onClick={() => setShowAdd(false)}
              className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              onClick={handleAdd}
              disabled={!form.name.trim() || saving}
              className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {saving
                ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : "Add Customer"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
