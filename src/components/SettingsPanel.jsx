// ─── SettingsPanel.jsx ────────────────────────────────────────────────────────
// Reusable tabbed settings section wrapper used inside Settings.jsx.

/**
 * <SettingsPanel
 *   tabs={[
 *     { id: "company", label: "Company", icon: Building2 },
 *     { id: "rates",   label: "Pricing", icon: DollarSign },
 *   ]}
 *   active={activeTab}
 *   onChange={(id) => setActiveTab(id)}
 * >
 *   {content}
 * </SettingsPanel>
 */
export default function SettingsPanel({ tabs = [], active, onChange, children, footer }) {
  return (
    <div className="space-y-5">
      {/* Tab bar */}
      <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-sm ring-1 ring-slate-100 w-fit">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all
              ${active === id
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"}`}
          >
            {Icon && <Icon size={14} />}
            {label}
          </button>
        ))}
      </div>

      {/* Content card */}
      <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 p-6">
        {children}

        {/* Optional sticky footer (Save button area) */}
        {footer && (
          <div className="mt-6 pt-5 border-t border-slate-100">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
