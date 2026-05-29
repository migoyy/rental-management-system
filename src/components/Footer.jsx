// ─── Footer.jsx ───────────────────────────────────────────────────────────────

export default function Footer() {
  return (
    <footer className="px-6 py-4 border-t border-slate-100 bg-white mt-auto">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-slate-500">WorkspaceHub</span>. All rights reserved.
        </p>
        <p>Powered By: KAP IT Solutions</p>
      </div>
    </footer>
  );
}
