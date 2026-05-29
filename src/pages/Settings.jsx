// ─── Settings.jsx ─────────────────────────────────────────────────────────────

import { useState }    from "react";
import { Building2, DollarSign, Layers, Save, Check, Monitor, Armchair, Lock, Presentation, MapPin, Phone, Mail, Globe } from "lucide-react";
import { Table2 } from "lucide-react";

import SettingsPanel from "../components/SettingsPanel";
import { useAppContext }  from "../context/AppContext";
import { mockSettings, mockWorkspaces } from "../data/mockData";
import { workspaceTypeLabel } from "../utils/helpers";

const TYPE_ICON = {
  pc: Monitor, seat: Armchair, shared_table: Table2,
  private_room: Lock, meeting_room: Presentation,
};

export default function Settings() {
  const { addToast } = useAppContext();

  const [tab,     setTab]  = useState("company");
  const [saved,   setSaved]= useState(false);
  const [company, setCompany] = useState(mockSettings.company);
  const [rates,   setRates]   = useState(mockSettings.rates);

  const handleSave = () => {
    // TODO: call settingsApi.save({ company, rates })
    setSaved(true);
    addToast("Settings saved successfully!", "success");
    setTimeout(() => setSaved(false), 2500);
  };

  const TABS = [
    { id: "company", label: "Company",  icon: Building2   },
    { id: "rates",   label: "Pricing",  icon: DollarSign  },
    { id: "spaces",  label: "Spaces",   icon: Layers      },
  ];

  const saveButton = (
    <button
      onClick={handleSave}
      className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all
        ${saved
          ? "bg-emerald-500 text-white"
          : "bg-blue-600 hover:bg-blue-700 text-white"}`}
    >
      {saved ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save Changes</>}
    </button>
  );

  return (
    <SettingsPanel
      tabs={TABS}
      active={tab}
      onChange={setTab}
      footer={saveButton}
    >
      {/* ── Company tab ─────────────────────────────────────────────────── */}
      {tab === "company" && (
        <div className="space-y-4 max-w-lg">
          <h3 className="font-bold text-slate-800 text-lg">Company Information</h3>
          <p className="text-sm text-slate-400">
            This information appears on invoices and receipts.
          </p>

          {[
            { label: "Business Name", key: "name",    Icon: Building2, placeholder: "WorkspaceHub CDO"            },
            { label: "Address",       key: "address", Icon: MapPin,    placeholder: "Divisoria, CDO City"         },
            { label: "Phone",         key: "phone",   Icon: Phone,     placeholder: "0917-000-0000"               },
            { label: "Email",         key: "email",   Icon: Mail,      placeholder: "info@workspacehub.com"       },
            { label: "Website",       key: "website", Icon: Globe,     placeholder: "workspacehub.ph"             },
          ].map(({ label, key, Icon, placeholder }) => (
            <div key={key}>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide block mb-1.5">
                {label}
              </label>
              <div className="relative">
                <Icon size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={company[key] || ""}
                  onChange={(e) => setCompany((c) => ({ ...c, [key]: e.target.value }))}
                  placeholder={placeholder}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide block mb-1.5">Currency</label>
              <select
                value={company.currency}
                onChange={(e) => setCompany((c) => ({ ...c, currency: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="PHP">PHP — Philippine Peso</option>
                <option value="USD">USD — US Dollar</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide block mb-1.5">Timezone</label>
              <select
                value={company.timezone}
                onChange={(e) => setCompany((c) => ({ ...c, timezone: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Asia/Manila">Asia/Manila (PHT)</option>
                <option value="UTC">UTC</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* ── Rates tab ───────────────────────────────────────────────────── */}
      {tab === "rates" && (
        <div className="space-y-4 max-w-md">
          <h3 className="font-bold text-slate-800 text-lg">Hourly Pricing Rates</h3>
          <p className="text-sm text-slate-400">
            Set the base hourly rate for each space type. Rates are in Philippine Peso (₱).
          </p>

          {[
            { label: "PC",           key: "pc",           Icon: Monitor      },
            { label: "Seat",         key: "seat",         Icon: Armchair     },
            { label: "Shared Table", key: "shared_table", Icon: Table2       },
            { label: "Private Room", key: "private_room", Icon: Lock         },
            { label: "Meeting Room", key: "meeting_room", Icon: Presentation },
          ].map(({ label, key, Icon }) => (
            <div
              key={key}
              className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-blue-200 transition-colors"
            >
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon size={17} className="text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-800">{label}</p>
                <p className="text-xs text-slate-400">{workspaceTypeLabel(key)}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-400 font-semibold">₱</span>
                <input
                  type="number"
                  value={rates[key] || ""}
                  onChange={(e) => setRates((r) => ({ ...r, [key]: Number(e.target.value) }))}
                  className="w-20 px-2.5 py-2 rounded-xl border border-slate-200 text-sm text-right font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-xs text-slate-400">/hr</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Spaces tab ──────────────────────────────────────────────────── */}
      {tab === "spaces" && (
        <div className="space-y-4">
          <h3 className="font-bold text-slate-800 text-lg">Space Types Overview</h3>
          <p className="text-sm text-slate-400">
            Summary of registered space types. Add or manage spaces in the Workspaces page.
          </p>

          <div className="grid gap-3">
            {Object.entries({
              pc: "PC", seat: "Seat", shared_table: "Shared Table",
              private_room: "Private Room", meeting_room: "Meeting Room",
            }).map(([key, label]) => {
              const TI  = TYPE_ICON[key] || Monitor;
              const cnt = mockWorkspaces.filter((w) => w.type === key).length;
              const occ = mockWorkspaces.filter((w) => w.type === key && w.status === "occupied").length;

              return (
                <div key={key} className="flex items-center gap-4 p-4 rounded-xl border border-slate-200">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                    <TI size={17} className="text-slate-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-800">{label}</p>
                    <p className="text-xs text-slate-400">{cnt} registered · {occ} occupied</p>
                  </div>

                  {/* Mini utilisation bar */}
                  <div className="w-24">
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full transition-all"
                        style={{ width: cnt > 0 ? `${(occ / cnt) * 100}%` : "0%" }}
                      />
                    </div>
                    <p className="text-xs text-slate-400 text-right mt-0.5">
                      {cnt > 0 ? Math.round((occ / cnt) * 100) : 0}% in use
                    </p>
                  </div>

                  <span className="text-xs bg-blue-50 text-blue-600 font-bold px-3 py-1.5 rounded-full">
                    {cnt}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </SettingsPanel>
  );
}
