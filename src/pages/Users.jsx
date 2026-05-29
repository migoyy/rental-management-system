// ─── Users.jsx ────────────────────────────────────────────────────────────────

import { useState }    from "react";
import { UserPlus, Edit2, Trash2, ShieldCheck } from "lucide-react";

import StatusBadge from "../components/StatusBadge";
import Modal       from "../components/Modal";
import Loader      from "../components/Loader";

import { useAppContext } from "../context/AppContext";
import { userApi }       from "../api/userApi";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getInitials } from "../utils/helpers";

const ROLES = ["cashier", "owner"];

export default function Users() {
  const { addToast }  = useAppContext();
  const qc            = useQueryClient();

  const [showAdd, setShowAdd] = useState(false);
  const [form,    setForm]    = useState({ name: "", email: "", password: "", role: "cashier" });

  // Fetch staff
  const { data: staff = [], isLoading } = useQuery({
    queryKey: ["staff"],
    queryFn:  userApi.getStaff,
  });

  // Create mutation
  const createStaff = useMutation({
    mutationFn: (data) => userApi.createStaff(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["staff"] });
      addToast("Staff member added!", "success");
      setShowAdd(false);
      setForm({ name: "", email: "", password: "", role: "cashier" });
    },
    onError: () => addToast("Failed to add staff.", "error"),
  });

  // Delete mutation
  const deleteStaff = useMutation({
    mutationFn: (id) => userApi.deleteStaff(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["staff"] });
      addToast("Staff member removed.", "success");
    },
  });

  if (isLoading) return <Loader />;

  return (
    <div className="space-y-5">

      {/* ── Toolbar ───────────────────────────────────────────────────────── */}
      <div className="flex justify-end">
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors"
        >
          <UserPlus size={14} /> Add Staff
        </button>
      </div>

      {/* ── Staff cards ───────────────────────────────────────────────────── */}
      <div className="space-y-3">
        {staff.map((u) => (
          <div
            key={u.id}
            className="bg-white rounded-2xl p-5 shadow-sm ring-1 ring-slate-100 flex items-center gap-4"
          >
            {/* Avatar */}
            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-violet-100 rounded-2xl flex items-center justify-center text-blue-700 font-bold text-sm flex-shrink-0">
              {getInitials(u.name)}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="font-bold text-slate-800">{u.name}</p>
              <p className="text-sm text-slate-400">{u.email}</p>
              <p className="text-xs text-slate-400 mt-0.5">Last login: {u.lastLogin}</p>
            </div>

            {/* Badges */}
            <div className="flex flex-col items-end gap-1.5">
              <StatusBadge status={u.role}   />
              <StatusBadge status={u.status} />
            </div>

            {/* Actions */}
            <div className="flex gap-2 ml-2">
              <button
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:text-blue-600 hover:border-blue-300 transition-colors"
                title="Edit"
              >
                <Edit2 size={13} />
              </button>
              <button
                onClick={() => deleteStaff.mutate(u.id)}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:text-red-500 hover:border-red-200 transition-colors"
                title="Remove"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── Role reference card ───────────────────────────────────────────── */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
        <h4 className="text-sm font-bold text-blue-800 mb-3 flex items-center gap-2">
          <ShieldCheck size={14} /> Role Permissions
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-blue-700">
          <div>
            <p className="font-bold mb-1 text-blue-800">Owner</p>
            <ul className="space-y-0.5 text-blue-600 list-disc list-inside">
              <li>Manage all workspaces</li>
              <li>View all reports</li>
              <li>Manage billing & invoices</li>
              <li>Manage staff & users</li>
              <li>System settings</li>
            </ul>
          </div>
          <div>
            <p className="font-bold mb-1 text-blue-800">Cashier</p>
            <ul className="space-y-0.5 text-blue-600 list-disc list-inside">
              <li>Start & end rental sessions</li>
              <li>Process payments</li>
              <li>Add customers</li>
              <li>Add service add-ons</li>
              <li>View active sessions</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── Add Staff Modal ───────────────────────────────────────────────── */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Staff Member">
        <div className="space-y-3">
          {[
            { label: "Full Name *",        key: "name",     type: "text",     placeholder: "e.g. Maria Santos"         },
            { label: "Email Address *",    key: "email",    type: "email",    placeholder: "maria@workspacehub.com"    },
            { label: "Temporary Password *", key: "password", type: "password", placeholder: "Min. 8 characters"      },
          ].map(({ label, key, type, placeholder }) => (
            <div key={key}>
              <label className="text-xs font-semibold text-slate-600 block mb-1.5">{label}</label>
              <input
                type={type}
                value={form[key]}
                onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                placeholder={placeholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}

          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1.5">Role</label>
            <select
              value={form.role}
              onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-3 pt-1">
            <button
              onClick={() => setShowAdd(false)}
              className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              onClick={() => createStaff.mutate(form)}
              disabled={!form.name || !form.email || !form.password || createStaff.isPending}
              className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {createStaff.isPending
                ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : "Add Staff"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
