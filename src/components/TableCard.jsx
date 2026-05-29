// ─── TableCard.jsx ────────────────────────────────────────────────────────────
// Generic reusable data table wrapped in a white card.

import EmptyState from "./EmptyState";
import Loader     from "./Loader";

/**
 * <TableCard
 *   title="Invoice History"
 *   action={<button>Export</button>}
 *   columns={[
 *     { key: "invoiceNo", label: "Invoice", className: "font-mono text-blue-600" },
 *     { key: "customer",  label: "Customer" },
 *     { key: "amount",    label: "Amount", align: "right" },
 *   ]}
 *   rows={billingData}
 *   renderCell={(row, col) => row[col.key]}   // optional custom renderer
 *   isLoading={false}
 *   emptyTitle="No invoices"
 *   emptyDesc="No records match the selected filter"
 * />
 */
export default function TableCard({
  title,
  action,
  columns = [],
  rows = [],
  renderCell,
  isLoading = false,
  emptyTitle = "No data",
  emptyDesc  = "",
  className  = "",
}) {
  return (
    <div className={`bg-white rounded-2xl shadow-sm ring-1 ring-slate-100 overflow-hidden ${className}`}>
      {/* Header */}
      {(title || action) && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          {title && <h3 className="font-bold text-slate-800">{title}</h3>}
          {action && <div>{action}</div>}
        </div>
      )}

      {/* Body */}
      {isLoading ? (
        <Loader />
      ) : rows.length === 0 ? (
        <EmptyState title={emptyTitle} desc={emptyDesc} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 bg-slate-50/60">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={`px-5 py-3 ${col.align === "right" ? "text-right" : "text-left"}`}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {rows.map((row, rowIdx) => (
                <tr key={row.id ?? rowIdx} className="hover:bg-slate-50/60 transition-colors">
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-5 py-3.5 text-sm ${col.align === "right" ? "text-right" : ""} ${col.className || "text-slate-700"}`}
                    >
                      {renderCell ? renderCell(row, col) : (row[col.key] ?? "—")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
