// ─── Loader.jsx ───────────────────────────────────────────────────────────────

/**
 * <Loader />                          — centered spinner + "Loading…"
 * <Loader text="Fetching sessions…" /> — custom label
 * <Loader size="sm" />               — smaller spinner
 */
export default function Loader({ text = "Loading…", size = "md" }) {
  const spinnerSize = size === "sm" ? "w-6 h-6 border-2" : "w-10 h-10 border-[3px]";

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-400">
      <div
        className={`${spinnerSize} border-slate-200 border-t-blue-500 rounded-full animate-spin`}
      />
      {text && <p className="text-sm">{text}</p>}
    </div>
  );
}
